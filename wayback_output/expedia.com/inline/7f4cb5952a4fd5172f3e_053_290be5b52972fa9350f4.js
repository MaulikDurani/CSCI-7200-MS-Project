(function(window, undefined) {
    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];

    var slotConfig = {},
        pagePath = "activities/search",
        slotIdOverride = "CT2";

    slotConfig.id = "ACTIVITIES-CT2";
    slotConfig.noRefresh = false;
    
      slotConfig.width = 728;
      slotConfig.height = 90;
    

    if (slotIdOverride !== undefined) {
      slotConfig.slotIdOverride = slotIdOverride;
    }
    if (pagePath !== undefined) {
      slotConfig.pagePath = pagePath;
    }

    window.expads.configuration.displayAdSlots.push(slotConfig);
  })(window);