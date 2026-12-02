(function(){
  var ux = window.ux || {};
  function ready(fn) { ux.fns.push(fn); }
  ux.fns = [];
  ux.ready = ready;
  window.ux = ux;
})();