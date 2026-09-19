nike.requestScripts("nike.exp.global.CookieSettingsCheck", function () {
        nike.exp.global.CookieSettingsCheck.queueFPCall(function() {
          nike.loadExternalResources("http://store.nike.com/cms/analytics-store-desktop.js?buildRev=990af2e76d7dd525306d19095ec8b90a4832e08e");
        });
      }, true);