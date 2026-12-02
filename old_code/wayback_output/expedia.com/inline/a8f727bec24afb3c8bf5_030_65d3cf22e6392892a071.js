require('expads/flexCardSet', function(flexCardSet) {
      var adgroup = flexCardSet("native-DEFAULT-NT", "DEFAULT-display-on-adsrender","ad-native-flex");
      
        require('expads',function(expads) {
          if(expads.events && expads.events.postNativeAdsAreLoaded) {
            expads.events.postNativeAdsAreLoaded.attachHandler(function(format) {
              if(format=='nt') {
                $('#DEFAULT-NT-content-slider').removeData('uitk_carousel').uitk_carousel();
              }
            });
          }
        });
      
      
        require('jquery', function($) {
          $('#DEFAULT-header').text('Inspiration For Your Next Trip');
        });
      
    });