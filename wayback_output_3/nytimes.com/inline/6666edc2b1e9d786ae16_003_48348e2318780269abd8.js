if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '4e863d1810a67e7215492185648bc75eb4f16940',
            environment: 'prd',
            beforeSend: function(evt, hint) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(hint.originalException && hint.originalException.stack || '')) return null;
              return evt;
            },
            
            beforeSendTransaction(evt) {
              evt.transaction = 'homepage';
              return evt;
            },

            
            integrations: [
              Sentry.browserTracingIntegration({
                enableInp: true,
              }),
            ],
          });
        });
      }