requirejs.config({
                  baseUrl: '/c/060919/etc/designs/chase-ux/clientlibs/chase-ux/js',
                  paths: {
                      "adservice": "https://sites.chase.com/apps/campaignmanagement/clientlibs/slotplacement/js/decisionengine.min",
                      "slotplacement/slotplacementconfig" : "https://sites.chase.com/services/campaignmanagement/clientconfig.adframeworkconfig",
                      "content/conf/appsconfig": tagManagerConfig.tagServer + "/etc/chase/appsconfig",
                      "main": "main-home/main"
                  }
              });
              define("jquery", [], function () { return jQuery; });
              define("slotplacement/clientconfig", function() {
                return {
                  timeout : "4000"
                }
              });