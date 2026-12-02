(function() {
  function addOnLoad(func) {
    window.onload = (function(old) {
      return (typeof(old) === 'function') ? function() { old(); func(); } : func;
    })(window.onload);
  }
  addOnLoad(function() {
    var parent = document.getElementsByTagName('head')[0];
    var el = document.createElement('script');
    el.src = '//img1.wsimg.com/ux/1.3.37-brand/js/uxcore.en.min.js';
    parent.appendChild(el);
    ux.ready(function() {
      ux.jQuery = $;
      var el2 = document.createElement('script');
      el2.src = '//img1.wsimg.com/ux/eldorado/1.5.65/js/salesheader.min.js';
      parent.appendChild(el2);
    });
  });
})();