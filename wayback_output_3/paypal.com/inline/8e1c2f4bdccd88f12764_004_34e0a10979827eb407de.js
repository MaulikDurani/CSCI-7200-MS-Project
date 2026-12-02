(function(){
    function loadScript(src, cb) {
      var s, r, t;
      r = false;
      s = document.createElement("script");
      s.type = "text/javascript";
      s.src = src;
      s.onload = s.onreadystatechange = function() {
        if (!r && (!this.readyState || this.readyState == "complete")) {
          r = true;
          cb();
        }
      };
      t = document.getElementsByTagName("body")[0];
      t.appendChild(s);
    }
    function mountCode() {
        if (typeof window !== "undefined" && window.document && window.document.createElement) {
            var appElement = React.createElement(window.PageBundle.default,   {modelData: window.modelData});
            ReactDOM.hydrate(appElement, window.document.getElementById("app-element-mountpoint"));
        }
    }
    window.addEventListener('load', function() {
        loadScript("https://www.paypalobjects.com/marketing-resources/js/eb/bf5fe4eeac75b6f3748b439b2eaa96003441ca.js", mountCode);
    });
})();