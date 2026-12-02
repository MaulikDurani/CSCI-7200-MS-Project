;(function() {
		var images = document.querySelectorAll('#g-hp-tabs .g-tab-fader .g-photo-wrap'),
			counter = 0;

		var hasCaptions = false;
		var speed = hasCaptions ? 7500 : 5000

		var prev = counter

		if (images[counter]) images[counter].classList.add('g-photo-active')

		setInterval(function(){
			
			prev = counter
			counter++
			if(counter > images.length-1) counter = 0
			if (images[counter]) images[counter].classList.add('g-photo-active')
			// console.log(prev, counter)
			setTimeout(function(){
				// console.log(prev, counter)
				if (images[prev]) images[prev].classList.remove('g-photo-active')
			}, 175)
		}, speed)
	})()