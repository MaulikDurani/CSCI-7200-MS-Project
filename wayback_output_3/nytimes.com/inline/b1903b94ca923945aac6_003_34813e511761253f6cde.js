if (window.Sentry) {
        window.Sentry.onLoad(function() {
          window.Sentry.init({
            maxBreadcrumbs: 30,
            release: '0b3e58bcdb78fc35d4e184592d791a4ce3d86e92',
            environment: 'prd',
            beforeSend: function(e, v) {
              if (/amazon-adsystem|ads-us|ampproject|amp4ads|pubads|2mdn|chartbeat|gsi|bk_addPageCtx|yimg|BOOMR|boomerang/.test(v.originalException && v.originalException.stack || '')) return null;
              return e;
            }  
          });
        });
      }