requirejs.config({
          baseUrl: '/c/061216/etc/designs/chase-ux/clientlibs/chase-ux/js',
          paths: {
              "adservice": "https://sites.chase.com/apps/campaignmanagement/clientlibs/slotplacement/js/slotplacement.min",
              "slotplacement/slotplacementconfig" : "https://sites.chase.com/services/campaignmanagement/clientconfig.slotplacementconfig",
              "content/conf/appsconfig": tagManagerConfig.tagServer + "/etc/chase/appsconfig"
          }
      });
      define("jquery", [], function () { return jQuery; });
      define("slotplacement/clientconfig", function() {
        return {
          timeout : "1000"
        }
      });