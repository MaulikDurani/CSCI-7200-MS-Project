;(function() {

  var tabPromo = document.getElementById('g-hp-tabs')
  var video = tabPromo.querySelector('#g-vhs-video')

  if(video){

  		// console.log(video.offsetWidth)
	  	var wrap = video.querySelector('#g-vhs-video-wrap')
	  	

		const player = VHS.video({
			id: video.getAttribute('data-id'),
			container: wrap,
			headline: video.getAttribute('data-hed'),
			live: video.getAttribute('data-live'),
			autoplay: video.getAttribute('data-autoplay') === 'true',
			posterUrl: video.getAttribute('data-poster'),
			// posterUrl: 'https://static01.nyt.com/images/2020/06/15/autossell/Covid-Funeral-Home-onsiteC/Covid-Funeral-Home-onsiteC-videoLarge.jpg',
			ratio: '16:9',
			controls: true,
			loop: true,
			muted: true,
			cover: video.getAttribute('data-autoplay') !== 'true',
			ads: false,
			width: '100%',
		    height: '100%'
		    // width: tabPromo.offsetWidth,
		    // height: tabPromo.offsetWidth * 0.66666666666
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
})();