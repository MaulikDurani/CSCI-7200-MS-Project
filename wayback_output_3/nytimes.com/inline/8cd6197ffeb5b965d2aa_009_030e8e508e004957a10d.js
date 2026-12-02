if (window.NYTD.Abra('medianet_toggle') !== '1_block') {
    var readCookie = function(name) {
    match = document.cookie.match(new RegExp(name + '=([^;]+)'));
    if (match) return match[1];
  }
  // Allows media.net if user is not from EEA
  if (readCookie('nyt-gdpr') !== '1') {
    // Allows media.net only if prebid testing is not on
    if (!readCookie('ab7') || readCookie('ab7') !== 'vi-prebid-header=1') {
      var mediaScript = document.createElement("script");
      var cid = '8CU2553YN';
      var domain = 'www.nytimes.com';
      if (window.innerWidth < 600) {
        cid = '8CULO58R6';
      }
      mediaScript.async = true;
      mediaScript.src="https://contextual.media.net/bidexchange.js?cid="+cid+"&dn="+domain+"&https=1";
      document.head.appendChild(mediaScript);
    }
  }

  }