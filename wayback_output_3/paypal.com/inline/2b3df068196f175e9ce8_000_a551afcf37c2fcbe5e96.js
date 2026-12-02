(function(){
                        if(typeof PAYPAL.analytics != "undefined"){
                            PAYPAL.core = PAYPAL.core || {};
                            PAYPAL.core['pta'] = PAYPAL.analytics.setup({data:'pgrp=authchallengenodeweb%2Flayouts%2Fmaster.html.dust&page=authchallengenodeweb%2Flayouts%2Fmaster.html.dust&pgst=1672305273927&calc=f914431ae19b4&nsid=3OYZIfJh-6hX9d_jnI7q8m1Woxsseh7A&rsta=en_US&pgtf=Nodejs&env=live&s=ci&ccpg=US&csci=b5f008c2bcb74df594c39155a5ad066e&comp=authchallengenodeweb&tsrce=authchallengenodeweb&cu=0&ef_policy=ccpa', url:'https://t.paypal.com/ts'});
                        }
                    }());