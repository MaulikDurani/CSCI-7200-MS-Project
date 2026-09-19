require(["main"], function () {
              
              var cookieConfig = {
                  homeEquityCookie: false,
                  mortgageCookie: false
              };
              require(["amd/cookie.chase-campaign"], function (ChaseCampaign) {
                  ChaseCampaign.init(cookieConfig);
              });
              
          });