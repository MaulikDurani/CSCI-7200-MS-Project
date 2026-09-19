jQuery(function () {

            if (typeof ds_recommendations !== 'undefined') {
                var recommendations_promises = {
                    determined_wallpaperAdvertisementSettlement:    promise_wallpaperAdvertisement_checked,
                    determined_memberData:                          promise_memberData_dataLoaded,
                    determined_recommendationsData:                 ds_recommendations.promise_dataProvider_dataLoaded
                };

                var process_recommendations = function () {

                    /* processing data */
                    var data = typeof digitalData !== 'undefined' && digitalData && digitalData.recommendations ? digitalData.recommendations.data : null;
                    if (!data) {
                        return;
                    }

                    
                    TM.MetricsCollection.timings.facade("startTimer", {
                        "name":     "rec_modules_ds",
                        "mtype":    "web.page.cs_function_execution.timer.millis"
                    });
                    

                    var preprocessed_data = {
                        top:    undefined,
                        bottom: undefined,
                        right:  undefined
                    };
                    var postprocessed_data = {
                        top:    undefined,
                        bottom: undefined,
                        right:  undefined
                    };

                    if (data.recommendations) {
                        if (data.recommendations.top && data.recommendations.top.recommendedArtists) {
                            preprocessed_data.top = data.recommendations.top;
                            postprocessed_data.top = {};
                        }
                        if (data.recommendations.bottom && data.recommendations.bottom.recommendedArtists) {
                            preprocessed_data.bottom = data.recommendations.bottom;
                            postprocessed_data.bottom = {};
                        }
                        if (data.recommendations.right && data.recommendations.right.recommendedArtists) {
                            preprocessed_data.right = data.recommendations.right;
                            postprocessed_data.right = {};
                        }
                    }

                    var i,
                        key,
                        preprocessed_recommendationItem,
                        preprocessed_placementData,
                        postprocessed_placementData;

                    for (key in preprocessed_data) {
                        preprocessed_placementData = preprocessed_data[key];
                        if (preprocessed_placementData) {
                            postprocessed_placementData = postprocessed_data[key];
                            postprocessed_placementData.message = preprocessed_placementData.label;
                            postprocessed_placementData.items = [];
                            for (i = 0 ; i < preprocessed_placementData.recommendedArtists.length ; i++) {
                                preprocessed_recommendationItem = preprocessed_placementData.recommendedArtists[i];
                                postprocessed_placementData.items.push( {
                                    id: 'artist_' + preprocessed_recommendationItem.artist.artistId,
                                    imageURL: {
                                      '205x115': preprocessed_recommendationItem.artist.artistImageUrl,
                                      '305x225': preprocessed_recommendationItem.artist.largeArtistImageUrl
                                    },
                                    linkURL: preprocessed_recommendationItem.artist.artistLinkId,
                                    name: preprocessed_recommendationItem.artist.artistName,
                                    rating: '',
                                    reviews: -1
                                } );
                            }
                        }
                    }

                    __RECOMMENDATIONS.API.buildModules( postprocessed_data );

                    
                    TM.MetricsCollection.timings.facade("endTimer", {
                        "name": "rec_modules_ds"
                    });
                    

                };

                jQuery.when(
                    recommendations_promises.determined_memberData,
                    recommendations_promises.determined_recommendationsData
                ).then( function () {
                    if (__RECOMMENDATIONS.SETTINGS.modules.right.enabled) {
                        jQuery.when( recommendations_promises.determined_wallpaperAdvertisementSettlement ).then( process_recommendations );
                    } else {
                        process_recommendations();
                    }
                } );
            }

        });