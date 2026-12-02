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
						
						$(".wpcf7-phonetext").each(function () {
							var hiddenInput = $(this).attr('name');
							//console.log(hiddenInput);
							$("input[name="+hiddenInput+"-country-code]").val($(this).val());
						});
						
						$(".wpcf7-phonetext").on("countrychange", function() {
							// do something with iti.getSelectedCountryData()
							//console.log(this.value);
							var hiddenInput = $(this).attr("name");
							$("input[name="+hiddenInput+"-country-code]").val(this.value);
							
						});

					}
				})
			});
		})(jQuery);
});