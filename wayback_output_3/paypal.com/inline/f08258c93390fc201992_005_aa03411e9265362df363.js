(function(){
          var callFpti = function(fptiDataString) {
              PAYPAL.core.pta = PAYPAL.analytics.setup({data:fptiDataString, url:'\/\/t.paypal.com\/ts'});
          }

					if(typeof PAYPAL.analytics != "undefined"){
            PAYPAL.core = PAYPAL.core || {};
            var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A&qual=&tmpl=home.dust&pgst=Unknown&lgin=out&vers=&calc=1fd0f6d77fee5&rsta=fr_FR&pgtf=&s=ci&ccpg=fr&csci=88a294dce1fb40999c86357418d0e900&comp=mppnodeweb&tsrce=mppnodeweb&pxpguid=&goal=&fltp=&flnm=&erpg=&erfd=&eccd=&cust=&acnt=&aver=&rstr=&pfid=&bztp=&mbtp=&pgld=Unknown&bzsr=main&bchn=mktg&pgsf=personal&shir=main_mktg_personal_&pros=3&ptnr=&lgcook=0';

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

            //pretify FPTI data for easy reading
            /*
			pgrp=main:mktg:personal::home
			page=main:mktg:personal::home:::
			qual=
			tmpl=home.dust
			pgst=Unknown
			lgin=out
			vers=
			calc=1fd0f6d77fee5
			rsta=fr_FR
			pgtf=
			s=ci
			ccpg=fr
			csci=88a294dce1fb40999c86357418d0e900
			comp=mppnodeweb
			tsrce=mppnodeweb
			pxpguid=
			goal=
			fltp=
			flnm=
			erpg=
			erfd=
			eccd=
			cust=
			acnt=
			aver=
			rstr=
			pfid=
			bztp=
			mbtp=
			pgld=Unknown
			bzsr=main
			bchn=mktg
			pgsf=personal
			shir=main_mktg_personal_
			pros=3
			ptnr=
			lgcook=0
			*/
}
				}());