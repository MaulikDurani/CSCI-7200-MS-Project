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

  var video = tabPromo.querySelector('#g-vhs-video')

  if(video){

  		// console.log(video.offsetWidth)
	  	var wrap = video.querySelector('#g-vhs-video-wrap')
	  	

		const player = VHS.video({
			id: video.getAttribute('data-id'),
			container: wrap,
			headline: video.getAttribute('data-hed'),
			live: video.getAttribute('data-live'),
			autoplay: true,
			loop: true,
			controls: false,
			// posterUrl: video.getAttribute('data-loop'),
			ratio: '3:2',
			muted: true,
			cover: false,
			ads: false,
		    width: tabPromo.offsetWidth,
		    height: tabPromo.offsetWidth * 0.66666666666
		});

		if(isInAppHome || isAndroid || isIos){
			document.addEventListener('visibilitychange', function() {
			  if (document.visibilityState === "hidden") {
			    player.pause()
			  } else {
			  	player.play()
			  }
			})
		}
	}
/*
  var data_url = 'https://static01.nyt.com/newsgraphics/2020/03/09/hp-tabs/17b6d5fdb44ec5bd1ed0d0b0d0f296136c2b7c3f/data.json'
  var data = {}, prev = data;

  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
    	const d = this.responseText

    	if(prev !== d){
    		data = JSON.parse( this.responseText )
			updateTabs()
    	}

    	prev = d
    }
  };
  xhttp.open("GET", data_url, true);
  xhttp.send();

  setInterval(function(){
  	xhttp.open("GET", data_url, true);
  	xhttp.send();
  }, 30000)

	function updateTabs(){
		// console.log(data)

		for (var i = data.length - 1; i >= 0; i--) {
			// tabs[i].setAttribute('data-tab', data[i].tab)
			if(data[i].is_active){
				tabs[i].classList.add('g-active')
			} else {
				tabs[i].classList.remove('g-active')
			}

			// var media = tabs[i].querySelector('.g-media-wrap')
			// if(media.getAttribute('data-type') === "interactivegraphics"){
			// 	if(tabs[i].getAttribute('data-tab') !== 'photos') media.innerHTML = data[i].asset
			// }
			// if(media.getAttribute('data-type') === "image"){
			// 	media.querySelector('img').src = data[i].asset
			// }
			

			// buttons[i].setAttribute('data-tab', data[i].tab)
			if(data[i].is_active){
				buttons[i].classList.add('g-active')
			} else {
				buttons[i].classList.remove('g-active')
			}
			// buttons[i].querySelector('button').innerText = data[i].button_text
		}
  	}
*/
})();