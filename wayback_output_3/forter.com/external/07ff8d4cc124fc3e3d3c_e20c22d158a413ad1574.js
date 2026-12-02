jQuery(document).ready(function ($) {

	$(document).on('click', 'a[href^="#"]', function (e) {
		// target element id
		let id = $(this).attr('href');

		// target element
		let $id = $(id);

		if ($id.length === 0) {
			return;
		}

		// prevent standard hash navigation (avoid blinking in IE)
		e.preventDefault();

		// top position relative to the document
		let pos = $id.offset().top - 60;

		// animated top scrolling
		$('body, html').animate({ scrollTop: pos }, 650);
	});

	function scroll_to_top_btn() {
		var up_btn = $('#up_btn');

		// Check to see if the window is top if not then display button
		$(window).scroll(function () {
			if ($(this).scrollTop() > 1700) {
				up_btn.fadeIn(300);
			} else {
				up_btn.fadeOut(300);
			}
		});


		// Click event to scroll to top
		up_btn.click(function () {
			$('html, body').animate({ scrollTop: 0 }, 650);
			return false;
		});

	}

	scroll_to_top_btn();

	$('.inner-spaker').hover(function () {
		$(this).addClass('hovered');
	},
		function () {
			$(this).removeClass('hovered');
		});


	if (typeof AOS !== 'undefined') {
		AOS.init({
			// Global settings:
			disable: 'mobile', // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
			startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
			initClassName: 'aos-init', // class applied after initialization
			animatedClassName: 'aos-animate', // class applied on animation
			useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
			disableMutationObserver: false, // disables automatic mutations' detections (advanced)
			debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
			throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)


			// Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
			offset: 50, // offset (in px) from the original trigger point
			delay: 0, // values from 0 to 3000, with step 50ms
			duration: 400, // values from 0 to 3000, with step 50ms
			easing: 'ease-in-out', // default easing for AOS animations
			once: true, // whether animation should happen only once - while scrolling down
			mirror: false, // whether elements should animate out while scrolling past them
			anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

		});
	}

	// var settings = {
	//     "url": "https://boards-api.greenhouse.io/v1/boards/forter/jobs",
	//     "method": "GET",
	//     "timeout": 0,
	// };
	//
	// $.ajax(settings).done(function (response) {
	//     console.log();
	//
	//     var ul = $('<ul>').appendTo('body');
	//     $(response.location.name).each(function(index, item) {
	//         ul.append(
	//             $(document.createElement('li')).text(item)
	//         );
	//     });
	// });

	var isSlickActive = new Boolean($.fn.slick);

	var $blockOverImageSlider = $(".block-over-image-slider");
	if ($blockOverImageSlider.length && isSlickActive) {
		$blockOverImageSlider.slick({
			arrows: false,
			dots: true,
			fade: true,
		})
	}

	var $testimonialsSlider = $('.testimonials-slider')
	if ($testimonialsSlider.length && isSlickActive) {
		$testimonialsSlider.slick({
			arrows: false,
			dots: true,
			fade: true,
		})
	}

	var $customersSlider = $('.customers-slider')
	if ($customersSlider.length && isSlickActive) {
		$customersSlider.slick({
			arrows: false,
			dots: true,
			infinite: true,
			slidesToShow: 5,
			slidesToScroll: 3,
			responsive: [
				{
					breakpoint: 992,
					settings: { slidesToShow: 4 },
				},
				{
					breakpoint: 768,
					settings: {
						slidesToShow: 3,
						slidesToScroll: 2,
					},
				},
				{
					breakpoint: 576,
					settings: {
						slidesToShow: 2,
						slidesToScroll: 1
					}
				}
			],
		})

		if (typeof AOS !== 'undefined') {
			setTimeout(function () {
				AOS.refresh()
			}, 200)
		}
	}

});
