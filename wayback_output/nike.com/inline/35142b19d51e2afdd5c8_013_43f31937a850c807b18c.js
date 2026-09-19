if (!(e=>document.getElementById("gen-nav-"+e[0]))(["footer"])) {
  (e=>{const n=new Error("ESI fragment "+e+" requested, but not found in client");if(!window.newrelic)throw n;console.warn(n),newrelic.noticeError(n,{type:"ESI_LOAD_ERROR",fragment:e})})('footer')
} else {
  (e=>{window.newrelic&&newrelic.addPageAction("ESI_LOAD",{fragment:e})})('footer')
}