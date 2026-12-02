nike.requestScripts("nike.exp.global.CookieSettingsCheck", function () {
        nike.exp.global.CookieSettingsCheck.queueFPCall(function() {
          nike.loadExternalResources("http://store.nike.com/cms/analytics-store-desktop.js?buildRev=1e0bf38a2ce26b31c52c0fb32530ee8228f74721");
        });
      }, true);