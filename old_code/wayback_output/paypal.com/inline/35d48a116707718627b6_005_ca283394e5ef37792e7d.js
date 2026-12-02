(function(){
          var callFpti = function(fptiDataString) {
              PAYPAL.core.pta = PAYPAL.analytics.setup({data:fptiDataString, url:'\/\/t.paypal.com\/ts'});
          }

					if(typeof PAYPAL.analytics != "undefined"){
            PAYPAL.core = PAYPAL.core || {};
            var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A&qual=&tmpl=home.dust&pgst=Unknown&lgin=out&vers=&calc=e2c479869a21b&rsta=en_US&pgtf=&s=ci&ccpg=us&csci=13a27101d62e458eb6ce4cc97a5693b7&comp=mppnodeweb&tsrce=donatenodeweb&pxpguid=&goal=&fltp=&flnm=&erpg=&erfd=&eccd=&cust=&acnt=&aver=&rstr=&pfid=&bztp=&mbtp=&psps=%7B%22pp.868%22%3A%22-1%22%7D&xe=&xt=&pgld=Unknown&bzsr=main&bchn=mktg&pgsf=personal&shir=main_mktg_personal_&pros=3&ptnr=&lgcook=0';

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