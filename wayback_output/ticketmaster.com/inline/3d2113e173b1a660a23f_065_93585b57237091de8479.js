RSVPModule = Class.create({
    initialize: function( config ) {
        this.display_style = config['style'];
        this.backend = config['backend'];
        this.invite_only = config['invite_only'];
        this.to_get = {'val': config['subject']};
        this.page_type = config['page_type'];
        this.rsvps = {};
        this.temp = {};
        this.errors = {};
        this.rsvps['me'] = [];
        this.rsvps['friends'] = [];
        this.rsvps['everyone'] = [];
        this.my_friends = [];
        this._after_wall_list = [];
        this._before_wall_list = [];
        this._before_done = false;
        this._omn_done = false;
        this._perm_attempt = false;
        this.rsvp_status = 0;
        this.generic_images = {"10001":"TM_GenCatImgs_Music_BW.jpg","10003":"TM_GenCatImgs_Family_BW.jpg","10004":"TM_GenCatImgs_Sports_BW.jpg","10012":"TM_GenCatImgs_Generic_BW.jpg","10005":"TM_GenCatImgs_Generic_BW.jpg","10002":"TM_GenCatImgs_ArtsTheatre_BW.jpg"};
        this.ajax_defaults = {
            timeout: 10 * 1000
        };

        jQuery.ajaxSetup({
            url: this.backend,
            timeout: 10 * 1000
        });

        switch( this.display_style ) {
            case "artist":
                this.to_get['param'] = 'aid';
                this.omn_pre = 'Artist';
                this.omn_post = 'Artist';
                this.omn_module = 'ArtistPageModule';
                break;
            case "confirmation":
                this.to_get['param'] = 'eid';
                this.omn_pre = 'Purch';
                this.omn_post = 'Confirmation';
                this.omn_module = 'PurchasePageModule';
                break;
            case "event":
                this.to_get['param'] = 'eid';
                this.omn_pre = 'Event';
                this.omn_post = 'Event';
                this.omn_module = 'EventPageModule';
                break;
            case "section":
                this.to_get['param'] = 'cat';
                this.omn_pre = 'HomeSection';
                this.omn_post = 'Home';
                this.omn_module = 'HomePageModule';
                break;
        }

        if( config['fb_err'] ) {
            this.errors['facebook'] = true;
            this.show_fb_error();
        }

        if( !this.invite_only && !this.errors.facebook ) {
            if( tmfb.is_connected() ) {
                tmfb.start_get_friends( this.get_friends.bind(this) );
            }
            else {
                this.get_rsvps();
            }
        }

        this._omnitrack();
        this.start = new Date().getTime();
        this.first = true;
    },

    get_rsvps: function() {
        var to_get = {};
            to_get[this.to_get.param] = this.to_get.val;
            to_get['session'] = tmfb.session() ? tmfb.session() : 'null';
        tmfb.call_backend_with_retry({
            uri: this.backend,
            args: to_get,
            callback: jQuery.proxy( function (data, textStatus, jqXHR) {
                if ( data.error || textStatus !== "success" ) {
                    return;
                }
                this.errors.facebook = false;
                this.users = data.users;                
                this.total_rsvps = data.rsvp_total;
                if( data.friends ) {
                    var fb_uid = tmfb.uid();
                    data.rsvps = data.rsvps.reject( function(d){ return d.fb_uid == fb_uid } );
                    data.rsvps = data.rsvps.concat( data.friends );
                }
                this._partition_rsvps( data.rsvps );
            }, this),
            settings: jQuery.extend({ dataType:"json",error:this._handle_timeout.bind(this)}, this.ajax_defaults)
        });
    },

    get_friends: function( friends ) {
        this.errors.facebook = false;
        for( i = 0 ; i < friends.length ; i++ ) {
            this.my_friends.push( friends[i].facebook.id );
        }
        this.get_rsvps();
    },

    show_fb_error: function( all ) {
        jQuery('#attending-module').hide();
        jQuery('#no-rsvps').hide();
        jQuery('#no-friend-rsvps').hide();
        if( tmfb.uid() && !all ) {
            $('e_tab').removeClassName('selected');
            $('f_tab').addClassName('selected');
            jQuery('#no-friend-facebook').show();
            jQuery('#everyone_table').hide();
            jQuery('#everyone_content').hide();
            jQuery('#friends_content').show();
        }
        else {
            $('f_tab').removeClassName('selected');
            $('e_tab').addClassName('selected');
            jQuery('#no-facebook').show();
            jQuery('#everyone_table').show();
            jQuery('#everyone_content').show();
        }
        jQuery('#rsvp_module').show();
    },

    show_everyone: function() {
        $('f_tab').removeClassName('selected');
        $('e_tab').addClassName('selected');
        jQuery('#friends_content').hide();
        if( this.errors.facebook ) {
            if( this.rsvps.everyone.length < 1 ) {
                jQuery('#no-facebook').show();
            }
            jQuery('#everyone_table').show();
            jQuery('#everyone_content').show();
            tmfb.start_get_user( tmfb.uid(), function(user){
                if( user ) {
                    if( tmfb.is_connected() ) {
                        tmfb.start_get_friends( this.get_friends.bind(this) );
                    }
                    else {
                        this.get_rsvps();
                    }
                }
            }.bind(this));
        }
        else if( this.rsvps.everyone.length > 0 ) {        
            jQuery('#no-facebook').hide();
            jQuery('#no-rsvps').hide();
            jQuery('#no-facebook').hide();
            jQuery('#everyone_table').show();
            jQuery('#everyone_content').show();
        }
        else {
            jQuery('#no-facebook').hide();
            jQuery('#everyone_table').hide();
            jQuery('#everyone_content').show();
            jQuery('#no-facebook').hide();
            jQuery('#no-rsvps').show();
        }
        return false;
    },

    show_friends: function() {
        if( !tmfb.is_connected() ) {
            if( this.errors.facebook ) {
                this.show_fb_error();
            }
            var is_logged = tmfb.is_logged_in();
            tmfb.login(this._update_display_after_login.bind(this, is_logged),'user_likes,user_friends');
            if( typeof(event) !== 'undefined' && typeof( event.stopImmediatePropagation ) === 'function' ) {
                event.stopImmediatePropagation();
            }
        }
        else {
            $('e_tab').removeClassName('selected');
            $('f_tab').addClassName('selected');
            if( this.rsvps.friends.length > 0 ) {
                jQuery('#no-friend-facebook').hide();
                jQuery('#no-friend-rsvps').hide();
            }
            else {
                jQuery('#no-friend-facebook').hide();
                jQuery('#no-friend-rsvps').show();
            }
            jQuery('#everyone_content').hide();
            jQuery('#friends_content').show();
        }
    },

    add_rsvp: function( s, id ) {
        s = s || this.rsvp_status;
        id = id || this.rsvp_eid;
        if( (!tmfb.perms.rsvp_event || !tmfb.is_connected()) ) {
            if( this._perm_attempt ) {
                this._perm_attempt = false;
                return;
            }
            this.rsvp_status = s;
            this.rsvp_eid = id;
            var is_logged = tmfb.is_logged_in();
            tmfb.login(function(success) {
                if( success ) {
                    this._perm_attempt = true;
                    this._update_display_after_login(is_logged, success);
                    this.add_rsvp();
                }
            }.bind(this), 'rsvp_event,user_likes,user_friends');
            if( typeof(event) !== 'undefined' && typeof( event.stopImmediatePropagation ) === 'function' ) {
                event.stopImmediatePropagation();
            }
        }
        else if( s && rsvp_events.length > 1 && !id ) {
            this._build_rsvp_event_list();
            lbRSVP = new Popup( 'rsvp_event_select_lightbox', {
                lightbox: { opacity: 0.6 },
                close_id:  ['close_lightbox','close_lb_button'],
                zIndex: 1002
            });
            lbRSVP.show({
                anchor_id: document.body,
                popup_align: {
                  x: "center",
                  y: "center"
                }
            });
            jQuery('#rsvp_event_select').focus();
            this.rsvp_status = s;
        }
        else if( (s && id) || (s && !id && rsvp_events.length == 1) ) {
            this.rsvp_status = s;
            this.rsvp_eid = id || rsvp_events[0].id;
            var sess = tmfb.session() ? tmfb.session() : 'null';
            jQuery.post(
                this.backend + '/save',
                { eid : this.rsvp_eid, fb_uid : tmfb.uid(), rsvp_status : this.rsvp_status, page_type : this.page_type, session : sess },
                function( data, textStatus, jqXHR ) {
                    if( data.error && data.error.session ) {
                        this._handle_session_error( data.error.session );
                    }
                    if( data.saved ) {
                        this._set_rsvp( data.rsvp );
                    }
                    else {
                        this._no_save();
                    }
                }.bind(this),
                'json'
            );
        }
    },

    more_attending: function( friends ) {
        var to_pop = friends ? 'rsvp_more_attending_friends_lightbox' : 'rsvp_more_attending_people_lightbox';
        var to_close = friends ? ['close_lightbox_more_friends','close_lb_more_friends_button'] : ['close_lightbox_more_people','close_lb_more_people_button'];
        lbMore = new Popup( to_pop, {
            lightbox: { opacity: 0.6 },
            close_id:  to_close,
            zIndex: 1002
        });
        lbMore.show({
            anchor_id: document.body,
            popup_align: {
              x: "center",
              y: "center"
            }
        });
        jQuery('#friends_all_list').scrollTop(0);
        jQuery('#everyone_all_list').scrollTop(0);
    },

    invite: function( event_id, is_logged ) {
        if( !tmfb.is_connected() ) {
            var is_logged = tmfb.is_logged_in();
            tmfb.login(function(success) {
               if( success ){ 
                    this.invite( event_id, is_logged ); 
                    tmfb.start_get_friends( this.get_friends.bind(this) ); 
                    this.get_rsvps();
                }
            }.bind(this), 'user_likes,user_friends');
        }
        else {
            if( event_id ) {
                var event = jQuery.grep( rsvp_events, function(n){ return n.id == event_id; } )[0];                
                var omn_link = event.url.match(/\?/) ? '&' : '?' + 'SREF=' + calcCampaign({SREF:'FBKInvite' + this.omn_post}) + "_" + event_id;
                var event_url = event.url + omn_link;
                var event_name = "Are you going to see <EVENT> at <VENUE> on <REGIONAL_DATE>".replace('<EVENT>', event.name).replace('<VENUE>', event.venue.name);
                var date_disp;
                if( event.date ) {
                    date_disp = "<MONTH ABRV> <DATE>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day);
                } else {
                    date_disp = event.display_date;
                }
                event_name = event_name.replace('<REGIONAL_DATE>', date_disp);
                var return_url;
    
                if( this.display_style == 'confirmation' ) {
                    return_url = self.location.href;
                }
                if( this.display_style == 'artist' ) {
                    return_url = event.artist_url;
                }
    
                tmfb.send_invite_dialog({
                    msg_text: event_name,
                    msg_link: event_url,
                    return_url: return_url,
                    invite_type: "Event",
                    action_text: event.name,
                    picture:"https://s1.ticketm.net/tm/en-us"
                });
            }
            else {
                var data = rsvp_artist;
                var omn_link = data.artist_url.match(/\?/) ? '&' : '?' + 'SREF=' + calcCampaign({SREF:'FBKInvite' + this.omn_post});
                var artist_url = data.artist_url + omn_link;
                var artist_name = "Come check out <ARTIST> on Ticketmaster!".replace('<ARTIST>', data.artist_name);
                var return_url;
    
                if( this.display_style == 'confirmation' ) {
                    return_url = self.location.href;
                }
                if( this.display_style == 'artist' ) {
                    return_url = data.artist_url;
                }
    
                tmfb.send_invite_dialog({
                    msg_text: artist_name,
                    msg_link: artist_url,
                    return_url: return_url,
                    invite_type: "Ticketmaster",
                    action_text: "Ask your friends to connect to Ticketmaster",
                    picture:"https://s1.ticketm.net/tm/en-us"
                });
            }

            if( event_id ) {
                omniTracking.navigation_link( this.omn_pre + '_Click_fb_RSVP_invite', false );
            }
            this._omnitrack();
            if( is_logged && tmfb.is_connected() ) {
                this._connectrack();
            }
        }
    },

    has_rsvp: function() {
        if( this.rsvps.me.length > 0 ) {
            return true;
        }
        return false;
    },

    _set_rsvp: function( rsvp ) {
        if( typeof(lbRSVP) != 'undefined' ) {
            lbRSVP.hide();
        }
        var new_data = this.rsvps.everyone.concat( this.rsvps.friends, this.rsvps.me );
            new_data = new_data.reject( function(d){ return (d.event_id == rsvp.event_id && d.fb_uid == rsvp.fb_uid) } );
        if( rsvp.status_type_id != 3 ) {
            this.rsvp_eid = rsvp.event_id;
            if( rsvp.status_type_id == 1 ) {
                if( !this._omn_done ) {
                    omniTracking.navigation_link( this.omn_pre + '_Click_fb_RSVP_attend', false );
                }
                this._rsvp_wall_post( rsvp.event_id, 1 );
            }
            if(rsvp.status_type_id == 2 ) {
                if( !this._omn_done ) {
                    omniTracking.navigation_link( this.omn_pre + '_Click_fb_RSVP_maybe', false );
                }
                this._rsvp_wall_post( rsvp.event_id, 2 );
            }
            new_data.push( rsvp );
        }
        else {
            omniTracking.navigation_link( this.omn_pre + '_Click_fb_RSVP_cancel', false );
            this.omniture_rsvp();
            var div_id = rsvp.event_id + ':' + tmfb.uid();
            $(div_id).remove();
        }
        this._clear_rsvp_data();
        this._partition_rsvps( new_data );
    },

    _no_save: function() {
        if( typeof(lbRSVP) != 'undefined' ) {
            lbRSVP.hide();
        }
        this._clear_rsvp_data();
    },

    login_user: function() {
        tmfb.login(this._update_display_after_login.bind(this),'user_likes,user_friends');
    },

    _update_display_after_login: function( logged_in, success ) {
        if( !success || !tmfb.is_connected() ) return;
        if( success && logged_in && tmfb.is_connected() ) {
            this._connectrack();
        }
        this._omnitrack();
        tmfb.start_get_friends( this.get_friends.bind(this) );
    },

    _build_display: function() {
        if( this.display_style == 'artist' && !this.errors.facebook ) {
            if( rsvp_events.length > 0 ) {
                this._build_rsvp_event_list();
            }
            this._build_user_info();
            this._build_user();
            jQuery('#attending-module').show();
        }
        if( this.display_style == 'confirmation' && !this.errors.facebook ) {
            this._build_user_info();
            this._build_user();
            jQuery('#attending-module').show();
        }
        this._build_friends();
        this._build_everyone();
        this.end = new Date().getTime();
        if( ((this.end - this.start) / 1000 < 5) && this.first ) {
            this.first = false;
            jQuery('#rsvp_module').show();
            jQuery('#rsvp_module').trigger('rsvpmodule:loaded');
        }
    },

    _build_user_info: function() {
        var txt;
        if( tmfb.is_connected() ) {
            var user = tmfb.user().facebook;
            if( this.display_style == 'artist' ) {
                txt = this.rsvps.me.length > 0 ? "<USER>, are you going to see another  event?" : "<USER>, are you going to see ?";
            }
            if( this.display_style == 'confirmation' ) {
                var event = rsvp_events[0];
                txt = "<USER>, tell your friends you're going to <EVENT> on <REGIONAL_DATE>!";
                var date_disp;
                if( event.date ) {
                    date_disp = "<MONTH ABRV> <DATE>, <YEAR>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day).replace('<YEAR>',event.date.year);
                } else {
                    date_disp = event.display_date;
                }
                txt = txt.replace('<EVENT>', event.name).replace('<USER>', user.first_name).replace('<REGIONAL_DATE>', date_disp);
            }
            txt = txt.replace('<USER>', user.first_name);
            jQuery('#rsvp-fb-profile').empty().append('<a href="http://www.facebook.com/' + user.id + '" target="_new"><img src="' + user.picture.data.url + '" /></a>');
        }
        else {
            jQuery('#rsvp-fb-profile').empty().append('<a href="" onclick="RSVPModule.login_user(); return false;"><img src="https://s1.ticketm.net/tm/en-us/img/sys/facebook/generic_50x50.gif" alt="Anonymous" /></a>');
            if( this.display_style == 'artist' ) {
                txt = "Are you going to see ?";
            }
            if( this.display_style == 'confirmation' ) {
                var event = rsvp_events[0];
                var date_disp;
                txt = "Tell your friends you're going to see <EVENT> on <REGIONAL_DATE>!";
                if( event.date ) {
                    date_disp = '<MONTH ABRV> <DATE>, <YEAR>';
                    date_disp = date_disp.replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day).replace('<YEAR>',event.date.year);
                } else {
                    date_disp = event.display_date;
                }
                txt = txt.replace('<EVENT>', event.name).replace('<REGIONAL_DATE>', date_disp);
            }
        }
        jQuery('#user-all-events').remove();
        jQuery('#user-question-only-event').hide();
        jQuery('#user-question').show();
        jQuery('#rsvp-question-cont').show();
        jQuery('#rsvp-question').empty().append(txt);
    },

    _build_user: function() {
        if( rsvp_events.length < 1 ) {
            jQuery('#rsvp-question-cont').empty().append(" has no events scheduled.");
        }
        else {
            jQuery('#my_rsvps').empty();
            if( this.rsvps.me.length == 1 && rsvp_events.length == 1 ) {
                var d = this.rsvps.me[0];
                var status;
                if( d.status_type_id == 1 ) {
                    status = "You are attending <EVENT> on <REGIONAL_DATE>";
                }
                if( d.status_type_id == 2 ) {
                    status = "You may be attending <EVENT> on <REGIONAL_DATE>";
                }
                var event = jQuery.grep( rsvp_events, function(n){ return n.id == d.event_id; } )[0];
                if( typeof(event) === 'undefined' ) {
                    return;
                }

                var date_disp;
                if( event.date ) {
                    date_disp = "<MONTH ABRV> <DATE>, <YEAR>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day).replace('<YEAR>',event.date.year);
                } else {
                    date_disp = event.display_date;
                }
                             
                 var to_add = '<div class="rsvp-response" id="' + d.event_id + ':' + d.fb_uid + '">';
                    to_add += '<a href="" class="rsvp-cancel" onclick="RSVPModule.add_rsvp(3,\'' + d.event_id + '\');return false;">Cancel RSVP</a>';
                    to_add += status.replace('<EVENT>', event.name).replace('<REGIONAL_DATE>', date_disp);
                    to_add += '<ul class="option"><li><a href="" onclick="RSVPModule.invite(\'' + event.id + '\'); return false;" class="mail-icon"><b>Send Event Invitation</b></a></li></ul></div>';
                jQuery('#user-question').hide();
                jQuery('#user-question-only-event').empty().append(to_add).show();
            }
            var event_dd_size = jQuery('#rsvp_event_select').children().length;
            if( this.rsvps.me.length == ( rsvp_events.length < event_dd_size ? rsvp_events.length : event_dd_size ) && rsvp_events.length > 1 && this.rsvps.me.length > 1 ) {
                jQuery('#rsvp-question-cont').hide();
                jQuery('#user-question').append('<div class="rsvp-response" id="user-all-events">' + "You are going to all the  events!" + '</div>');
            }
            if( this.rsvps.me.length >= 1 && rsvp_events.length > 1 ) {
                jQuery('#my_rsvps').append('<div class="hrline"></div>');
                for( i = 0 ; i < this.rsvps.me.length ; i++ ) {
                    var d = this.rsvps.me[i];
                    var status;
                    if( d.status_type_id == 1 ) {
                        status = "You are attending <EVENT> on <REGIONAL_DATE>";
                    }
                    if( d.status_type_id == 2 ) {
                        status = "You may be attending <EVENT> on <REGIONAL_DATE>";
                    }
                    var event = jQuery.grep( rsvp_events, function(n){ return n.id == d.event_id; } )[0];
                    if( typeof(event) === 'undefined' ) {
                        continue;
                    }
                    var date_disp;
                    if( event.date ) {
                        date_disp = "<MONTH ABRV> <DATE>, <YEAR>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day).replace('<YEAR>',event.date.year);
                    } else {
                        date_disp = event.display_date;
                    }

                     var to_add = '<div class="rsvp-response" id="' + d.event_id + ':' + d.fb_uid + '">';
                        to_add += '<a href="" class="rsvp-cancel" onclick="RSVPModule.add_rsvp(3,\'' + d.event_id + '\');return false;">Cancel RSVP</a>';
                        to_add += status.replace('<EVENT>', event.name).replace('<REGIONAL_DATE>', date_disp) + '<br />';
                        to_add += '<a href="" onclick="RSVPModule.invite(\'' + event.id + '\'); return false;">Send Event Invitation</a></div>';
                    jQuery('#my_rsvps').append(to_add);
                }
            }
        }
    },

    _build_friends: function() {
        jQuery('#f_tbody').empty();
        jQuery('#rsvp_friends_list').empty();
        if( this.rsvps.friends.length > 0 ) {
            var friends_all_collection = '';
            var has_more = false;
            if( this.display_style == 'confirmation' && jQuery('#rsvp_friends_list').length < 1 ) {
                jQuery('#friends_content').append('<ul class="attend-list" id="rsvp_friends_list"></ul>');
            }
            if( this.display_style == 'confirmation' && this.rsvps.friends.length > 5 && jQuery('#rsvp_friends_all_list').length < 1 ) {
                this._build_confirm_all_event('#friends_all_event');
            }
            jQuery('#more_attending_friends_tbody').empty();
            for( i = 0 ; i < this.rsvps.friends.length ; i++ ) {
                var d = this.rsvps.friends[i];
                var status;
                if( d.status_type_id == 1 ) {
                    status = "is attending <EVENT> at <VENUE> on <REGIONAL_DATE>";
                }
                if( d.status_type_id == 2 ) {
                    status = "may be attending <EVENT> at <VENUE> on <REGIONAL_DATE>";
                }
                var user = tmfb.fobs[d.fb_uid].facebook;
                var user_link = 'http://www.facebook.com/' + user.id;
                var event = jQuery.grep( rsvp_events, function(n){ return n.id == d.event_id; } )[0];
                if( typeof(event) === 'undefined' ) {
                    continue;
                }
		var date_disp;
                if( event.date ) {
                    date_disp = "<MONTH ABRV> <DATE>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day);
                } else {
                    date_disp = event.display_date;
                }

                var det_new = event.redirect ? ' target="_new"' : '';
                var omn_delimiter = event.url.match(/\?/) ? '&' : '?';
                var event_link = '<a href="' + event.url + omn_delimiter + 'SREF=P_' + this.omn_module + '_main"' + det_new + '>' + event.name;
                if( this.display_style == 'artist' ) {
                    var to_add = '<tr><td class="fb-image-col"><a target="_new" href="' + user_link + '">';
                        to_add += '<img src="' + user.picture.data.url + '" alt="' + user.first_name + '" /></a></td>';
                        to_add += '<td class="fb-details-col"><a href="' + user_link + '" target="_new">' + user.first_name + '</a> ';
                        to_add += status.replace('<EVENT>', event_link).replace('<VENUE>', event.venue.name + '</a>').replace('<REGIONAL_DATE>', date_disp) + ' ';
                        to_add += '<div class="post-time">' + this._date_diff( d.rsvp_timestamp ) +  '</div></td></tr>';
                    if( i < 5 ) {
                        jQuery('#f_tbody').append(to_add);
                    }
                    if( this.rsvps.friends.length > 5 ) {
                        jQuery('#more_attending_friends_tbody').append(to_add);
                        has_more = true;
                    }
                }
                if( this.display_style == 'confirmation' ) {
                    var status;
                    if( d.status_type_id == 1 ) {
                        status = "Attending";
                    }
                    if( d.status_type_id == 2 ) {
                        status = "Maybe";
                    }
                    var user_name = d.fb_uid == tmfb.uid() ? 'You' : user.first_name;
                    var to_add_conf = '<li><a target="_new" href="' + user_link + '">';
                        to_add_conf += '<img src="' + user.picture.data.url + '" alt="' + user_name + '" /></a>';
                        to_add_conf += '<a href="' + user_link + '" target="_new" class="name">' + user_name + '</a> ';
                        to_add_conf += '<div class="status">' + status + '</div></li>';
                    if( i < 6 ) {
                        jQuery('#rsvp_friends_list').append(to_add_conf);
                    }
                    if( this.rsvps.friends.length > 6 ) {
                        if( i % 6 == 0 ) {
                            if( i > 0 ) {
                                friends_all_collection += '</ul>';
                            }
                            friends_all_collection += '<ul class="attend-list">';
                        }
                        friends_all_collection += to_add_conf;
                        if( i == this.rsvps.friends.length - 1 ) {
                            friends_all_collection += '</ul>';
                        }
                        has_more = true;
                    }
                }
            }
            if( this.display_style == 'confirmation' && friends_all_collection.length > 0 ) {
                jQuery('#friends_all_list').empty().append(friends_all_collection);
            }
            if( has_more && jQuery('#friends_content > .more').length < 1 ) {
                jQuery('#friends_content').append('<a href="" onclick="RSVPModule.more_attending(true); return false;" class="more">More Friends Attending &raquo;</a>');
            }
            if( !has_more && jQuery('#friends_content > .more').length > 0 ) {
                jQuery('#friends_content > .more').remove();
            }
            this.show_friends();
        }
        else {
            jQuery('#no-friend-facebook').hide();
            jQuery('#no-friend-rsvps').show();
        }
    },

    _build_everyone: function() {
        jQuery('#e_tbody').empty();
        jQuery('#rsvp_everyone_list').empty();
        if( this.rsvps.everyone.length > 0 ) {
            var everyone_all_collection = '';
            var has_more = false;
            if( this.display_style == 'confirmation' && jQuery('#rsvp_everyone_list').length < 1 ) {
                jQuery('#everyone_content').append('<ul class="attend-list" id="rsvp_everyone_list"></ul>');
            }
            if( this.display_style == 'confirmation' && ( this.rsvps.everyone.length > 6 || this.total_rsvps > 6 ) && jQuery('#rsvp_everyone_all_list').length < 1 ) {
                this._build_confirm_all_event('#everyone_all_event');
            }
            jQuery('#more_attending_people_tbody').empty();
            for( i = 0 ; i < this.rsvps.everyone.length ; i++ ) {
                var d = this.rsvps.everyone[i];
                var status;
                if( d.status_type_id == 1 ) {
                    status = "is attending <EVENT> at <VENUE> on <REGIONAL_DATE>";
                }
                if( d.status_type_id == 2 ) {
                    status = "may be attending <EVENT> at <VENUE> on <REGIONAL_DATE>";
                }
                var user;
                if( typeof(tmfb) != 'undefined' && tmfb.fobs[d.fb_uid] ) {
                    user = tmfb.fobs[d.fb_uid].facebook;
                }
                else if( this.users ) {
                    user = jQuery.grep( this.users, function(n){ return n.id == d.fb_uid; } )[0];
                }
                if( typeof(user) === 'undefined' || user.unknown ) {
                    if( this.display_style != 'confirmation' ) {
                        continue;
                    }
                    else {
                        user = {
                            "first_name" : "Jaspal",
                            "id" : 0,
                            "picture" : {
                                "data" : {
                                    "url" : "https://s1.ticketm.net/tm/en-us/img/sys/facebook/generic_50x50.gif"
                                }
                            }
                        };
                    }
                }
                var user_link = user.id == 0 ? 'javascript: void(0);' : 'http://www.facebook.com/' + user.id;
                var event = jQuery.grep( rsvp_events, function(n){ return n.id == d.event_id; } )[0];
                if( typeof(event) === 'undefined' ) {
                    continue;
                }
                var date_disp;
                if( event.date ) {
                    date_disp = "<MONTH ABRV> <DATE>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day);
                } else {
                    date_disp = event.display_date;
                }

                var det_new = event.redirect ? ' target="_new"' : '';
                var omn_delimiter = event.url.match(/\?/) ? '&' : '?';
                var event_link = '<a href="' + event.url + omn_delimiter + 'SREF=P_' + this.omn_module + '_main"' + det_new + '>' + event.name;
                if( this.display_style == 'artist' ) {
                    var to_add = '<tr><td class="fb-image-col"><a target="_new" href="' + user_link + '">';
                        to_add += '<img src="' + user.picture.data.url + '" alt="' + user.first_name + '" /></a></td>';
                        to_add += '<td class="fb-details-col"><a href="' + user_link + '" target="_new">' + user.first_name + '</a> ';
                        to_add += status.replace('<EVENT>', event_link).replace('<VENUE>', event.venue.name + '</a>').replace('<REGIONAL_DATE>', date_disp) + ' ';
                        to_add += '<div class="post-time">' + this._date_diff( d.rsvp_timestamp ) +  '</div></td></tr>';
                    if( i < 5 ) {
                        jQuery('#e_tbody').append(to_add);
                    }
                    if( this.rsvps.everyone.length > 5 || this.total_rsvps > 5 ) {
                        jQuery('#more_attending_people_tbody').append(to_add);
                        has_more = true;
                    }
                }
                if( this.display_style == 'confirmation' ) {
                    var status;
                    var p_target = user.id == 0 ? '' : ' target="_new"';
                    if( d.status_type_id == 1 ) {
                        status = "Attending";
                    }
                    if( d.status_type_id == 2 ) {
                        status = "Maybe";
                    }
                    var user_name = user.id == tmfb.uid() ? 'You' : user.first_name;
                    var to_add_conf = '<li><a' + p_target + ' href="' + user_link + '">';
                        to_add_conf += '<img src="' + user.picture.data.url + '" alt="' + user_name + '" /></a>';
                        to_add_conf += '<a' + p_target + ' href="' + user_link + '" class="name">' + user_name + '</a> ';
                        to_add_conf += '<div class="status">' + status + '</div></li>';
                    if( i < 6 ) {
                        jQuery('#rsvp_everyone_list').append(to_add_conf);
                    }
                    if( this.rsvps.everyone.length > 6 || this.total_rsvps > 6 ) {
                        if( i % 6 == 0 ) {
                            if( i > 0 ) {
                                everyone_all_collection += '</ul>';
                            }
                            everyone_all_collection += '<ul class="attend-list">';
                        }
                        everyone_all_collection += to_add_conf;
                        if( i == this.rsvps.everyone.length - 1 ) {
                            everyone_all_collection += '</ul>';
                        }
                        has_more = true;
                    }
                }
            }
            if( this.display_style == 'confirmation' && everyone_all_collection.length > 0 ) {
                jQuery('#everyone_all_list').empty().append(everyone_all_collection);
            }
            if( has_more && this.rsvps.everyone.length < this.total_rsvps ) {
                var fmt_total = this._format_thousands( this.total_rsvps );
                var txt = 'Displaying <DISPLAY_COUNT> out of <TOTAL_COUNT> total RSVPs'.replace('<TOTAL_COUNT>',fmt_total).replace('<DISPLAY_COUNT>',this.rsvps.everyone.length);
            	if( this.display_style == 'confirmation' ) {
	            	jQuery('#everyone_all_list').prepend('<div class="results-tally">' + txt + '</div>');
            	}
            	else {
            		jQuery('.results-tally').empty().append(txt);
            		jQuery('.results-tally').show();
            	}
            }
            if( has_more && jQuery('#everyone_content > .more').length < 1 ) {
                jQuery('#everyone_content').append('<a href="" onclick="RSVPModule.more_attending(); return false;" class="more">More People Attending<span class="hideContent">Opens Simulated Dialogue</span> &raquo;</a>');
            }
            if( !has_more && jQuery('#everyone_content > .more').length > 0 ) {
                jQuery('#everyone_content > .more').remove();
            }
            this.show_everyone();
        }
        else {
            jQuery('#no-facebook').hide();
            jQuery('#no-rsvps').show();
        }
    },

    _build_confirm_all_event: function( to_append ) {
        var event = rsvp_events[0];
        var event_url = event.url;
        var omn_delimiter = event_url.match(/\?/) ? '&' : '?';
            event_url += omn_delimiter + 'SREF=P_' + this.omn_module + '_main"';
        var event_add = '<div class="event-module"><div class="event-image"><a title="' + event.name + '" href="' + event_url + '" target="_new">';
            event_add += '<img alt="' + event.name + '" src="' + event.image + '" /></a></div>';
            event_add += '<div class="event-content"><a href="' + event_url + '" id="artist_link" class="event-name" target="_new">' + event.name + '</a><br />';
            event_add += '<a href="' + event.venue.url + '" id="artist_venue_name_link" class="venue-name-link" target="_new">' + event.venue.name + '</a><br />';
            event_add += event.venue.citystate + '<br />';
            event_add += event.display_date + '</div></div>';
            jQuery( to_append ).empty().append(event_add);
    },

    _build_rsvp_event_list: function() {
        if( tmfb.is_connected() ) {
            if( rsvp_events.length > 1 ) {
                jQuery('#rsvp_event_select').empty();
                var user = tmfb.user().facebook;
                var sort_list = rsvp_events.sortBy(function(s){return s.sort_date});
                for( i = 0 ; i < sort_list.length ; i++ ) {
                    var has_match = (i > 0 && sort_list[i].date_comp == sort_list[i-1].date_comp) || (i < sort_list.length-1 && sort_list[i].date_comp == sort_list[i+1].date_comp);
                    if( sort_list[i].date_end && has_match ) {
                        continue;
                    }
                    var opt_txt = [];
                    opt_txt.push( sort_list[i].date.month + ' ' + sort_list[i].date.day + ', ' + sort_list[i].date.year );
                    if( has_match ) {
                        opt_txt.push( sort_list[i].time );
                    }
                    opt_txt.push( sort_list[i].venue.name + ', ' + sort_list[i].venue.citystate );
                    jQuery('#rsvp_event_select').append('<option value="' + sort_list[i].id + '">' + opt_txt.join(' ') + '</option>');
                }
                jQuery('#select-profile-picture').empty().append('<a href="http://www.facebook.com/' + user.id + '" target="_new"><img src="' + user.picture.data.url + '" /></a>');
            }
        }
    },

    _rsvp_wall_post: function( event_id, status ) {
        var event;
        var my_status;
        if( !this._before_done && this._before_wall_list !== undefined && this._before_wall_list.length > 0 ) {
            this.temp.status = status;
            this.temp.event_id = event_id;
            this._apply_before_wall_dialog();
            return;
        }
        if( event_id && status ) {
            event = jQuery.grep( rsvp_events, function(n){ return n.id == event_id; } )[0];
            my_status = status;
        }
        else {
            var event_id = this.temp.event_id;
            event = jQuery.grep( rsvp_events, function(n){ return n.id ==  event_id; } )[0];
            my_status = this.temp.status;
            this.temp.status = 0;
            this.temp.event_id = '';
        }
        var e_date;
        if( event.date ) {
            e_date = event.date.day_name + ', ' +  event.date.month + ' ' + event.date.day;
        } else {
            e_date = event.display_date;
        }
        var omn_delimiter = event.url.match(/\?/) ? '&' : '?';
        
        if(  my_status == 2 ) {
            tmfb.publish_to_feed_dialog({name:event.name,link:event.url+omn_delimiter+'SREF=' + calcCampaign({SREF:'FBKShare' + this.omn_post}) + '_' + event_id,picture:event.image,actions:[{'name':'Buy Tickets','link':event.url + omn_delimiter + 'SREF=' + calcCampaign({SREF:'FBKShareBuy' + this.omn_post}) + '_' + event_id}]},{'Date':e_date,'Venue':event.venue.name,'Location':event.venue.citystate},this._post_rsvp_dialog_maybe.bind(this));
        }
        if(  my_status == 1 ) {
            tmfb.publish_to_feed_dialog({name:event.name,link:event.url+omn_delimiter+'SREF=' + calcCampaign({SREF:'FBKShare' + this.omn_post}) + '_' + event_id,picture:event.image,actions:[{'name':'Buy Tickets','link':event.url + omn_delimiter + 'SREF=' + calcCampaign({SREF:'FBKShareBuy' + this.omn_post}) + '_' + event_id}]},{'Date':e_date,'Venue':event.venue.name,'Location':event.venue.citystate},this._post_rsvp_dialog_attend.bind(this));
        }
    },

    omniture_rsvp: function( done ) {
        this._omn_done = done ? true : false;
    },

    before_wall_dialog: function ( callback ) {
        this._before_wall_list.push(callback);
    },

    _apply_before_wall_dialog: function () {
        for( var i = 0; i < this._before_wall_list.length; i++ ) {
            this._before_done = true;
            this._before_wall_list[i]( function(){ this._rsvp_wall_post() }.bind(this) );
        }
    },

    after_wall_dialog: function ( callback ) {
        this._after_wall_list.push(callback);
    },

    _apply_after_wall_dialog: function ( response ) {
        for( var i = 0; i < this._after_wall_list.length; i++ ) {
            (this._after_wall_list[i])( response );
        }
    },

    _post_rsvp_dialog_attend: function( response ) {
        if( response && response.post_id ) {
            var track_val = this.omn_pre + '_Click_fb_WallPost_attend';
            omniTracking.navigation_link( track_val, false );
        }
        this._apply_after_wall_dialog( response );
    },

    _post_rsvp_dialog_maybe: function( response ) {
        if( response && response.post_id ) {
            var track_val = this.omn_pre + '_Click_fb_WallPost_maybe';
            omniTracking.navigation_link( track_val, false );
        }
        this._apply_after_wall_dialog( response );
    },

    _omnitrack: function() {
        if( tmfb.is_logged_in() ) { 
            var tmp = tmfb.is_connected() ? 'Connected' : 'NotConnected';
            tmp += '_Identified';
        }
        else {
            var tmp = 'NotConnected_NotIdentified';
        }
        tm_omn.manageVars('clearVars');
        tm_omn.linkTrackVars = 'prop25,eVar43';
        tm_omn.prop25 = tmp;
        tm_omn.eVar43 = tmp;
        tm_omn.tl(true,'o','FB Log-in Status Check');
    },

    _connectrack: function() {
        tm_omn.linkTrackVars = 'events';
        tm_omn.linkTrackEvents = 'event47';
        tm_omn.events = 'event47';
        tm_omn.tl(true,'o','Facebook Connected');
    },

    _partition_rsvps: function( rsvps ) {
        this.rsvps['me'] = [];
        this.rsvps['friends'] = [];
        this.rsvps['everyone'] = [];
        if( typeof( rsvps ) != 'undefined' ) {
            var dupe_check = {};
            for( i = 0 ; i < rsvps.length ; i++ ) {
                if( rsvps[i].status_type_id == 3 ) {
                    continue;
                }
                var event = jQuery.grep( rsvp_events, function(n){ return n.id == rsvps[i].event_id; } )[0];
                if( typeof(event) === 'undefined' ) {
                    continue;
                }
                if( dupe_check[ rsvps[i].fb_uid + rsvps[i].event_id ] ) {
                    continue;
                }
                else {
                    dupe_check[ rsvps[i].fb_uid + rsvps[i].event_id ] = true;
                }
                if( rsvps[i].fb_uid === tmfb.uid() ) {
                    this.rsvps['me'].push(rsvps[i]);
                    this.rsvps['friends'].push(rsvps[i]);
                    this.rsvps['everyone'].push(rsvps[i]);
                }
                else if( jQuery.inArray(rsvps[i].fb_uid, this.my_friends) != -1 ) {
                    this.rsvps['friends'].push(rsvps[i]);
                    this.rsvps['everyone'].push(rsvps[i]);
                }
                else {
                    this.rsvps['everyone'].push(rsvps[i]);
                }
            }
        }
        this.rsvps.friends.sort( this._sort_time_desc );
        this.rsvps.everyone.sort( this._sort_time_desc );
        this.rsvps.me.sort( this._sort_time_desc );
        this._build_display();
    },

    _handle_session_error: function( error_data ) {
        if( typeof(lbRSVP) != 'undefined' ) {
            lbRSVP.hide();
        }
        this._clear_rsvp_data();
        this.get_rsvps();
        alert('FB User session is missing, not saving RSVP data');
    },

    _handle_timeout: function() {
        this.errors.facebook = true;
        this.show_fb_error();
    },

    _clear_rsvp_data: function() {
        this.rsvp_status = 0;
        this.rsvp_eid = '';
    },

    _format_thousands: function( num ) {
        num += '';
        var rgx = /(\d+)(\d{3})/;
        while( rgx.test(num) ) {
            num = num.replace(rgx, '$1' + ',' + '$2');
        }
        return num
    },

    _sort_time_desc: function( a, b ) {
        var a_time = a.rsvp_timestamp;
        var b_time = b.rsvp_timestamp;
        if( a_time < b_time) {return 1;}
        if( a_time > b_time) {return -1;}
        return 0;
    },

    _date_diff: function( time ) {
        var now = new Date();
        var time_int = parseInt(time);
        var y = now.diff( time_int, 'year' );
        var m = now.diff( time_int, 'month' );
        var w = now.diff( time_int, 'week' );
        var d = now.diff( time_int, 'day' );
        var h = now.diff( time_int, 'hour' );
        var min = now.diff( time_int, 'minute' );
        var s = now.diff( time_int, 'second' );

        if( d > 1 ) {
            if( d >= 60  ) {
                return '<NUMBER> months ago'.replace('<NUMBER>', m);
            }
            if( d >=30 && d < 60 ) {
                return '1 month ago';
            }
            if( d >= 14 && d < 30 ) {
                return '<NUMBER> weeks ago'.replace('<NUMBER>', w);
            }
            if( d >= 7 && d < 14 ) {
                return '1 week ago';
            }
            if( d >= 2 && d < 7 ) {
                return '<NUMBER> days ago'.replace('<NUMBER>', d);
            }
        }
        else if( h >= 1 ) {
            if( h >= 24 && h < 48 ) {
                return '1 day ago';
            }
            if( h >= 2 && h < 24 ) {
                return '<NUMBER> hours ago'.replace('<NUMBER>', h);
            }
            if( h >= 1 && h < 3 ) {
                return '1 hour ago';
            }
        }
        else {
            if( min >= 2 && min < 60 ) {
                return '<NUMBER> minutes ago'.replace('<NUMBER>', min);
            }
            if( min >= 1 && min < 3 ) {
                return '1 minute ago';
            }
            else {
                return 'a moment ago';
            }
        }
    }
});

