(function (midasConfig, appDeferred) {
  var loadAds = function () {
    var displayAds = (midasConfig && midasConfig.displayAds && midasConfig.displayAds !== "false");
    if (displayAds) {
      var MDABT = getCookie("MDABT");
      var midasDisplayScript = midasConfig["test-" + MDABT] || midasConfig.midasDisplayScript;
      var midasDisplayScriptEl = document.createElement("script");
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
  function getCookie(name) {
    if(name) {
      var cookieRegex = new RegExp(name + "=([^\\s;]*)");
      var sMatch = (document.cookie).match(cookieRegex);
      if (sMatch && sMatch[1]) {
        return decodeURIComponent(sMatch[1]);
      }
    }
    return "";
  }
})(window._wml && _wml.config && _wml.config.ccm && _wml.config.ccm.midasConfig,
  window._wml && _wml.config && _wml.config.ui && _wml.config.ui.midasConfig
  && _wml.config.ui.midasConfig.deferred);