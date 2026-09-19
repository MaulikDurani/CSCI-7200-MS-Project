(function(){
            var callFpti = function(fptiDataString) {
              PAYPAL.core.pta = PAYPAL.analytics.setup({
                data:fptiDataString,
                trackCPL: true,
                url:'\/\/t.paypal.com\/ts'
              });
          }
         if(typeof PAYPAL.analytics !== "undefined") {
            PAYPAL.core = PAYPAL.core || {};
            var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A&pgst=Unknown&calc=7096449751ea2&rsta=en_US&pgtf=Nodejs&env=live&s=ci&ccpg=us&csci=3dfec0c86877450cae73fce8fe3d0f70&comp=mppnodeweb&tsrce=mppnodeweb&cu=0&pgld=Unknown&bzsr=main&bchn=mktg&tmpl=home.dust&pgsf=personal&lgin=out&shir=main_mktg_personal_&pros=3&lgcook=0';

            // Pass Google Analytics Client ID to FPTI
            if (typeof ga !== 'undefined' && ga !== null) {
                ga(function(tracker) {
                  var gaClientId = tracker.get('clientId');
                  if (gaClientId) {
                    fptiDataString += "&gacook=" + gaClientId;
                  }
                  callFpti(fptiDataString);
                });
            }
            else {
                callFpti(fptiDataString);
            }
            }
          }());