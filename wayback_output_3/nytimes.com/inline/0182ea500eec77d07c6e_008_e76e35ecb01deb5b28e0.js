if (window.NYTD && window.NYTD.Abra && window.NYTD.Abra('dfp_home_toggle') !== '1_block') {
    
  var purrCookie = testCookie('nyt-purr');
  var googletag = googletag || {};
  googletag.cmd = googletag.cmd || [];

  if (purrCookie && purrCookie.substring(4, 5) === 'n') {
    googletag.cmd.push(function() {
      googletag.pubads().setRequestNonPersonalizedAds(1);
    });
  }
  }