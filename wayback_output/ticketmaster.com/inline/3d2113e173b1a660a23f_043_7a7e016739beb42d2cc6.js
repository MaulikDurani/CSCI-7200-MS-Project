<!--
                var location_items = {
                    "Chicagoland & Northern IL": "Chicagoland, Northern IL & Northern Indiana",
                    "Cleveland, Youngstown & More": "Cleveland, Youngstown, Akron & More",
                    "Minneapolis/St. Paul & More": "Greater Minneapolis - Saint Paul Area",
                    "Iowa for LNUS": "Iowa",
                    "Memphis, Little Rock & More": "Memphis, Little Rock, Southhaven, Tupelo, Tunica & More",
                    "Northern New Jersey for LNUS": "Northern New Jersey",
                    "All of Canada": "Canada"
                };

                var my_market = "N. California/N. Nevada";

                var enter_to_change_location = "<span class='hideContent'> Enter to change location if needed.</span>";

                var location_box_market_name = GetCookie("MARKET_NAME");
                if( location_box_market_name ) {
                    location_box_market_name = location_box_market_name.base64decode().stripScripts().stripTags();
                }

                var targetElm = jQuery('#locName');
                var market_text = '';
                if( my_market.strip().empty() ) {
                    if( location_box_market_name ) {
                        my_market = location_box_market_name;
                    }
                }
                else if( my_market != location_box_market_name ) {
                    var npdma_c = GetCookie("NPDMA");
                    var ndma_c = GetCookie("NDMA");
                    if( ! ( npdma_c == ndma_c && '382' == ndma_c ) && location_box_market_name ) {
                        my_market = location_box_market_name;
                    }
                }

                    market_text = my_market.escapeHTML() + enter_to_change_location;
                    targetElm.html("<div class='loc-name-ellipsis' id='loc-name-ellipsis-div'>" + market_text + "</div>");
                var hover_text = my_market;

                if (location_items[my_market]) {
                    hover_text = location_items[my_market];
                }

                jQuery("#location-button").attr("title", hover_text);
           //-->