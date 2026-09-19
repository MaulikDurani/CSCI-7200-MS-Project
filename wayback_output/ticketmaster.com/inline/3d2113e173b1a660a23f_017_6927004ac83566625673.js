var ds_recommendations;
  if (typeof DS_RECOMMENDATIONS !== 'undefined' && typeof digitalData !== 'undefined') {

    (function ($) {
        

        var ds_page_name,
            ds_artistIds,
            ds_numTickets,
            ds_amounts;

        
        ds_page_name = 'hp';
        

        
        ds_artistIds = undefined;
        

        
        ds_numTickets = undefined;
        

        
        ds_amounts = undefined;
        

        ds_recommendations = {};
        ds_recommendations.dataProvider = new DS_RECOMMENDATIONS.DataProvider({ request:{
                                                                                    endpoint: '/data/map/mapping',
                                                                                    page_name: ds_page_name,
                                                                                    current_domain: 'US',
                                                                                    locale: 'en-us',
                                                                                    market_id: GetCookie('MARKET_ID'),
                                                                                    mid: GetCookie('MID') || GetCookie('_sdsat_member id - persistant'),
                                                                                    sid: GetCookie('SID'),
                                                                                    bid: GetCookie('BID'),
                                                                                    pid: GetCookie('_sdsat_member id - persistant'),
                                                                                    major_category: digitalData.page.category.primaryCategoryID,
                                                                                    minor_category: (digitalData.page.category.subCategory1ID === digitalData.page.category.primaryCategoryID ? undefined : digitalData.page.category.subCategory1ID),
                                                                                    pgt: digitalData.page.pageInfo.pageChannel,
                                                                                    artist_id: digitalData.page.attributes.artistID,
                                                                                    num_tickets: ds_numTickets,
                                                                                    amounts: ds_amounts
                                                                              } });
        
        var deferred_dataProvider_dataLoaded = jQuery.Deferred();
        ds_recommendations.promise_dataProvider_dataLoaded = deferred_dataProvider_dataLoaded.promise();

        var has_ds_modules = typeof __RECOMMENDATIONS !== 'undefined' &&
          __RECOMMENDATIONS.SETTINGS &&
          __RECOMMENDATIONS.SETTINGS.modules && (
            __RECOMMENDATIONS.SETTINGS.modules.top && __RECOMMENDATIONS.SETTINGS.modules.top.enabled ||
            __RECOMMENDATIONS.SETTINGS.modules.bottom && __RECOMMENDATIONS.SETTINGS.modules.bottom.enabled ||
            __RECOMMENDATIONS.SETTINGS.modules.right && __RECOMMENDATIONS.SETTINGS.modules.right.enabled
          );

        if (has_ds_modules) {
            var ds_dataProvider_loadedListener = function(event) {

                
                TM.MetricsCollection.timings.facade("endTimer", { 
                    "name": "rec_ds_request",
                    "web_resource": "rec_ds_request",
                    "response_status": (event.status == 200)? "success" : event.status, 
                    "cached":  0
                });
                

                ds_recommendations.dataProvider.removeEventListener(DS_RECOMMENDATIONS.EVENTS.DATA_PROVIDER_DATA_LOADED, ds_dataProvider_loadedListener);
                ds_recommendations.dataProvider.removeEventListener(DS_RECOMMENDATIONS.EVENTS.DATA_PROVIDER_TIMED_OUT, ds_dataProvider_timedOutListener);

                if (typeof digitalData.recommendations == 'undefined') {
                    digitalData.recommendations = {};
                }
                if (event.status == 200) {
                    try {
                        digitalData.recommendations.data = jQuery.parseJSON(ds_recommendations.dataProvider.getXMLHttpRequest().responseText);
                        deferred_dataProvider_dataLoaded.resolve(event.XHR_event);
                    } catch (error) {
                        digitalData.recommendations.data = null;
                        deferred_dataProvider_dataLoaded.reject(event.XHR_event);
                    }
                } else {
                    digitalData.recommendations.data = null;
                    deferred_dataProvider_dataLoaded.reject(event.XHR_event);
                }
            };

            var ds_dataProvider_timedOutListener = function(event) {

                
                TM.MetricsCollection.timings.facade("endTimer", { 
                    "name": "rec_ds_request",
                    "web_resource": "rec_ds_request",
                    "response_status": "timeout", 
                    "cached":  0
                });
                

                ds_recommendations.dataProvider.removeEventListener(DS_RECOMMENDATIONS.EVENTS.DATA_PROVIDER_DATA_LOADED, ds_dataProvider_loadedListener);
                ds_recommendations.dataProvider.removeEventListener(DS_RECOMMENDATIONS.EVENTS.DATA_PROVIDER_TIMED_OUT, ds_dataProvider_timedOutListener);

                if (typeof digitalData.recommendations == 'undefined') {
                    digitalData.recommendations = {};
                }
                digitalData.recommendations.data = null;
                deferred_dataProvider_dataLoaded.reject(event.XHR_event);
            };

            ds_recommendations.dataProvider.addEventListener(DS_RECOMMENDATIONS.EVENTS.DATA_PROVIDER_DATA_LOADED, ds_dataProvider_loadedListener);
            ds_recommendations.dataProvider.addEventListener(DS_RECOMMENDATIONS.EVENTS.DATA_PROVIDER_TIMED_OUT, ds_dataProvider_timedOutListener);

            
            TM.MetricsCollection.timings.facade("startTimer", { 
                 "name": "rec_ds_request",
                 "mtype": "web.page.cs_xhr_response.timer.millis"
            });
            

            ds_recommendations.dataProvider.load();
        }
    })(jQuery);
  }