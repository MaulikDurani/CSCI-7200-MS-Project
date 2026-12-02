(function(h,o,u,n,d) {
    h=h[d]=h[d]||{q:[],onReady:function(c){h.q.push(c)}}
    d=o.createElement(u);d.async=1;d.src=n
    n=o.getElementsByTagName(u)[0];n.parentNode.insertBefore(d,n)
  })(window,document,'script','https://www.datadoghq-browser-agent.com/datadog-rum-slim-v4.js','DD_RUM')
  DD_RUM.onReady(function() {
    DD_RUM.init({
      clientToken: 'pub9ecc92c03cfd31d3a184b3a88dbe6e67',
      applicationId: 'c9e95c7d-227d-47ae-b372-a757410e3223',
      site: 'datadoghq.com',
      service: 'brochure2',
      env: 'production',
      version: 'e7309f6347e2b92e499d396f63ecf9945b0be397',
      sampleRate: 50,
      trackInteractions: false
    });
  })