(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-54851853-1', 'auto', {'legacyCookieDomain': 'nic.ru'});
ga(function(tracker) {
  var clientId = tracker.get('clientId');
  document.cookie = "_ga_cid=" + clientId + "; path=/";
  ga('set', 'dimension3', clientId);
});

ga('set', 'dimension2', 'Guest');

var path = location.pathname + location.search + location.hash;
path = path.replace(/(login=|personRu=|personEn=|email=|password=|passwd=|pass=|resend=|phone=)([^&]*)/gi,'$1[edited]');

ga('send', 'pageview', path);