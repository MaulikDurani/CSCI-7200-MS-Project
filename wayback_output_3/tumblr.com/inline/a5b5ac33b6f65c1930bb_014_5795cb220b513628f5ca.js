(function() {
                var YAHOO = window.YAHOO;
                if (YAHOO) {
                    var keys = {
                        pd:'/',
                        _li:0,
                        b_id:0,
                        i_rad:0,
                        i_strm:0,
                        test_id:'OTHER,Tumblr',
                        anon_id:''
                    };
                    var conf = {
                        webworker_file:'/assets/scripts/vendor/yahoo/rapid/rapidworker-1.2.js',
                                                spaceid:1197719222,
                        client_only:1,
                                                test_id:'OTHER,Tumblr',
                        keys:keys,
                        nol:1,
                        fpc:true,
                        query_parameters:true
                    };
                                        YAHOO.rapid = new YAHOO.i13n.Rapid(conf);
                }
            })();