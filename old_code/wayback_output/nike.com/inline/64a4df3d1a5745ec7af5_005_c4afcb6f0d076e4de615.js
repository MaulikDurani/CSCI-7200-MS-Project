if (!(()=>document.cookie.includes("audience_segmentation_performed"))([])) {
  (e=>{const n=new Error("ESI fragment "+e+" requested, but not found in client");if(!window.newrelic)throw n;console.warn(n),newrelic.noticeError(n,{type:"ESI_LOAD_ERROR",fragment:e})})('https://www.nike.com/fragments/audience')
} else {
  (e=>{window.newrelic&&newrelic.addPageAction("ESI_LOAD",{fragment:e})})('https://www.nike.com/fragments/audience')
}