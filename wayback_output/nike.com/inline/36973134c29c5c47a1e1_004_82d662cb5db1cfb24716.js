nike.requestScripts("nike.exp.global.CookieSettingsCheck", function () {
        nike.exp.global.CookieSettingsCheck.queueFPCall(function() {
          nike.loadExternalResources("http://store.nike.com/cms/analytics-store-desktop.js?buildRev=43144846afd4b0841f9be57657a2e1d74e3984d1");
        });
      }, true);