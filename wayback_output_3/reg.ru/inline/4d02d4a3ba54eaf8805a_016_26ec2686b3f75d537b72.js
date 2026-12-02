window.addEventListener('DOMContentLoaded', function(){
            if ( !Site.App.UserTracking ) {
                return;
            }
            Site.App.UserTracking.startPageTracking('/__utr__/ptr', null, 'GET');
        });