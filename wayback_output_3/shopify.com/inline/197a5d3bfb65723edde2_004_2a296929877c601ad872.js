var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-82702-3']);
  _gaq.push(['_setDomainName', 'shopify.com']);
  _gaq.push(['_setAllowLinker', true]);

  if (analytics && typeof analytics.user !== 'undefined') {
    _gaq.push(['_setCustomVar', 5, 'token', analytics.user().traits().uniqToken, 1]);
  }
  _gaq.push(['_trackPageview']);

  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://' : 'http://') + 'stats.g.doubleclick.net/dc.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();

  (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
  (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
  })(window,document,'script','//www.google-analytics.com/analytics.js','_gaUTracker');

  var _gaUTrackerOptions = {
    cookieDomain: 'shopify.com',
    legacyCookieDomain: 'shopify.com'
  };

  if (analytics && typeof analytics.user !== 'undefined') {
    _gaUTrackerOptions.clientId = analytics.user().traits().uniqToken;
  }

  _gaUTracker('create', 'UA-82702-49', _gaUTrackerOptions);
  _gaUTracker('require', 'displayfeatures');
  _gaUTracker('send', 'pageview');

    var _gaUTrackerSSLOptions = {
      name: '_sslTracker',
      cookieDomain: 'shopify.com',
      legacyCookieDomain: 'shopify.com'
    };

    if (analytics && typeof analytics.user !== 'undefined') {
      _gaUTrackerSSLOptions.clientId = analytics.user().traits().uniqToken;
    }
    _gaUTracker('create', 'UA-82702-58', _gaUTrackerSSLOptions);
    _gaUTracker('_sslTracker.send', 'pageview');