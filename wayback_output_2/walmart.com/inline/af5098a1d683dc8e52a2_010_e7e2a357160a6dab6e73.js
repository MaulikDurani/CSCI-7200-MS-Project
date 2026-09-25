(function (){function t(t,n,e){function d(t){for(var c in t)t[c]&&("object"==typeof t[c]?d(t[c]):"string"==typeof t[c]&&t[c].indexOf(n)>=0&&(t[c]=t[c].replace(o,e)))}var o;t&&n&&e&&(o=new RegExp(n,"g"),d(t))}if(!window._wml||!document.head||!document.head.getElementsByTagName)return!1;var n=window._wml,e=document.head.getElementsByTagName("script");if(e&&e.length>0)for(var d=0;d<e.length;d++)if("cdnHint"===e[d].getAttribute("id")){n.cdnHost=e[d].getAttribute("src").split("/")[2];break}return n.defaultCdnHost!==n.cdnHost&&(t(window.__WML_REDUX_INITIAL_STATE__,n.defaultCdnHost,n.cdnHost),t(window.__REACT_RESOLVER_PAYLOAD__,n.defaultCdnHost,n.cdnHost),t(n.cdn&&n.cdn.md,n.defaultCdnHost,n.cdnHost),t(n.config&&n.config.ccm,n.defaultCdnHost,n.cdnHost)),!0})()/*RCDN*/;

(function (midasConfig, appDeferred) {
  var loadAds = function () {
    function getCookie(name) {
      var val = null;
      var nameEQ = window.escape(name) + "=";
      var cookie = document.cookie;
      if (cookie === null) {
        return val;
      }
      var ca = cookie.split(";");
      for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) === " ") {
          c = c.substring(1, c.length);
        }
        if (c.indexOf(nameEQ) === 0) {
          val = window.unescape(c.substring(nameEQ.length, c.length));
        }
      }
      return val;
    }
    var displayAds = (midasConfig && midasConfig.displayAds && midasConfig.displayAds !== "false");
    if (displayAds) {
      var MDABT = getCookie("MDABT");
      var midasDisplayScript = midasConfig["test-" + MDABT] || midasConfig.midasDisplayScript;
      var midasDisplayScriptEl = document.createElement("script");
      // TODO: remove once there is a react global solution
      // handle onerror if not already handled
      var catchError = midasConfig.catchError;
      var catchErrorLimit = midasConfig.catchErrorLimit;
      catchErrorLimit = parseInt(catchErrorLimit, 10) || 10;
      if (catchError) {
        window._cachedError = [];
        var counter = 1;
        var onError = window.onerror;
        window.onerror = function (message, file, line, col, error) {
          if (onError) {
            onError.apply(this, arguments)
          }
          _cachedError.push({
            counter: counter++,
            timestamp: Date.now(),
            message: message, file: file, line: line, col: col,
            stack: error ? error.stack : null
          });
          if (_cachedError.length > catchErrorLimit) {
            _cachedError = _cachedError.slice(0, catchErrorLimit);
          }
        };
      }

      // Adding CORS attribute here to enable parent page to read the exceptions thrown.
      var enableCORS = midasConfig.enableCORS;
      if (enableCORS && midasDisplayScript && midasDisplayScript.indexOf('i5.walmartimages.com') > -1) {
        // support for IE11
        midasDisplayScriptEl.setAttribute("crossorigin", "anonymous");

      }
      midasDisplayScriptEl.async = true;
      midasDisplayScriptEl.src = midasDisplayScript;
      document.head.appendChild(midasDisplayScriptEl);

      var googleScriptEl = document.createElement("script");
      googleScriptEl.src = "//www.googletagservices.com/tag/js/gpt.js";
      googleScriptEl.async = true;
      document.head.appendChild(googleScriptEl);
    }
  }
  // if it needs to be deferred to add the ads when the ccm value is on
  // and it only applies to certain app when default setting turns it on
  if (midasConfig.deferred && appDeferred) {
    window._wml.loadAds = loadAds;
  } else {
    loadAds();
  }
})(window._wml && _wml.config && _wml.config.ccm && _wml.config.ccm.midasConfig,
  window._wml && _wml.config && _wml.config.ui && _wml.config.ui.midasConfig
  && _wml.config.ui.midasConfig.deferred);

var googleAds = (_wml.config.ccm.midasConfig.googleAds &&
  _wml.config.ccm.midasConfig.googleAds !== "false")

var wpa = (_wml.config.ccm.midasConfig.wpa &&
  _wml.config.ccm.midasConfig.wpa !== "false");
if (googleAds || wpa) {
  var midasScriptEl = document.createElement("script");
  midasScriptEl.src = _wml.config.ccm.midasConfig.midasScript;
  midasScriptEl.async = true;
  document.head.appendChild(midasScriptEl);
}

if(googleAds) {
  var googleScriptEl = document.createElement("script");
  googleScriptEl.src = "//www.google.com/adsense/search/ads.js";
  googleScriptEl.async = true;
  document.head.appendChild(googleScriptEl);
};