(function(window, undefined) {
    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];

    var slotConfig = {},
        pagePath = "home/all",
        slotIdOverride = "CT1";
    
        slotConfig.id = "DEFAULT-CT1";
    

    slotConfig.width = 970;
    slotConfig.height = 90;

    if (slotIdOverride !== undefined) {
      slotConfig.slotIdOverride = slotIdOverride;
    }
    if (pagePath !== undefined) {
      slotConfig.pagePath = pagePath;
    }
    slotConfig.collapseEmptyDiv = false;

    window.expads.configuration.displayAdSlots.push(slotConfig);
  })(window);