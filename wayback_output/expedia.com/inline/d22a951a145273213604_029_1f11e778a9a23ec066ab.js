(function (window, undefined) {
            window.expads = window.expads || {};
            window.expads.configuration = window.expads.configuration || {};
            window.expads.configuration.displayAdSlots = window.expads.configuration.displayAdSlots || [];
            var slotConfig = {},
                    pagePath = "home/all",
                    slotIdOverride = "NT3";
            slotConfig.id = "DEFAULT-NT3";
            slotConfig.templateId = "native-" + slotConfig.id;
            slotConfig.width = 368;
            slotConfig.height = 301;
            if (slotIdOverride !== undefined) {
                slotConfig.slotIdOverride = slotIdOverride;
            }
            if (pagePath !== undefined) {
                slotConfig.pagePath = pagePath;
            }
            window.expads.configuration.displayAdSlots.push(slotConfig);
            require('expads/flexCard', function (flexCard) {
                flexCard(slotConfig, undefined);
            });
        })(window);