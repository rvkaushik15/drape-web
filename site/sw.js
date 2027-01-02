
const version="drape-web-037ad5763fddfd61"
const root=self.registration.scope
const known=new Set(["anarkali-fit-sm.webp","anarkali-fit.webp","anarkali-sm.webp","anarkali.webp","choli-sm.webp","choli.webp","dupatta-fit-sm.webp","dupatta-fit.webp","dupatta-sm.webp","dupatta.webp","editorial-sm.webp","editorial.webp","full-hero.webp","full-sm.webp","full.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","lehenga-fit-sm.webp","lehenga-fit.webp","lehenga-sm.webp","lehenga.webp","licenses.txt","long-fit-sm.webp","long-fit.webp","long-sm.webp","long.webp","manifest.webmanifest","person-sm.webp","person.webp","rust-fit-sm.webp","rust-fit.webp","rust-sm.webp","rust.webp","sage-fit-sm.webp","sage-fit.webp","sage-sm.webp","sage.webp","saree-fit-sm.webp","saree-fit.webp","saree-sm.webp","saree.webp","silk-sm.webp","silk.webp","stripe-fit-sm.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","trouser-fit-sm.webp","trouser-fit.webp","trouser-sm.webp","trouser.webp","assets/arrow-right-CF0mPBpC.js","assets/Auth-CXc-XCT3.css","assets/Auth-EaAD5Kkf.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-1mL3NCB4.js","assets/check-Bo3GD_Hp.js","assets/closet-B7Jc7LyK.js","assets/closet-Wrjda1-p.css","assets/external.worker-6P_tK-kP.js","assets/Fitting-BMwu95L9.js","assets/Fitting-BTEvkEDM.css","assets/index-eyaSgEml.css","assets/index-q41Tt7PN.js","assets/inference-G9eFH5KL.js","assets/Limitations-2hlxu-ST.css","assets/Limitations-C8-ziOYE.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-CdH0Ynxm.js","assets/Profile-CIkskFN_.css","assets/trash-DW-RAjfL.js","assets/vision-CYQkUvj5.js","assets/vision_wasm_module_internal-CgkrIvBZ.js","assets/vision_wasm_module_internal-UfujEv7M.wasm","assets/worker-B_NNPzyY.js","models/LICENSE.txt","models/NOTICE.txt","models/pose_lite_v1.task","models/selfie_v1.tflite"])
const shell=["anarkali-fit-sm.webp","anarkali-fit.webp","anarkali-sm.webp","anarkali.webp","choli-sm.webp","choli.webp","dupatta-fit-sm.webp","dupatta-fit.webp","dupatta-sm.webp","dupatta.webp","editorial-sm.webp","editorial.webp","full-hero.webp","full-sm.webp","full.webp","icon-192.png","icon-512.png","icon.svg","index.html","knit-sm.webp","knit.webp","lehenga-fit-sm.webp","lehenga-fit.webp","lehenga-sm.webp","lehenga.webp","long-fit-sm.webp","long-fit.webp","long-sm.webp","long.webp","manifest.webmanifest","person-sm.webp","person.webp","rust-fit-sm.webp","rust-fit.webp","rust-sm.webp","rust.webp","sage-fit-sm.webp","sage-fit.webp","sage-sm.webp","sage.webp","saree-fit-sm.webp","saree-fit.webp","saree-sm.webp","saree.webp","silk-sm.webp","silk.webp","stripe-fit-sm.webp","stripe-fit.webp","stripe-sm.webp","stripe.webp","trouser-fit-sm.webp","trouser-fit.webp","trouser-sm.webp","trouser.webp","assets/arrow-right-CF0mPBpC.js","assets/Auth-CXc-XCT3.css","assets/Auth-EaAD5Kkf.js","assets/bodoni-moda-latin-wght-italic-B5SVoS-R.woff2","assets/bodoni-moda-latin-wght-normal-BIFT5Qnz.woff2","assets/catalog-1mL3NCB4.js","assets/check-Bo3GD_Hp.js","assets/closet-B7Jc7LyK.js","assets/closet-Wrjda1-p.css","assets/external.worker-6P_tK-kP.js","assets/Fitting-BMwu95L9.js","assets/Fitting-BTEvkEDM.css","assets/index-eyaSgEml.css","assets/index-q41Tt7PN.js","assets/Limitations-2hlxu-ST.css","assets/Limitations-C8-ziOYE.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/Profile-CdH0Ynxm.js","assets/Profile-CIkskFN_.css","assets/trash-DW-RAjfL.js","assets/vision-CYQkUvj5.js"]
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
