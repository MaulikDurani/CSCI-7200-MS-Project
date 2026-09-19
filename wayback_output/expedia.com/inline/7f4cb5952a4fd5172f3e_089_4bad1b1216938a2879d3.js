(function(window, undefined) {
    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];

    var slotConfig = {},
        pagePath = "activities/search",
        slotIdOverride = "CM5";

    slotConfig.id = "ACTIVITIES-CM5";
    slotConfig.noRefresh = false;
    
      slotConfig.width = 300;
      slotConfig.height = 250;
    

    if (slotIdOverride !== undefined) {
      slotConfig.slotIdOverride = slotIdOverride;
    }
    if (pagePath !== undefined) {
      slotConfig.pagePath = pagePath;
    }

    window.expads.configuration.displayAdSlots.push(slotConfig);
  })(window);