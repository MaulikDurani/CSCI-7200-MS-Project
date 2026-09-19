if (window.innerWidth > 414) {
		$(window).scroll(function () {
			if ($(document).scrollTop() > 450) {
				$('.sticky').addClass('sticky-show')
			} else {
				$('.sticky').removeClass('sticky-show')
			}
		});
	}