(function () {
    var data = window._Dyn.create("#tb-djs-wml-data");
    _wml.config = {ccm: data.get("ccm"), ui: data.get("uiConfig"), expoCookies: data.get("expoCookies")};
    _wml.correlationId = data.get("correlationId");
    _wml.jwt = data.get("jwt");
    _wml.envInfo = data.get("envInfo");
    window._exp = data.get("expData");
  })();