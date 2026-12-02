// SHIM uxcore js to ensure no console errors for pages that have legacy dependencies
window.ux = window.ux || {};
window.ux.eldorado = window.ux.eldorado || {};
window.ux.eldorado.data = window.ux.eldorado.data || {};
//window.ux.eldorado.ready = function (f) { f(); }
window.ux.eldorado.ready = function (fn) {
    // see if DOM is already available
    if (document.readyState === "complete" || document.readyState === "interactive") {
        // call on next available tick
        setTimeout(fn, 1);
    } else {
        document.addEventListener("load", fn);
    }
}
window.ux.fns = [];
window.ux.ready = function uxReadyPreScriptsLoaded(fn) {
  window.ux.fns.push(fn);
};
window.ux.eldorado.shopperData = function shopperDataPreQueue(fn) {
  if (!fn) return;
  window.ux.eldorado._shopperDataFns = window.ux.eldorado._shopperDataFns || [];
  window.ux.eldorado._shopperDataFns.push(fn);
};