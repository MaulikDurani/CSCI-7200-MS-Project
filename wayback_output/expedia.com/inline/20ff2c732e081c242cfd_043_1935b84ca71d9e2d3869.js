(function(undefined) {
    var experiments = {"expads_canary_release":{"bucket":0,"exposureLogged":false,"id":15425},"PILazyLoadAdsTest":{"bucket":0,"exposureLogged":true,"id":10322},"EnableAdsPerfDataCollection":{"bucket":0,"exposureLogged":true,"id":12730}};

    define('adtoolkit/experiments', ['expads'], function(expads) {
      if (expads.experiments && typeof(expads.experiments.addExperiments) === 'function') {
        expads.experiments.addExperiments(experiments);
      }
      return expads.experiments;
    });
  })();