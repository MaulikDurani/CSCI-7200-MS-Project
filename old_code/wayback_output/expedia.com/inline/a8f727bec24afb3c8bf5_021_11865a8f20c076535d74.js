require(['storefrontPageModel', 'dctk/dctk'], function (pageModel, dctk) {
                    if (window.dctk && dctk.logExperiment) {
                        if (window.mesoNativeMarqueeValidToLog) {
                            dctk.logExperiment({
                                id: window.mesoNativeMarqueeChildId,
                                guid: pageModel.guid,
                                callback: logExperimentCallback
                            });
                        }
                    }
                });