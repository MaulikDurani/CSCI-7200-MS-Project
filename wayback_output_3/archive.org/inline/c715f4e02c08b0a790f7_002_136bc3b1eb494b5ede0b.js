archive_setup.push(function(){
     AJS.lists_v_tiles_setup('top');

            AJS.tophat_dont_count_first_open=1;
       $('.navia-link.web').click(); // open wayback/web
     
     $('div.ikind').css({visibility:'visible'});

     
     AJS.tiler();

     $(window).on('resize  orientationchange', function(evt){
       $.doTimeout(evt.type, 250, AJS.tiler);
     });

     // register for scroll updates (for infinite search results)
     $(window).scroll(AJS.scrolled);
   });