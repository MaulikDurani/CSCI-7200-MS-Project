if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '78f818b75a99b2de1759e91e9ba3787815b8a854',
            environment: 'prd',
            beforeSend: function(evt, hint) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(hint.originalException && hint.originalException.stack || '')) return null;
              return evt;
            },


            integrations: [
              window.Sentry.browserTracingIntegration({
                
                enableInp: true,
                
                instrumentNavigation: false,
                instrumentPageLoad: false,
              }),
            ],
          });

          window.Sentry.startBrowserTracingPageLoadSpan({
            name: 'homepage',
            attributes: {
              [window.Sentry.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: 'url',
            },
          });
        });
      }