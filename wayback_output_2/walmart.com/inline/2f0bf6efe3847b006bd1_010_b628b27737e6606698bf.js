(function (){function t(t,d,o){var c;t&&d&&o&&(c=new RegExp(d,"g"),function t(n){for(var e in n)n[e]&&("object"==typeof n[e]?t(n[e]):"string"==typeof n[e]&&0<=n[e].indexOf(d)&&(n[e]=n[e].replace(c,o)))}(t))}if(!window._wml||!document.head||!document.head.getElementsByTagName)return!1;var n=window._wml,e=document.head.getElementsByTagName("script");if(e&&0<e.length)for(var d=0;d<e.length;d++)if("cdnHint"===e[d].getAttribute("id")){n.cdnHost=e[d].getAttribute("src").split("/")[2];break}return n.defaultCdnHost!==n.cdnHost&&(t(window.__WML_REDUX_INITIAL_STATE__,n.defaultCdnHost,n.cdnHost),t(window.__REACT_RESOLVER_PAYLOAD__,n.defaultCdnHost,n.cdnHost),t(n.cdn&&n.cdn.md,n.defaultCdnHost,n.cdnHost),t(n.config&&n.config.ccm,n.defaultCdnHost,n.cdnHost)),!0})()/*RCDN*/;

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

var applicationName = _wml.config.ui.applicationName || "default";

var wpa = (
  _wml.config.ccm.midasConfig.wpa &&
  _wml.config.ccm.midasConfig.wpa !== "false"
);

var wpaForPageType = (
  _wml.config.ccm.midasConfig["wpa." + applicationName] &&
  _wml.config.ccm.midasConfig["wpa." + applicationName] !== "false"
);

var googleAds = (
  _wml.config.ccm.midasConfig.googleAds &&
  _wml.config.ccm.midasConfig.googleAds !== "false"
);

var googleAdsForPageType = (
  _wml.config.ccm.midasConfig["googleAds." + applicationName] &&
  _wml.config.ccm.midasConfig["googleAds." + applicationName] !== "false"
);

var googleAdsForPageTypeLazyLoad = (
  _wml.config.ccm.midasConfig["googleAdsLazyLoad." + applicationName] &&
  _wml.config.ccm.midasConfig["googleAdsLazyLoad." + applicationName] !== "false"
);

if ((wpa && wpaForPageType) || (googleAds && googleAdsForPageType)) {
  var midasScriptEl = document.createElement("script");
  midasScriptEl.src = _wml.config.ccm.midasConfig.midasScript;
  midasScriptEl.async = true;
  document.head.appendChild(midasScriptEl);
}

if (googleAds && googleAdsForPageType && !googleAdsForPageTypeLazyLoad) {
  var googleScriptEl = document.createElement("script");
  googleScriptEl.src = "//www.google.com/adsense/search/ads.js";
  googleScriptEl.async = true;
  document.head.appendChild(googleScriptEl);
};