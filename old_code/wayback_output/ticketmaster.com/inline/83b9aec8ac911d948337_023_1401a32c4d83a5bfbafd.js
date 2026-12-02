//////////////////////////////////////////////////////////////////////////
// Search Suggest JS for Search Box
//////////////////////////////////////////////////////////////////////////
var global = new Hash();
var search_suggest = null;global.set('cancel_hide', 0);
global.set('opens_in_a_new_window', 'opens in a new window'); // for shoppinglist and all of the situation that need to use the string 'opens in a new window'.
var KEY = {
            UP: 38,
            DOWN: 40,
            ESC: 27,
            ENTER: 13
    };

Ajax.Request.prototype.abort = function() {
    this.transport.onreadystatechange = Prototype.emptyFunction;
    this.transport.abort();
    Ajax.activeRequestCount--;
};

String.prototype.decodeSuggestItem=function() {
    return this.replace(/\&amp\;/g, '\&').replace(/\&gt\;/g, '\>').replace(/\&lt\;/g, '\<').replace(/\&quot\;/g, '\'').replace(/\&\#39\;/g, '\'');
};

String.prototype.encodeSearchTerm=function(){
    return this.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\"/g,"&#34;").replace(/\'/g,"&#39;");
};

var SearchSuggest = Class.create({
    initialize: function(mode) {
        this.mode = mode !== undefined && mode === SearchSuggest.MODES.DIRECT ? SearchSuggest.MODES.DIRECT : SearchSuggest.MODES.STANDARD;
        this.index = 0;
        this.keyword = '';
        this.event = null;
        this.length = 0;
        this.elements = null;
        this.hitMesssage = false;
        this.matchCount = 0;
        this.shownHits = 0;
        this.history = false;
        this.newLocation="";
        this.reset();
        var categories = $$("#search-suggest-categories li");
        for( var i=0; i < categories.length; i++ ) {
            var li = categories[i];
            Event.observe(li, 'mouseover', function () {
                global.set('cancel_hide', 1);
            });
            Event.observe(li, 'mouseout', function(e) {
                global.set('cancel_hide', 0);
            });
        }
    },
    _getSuggestCmp: function () {
        return $("search-suggest") || $("searchSuggest");
    },
    reset: function () {
        this.index = -1;
        this.elements = null;
        this._getSuggestCmp().hide();

        $("searchSuggest-result").update('');            //removing bucket's titles and buckets
            jQuery('.search-suggestions-bucket').remove();
            jQuery('.search-suggestions-bucket-title').remove();        var search_id = $('search_id');
        search_id.name = "";
        search_id.value = "";
    },
    showHistory: function () {
        var suggest_header = $('suggest-header');
        suggest_header.innerHTML = "Recent Searches";
        suggest_header.show();
        this.history = true;

        this.hideHitMessage();
        this.showCategories();
        this._getSuggestCmp().show();
    },
    showCategories : function(){
        $('suggest-categories-header').show();
        $('search-suggest-categories').show();

        jQuery("#search-suggest-categories li").removeClass("selected");
        this.elements = jQuery(this.elements).add("#search-suggest-categories li");
        this.length = this.elements.length;
    },
    hideCategories : function(){
        this.history = false;
        $('suggest-categories-header').hide();
        $('search-suggest-categories').hide();
    },
    showEmptyHistory: function () {
        this.history = true;
        $('suggest-header').hide();
        this.reset();
        this.hideHitMessage();
        this.showCategories();
        this._getSuggestCmp().show();
    },
    showSuggestionsResults: function () {
        var suggest_header = $('suggest-header');            suggest_header.hide();        this.hideCategories();
        this.hideHitMessage();
        this._getSuggestCmp().show();
    },
    _suggestionEventText: function(upcomingEvents) {
        return upcomingEvents == 1 ?
            " event" :
            " events";
    },
    _buildCircleImage: function(src,circle) {
        var canvas = jQuery('<canvas/>');
        if(circle){
            canvas.addClass('circle');
        }
        canvas = canvas[0];
        canvas.height = 45;
        canvas.width = 45;

        var context = canvas.getContext('2d');
        var imageObj = new Image();
        imageObj.onload = function() {
            if(imageObj.width > canvas.width){
                var imgWidth = imageObj.width;
                var imgHeight = imageObj.height;
                var imgOffset = Math.abs(imgWidth - imgHeight)/2;
                if(imgWidth > imgHeight){
                    context.drawImage(imageObj, imgOffset, 0, imgWidth - imgOffset*2, imgHeight, 0, 0, canvas.width, canvas.height);
                }else{
                    context.drawImage(imageObj, 0, imgOffset, imgWidth, imgHeight - imgOffset*2, 0, 0, canvas.width, canvas.height);
                }
            }else{
                context.drawImage(imageObj, (canvas.width - imageObj.width)/2, (canvas.width - imageObj.width)/2,imageObj.width,imageObj.width);
            }
        };
        imageObj.src = src;
        return canvas;
    },
    buildSuggestionItem: function (params) {
        var item=(typeof params.item=="undefined"?"":params.item);
        var type=(typeof params.type=="undefined"?"":params.type);
        var from=(typeof params.from=="undefined"?"":params.from);
        var pos =(typeof params.pos=="undefined" ? 0:params.pos);
        var link_href, link_target;
        var _parent = this;
        var omnitrack="";

        var li = new Element('li', {
             "class": "bucket-item",
             "itemName": (type != "event_exact_match") ? item.name : item.eventName
        });

        Event.observe(li, 'mouseover', function () {
            global.set('cancel_hide', 1);
        });
        Event.observe(li, 'mouseout', function(e) {
            global.set('cancel_hide', 0);
        });

        var a = jQuery('<a/>');
        var itemWrapperDiv = jQuery('<div/>', {class: 'bucket-item-wrapper'});
        var itemImageDiv = jQuery('<div/>', {class: 'bucket-item-image'});
        var itemTextDiv = jQuery('<div/>', {class: 'bucket-item-text'});

        itemWrapperDiv.append(itemImageDiv,itemTextDiv);
        a.append(itemWrapperDiv);
        var txtReg=new RegExp($("org_input").value,"gi");

        if(typeof item.name !== "undefined"){
            var nameSpan = jQuery('<span/>',{ class: 'name', html: item.name.replace(txtReg, '<strong>$&</strong>')});
            itemTextDiv.append(nameSpan);
        }
        var span = jQuery('<span/>', { class: 'suggest-cat' });

        switch (type) {
            case "event_exact_match":
                omnitrack="SUGG_EDP";
                itemTextDiv.append(jQuery('<span/>', {
                   class:"bucket-item-highlighted",
                   text: (item.tba) ? "Date TBA" :
                         (item.mdt) ? "Multiple Dates and Times" :
                         item.date
                }));
                if(from=="venue"){
	               itemTextDiv.append(jQuery('<span/>', {html: item.eventName.replace(txtReg, '<strong>$&</strong>') , class: 'name-venue'}));
	               itemTextDiv.append(jQuery('<span/>', {
                        html:item.eventSource && item.eventSource == 'tmr' ? item.majorGenre : item.majorGenre+" - "+item.minorGenre,
                        class: 'suggest-cat'
                   }));
                }else{
	                itemTextDiv.append(jQuery('<span/>', {html: item.venueName.replace(txtReg, '<strong>$&</strong>'), class: 'name-venue'}));
	                itemTextDiv.append(jQuery('<span/>', {html: item.eventName.replace(txtReg, '<strong>$&</strong>'), class: 'suggest-cat'}));
	            }
                if( item.systemURL !== null){
                     itemTextDiv.append(jQuery('<span/>', {class: 'suggest-cat', html: _parent.getPartnerLocation(item)}));
                }
                var event_url_data = _parent.buildEventURL(item);
                link_href = event_url_data.href;
                link_target = event_url_data.target;
                break;
            case "event":
                omnitrack="SUGG_EDP";
                jQuery(li).addClass("bucket-item-event");

                span.append(jQuery('<span/>', {
                    class: 'bucket-item-highlighted',
                    html: (item.tba) ? "Date TBA" :
                          (item.mdt) ? "Multiple Dates and Times" :
                          item.date
                }));
                span.append(jQuery('<span/>', {html:item.venueName.replace(txtReg, '<strong>$&</strong>')}));
                if( item.systemURL !== null){
                     span.append(jQuery('<span/>', {class: 'suggest-cat', html: _parent.getPartnerLocation(item)}));
                }
                var event_url_data = _parent.buildEventURL(item);
                link_href = event_url_data.href;
                link_target = event_url_data.target;
                break;
            case "attraction":
                 omnitrack="SUGG_ADP";
                li.setAttribute('searchId',item.id);
                li.setAttribute('searchType',"aid");
                var srcImage;
                if (item.image == null) {
                    switch (item.majorGenreId[0]) {
                        case 10001 :
                            srcImage = 'https://s1.ticketm.net/tm/en-us/img/sys/search/music.png';
                            break;
                        case 10002:
                            srcImage = 'https://s1.ticketm.net/tm/en-us/img/sys/search/arts.png';
                            break;
                        case 10003:
                            srcImage = 'https://s1.ticketm.net/tm/en-us/img/sys/search/family.png';
                            break;
                        case 10004:
                            srcImage = 'https://s1.ticketm.net/tm/en-us/img/sys/search/sports.png';
                            break;
                    }
                }else{
                    srcImage = 'https://s1.ticketm.net/tm/en-us'+item.image;
                }
                itemImageDiv.append(_parent._buildCircleImage(srcImage,(item.image == null)?false:true));
                span.html(item.minorGenreName[0] + ' - ' + item.upcomingEvents + _parent._suggestionEventText(item.upcomingEvents));
                link_href = "http://www.ticketmaster.com" + '/artist/' + item.id;
                break;
            case "venue":
                 omnitrack="SUGG_VDP";
                li.setAttribute('searchId',item.id);
                li.setAttribute('searchType',"vid");
                var srcImage;
                if (item.image == null) {
                    srcImage = 'https://s1.ticketm.net/tm/en-us/img/sys/search/venue.png';
                } else {
                    srcImage = 'https://s1.ticketm.net/tm/en-us'+item.image;
                }
                itemImageDiv.append(_parent._buildCircleImage(srcImage,(item.image == null)?false:true));
                span.html (item.venueCityState + ' - ' + item.upcomingEvents + _parent._suggestionEventText(item.upcomingEvents));
                link_href = "http://www.ticketmaster.com" + '/venue/' + item.id;
                break;
        }

        if (link_href) {
            link_href = _parent.encodedURL(link_href);
            li.setAttribute('data-directURL', link_href);
            a.attr('href', link_href);
            if (link_target) a.attr('target', link_target);
            a.click(function () {
                if (a.attr('target')) a.attr('href', ga_decorate(a.attr('href')));
                omniTracking.navigation_link2(omnitrack, {
                    tracking_vars: {
                        eVar7: '' + jQuery('#search_input').val() + ' > ' + item.name + ' (' + omnitrack + ')'
                    }
                });                    var props = {
                        query: jQuery('#search_input').val(),
                        position: pos,
                        cDocId: link_href,
                        cDocTitle: (item.name) ? item.name : item.eventName,
                        pageNo: 1,
                        shownHits: _parent.shownHits,
                        totalHits: _parent.matchCount,
                        resultsSection: type
                    };
                     props = _parent.updateTrackEvent(props);
                    _msq.push(['trackClick', props]);            });
        }
        li.appendChild(a[0]);
        itemTextDiv.append(span);
        return li;
    },
    buildNewTable: function(data){
        this.reset();
        var suggestion = $("searchSuggest") || $("search-suggest") || $("search-suggest");

        var _parent = this;
        if(data.events.length > 0 && data.exactmatches == 0) {
            var event_title = new Element('div', {
                "class": "search-suggestions-bucket-title"
            });
            event_title.innerHTML = "Upcoming Events Near You";
            suggestion.appendChild(event_title);
            var events_bucket = new Element('ul', {
                "class":"absolute-no-bullet select-list-theme search-suggestions-bucket",
                "id":"events_bucket"
            });
            for( var i = 0; i < data.events.length; i++ ) {
                events_bucket.appendChild(_parent.buildSuggestionItem({"item":data.events[i],"type":"event","pos": i + 1}));
            }
             if(data.eventsFound && data.eventsFound >= data.events.length && data.events.length==3 ) {
                events_bucket.appendChild(_parent.getLiSeeMoreItemsFounds({'labelSeeMoreEvents':'See More Events', 'match':false, 'omnitrack':'event'}));
            }
            suggestion.appendChild(events_bucket);
        }
        if(data.attractions.length > 0) {
            var attraction_title = new Element('div', {
                "class": "search-suggestions-bucket-title bordered"
            });
            attraction_title.innerHTML = "Performers";
            suggestion.appendChild(attraction_title);
            var attractions_bucket = new Element('ul', {
                "class":"absolute-no-bullet select-list-theme search-suggestions-bucket",
                "id":"attractions_bucket"
            });

            for( var i = 0; i < data.attractions.length; i++ ) {
                var attraction = data.attractions[i];
                attractions_bucket.appendChild(_parent.buildSuggestionItem({"item":attraction,"type":"attraction","pos": i+ 1}));

                for(var j = 0; j < attraction.events.length; j ++){
                    attractions_bucket.appendChild(_parent.buildSuggestionItem({"item":attraction.events[j],"type":"event_exact_match","from":"attraction","pos": j + 1}));
                }

                if(attraction.upcomingEvents >= attraction.events.length && attraction.events.length == 3) {
                    attractions_bucket.appendChild(
                        _parent.getLiSeeMoreItemsFounds({'labelSeeMoreEvents':'See More Events', 'match':true, 'type':'attraction', 'item':attraction, 'omnitrack':'attraction'})
                    );
                }
            }
            if(data.attractionsFound && data.attractionsFound > data.attractions.length) {
                var li=_parent.getLiSeeMoreItemsFounds({'labelSeeMoreEvents':'See More Performers', 'match':false, 'omnitrack':'attraction'});
                attractions_bucket.appendChild(li);
            }
            suggestion.appendChild(attractions_bucket);
        }
        if(data.venues.length > 0) {
            var venues_title = new Element('div', {
                "class": "search-suggestions-bucket-title bordered"
            });
            venues_title.innerHTML = "Venues";
            suggestion.appendChild(venues_title);
            var venues_bucket = new Element('ul', {
                "class":"absolute-no-bullet select-list-theme search-suggestions-bucket",
                "id":"venues_bucket"
            });
            for( var i = 0; i < data.venues.length; i++ ) {
              var venue = data.venues[i];
              venues_bucket.appendChild(_parent.buildSuggestionItem({"item":venue,"type":"venue","pos":i+1}));

              for(var j = 0; j < venue.events.length; j ++){
                  venues_bucket.appendChild(_parent.buildSuggestionItem({"item":venue.events[j],"type":"event_exact_match","from":"venue","pos": j + 1}));
              }

              if(venue.upcomingEvents >= venue.events.length && venue.events.length == 3) {
                  venues_bucket.appendChild(
                      _parent.getLiSeeMoreItemsFounds( {'labelSeeMoreEvents':'See More Events', 'match':true, 'type':'venue', 'item':venue, 'omnitrack':'venue'} )
                  );
              }
            }
            if(data.venuesFound && data.venuesFound > data.venues.length) {
                venues_bucket.appendChild(_parent.getLiSeeMoreItemsFounds({'labelSeeMoreEvents':'See More Venues', 'match':false, 'omnitrack':'venue'}));
            }
            suggestion.appendChild(venues_bucket);
        }
        this.elements = jQuery('.bucket-item');
        this.length = this.elements.length;
        this.showSuggestionsResults();
    },

    buildEventURL: function(event){
        var event_url, target;

        if( event.PostProcessedData && event.PostProcessedData.system_url ) {
            var current_domain = 'us';
            var valid_partner = false;
            if (event.purchase_domain) {
                valid_partner = true;
            } else {
                var url = event.systemURL.toLowerCase();
                if (url) {
                    var queue;
                    if (current_domain == 'au') {
                        queue = ['ticketing.ticketmaster.com.au'];
                    } else if (current_domain == 'us' || current_domain == 'ca') {
                        queue = ['ticketweb'];
                    } else {
                        queue = tm_omni_temp.get(current_domain + '_h');
                    }
                    if (queue) {
                        for (i = 0 ; i < queue.length ; i++) {
                            if (url.indexOf(queue[i]) !== -1) {
                                valid_partner = true;
                                break;
                            }
                        }
                    }
                }
            }
            var pr_postpend = "&eventid=" + event.id + "&artistid=" + event.AttractionId.first();

            if (valid_partner) {
               pr_postpend += "&crosssite=TM_US:" + event.AttractionId.first() + ":" + event.venueId;
            }
            event_url = 'http://www.ticketmaster.com/partner_redirect?v=' + encodeURIComponent( event.PostProcessedData.system_url ) + pr_postpend;
            target = '_blank';

            if( event.eventSource && event.eventSource == 'tmr' ){
                target = '';
            }

        }
        else {
            event_url = 'http://www.ticketmaster.com/' + event.SEOName + '/event/' + event.id + '?artistid=' + event.AttractionId.first();
            target = '';
        }        if (event.id.indexOf('ticketweb-') !== -1) {
            var ccpEdpHost = 'www1.ticketmaster.com';
            var newUrl = ccpEdpHost + '/event/'+ event.id;
            //Use this element to parse the url and get the original protocol
            var parser = document.createElement('a');
            parser.href = event_url;
            event_url = parser.protocol + '//' + newUrl;
            target = '';
        }            if(event.eventSource && event.eventSource == 'tmr' && event.discoveryId){
                event_url =  'www1.ticketmaster.com/event/' + event.discoveryId + '?routing=y&tmrid=' + event.id
                var parser = document.createElement('a');
                parser.href = event_url;
                event_url = parser.protocol + '//' + event_url;
            }        return {href: event_url, target: target} ;
    },

    getPartnerLocation : function (event) {
        var disp_hop_text = '';
        var org_hash = {
            'other' : {
                 org_id : 14,
                hop_txt : 'on Partner Site'
            },12 : {
                 org_id : 11,
                hop_txt : 'on Live Nation'
            },1 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },2 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },3 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },4 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },5 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },6 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },7 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },8 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },9 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },10 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            },11 : {
                 org_id : 12,
                hop_txt : 'on Ticketmaster'
            }        };
        if (event.systemURL) {
            var is_resalePartner = check_resalePartnerURL( event.systemURL );
            if(event.PurchaseDomain){
                if (is_resalePartner) {
                    disp_hop_text = 'Resale Tickets on Partner Site';
                }else{
                    disp_hop_text = org_hash[ event.PurchaseDomain ].hop_txt;
                }
            }else {
                if (is_resalePartner) {
                    disp_hop_text = 'Resale Tickets on Partner Site';
                }else{
                    if (event.PostProcessedData.PollingLinkStatus == '1'){
                        disp_hop_text = event.PostProcessedData.PollingLinkText;
                    }else {
                        disp_hop_text = org_hash[ 'other' ].hop_txt;
                    }
                }
            }
        }
        if (event.PostProcessedData && event.PostProcessedData.PollingLinkStatus == '2'){
            disp_hop_text = "";
        }        if(event.eventSource && event.eventSource == 'tmr' && event.discoveryId) {
            disp_hop_text = "";
        }
        return disp_hop_text;
    },

    encodedURL: function(link_href){
        var parsed_uri,parsed_query;
        parsed_uri = __GLOBALS.util.parseURI(link_href);
        if (parsed_uri) {
            parsed_query = __GLOBALS.util.parseAndDecodeURIQuery(parsed_uri.query);
            if (!parsed_query) {
                parsed_query = {};
            }
            parsed_query.tm_link = "tm_homeA_header_search";
            parsed_uri.query = __GLOBALS.util.encodeAndBuildURIQuery(parsed_query);
            link_href = __GLOBALS.util.buildURI(parsed_uri);
        }
        return link_href;
    },
    /*
    * {labelSeeMoreEvents, match, type, item, omnitrack}
    */
    getLiSeeMoreItemsFounds: function (params) {

         var labelSeeMoreEvents=params.labelSeeMoreEvents;
         var match=params.match;
         var type=params.type;
         var item=params.item;
         var omnitrack=params.omnitrack;
         var _parent = this;
         var li = jQuery('<li/>', {class: "bucket-item", itemName: _parent.keyword});

         Event.observe(li[0], 'mouseover', function () {
             global.set('cancel_hide', 1);
         });
         Event.observe(li[0], 'mouseout', function (e) {
             global.set('cancel_hide', 0);
         });

         var a = jQuery('<a/>', { class: "bucket-item-highlighted"});
         var itemWrapperDiv = jQuery('<div/>', {class: 'bucket-item-wrapper'});
         var itemImageDiv = jQuery('<div/>', {class: 'bucket-item-image'});
         var itemTextDiv = jQuery('<div/>', {class: 'bucket-item-text'});
         itemWrapperDiv.append(itemImageDiv, itemTextDiv);
         a.append(itemWrapperDiv);

         var nameSpan = jQuery('<span/>', {html: labelSeeMoreEvents});
         var link_href;
         itemTextDiv.append(nameSpan);
         var omnitrackTag="";
          switch (omnitrack) {
              case "attraction" :
                  omnitrackTag = "SUGG_MORE_PERFORMERS";
                  break;
               case "event" :
                  omnitrackTag = "SUGG_MORE_EVENTS";
                  break;
              case "venue" :
                  omnitrackTag = "SUGG_MORE_VENUES";
                  break;
            }
          if(omnitrackTag!=""){
              a.click(function(){
                omniTracking.navigation_link2(omnitrackTag, {
                   tracking_vars: {
                      eVar7: ''+ jQuery('#search_input').val()+' ('+omnitrackTag+')'
                      }
                  });                      var props = {
                          query: jQuery('#search_input').val(),
                          cDocId: '_more',
                          cDocTitle: labelSeeMoreEvents,
                          pageNo: 1,
                          shownHits: _parent.shownHits,
                          totalHits: _parent.matchCount,
                          resultsSection : omnitrack
                      };
                     props = _parent.updateTrackEvent(props);
                      _msq.push(['trackClick', props]);              });
            }
         li.append(a);
         if (!match) {
            itemTextDiv.addClass('more-items');
            Event.observe(li[0], 'click', function (e) {
                _parent.updateHiddenId(this);
                e.stop();
                $('search_form').submit();
            });
         }else{
            switch (type) {
                case "attraction" :
                    link_href = "http://www.ticketmaster.com" + '/artist/' + item.id;
                    break;
                case "venue" :
                    link_href = "http://www.ticketmaster.com" + '/venue/' + item.id;
                    break;
            }
            link_href = _parent.encodedURL(link_href);
            li.attr('data-directURL', link_href);
            a.attr('href',link_href);
         }
         return li[0];
     },

    buildTable: function(data) {
        this.reset();
        var suggest_ul = $("searchSuggest-result");
        var _parent = this;
        var link_href;
        var parsed_uri,
            parsed_query;
        var dataItem;
        for( var i=0; i < 10 && i < data.length; i++ ) {
            dataItem = data[i];
            var search_type = dataItem.VenueId ? "vid" : "aid";
            var search_id = dataItem.AttractionId ? dataItem.AttractionId[0] : dataItem.VenueId;
            var item_name = dataItem.Autocomplete;
            var li = new Element('li', {
                "li_index": i,
                "searchType": search_type,
                "searchId": search_id,
                "itemName": item_name
            });
            Event.observe(li, 'mouseover', function () {
                global.set('cancel_hide', 1);
                _parent.updateTable(this);
            });
            Event.observe(li, 'mouseout', function(e) {
                global.set('cancel_hide', 0);
                this.className = "";
            });
            Event.observe(li, 'click', function(e) {
                var query = jQuery('#search_input').val();
                _parent.updateHiddenId(this);                    var props = {
                        query: query,
                        position: parseInt(jQuery(this).attr('li_index')) + 1,
                        cDocId: jQuery(this).attr('searchid'),
                        cDocTitle: jQuery(this).attr('itemname'),
                        pageNo: 1,
                        shownHits:  data.length,
                        totalHits:  _parent.matchCount,
                        resultsSection: "legacy"
                    };
                    props = _parent.updateTrackEvent(props);
                    _msq.push(['trackClick', props]);                if ( _parent.mode === SearchSuggest.MODES.STANDARD ) {
                  e.stop();
                  $('search_form').submit();
                }
            });

            var event_count = dataItem.UpcomingEvents + " events";
            var follow_span = new Element('span', {"class":"suggest-cat"});
            if ( dataItem.VenueId ) {
                var venue_follow_str = dataItem.CityState;
                    venue_follow_str = venue_follow_str + " - " + event_count;                follow_span.innerHTML = "(" + venue_follow_str + ")";
            }
            else if (dataItem.AttractionId){

                var major_cate = dataItem.MainMajorGenre;
                var minor_cate = dataItem.MainMinorGenre;
                var major_id = dataItem.MajorGenreId[0];
                var arr_str = new Array();
                var tmp_str;
                //control Search Suggest display by combination of Domian & Major Cat
                switch (major_id) {
                    //music
                    case 10001 :
                        arr_str.push(major_cate);
                        arr_str.push(minor_cate);
                        arr_str.push(event_count);                        break;
                    //art&theater
                    case 10002 :
                        arr_str.push(major_cate);
                        arr_str.push(minor_cate);
                        arr_str.push(event_count);                        break;
                    //family
                    case 10003 :
                        arr_str.push(major_cate);
                        arr_str.push(minor_cate);
                        arr_str.push(event_count);                        break;
                    //sports
                    case 10004 :
                        arr_str.push(major_cate);
                        arr_str.push(minor_cate);
                        arr_str.push(event_count);                        break;
                    default :
                        break;
                }

                if ( arr_str.length > 0) {
                    tmp_str = arr_str.join(" - ");
                    follow_span.innerHTML = "(" + tmp_str + ")";
                }
            }
            var a = new Element('a');
            a.innerHTML = dataItem.AutocompleteHighlight;
            if (this.mode === SearchSuggest.MODES.DIRECT) {
                link_href = undefined;
                if (dataItem.VenueId) {
                    link_href = "http://www.ticketmaster.com" + '/venue/' + dataItem.VenueId;
                } else if (dataItem.AttractionId && dataItem.AttractionId) {
                    link_href = "http://www.ticketmaster.com" + '/artist/' + dataItem.AttractionId;
                }
                if (link_href) {
                    link_href = _parent.encodedURL(link_href);
                    li.setAttribute('data-directURL', link_href);
                    a.href = link_href;
                }
            }
            a.appendChild(follow_span);
            li.appendChild(a);
            suggest_ul.insert(li);
        }
        var suggest = $("search-suggest") || $("searchSuggest");
        Event.observe(suggest, 'mouseout', function(e) {
            this.index = -1;
        });
        this.elements = $$("#searchSuggest-result li");
        this.length = this.elements.length;
        this.showSuggestionsResults();
    },
    getData: function() {
        var _parent = this;
        var time;
        var opt = {
            method: "get",
            onCreate : function(){
                time = new Date().getTime()
            },
            onSuccess: function(t) {
                var data;
                if(t.responseText)
                    data = t.responseText.evalJSON(true);
                _parent._getSuggestCmp().hide();                if (data.attractions && (data.attractions.length > 0  || data.events.length > 0  || data.venues.length > 0 )) {
                    _parent.matchCount = data.matchCount;
                    _parent.shownHits = data.attractions.length + data.events.length + data.venues.length;
                    _parent.buildNewTable(data);
                }                var props = {
                    query: _parent.keyword,
                    shownHits: _parent.shownHits,
                    totalHits: _parent.matchCount,
                    latency: new Date().getTime() - time,
                    pageNo: 1
                };
                props = _parent.updateTrackEvent(props);
                _msq.push(['track', props]);            },
            onFailure: function() {
                alert("An error occurred, please try again later.");
            }
        };
        var prev_ajax = global.get('myajax');
        if ( prev_ajax ) {
            prev_ajax.abort();
        }
        var requestURL = 'https://www.ticketmaster.com/json/search/suggest?q=' + encodeURIComponent(this.keyword) ;

        if( typeof search_suggest_a_b !== "undefined" ){
            requestURL += '&nsse=' + search_suggest_a_b;
        }

        if (typeof search_suggest_by_market_a_b !== "undefined") {
            requestURL += '&nssmid=' + search_suggest_by_market_a_b;
        }

        if(_parent.useDisco() || (typeof force_use_disco !== "undefined" && force_use_disco)){
            requestURL += '&ud=y';
        }

        var market_id = GetCookie("MARKET_ID");
        if( market_id ) {
            requestURL += '&market_id=' + market_id;
        }

        var curr_ajax = new Ajax.Request(requestURL, opt);
        global.set('myajax', curr_ajax);
    },
    updateTable: function(li) {
        if ( this.index >= 0 ) {
            this.elements[this.index].className = "";
        }
        li.className = "selected";
        this.index = li.getAttribute('li_index');
    },
    updateHiddenId: function(li) {
        var search_type = li.getAttribute('searchType');
        var search_id = li.getAttribute('searchId');
        var item_name = li.getAttribute('itemName');
        $("search_input").value = item_name.decodeSuggestItem();
        if(search_id) {
            var search_id_element = $('search_id');
            search_id_element.name = search_type;
            search_id_element.value = search_id;
        }
    },
    autoComplete: function (keyword) {
        this.keyword = keyword;
        this.getData();
    },
    showSearchHistory: function(){
        var _parent = this;
        var searches;
        try{
            searches = JSON.parse(decodeURIComponent(TMCookie.get('TM_SEARCH_HISTORY')));
        }catch(e){
            searches = [];
        }
        var link_href;
        var parsed_uri,parsed_query;
        if (searches && searches.constructor === Array && searches.length > 0) {
            this.reset();
            var suggest_ul = $("searchSuggest-result");
            var dataItem;
            for (var i = 0; i < searches.length; i++) {
                dataItem = searches[i];
                var item_name = dataItem.search.replace(/\+/g," ");
                var li = new Element('li', {
                    "li_index": i,
                    "itemName": item_name,
                    "class": "recent"
                });
                var a = new Element('a');
                a.innerHTML = item_name;

                Event.observe(li, 'mouseover', function () {
                    global.set('cancel_hide', 1);
                });
                Event.observe(li, 'mouseout', function(e) {
                    global.set('cancel_hide', 0);
                });

                Event.observe(li, 'click', function (e) {
                     omniTracking.navigation_link2('SUGG_HIST',{
                      tracking_vars: {
                         eVar7:  item_name + ' (SUGG_HIST)'
                      }
                    });
                    _parent.updateHiddenId(this);
                    if (_parent.mode === SearchSuggest.MODES.STANDARD) {
                        e.stop();
                        $("org_input").value = item_name;
                        $('search_form').submit();
                    }
                });

                if (this.mode === SearchSuggest.MODES.DIRECT) {

                    link_href = "http://www.ticketmaster.com" + '/search?q='+dataItem.search;
                    parsed_uri = __GLOBALS.util.parseURI(link_href);
                    if (parsed_uri) {
                        parsed_query = __GLOBALS.util.parseAndDecodeURIQuery(parsed_uri.query);
                        if (!parsed_query) {
                            parsed_query = {};
                        }
                        parsed_query.tm_link = "tm_homeA_header_search";
                        parsed_uri.query = __GLOBALS.util.encodeAndBuildURIQuery(parsed_query);
                        link_href = __GLOBALS.util.buildURI(parsed_uri);
                    }
                    li.setAttribute('data-directURL', link_href);
                    a.href = link_href;
                }
                li.appendChild(a);
                suggest_ul.insert(li);
            }
            this.elements = $$("#searchSuggest-result li");
            this.length = this.elements.length;
            this.showHistory();
        } else {
            this.showEmptyHistory();
        }
    },
    prev: function() {
        if ( this.elements ) {
            if ( this.index > 0 ) {
                this.elements[this.index].className = "";
                this.index--;
                this.elements[this.index].className = "selected";
                this.updateHiddenId(this.elements[this.index]);
            }
            else {
                this.index = -1;
                initHiddenParam();
                this.elements[0].className = "";
                $("search_input").value = $("org_input").value;
            }
        }
    },
    next: function() {
        if ( this.elements ) {
            if ( this.index >= 0 ) {
                this.elements[this.index].className = "";
            }
            this.index = (++this.index) % this.length;
            this.elements[this.index].className = "selected";
            this.updateHiddenId(this.elements[this.index]);
        }
    },
    currentElement: function () {
        return this.elements && this.elements[this.index] ? this.elements[this.index] : null;
    },

    /*new search suggestions functions*/
    pressEnter: function(event) {
        if(this.elements != null && ((jQuery(this.elements[this.index]).attr('data-directURL') != ""
                && typeof jQuery(this.elements[this.index]).attr('data-directURL') != "undefined")
                ||
            jQuery(this.elements[this.index]).is("#search-suggest-categories li"))
        ){
			jQuery("a", this.elements[this.index]).get(0).click();
        }else{
			jQuery("#search_form").submit();
		}
    },
    prev_new: function() {
        if (this.elements) {
            if (this.index > 0) {
                jQuery(this.elements[this.index]).removeClass("selected");
                this.index--;
                jQuery(this.elements[this.index]).addClass("selected");
                if (jQuery(this.elements[this.index]).is("#search-suggest-categories li")) {
                    $("search_input").value = "";
                }
                else {
                    this.updateHiddenId(this.elements[this.index]);
                }
            }
            else {
                this.index = -1;
                initHiddenParam();
                jQuery(this.elements[0]).removeClass("selected");
                $("search_input").value = $("org_input").value;
            }
        }
    },
    next_new: function() {
        if (this.elements) {
            if (this.index >= 0) {
                jQuery(this.elements[this.index]).removeClass("selected");
            }
            this.index = (++this.index) % this.length;
            jQuery(this.elements[this.index]).addClass("selected");
            if (jQuery(this.elements[this.index]).is("#search-suggest-categories li")) {
                $("search_input").value = "";
            }
            else {
                this.updateHiddenId(this.elements[this.index]);
            }
        }
    },
    showHitMessage: function () {
        this.hitMesssage = true;
        $('suggest-tip-message').show();
        $('suggest-header').hide();
        this.hideCategories();
        this.reset();
        this._getSuggestCmp().show();
    },
    hideHitMessage : function () {
        this.hitMesssage = false;
        $('suggest-tip-message').hide();
    },    updateTrackEvent: function(props){
        props.key = ( this.useDisco() || (typeof force_use_disco !== "undefined" && force_use_disco) ) ? 'qXIfZZWHhBXaxIgohhdhTebmWIWzK9XOtBa1NuUW8n8':'XxLtgzBYnzOar7nCSC55egQJdFJkBoa05YvU0uFZP24';
        props.session =  GetCookie("SID");
        props.c_marketId =  GetCookie("MARKET_ID");
        var MID = GetCookie("MID");
        if (MID) {props.user = MID;}
        if (measuresearch_debug) {console.log(props);}
        return props;
    },    useDisco : function(){
        try {
            var query_params = $H(window.location.search.toQueryParams());
            if( query_params.get('ud') === 'y'){
                return true;
            }
        }
        catch (e) {}
        return false;
    }
});

