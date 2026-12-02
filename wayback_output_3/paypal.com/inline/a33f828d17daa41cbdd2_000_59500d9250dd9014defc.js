(function(){
                        if(typeof PAYPAL.analytics != "undefined"){
                            PAYPAL.core = PAYPAL.core || {};
                            PAYPAL.core['pta'] = PAYPAL.analytics.setup({data:'pgrp=authchallengenodeweb%2Flayouts%2Fmaster.html.dust&page=authchallengenodeweb%2Flayouts%2Fmaster.html.dust&pgst=1678693641794&calc=f74468594ec99&nsid=1s8blbDMJUSKPWG4NOARn6nh3fE36otO&rsta=en_US&pgtf=Nodejs&env=live&s=ci&ccpg=US&csci=c1e534ca811d4c6cb7b22f3c4de84208&comp=authchallengenodeweb&tsrce=authchallengenodeweb&cu=0&ef_policy=ccpa&xe=107095&xt=132996', url:'https://t.paypal.com/ts'});
                        }
                    }());