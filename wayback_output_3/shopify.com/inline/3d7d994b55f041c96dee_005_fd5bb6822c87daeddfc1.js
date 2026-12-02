(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
  (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
  })(window,document,'script','https://www.google-analytics.com/analytics.js','_gaUTracker');

  var _gaUTrackerOptions = {};

  analytics.ready(function() {
    _gaUTrackerOptions.clientId = analytics.user().traits().uniqToken;
    _gaUTracker('create', 'UA-82702-49', _gaUTrackerOptions);
    _gaUTracker('set', 'transport', 'beacon');
    _gaUTracker('require', 'displayfeatures');
    _gaUTracker('send', 'pageview');

    _gaUTrackerOptions.name = '_other';
    _gaUTracker('create', 'UA-82702-3', _gaUTrackerOptions);
    _gaUTracker('_other.set', 'transport', 'beacon');
    _gaUTracker('_other.require', 'displayfeatures');
    _gaUTracker('_other.send', 'pageview');
  });

  window._gaq = window._gaq || [];