function gtag_report_conversion(url) {
    var callback = function () {
        if (typeof(url) != 'undefined') {
        window.location = url;
        }
    };
    gtag('event', 'conversion', {
        'send_to': 'AW-741555982/HaJgCJvU8aIBEI7-zOEC',
        'event_callback': callback
    });
    return false;
    }