SearchSuggest.MODES = {
    STANDARD: "standardMode",
    DIRECT: "directMode"
};

SearchSuggest.DISPLAY = {
    NONE: 0,
    LEGACY: 1,
    NEW: 2
};

function showSearchHistory(event) {
    var keyword = $("search_input").value;
    if(keyword.length == 0){              searchHistory.delay("0.1");    }
}
function showNewSuggestions() {
    var event = arguments[0] || event;
    var search_input = $("search_input");
    var keyword = search_input.value;
    var suggestion = $("searchSuggest") || $("search-suggest") || $("search-suggest");

    if (keyword.length == 0 && ( search_suggest.hitMesssage || suggestion.style.display === 'none')) {
        $("org_input").value = keyword;
        searchHistory.delay("0.1");
    }
    else if(keyword.length > 0 && keyword.length < 3) {
        $("org_input").value = keyword;

        if (!processKey(event) && !search_suggest.hitMesssage) {
            suggestion.hide();
            searchHitMessage.delay("0.1")
        }
        var exist_ajax = global.get('myajax');
        if (exist_ajax) {
            exist_ajax.abort();
        }

    } else {
        if (!processKey(event)) {
            $("org_input").value = keyword;
            sendRequest.delay("0.1", keyword);
        }
    }
}

