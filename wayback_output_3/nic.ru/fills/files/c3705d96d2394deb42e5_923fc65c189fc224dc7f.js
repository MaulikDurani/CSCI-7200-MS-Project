$(function() {
  	Modernizr.load();

  	$(document).on('click', function(e){
  		var el = $(e.target);
  		if(($(el).hasClass('js-menu-click__item') || $(el).parent().hasClass('js-menu-click__item')) && !$(el).hasClass('js-menu__shown-content')){
  			$('.js-menu__shown-content').stop(true, true).delay(150).fadeOut(150);
  	  		$(el).siblings('.js-menu__shown-content').add($(el).find('.js-menu__shown-content')).stop(true, true).delay(150).fadeToggle(150, function(){
	  			var searchform = $(this).find('.b-menu-form-search');
	    		if(searchform.get(0) && searchform.is(':visible')){
	    			searchform.focus();
	    		}
	    	});
	    } else {
	  		if(!$(el).parents('.js-menu__shown-content').get(0) && !$(el).hasClass('js-menu__shown-content')){
	  			$('.js-menu__shown-content').stop(true, true).delay(150).fadeOut(150);
	  		}
  		}

  	});

  	
	$('.js-menu-hover__item').on('touchstart mouseover', function(){
		$(this).find('.js-menu__shown-content').stop(true, true).delay(150).fadeIn(150);
	}).bind('touchend mouseout', function(){
		$(this).find('.js-menu__shown-content').stop(true, true).delay(150).fadeOut(150);
	});

});