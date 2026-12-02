window.LinkElementErrorCache = {};
	
	
	function onLinkElementError(event){
	
	
		try {
			var src = event.srcElement || event.target;
			if (!window.LinkElementErrorCache[src.href]){
				var l = document.createElement('link');
				l.rel = "stylesheet";
				l.type = "text/css";
				l.media = "screen";
				l.onerror = function () {
					if (beaconHealth) {
						beaconHealth('modules.css.failures');
					}
				};
	
	
	
				l.href = src.href + "?retry=true";
				if (src.parentNode){
					src.parentNode.appendChild(l);
				}
				console.warn("Retrying CSS:", src.href);
				window.LinkElementErrorCache[src.href] = true;
			}
		}catch(e){
		}
	}