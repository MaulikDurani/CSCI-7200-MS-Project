/* Note: This is temporary code to use appsetting to restrict the pages for client side impression 
           tracking. Once the traffic verifies on their end for one page, this code needs to be taken 
           out along with "pageQualifyForOnDemandImpressions" function and its usages in cms.js
     START ---
  */

  window.cms = window.cms || {};
  window.cms.impressionTracking = window.cms.impressionTracking || {};
  window.cms.impressionTracking.impTrackPages = "";
  window.cms.impressionTracking.pageItemPath = "/";
  /* END ---*/

  lazy.asyncLoad('https://img1.wsimg.com/cms/sales/js/sales-cms-aaa144c27e30137f66b51936ea78aca0.min.js');