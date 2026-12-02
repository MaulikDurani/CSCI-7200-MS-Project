/**
 * @namespace global
 * @file Выпадающие меню в шапке
 * @author azueva
 */

$( document ).ready(function() {
Modernizr.load();
   if (Modernizr.touch){
    $('nav.header-menu ul li').bind('mouseover', openSubMenu);
    $('nav.header-menu ul li').bind('mouseout', closeSubMenu);
   
    
    function openSubMenu() {
      $(this).find('ul.hover').css('display', 'block'); 
    };
    
    function closeSubMenu() {
      $(this).find('ul.hover').css('display', 'none'); 
    };

     $('.main-menu ul li').bind('mouseover', openSubMenu1);
    $('.main-menu ul li').bind('mouseout', closeSubMenu1);
     function openSubMenu1() {
      $(this).find('.sub-menu').css('display', 'block'); 
    };
    
    function closeSubMenu1() {
      $(this).find('.sub-menu').css('display', 'none'); 
    };

    $("nav.header-menu ul li").bind('touchstart mouseenter focus' , function(e){
       // e.preventDefault();
        //if (e.type == 'touchstart') {
        // $(this).find('ul.hover').css('display', 'block');
        //}else{
         // $('ul.hover').css('display', 'none');
        //};
	    
    });
    
  } // if Modernizr.touch
  else{
    $("nav.header-menu ul li").hover(function() {
        $(this).find('ul.hover').stop(true, true).delay(150).fadeIn(150);
    }, function() {
        $(this).find('ul.hover').stop(true, true).fadeOut(100);
    });

    $(".main-menu ul li").hover(function() {
      $(this).find('.sub-menu').stop(true, true).delay(150).fadeIn(100);
  }, function() {
      $(this).find('.sub-menu').stop(true, true).fadeOut(100);
  });

  }
});