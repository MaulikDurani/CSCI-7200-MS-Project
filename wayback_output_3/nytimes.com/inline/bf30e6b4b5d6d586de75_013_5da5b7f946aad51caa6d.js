;(function() {

    clearInterval(window.hpFaderTimer_homepage);

    var images = document.querySelectorAll('#homepage-home-fader.g-home-fader .g-home-fader-photo-wrap'),
      counter = 0;

    var hasCaptions = true;
    var speed = hasCaptions ? 7500 : 5000

    window.hpFaderTimer_homepage = setInterval(function() {
      var prev = counter;
      counter++;
      if(counter >  images.length-1) counter = 0
        images[counter].classList.add('g-home-fader-photo-active');
        // console.log(prev, counter)

        setTimeout(function(){
          // console.log(prev, counter)
         images[prev].classList.remove('g-home-fader-photo-active');
        }, 250)
    },  speed);

    // NYT app detection code
    var isInApp = !!(
      // sometimes this query param is present
      window.location.search.indexOf('nytapp') > -1 ||
      // usually the user agent is set
      window.navigator.userAgent.match(/nyt[-_]?(?:ios|android)/i) ||
      // on hybrid articles in android, the user agent and qs is missing
      (window.navigator.userAgent.match(/android/i) && window.__HYBRID__)
    );

    var isInAppHome = document.querySelector('.nytapp-home-interactive') !== null;
    var isAndroid = window.navigator.userAgent.indexOf('Android') > -1;
    var isIos = !!window.navigator.userAgent.match(/iP(hone|ad)/i);

    if (isInApp && isAndroid) document.querySelector('html').classList.add('nytapp-android');
    if (isInApp && isIos) document.querySelector('html').classList.add('nytapp-ios');

    // don't resize if inside of programming list
    if (!document.querySelector("#programming-list")) {
    // NYT apps resize function
    // Resizes the interactive webview height after a 1 second pause
      if ( window.NYTG && window.NYTG.enqueue) {
        setTimeout(function() {
          var container = document.querySelector("#homepage-home-fader.g-home-fader");
          var windowWidth = window.innerWidth;
          function resize() {
            var height = container.offsetHeight;
            window.NYTG.enqueue(
              JSON.stringify({ id: 0, type: 'resize', options: { height: height } })
              )
          }
          window.addEventListener("resize", function() {
            if ( window.innerWidth != windowWidth ) {
              windowWidth = window.innerWidth;
              resize();
            }
          });
          resize();
        }, 1000);
      }
    }

  })();