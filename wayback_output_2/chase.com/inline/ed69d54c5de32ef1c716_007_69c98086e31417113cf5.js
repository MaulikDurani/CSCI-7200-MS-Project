require(["main"], function () {
              require(["amd/dynamic-page-creation"], function (DynamicPage) {
                var options = {
                  
                  "baseAdPageId":"chasehome_3",
                  "layouts": [
                    
                          {
                            "id": "returning_a",
                            "adPageId":"",
                            "aboveFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/geoimage/ad-geo/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/carousel/carousel-single-images/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/adtriplet/primary-triplet/_jcr_content/module.html" }
                            ],
                            "belowFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/mosaic/news-and-stories/_jcr_content/module.html" }
                            ]
                          },
                          {
                            "id": "prospect_a",
                            "adPageId":"",
                            "aboveFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/geoimage/ad-geo/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/carousel/carousel-single-images/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/adtriplet/primary-triplet/_jcr_content/module.html" }
                            ],
                            "belowFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/mosaic/news-and-stories/_jcr_content/module.html" }
                            ]
                          },
                          {
                            "id": "prospect_b",
                            "adPageId":"",
                            "aboveFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/carousel/carousel-attached-icon-10/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/adtriplet/primary-triplet/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/mosaic/news-and-stories/_jcr_content/module.html" }
                            ],
                            "belowFoldModules": [
                              
                            ]
                          },
                          {
                            "id": "returning_b",
                            "adPageId":"",
                            "aboveFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/geoimage/ad-geo/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/carousel/carousel-single-images-10/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/adtriplet/primary-triplet/_jcr_content/module.html" }
                            ],
                            "belowFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/mosaic/news-and-stories/_jcr_content/module.html" }
                            ]
                          },
                          {
                            "id": "logoff_a",
                            "adPageId":"cpo_sign_out",
                            "aboveFoldModules": [
                              
                                { "url" : "/content/chase-ux/en/structured/module/adtile2/main_tile/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/adtriplet/primary-triplet/_jcr_content/module.html" },
                                { "url" : "/content/chase-ux/en/structured/module/mosaic/news-and-stories/_jcr_content/module.html" }
                            ],
                            "belowFoldModules": [
                              
                            ]
                          }
                    ],
                    "testing": {
                      
                      "prospect": {
                        "b": 10
                      },
                      "returning": {
                        "b": 10
                      }
                    }
                    
                };
                DynamicPage.init(options);
              });
            });