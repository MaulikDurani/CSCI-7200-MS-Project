(function() {
  function asyncLoad(src, callback) {
    if(window.addEventListener) {
      window.addEventListener('load', function () { insertScript(src, callback); } ,false);
    }
    else if(window.attachEvent) {
      window.attachEvent('onload', function () { insertScript(src, callback); } );
    }
    else {
      setTimeout(function() { insertScript(src, callback); }, 2000);
    }
  }

  function insertScript(src, callback) {
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = src;

    if (callback) {
      script.onload = callback;
    }

    document.body.appendChild(script);
  }

  window.lazy = window.lazy || {};
  window.lazy.asyncLoad = asyncLoad;
  window.lazy.insertScript = insertScript;
})();