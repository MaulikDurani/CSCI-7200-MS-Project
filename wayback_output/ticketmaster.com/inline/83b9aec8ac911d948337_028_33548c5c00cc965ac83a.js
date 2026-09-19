var check_resalePartnerURL;
(function () {
    var resale_disclaimer_config = { partners: {"TICKETEXCHANGE":{"hosts":["ticketexchange.com","www.ticketexchange.com","ticketexchangebyticketmaster.com","www.ticketexchangebyticketmaster.com","nflticketexchange.com","www.nflticketexchange.com"]},"TICKETSNOW":{"hosts":["ticketsnow.com","www.ticketsnow.com"]}} };
    check_resalePartnerURL = function (url) {
        if ( !resale_disclaimer_config.partners || !url || typeof url !== 'string' ) {
            return false;
        }
        var result = __GLOBALS.util.parseURI(url);
        if (!result || !result.host) {
            return false;
        }
        var result_host_lowercase = result.host.replace(/\s*$/, '').toLowerCase();
        var i,
            key,
            values;
        for (key in resale_disclaimer_config.partners) {
            values = resale_disclaimer_config.partners[key].hosts;
            if (!values) {
                continue;
            }
            for (i = 0 ; i < values.length ; i++) {
                if (values[i].toLowerCase() === result_host_lowercase) {
                    return true;
                }
            }
        }
        return false;
    };
})();

function ga_decorate(url){
    var gobj = window[window.GoogleAnalyticsObject];
    if (gobj) {
        var tracker = gobj.getAll()[0];
        if (tracker) {
            var linker = new window.gaplugins.Linker(tracker);
            if (linker) {
                url = linker.decorate (url);
            }
        }
    }
    return url;
}