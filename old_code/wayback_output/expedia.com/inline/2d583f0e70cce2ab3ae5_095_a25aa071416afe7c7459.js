//storefront quick fix required to add event206
          (function _trackEvent206OnFirstOmniturePageViewEvent() {
            require(['dctk/dctk'], function(dctk) {
              var previousInitOmniture = dctk.initOmniture;
              dctk.initOmniture = function(parameters) {
                var params = $.parseJSON(parameters);
                if (!params.omnitureProperties) params.omnitureProperties = {};
                params.omnitureProperties.events = (params.omnitureProperties.events ? params.omnitureProperties.events + ',' : '') + 'event206';
                dctk.initOmniture = previousInitOmniture; // Restore original behaviour
                dctk.initOmniture(JSON.stringify(params));
              };
            });
          })();