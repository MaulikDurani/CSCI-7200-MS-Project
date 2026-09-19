require(['expads', 'marqueeAds'], function (expads, marqueeAds) {
      expads.slots = expads.slots || {};
      expads.slots.MARQUEE = marqueeAds;
    });
    require(['jquery', './primary-content-painted'], function($) {
      
      backgroundImageLoaded($('#hero-banner')[0], marqueeImageSuccess, marqueeImageFail, 6000);
    });