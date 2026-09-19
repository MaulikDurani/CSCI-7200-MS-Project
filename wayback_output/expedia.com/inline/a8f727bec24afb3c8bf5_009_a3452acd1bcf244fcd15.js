// register PAGES USABLE metric as depending on the event published when the forms are ready to interect with them
        require(['uitk','analyticsConfig', 'universalTypeahead'], function(uitk, analyticsConfig) {
          function markPageUsable() {
              if (analyticsConfig.isUISPrimeEnabled) {
                require(['PlatformAnalytics'], function (PlatformAnalytics) {
                  var pa = PlatformAnalytics.getInstance();
                  pa.markPageUsable();
                });
              } else {
                 ewe_performance.markPageUsable();
              }
              if (console && typeof console.timeStamp === 'function') {
                  console.timeStamp('mark page usable');
              }
          }

          function determineMarkPageUsableStrategy() {
            if(window.requestAnimationFrame && typeof window.requestAnimationFrame === 'function') {
              window.requestAnimationFrame(markPageUsable);
            } else {
              markPageUsable();
            }
          }

          if(window.mercuryFormsInitialized === true) {
            determineMarkPageUsableStrategy();
          } else {
              uitk.subscribe('mercuryForms.initialized', function(topic, obj) {
                determineMarkPageUsableStrategy();
                uitk.unsubscribe('mercuryForms.initialized');
              });
          }
        })