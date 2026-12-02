window.addEventListener('DOMContentLoaded', function(){
            if ( !Site.App.UserTracking ) {
                return;
            }
            Site.App.UserTracking.initMediaTracking('/__utr__/ctr');
        });