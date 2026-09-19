function getEvents( idList, listType ) {
        var param = listType + '=' + idList;
        var opt = {
            method: 'get',
            parameters: param,
            onSuccess: function(t) {
                var data = t.responseText.evalJSON(true).facet_counts.facet_fields;
                    data = listType == 'vid' ? data.VenueId : data.AttractionId;
                var prefix = listType == 'vid' ? 'v_' : 'a_';
                var p_list = data.partition( function(a){ return Object.isString( a ) });
                var data_id = p_list[0];
                var data_count = p_list[1];
                for( var i = 0 ; i < data_id.length ; i++ ) {
                  if($(prefix + data_id[i] + '_events')){
                    $(prefix + data_id[i] + '_events').innerHTML = listType == 'vid' ? data_count[i] : ((data_count[i] == 1) ? data_count[i] + ' event' : data_count[i] + ' events');
                  }
                }
            },
            onFailure: function() {
                if(listType == "vid"){
                  vidh = ((vids.size > 0 ) ? vids : local_venue_ids);
                    vidh.each( function(c){
                    if ($('v_' + c + '_events')){
                        $('v_' + c + '_events').hide();
                    }
                    if ($('v_' + c + '_events_vid')){
                        $('v_' + c + '_events_vid').hide();
                    }
                    });
                }
            }
        }
        new Ajax.Request('https://www.ticketmaster.com/json/search/event/count', opt);
    }