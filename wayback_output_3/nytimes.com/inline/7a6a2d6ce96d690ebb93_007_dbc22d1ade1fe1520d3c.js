if (window.NYTD && window.NYTD.Abra && window.NYTD.Abra('dfp_home_toggle') !== '1_block') {
    
  function placeGpt() {
    var purrCookie = testCookie('nyt-purr');
    if (purrCookie && purrCookie.substring(4, 5) === 's' ||
        purrCookie && purrCookie.substring(4, 5) === 'a'
    ) return;
    var gptScript = document.createElement('script');
    gptScript.async = 'async';
    gptScript.src = '//securepubads.g.doubleclick.net/tag/js/gpt.js';
    document.head.appendChild(gptScript);
  }
  placeGpt();

  }