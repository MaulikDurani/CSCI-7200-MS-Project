var minor = null;
new OnWindowLoad( function() {
if($('minor_cat_dropdown')) {
    minor = jQuery("#minor_cat_dropdown").tmDropdown({
        auto_width: false,
        rows: 10,
        adjustScrollbarWidth: rebranding_mvp,
        adjustContentWidth: rebranding_mvp,
        on_change: function() {
            if($('category')) { 
                $('category').value = jQuery("#minor_cat_dropdown").tmDropdown( 'get_value' );
            }
        }
    });
    jQuery("#minor_cat_dropdown").tmDropdown( 'disable' );

}

if($('major_cat_dropdown')) {
    function on_major_cat_change( dropdown ) {
        var major_cat_id = dropdown.get_value();

        $('root').value = major_cat_id;
        
        var h = $H(genres[major_cat_id]);
        
        if(h.any()) {
            // clear out all options but index 0
            var options = minor.tmDropdown( 'get_all_options' );
            for ( var i = 1 ; i < options.length; i ++ ) {
                minor.tmDropdown( 'remove_option', jQuery(options[i]) );
            }

            // add new options from h
            h.each( function( pair ) {
                minor.tmDropdown( 'add_option', pair[1], pair[0] );
            });

            if($('category')) {
		$('category').value = major_cat_id;
	    }

            minor.tmDropdown( 'enable' );
        }
        else {
            minor
                .tmDropdown( 'select_option_by_index', 0 )
                .tmDropdown( 'disable' );
            
            $('category').value = 'NULL';
        }
    }

    jQuery("#major_cat_dropdown").tmDropdown({
        rows: 10,
        auto_width: false,
        on_change: on_major_cat_change,
        adjustScrollbarWidth: rebranding_mvp,
        adjustContentWidth: rebranding_mvp
    });
}

if($('rdc_select_drop')) {
    function on_rdc_select_change ( dropdown ) {
        var value = jQuery("#rdc_select_drop").tmDropdown( 'get_value' );
        $('rdc_select').value = value;
        if( value == 'range' ) {
            buildCalendarPicker(); 
            $('browse_calendar_picker').show();
        } else {
            $('browse_calendar_picker').hide();
        }
    };

    jQuery("#rdc_select_drop").tmDropdown({
        rows: 10,
        auto_width: false,
        on_change: on_rdc_select_change,
        adjustScrollbarWidth: rebranding_mvp,
        adjustContentWidth: rebranding_mvp
    });

    on_rdc_select_change();
}

});