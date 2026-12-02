;(function() {

	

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

  // NYT apps resize function
  // Resizes the interactive webview height after a 1 second pause
  if (!document.querySelector("#programming-list")) {
    if ( window.NYTG && window.NYTG.enqueue) {
      setTimeout(function() {
        var container = document.querySelector("#g-hp-tabs");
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


  var tabPromo = document.getElementById('g-hp-tabs')
  var tabs = tabPromo.querySelectorAll('.g-hp-tab')
  var buttons = tabPromo.querySelectorAll('.g-hp-tab-btn')

  for (var i = buttons.length - 1; i >= 0; i--) {
  	buttons[i].addEventListener('click', function(e){
  		for (var j = buttons.length - 1; j >= 0; j--) {
  			buttons[j].classList.remove('g-active')
  		}
  		var slug = this.getAttribute('data-tab')
  		this.classList.add('g-active')

  		for (var j = tabs.length - 1; j >= 0; j--) {
  			if(tabs[j].getAttribute('data-tab') === slug) {
  				tabs[j].classList.add('g-active')
  			} else {
  				tabs[j].classList.remove('g-active')
  			}
  		}
  		
  	}, false)
  }
})();