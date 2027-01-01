
const version="drape-web-f3b718a12f8cdbc5"
const root=self.registration.scope
const known=new Set(["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","licenses.txt","manifest.webmanifest","person-sm.webp","person.webp","rust-fit-sm.webp","rust-fit.webp","rust-sm.webp","rust.webp","sage-fit-sm.webp","sage-fit.webp","sage-sm.webp","sage.webp","silk-sm.webp","silk.webp","stripe-fit-sm.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/arrow-right-37IE7cVk.js","assets/Auth-CXc-XCT3.css","assets/Auth-Cy8UZqKV.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-DSAQTkjA.js","assets/check-UEef9XeK.js","assets/closet-ClIc0-lL.js","assets/closet-Wrjda1-p.css","assets/external.worker-Xt_lD2hR.js","assets/Fitting-BU0cN8I_.js","assets/Fitting-NaLK3QjY.css","assets/index-D9f8d1gj.js","assets/index-DnGa_1Hj.css","assets/inference-G9eFH5KL.js","assets/Limitations-2hlxu-ST.css","assets/Limitations-C8XDCw9a.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-CIkskFN_.css","assets/Profile-CQbZxnNr.js","assets/trash-0wEKApMo.js","assets/vision-0YKgqyfH.js","assets/vision_wasm_module_internal-CgkrIvBZ.js","assets/vision_wasm_module_internal-UfujEv7M.wasm","assets/worker-CekUH9Lj.js","models/LICENSE.txt","models/NOTICE.txt","models/pose_lite_v1.task","models/selfie_v1.tflite"])
const shell=["editorial-sm.webp","editorial.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","manifest.webmanifest","person-sm.webp","person.webp","rust-fit-sm.webp","rust-fit.webp","rust-sm.webp","rust.webp","sage-fit-sm.webp","sage-fit.webp","sage-sm.webp","sage.webp","silk-sm.webp","silk.webp","stripe-fit-sm.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","assets/arrow-right-37IE7cVk.js","assets/Auth-CXc-XCT3.css","assets/Auth-Cy8UZqKV.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-DSAQTkjA.js","assets/check-UEef9XeK.js","assets/closet-ClIc0-lL.js","assets/closet-Wrjda1-p.css","assets/external.worker-Xt_lD2hR.js","assets/Fitting-BU0cN8I_.js","assets/Fitting-NaLK3QjY.css","assets/index-D9f8d1gj.js","assets/index-DnGa_1Hj.css","assets/Limitations-2hlxu-ST.css","assets/Limitations-C8XDCw9a.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-CIkskFN_.css","assets/Profile-CQbZxnNr.js","assets/trash-0wEKApMo.js","assets/vision-0YKgqyfH.js"]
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
