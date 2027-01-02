// Also runs in the public delivery repository. Uses only Node built-ins.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'

export const prefix = '/drape-web/'
const live = new URL(prefix, 'https://rvkaushik15.github.io')
const required = [
  'index.html', 'sw.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'licenses.txt', 'models/LICENSE.txt', 'models/NOTICE.txt',
  'models/pose_lite_v1.task', 'models/selfie_v1.tflite', 'full-hero.webp',
  ...['editorial', 'knit', 'silk', 'person', 'full', 'saree','dupatta','long','anarkali', 'lehenga', 'trouser', 'choli', 'rust', 'stripe', 'sage'].flatMap(stem => [stem + '.webp', stem + '-sm.webp']),
  ...['rust', 'stripe', 'sage', 'saree','dupatta','long','anarkali', 'lehenga', 'trouser'].flatMap(stem => [stem + '-fit.webp', stem + '-fit-sm.webp']),
]
const approvedModels = {
  'models/pose_lite_v1.task': '59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a',
  'models/selfie_v1.tflite': 'c6748b1253a99067ef71f7e26ca71096cd449baefa8f101900ea23016507e0e0',
}
const generated = /^assets\/[A-Za-z0-9_+.-]+-[A-Za-z0-9_-]{8,}\.(?:js|css|woff2?|wasm)$/
const sensitive = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_|sk-proj-|AKIA)[A-Za-z0-9_-]{16,}|[A-Za-z]:[\\/]+Users[\\/]|sourceMappingURL=/
const hash = buffer => createHash('sha256').update(buffer).digest('hex')

export function allowed(file) {
  return required.includes(file) || generated.test(file)
}

export function listFiles(root, skipGit = false) {
  const result = []
  function visit(rel) {
    const dir = join(root, rel)
    const stat = lstatSync(dir)
    assert(stat.isDirectory() && !stat.isSymbolicLink(), 'Expected local directory ' + dir)
    for (const entry of readdirSync(dir).sort()) {
      if (skipGit && !rel && entry === '.git') continue
      const name = rel ? rel + '/' + entry : entry
      const info = lstatSync(join(root, name))
      assert(!info.isSymbolicLink(), 'Linked path prohibited in release ' + name)
      if (info.isDirectory()) visit(name)
      else {
        assert(info.isFile() && info.nlink === 1, 'Linked or special file prohibited ' + name)
        result.push(name)
      }
    }
  }
  visit('')
  return result.sort()
}

export function inspect(site, branch = false) {
  const files = listFiles(site)
  const contents = file => readFileSync(join(site, file), 'utf8')
  const hashes = {}
  let total = 0
  for (const name of files) {
    if (branch && name === '.nojekyll') {
      assert.equal(contents(name), '')
      continue
    }
    assert(allowed(name), 'Unexpected file in public output ' + name)
    const buffer = readFileSync(join(site, name))
    assert(buffer.length > 0, 'Empty file ' + name)
    total += buffer.length
    hashes[name] = hash(buffer)
    if (/\.(js|css|html|svg|webmanifest|txt)$/.test(name)) {
      assert(!sensitive.test(buffer.toString('utf8')), 'Review sensitive content or source map in ' + name)
    }
    if (name.endsWith('.webp')) {
      assert.equal(buffer.toString('ascii', 8, 12), 'WEBP', 'Expected WebP file ' + name)
    }
    if (name.endsWith('.wasm')) assert(WebAssembly.validate(buffer), 'Invalid WASM file ' + name)
  }
  assert(total <= 64 * 1024 * 1024, 'Release exceeds 64 MiB. Review the size increase.')
  for (const name of required) assert(hashes[name], 'Missing production file ' + name)
  for (const [file, approved] of Object.entries(approvedModels)) {
    assert.equal(hashes[file], approved, 'Review model provenance and version for ' + file)
  }
  if (branch) assert(files.includes('.nojekyll'), 'Missing .nojekyll for branch publishing')
  for (const suffix of ['.css', '.js', '.wasm', '.woff2']) {
    assert(files.some(name => name.startsWith('assets/') && name.endsWith(suffix)), 'Missing build asset ' + suffix)
  }
  const html = contents('index.html')
  for (const directive of ["default-src 'self'", "connect-src 'self'", "form-action 'none'", "object-src 'none'"]) {
    assert(html.includes(directive), 'Missing CSP directive ' + directive)
  }
  assert(/<title>DRAPE/.test(html) && html.includes('id="root"'), 'Invalid app shell')
  const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1])
  for (const link of links) {
    assert(link.startsWith(prefix) && hashes[link.slice(prefix.length)], 'Incorrect deployment path or missing asset ' + link)
  }
  const entry = links.find(link => link.endsWith('.js'))
  assert(entry, 'Missing application entry script')
  assert(links.some(link => link.endsWith('.css')), 'Missing stylesheet')
  assert(!links.some(link => /\.(wasm|task|tflite)$/.test(link)), 'Models must load on demand')
  const manifest = JSON.parse(contents('manifest.webmanifest'))
  assert.equal(manifest.start_url, './')
  assert.equal(manifest.scope, './')
  for (const icon of manifest.icons) assert(hashes[icon.src], 'Missing icon ' + icon.src)
  const sw = contents('sw.js')
  assert(!/testman|proof\.html|\.map["']/.test(sw), 'Private test inputs in offline cache')
  console.log('Verified', Object.keys(hashes).length, 'public files,', total, 'bytes')
  return { hashes, entry: entry.slice(prefix.length) }
}

export function verify(site) {
  const { hashes, entry } = inspect(site, basename(site) === 'docs')
  const expected = JSON.parse(readFileSync(join(dirname(site), '.github/checksums.json'), 'utf8'))
  assert.deepEqual(hashes, expected, 'Public files differ from the verified package')
  return { hashes, entry }
}

async function smoke({ hashes, entry }) {
  // Only run for a real release. No cron or ongoing traffic.
  for (let n = 0; ; n++) {
    try {
      for (const name of ['index.html', entry, 'manifest.webmanifest', 'sw.js']) {
        const url = new URL(name === 'index.html' ? '' : name, live)
        url.searchParams.set('release', hashes['index.html'].slice(0, 12))
        const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(12_000) })
        assert.equal(response.status, 200, 'Unexpected HTTPS status at ' + url.pathname)
        assert.equal(hash(new Uint8Array(await response.arrayBuffer())), hashes[name], 'Stale release at ' + url.pathname)
      }
      console.log('Verified HTTPS release at', live.href)
      return
    } catch (error) {
      if (n >= 7) throw error
      console.warn('Waiting for Pages publication', error.message)
      await delay(15_000)
    }
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  assert(process.argv[2], 'Pass the site or docs directory to verify')
  const report = verify(resolve(process.argv[2]))
  if (process.argv.includes('--live')) await smoke(report)
}
