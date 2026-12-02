(function() {
  function addOnLoad(func) {
    window.onload = (function(old) {
      return (typeof(old) === 'function') ? function() { old(); func(); } : func;
    })(window.onload);
  }
  addOnLoad(function() {
    var parent = document.getElementsByTagName('head')[0];
    var el = document.createElement('script');
    el.src = '//img1.wsimg.com/ux/1.3.46-brand/js/uxcore.en.min.js';
    parent.appendChild(el);

    if (window.ux.eldorado && window.ux.eldorado.loadTcc) {
      window.ux.eldorado.loadTcc();
    }

    ux.ready(function() {
      ux.jQuery = $;
      var el2 = document.createElement('script');
      el2.src = '//img1.wsimg.com/ux/eldorado/1.5.100/js/salesheader.min.js';
      parent.appendChild(el2);
    });
  });
})();