require(['gc/pageModel', 'jquery', 'dctk/dctk'], function (pageModel, $, dctk) {
        var user = pageModel.user;
        var site = pageModel.site;
        var modE2EWhiteRecognisedNonUSExpId = 24998;
        var modE2EWhiteRecognisedUSExpId = 16349;
        var userType = (user) ? user.userStatus : undefined;
        var el = $('.member-pricing-wizard-message');
        if (userType === 'Identified' || userType === 'AUTHENTICATED') {
          if (window.modRebrandingExperimentEnabledNonUS) {
            evaluateExperiment(modE2EWhiteRecognisedNonUSExpId);
               } else if (window.memberOnlyDealsEnabled) {
               if (!window.modOptimisedE2eIdentifiedExpEnabled) {
               evaluateExperiment(modE2EWhiteRecognisedUSExpId);
               }
             }
            else {
             el.show();
           }
        }

        function evaluateExperiment(experimentId) {
            dctk.evaluateExperimentAndLog({
                id: experimentId,
                guid: pageModel.user.guid,
                tpid: pageModel.site.tpid,
                eapid: pageModel.site.eapid,
                callback: function (experiment) {
                    if (experiment.value === 0) {
                        el.show();
                    }
                }
            });
        }

    })