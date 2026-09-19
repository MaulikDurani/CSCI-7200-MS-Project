(function(undefined) {
    var experiments = {"HOTEL_DIRECT_HIS":{"bucket":0,"exposureLogged":false,"id":24516},"expads_canary_release":{"bucket":0,"exposureLogged":false,"id":15425},"Hotel_Link_Direct":{"bucket":0,"exposureLogged":false,"id":25305},"Ads_Holdout_Group":{"bucket":0,"exposureLogged":false,"id":25690},"HLD_LaQuinta":{"bucket":1,"exposureLogged":false,"id":25883},"Meso_Native_Title_Header":{"bucket":0,"exposureLogged":true,"id":28782},"EnableAdsPerfDataCollection":{"bucket":0,"exposureLogged":true,"id":12730},"MESO_Native_Tiles_With_Logo_Parent":{"bucket":0,"exposureLogged":false,"id":26967}};

    define('adtoolkit/experiments', ['expads'], function(expads) {
      if (expads.experiments && typeof(expads.experiments.addExperiments) === 'function') {
        expads.experiments.addExperiments(experiments);
      }
      return expads.experiments;
    });
  })();