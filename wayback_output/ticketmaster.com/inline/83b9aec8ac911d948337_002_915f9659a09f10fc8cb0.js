window.js_cookie_domain = "ticketmaster.com";
    var disableResaleBaAutoExpand = 0;
    var disableVFS = 0;
    var rebranding_mvp = false;
    var rebranding = true;    var force_use_disco = 0;    var measuresearch_debug = false;    var search_suggest_by_market_a_b = 0;
    var secure_server_migration = { 
        configuration: {"browse":1,"search":1,"global":1,"venueartist":1,"section":1,"event":1,"artist":1,"resale":1,"venue":1,"home":1,"exchange":1},
        replaceProtocol : function (url, page){
            return (this.configuration[page]) ? url.replace('http:','https:'): url;
        }
    };