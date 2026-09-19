require('expads/flexCardSet', function(flexCardSet) {
      var adgroup = flexCardSet("native-DEFAULT-NT", "DEFAULT-display-on-adsrender");
      
        if (adgroup && typeof(adgroup.registerPostUpdateFunction) === 'function') {
          adgroup.registerPostUpdateFunction(function (data, displayed) {
            if (displayed) {
              require('jquery', function($) {
                $('#DEFAULT-NT-content-slider').removeData('uitk_contentSlider').uitk_contentSlider();
              });
            }
          });
        }
      
    });