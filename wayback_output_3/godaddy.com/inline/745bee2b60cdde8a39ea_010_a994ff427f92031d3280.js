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
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/f324e400e43c78b7fdf01f6f101949c1/tcc.min.js'));
  els.push(createScript('https://img1.wsimg.com/poly/v2/polyfill.min.js?features=Promise,Promise.prototype.finally,Intl.~locale.en-US&rum=0&unknown=polyfill'));
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/a3a86add1ed2fd90e95c22380adf8fdf/vendor.min.js'));
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/31018f9137e03819d3332c51aacc9bd1/uxcore2.min.js'));
  els.push(createScript('https://img1.wsimg.com/wrhs-assets/2055e6a5ed898c86b10032c97dd2faf1/salesheader.min.js'));
  var scriptsParent = document.getElementsByTagName('script')[0].parentNode;
  while (el = els.shift()) scriptsParent.appendChild(el);
});