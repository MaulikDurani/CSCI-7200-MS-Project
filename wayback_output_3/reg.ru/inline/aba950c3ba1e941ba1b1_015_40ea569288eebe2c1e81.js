window.addEventListener( 'DOMContentLoaded', function() {
        if ( !Site.App.UserTracking ) {
            return;
        }

        var trackingParams = {
            userId : window.REGRU ? window.REGRU.user_id : 0,
        };

        
            trackingParams.method = 'GET';

            Site.App.UserTracking.startPageTracking( trackingParams );

        

        Site.App.UserTracking.initClickTracking( trackingParams );
        Site.App.UserTracking.initMediaTracking( trackingParams );
        Site.App.UserTracking.initLinkTracking( trackingParams );
    } );