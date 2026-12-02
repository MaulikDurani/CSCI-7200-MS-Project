(function (h, o, u, n, d) {
    h = h[d] = h[d] || {
      q: [],
      onReady(c) {
        h.q.push(c);
      },
    };
    d = o.createElement(u);
    d.async = 1;
    d.src = n;
    n = o.getElementsByTagName(u)[0];
    n.parentNode.insertBefore(d, n);
  })(
    window,
    document,
    'script',
    'https://www.datadoghq-browser-agent.com/us1/v6/datadog-rum.js',
    'DD_RUM'
  );

      (function Ft(e){if(window.DD_RUM){var n=e.service,t=e.env,i=e.version,a=e.sessionSampleRate,r=e.deploymentId,o=e.routeName,l=e.tenant,s=window.vi&&window.vi.webviewEnvironment||{},c=s.isPreloaded,d=void 0!==c&&c,u=s.isInWebview,f=void 0!==u&&u,p=[/https:\/\/samizdat-graphql.*\.nytimes\.com/,/https:\/\/alpha\.nytimes\.com/,/https:\/\/www\.nytimes\.com/,/https:\/\/www\.stg\.nytimes\.com/,/https:\/\/cooking\.nytimes\.com/,/https:\/\/myaccount\.nytimes\.com/],m={},g={};d&&(m={team:"web-platforms"},g={trackFrustrations:!0,allowFallbackToLocalStorage:!0,sessionReplaySampleRate:0}),window.DD_RUM.onReady(h),window.__isUnitTestEnv&&(window.__testDataDogOnReady=h)}function h(){var e={clientToken:"pube5bf68ea68edb54c35106f34e32ff07c",applicationId:"7d0602a0-8ef8-4d39-985b-c3188887e5b3",site:"datadoghq.com",service:"".concat(n,"-client"),env:t,version:i,sessionSampleRate:parseInt(a,10),sessionReplaySampleRate:10,trackViewsManually:!0,defaultPrivacyLevel:"mask-user-input",allowedTracingUrls:p,traceSampleRate:10,usePartitionedCrossSiteSessionCookie:!0,useSecureSessionCookie:!0};d&&(e=Object.assign(e,g)),window.DD_RUM.init(e);var s="web";d&&(s=window.config&&window.config.OS&&"ANDROID"===window.config.OS.toUpperCase()?"android":"ios");var c={billing:{environment:t,deployment:{id:r}},dvsp:{tenant:l},route:{name:o},webview:f,preloaded:d,appType:s};d&&(c=Object.assign(c,m)),window.DD_RUM.setGlobalContextProperty("nyt",c),window.DD_RUM.startView({name:o});var u=/nyt-a=(.*?)(;|$)/.exec(document.cookie);if(null!==u&&window.DD_RUM.setUser({id:u[1]}),d){var h=(window.asset||{}).url,v=void 0===h?"":h;window.DD_RUM.setGlobalContextProperty("url",v);var b=window.getNativeBridgeCookie("nyt-a");b&&window.DD_RUM.setUser({id:b})}}})({"service":"vi","env":"prd","version":"v8096-88ca225","sessionSampleRate":"10","deploymentId":"aws-491988406224","routeName":"homepage","tenant":"web-platforms"});