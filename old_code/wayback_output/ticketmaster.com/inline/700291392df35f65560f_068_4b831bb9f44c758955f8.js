var userA = navigator.userAgent;
    if( Prototype.Browser.IE && ( userA.include('MSIE 6.0') || userA.include('MSIE 7.0') ) ) {
        var stored_dma = '382';
        document.observe("dom:loaded",initLoc);
    }    var outGeo = GetCookie('GEO_OUT');
    Event.observe(window, 'load', function() {
        if( outGeo == 1 ) {
           document.cookie = 'GEO_OUT=0;path=/;domain=.ticketmaster.com';
           new PeriodicalExecuter(function(pe) {
               if( tm_omn && typeof(tm_omn.pageName) != 'undefined' ) {
                  tm_omn.pageName = 'TM_US:Change Location: International Autogeolocation';
                  tm_omn.channel = 'TM_US:Change Location';
                  tm_omn.prop1 = 'TM_US:Change Location';
                  tm_omn.prop16 = 'TM_US:Change Location: International Autogeolocation: Flash';
                  tm_omn.prop2 = 'TM_US:Change Location';
                  tm_omn.prop3 = 'TM_US:Change Location';
               }
               tm_omn.t();
               pe.stop();
           }, 1);
        }
    });