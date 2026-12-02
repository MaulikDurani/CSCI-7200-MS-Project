var menu_data = $H();
var NavMenu = Class.create({
    initialize: function() {
        this.genres = {
            "10001" : {
                "root_name" : "All Music",
                "Alternative Rock" : "60",                    
                "Cabaret" : "764",                    
                "Classical" : "203",                    
                "Comedy" : "51",                    
                "Country and Folk" : "2",                    
                "Dance/Electronic" : "201",                    
                "Festivals" : "766",                    
                "Hard Rock/Metal" : "200",                    
                "Jazz and Blues" : "4",                    
                "Latin" : "40",                    
                "Miscellaneous" : "107",                    
                "New Age and Spiritual" : "50",                    
                "R&B/Urban Soul" : "202",                    
                "Rap and Hip-Hop" : "3",                    
                "Rock and Pop" : "1",                    
                "World Music" : "5",                    
                "More Concerts" : "52"                    
            },        
            "10004" : {
                "root_name" : "All Sports",
                "Baseball" : "10",                    
                "Basketball" : "7",                    
                "Boxing" : "33",                    
                "Bull Riding" : "61",                    
                "Competitions" : "206",                    
                "Curling" : "34",                    
                "Field Sports" : "205",                    
                "Football" : "8",                    
                "Golf" : "30",                    
                "Handball" : "765",                    
                "Hockey" : "9",                    
                "Lacrosse" : "35",                    
                "Mixed Martial Arts" : "830",                    
                "Motorsports" : "25",                    
                "Rodeo" : "28",                    
                "Skating" : "36",                    
                "Soccer" : "11",                    
                "Sports Packages" : "267",                    
                "Tennis" : "31",                    
                "Volleyball" : "204",                    
                "Wrestling" : "27",                    
                "More Sports" : "102"                    
            },        
            "10002" : {
                "root_name" : "All Arts & Theater",
                "Broadway" : "16",                    
                "Off-Broadway" : "17",                    
                "Ballet and Dance" : "12",                    
                "Classical" : "203",                    
                "Comedy" : "51",                    
                "Film Festivals" : "645",                    
                "Museums and Exhibits" : "14",                    
                "Musicals" : "207",                    
                "Opera" : "13",                    
                "Plays" : "32",                    
                "More Arts and Theater" : "53"                    
            },        
            "10003" : {
                "root_name" : "All Family",
                "Children&#39;s Music and Theater" : "23",                    
                "Circus" : "29",                    
                "Fairs and Festivals" : "54",                    
                "Family Attractions" : "19",                    
                "Ice Shows" : "22",                    
                "Magic Shows" : "209",                    
                "More Family" : "55"                    
            },        
            "10005" : {
                "root_name" : "All Miscellaneous",
                "Audio Tours" : "240",                    
                "Camping" : "211",                    
                "Casino" : "57",                    
                "Concession Vouchers" : "239",                    
                "Cruise and Sightseeing" : "106",                    
                "Dinner Package" : "238",                    
                "Donations" : "109",                    
                "Expo/Convention" : "105",                    
                "Gift Certificates" : "56",                    
                "Hotel Reservations" : "210",                    
                "Lecture/Seminar" : "104",                    
                "Merchandise" : "108",                    
                "Merchandise Vouchers" : "242",                    
                "Movies" : "59",                    
                "Parking" : "103",                    
                "Restaurants" : "58",                    
                "More Miscellaneous" : "0"                    
            }        
        };
        this.popular_events;
        this.popular_genres = {
            "10001" : {
                "popular" : {},
                "track" : "music",
                "section" : "concerts",
                "browse" : "music",
                "menu" : "music_menu",
                "textunit" : "Music"
            },
            "10002" : {
                "popular" : {},
                "track" : "arts",
                "section" : "arts-theater",
                "browse" : "arts",
                "menu" : "arts_menu",
                "textunit" : "Arts & Theater"
            },
            "10003" : {
                "popular" : {},
                "track" : "family",
                "section" : "family",
                "browse" : "family",
                "menu" : "family_menu",
                "textunit" : "Family"
            },
            "10004" : {
                "popular" : {},
                "track" : "sports",
                "section" : "sports",
                "browse" : "sports",
                "menu" : "sports_menu",
                "textunit" : "Sports"
            },
            "10005" : {
                "popular" : {},
                "track" : "specials",
                "section" : "miscellaneous",
                "browse" : "miscellaneous",
                "menu" : "especiales_menu",
                "textunit" : ""
            },
            "10012" : {
                "popular" : {},
                "track" : "specials",
                "section" : "toros",
                "browse" : "toros",
                "menu" : "toros_menu",
                "textunit" : "toros"
            }
        };
        this._get_data();
    },
    _get_data: function() {
        var dma_id;
            dma_id = 382;
        getMenu('/json/search/genremenu', menu_data, 'popular_genres', { dma_id : dma_id, lang: 'en-us' });
        getMenu('/json/menu', menu_data, 'popular_events', { domain_id: '1', brand: '' });
        new PeriodicalExecuter(
            function(pe) {
                if( menu_data.get('popular_genres') && menu_data.get('popular_events') ) {
                    pe.stop();
                    var genre_data = menu_data.get('popular_genres');
                    $H(this.popular_genres).values().each( function(g) {
                        var hist_list = g.browse.capitalize() + 'BrowseGenre';
                        if( genre_data[ hist_list ] ) {
                            g.popular = genre_data[ hist_list ].reject( function(n){ return Object.isNumber(n) });
                        }
                        else {
                            g.popular = null;
                        }
                    }.bind(this) );
                    this.popular_events = menu_data.get('popular_events');
                    this._build_menu();
                }
                else if( menu_data.get('popular_events') ) {
                    pe.stop();
                    this.popular_events = menu_data.get('popular_events');
                    this._build_menu();
                }
                else if( menu_data.get('popular_genres') ) {
                    pe.stop();
                    var genre_data = menu_data.get('popular_genres');
                    $H(this.popular_genres).values().each( function(g) {
                        var hist_list = g.browse.capitalize() + 'BrowseGenre';
                        if( genre_data[ hist_list ] ) {
                            g.popular = genre_data[ hist_list ].reject( function(n){ return Object.isNumber(n) });
                        }
                        else {
                            g.popular = null;
                        }
                    }.bind(this) );
                    this._build_menu();
                }
            }.bind(this), 1
        );
    },
     _build_menu: function () {
        $H(this.popular_genres).keys().each(
            function(cat) {
                var t_div, c_div, idRef = this.popular_genres[cat].track;
                if ( (this.popular_events && this.popular_events[cat] && Object.keys(this.popular_events[cat].links).length) || (this.popular_genres[cat].popular && this.popular_genres[cat].popular.length) ) {
                    var size = 0;
                    var add_class;
                    if( this.popular_events && this.popular_events[cat] && $H(this.popular_events[cat]).size() > 0 ) {
                        size += 1;
                    }
                    if( this.popular_genres[cat].popular && this.popular_genres[cat].popular.length ) {
                        size += 1;
                    }
                    var d_div = new Element('div', { 
                      'class': 'dd-list',
                      id: 'subNav_' + this.popular_genres[cat].menu                            ,'data-navmenu-parent': '1'                    });
                    if( this.popular_genres[cat].popular && this.popular_genres[cat].popular.length ) {
                        t_div = new Element('div' , { 'class': 'sub-col' } );
                        var cat_hdr_txt = 'Top Categories';
                        var cat_hdr = new Element('b', {'class':'heading'}).update( cat_hdr_txt );
                        t_div.appendChild( cat_hdr );
                        var g_ul = new Element('ul', {'role' : 'menu'});                        this.popular_genres[cat].popular.each(
                            function(d, idx) {
                                idx += 1;
                                var cat_view = Object.isUndefined(this.genres[cat][d]) ? cat : this.genres[cat][d];
                                var li = new Element('li', {'role' : 'presentation'});
                                
                                if (typeof browseLinks == 'undefined') {
                                    var link = new Element('a', {
                                      href:'http://www.ticketmaster.com/browse?category=' + cat_view + '&root=' + cat + '&rdc_select=n186&dma=382&type=selected&tm_link=tm_homeA_' + idRef + '_header_l' + idx,
                                      'role' : 'menuitem',
                                      'tabindex' : '-1'
                                      });
                                } else {
                                    var link = new Element('a', {href: 'http://www.ticketmaster.com' + browseLinks.composeUrl({
                                        categoryName: d,
                                        category: cat_view,
                                        root: cat,
                                        dma: "382",
                                        queryParams: {
                                            rdc_select: "n186",
                                            type: "selected",
                                            tm_link: "tm_homeA_" + idRef + "_header_l" + idx
                                        }
                                      })
                                    });
                                    jQuery(link).attr({
                                      'role' : 'menuitem',
                                      'tabindex' : '-1'
                                    });
                                }

                                li.update(link);
                                link.update( d );
                                g_ul.appendChild( li );
                            }.bind(this)
                        );
                        var li = new Element('li', {'role': 'presentation'});                            var see_more = new Element('a', {
                              href:'http://www.ticketmaster.com/section/' + this.popular_genres[cat].section + '?tm_link=tm_homeA_' + idRef + '_header_lmore', 'class': 'see_all', 'role' : 'menuitem', 'tabindex': '-1'}).update('All ' + this.popular_genres[cat].textunit + ' Tickets');                        li.appendChild( see_more );
                        g_ul.appendChild( li );
                        t_div.appendChild( g_ul );
                    }
                    if( this.popular_events && this.popular_events[cat] && Object.keys(this.popular_events[cat].links).length ) {
                        c_div = new Element('div' , { 'class': 'sub-col' } );
                        var show_hdr_txt = cat == '10004' ? "Popular Events" : "Popular Shows";
                        var show_hdr = new Element('b', {'role':'heading'}).update( show_hdr_txt );
                        c_div.appendChild( show_hdr );
                        var e_ul = new Element('ul', {'role' : 'menu'});                            if (Object.keys(this.popular_events[cat].links).length > 5) {
                                var e_ul2 = new Element('ul', {'role' : 'menu'});
                            }                        Object.keys(this.popular_events[cat].links).sort(_sortNumber).each(
                            function(d, idx) {
                                idx += 1;
                                var link_value = this.popular_events[cat].links[d].link;
                                if( !link_value.toString().startsWith('http') ) {
                                    link_value = 'http://www.ticketmaster.com' + link_value;
                                }
                                var tm_link_value = 'tm_homeA' + '_' + idRef + '_header_r' + idx;

                                if( link_value.include('?') ) {
                                    link_value += '&tm_link=' + tm_link_value;
                                }
                                else {
                                    link_value += '?tm_link=' + tm_link_value;
                                }
                                var li = new Element('li', {'role' : 'presentation'});
                                var link = new Element('a', {
                                  href: link_value,
                                  'role' : 'menuitem',
                                  'tabindex' : '-1'
                                });
                                link.update( this.popular_events[cat].links[d].link_text.toString().strip() );
                                li.update(link);                                    if (idx > 5) { e_ul2.appendChild( li ); }
                                    else { e_ul.appendChild( li ); }                            }.bind(this)
                        );
                        c_div.appendChild( e_ul );                            if(e_ul2){ c_div.appendChild( e_ul2 ); }                    }                        if (cat == '10001') { // music cat only
                            var promo = new Element('div', { 
                              'class': 'promo-col'
                            });
                           promo.update('<a href="http://lntv.com/?tm_link=tm_homeA_LN_Content_LNTV_home_topnav&mch_link=tm_homeA_LN_Content_LNTV_home_topnav&ref=tm" onclick="omniTracking.navigation_link(\'tm_homeA_LN_Content_LNTV_home_topnav\', false);" target="_blank"><img src="https://s1.ticketm.net/tm/en-us/img/sys/alpha/discovery/header/lntv-stamp-100x67.png" alt="Live Nation TV" /></a><b class="heading">Live Nation TV</b><p>Watch <a href="http://lntv.com/watch/?tm_link=tm_homeA_LN_Content_LNTV_videos_topnav&mch_link=tm_homeA_LN_Content_LNTV_videos_topnav&ref=tm" onclick="omniTracking.navigation_link(\'tm_homeA_LN_Content_LNTV_videos_topnav\', false)" target="_blank">videos</a>, get <a href="http://lntv.com/news/?tm_link=tm_homeA_LN_Content_LNTV_news_topnav&mch_link=tm_homeA_LN_Content_LNTV_news_topnav&ref=tm" onclick="omniTracking.navigation_link(\'tm_homeA_LN_Content_LNTV_news_topnav\', false)" target="_blank">news</a>, see <a href="http://lntv.com/photos/?tm_link=tm_homeA_LN_Content_LNTV_photos_topnav&mch_link=tm_homeA_LN_Content_LNTV_photos_topnav&ref=tm" onclick="omniTracking.navigation_link(\'tm_homeA_LN_Content_LNTV_photos_topnav\', false)" target="_blank">photos</a>.</p>');
                        }                    
                    if( size > 0 && $( idRef ) ) {
                        if(t_div){ d_div.appendChild( t_div ); }
                        if(c_div){ d_div.appendChild( c_div ); }                            if(promo){ d_div.appendChild( promo ); }                            var caret = new Element('div', { 
                              'class': 'top-caret'
                            });
                            d_div.appendChild( caret );                        $( idRef ).appendChild( d_div );
                        if(jQuery("#" + idRef).find("ul").length === 1){
                           jQuery("#" + idRef + " div:first" ).addClass('one-col');
                        };
                    }
                }
            }.bind(this)
        );
    }});
function makeNav() {
    new NavMenu();
}

function _sortNumber(a,b) {
     return a - b;
}

document.observe("dom:loaded",makeNav);