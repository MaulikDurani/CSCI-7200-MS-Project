(function() {
			window.pageTiming = {};
	
			window.registerFirstPhoto = function() {
	
				// This used to be timeToFirstPhoto. To comply with Presto, this is changed to timeAboveTheFold.
				if (!window.pageTiming.timeAboveTheFold) {
					window.pageTiming.timeAboveTheFold = new Date().getTime();
				}
				window.registerFirstPhoto = function () {};
			};
	
			var htmlTag = document.documentElement;
			htmlTag.className = htmlTag.className.replace('no-js', '');
	
			window.paftTiming = {};
	
			window.beaconError = function(msg, url, ex) {
			
				try {
					if (String(window.location.host).indexOf('.flickr.com') === -1) {
						return;
					}
				} catch (e) {
					// do nothing
				}
			
				var imageUrl,
				    img;
			
				img = new Image();
			
				imageUrl = "/beacon_rb_jserror.gne?reqId=f1f95ae2&initialView=sohp-view&error=" + encodeURIComponent(msg);
			
				if (url) {
					imageUrl += '&url=' + encodeURIComponent(url);
				}
			
				if (ex) {
					if (ex instanceof Error) {
						if (ex.line) {
							imageUrl += '&line=' + encodeURIComponent(ex.line);
						}
			
						if (ex.message) {
							imageUrl += '&message=' + encodeURIComponent(ex.message);
						}
			
						if (ex.total) {
							imageUrl += '&total=' + encodeURIComponent(ex.total);
						}
			
						if (ex.apiMethod) {
							imageUrl += '&apiMethod=' + encodeURIComponent(ex.apiMethod);
						}
			
						/* microsoft supports this */
						if (ex.description) {
							imageUrl += '&description=' + encodeURIComponent(ex.description);
						}
			
						/* gives us a bit */
						if (ex.stack) {
							var maxStack = 100;
			
							/* this problem requires more stack */
							if (ex.message && ex.message.indexOf('Not enough storage is available') > -1) {
								maxStack = 250;
							}
			
							imageUrl += '&stack=' + encodeURIComponent(ex.stack.slice(0, maxStack));
						}
			
						// If a panda...
						if (ex.panda) {
			
							imageUrl += '&panda=1';
			
							// if api timeout
							if (ex.timeout || ex.clientTimeout) {
			
								imageUrl += '&apiTimeout=1';
			
							// if api fatal failure
							} else if (ex.fatal) {
			
								imageUrl += '&apiOther=1';
			
							}
			
							if (ex.resp) {
								imageUrl += '&resp=' + (ex.resp.responseText || ex.resp.statusText || '').slice(0, 100);
							}
			
						}
					} else {
						// this is just a key-value object we want beaconed
						for (var key in ex) {
							imageUrl += '&' + key + '=' + encodeURIComponent(JSON.stringify(ex[key]));
						}
					}
			
				}
			
				img.src = imageUrl;
			
			}
	
			window.onerror = function(message, url, line, col, err){
				if (!err) {
					err = new Error(message);
					err.stack = url;
					err.line = line;
				}
				beaconError('window onerror', window.location.href, err);
			};
	
			// test if s.yimg is blocked
			try {
				var yimg = new Image();
				yimg.onerror = function () {
					beaconError('s.yimg possibly blocked', window.location.href);
				};
				yimg.src = 'https://s.yimg.com/uy/build/images/pxl.gif';
			} catch (e) {
				// just to be safe
			}
	
		})();