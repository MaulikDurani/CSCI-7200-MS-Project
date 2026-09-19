requirejs.config({
                    baseUrl: '/c/121020/etc/designs/chase-ux/clientlibs/chase-ux/js',
                    paths: {
                      "adservice": "https://static.chasecdn.com/web/marketing-ui/web-ads-configs/prd/marketing-loader",
                      "content/conf/appsconfig": tagManagerConfig.tagServer + "/etc/chase/appsconfig",
                      "main": "main-index/main"
                    }
                  });
                  define("jquery", [], function () { return jQuery; });
                  define("slotplacement/clientconfig", function() {
                    return {
                      timeout : "4000"
                    }
                  });