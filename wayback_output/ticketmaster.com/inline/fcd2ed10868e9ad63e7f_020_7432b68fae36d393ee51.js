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
        this.reset();
    },
    reset: function() {
        this.index = -1;
        var suggest = $("search-suggest") || $("searchSuggest");
        suggest.hide();
        $("searchSuggest-result").update('');
        this.elements = null;
        $('search_id').name = "";
        $('search_id').value = "";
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
            var li = new Element('li', {"li_index":i, "searchType":search_type, "searchId":search_id, "itemName":item_name});
            Event.observe(li, 'mouseover', function() {
                global.set('cancel_hide', 1);
                _parent.updateTable(this);
            });
            Event.observe(li, 'mouseout', function(e) {
                global.set('cancel_hide', 0);
                this.className = "";
            });
            Event.observe(li, 'click', function(e) {
                _parent.updateHiddenId(this);
                if ( _parent.mode === SearchSuggest.MODES.STANDARD ) {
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
            else {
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
                } else if (dataItem.AttractionId && dataItem.AttractionId[0]) {
                    link_href = "http://www.ticketmaster.com" + '/artist/' + dataItem.AttractionId[0];
                }
                if (link_href) {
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
            }
            a.appendChild(follow_span);
            li.appendChild(a);
            suggest_ul.insert(li);
        }
        var suggest = $("search-suggest") || $("searchSuggest");
        suggest.show();
        Event.observe(suggest, 'mouseout', function(e) {
            this.index = -1;
        });
        this.elements = $$("#searchSuggest-result li");
        this.length = this.elements.length;
    },
    getData: function() {
        var _parent = this;
        var opt = {
            method: "get",
            onSuccess: function(t) {
                var data = t.responseText.evalJSON(true);
                var suggest = $("search-suggest") || $("searchSuggest");
                suggest.hide();
                if(data.response.docs.length > 0) {
                    _parent.buildTable(data.response.docs);
                }
            },
            onFailure: function() {
                alert("An error occurred, please try again later.");
            }
        };
        var prev_ajax = global.get('myajax');
        if ( prev_ajax ) {
            prev_ajax.abort();
        }
        var requestURL = 'http://www.ticketmaster.com/json/search/suggest?q=' + encodeURIComponent(this.keyword) ;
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
        $('search_id').name = search_type;
        $('search_id').value = search_id;
    },
    autoComplete: function(keyword) {
        this.keyword = keyword;
        this.getData();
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
    }
});

SearchSuggest.MODES = {
    STANDARD: "standardMode",
    DIRECT: "directMode"
};

function showSuggestions() {
    var event = arguments[0] || event;
    var keyword = $("search_input").value;
    if ( keyword.length < 3 ) {
            $("org_input").value = keyword;
            var suggestion = $("searchSuggest") || $("search-suggest") || $("search-suggest");
            suggestion.hide();
            var exist_ajax = global.get('myajax');
            if ( exist_ajax ) {
                exist_ajax.abort();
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