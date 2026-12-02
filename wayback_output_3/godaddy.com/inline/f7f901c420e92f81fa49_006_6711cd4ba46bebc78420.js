(function() {
    window.cms = window.cms || {};
    window.cms.tracking = window.cms.tracking || {};

    var urlQueryPostFix = '&page=' + window.location.pathname + '&site=' + window.location.host;

    var pageStartImg = new Image(1, 1);
    pageStartImg.src = 'https://www.godaddy.com/traffic/pageevents.aspx?instanceid=1354307294&eventtype=impression&rand=114298734&e_id=cms.performance.pagestart' + '&timestamp=' + Math.round(new Date().getTime()) + urlQueryPostFix;

    window.cms.tracking.pageStartImg = pageStartImg;

    function logTrafficPageLoaded() {
      var pageLoadedImg = new Image(1, 1);
      pageLoadedImg.src = 'https://www.godaddy.com/traffic/pageevents.aspx?instanceid=1354307294&eventtype=impression&rand=628690383&e_id=cms.performance.pageloaded' + '&timestamp=' + Math.round(new Date().getTime()) + urlQueryPostFix;

      window.cms.tracking.pageLoadedImg = pageLoadedImg;
    }

    window.cms.tracking.logTrafficPageLoaded = logTrafficPageLoaded;
  })();