window.ux = window.ux || {};
window.ux.eldorado = window.ux.eldorado || {};

(function trfqConfig() {
  var w = window;
  var page = w.ux.eldorado.page || {};
  var data = [
    page.shopperId && { shopperId: page.shopperId },
    { privateLabelId: 1 }
  ].filter(Boolean);

  w._gaDataLayer = w._gaDataLayer || [];
  w._gaDataLayer = w._gaDataLayer.concat(data, (w.ux && w.ux.gaconfig) || []);

  w._trfq = w._trfq || [];
  if (!w.trafficTagLoaded) {
    w._trfq.push(['cmdLogPageRequest']);
  }

  w.trafficTagLoaded = true;
})();