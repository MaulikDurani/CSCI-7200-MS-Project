window.ux = window.ux || {};
window.ux.eldorado = window.ux.eldorado || {};
window.ux.fns = [];
window.ux.ready = function uxReadyPreScriptsLoaded(fn) {
  window.ux.fns.push(fn);
};
window.ux.eldorado.readyFns = [];
window.ux.eldorado.ready = function eldoradoReadyPreScriptsLoaded(fn) {
  window.ux.eldorado.readyFns.push(fn);
};
window.ux.eldorado.shopperData = function shopperDataPreQueue(fn) {
  if (!fn) return;
  window.ux.eldorado._shopperDataFns = window.ux.eldorado._shopperDataFns || [];
  window.ux.eldorado._shopperDataFns.push(fn);
};
window.ux.eldorado._onDelayedJSLoaded = function _onDelayedJSLoaded(err) {
  var fn;
  while (fn = window.ux.eldorado._onDelayedJSLoadedFns.shift()) {
    try {
      fn(err);
    } catch(e) {
    }
  }
};
window.addEventListener('load', function loadDeferredScripts() {
  var el, els = [], numScriptsRequested = 5;
  function createScript(src) {
    var el = document.createElement('script');
    el.async = false;
    el.onload = checkIfLoadComplete;
    el.onerror = handleLoadError;
    el.src = src;
    return el;
  }
  function checkIfLoadComplete() {
    if (!--numScriptsRequested) {
      window.ux.eldorado._onDelayedJSLoaded();
    }
  }
  function handleLoadError() {
    if (!this) return;
    var parent;
    if (this.parentNode) {
      parent = this.parentNode;
      this.parentNode.removeChild(this);
    }
    this.onerror = this.onload = null;

    if (!this.isRetry && parent) {
      // Retry once
      var el = createScript(this.src);
      el.isRetry = true;
      parent.appendChild(el);
    } else {
      var errorMessage = 'Error: failed to load "' + this.src + '"';
      window.ux.eldorado._onDelayedJSLoaded(new Error(errorMessage));
    }
  }
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/3e8a94a41c68107a23ca7bd9a1ffbf11/tcc.min.js'));
  els.push(createScript('https://img1.wsimg.com/poly/v2/polyfill.min.js?features=Intl.~locale.en-US&rum=0&unknown=polyfill'));
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/ebc92a267e0d24167da2dbf313668ed2/vendor.min.js'));
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/125a41a44d6cfb68ddafed7ae5fe9c12/uxcore2.min.js'));
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/6b879ed2c41fa8b293bf04be61d727f3/salesheader.min.js'));
  var scriptsParent = document.getElementsByTagName('script')[0].parentNode;
  while (el = els.shift()) scriptsParent.appendChild(el);
});