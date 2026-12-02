window.addEventListener('DOMContentLoaded', function(){
            if ( !Site.App.UserTracking ) {
                return;
            }

            var trackingParams = {
                url : '/__utr__/ptr',
                method : 'GET',
                userId : window.REGRU ? window.REGRU.user_id : 0,
            };

            Site.App.UserTracking.startPageTracking( trackingParams );
        });