SectionRSVPModule = Class.create( RSVPModule, {
    get_rsvps: function() {
        var to_get = {};
            to_get[this.to_get.param] = this.to_get.val;
            to_get['session'] = tmfb.session() ? tmfb.session() : 'null';
        jQuery.getJSON(
            this.backend,
            to_get,
            function( data, textStatus, jqXHR ) {
                this._partition_rsvps( data );
            }.bind(this)
        );
    },

    _build_display: function() {
        this._build_everyone();
        this._build_friends();
        jQuery('#rsvp_module').show();
        jQuery('#rsvp_module').trigger('rsvpmodule:loaded');
    },

    _build_everyone: function() {
        if( this.rsvps.everyone.length > 0 ) {
            jQuery('#e_tbody').empty();
            jQuery('#rsvp_everyone_list').empty();
            jQuery('#more_attending_people_tbody').empty();
            var more_link = this.rsvps.everyone[0].artist_id ? "More Popular Artists" : "More Popular Events";
            for( i = 0 ; i < this.rsvps.everyone.length ; i++ ) {
                var d = this.rsvps.everyone[i];
                var to_add;
                if( d.artist_id ) {
                    var a_img = d.artist_image ? d.artist_image : '/tmimages/' + this.generic_images[ d.artist_major ];
                    var omn_delimiter = d.artist_seo_url.match(/\?/) ? '&' : '?';
                    var artist_link = d.artist_seo_url + omn_delimiter + 'SREF=P_' + this.omn_module + '_main';
                    to_add = '<tr><td class="image-col"><a href="http://www.ticketmaster.com' + artist_link + '">';
                    to_add += '<img src="https://s1.ticketm.net/tm/en-us/' + a_img + '" alt="' + d.artist_name.replace(/"/g, '&quot;') + '" /></a></td>';
                    to_add += '<td class="details-col"><a href="http://www.ticketmaster.com' + artist_link + '">' + d.artist_name + '</a></td>';
                    to_add += '<td class="count-col"><div class="count">' + this._formatted_rsvp_total(d.rsvp_total) + '</div>RSVPs</td></tr>';
                }
                else {
		    var date_disp;
                    var event_time = this.rsvps.date[ d.event.artist_id + d.event.date_comp ] > 1 ? ' ' + d.event.date.time : '';
                    if( d.event.date ) {
                        date_disp = "<MONTH ABRV> <DATE>, <YEAR>".replace('<MONTH ABRV>',d.event.date.month).replace('<DATE>',d.event.date.day).replace('<YEAR>',d.event.date.year) + event_time;
                    } else {
                        date_disp = d.event.display_date;
		    }

                    var event_link = 'http://www.ticketmaster.com';
                    var event_image = d.event.image ? d.event.image : '/tmimages/' + this.generic_images[ d.event.major ];
                    var det_new = d.event.system_url ? ' target="_new"' : '';
                    if( d.event.system_url ) {
                        var pr_postpend = "&eventid=" + d.event.id + "&artistid=" + d.event.artist_id + "&artistname=" + (d.event.artist_name != d.event.name ? d.event.name : d.event.artist_name);
                            pr_postpend += "&crosssite=TM_US:" + d.event.artist_id + ":" + d.event.venue.id;
                        event_link += '/partner_redirect?v=' + encodeURIComponent( d.event.system_url ) + pr_postpend;
                    }
                    else {
                        event_link += '/event/' + d.event.id;
                    }
                    var omn_delimiter = event_link.match(/\?/) ? '&' : '?';
                    event_link += omn_delimiter + 'SREF=P_' + this.omn_module + '_main"';
                    to_add = '<tr><td class="image-col"><a href="' + event_link + '"' + det_new + '>';
                    to_add += '<img src="https://s1.ticketm.net/tm/en-us/' + event_image + '" alt="' + d.event.name.replace(/"/g, '&quot;') + '" /></a></td>';
                    to_add += '<td class="details-col"><a href="' + event_link + '"' + det_new + '>' + d.event.name + '</a><br />' + d.event.venue.name + '<br />';
                    to_add += date_disp + '</td>';
                    to_add += '<td class="count-col"><div class="count">' + this._formatted_rsvp_total(d.rsvp_total) + '</div>RSVPs</td></tr>';
                }
                if( i < 5 ) {
                    jQuery('#e_tbody').append(to_add);
                }
                if( this.rsvps.everyone.length > 5 ) {
                    jQuery('#more_attending_people_tbody').append(to_add);
                }
            }
            if( this.rsvps.everyone.length > 5 && jQuery('#everyone_content > .more').length < 1 ) {
                jQuery('#everyone_content').append('<a href="" onclick="SectionRSVPModule.more_attending(); return false;" class="more">' + more_link + '<span class="hideContent">Opens Simulated Dialogue</span>  &raquo;</a>');
            }
            jQuery('#no-facebook').hide();
            jQuery('#everyone_table').show();
        }
        else {
            jQuery('#no-facebook').hide();
            jQuery('#no-rsvps').show();
        }
        jQuery('#rsvp_module').show();
    },

    _build_friends: function() {
        if( this.rsvps.friends.length > 0 ) {
            jQuery('#f_tbody').empty();
            jQuery('#rsvp_friends_list').empty();
            jQuery('#more_attending_friends_tbody').empty();
            var more_link = "More Friends' Activity".replace("'", "\'");
            for( i = 0 ; i < this.rsvps.friends.length ; i++ ) {
                var d = this.rsvps.friends[i];
                var to_add;
                var status;
                if( d.status_type_id == 1 ) {
                    status = "is attending <EVENT> at <VENUE> on <REGIONAL_DATE>";
                }
                if( d.status_type_id == 2 ) {
                    status = "may be attending <EVENT> at <VENUE> on <REGIONAL_DATE>";
                }
                var event = d.event;
                var user = tmfb.fobs[d.fb_uid].facebook;
                var user_link = 'http://www.facebook.com/' + user.id;
                var event_url = 'http://www.ticketmaster.com';
                var date_disp;
                if( event.date ) {
                    date_disp = "<MONTH ABRV> <DATE>".replace('<MONTH ABRV>',event.date.month).replace('<DATE>',event.date.day);
                } else {
                    date_disp = event.display_date;
                }

                var det_new = event.system_url ? ' target="_new"' : '';
                if( event.system_url ) {
                    var artist_id = event.artist_url.split('/').last();
                    var pr_postpend = "&eventid=" + event.id + "&artistid=" + artist_id + "&artistname=" + event.artist_name;
                        pr_postpend += "&crosssite=TM_US:" + artist_id + ":" + event.venue.id;
                    event_url += '/partner_redirect?v=' + encodeURIComponent( event.system_url ) + pr_postpend;
                }
                else {
                    event_url += '/' + event.url;
                }
                var omn_delimiter = event_url.match(/\?/) ? '&' : '?';
                    event_url += omn_delimiter + 'SREF=P_' + this.omn_module + '_main"';
                var event_link = '<a href="' + event_url + det_new + '>' + event.name;
                var to_add = '<tr><td class="fb-image-col"><a target="_new" href="' + user_link + '">';
                    to_add += '<img src="' + user.picture.data.url + '" alt="' + user.first_name + '" /></a></td>';
                    to_add += '<td class="fb-details-col"><a href="' + user_link + '" target="_new">' + user.first_name + '</a> ';
                    to_add += status.replace('<EVENT>', event_link).replace('<VENUE>', event.venue.name + '</a>').replace('<REGIONAL_DATE>', date_disp) + ' ';
                    to_add += '<div class="post-time">' + this._date_diff( d.rsvp_timestamp ) +  '</div></td></tr>';
                if( i < 5 ) {
                    jQuery('#f_tbody').append(to_add);
                }
                if( this.rsvps.friends.length > 5 ) {
                    jQuery('#more_attending_friends_tbody').append(to_add);
                }
            }
            if( this.rsvps.friends.length > 5 && jQuery('#friends_content > .more').length < 1 ) {
                jQuery('#friends_content').append('<a href="" onclick="SectionRSVPModule.more_attending(true); return false;" class="more">' + more_link + ' &raquo;</a>');
            }
            this.show_friends();
        }
        else {
            jQuery('#no-friend-facebook').hide();
            jQuery('#no-friend-rsvps').show();
        }
    },

    invite: function( is_logged ) {
        if( !tmfb.is_connected() ) {
            var is_logged = tmfb.is_logged_in();
            tmfb.login(function(success) {
               if( success ) this.invite( is_logged );
            }.bind(this), 'user_likes,user_friends');
        }
        else {
            var domain_link = 'http://www.ticketmaster.com';
            var omn_link = domain_link.match(/\?/) ? '&' : '?' + 'SREF=' + calcCampaign({SREF:'FBKInvite' + this.omn_post});
                domain_link = domain_link + omn_link;
            var domain_name = "Come check out Ticketmaster!";
            var return_url = self.location.href;

            tmfb.send_invite_dialog({
                msg_text: domain_name,
                msg_link: domain_link,
                return_url: return_url,
                invite_type: "Ticketmaster",
                action_text: "Ask your friends to connect to Ticketmaster",
                picture:"https://s1.ticketm.net/tm/en-us"
            });
    
            omniTracking.navigation_link( this.omn_pre + '_Click_fb_RSVP_invite', false );
            this._omnitrack();
            if( is_logged && tmfb.is_connected() ) {
                this._connectrack();
            }
        }
    },

    _sort_rsvp_total: function( a,b ) {
        var a_total = parseInt(a.rsvp_total);
        var b_total = parseInt(b.rsvp_total);
        if( a_total < b_total) {return 1;}
        if( a_total > b_total) {return -1;}
        return 0;
    },

    _formatted_rsvp_total: function(n) {
        var facebook_rsvp_kformat_from=parseInt("10000");            
        if (isNaN(facebook_rsvp_kformat_from)){
            facebook_rsvp_kformat_from=0;
        }
        if (n >= facebook_rsvp_kformat_from && n >= 1000 ) {
            return Math.floor(n/1000) + 'K';
        }
        return n;
    },

    _partition_rsvps: function( section_data ) {
        this.rsvps['me'] = [];
        this.rsvps['friends'] = [];
        this.rsvps['everyone'] = [];
        this.rsvps['date'] = {};
        if( typeof( section_data.rsvps ) != 'undefined' ) {
            for( i = 0 ; i < section_data.rsvps.length ; i++ ) {
                this.rsvps['everyone'].push(section_data.rsvps[i]);
                if( section_data.rsvps[i].event ) {
                    var date_key = section_data.rsvps[i].event.artist_id + section_data.rsvps[i].event.date_comp;
                    this.rsvps['date'][ date_key ] = typeof(this.rsvps['date'][ date_key ]) === 'undefined' ? 1 : this.rsvps['date'][ date_key ]+1;
                }
            }
        }
        if( typeof( section_data.friends ) != 'undefined' ) {
            for( i = 0 ; i < section_data.friends.length ; i++ ) {
                if( section_data.friends[i].status_type_id == 3 ) {
                    continue;
                }
                if( jQuery.inArray(section_data.friends[i].fb_uid, this.my_friends) != -1 ) {
                    this.rsvps['friends'].push(section_data.friends[i]);
                }
                if( section_data.friends[i].fb_uid == tmfb.uid() ) {
                    this.rsvps['friends'].push(section_data.friends[i]);
                }
            }
        }
        this.rsvps.friends.sort( this._sort_time_desc );
        this.rsvps.everyone.sort( this._sort_rsvp_total );
        this._build_display();
    }
});