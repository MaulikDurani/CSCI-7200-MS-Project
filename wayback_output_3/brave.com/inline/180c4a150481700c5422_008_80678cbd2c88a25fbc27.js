(function () {	
	// update divi sticky menu waypoint to show much sooner
	function update_header_waypoint() {
	    jQuery('body').waypoint({
	        offset: -10, 
	        handler : function(d) {
	            jQuery('#main-header').toggleClass('et-fixed-header',(d==='down'))
	        }
	    })			
	}
	setTimeout(update_header_waypoint, 1000)
	
	// Trigger SVG animations
	if (window.setAnimationsBasedOnScroll) {
		jQuery(window).scroll(function() {    
		  var windowScrollVal = jQuery(window).scrollTop();
		  setAnimationsBasedOnScroll(windowScrollVal);
		});
	}
})()