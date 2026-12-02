var __RECOMMENDATIONS = {};
    __RECOMMENDATIONS.SETTINGS = {
        CURRENT_LANGUAGE:  "en-us",
        ITEM_LABEL_LINE_LIMIT: 2,
        ITEM_VENUE_LABEL_LINE_LIMIT: 1,
        CAROUSEL_SCROLL_SPEED: 600,
        WALLPAPER_ADVERTISEMENT_TIMEOUT: 1000,
        TEXT_UNITS: {
            MORE_INFO_ABOUT:                                            "More Info About",
            REMOVE_THIS_FROM_YOUR_FAVORITES:                            "Remove this from your Favorites",
            ADD_THIS_TO_YOUR_FAVOURITES:                                "Add this to your Favorites",
            ARTIST_BOX_OUT_OF_5_STARS:                                  "out of 5 stars",
            PREVIOUS:                                                   "Previous",
            NEXT:                                                       "Next",
            AN_ERROR_OCCURRED_PLEASE_TRY_AGAIN_LATER:                   "An error occurred, please try again later.",
            ARTIST_ADD_TO_FAVORITES_OPENS_A_SIMULATED_DIALOG:           "Add to Favorites[_1] - Opens a simulated dialog.[_2]",
            ARTIST_MY_FAVORITE:                                         "My Favorite - Opens a simulated dialog."
        },
        DEFAULT_IMAGES: {
            venue: {
                "205x115": "https://s1.ticketm.net/tm/en-us/tmimages/TM_GenVenueImg_BW.jpg",
                "305x225": "https://s1.ticketm.net/tm/en-us/tmimages/305x225_venue.jpg"
            }
        },
        omniture_pagename: "tm_home"
    };
    __RECOMMENDATIONS.SETTINGS.modules = {
        top: {
            enabled:                        true,
            container_id:                   'sectionPlacement',
            items_visible:                  3,
            omniture_name:                  'rc',
            imageSize:                      '305x225',
            heading_maxLength:              150,
            items_minLimit:                 3        },
        bottom: {
            enabled:                        false,
            container_id:                   'bottomPlacement',
            items_visible:                  7,
            omniture_name:                  'rv3',
            imageSize:                      '305x225',
            heading_maxLength:              30,
            items_minLimit:                 7        },
        right: {
            enabled:                        false,
            container_id:                   'sidePlacement',
            items_visible:                  5,
            omniture_name:                  'rv2_viewed',
            imageSize:                      '205x115',
            heading_maxLength:              40,
            items_minLimit:                 1        }
    };
    __RECOMMENDATIONS.API = {};
    __RECOMMENDATIONS.API.UTILS = {};

    (function () {
        __RECOMMENDATIONS.API.UTILS.extractImageURL= function (source, size) {
            var image_url;
            if (typeof source == 'string') {
                image_url = source;
            } else if (typeof source === 'object' && typeof size !== 'undefined') {
                image_url = source[size];
            }
            if (typeof image_url === 'string') {
                if (window.location.protocol === 'https:') {
                    image_url = image_url.replace(/^http:/i, 'https:');
                }
            } else {
                image_url = undefined;
            }
            return image_url;
        };
    })();

    (function () {
        /**
        * default private static params;
        * all possible params should be declared here.
        */
        var _defaultParams = {
            container:      undefined,
            imageSize:      '305x225',
            omniture_name:  undefined,
            index:          undefined
        };
        var iterator = 1;
        __RECOMMENDATIONS.API.buildRecommendationItem = function (dataItem, params) {
            /* params validation */
            var validParams,
                property;

            validParams = {};
            for (property in _defaultParams) {
                validParams[property] = params && (property in params) ? params[property] : _defaultParams[property];
            }

            var container;
            if (validParams.container) {
                container = validParams.container;
            } else {
                container = document.createElement('li');
                container.className = 'rec-item';
            }

            /* omniture data */
            var item_index,
                item_omniture_name,
                specific_omniture_values,
                omniture_valid;
            item_index = validParams.index;
            item_omniture_name = validParams.omniture_name;
            specific_omniture_values = {
                image: '',
                label: '',
                rating: '',
                venue: '',
                addFavorites: '',
                removeFavorites: ''
            };

            if ( /viewed/i.test(item_omniture_name) ) {
                specific_omniture_values.image = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + item_index + "_image";
                specific_omniture_values.label = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + item_index + "_name";
                specific_omniture_values.rating = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + item_index + "_rating";
                specific_omniture_values.venue = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + item_index + "_venue";
                specific_omniture_values.addFavorites = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + item_index + "_add_fav";
                specific_omniture_values.removeFavorites = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + item_index + "_remove_fav";
            } else {
                
                specific_omniture_values.image = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "A_" + item_omniture_name + "_image" + item_index;
                specific_omniture_values.label = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "A_" + item_omniture_name + "_name" + item_index;
                specific_omniture_values.rating = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "A_" + item_omniture_name  + "_rating" + item_index;
                specific_omniture_values.venue = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "A_" + item_omniture_name  + "_venue" + item_index;
                
                specific_omniture_values.addFavorites = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + "_add_fav" + item_index;
                specific_omniture_values.removeFavorites = __RECOMMENDATIONS.SETTINGS.omniture_pagename + "_" + item_omniture_name + "_remove_fav" + item_index;
            }
            omniture_valid = item_index !== undefined && item_omniture_name !== undefined;

            /* gen redirectURL_values */
            var linkURL,
                parsed_linkURL,
                parsed_linkURL_query,
                redirectURL_values;
            redirectURL_values = {
                image: '',
                label: '',
                rating: '',
                venue: ''
            };
            if (omniture_valid) {
                linkURL = dataItem.linkURL;
                parsed_linkURL = __GLOBALS.util.parseURI( linkURL );
                parsed_linkURL_query = __GLOBALS.util.parseAndDecodeURIQuery( parsed_linkURL.query );
                if (!parsed_linkURL_query) {
                    parsed_linkURL_query = {};
                }


                parsed_linkURL_query.tm_link = specific_omniture_values.image;
                parsed_linkURL.query = __GLOBALS.util.encodeAndBuildURIQuery( parsed_linkURL_query );
                redirectURL_values.image = __GLOBALS.util.buildURI( parsed_linkURL );

                parsed_linkURL_query.tm_link = specific_omniture_values.label;
                parsed_linkURL.query = __GLOBALS.util.encodeAndBuildURIQuery( parsed_linkURL_query );
                redirectURL_values.label = __GLOBALS.util.buildURI( parsed_linkURL );

                parsed_linkURL_query.tm_link = specific_omniture_values.rating;
                parsed_linkURL.query = __GLOBALS.util.encodeAndBuildURIQuery( parsed_linkURL_query );
                redirectURL_values.rating = __GLOBALS.util.buildURI( parsed_linkURL );

                parsed_linkURL_query.tm_link = specific_omniture_values.venue;
                parsed_linkURL.query = __GLOBALS.util.encodeAndBuildURIQuery( parsed_linkURL_query );
                redirectURL_values.venue = __GLOBALS.util.buildURI( parsed_linkURL );
            }

            var i,
                itemLink,
                image,
                titleSpan,
                ratingScale,
                favsSpan,
                favsButton,
                favsButtonSpan;

            itemLink = document.createElement('a');
            itemLink.className = 'recommendations_click_handle block';
            itemLink.href = redirectURL_values.label ? redirectURL_values.label : dataItem.linkURL;
            itemLink.setAttribute('data-redirectURL', redirectURL_values.label);

            var imageURL = __RECOMMENDATIONS.API.UTILS.extractImageURL(dataItem.imageURL, validParams.imageSize);
            if (imageURL === undefined) {
                if ( /^venue_.+/.test(dataItem.id) && __RECOMMENDATIONS.SETTINGS.DEFAULT_IMAGES.venue ) {
                    imageURL = __RECOMMENDATIONS.API.UTILS.extractImageURL(__RECOMMENDATIONS.SETTINGS.DEFAULT_IMAGES.venue, validParams.imageSize);
                }
            }
            image = document.createElement('img');
            image.src = imageURL;
            image.alt = '';
            image.title = __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.MORE_INFO_ABOUT + ' ' + dataItem.name;
            image.className = 'recommendations_click_handle rec-artist-img';
            image.setAttribute('data-redirectURL', redirectURL_values.image);
            itemLink.appendChild(image);

            titleSpan = document.createElement('span');
            titleSpan.className = 'recommendations_click_handle rec-text rec-title';
            titleSpan.setAttribute('data-redirectURL', redirectURL_values.label);
            titleSpan.id = 'recommendation_title_' + iterator;

            var textContainer = new INTERNAL_CORE.UI.PlainTextContainer(titleSpan);
            textContainer.setLinesLimit( __RECOMMENDATIONS.SETTINGS.ITEM_LABEL_LINE_LIMIT );
            textContainer.setText(dataItem.name);
            itemLink.appendChild(titleSpan);

            container.appendChild(itemLink);

            var ratingValue = +dataItem.rating; // max is 5
            if (!isNaN(ratingValue) && ratingValue !== 0) {
                var ratingElement = document.createElement('span');
                ratingElement.setAttribute('data-redirectURL', redirectURL_values.rating);

                ratingElement.className = 'recommendations_click_handle rec-text rec-rating';
                ratingElement.title = ratingValue + ' ' + __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.ARTIST_BOX_OUT_OF_5_STARS;

                var maxRatingWidth = 74; // px
                var starsElement = document.createElement('span');
                starsElement.style.width = (maxRatingWidth * ratingValue / 5) + 'px';
                starsElement.innerHTML = ' ' + ratingValue + ' ' + __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.ARTIST_BOX_OUT_OF_5_STARS + ' ';

                ratingElement.appendChild(starsElement);

                itemLink.appendChild(ratingElement);
            } else if ( /^event_.+/.test(dataItem.id) ) {
                /* this is an event recommendation; display a venue-link istead of rating */
                var venueLink = document.createElement('a');
                venueLink.className = 'block mgBot8';
                venueLink.style.fontWeight = 'normal';
                venueLink.title = dataItem.venueName;
                venueLink.href = redirectURL_values.venue ? redirectURL_values.venue : dataItem.venueURL;
                var venueLinkContainer = new INTERNAL_CORE.UI.PlainTextContainer(venueLink);
                venueLinkContainer.setLinesLimit( __RECOMMENDATIONS.SETTINGS.ITEM_VENUE_LABEL_LINE_LIMIT );
                venueLinkContainer.setText(dataItem.venueName);
                container.appendChild(venueLink);
            }

            if (typeof _MEMBER_DATA !== 'undefined' && _MEMBER_DATA) {
                var item_id,
                    added,
                    type_id,
                    num_id,
                    item_id_parse;
                added = false;

                if ( /^event_.+/.test(dataItem.id) ) {
                    /* this is an event recommendation; using artistId for add-to-faves */
                    item_id = dataItem.artistId;
                } else {
                    item_id = dataItem.id;
                }

                if ( item_id && /_/i.test(item_id) ) {
                    item_id_parse = item_id.split('_');
                    type_id = item_id_parse[0];
                    num_id = item_id_parse[1];
                }

                if (type_id && num_id) {
                    if (type_id === 'venue') {
                        if (_MEMBER_DATA['venues'] && !added) {
                            for (i in _MEMBER_DATA['venues']) {
                                if (_MEMBER_DATA['venues'][i] && _MEMBER_DATA['venues'][i].id && _MEMBER_DATA['venues'][i].id == num_id) {
                                    added = true; // set flag if venue found
                                    break;
                                }
                            }
                        }
                    } else {
                        /* expected type_id is 'artist' here */
                        if (_MEMBER_DATA['artists'] && !added) {
                            for (i in _MEMBER_DATA['artists']) {
                                if (_MEMBER_DATA['artists'][i] && _MEMBER_DATA['artists'][i].id && _MEMBER_DATA['artists'][i].id == num_id) {
                                    added = true; // set flag if artist found
                                    break;
                                }
                            }
                        }
                        if (_MEMBER_DATA['teams'] && !added) {
                            for (i in _MEMBER_DATA['teams']) {
                                if (_MEMBER_DATA['teams'][i] && _MEMBER_DATA['teams'][i].id == num_id) {
                                    added = true; // set flag if team found
                                    type_id = 'team';
                                    break;
                                }
                            }
                        }
                    }

                    favsSpan = document.createElement('span');
                    favsSpan.className = 'block add-to-faves';
                    favsButton = document.createElement('button');
                    favsButton.className = added ? 'recommendations_favorites_handle recommendations-favorites-control block added' : 'recommendations_favorites_handle recommendations-favorites-control block';
                    favsButton.setAttribute('data-id', type_id + '_' + num_id);
                    favsButton.setAttribute('role', 'button');
                    favsButton.setAttribute('aria-describedby', titleSpan.id);

                    if (omniture_valid) {
                        favsButton.setAttribute('data-omniture-addFavorites', specific_omniture_values.addFavorites);
                        favsButton.setAttribute('data-omniture-removeFavorites', specific_omniture_values.removeFavorites);
                    }

                    favsButtonSpan = document.createElement('span');
                    favsButtonSpan.innerHTML = added ? __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.REMOVE_THIS_FROM_YOUR_FAVORITES : __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.ADD_THIS_TO_YOUR_FAVOURITES;
                    favsButton.appendChild(favsButtonSpan);
                    favsSpan.appendChild(favsButton);

                    container.appendChild(favsSpan);
                }
            }

            iterator ++;
            return container;
        };
    })();

    (function () {
        var EMPHASIS_OPEN_PLACEHOLDER = '||',
            EMPHASIS_CLOSE_PLACEHOLDER = '||',
            EMPHASIS_TAG = 'strong',
            TRUNCATION_CAP = '...';

        __RECOMMENDATIONS.API.UTILS.truncateAndEmphasize = function (sourceString, maxLength, considerEmphasis) {
            if (typeof maxLength === 'undefined') {
                maxLength = Number.POSITIVE_INFINITY;
            } else if (typeof maxLength !== 'number') {
                throw new TypeError('"maxLength" type is not number');
            } else if (isNaN(maxLength)) {
                throw new TypeError('NaN "maxLength" passed');
            }
            var tempString = sourceString;
            if (considerEmphasis) {
                var emphasis_start,
                    emphasis_finish,
                    fromIndex,
                    brackets_indices,
                    lengthProcessed,
                    clippingProcessed,
                    needToClipProcessed,
                    counter,
                    i, j;
                fromIndex = 0;
                lengthProcessed = 0;
                brackets_indices = [];
                do {
                    emphasis_start = emphasis_finish = -1;
                    emphasis_start = tempString.indexOf(EMPHASIS_OPEN_PLACEHOLDER, fromIndex);
                    if (emphasis_start != -1) {
                        emphasis_finish = tempString.indexOf(EMPHASIS_CLOSE_PLACEHOLDER, emphasis_start + EMPHASIS_OPEN_PLACEHOLDER.length);
                    }
                    if (emphasis_start != -1 && emphasis_finish != -1) {
                        brackets_indices.push(emphasis_start);
                        lengthProcessed += emphasis_finish - fromIndex - EMPHASIS_OPEN_PLACEHOLDER.length;
                        tempString = tempString.substring(0, emphasis_start) + '<' + EMPHASIS_TAG + '>' + tempString.substring(+emphasis_start + EMPHASIS_OPEN_PLACEHOLDER.length);
                        emphasis_finish += +EMPHASIS_TAG.length + 2 - EMPHASIS_OPEN_PLACEHOLDER.length;
                        brackets_indices.push(emphasis_finish);
                        tempString = tempString.substring(0, emphasis_finish) + '</' + EMPHASIS_TAG + '>' + tempString.substring(+emphasis_finish + EMPHASIS_CLOSE_PLACEHOLDER.length);
                        fromIndex = +emphasis_finish + EMPHASIS_TAG.length + 3;
                    } else {
                        /**
                        * Nothing to emphasise more.
                        */
                        lengthProcessed += tempString.length - fromIndex;
                        fromIndex = tempString.length;
                    }
                    /**
                    * Check truncation need for this step.
                    */
                    if (lengthProcessed > maxLength) {
                        /**
                        * Do regression.
                        */
                        clippingProcessed = (emphasis_start != -1 && emphasis_finish != -1) ? 0 : tempString.length - (brackets_indices.length == 0 ? 0 : brackets_indices[brackets_indices.length - 1] + EMPHASIS_TAG.length + 3);
                        needToClipProcessed = lengthProcessed - (maxLength > TRUNCATION_CAP.length ? maxLength - TRUNCATION_CAP.length : 0);
                        i = brackets_indices.length - 1;
                        while (clippingProcessed <= needToClipProcessed && i > -1) {
                            i--;
                            clippingProcessed += brackets_indices[i + 1] - (i > -1 ? brackets_indices[i] + EMPHASIS_TAG.length + (i % 2 == 0 ? 2 : 3) : 0);
                        }
                        if (clippingProcessed > needToClipProcessed) {
                            if (i % 2 == 0) {
                                /**
                                * Do emphasise cap.
                                */
                                tempString = tempString.substring(0, brackets_indices[i] + EMPHASIS_TAG.length + 2 + clippingProcessed - needToClipProcessed) + TRUNCATION_CAP + '</' + EMPHASIS_TAG + '>';
                            } else {
                                /**
                                * Do NOT emphasise cap.
                                */
                                tempString = tempString.substring(0, (i > -1 ? brackets_indices[i] + EMPHASIS_TAG.length + 3 : 0) + clippingProcessed - needToClipProcessed) + TRUNCATION_CAP;
                            }
                        } else {
                            j = 0;
                            counter = brackets_indices.length == 0 ? 0 : brackets_indices[0];
                            while (j < brackets_indices.length - 1 && counter == 0) {
                                j++;
                                counter += brackets_indices[j] - brackets_indices[j - 1] - EMPHASIS_TAG.length - (j % 2 == 0 ? 3 : 2);
                            }
                            if (counter == 0 || j % 2 == 0) {
                                /**
                                * Do NOT emphasise cap.
                                */
                                tempString = TRUNCATION_CAP;
                            } else {
                                /**
                                * Do emphasise cap.
                                */
                                tempString = '<' + EMPHASIS_TAG + '>' + TRUNCATION_CAP + '</' + EMPHASIS_TAG + '>';
                            }
                        }
                        break;
                    }
                } while (fromIndex < tempString.length);
            } else {
                tempString = tempString.length <= maxLength ? tempString : ( tempString.substr(0, maxLength - TRUNCATION_CAP.length) + TRUNCATION_CAP );
            }
            return tempString;
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.UTILS.surfaceRecommendationItemsWithHandlers = function (content) {
            jQuery(content).delegate('.recommendations_click_handle', 'mousedown', function (event) {
                if (!event._custom_defaultPrevented) {
                    var redirectURL;
                    redirectURL = jQuery( event.currentTarget ).attr('data-redirectURL');
                    if (redirectURL) {
                        jQuery( event.currentTarget ).closest('a').attr('href', redirectURL);
                        event._custom_defaultPrevented = true;
                    }
                }
            }).delegate('.recommendations_click_handle', 'keydown', function (event) {
                if (!event._custom_defaultPrevented) {
                    var redirectURL;
                    redirectURL = jQuery( event.currentTarget ).attr('data-redirectURL');
                    if (redirectURL) {
                        jQuery( event.currentTarget ).closest('a').attr('href', redirectURL);
                        event._custom_defaultPrevented = true;
                    }
                }
            });
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.UTILS.surfaceFavoritesControlsWithHandlers = function (content) {
            var favorites_controls_selector = '.recommendations_favorites_handle',
                omniTracking_supported,
                member_id;

            favorites_controls_selector = '.recommendations_favorites_handle';
            omniTracking_supported = Boolean(window.omniTracking && window.omniTracking.trackomni_favoriteshare);
            member_id = window.GetCookie ? window.GetCookie('MID') || '' : '';

            // check favorites
            if ( !jQuery(content).find(favorites_controls_selector).length ) {
                return;
            }

            var click_handler = function (event, queueId) {
                if (typeof window.ajaxQueue !== 'object' || !window.ajaxQueue instanceof Hash) {
                    window.ajaxQueue = $H();
                    window.ajaxCounter = 0;
                }
                if (!queueId) {
                    queueId = window.ajaxCounter++;
                    var func = click_handler.bind(this, event, queueId);
                    window.ajaxQueue.set(queueId, func);
                    if (window.ajaxQueue.size() > 1) {
                        return false;
                    }
                }

                var target_element,
                    type_id,
                    num_id,
                    item_id_parse,
                    eVar,
                    item_type;

                target_element = event.currentTarget;
                item_type = '';

                var item_id = jQuery(target_element).attr('data-id');
                var data_omniture_addFavorites = jQuery(target_element).attr('data-omniture-addFavorites');
                var data_omniture_removeFavorites = jQuery(target_element).attr('data-omniture-removeFavorites');
                var blocked = jQuery(target_element).attr('data-blocked');

                if (blocked) {
                    return false;
                }

                // parse item_id
                if ( item_id && /_/i.test(item_id) ) {
                    item_id_parse = item_id.split('_');
                    type_id = item_id_parse[0];
                    num_id = item_id_parse[1];
                }

                // set type of alert_preferences
                if (type_id == 'artist') {
                    item_type = 'performer';
                    eVar = 'eVar17';
                } else if (type_id == 'team') {
                    item_type = 'team';
                    eVar = 'eVar17';
                } else if (type_id == 'venue') {
                    item_type = 'venue';
                    eVar = 'eVar16';
                }

                if (!num_id || !type_id || !item_type || !member_id) {
                    alert( __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.AN_ERROR_OCCURRED_PLEASE_TRY_AGAIN_LATER );
                    return false;
                }

                jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').attr('data-blocked', 'blocked');

                var csrf_token = window.GetCookie ? window.GetCookie('csrf_token') || '' : '';

                jQuery.post('/json/alert_preferences', {
                    'id':           num_id,
                    'type':         item_type,
                    'delete':       1,
                    'page':         'recommendations',
                    'from_recs':    1,
                    'vtoken_mid':   member_id,
                    'csrf_token':   csrf_token
                }, function (result) {
                    if (result.type == 'alert_preference') {
                        if (result.alert_preference && result.alert_preference.id && result.alert_preference.id == num_id) {

                            if (result.alert_preference.removed) {
                                jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').removeClass('added');
                                jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').find('span').html( __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.ADD_THIS_TO_YOUR_FAVOURITES );

                                
                                

                                if (omniTracking_supported && eVar && data_omniture_removeFavorites) {
                                    omniTracking.trackomni_favoriteshare([eVar,'events'], [num_id,'event11'], data_omniture_removeFavorites);
                                }
                            } else {
                                jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').addClass('added');
                                jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').find('span').html( __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.REMOVE_THIS_FROM_YOUR_FAVORITES );

                                
                                

                                if (omniTracking_supported && eVar && data_omniture_addFavorites) {
                                    omniTracking.trackomni_favoriteshare([eVar,'events'], [num_id,'event10'], data_omniture_addFavorites);
                                }
                            }

                            if (type_id == 'artist' && result.alert_preference.type == 'team') {
                                jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').attr('data-id', 'team_' + num_id);
                                item_id = 'team_' + num_id;
                            }

                        } else {
                            alert( __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.AN_ERROR_OCCURRED_PLEASE_TRY_AGAIN_LATER );
                        }

                        jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').removeAttr('data-blocked');
                    } else {
                        alert( __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.AN_ERROR_OCCURRED_PLEASE_TRY_AGAIN_LATER );
                        jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').removeAttr('data-blocked');
                    }
                }, 'json').fail(function () {
                    alert( __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.AN_ERROR_OCCURRED_PLEASE_TRY_AGAIN_LATER );
                    jQuery(favorites_controls_selector + '[data-id=' + item_id + ']').removeAttr('data-blocked');
                }).always(function () {
                    window.ajaxQueue.unset(queueId);
                    if (window.ajaxQueue.size()) {
                        var func = window.ajaxQueue.get(window.ajaxQueue.keys().first());
                        func();
                    }
                });

                return false;
            };
            jQuery(content).delegate(favorites_controls_selector, 'click', click_handler);
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.UTILS.animateCarouselModule = function (container) {
            (function ($) {

                var $container = jQuery(container);
                var $scrollingList = $('.recs-scrolling .recs-list', $container),
                    $recItem = $('.rec-item', $container),
                    $paginationNav = $('.recommendations_nav_handle', $container),
                    $fader = $('.recs-fader', $container),
                    speed = __RECOMMENDATIONS.SETTINGS.CAROUSEL_SCROLL_SPEED;

                $scrollingList.each(function () {
                    var qty = $(this).find($recItem).length,
                        itemSize = $(this).find('.rec-item:nth-child(2)').outerWidth(true),
                        width = (qty * itemSize) * 2;
                    $(this).css('width',width);
                });

                var scrollSet = function (nav, set) {
                    if ( $(set).attr('data-scroll-blocked') ) return;

                    var visible = $(set).attr('data-items-visible'),
                        page = $(set).attr('data-page'),
                        itemSize = $(set).find('.rec-item:nth-child(2)').outerWidth(true),
                        offset = itemSize * visible,
                        paneLength = Math.ceil($('.rec-item',$(set)).length / visible),
                        margin = parseInt($(set).find($scrollingList).css('marginLeft')),
                        $itemsToMove,
                        infinite = null;

                    if (nav.attr('data-nav-action') === 'left') {
                        page--;
                        if (page == 0) {
                            $itemsToMove = $('.rec-item',$(set)).slice((-1)*visible);
                            $itemsToMove.clone().prependTo($(set).find($scrollingList));
                            margin = margin - offset;
                            $(set).find($scrollingList).css({marginLeft: margin});
                            page++;
                            infinite = 'left';
                        }
                        margin = margin + offset;
                    }
                    else if (nav.attr('data-nav-action') === 'right') {
                        page++;
                        if (page == paneLength) {
                            $itemsToMove = $('.rec-item',$(set)).slice(0,visible);
                            $itemsToMove.clone().appendTo($(set).find($scrollingList));
                            page--;
                            infinite = 'right';
                        }
                        margin = margin - offset;
                    }

                    $(set).attr('data-scroll-blocked', 'blocked');
                    $(set).find($scrollingList).animate({marginLeft: margin}, speed).promise().done(function () {
                        if (infinite == 'right') {
                            margin = margin + offset;
                            $(set).find($scrollingList).css({marginLeft: margin});
                            $itemsToMove.remove();
                        }
                        if (infinite == 'right' || infinite == 'left') $itemsToMove.remove();
                        $(set).removeAttr('data-scroll-blocked');
                    });
                    $(set).attr('data-page', page);
                };

                $paginationNav.click(function (event) {
                    var recSet = '#' + $(this).attr('data-carousel-id');
                    scrollSet($(this), recSet);
                });

            })(jQuery);
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.UTILS.surfaceCarouselNavArrowsWithOmnitureHandlers = function (content) {
            jQuery(content).delegate('.recommendations_nav_handle', 'click', function (event) {
                var omniture_value = jQuery(event.currentTarget).attr('data-omniture');
                if (window.omniTracking && window.omniTracking.module_link && omniture_value) {
                    window.omniTracking.module_link(omniture_value, false);
                }
            });
        };
    })();

    (function () {
        /**
        * Call once content added to page.
        */
        __RECOMMENDATIONS.API.surfaceCarouselModule = function (content) {
            __RECOMMENDATIONS.API.UTILS.surfaceRecommendationItemsWithHandlers(content);
            __RECOMMENDATIONS.API.UTILS.surfaceFavoritesControlsWithHandlers(content);
            __RECOMMENDATIONS.API.UTILS.surfaceCarouselNavArrowsWithOmnitureHandlers(content);
            __RECOMMENDATIONS.API.UTILS.animateCarouselModule(content);
        };
    })();

    (function () {
        /**
        * default private static params;
        * all possible params should be declared here.
        */
        var defaultParams = {
            container:                      undefined,
            itemBuilder:                    __RECOMMENDATIONS.API.buildRecommendationItem,
            items_visible:                  7,
            imageSize:                      '305x225',
            omniture_name:                  undefined,
            heading_maxLength:              undefined
        };
        var iterator = 1;
        __RECOMMENDATIONS.API.buildCarouselModule = function (data, params) {
            /* params validation */
            var validParams,
                property;

            validParams = {};
            for (property in defaultParams) {
                validParams[property] = params && (property in params) ? params[property] : defaultParams[property];
            }

            var module_container,
                heading_wrapper,
                heading,
                carousel_wrapper,
                scrolling_wrapper,
                fader,
                leftArrow,
                rightArrow,
                list_wrapper,
                list_element,
                item_element;

            var module_omniture_name = validParams.omniture_name;

            if (validParams.container) {
                module_container = validParams.container;
            } else {
                module_container = document.createElement('div');
                module_container.className = 'recs-module';
            }

            heading_wrapper = module_container.querySelector('.recommendations_heading_placeholder');
            if (!heading_wrapper) {
                heading_wrapper = document.createElement('div');
                module_container.appendChild(heading_wrapper);
            }
            heading = document.createElement('h2');
            heading.className = 'recs-header';
            heading.id = 'recommendations_module_header_' + iterator;

            /*** truncation and emphasizing ***/
            var tempString;
            tempString = typeof data.message === 'string' ? data.message : data.message[ __RECOMMENDATIONS.SETTINGS.CURRENT_LANGUAGE ];
            tempString = __RECOMMENDATIONS.API.UTILS.truncateAndEmphasize(tempString, validParams.heading_maxLength, true);
            heading.innerHTML = tempString;
            /**********************************/
            heading_wrapper.appendChild(heading);

            carousel_wrapper = module_container.querySelector('.recommendations_list_placeholder');
            if (!carousel_wrapper) {
                carousel_wrapper = document.createElement('div');
                module_container.appendChild(carousel_wrapper);
            }
            scrolling_wrapper = document.createElement('div');
            scrolling_wrapper.className = 'recs-container';
            scrolling_wrapper.id = 'recommendations_carousel_' + iterator;
            scrolling_wrapper.setAttribute('data-page', 1);
            scrolling_wrapper.setAttribute('data-items-visible', validParams.items_visible);

            if (data.items.length > validParams.items_visible) {
                fader = document.createElement('b');
                fader.className = 'recs-fader';
                scrolling_wrapper.appendChild(fader);

                leftArrow = document.createElement('button');
                leftArrow.className = 'recommendations_nav_handle recommendations-nav-left';
                leftArrow.setAttribute('aria-describedby', heading.id);
                leftArrow.setAttribute('data-nav-action', 'left');
                leftArrow.setAttribute('title', __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.PREVIOUS);

                if (module_omniture_name) {
                    if ( /home/gi.test(__RECOMMENDATIONS.SETTINGS.omniture_pagename) ) {
                        leftArrow.setAttribute('data-omniture', 'RR_Click_' + __RECOMMENDATIONS.SETTINGS.omniture_pagename + 'A_' + module_omniture_name + '_arrowleft');
                    } else {
                        leftArrow.setAttribute('data-omniture', 'RR_Click_' + __RECOMMENDATIONS.SETTINGS.omniture_pagename + '_' + module_omniture_name + '_arrowleft');
                    }
                }

                leftArrow.setAttribute('data-carousel-id', scrolling_wrapper.id);
                scrolling_wrapper.appendChild(leftArrow);
            }

            list_wrapper = document.createElement('div');
            list_wrapper.className = 'recs-scrolling';

            list_element = document.createElement('ul');
            list_element.className = 'recs-list inline_block no-bullet';

            var i;
            for (i = 0 ; i < data.items.length ; i++) {
                item_element = validParams.itemBuilder( data.items[i],
                    {
                        imageSize:      validParams.imageSize,
                        omniture_name:  module_omniture_name,
                        index:          (i + 1)
                    });
                list_element.appendChild(item_element);
            }
            list_wrapper.appendChild(list_element);
            scrolling_wrapper.appendChild(list_wrapper);

            if (data.items.length > validParams.items_visible) {
                rightArrow = document.createElement('button');
                rightArrow.className = 'recommendations_nav_handle recommendations-nav-right';
                rightArrow.setAttribute('aria-describedby', heading.id);
                rightArrow.setAttribute('data-nav-action', 'right');
                rightArrow.setAttribute('title', __RECOMMENDATIONS.SETTINGS.TEXT_UNITS.NEXT);

                if (module_omniture_name) {
                    if ( /home/gi.test(__RECOMMENDATIONS.SETTINGS.omniture_pagename) ) {
                        rightArrow.setAttribute('data-omniture', 'RR_Click_' + __RECOMMENDATIONS.SETTINGS.omniture_pagename + 'A_' + module_omniture_name + '_arrowright');
                    } else {
                        rightArrow.setAttribute('data-omniture', 'RR_Click_' + __RECOMMENDATIONS.SETTINGS.omniture_pagename + '_' + module_omniture_name + '_arrowright');
                    }
                }

                rightArrow.setAttribute('data-carousel-id', scrolling_wrapper.id);
                scrolling_wrapper.appendChild(rightArrow);
            }

            carousel_wrapper.appendChild(scrolling_wrapper);

            iterator ++;
            return module_container;
        };
    })();

    (function () {
        /**
        * default private static params;
        * all possible params should be declared here.
        */
        var defaultParams = {
            container:          undefined,
            itemBuilder:        __RECOMMENDATIONS.API.buildRecommendationItem,
            items_visible:      5,
            imageSize:          '205x115',
            omniture_name:      undefined,
            heading_maxLength:  undefined
        };
        __RECOMMENDATIONS.API.buildSideModule = function (data, params) {
            /* params validation */
            var validParams,
                property;

            validParams = {};
            for (property in defaultParams) {
                validParams[property] = params && (property in params) ? params[property] : defaultParams[property];
            }

            var module_container,
                heading_wrapper,
                heading,
                list_wrapper,
                list_element,
                item_element;

            var module_omniture_name = validParams.omniture_name;

            if (validParams.container) {
                module_container = validParams.container;
            } else {
                module_container = document.createElement('div');
                module_container.className = 'recs-module side';
            }

            heading_wrapper = module_container.querySelector('.recommendations_heading_placeholder');
            if (!heading_wrapper) {
                heading_wrapper = document.createElement('div');
                module_container.appendChild(heading_wrapper);
            }
            heading = document.createElement('h2');
            heading.className = 'recs-header';

            /*** truncation and emphasizing ***/
            var tempString;
            tempString = typeof data.message === 'string' ? data.message : data.message[ __RECOMMENDATIONS.SETTINGS.CURRENT_LANGUAGE ];
            tempString = __RECOMMENDATIONS.API.UTILS.truncateAndEmphasize(tempString, validParams.heading_maxLength, true);
            heading.innerHTML = tempString;
            /**********************************/
            heading_wrapper.appendChild(heading);

            list_wrapper = module_container.querySelector('.recommendations_list_placeholder');
            if (!list_wrapper) {
                list_wrapper = document.createElement('div');
                module_container.appendChild(list_wrapper);
            }

            list_element = document.createElement('ul');
            list_element.className = 'recs-list no-bullet clearfix';

            var i,
                limit;
            limit = validParams.items_visible || data.items.length;
            for (i = 0 ; i < limit && i < data.items.length ; i++) {
                item_element = validParams.itemBuilder( data.items[i],
                    {
                        omniture_name:  module_omniture_name,
                        index:          (i + 1),
                        imageSize:      validParams.imageSize
                    });
                list_element.appendChild(item_element);
            }

            list_wrapper.appendChild(list_element);

            __RECOMMENDATIONS.API.UTILS.surfaceRecommendationItemsWithHandlers(module_container);
            __RECOMMENDATIONS.API.UTILS.surfaceFavoritesControlsWithHandlers(module_container);

            return module_container;
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.createTopModule = function (data) {
            if (!data) {
                return;
            }
            if (__RECOMMENDATIONS.SETTINGS.modules.top.items_minLimit !== undefined && data.items.length < __RECOMMENDATIONS.SETTINGS.modules.top.items_minLimit) {
                return;
            }
            var containerElement,
                moduleElement_attempted,
                moduleElement_processed;
            containerElement = document.getElementById(__RECOMMENDATIONS.SETTINGS.modules.top.container_id);
            if (!containerElement) {
                return;
            }

            containerElement.style.display = '';
            moduleElement_attempted = containerElement.querySelector('.recs-module');
            moduleElement_processed = __RECOMMENDATIONS.API.buildCarouselModule( data,
                {
                    container:                      moduleElement_attempted,
                    items_visible:                  __RECOMMENDATIONS.SETTINGS.modules.top.items_visible,
                    imageSize:                      __RECOMMENDATIONS.SETTINGS.modules.top.imageSize,
                    omniture_name:                  __RECOMMENDATIONS.SETTINGS.modules.top.omniture_name,
                    heading_maxLength:              __RECOMMENDATIONS.SETTINGS.modules.top.heading_maxLength
                });
            if (!moduleElement_attempted) {
                containerElement.appendChild(moduleElement_processed);
            }

            if (data.items.length <= __RECOMMENDATIONS.SETTINGS.modules.top.items_visible) {
                moduleElement_processed.className += ' centered';
            }

            __RECOMMENDATIONS.API.surfaceCarouselModule(moduleElement_processed);
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.createBottomModule = function (data) {
            if (!data) {
                return;
            }
            if (__RECOMMENDATIONS.SETTINGS.modules.bottom.items_minLimit !== undefined && data.items.length < __RECOMMENDATIONS.SETTINGS.modules.bottom.items_minLimit) {
                return;
            }
            var containerElement,
                moduleElement_attempted,
                moduleElement_processed;
            containerElement = document.getElementById(__RECOMMENDATIONS.SETTINGS.modules.bottom.container_id);
            if (!containerElement) {
                return;
            }

            containerElement.style.display = '';
            moduleElement_attempted = containerElement.querySelector('.recs-module');
            moduleElement_processed = __RECOMMENDATIONS.API.buildCarouselModule( data,
                {
                    container:                      moduleElement_attempted,
                    items_visible:                  __RECOMMENDATIONS.SETTINGS.modules.bottom.items_visible,
                    imageSize:                      __RECOMMENDATIONS.SETTINGS.modules.bottom.imageSize,
                    omniture_name:                  __RECOMMENDATIONS.SETTINGS.modules.bottom.omniture_name,
                    heading_maxLength:              __RECOMMENDATIONS.SETTINGS.modules.bottom.heading_maxLength
                });
            if (!moduleElement_attempted) {
                containerElement.appendChild(moduleElement_processed);
            }

            __RECOMMENDATIONS.API.surfaceCarouselModule(moduleElement_processed);
        };
    })();

    (function () {
        __RECOMMENDATIONS.API.createRightModule = function (data) {
            if (!data) {
                return;
            }
            if (__RECOMMENDATIONS.SETTINGS.modules.right.items_minLimit !== undefined && data.items.length < __RECOMMENDATIONS.SETTINGS.modules.right.items_minLimit) {
                return;
            }
            var containerElement,
                moduleElement_attempted,
                moduleElement_processed;
            containerElement = document.getElementById(__RECOMMENDATIONS.SETTINGS.modules.right.container_id);
            if (!containerElement) {
                return;
            }

            containerElement.style.display = '';
            moduleElement_attempted = containerElement.querySelector('.recs-module');
            moduleElement_processed = __RECOMMENDATIONS.API.buildSideModule( data,
                {
                    container:                      moduleElement_attempted,
                    items_visible:                  __RECOMMENDATIONS.SETTINGS.modules.right.items_visible,
                    imageSize:                      __RECOMMENDATIONS.SETTINGS.modules.right.imageSize,
                    omniture_name:                  __RECOMMENDATIONS.SETTINGS.modules.right.omniture_name,
                    heading_maxLength:              __RECOMMENDATIONS.SETTINGS.modules.right.heading_maxLength
                });
            if (!moduleElement_attempted) {
                containerElement.appendChild(moduleElement_processed);
            }
        };
    })();

    __RECOMMENDATIONS.API.buildModules = function (data) {
        if (!data) {
            return;
        }
        if (__RECOMMENDATIONS.SETTINGS.modules.top.enabled) {
            __RECOMMENDATIONS.API.createTopModule(data.top);
        }
        if (__RECOMMENDATIONS.SETTINGS.modules.bottom.enabled) {
            __RECOMMENDATIONS.API.createBottomModule(data.bottom);
        }
        if (__RECOMMENDATIONS.SETTINGS.modules.right.enabled && !get_wallpaperAdvertisementSettled()) {
            __RECOMMENDATIONS.API.createRightModule(data.right);
        }
    };