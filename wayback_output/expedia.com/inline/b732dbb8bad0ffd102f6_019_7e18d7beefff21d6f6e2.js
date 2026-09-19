require(['expads', 'marqueeAds'], function (expads, marqueeAds) {
      expads.slots = expads.slots || {};
      expads.slots.MARQUEE = marqueeAds;
    });
    require(['jquery', './primary-content-painted'], function($) {
      additionalAdPlacementImageLoaded([$('#COREW1')[0],$('#COREW2')[0],$('#COREW3')[0],$('#COREW4')[0],$('#COREW5')[0]], additionalAdSuccess, additionalAdSuccess, additionalAdFail, 6000);
      backgroundImageLoaded($('#hero-banner')[0], marqueeImageSuccess, marqueeImageFail, 6000);
    });