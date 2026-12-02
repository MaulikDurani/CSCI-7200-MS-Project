jQuery(document).ready(function($){

	var contentSections = $('.section-wrapper'),
		navigationItems = $('#cd-vertical-nav a');

	updateNavigation();
	$(window).on('scroll', function(){
		updateNavigation();
	});

	//smooth scroll to the section
	navigationItems.on('click', function(event){
        event.preventDefault();
        smoothScroll($(this).attr('href'));
        return false;
    });

    //open-close navigation on touch devices
    $('.touch .cd-nav-trigger').on('click', function(){
    	$('.touch #cd-vertical-nav').toggleClass('open');
  
    });
    //close navigation on touch devices when selectin an elemnt from the list
    $('.touch #cd-vertical-nav a').on('click', function(){
    	$('.touch #cd-vertical-nav').removeClass('open');
    });

	function updateNavigation() {
		$('.section-wrapper').each(function(){
			var thisOne = $(this);
			var activeSection = $('#cd-vertical-nav a[href="#'+thisOne.attr('id')+'"]').data('number') - 1;

			var topOffset = thisOne.offset().top;
			var scrollTop = $(window).scrollTop();

			if(scrollTop < 492){
				$('#cd-vertical-nav a[href="#section1"]').addClass('is-selected');
			} else {
				$('#cd-vertical-nav a[href="#section1"]').removeClass('is-selected');
			}

			if(activeSection == 6){
				scrollTop = scrollTop - 400;
			}

			if ( ( topOffset - $(window).height()/2 < scrollTop ) && ( topOffset + thisOne.height() - $(window).height()/2 > scrollTop ) ) {
				navigationItems.eq(activeSection).addClass('is-selected');
			}else {
				navigationItems.eq(activeSection).removeClass('is-selected');
			}
		});
	}

	function smoothScroll(target) {
		if(target==='#section1'){
			$('body,html').animate(
        		{'scrollTop':0},
        	600
        	);
		} else {
			$('body,html').animate(
        		{'scrollTop':$(target).offset().top - 160},
        	600
        	);
		}
        
	}
});