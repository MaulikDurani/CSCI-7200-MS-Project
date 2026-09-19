var reg_ex = new RegExp("&eacute;","g");
    var replaceItem = '\u00E9';

var search_text = "Search Artist, Team, or Venue";
search_text = search_text.replace(reg_ex,replaceItem);

function checkSearchFormAction(form) {
    var current_suggest = typeof search_suggest !== 'undefined' && search_suggest ? search_suggest.currentElement() : null;
    if (typeof search_suggest !== 'undefined' && search_suggest && search_suggest.mode === SearchSuggest.MODES.DIRECT && current_suggest && current_suggest.getAttribute('data-directURL')) {
        window.location = current_suggest.getAttribute('data-directURL');
        return false;
    } else {
        return verifySearchString(form);
    }
}

function verifySearchString(form) {
    if(form.q.value.replace(/^\s*|\s*$/g,'') == "" || form.q.value == search_text ){
        alert(checkUni("Please enter search text."));
        form.q.focus();
        form.q.value = "";
        return false;
    }
    if (typeof(edp) != "undefined" && edp.active_mode == 'isc' && edp.isc.cart.items.length) {
        return edp.isc.cart.leaving_isc_dialog.on_form_submit_attempt(form);
    }
}

function createSearchSuggestion(isSuperNavMiniSearch) {

    search_suggest = search_suggest || new SearchSuggest( typeof searchSuggest_direct !== 'undefined' && searchSuggest_direct ? SearchSuggest.MODES.DIRECT : SearchSuggest.MODES.STANDARD );
        Event.observe($('search_input'), 'keyup', function(event){
            showSuggestions(event);
        });        if(isSuperNavMiniSearch || 1){
            Event.observe($('search_input'), 'focus', function(event) {
                change_placeholder_color(this.id, search_text);
            });
        }    Event.observe($('search_input'), 'blur', function(event) {
        if ( this.value == '' ) {
            this.value = search_text;
            this.style.color ='#898989';
        }            if(isSuperNavMiniSearch || 1){
                change_placeholder_color(this.id, search_text);
            }        if ( global.get('cancel_hide') == 0 ) {
            var suggest = $("search-suggest") || $("searchSuggest") || $("search-suggest");
            if(suggest){
                suggest.hide();
            }
            $("searchSuggest-result").update('');
            if (search_suggest.mode === SearchSuggest.MODES.DIRECT) {
                search_suggest.reset();
            }
            updateInputText(this);
        }
    });
};