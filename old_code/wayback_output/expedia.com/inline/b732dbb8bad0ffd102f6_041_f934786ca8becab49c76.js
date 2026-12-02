require(['storefrontPageModel','dctk/dctk'], function (pageModel,dctk) {
                if(window.dctk && dctk.logExperiment){
                    var eapid=0, tpid=1;
                    var userInteractionCheck = false;
                    var isHomePage = (launchPageType === 'home') ? true : false;
                    if (pageModel.hasOwnProperty("userInteraction") && pageModel.userInteraction.hasOwnProperty("context")
                            && pageModel.userInteraction.context.hasOwnProperty("site")) {
                        eapid = pageModel.userInteraction.context.site.eapid;
                        tpid = pageModel.userInteraction.context.site.tpid;
                        userInteractionCheck = true;
                    }
                    dctk.logExperiment({
                        "id": 13696,
                        "guid": pageModel.guid,
                        callback: logExperimentCallback
                    });
                    if(isMobile === "true" && siteid == 1){
                          dctk.logExperiment({
                              "id": 13980,
                              "guid": pageModel.guid,
                              callback: logExperimentCallback
                          });
                        if (isTablet === "false") {
                            dctk.logExperiment({
                                "id" : 15809,
                                "guid" : pageModel.guid,
                                callback: logExperimentCallback
                            });
                            dctk.logExperiment({
                                "id" : 15774,
                                "guid" : pageModel.guid,
                                callback: logExperimentCallback
                            });
                        }
                    }
        
                dctk.logExperiment({"id": 13856,"value": 1,"guid": pageModel.guid,"tpid": siteid,"eapid": 0,callback: logExperimentCallback});
            
                }
            });
            require(['dctk/dctk'], function (dctk) {
                var status = (window.isAdblockerDisabled) ? "off" : "on";
                if (dctk && dctk.logging && dctk.logging.logMessage && typeof dctk.logging.logMessage === 'function') {
                    dctk.logging.logMessage('sf-web:ad-block', {status: status});
                }
            });