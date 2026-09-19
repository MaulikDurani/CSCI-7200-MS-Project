(function(window, undefined) {
    window.expads = window.expads || {};
    window.expads.configuration = window.expads.configuration || {};
    window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];

    var slotConfig = {},
        pagePath = "home/all",
        slotIdOverride = "CM2";
    
        slotConfig.id = "DEFAULT-CM2";
    

    slotConfig.width = 300;
    slotConfig.height = 250;

    if (slotIdOverride !== undefined) {
      slotConfig.slotIdOverride = slotIdOverride;
    }
    if (pagePath !== undefined) {
      slotConfig.pagePath = pagePath;
    }
    slotConfig.collapseEmptyDiv = false;

    window.expads.configuration.displayAdSlots.push(slotConfig);
  })(window);