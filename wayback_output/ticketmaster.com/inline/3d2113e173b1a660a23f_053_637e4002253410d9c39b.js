<!--
    // This date format is used in global.js to control Date Prototype Plugin.

    var minor_cat_title_span_10001 = "All Music";
    var minor_cat_title_span_10002 = "All Arts & Theater";
    var minor_cat_title_span_10003 = "All Family";
    var minor_cat_title_span_10004 = "All Sports";
    var minor_cat_title_span_10005 = "All Miscellaneous";
    var minor_cat_title_span_10012 = "All Toros";

    var date_string_format = '%m/%d/%Y';
    var genres = {
            '10001' : { 
                                "10001" : minor_cat_title_span_10001                        ,
                        "60" : "Alternative Rock"
                                            ,
                        "764" : "Cabaret"
                                            ,
                        "203" : "Classical"
                                            ,
                        "51" : "Comedy"
                                            ,
                        "2" : "Country and Folk"
                                            ,
                        "201" : "Dance/Electronic"
                                            ,
                        "766" : "Festivals"
                                            ,
                        "200" : "Hard Rock/Metal"
                                            ,
                        "4" : "Jazz and Blues"
                                            ,
                        "40" : "Latin"
                                            ,
                        "107" : "Miscellaneous"
                                            ,
                        "50" : "New Age and Spiritual"
                                            ,
                        "202" : "R&B/Urban Soul"
                                            ,
                        "3" : "Rap and Hip-Hop"
                                            ,
                        "1" : "Rock and Pop"
                                            ,
                        "5" : "World Music"
                                            ,
                        "52" : "More Concerts"
                    
            },        
            '10004' : { 
                                "10004" : minor_cat_title_span_10004                        ,
                        "10" : "Baseball"
                                            ,
                        "7" : "Basketball"
                                            ,
                        "33" : "Boxing"
                                            ,
                        "61" : "Bull Riding"
                                            ,
                        "206" : "Competitions"
                                            ,
                        "34" : "Curling"
                                            ,
                        "205" : "Field Sports"
                                            ,
                        "8" : "Football"
                                            ,
                        "30" : "Golf"
                                            ,
                        "765" : "Handball"
                                            ,
                        "9" : "Hockey"
                                            ,
                        "35" : "Lacrosse"
                                            ,
                        "830" : "Mixed Martial Arts"
                                            ,
                        "25" : "Motorsports"
                                            ,
                        "28" : "Rodeo"
                                            ,
                        "36" : "Skating"
                                            ,
                        "11" : "Soccer"
                                            ,
                        "267" : "Sports Packages"
                                            ,
                        "31" : "Tennis"
                                            ,
                        "204" : "Volleyball"
                                            ,
                        "27" : "Wrestling"
                                            ,
                        "102" : "More Sports"
                    
            },        
            '10002' : { 
                                "10002" : minor_cat_title_span_10002                        ,
                        "16" : "Broadway"
                                            ,
                        "17" : "Off-Broadway"
                                            ,
                        "12" : "Ballet and Dance"
                                            ,
                        "203" : "Classical"
                                            ,
                        "51" : "Comedy"
                                            ,
                        "645" : "Film Festivals"
                                            ,
                        "14" : "Museums and Exhibits"
                                            ,
                        "207" : "Musicals"
                                            ,
                        "13" : "Opera"
                                            ,
                        "32" : "Plays"
                                            ,
                        "53" : "More Arts and Theater"
                    
            },        
            '10003' : { 
                                "10003" : minor_cat_title_span_10003                        ,
                        "23" : "Children&#39;s Music and Theater"
                                            ,
                        "29" : "Circus"
                                            ,
                        "54" : "Fairs and Festivals"
                                            ,
                        "19" : "Family Attractions"
                                            ,
                        "22" : "Ice Shows"
                                            ,
                        "209" : "Magic Shows"
                                            ,
                        "55" : "More Family"
                    
            },        
            '10005' : { 
                                "10005" : minor_cat_title_span_10005                        ,
                        "240" : "Audio Tours"
                                            ,
                        "211" : "Camping"
                                            ,
                        "57" : "Casino"
                                            ,
                        "239" : "Concession Vouchers"
                                            ,
                        "106" : "Cruise and Sightseeing"
                                            ,
                        "238" : "Dinner Package"
                                            ,
                        "109" : "Donations"
                                            ,
                        "105" : "Expo/Convention"
                                            ,
                        "56" : "Gift Certificates"
                                            ,
                        "210" : "Hotel Reservations"
                                            ,
                        "104" : "Lecture/Seminar"
                                            ,
                        "108" : "Merchandise"
                                            ,
                        "242" : "Merchandise Vouchers"
                                            ,
                        "59" : "Movies"
                                            ,
                        "103" : "Parking"
                                            ,
                        "58" : "Restaurants"
                                            ,
                        "0" : "More Miscellaneous"
                    
            }        
    }
    var multiSelect;
    var httpServer = "";
    var browse_us_national = 0;
    current_domain = 'us';
    current_location = "N. California/N. Nevada";
    var location_box_market_name = GetCookie("MARKET_NAME");
    if( location_box_market_name && ( location_box_market_name != current_location ) ) {
        location_box_market_name = location_box_market_name.base64decode().stripScripts().stripTags().escapeHTML(); 
        current_location = location_box_market_name;
    }
    var browse_area_default_text = "";
            $('browse_area').value = "N. California/N. Nevada";
    
    //-->

    Event.observe(window, 'load', initHPB, false);