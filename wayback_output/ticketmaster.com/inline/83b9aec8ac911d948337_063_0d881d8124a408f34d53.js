if(!window.member_data) {
                   var member_data = new Hash();
                }
                var greet,bdy_txt;
                var callout = [];
                function initMyTMFav() {
                   mytmModule_generic_images = {
                      '10001':'TM_GenCatImgs_Music_BW.jpg',
                      '10002':'TM_GenCatImgs_ArtsTheatre_BW.jpg',
                      '10003':'TM_GenCatImgs_Family_BW.jpg',
                      '10004':'TM_GenCatImgs_Sports_BW.jpg',
                      '10005':'TM_GenCatImgs_Generic_BW.jpg',
                      '10012':'TM_GenCatImgs_Generic_BW.jpg'
                   }
                    var mid_val = GetCookie('MID');
                    if( !mid_val || mid_val.empty() ) {
                        $('loading_lb_mytm').hide();
                        $('greeting').innerHTML = 'Hello.';
                        $('mytm_body').innerHTML = 'Update your list of favorites and never miss an event!';
                        $('mytm_link').innerHTML = '<a href="https://www.ticketmaster.com/member/addfavs?tm_link=tm_homeA_mytm_signin">Sign In</a> or <a href="https://www.ticketmaster.com/member/?tm_link=tm_homeA_mytm_create&identity_login_do_signup=1">Create Account</a>';
                    }
                    else {
                        var dma_val = GetCookie('NDMA');
                        if( $('lcl_venue_callout') ) {
                            $('lcl_venue_callout').show();
                        }
                        if (!member_data.get('member')) {
                            getMember('/json/member', member_data, 'member');
                        }
                        new PeriodicalExecuter(
                            function(pe) {
                                if( member_data.get('member') ) {
                                    pe.stop();
                                    var mem_data = member_data.get('member');
                                    var mem_faves;
                                    var mem_fave_size;
                                    var not_natl_dma = true;
                                    if( dma_val && !dma_val.empty() && dma_val != '99999' && not_natl_dma ) {
                                        mem_faves = $H(mem_data.artists_with_events).findAll( function(t){ return t.value.dmas.include(dma_val) } );
                                    }
                                    else {
                                        mem_faves = $H(mem_data.artists_with_events);
                                    }
                                    var mem_fave_size = Object.isArray( mem_faves ) ? mem_faves.length : mem_faves.keys().length;
                                    var mem_artists = mem_data.artists.concat(mem_data.teams);
                                    greet = 'Hello ' + mem_data.first_name + '.';
                                    var total_html = new Array();
                                    if( mem_fave_size ) {
                                        callout.push('<a class="bld" href="https://www.ticketmaster.com/member/addfavs?tm_link=tm_homeA_mytm_favorites">Update your favorites  »</a>');
                                        if( mem_fave_size == 1 ) {
                                            bdy_txt = ' 1 of your favorites has local events.';
                                        }
                                        else {
                                            bdy_txt = ' ' + mem_fave_size  + ' of your favorites have local events.';
                                        }
                                        total_html.push('<ul class="fav-list">');
                                        var max_disp = false;
                                        var itemMax = 2;
                                        mem_faves.sortBy( function(s){ return s.value.earliest_event_date }).each( function(f,idx) {
                                            var name = mem_artists.find( function(e) {
                                                return e.id == f.key;
                                            });
                                            if( idx > itemMax && !max_disp ) {
                                                max_disp = true;
                                                if( max_disp ) {
                                                   callout.push('<a href="https://www.ticketmaster.com/member?tm_link=tm_homeA_mytm_favEvent_SeeMore" class="more lh18">See More »</a><br>');
                                                 }
                                                 total_html.push('</ul><ul class="favs" id="moreFavs" style="display: none;">');
                                            }
                                            var pic = "https://s1.ticketm.net/tm/en-us" + (name.image ? name.image : "/tmimages/" + mytmModule_generic_images[f.value.major_id]);
                                            total_html.push('<li><a href="' + f.value.link + '?tm_link=tm_homeA_mytm_image' + (idx + 1) + '"><img src="' + pic + '" alt="More info about ' + name.name + '" class="mytm_module_image" width="80" /></a>');
                                            total_html.push('<a href="' + f.value.link + '?tm_link=tm_homeA_artist' + (idx + 1) + '">' + name.name + '</a></li>');
                                        });
                                        total_html.push('</ul>');
                                    }
                                    else {
                                        bdy_txt = ' 0 of your favorites have local events.';                                            callout.push('<a class="more" href="https://www.ticketmaster.com/member/addfavs?tm_link=tm_homeA_mytm_favorites">Update your favorites</a> and never miss an event!');                                    }
                                    $('loading_lb_mytm').hide();
                                    $('greeting').innerHTML = greet;
                                    $('mytm_body').innerHTML = bdy_txt;                              
                                    (total_html.length > 0 ) ? $('mytm_link').insert({'before': total_html.join('')}): '';
                                    $('mytm_link').innerHTML = callout.reverse().join('');
                                }
                            }, 0.25
                        );
                    }
                }
                document.observe("dom:loaded",initMyTMFav);