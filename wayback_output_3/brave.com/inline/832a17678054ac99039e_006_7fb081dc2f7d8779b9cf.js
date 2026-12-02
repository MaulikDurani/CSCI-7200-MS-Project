var _paq = _paq || [];
  _paq.push(["setDomains", ["*.brave.com"]]);
  _paq.push(["setDoNotTrack", true]);
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);
  (function() {
    var u="https://analytics.brave.com/";
    _paq.push(['setTrackerUrl', u+'piwik']);
    _paq.push(['setSiteId', 2]);
    var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
    g.type='text/javascript'; g.async=true; g.defer=true; g.src=u+'events.js'; s.parentNode.insertBefore(g,s);
  })();