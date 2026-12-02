if((location.hostname.indexOf("usa.kaspersky.com") != -1) ||((location.hostname.indexOf("store.kaspersky.com") != -1)&&((document.location.href.indexOf('Locale=en_US') != -1) || (document.location.href.indexOf('en_US') != -1)))){
	var ksp_view_id="112128204";
}

if(location.hostname.indexOf("kaspersky.ca") != -1){
	var ksp_view_id = "112479300";
}

if((location.hostname.indexOf("kaspersky.co.uk") != -1) || ((location.hostname.indexOf("store.kaspersky.com") != -1)&&((document.location.href.indexOf('Locale=en_GB') != -1) || (document.location.href.indexOf('en_GB') != -1)))){
	var ksp_view_id = "105377764";
}

if((location.hostname.indexOf("kaspersky.com.au") != -1) || ((location.hostname.indexOf("store.kaspersky.com") != -1)&&((document.location.href.indexOf('Locale=en_AU') != -1) ||(document.location.href.indexOf('en_AU') != -1)))){
	var ksp_view_id = "105065165";
}

try{
	if(((location.hostname.indexOf("usa.kaspersky.com") != -1) ||(location.hostname.indexOf("store.kaspersky.com") != -1) || (location.hostname.indexOf("kaspersky.ca") != -1) || (location.hostname.indexOf("kaspersky.co.uk") != -1) || (location.hostname.indexOf("kaspersky.com.au") != -1))) {
			var c=document.createElement("script");
			c.type="text/javascript";
			c.src="https://visitor-scoring.marketlinc.com/public/js/snippet.js?viewId\x3d"+ksp_view_id;
			c.id="vs_snippet_script_id";document.getElementsByTagName("head")[0].appendChild(c)
		}
	}catch(a){}

try{
	if(((location.hostname.indexOf("usa.kaspersky.com") != -1) ||(location.hostname.indexOf("store.kaspersky.com") != -1) || (location.hostname.indexOf("kaspersky.ca") != -1) || (location.hostname.indexOf("kaspersky.co.uk") != -1) || (location.hostname.indexOf("kaspersky.com.au") != -1))) {
			var c=document.createElement("script");
			c.type="text/javascript";
			c.src="https://cdn.marketlinc.com/code/genesys-cobrowse-snippet.js";
			c.id="cobrowse_script_id";document.getElementsByTagName("head")[0].appendChild(c)
		}
	}catch(a){}