function processKey(event) {
    switch (event.keyCode) {
        case KEY.UP:
            search_suggest.prev_new();
            return true;
        case KEY.DOWN:
            search_suggest.next_new();
            return true;
        case KEY.ESC:
            search_suggest.reset();
            search_input.value = $("org_input").value;
            return true;
        case KEY.ENTER:
            search_suggest.pressEnter(event);
            return true;
    }

    return false;
}

function showSuggestions() {
    var event = arguments[0] || event;
    var keyword = $("search_input").value;
    var suggestion = $("searchSuggest") || $("search-suggest") || $("search-suggest");
    if(keyword.length < 3){
        $("org_input").value = keyword;
        var exist_ajax = global.get('myajax');
        if ( exist_ajax ) {
            exist_ajax.abort();
        }
    }
    if(keyword.length == 0){
        suggestion.hide();
        search_suggest.hideHitMessage();
    }
    else if(keyword.length > 0 && keyword.length < 3) {
        if(!search_suggest.hitMesssage) {
            suggestion.hide();
            searchHitMessage.delay("0.1")
        }
        if (event.keyCode  == KEY.ENTER) {
            search_suggest.pressEnter(event);
        }
    }
    else {
        switch (event.keyCode) {
                case KEY.UP:
                    search_suggest.prev();
                    break;
                case KEY.DOWN:
                    search_suggest.next();
                    break;
                case KEY.ESC:
                    search_suggest.reset();
                    $("search_input").value = $("org_input").value;
                    break;
                case KEY.ENTER:
                    break;
                default:
                    $("org_input").value = keyword;
                    sendRequest.delay("0.1", keyword);
                    break;
        }
    }
}