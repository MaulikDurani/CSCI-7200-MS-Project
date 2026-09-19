(function(window, undefined) {
    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];

    var slotConfig = {},
        pagePath = "home/all",
        slotIdOverride = "CT3";
    
        slotConfig.id = "DEFAULT-CT3";
    

    slotConfig.width = 468;
    slotConfig.height = 60;

    if (slotIdOverride !== undefined) {
      slotConfig.slotIdOverride = slotIdOverride;
    }
    if (pagePath !== undefined) {
      slotConfig.pagePath = pagePath;
    }
    slotConfig.collapseEmptyDiv = false;

    window.expads.configuration.displayAdSlots.push(slotConfig);
  })(window);