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