(function () {
  function getCookie(name) {
    if (name) {
      var cookieRegex = new RegExp(name + "=([^\\s;]*)");
      var sMatch = document.cookie.match(cookieRegex);
      if (sMatch && sMatch[1]) {
        return decodeURIComponent(sMatch[1]);
      }
    }
    return "";
  };

  function get(path, obj) {
    try {
      var val;
      var paths = typeof path === "string" ? path.split(".") : path;
      if (obj && typeof (obj) === "object") {
        paths.forEach(function (k, i) {
          if (i === 0) {
            val = obj[k];
          } else if (val) {
            val = val[k];
          }
        });
      }
      return val;
    } catch (e) {
      // In case of an error, prevents side effects on page level
      return;
    }
  };

  function getMidasConfig() {
    return get('_wml.config.ccm.midasConfig', window) || {};
  };
  function getMidasUiConfig() {
    return get('_wml.config.ui.midasConfig', window) || {};
  };

  function loadScript(scriptUrl) {
    var script = document.createElement("script");
    script.async = true;
    script.src = scriptUrl;
    document.head.appendChild(script);
  };

  function loadAds() {
    if (!loadAds.loaded) {
      var hasPerfMark = !!get('performance.mark', window);
      if (hasPerfMark) {
        // For some reason it causes an error when you store the reference of the mark fn.
        window.performance.mark('load-midas-display');
      }
      loadAds.loaded = true;
      var midasConfig = getMidasConfig();
      var displayAds = (midasConfig.displayAds !== "false");
      if (displayAds) {
        var MDABT = getCookie("MDABT");
        var midasDisplayScript = midasConfig["test-" + MDABT] || midasConfig.midasDisplayScript;
        var gptUrl = "//www.googletagservices.com/tag/js/gpt.js";
        loadScript(midasDisplayScript);
        loadScript(gptUrl);
      }
    }
  };
  var loadEvent = (
    getCookie('loadEvent') ||
    getMidasUiConfig()['loadEvent'] ||
    getMidasConfig()['loadEvent'] ||
    'instant'
  );
  window._wml.adLoader = function () {
    var eventListeners = {};
    return {
      fireEvent: function fireEvent(eventName) {
        var listeners = eventListeners[eventName];

        if (listeners) {
          listeners.forEach(function (listener) {
            listener();
          });
        }
      },
      subscribe: function subscribe(eventName, listener) {
        if (!eventListeners[eventName]) {
          eventListeners[eventName] = [];
        }

        eventListeners[eventName].push(listener);
      }
    };
  }();

  _wml.adLoader.subscribe(loadEvent, loadAds);
  _wml.adLoader.fireEvent('instant'); // Default load ads immediately
})();