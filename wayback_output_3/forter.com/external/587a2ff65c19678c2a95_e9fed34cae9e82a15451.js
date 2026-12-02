jQuery(document).ready(function($){

    $(function() {
        //caches a jQuery object containing the header element
        var header = $(".site-header > .nav");


        if ( $(window).scrollTop() >= 20)  {
            header.removeClass("no-scrolled").addClass('is-scrolled');
        } else {
            header.removeClass('is-scrolled').addClass("no-scrolled");
        }

        $(window).scroll(function() {
            var scroll = $(window).scrollTop();

            if ( scroll >= 20)  {
                header.removeClass("no-scrolled").addClass('is-scrolled');
            } else {
                header.removeClass('is-scrolled').addClass("no-scrolled");
            }
        });
    });

});