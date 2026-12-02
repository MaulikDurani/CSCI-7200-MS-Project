jQuery(document).ready(function($){

	$('.home__slick').slick({
		fade: true,
		pauseOnHover: false,
		speed: 2000,
		autoplaySpeed: 4200,
		autoplay: true,
        arrows: false,
        dots: false,
        lazyLoad: 'progressive',
        asNavFor: '.quotes__slick',

    });

    var slides = $('.quotes__slick > div');

    $('.quotes__slick').slick({
            fade: true,
            pauseOnHover: false,
            speed: 0,
            autoplaySpeed: 4200,
            autoplay: true,
            centerMode: true,
            arrows: false,
            dots: false,
            asNavFor: '.home__slick',
    }).on('beforeChange', function(event, slick, currentSlide, nextSlide) {
        slides.removeClass('fadeInUp fadeOutUp zoomOut zoomIn');
        slides.eq(currentSlide).addClass('fadeOutUp zoomOut');
        slides.eq(nextSlide).addClass('fadeInUp zoomIn');
    });




    // $('.slide-title').each(function () {
    //     var $slide = $(this).parent();
    //     if ($slide.attr('aria-describedby') != undefined) { // ignore extra/cloned slides
    //         $(this).attr('id', $slide.attr('aria-describedby'));
    //     }
    // });

    $('.animation-1-container img.square.fade-animate')
        .waypoint(function(direction) {
            var tl = anime.timeline({
                easing: 'spring(1, 40, 10, 0)',
                targets: '.animation-1-container img.square.fade-animate',

            });
            if (direction === 'down') {
                tl
                    .add({
                        translateX: function (el) {
                            return el.getAttribute('data-x');
                        },
                        translateY: function (el, i) {
                            return el.getAttribute('data-y');
                        },
                        duration: 1200,
                        opacity: 0.25,

                    })
                    .add({
                        rotate: 360,
                    })

            }
            else {
                tl
                    .add({
                        translateX: 0,
                        translateY: 0,
                        duration: 600,
                        opacity: 1,

                    })
                    .add({
                        rotate: 180,
                    })
            }
        }, {
            offset: '60%'
        });




    $('.animation-2-container img.triangle')
        .waypoint(function(direction) {
            var tl = anime.timeline({
                easing: 'spring(1, 10, 10, 0)',
                duration: 1050,
                targets: '.animation-2-container img.triangle:not(.no-animate)',

            });
            if (direction === 'down') {
                tl
                    .add({
                        translateX: function (el) {
                            return el.getAttribute('data-x');
                        },
                        translateY: function (el, i) {
                            return el.getAttribute('data-y');
                        },
                        opacity: 0.3,
                        rotate: 720,
                    })
            }
            else {
                tl
                    .add({
                        translateX: 0,
                        translateY: 0,
                        duration: 600,
                        opacity: 1,
                        rotate: 0,


                    })
            }
        }, {
            offset: '50%'
        });



    $('.animation-3-container img.circle')
        .waypoint(function(direction) {
            var tl = anime.timeline({
                easing: 'spring(1, 30, 60, 0)',
                duration: 1050,
                targets: '.animation-3-container img.circle:not(.no-animate)',

            });
            if (direction === 'down') {
                tl
                    .add({
                        translateX: function (el) {
                            return el.getAttribute('data-x');
                        },
                        translateY: function (el, i) {
                            return el.getAttribute('data-y');
                        },
                    })
            }
            else {
                tl
                    .add({
                        translateX: 0,
                        translateY: 0,
                    })
            }
        }, {
            offset: '70%'
    });



    $('.animation-4-container img.circleBox')
        .waypoint(function(direction) {
            var tl = anime.timeline({
                easing: 'spring(1, 10, 10, 0)',
                duration: 1050,
                targets: '.animation-4-container img.circleBox',
            });
            if (direction === 'down') {
                tl
                    .add({
                        rotate: function (el) {
                            return el.getAttribute('data-r');
                        },
                        opacity: 0.36,
                    })
            }
            else {
                tl
                    .add({
                        rotate: function () {
                            return 0;
                        },
                    })
            }
        }, {
            offset: '60%'
        });



    $('.animation-5-container img.fade-cube')
        .waypoint(function(direction) {
            var tl = anime.timeline({
                easing: 'spring(1, 10, 10, 0)',
                duration: 1050,
                targets: '.animation-5-container img.fade-cube:not(.no-animate)',
            });
            if (direction === 'down') {
                tl
                    .add({
                        translateX: function (el) {
                            return el.getAttribute('data-x');
                        },
                        translateY: function (el, i) {
                            return el.getAttribute('data-y');
                        },
                        opacity: 0.2
                    })
            }
            else {
                tl
                    .add({
                        translateX:0,
                        translateY: 0,
                        opacity: 1
                    })
            }
        }, {
            offset: '55%'
        });



});
