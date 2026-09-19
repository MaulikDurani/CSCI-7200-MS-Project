Event.observe(window, 'load', function() {
                            getEvents( local_venue_ids.sort().join('%20'), 'vid' );
                        });