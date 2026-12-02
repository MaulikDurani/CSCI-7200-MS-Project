window.addEventListener('DOMContentLoaded', function(){
            if ( !Site.App.UserTracking ) {
                return;
            }

            var trackingParams = {
                url : '/__utr__/ctr',
                userId : window.REGRU ? window.REGRU.user_id : 0,
            };

            Site.App.UserTracking.initClickTracking( trackingParams );
        });