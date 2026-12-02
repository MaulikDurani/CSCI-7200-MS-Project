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
      version: '7384e6e15f0eccb81ab59495afa3cba0662d34ca',
      sampleRate: 50,
      trackInteractions: false
    });
  })