/* Note: This is temporary code to use appsetting to restrict the pages for client side impression 
           tracking. Once the traffic verifies on their end for one page, this code needs to be taken 
           out along with "pageQualifyForOnDemandImpressions" function and its usages in cms.js
     START ---
  */

  window.cms = window.cms || {};
  window.cms.impressionTracking = window.cms.impressionTracking || {};
  window.cms.impressionTracking.impTrackPages = "/|websites/website-builder|websites/online-store|websites/wordpress|hosting/web-hosting|hosting/wordpress-hosting";
  window.cms.impressionTracking.pageItemPath = "/";
  /* END ---*/

  lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-b9f26a573a422aaeb15d4c69cec7fbd6.min.js');