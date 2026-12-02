var outGeo = GetCookie('GEO_OUT');
        $("geoList").style.visibility = "hidden";
        if (swfobject && swfobject.getFlashPlayerVersion().major < 9) {
            $("geoList").style.visibility = "visible";
            new PeriodicalExecuter(function(pe) {
                if( typeof(tm_omn) != 'undefined' && typeof(tm_omn.prop16) != 'undefined' && outGeo == 1 ) {
                   tm_omn.prop16 = 'TM_US:Change Location: International Autogeolocation: HTML';
                }
               pe.stop();
            }, 1);
        } else {
            $("lightbox-container").style.height = "396px";
        }
        var swfParams = {
            "allowscriptaccess" : "always",
            "wmode" : "window"
        };
        swfobject && swfobject.embedSWF("http://s1.ticketm.net/tm/en-us/img/sys/common_new/geolocalwelcomemap_tm.swf", "geolocalwelcomemap_tm", "789", "396", "9.0.0", null, null, swfParams);