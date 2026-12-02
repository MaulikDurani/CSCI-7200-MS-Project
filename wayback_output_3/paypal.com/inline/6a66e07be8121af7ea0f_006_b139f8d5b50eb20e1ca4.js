(function(){
          var callFpti = function(fptiDataString) {
              PAYPAL.core.pta = PAYPAL.analytics.setup({data:fptiDataString, url:'\/\/t.paypal.com\/ts'});
          }

					if(typeof PAYPAL.analytics != "undefined"){
            PAYPAL.core = PAYPAL.core || {};
            var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A5251-5583-5637-5660&qual=&tmpl=home.dust&pgst=Unknown&lgin=out&vers=&calc=e9ded1b1b05c&rsta=en_US&pgtf=&s=ci&ccpg=us&csci=3435d11f1d364e5984e9dadbbed7db21&comp=mppnodeweb&tsrce=mppnodeweb&pxpguid=4478d59215aac1e5e0a71d8affffcde2&goal=&fltp=&flnm=&erpg=&erfd=&eccd=&cust=&acnt=&aver=&rstr=&pfid=&bztp=&mbtp=&xe=2193%2C2329%2C2351%2C2361&xt=5251%2C5583%2C5637%2C5660&pgld=Unknown&bzsr=main&bchn=mktg&pgsf=personal&shir=main_mktg_personal_&pros=3&ptnr=&lgcook=0';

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
			page=main:mktg:personal::home:::5251-5583-5637-5660
			qual=
			tmpl=home.dust
			pgst=Unknown
			lgin=out
			vers=
			calc=e9ded1b1b05c
			rsta=en_US
			pgtf=
			s=ci
			ccpg=us
			csci=3435d11f1d364e5984e9dadbbed7db21
			comp=mppnodeweb
			tsrce=mppnodeweb
			pxpguid=4478d59215aac1e5e0a71d8affffcde2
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
			xe=2193,2329,2351,2361
			xt=5251,5583,5637,5660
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