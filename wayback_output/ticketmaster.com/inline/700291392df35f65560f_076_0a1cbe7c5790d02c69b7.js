//<![CDATA[
        var _comscore = _comscore || [];
        var comScoreKW = "";
        if(typeof _comscore !== "undefined") {
            if(comScoreKW && comScoreKW.length > 0) {
                 _comscore.push({ c1: "2", c2: "3005317", options: {url_append: "comscorekw=" + comScoreKW}});
            } else {
                 _comscore.push({ c1: "2", c2: "3005317"});
            }
        }
        new OnWindowLoad( function() {
            (function() {
                  var s = document.createElement("script"), 
                      el = document.getElementsByTagName("script")[0];
                      s.async = true;
                      s.src = (document.location.protocol == "https:" ? "https://sb" : "http://b") + ".scorecardresearch.com/beacon.js";
                      el.parentNode.insertBefore(s, el);
            })();
        }, { load_last: true } );
    //]]>