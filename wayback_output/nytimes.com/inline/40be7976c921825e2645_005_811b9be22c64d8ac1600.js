(function fidesScript(staticAssetURL, win) {
  var FIDES_ID = 'nyt-fides';
  var FIDES_INDEX = 16;
  var LOOKUP_NAME = 'nyt-purr=';
  var OVERRIDE_NAME = 'override-purr=';
  var searchStrObj = new URLSearchParams(win.location.search);
  var getCookieVal = function getCookieVal(name) {
    var purrVal = win.document.cookie.split(';').find(function (cookie) {
      return cookie.includes(name);
    }) || '';
    return purrVal.replace(name, '').trim().charAt(FIDES_INDEX);
  };
  var isFidesEligible = function isFidesEligible() {
    var _win$config, _win$config$tc_info, _win$config$tc_info$f;
    var fidesOverride = searchStrObj.get('fides-override');
    var fidesTCF = getCookieVal(LOOKUP_NAME);
    var overrideTCF = getCookieVal(OVERRIDE_NAME);
    var hasTCInfo = ((_win$config = win.config) === null || _win$config === void 0 ? void 0 : (_win$config$tc_info = _win$config.tc_info) === null || _win$config$tc_info === void 0 ? void 0 : (_win$config$tc_info$f = _win$config$tc_info.fides_string) === null || _win$config$tc_info$f === void 0 ? void 0 : _win$config$tc_info$f.length) > 0;
    return fidesOverride === 'true' || hasTCInfo || overrideTCF === 's' || fidesTCF === 's';
  };
  var isFidesAllowed = function isFidesAllowed() {
    var fidesToggle = searchStrObj.get('fides-toggle');
    return fidesToggle === 'true' || win.hybrid;
  };
  var hasFidesLoaded = function hasFidesLoaded() {
    return win.document.getElementById(FIDES_ID) !== null;
  };
  if (!isFidesAllowed()) return;
  function loadFides() {
    if (hasFidesLoaded()) {
      return;
    }
    if (isFidesEligible()) {
      var script = document.createElement('script');
      script.id = FIDES_ID;
      script.src = staticAssetURL;
      win.document.head.appendChild(script);
    }
  }
  loadFides();
  win.addEventListener('initWebview:ios', loadFides);
  win.fidesUtils = {
    isFidesAllowed: isFidesAllowed,
    isFidesEligible: isFidesEligible
  };
})('https://static01.nyt.com/vi-assets/static-assets/fides-01b39ef33b0909c375c0f07152fc7726.js', window);