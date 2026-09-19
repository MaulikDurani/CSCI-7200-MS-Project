(function(undefined) {
    var experiments = {"HOTEL_DIRECT_HIS":{"bucket":0,"exposureLogged":false,"id":24516},"expads_canary_release":{"bucket":0,"exposureLogged":false,"id":15425},"EnableAdsPerfDataCollection":{"bucket":1,"exposureLogged":true,"id":12730}};

    define('adtoolkit/experiments', ['expads'], function(expads) {
      if (expads.experiments && typeof(expads.experiments.addExperiments) === 'function') {
        expads.experiments.addExperiments(experiments);
      }
      return expads.experiments;
    });
  })();