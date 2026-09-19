nike.requestScripts("nike.exp.global.CookieSettingsCheck", function () {
        nike.exp.global.CookieSettingsCheck.queueFPCall(function() {
          nike.loadExternalResources("https://web.nike.com/tesla-analytics/analytics-store-desktop.js");
        });
      }, true);