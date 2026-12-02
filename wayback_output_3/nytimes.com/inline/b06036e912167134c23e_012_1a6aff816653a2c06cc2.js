var images = document.querySelectorAll('.g-tab-fader .g-photo-wrap'),
		counter = 0;

	setInterval(function(){
		var prev = counter

		counter++
		if(counter > images.length-1) counter = 0
		images[counter].classList.add('g-photo-active')
		// console.log(prev, counter)
		setTimeout(function(){
			// console.log(prev, counter)
			images[prev].classList.remove('g-photo-active')
		}, 250)
	}, 5000)