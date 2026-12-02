(function(){
          var callFpti = function(fptiDataString) {
              PAYPAL.core.pta = PAYPAL.analytics.setup({data:fptiDataString, url:'\/\/t.paypal.com\/ts'});
          }

					if(typeof PAYPAL.analytics != "undefined"){

            PAYPAL.core = PAYPAL.core || {};

            var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A5042-4680&qual=&tmpl=home.dust&pgst=Unknown&lgin=out&vers=&calc=3bbc272ead795&rsta=en_US&pgtf=&s=ci&ccpg=us&csci=a02a530ffed645dfadf15de374b66100&comp=mppnodeweb&tsrce=mppnodeweb&pxpguid=e11ebdac1570a113d174741fffffe301&goal=&fltp=&flnm=&erpg=&erfd=&eccd=&cust=&acnt=&aver=&rstr=&pfid=&bztp=&mbtp=&xe=2113%2C1997&xt=5042%2C4680&pgld=Unknown&bzsr=main&bchn=mktg&pgsf=personal&shir=main_mktg_personal_&pros=3&ptnr=&lgcook=0';

            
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