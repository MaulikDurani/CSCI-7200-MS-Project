(function(){
          var callFpti = function(fptiDataString) {
              PAYPAL.core.pta = PAYPAL.analytics.setup({data:fptiDataString, url:'\/\/t.paypal.com\/ts'});
          }

					if(typeof PAYPAL.analytics != "undefined"){
            PAYPAL.core = PAYPAL.core || {};
            var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A5251-5583&qual=&tmpl=home.dust&pgst=Unknown&lgin=out&vers=&calc=4f8799158627&rsta=en_US&pgtf=&s=ci&ccpg=us&csci=2b003e44672044649ad693e82ae55518&comp=mppnodeweb&tsrce=mppnodeweb&pxpguid=a49031871590a113914c1558ffffe33d&goal=&fltp=&flnm=&erpg=&erfd=&eccd=&cust=&acnt=&aver=&rstr=&pfid=&bztp=&mbtp=&xe=2193%2C2329&xt=5251%2C5583&pgld=Unknown&bzsr=main&bchn=mktg&pgsf=personal&shir=main_mktg_personal_&pros=3&ptnr=&lgcook=0';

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
			page=main:mktg:personal::home:::5251-5583
			qual=
			tmpl=home.dust
			pgst=Unknown
			lgin=out
			vers=
			calc=4f8799158627
			rsta=en_US
			pgtf=
			s=ci
			ccpg=us
			csci=2b003e44672044649ad693e82ae55518
			comp=mppnodeweb
			tsrce=mppnodeweb
			pxpguid=a49031871590a113914c1558ffffe33d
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
			xe=2193,2329
			xt=5251,5583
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