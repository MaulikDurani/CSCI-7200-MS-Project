(function(window, undefined) {
    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];

    var slotConfig = {},
        pagePath = "cruises/search",
        slotIdOverride = "CT3";

    slotConfig.id = "CRUISES-CT3";
    slotConfig.noRefresh = false;
    
      slotConfig.width = 468;
      slotConfig.height = 60;
    

    if (slotIdOverride !== undefined) {
      slotConfig.slotIdOverride = slotIdOverride;
    }
    if (pagePath !== undefined) {
      slotConfig.pagePath = pagePath;
    }

    window.expads.configuration.displayAdSlots.push(slotConfig);
  })(window);