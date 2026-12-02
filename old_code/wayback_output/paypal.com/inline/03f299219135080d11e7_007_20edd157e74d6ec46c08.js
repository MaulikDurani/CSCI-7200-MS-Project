(function(){
                    var callFpti = function(fptiDataString) {
                        PAYPAL.core.pta = PAYPAL.analytics.setup({data:fptiDataString, url:'\/\/t.paypal.com\/ts'});
                    }

					if(typeof PAYPAL.analytics != "undefined"){

                        PAYPAL.core = PAYPAL.core || {};

                        var  fptiDataString = 'pgrp=main%3Amktg%3Apersonal%3A%3Ahome&page=main%3Amktg%3Apersonal%3A%3Ahome%3A%3A%3A3147&qual=&tmpl=home.dust&pgst=Unknown&lgin=out&vers=&calc=1c7670f068e17&rsta=en_US&pgtf=&s=ci&ccpg=us&csci=111cbf6687c043e7832333f221251471&goal=&fltp=&flnm=&erpg=&erfd=&eccd=&cust=&acnt=&aver=&rstr=&pfid=&bztp=&mbtp=&pxpguid=61c46dbd1500a4a1aef7a7d4ff338bc2&psps=pp.26%2Cpp.27&xe=1370&xt=3147&pgld=Unknown&bzsr=main&bchn=mktg&pgsf=personal&shir=main_mktg_personal_&pros=3&ptnr=&lgcook=0';

                        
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