(function(h,o,u,n,d) {
        h=h[d]=h[d]||{q:[],onReady:function(c){h.q.push(c)}}
        d=o.createElement(u);d.async=1;d.src=n
        n=o.getElementsByTagName(u)[0];n.parentNode.insertBefore(d,n)
      })(window,document,'script','https://www.datadoghq-browser-agent.com/us1/v5/datadog-rum.js','DD_RUM')

      window.DD_RUM.onReady(function() {
        window.DD_RUM.init({
          clientToken: 'pube5bf68ea68edb54c35106f34e32ff07c',
          applicationId: '7d0602a0-8ef8-4d39-985b-c3188887e5b3',
          site: 'datadoghq.com',
          service: 'vi-client.prd',
          env: 'prd',
          version: 'vi-newsreader@v4276-e75f5ec',
          sessionSampleRate: 0.1,
          sessionReplaySampleRate: 20,
          trackUserInteractions: true,
          trackResources: true,
          trackLongTasks: true,
          trackViewsManually: true,
          defaultPrivacyLevel: 'mask-user-input',

          
          allowedTracingUrls: [/https:\/\/samizdat-graphql.*\.nytimes\.com/],
          traceSampleRate: 20,

          
          useCrossSiteSessionCookie: true,
          useSecureSessionCookie: true
        });

        
        window.DD_RUM.setGlobalContextProperty('nyt', {
          billing: {
            environment: 'prd',
            deployment: {
              id: 'aws-491988406224'
            }
          },
          dvsp: {
            tenant: 'web-platforms'
          }
        });

        
        window.DD_RUM.startView({name: 'homepage'});

        
        const id = /nyt-a=(.*?)(;|$)/.exec(document.cookie);
        if (id !== null) window.DD_RUM.setUser({ id: id[1] });
      })