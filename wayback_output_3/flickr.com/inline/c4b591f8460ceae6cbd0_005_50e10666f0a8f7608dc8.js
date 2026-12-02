var lang = 'en-US';
	
		if (lang === 'de-DE') {
			/* this should run out of band */
			setTimeout(function () {
				var darlaScriptElement = document.createElement("script");
				darlaScriptElement.setAttribute("defer", "true");
				darlaScriptElement.setAttribute("async", "true");
				darlaScriptElement.setAttribute("src", "https://fc.yahoo.com/sdarla/php/client.php?f=2022219890&l=RS&npv=1&ref=https%3A//flickr.com&rtype=boot");
				// for the future -- darlaScriptElement.onerror = function(){};
				document.getElementsByTagName('head')[0].appendChild(darlaScriptElement);
			}, 100);
		}