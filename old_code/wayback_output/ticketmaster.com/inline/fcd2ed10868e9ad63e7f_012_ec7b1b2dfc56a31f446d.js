;(function( $, window, document, undefined ) {
createNamespace('TM.Tracking.satellite');

TM.Tracking.satellite = function(){
  var taggingData = {"pageLevelData":{"pageType":"Home","language":"en-us","searchStatus":"","channel":"Home","suggestTerm":"","domain":"us","searchTerm":"","pageDetail":"TM_US: Home"},"venueData":{"country":"","zip":"","city":"","vid":"","stateRegion":"","name":0},"mergedData":{"changeset":"0","loaded":{},"dataset":{}},"purchaseData":{"ticketQuantity":"","insurance":"","taxTotal":"","upsellTotal":"","deliveryTotal":"","orderTotal":"","ticketTotal":"","feesTotal":"","orderID":"","products":""},"eventData":{"time":"","date":"","name":"Home","type":"","eid":""},"callbacks":{},"artistData":{"aid":"","majorCategory":{"name":"","id":""},"primaryName":"Home","minorCateogry":{"name":"","id":""},"organization":"TM"},"sessionData":{"marketID":({'object':1}[typeof tm_omni_temp]) ? tm_omni_temp.get('omnMID') : '',"sid":GetCookie('SID') ? GetCookie('SID') : '',"mid":GetCookie('MID') ? GetCookie('MID') : '',"bid":GetCookie('BID') ? GetCookie('BID') : '',"promotionID":"","brand":"none","promoterID":""}};
  return {
    data : taggingData
  }
}();
window.digitalData = {"page":{"pageInfo":{"onsiteSearchTerm":"","referringURL":document.referrer,"hostSystem":"","pageType":"Home","onsiteSearchSuggestTerm":"","language":"en-us","promotionID":"","geoRegion":"us","promoterID":"","onsiteSearchStatus":"","pageID":"TM_US: Home","pageName":"TM_US: Home","destinationURL":document.location.href,"sysEnv":"desktop","pageChannel":"Home"},"category":{"primaryCategory":"","primaryCategoryID":"","subCategory1":"","subCategory1ID":"","organization":"TM"},"attributes":{"secondaryArtistName":"","venueID":"","artistName":"Home","eventTime":"","brand":"none","eventResaleEligible":0,"modulesAvailable":"","state":"","artistID":"","city":"","secondaryArtistID":"","eventOnsaleTime":"0","country":"","eventID":"","eventName":0,"zip":"","venueName":0,"eventDate":""}},"version":".1","user":[],"pageInstanceID":"TM_US: Home","event":[]};

})(jQuery, window, document );