(function( $ ) {

	var module_list = [
		'.et_overlay',
		'.et_pb_custom_button_icon',
		'.et_pb_more_button',
		'.et_pb_extra_overlay',
    '.et-pb-icon',
		'.et_pb_shop',
		'.et_pb_dmb_breadcrumbs li[data-icon]',
		'.et_pb_dmb_breadcrumbs a[data-icon]',
		'.dwd-slider-fullscreen button.slick-arrow',
		'.single_add_to_cart_button'
  ];
  
  var icon_filters =
  '<div class="dikg_icon_filter dikg_icon_filter--closed">' +
    '<span class="dikg_icon_filter__btn dikg_icon_filter--visible">Filter Icons</span>' +
    '<div class="dikg_icon_filter__controls dikg_icon_filter--hidden">' +
      '<span class="dikg_icon_filter__control_option dikg_icon_filter__control_option--inactive dikg_icon_filter__control_action dikg_icon_filter__all">All</span>' +
      '<span class="dikg_icon_filter__control_option dikg_icon_filter__control_option--inactive dikg_icon_filter__control_action dikg_icon_filter__close">Close</span>' +
    '</div>' +
  '</div>';

  var targetClasses = module_list.join();
  var icon_font_list = '.et-fb-font-icon-list';

  $(function(){

		setTimeout(function(){
			dikg_process_icons();
		}, 100);

		if( is_et_fb() ) {	
			var targetNode = document.getElementById( 'et-fb-app' );
			var config = { childList: true, attributes: true, subtree: true };

			var callback = function( mutationsList ) {
				
				mutationsList.forEach(function (thisMutation) {
					
					if ( thisMutation.type == 'childList' ) {
						
						var target = thisMutation.target;

						if ( 
							$(target).attr('id') === 'et-fb-app' 	||
							$(target).attr('id') === 'et_fb_root' 	||
							$(target).hasClass('et_pb_section') 	||
							$(target).hasClass('et_pb_row') 		||
							$(target).hasClass('et_pb_column') 
						) {
							dikg_process_icons();
						}
					
						if ( thisMutation.addedNodes.length > 0 ) {
							if( 
								$(target).attr('data-name') === 'button'		||
								$(target).attr('data-name') === 'button_one'	||
								$(target).attr('data-name') === 'button_two'	||
								$(target).attr('data-name') === 'image' 		||
								$(target).attr('data-name') === 'overlay'		||
								$(target).hasClass('et-fb-form__toggle') // Divi 3.2
							) {
                dikg_process_fb_icon_list();
                dikg_add_filters();
							}
						}
					}
				});
			};
				
			var observer = new MutationObserver(callback);
			observer.observe(targetNode, config);
		}
	});
	
  $( document ).on( 'click', icon_font_list + ' > li, .et-core-control-toggle', function(e) {
    $(targetClasses).addClass("hide_icon");
    setTimeout(function(){
      dikg_process_fb_icon_list();
      dikg_process_icons();
      $(targetClasses).removeClass("hide_icon");
    }, 200);
	});

	// Refresh icons on Woocommerce cart update.
	$( document.body ).on( 'updated_cart_totals', function(){
			setTimeout(function(){
				dikg_process_icons();
			}, 100);
	});
	
	/**
	 * Detect if the FB is active.
	 *
	 * @since    1.1.0
	 */
	function is_et_fb() {
    	if( $( '#et-fb-app' ).length ) {return true;}
    	return false;
  }
  
  function dikg_show_icon( el ) {
    $(el).removeClass('hide_icon');
  }
  
  function dikg_hide_icon( el ) {
    $(el).addClass('hide_icon');
  }

	/**
	 * Parse icon data and display icons on the front end.
	 *
	 * @since    1.4.0
	 */
	function dikg_process_icons() {
		
		// Find all modules that use icons.
		module_list = module_list.toString();
		var icon_modules = $( module_list ).not('.et_pb_scroll_top');
	
		// If no modules using icons found, bail.
		if( ! $(icon_modules).length ) { return false; }
		
		// Loop through modules and work with icon data.
		for( i = 0; i < icon_modules.length; i++ ) {
		
			var module = icon_modules[i];
			var icon_parts = '';

			// If the module has a 'data-icon' attribute set, we'll use it.
			if ( $(module).data('icon') !== undefined ) {
				
				var icon_data = $(module).attr( 'data-icon');
				icon_data = icon_data.split("~|");

				if( icon_data.length >= 2 ) {
					$(module).attr( 'data-icon', icon_data[0] );
				}
			
			// Otherwise the icon information is in the html.
			} else {

				var icon_data = $(module).html();
				icon_data = icon_data.split("~|");
				
				if( icon_data.length >= 2  ) {
					$(module).html( icon_data[0] );
				}
      }
      
      $(module).attr('data-family', icon_data[2]);
      $(module).removeClass('divi_et_icon_gtm divi_elegant-themes_icon_gtm divi_fa_icon_gtm divi_material_icon_gtm');
      $(module).addClass( 'divi_' + icon_data[2] + '_icon_gtm' );
      
      if( $(module).is('[data-family]') ) {
        var this_fam = $(module).attr('data-family');
        if( ! $(module).hasClass('divi_' + this_fam + '_icon_gtm' ) ) {
          $(module).addClass('divi_' + this_fam + '_icon_gtm' );
        }
      }
    }
	}

	function dikg_process_fb_icon_list() {

		var icon_list_ul = $(icon_font_list);
    var icon_list_children = icon_list_ul.children();
    var icon_data;
    var icon_set_name;

    var icon_set_list = [];
    for( var i = 0; i < icon_list_children.length; i++ ) {
      var icon_item = icon_list_children[i];
  
      if( $(icon_item).not('.divi_icon_king_gtm') || $(icon_item).hasClass('active') ) {
  
        icon_data = $(icon_item).data('icon') + '';
        icon_data = icon_data.split("~|");
  
        if( icon_data.length > 1 ) {
  
          icon_set_name = icon_data[2];
  
          $(icon_item).attr({
            "data-icon" : icon_data[0],
            "data-family" : icon_data[2],
            "data-name" : icon_data[1],
            "title" : icon_data[1]
          });
  
          $(icon_item).addClass( 'divi_icon_king_gtm divi_' + icon_data[2] + '_icon_gtm' );
        } else {
          icon_set_name = 'elegant-themes';
          $(icon_item).attr( "data-family", icon_set_name );
        }
      }
      
      var icon_set_found = $.inArray( icon_set_name, icon_set_list );
      if (icon_set_found < 0) {
        icon_set_list.push( icon_set_name );
      }
    }

    // Add available icons to ul element for the filter to use.
    var icon_set_list_string = icon_set_list.join(',');
    $( icon_list_ul ).attr( "data-icon-sets", icon_set_list_string );
  }
  
  function dikg_add_filters(){
    if( ! $('.et-fb-option--select-icon') ) {return;}
  
    var et_fb_icon_container = '.et-fb-form__toggle-opened .et-fb-option--select-icon .et-fb-option-container';
  
    if ( ! $('.dikg_icon_filter').parents( et_fb_icon_container ).length == 1 ) {
      $( et_fb_icon_container ).append( icon_filters );
  
      var available_icon_sets = $(icon_font_list).attr('data-icon-sets');
      available_icon_sets = available_icon_sets.split(',');
      $.each( available_icon_sets, function(){
        $('.dikg_icon_filter__controls').prepend('<span class="dikg_icon_filter__control_option dikg_icon_filter__control_option--inactive dikg_icon_filter__control_family" data-value="' + this + '">' + this + '</span>');
      });
    }
  }
})( jQuery );