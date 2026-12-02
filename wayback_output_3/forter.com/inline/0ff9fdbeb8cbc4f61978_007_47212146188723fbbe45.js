window.addEventListener('DOMContentLoaded', function() {
		(function($) {
			$(function() {
				jQuery.ajax( { 
					url: "//freegeoip.live/json/", 
					type: "POST", 
					dataType: "jsonp",
					success: function(location) {
						//console.log(location.country_code);
						$(".wpcf7-countrytext").countrySelect({defaultCountry: location.country_code.toLowerCase(),
						});
						$(".wpcf7-phonetext").intlTelInput({
							autoHideDialCode: false,
							autoPlaceholder: "off",
							nationalMode: false,
							separateDialCode: false,
							hiddenInput: "full_number",	
						});			
					}
				})
			});
		})(jQuery);
});