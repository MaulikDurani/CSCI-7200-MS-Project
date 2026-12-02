(function ($) {

        "use strict";
        var steps_carousel = function(){
            return{
                init: function(){
                    var speed = 400;
                    var carousel = $('.steps_carousel');
                    var step = $('.steps_carousel .step');
                    var s_line = $('.steps_carousel .steps_line');
                    var s_line_step = $('.steps_carousel .steps_line .step');
                    var s_view = $('.steps_carousel .steps_view');
                    var s_view_step = $('.steps_carousel .steps_view .step');

                    s_line_step.click(function(){

                        if(!carousel.hasClass("animating") && !$(this).hasClass("active")){
                            carousel.addClass("animating");
                            var current_step = $(this).attr("data-step");
                            s_view_step.removeClass('active').fadeOut(speed,function(){
                                s_line_step.removeClass('active');
                            });

                            s_view.find('.'+current_step).fadeIn(function(){
                                carousel.removeClass("animating");

                            }).addClass('active');
                            setTimeout(function(){
                                s_line.find('[data-step="'+current_step+'"]').addClass('active');
                            },speed+10)
                        }
                    });

                }
            }
        }();

        steps_carousel.init();

    })(jQuery);