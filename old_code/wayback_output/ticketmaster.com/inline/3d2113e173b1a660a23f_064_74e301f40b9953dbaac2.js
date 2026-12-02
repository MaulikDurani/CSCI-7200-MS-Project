var SectionRSVPModule
        var rsvp_events = [];
        tmfb.after_load( function() {
            SectionRSVPModule = new SectionRSVPModule({'style':'section','backend':'/json/rsvp','subject':'home','page_type':4});
        });
        tmfb.after_load_failed( function() {
            if( typeof( SectionRSVPModule ) === 'object' ) {
                SectionRSVPModule.errors.facebook = true;
                SectionRSVPModule.show_fb_error();
            }
            else {
                SectionRSVPModule = new SectionRSVPModule({'fb_err':true,'style':'section','backend':'/json/rsvp','subject':'home','page_type':4});
            }
        });