$(function() {

            function getDevicePixelRatio() {
                var ratio = 1;

                if ( window.screen.systemXDPI !== undefined
                     && window.screen.logicalXDPI !== undefined
                     && window.screen.systemXDPI > window.screen.logicalXDPI ) {
                    ratio = window.screen.systemXDPI / window.screen.logicalXDPI;
                }
                else if ( window.devicePixelRatio !== undefined ) {
                    ratio = window.devicePixelRatio;
                }

                return ratio;
            };

            $.ajax( {
                method : 'POST',
                url    : '/__utr__/ptr',
                xhrFields: {
                    withCredentials: true,
                },
                data   : {
                    request_method            : 'GET' || '',
                    navigator_language        : navigator.language || '',
                    navigator_languages       : navigator.languages.join(',') || '',
                    navigator_platform        : navigator.platform || '',
                    navigator_useragent       : navigator.userAgent || '',
                    screen_width              : screen.width || 0,
                    screen_height             : screen.height || 0,
                    screen_orientation_angle  : screen.orientation ? screen.orientation.angle : 0,
                    screen_orientation_type   : screen.orientation ? screen.orientation.type : '',
                    screen_retina             : getDevicePixelRatio() > 1 ? 1 : 0,
                    connection_effective_type : navigator.connection ? navigator.connection.effectiveType : '',
                    connection_downlink       : navigator.connection ? navigator.connection.downlink : 0,
                    connection_rtt            : navigator.connection ? navigator.connection.rtt : 0,
                    action                    : 'pageview',
                    document_referrer         : document.referrer || '',
                    _ym_uid                   : $.cookie('_ym_uid') || '',
                    _ga                       : $.cookie('_ga') || '',
                },
            } );
        } );