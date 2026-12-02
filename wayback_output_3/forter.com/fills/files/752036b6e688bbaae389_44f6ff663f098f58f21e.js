jQuery(document).ready(function ($) {


  $('.hero__slider').slick({
    fade: true,
    pauseOnHover: false,
    dots: true,
    speed: 500,
    autoplaySpeed: 4500,
    autoplay: true,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,

  });
    $('.client__logo').slick({
        fade: false,
        pauseOnHover: false,
        dots: false,
        speed: 1000,
        autoplaySpeed: 3300,
        autoplay: true,
        arrows: false,
        slidesToShow: 6,
        slidesToScroll: 1,
        infinite: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            }
        ]
    });
    $('.hp__resources').slick({
        fade: false,
        pauseOnHover: false,
        speed: 800,
        autoplaySpeed: 4000,
        autoplay: true,
        infinite: true,
        arrows: true,
        dots: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });


    // $('.footer-right ul > li:first-child').on('click', function () {
    //     $(this).siblings().toggleClass('active');
    // })

});


