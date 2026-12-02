window.addEventListener('DOMContentLoaded', function(){
            if ( !Site.App.UserTracking ) {
                return;
            }
            Site.App.UserTracking.initClickTracking('/__utr__/ctr');
        });