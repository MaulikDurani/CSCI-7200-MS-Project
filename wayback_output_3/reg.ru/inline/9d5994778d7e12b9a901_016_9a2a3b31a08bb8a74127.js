window.addEventListener('DOMContentLoaded', function(){
            if ( !Site.App.UserTracking ) {
                return;
            }
            Site.App.UserTracking.initLinkTracking('/__utr__/ctr');
        });