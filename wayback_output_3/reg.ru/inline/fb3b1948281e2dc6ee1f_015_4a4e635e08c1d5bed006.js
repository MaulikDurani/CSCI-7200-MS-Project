window.addEventListener( 'DOMContentLoaded', function() {
        if ( !Site.App.UserTracking ) {
            return;
        }

        const trackingParams = {
            userId : window.REGRU ? window.REGRU.user_id : 0,
        };


        Site.App.UserTracking.initClickTracking( trackingParams );
        Site.App.UserTracking.initMediaTracking( trackingParams );
        Site.App.UserTracking.initLinkTracking( trackingParams );

        
            trackingParams.method = 'GET';
        

        if ( trackingParams.method.indexOf('c.req.method') !== -1 && window.Raven ) {
            window.Raven.captureException( new Error('c.req.method is not parsed for startPageTracking method') );

            return;
        }

        Site.App.UserTracking.startPageTracking( trackingParams );
    } );