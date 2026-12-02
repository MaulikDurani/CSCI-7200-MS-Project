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
  var el, els = [], numScriptsRequested = 6;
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
  els.push(createScript('https://img6.wsimg.com/wrhs/4b3af0991ebacd694565cc31a0bacf93/tcc.min.js'));
  els.push(createScript('https://img6.wsimg.com/poly/v3/polyfill.min.js?features=Promise,Promise.prototype.finally,fetch,AbortController,Intl.~locale.en-US&rum=0&unknown=polyfill&flags=gated'));
  els.push(createScript('https://img6.wsimg.com/wrhs/1b16493c3995bee3e90432969dc5011e/vendor.min.js'));
  els.push(createScript('https://img6.wsimg.com/wrhs/7cc7c0a8f263804f64ff273464001acf/uxcore2.min.js'));
  els.push(createScript('https://img6.wsimg.com/wrhs/53d6511fa8d05e7450917d4bc088736b/heartbeat.min.js'));
  els.push(createScript('https://img6.wsimg.com/wrhs/9e24b46ea69c9b4180f3ca4deeddbf24/salesheader.min.js'));
  var scriptsParent = document.getElementsByTagName('script')[0].parentNode;
  while (el = els.shift()) scriptsParent.appendChild(el);
});