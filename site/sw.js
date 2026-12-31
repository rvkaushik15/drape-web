
const version="drape-web-dbe8837454eec0be"
const root=self.registration.scope
const known=new Set(["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","licenses.txt","manifest.webmanifest","person-sm.webp","person.webp","rust-fit.webp","rust-sm.webp","rust.webp","silk-sm.webp","silk.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/Auth-D6sM6qWh.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-Cm5XuB5B.js","assets/check-OJvYBOJQ.js","assets/closet-B-bzWVc8.css","assets/closet-EqRlifAV.js","assets/external.worker-DqwjIbPb.js","assets/Fitting-B8pe6nnW.css","assets/Fitting-Jqh8sVAu.js","assets/index-et2MH9a-.js","assets/index-PafWYvCs.css","assets/inference-G9eFH5KL.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-CVOUzpZP.js","assets/Profile-FgnY-saZ.css","assets/trash-BpyI1JxA.js","assets/vision-DavalAGC.js","assets/vision_wasm_module_internal-CgkrIvBZ.js","assets/vision_wasm_module_internal-UfujEv7M.wasm","assets/worker-BaYDqL9X.js","models/LICENSE.txt","models/NOTICE.txt","models/pose_lite_v1.task","models/selfie_v1.tflite"])
const shell=["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","manifest.webmanifest","person-sm.webp","person.webp","rust-fit.webp","rust-sm.webp","rust.webp","silk-sm.webp","silk.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/Auth-D6sM6qWh.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-Cm5XuB5B.js","assets/check-OJvYBOJQ.js","assets/closet-B-bzWVc8.css","assets/closet-EqRlifAV.js","assets/external.worker-DqwjIbPb.js","assets/Fitting-B8pe6nnW.css","assets/Fitting-Jqh8sVAu.js","assets/index-et2MH9a-.js","assets/index-PafWYvCs.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-CVOUzpZP.js","assets/Profile-FgnY-saZ.css","assets/trash-BpyI1JxA.js","assets/vision-DavalAGC.js"]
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
