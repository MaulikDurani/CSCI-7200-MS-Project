if(!kaspersky) var kaspersky = {};
    kaspersky.trackPageViewOnLoad = 0;
    kaspersky.isStaging = 0;  // should be 0 in production and 1 anywhere else
    if(window.location.href.match(/ngdev|ngtst|stg/)) kaspersky.isStaging = 1;