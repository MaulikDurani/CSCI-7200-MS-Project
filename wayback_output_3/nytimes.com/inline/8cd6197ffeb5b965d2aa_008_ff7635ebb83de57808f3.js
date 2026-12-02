var googletag = googletag || {};
  googletag.cmd = googletag.cmd || [];

  
  var testCookie = function (name) {
    var match = document.cookie.match(new RegExp(name + '=([^;]+)'));
    if (match) return match[1];
  }


  if (testCookie('nyt-gdpr') == '1') {
      googletag.cmd.push(function() {
        googletag.pubads().setRequestNonPersonalizedAds(1);
      });
  }