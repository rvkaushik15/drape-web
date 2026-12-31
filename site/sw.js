
const version="drape-web-6d92ef98dd0898d1"
const root=self.registration.scope
const known=new Set(["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","licenses.txt","manifest.webmanifest","person-sm.webp","person.webp","rust-fit.webp","rust-sm.webp","rust.webp","silk-sm.webp","silk.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/Auth-D7alH-vP.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-DjpumyWY.js","assets/check-BK5BV5Qs.js","assets/closet-B-bzWVc8.css","assets/closet-Xgz52k1z.js","assets/external.worker-DqwjIbPb.js","assets/Fitting-DbFJauT9.js","assets/Fitting-VH-s9Okg.css","assets/index-2oy9rlt3.css","assets/index-DmXdMZQC.js","assets/inference-G9eFH5KL.js","assets/Limitations-2hlxu-ST.css","assets/Limitations-DTh_EjvO.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-FgnY-saZ.css","assets/Profile-HBonLnKn.js","assets/trash-CzQGDqEM.js","assets/vision-DavalAGC.js","assets/vision_wasm_module_internal-CgkrIvBZ.js","assets/vision_wasm_module_internal-UfujEv7M.wasm","assets/worker-BaYDqL9X.js","models/LICENSE.txt","models/NOTICE.txt","models/pose_lite_v1.task","models/selfie_v1.tflite"])
const shell=["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","manifest.webmanifest","person-sm.webp","person.webp","rust-fit.webp","rust-sm.webp","rust.webp","silk-sm.webp","silk.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/Auth-D7alH-vP.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-DjpumyWY.js","assets/check-BK5BV5Qs.js","assets/closet-B-bzWVc8.css","assets/closet-Xgz52k1z.js","assets/external.worker-DqwjIbPb.js","assets/Fitting-DbFJauT9.js","assets/Fitting-VH-s9Okg.css","assets/index-2oy9rlt3.css","assets/index-DmXdMZQC.js","assets/Limitations-2hlxu-ST.css","assets/Limitations-DTh_EjvO.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-FgnY-saZ.css","assets/Profile-HBonLnKn.js","assets/trash-CzQGDqEM.js","assets/vision-DavalAGC.js"]
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(shell))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('drape-web-')&&key!==version)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(root))return
  const path=req.url.slice(root.length).split(/[?#]/)[0]||'index.html'
  if(!known.has(path))return
  const key=root+path
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    const match=await cache.match(key)
    if(match)return match
    const response=await fetch(req)
    if(response.ok&&response.status===200&&!response.redirected){
      try{await cache.put(key,response.clone())}catch{}
    }
    return response
  })())
})
