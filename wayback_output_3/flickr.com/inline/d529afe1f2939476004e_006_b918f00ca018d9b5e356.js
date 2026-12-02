function sendRequest(event, title) {
	    try {
	        var url = "https://www.flickr.com/beacon_flanal_reboot_event.gne";
	        var querystring = 'event=' + escape(event) + '&title=' + escape(title);
	        var req = createXMLHTTPObject();
	        if (!req) return;
	        req.open("GET",url + '?' + querystring,true);
	        req.withCredentials = true;
	        req.setRequestHeader('Content-type','application/x-www-form-urlencoded');
	        req.send();
	    } catch (e) {
	        // oh well, we tried
	    }
	}
	
	var XMLHttpFactories = [
	    function () {return new XMLHttpRequest()},
	    function () {return new ActiveXObject("Msxml2.XMLHTTP")},
	    function () {return new ActiveXObject("Msxml3.XMLHTTP")},
	    function () {return new ActiveXObject("Microsoft.XMLHTTP")}
	];
	
	function createXMLHTTPObject() {
	    var xmlhttp = false;
	    for (var i=0;i<XMLHttpFactories.length;i++) {
	        try {
	            xmlhttp = XMLHttpFactories[i]();
	        }
	        catch (e) {
	            continue;
	        }
	        break;
	    }
	    return xmlhttp;
	}