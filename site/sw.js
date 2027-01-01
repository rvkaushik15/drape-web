
const version="drape-web-3b8dcdbc6678b39e"
const root=self.registration.scope
const known=new Set(["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","licenses.txt","manifest.webmanifest","person-sm.webp","person.webp","rust-fit.webp","rust-sm.webp","rust.webp","sage-fit.webp","sage-sm.webp","sage.webp","silk-sm.webp","silk.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/arrow-right-BgGiS6Ks.js","assets/Auth-CXc-XCT3.css","assets/Auth-DGUs-RXa.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-BEJh5Kn3.js","assets/check-ByqFQy1P.js","assets/closet-Bw1FZSSr.js","assets/closet-Wrjda1-p.css","assets/external.worker-Xt_lD2hR.js","assets/Fitting-NaLK3QjY.css","assets/Fitting-Y0h-lYmq.js","assets/index-DV4svAKj.js","assets/index-tZvTIH37.css","assets/inference-G9eFH5KL.js","assets/Limitations-2hlxu-ST.css","assets/Limitations-DMdPeEBY.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-Bk7dpVLk.js","assets/Profile-CIkskFN_.css","assets/trash-BIk2wa9o.js","assets/vision-0YKgqyfH.js","assets/vision_wasm_module_internal-CgkrIvBZ.js","assets/vision_wasm_module_internal-UfujEv7M.wasm","assets/worker-CekUH9Lj.js","models/LICENSE.txt","models/NOTICE.txt","models/pose_lite_v1.task","models/selfie_v1.tflite"])
const shell=["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","manifest.webmanifest","person-sm.webp","person.webp","rust-fit.webp","rust-sm.webp","rust.webp","sage-fit.webp","sage-sm.webp","sage.webp","silk-sm.webp","silk.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/arrow-right-BgGiS6Ks.js","assets/Auth-CXc-XCT3.css","assets/Auth-DGUs-RXa.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-BEJh5Kn3.js","assets/check-ByqFQy1P.js","assets/closet-Bw1FZSSr.js","assets/closet-Wrjda1-p.css","assets/external.worker-Xt_lD2hR.js","assets/Fitting-NaLK3QjY.css","assets/Fitting-Y0h-lYmq.js","assets/index-DV4svAKj.js","assets/index-tZvTIH37.css","assets/Limitations-2hlxu-ST.css","assets/Limitations-DMdPeEBY.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-Bk7dpVLk.js","assets/Profile-CIkskFN_.css","assets/trash-BIk2wa9o.js","assets/vision-0YKgqyfH.js"]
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
