/*<![CDATA[*/
    $(document).ready(function () {
        var time_dom = new Date().getTime() - time_start;
        if ( Site.Analytics.IsEnabled.google ) {
            ga('send', 'timing', 'DOM', 'DOM ready', time_dom, window.location.host + window.location.pathname);
        }
    });
    window.onload = function() {
        var time_all = new Date().getTime() - time_start;
        if ( Site.Analytics.IsEnabled.google ) {
            ga('send', 'timing', 'All', 'All files load', time_all, window.location.host + window.location.pathname);
        }
    }
/* ]]> */