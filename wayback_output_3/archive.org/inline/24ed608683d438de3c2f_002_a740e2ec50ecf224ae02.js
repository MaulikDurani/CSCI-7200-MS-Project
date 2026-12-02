AJS.tophat_dont_count_first_open=1;
    $('.navia-link.web').click(); // open wayback/web
    
    $('div.ikind').css({visibility:'visible'});

    AJS.tiler();

    // register for scroll updates (for infinite search results)
    $(window).scroll(AJS.scrolled);
   
    $(window).on('load  resize  orientationchange', function(evt){
      $.doTimeout(evt.type, 100, AJS.tiler);
    });