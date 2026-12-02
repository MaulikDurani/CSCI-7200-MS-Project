(function () {
  var isBadSafari = (function () {
    var ua = navigator.userAgent;
    if (!/.*(iphone|ipad|ipod|silk).*$/i.test(ua)) {
      var match = /Mac\ OS\ X\ (\d+)[_\.](\d+)([_\.](\d+))?/.exec(ua);
      if (match && match.length >= 5) {
        var maj = parseInt(match[1], 10);
        return (maj < 10 || (maj === 10 && parseInt(match[2], 10) <= 9)) ? 1 : 0;
      }
    }
    return 0;
  })();
  if (!isBadSafari) {
    var s = document.createElement('script');
    s.type = 'text/javascript';
    s.async = true;
    s.src = 'https://tags.bluekai.com/site/50550?ret=js&limit=1';
    /* BlueKai js return tag conditionally appended to DOM if the cookie does not contain "NYT-T=out" */
    if (!/NYT-T=out/.test(document.cookie)) {
      document.getElementsByTagName('script')[0].appendChild(s);
    }
  }
})();