
            var state = '';
            var form_key = '';
            var post_id = '';
            var reblog_key = '';
            var root_id = '';
            var like = document.getElementById('like');

            function is_logged_in() {
                return (document.cookie.indexOf('logged_in=1') != -1);
            }

            function setup_listener(callback){
                callback = callback || function(){};
                // http://davidwalsh.name/window-iframe
                // Create IE + others compatible event handler
                var eventMethod = window.addEventListener ? "addEventListener" : "attachEvent";
                var eventer = window[eventMethod];
                var messageEvent = eventMethod == "attachEvent" ? "onmessage" : "message";
                // Listen to message from child window
                eventer(messageEvent,function(e) {
                    var message = e.data.split(';');
                    callback(message, e.origin);
                },false);
            }

            function getVars() {
                var get_vars = {};
                window.location.hash.replace(
                    /[#?&]+([^=&]+)(=[^&]*)?/gi,
                    function(m, key, value){
                        get_vars[key] = (value === undefined) ? true : value.substring(1);
                    }
                );

                return get_vars;
            }

            function setup_variables() {
                var vars = getVars();
                if (vars['post_id']) post_id = vars['post_id'];
                if (vars['rk']) reblog_key = vars['rk'];
                if (vars['root_id']) root_id = vars['root_id'];
                if (vars['color']) {
                    if (vars['color'] == 'white') {
                        document.getElementById('like_wrapper').className = 'white';
                    } else if (vars['color'] == 'black') {
                        document.getElementById('like_wrapper').className = 'black';
                    }
                }

            }

            // Transition unload -- Supresses iframe white flash
            window.onbeforeunload = function(){
                if (window !== parent) parent.postMessage('location_change' + ';' + document.location.protocol + '//' + document.location.host,
                    document.referrer);
            };

            function like_post() {
                var action = (state === 'liked') ? 'unlike' : 'like';
                var data = action + ';' + JSON.stringify({post_id: post_id, reblog_key: reblog_key, root_id: root_id});
                var iframe_count = window.parent.frames.length;

                for (var i = 0; i<iframe_count; i++) {
                    try {
                        if (window.parent.frames[i] !== window) window.parent.frames[i].postMessage(data, '*');
                    } catch (e) {
                        // do nothing
                    }
                }
            }

            function update_status() {
                like.className = (state === 'liked') ? 'show liked' : 'show';
                var msg = "tumblelog_like;" + post_id + ";" + state;
                window.parent.postMessage(msg, document.referrer);
            }

            function setup_state() {
                like.style.cursor = "pointer";
                like.onclick = function(e) {
                    like_post();
                    return false;
                }
                update_status();
            }

            function recieve_data(message, origin) {
                if (message[0] === "state_update") {
                    var data = JSON.parse(message[1]);
                    if (typeof(data) === "object") {
                        if (data.length) {
                            data.forEach(function(d) {
                                // Doing a non-strict check on ids, this is on
                                // purpose because sometimes it appears to return
                                // a string and not a number.
                                if (d.post_id == post_id) {
                                    state = (d.state) ? 'liked' : 'unliked';
                                    setup_state();
                                }
                            });
                        } else {
                            // Non-strict check.
                            if (data.post_id == post_id) {
                                state = (data.state) ? 'liked' : 'unliked';
                                setup_state();
                            }
                        }
                    }
                }
            }

            window.onload = function() {
                if (post_id) {
                    var data = 'like_iframe_load;' + JSON.stringify({post_id: post_id});
                    window.parent.postMessage(data, '*');
                }
            }

            // Set up variables -- logged out user should still pick up color settings.
            setup_variables();

            // don't setup the click events if they are not logged in
            if (is_logged_in()) {
                setup_listener(recieve_data);
            } else {
                // logged out and doesn't care about state
                var path = (document.cookie.indexOf('logged_in') != -1) ? '/login?' : '/register?';
                like.href = "https://www.tumblr.com" + path + 'redirect_to=' + encodeURIComponent(document.referrer);
                like.onclick = function() { return true; };
                like.style.cursor = "pointer";
                like.className = 'show';
            }
        