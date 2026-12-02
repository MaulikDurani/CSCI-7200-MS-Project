window.googletag = window.googletag || {cmd: []};
	
		googletag.cmd.push(function() {
			googletag.pubads().enableSingleRequest();
			googletag.pubads().disableInitialLoad();
			googletag.enableServices();
		});