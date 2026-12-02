$(document).ready(function() {
    //Resize main carousel
    getBannerWidth();
    $(window).resize(function() {
        getBannerWidth();
    });

	
	
    //Main carousel
    $(".banner_slider").carouFredSel({
         auto:{
             play:true,
             duration: 1667,
             pauseOnHover: "resume"
         },
         pagination : {
            container: "#mainPromoHome  .page-btn",
            anchorBuilder: function(nr) {
                //Set Preview info by html5 data-attribute
                return '<div class="dot"><div class="preview"><img src="' + $(this).data('preview-image') + '" alt="'+ $(this).data('preview-alt') + '" height="70" width="70"><p>'+ $(this).data('preview-copy') + '</p></div>&nbsp;</div>'; 
            }
        },
        infinite: false,
        items: {
            visible: 1
        },
        prev: "#mainPromoHome .left_btn",
        next: "#mainPromoHome  .right_btn",
        scroll  : {
            fx : 'crossfade',
            duration : 900
        },
        swipe : {
            onTouch : true,
            fx : 'cover',
            duration : 750
        }
    });
    //Bottom carousel
    $("#bottom-slider").carouFredSel({
        circular: false,
        infinite: false,
        items: {
            visible: 3
        },
        auto: {play: false},
        prev: "#mainPromoBottom .prev-btn",
        next: "#mainPromoBottom .next-btn",
        pagination: {
            container: "#mainPromoBottom .page-btn",
            anchorBuilder: function(nr) {
                return "<div>&nbsp;</div>";
            }
        },
        swipe: {
            onTouch: true
        }
    });
    //Bottom Twitter carousel
    $(".mainContentNewsFeedTweetsList").carouFredSel({
        items: 1,
        auto: {play: false},
        scroll: {
            fx: 'cover'
        },
        pagination: {
            container: ".mainContentNewsFeedPagination",
            anchorBuilder: function(nr) {
                return "<li>&bull;</li>";
            }
        },
        swipe: {
            onTouch: true
        }
    });

   
    //Set banners using html5 data-attribute

    $('.banner_item').each(function(e) {
        bannerImage = $(this).data('image');
        bannerBackground = $(this).data('background');
        $(this).css({'background': 'url(' + bannerImage + ') ' + bannerBackground + ' top center no-repeat'});
    });	
	
    //Mobile interactivity
    // if(window.Touch) {
    if ('ontouchstart' in window) {
        // Disable banner preview on mobile
        $('#mainPromoHome .preview').addClass('hidden');
        // touchCopy = {
        //     resume : $('.promoOverlay').data('resume'),
        //     pause : $('.promoOverlay').data('pause')
        // }
        //Pause and resume banner on mobile
        $("#mainPromoHome").hammer().on({
            tap: function(event) {
                if ($(this).hasClass('untapped')) {
                    $(this).removeClass('untapped');
                    // $('.promoOverlay').text(touchCopy.resume).stop().hide().fadeToggle(800, function() {
                    //     $(this).fadeToggle(800);
                    // });
                    $(".banner_slider").trigger("play");
                } else {
                    $(this).addClass('untapped');
                    $(".banner_slider").trigger("pause", [null, true]);
                // $('.promoOverlay').text(touchCopy.pause).stop().hide().fadeToggle(800, function() {
                //     $(this).fadeToggle(800);
                // });
                }
            },
            //If paused, resume banner on swipe on mobile
            swipe: function(event) {
                if ($(this).hasClass('untapped')) {
                    $(this).removeClass('untapped');
                    $(".banner_slider").trigger("play");
                }
            }
        });
    }
    //Pause banner when hovering the preview      
    $('.banner_cnt').on('mouseenter', function() {
        $('.banner_item').mouseenter();
    });
});

//Resize main carousel when resolution changes
function getBannerWidth() {
    bannerWidth = $(window).width();
    $('.banner_item, .banner_slider,.caroufredsel_wrapper').css('width', bannerWidth);
}
