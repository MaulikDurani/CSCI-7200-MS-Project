// Version Aug-24-2021.2
// Co-browse with voice uses the webchat API, so include it here
const jsapi = document.createElement("script");
jsapi.type = "text/javascript";
jsapi.src = "https://apps.mypurecloud.com/webchat/jsapi-v1.js";
document.body.appendChild(jsapi);


// For co-browse with voice, you must load the co-browse API. Co-browse with web chat loads the co-browse API for you.
const cbjsapi = document.createElement("script");
cbjsapi.type = "text/javascript";
cbjsapi.src = "https://cobrowse.mypurecloud.com/cobrowse-jsapi-v1.js?deploymentKey=b0lbaofzzNeJB1rp6MQefJRMTPI3JQvP";
document.body.appendChild(cbjsapi);



let genesysWebchat = (function() {
	function createCobrowseConfig(){

		return {
			// Web chat application URL. Use the correct top-level domain for your Genesys Cloud region, i.e. apps.mypurecloud.ie, apps.mypurecloud.jp, apps.mypurecloud.co.uk.
			"webchatAppUrl": "https://apps.mypurecloud.com/webchat",

			// Web chat service URL
			"webchatServiceUrl": "https://realtime.mypurecloud.com:443",

			// Numeric organization ID
			"orgId": 30540,

			// OrgGuid. Needed for co-browse with voice.
			"orgGuid": "eb01cc31-fe6e-4b51-9463-5f35dce5243d",

			// Organization name
			"orgName": "marketlinc1",

			// Log level
			"logLevel": "DEBUG",

			// Locale code
			"locale": "en",

			// CSS class applied to the security key window, but not its contents
			"cssClass": "webchat-frame",

			// Custom style applied to the security key window, but not its contents
			"css": {
				"width": "500px",
				"height": "300px"
			},

			// Optional CSS for styling security key form
			//"contentCssUrl": "http://example.com/style.css",

			// Element id where the security key form will appear.
			"containerEl": "cobrowse-security-form",

			// Set to true to display security key form. Do not include for co-browse with web chat or for PureConnect co-browse with voice.
			"promptForSecurityKey": true
		};
	}
	return {
		startCobrowse: function() {
			let config = createCobrowseConfig();

			// Can also use callback
			ININ.cobrowse.create(config)
				.then(function(result) {
					// Handle success
				})
				.catch(function(err) {
					// Handle failure
				});
		}
	}
})();


// Variables for anti-rebound
const delay = 10000; // anti-rebound for 10000ms
let lastExecution = 0;

// Variables for creating the DIV
const cbdiv = document.createElement("div");
cbdiv.id = "cobrowse-security-form";
cbdiv.style.position = "fixed"
cbdiv.style.width = "500px"
cbdiv.style.height = "300px"
cbdiv.style.zIndex = "9999"

// Variables for creating the X button
//const xbutton = document.createElement("button");
//xbutton.innerText = "X";
//xbutton.style.position = "absolute"
//xbutton.style.left = "500px"
//xbutton.style.top = "0px"
//xbutton.style.backgroundColor = "red";
//xbutton.style.fontWeight = "bolder";
//xbutton.onclick = function(){backOut()};

// Function to prevent multiple attempts to launch co-browse (double clicking, etc.)
function debounceCoBrowse(){
		if ((lastExecution + delay) < Date.now()){
		   // execute my lines
		   document.body.insertBefore(cbdiv, document.body.firstElementChild);
//		   cbdiv.appendChild(xbutton);
		   genesysWebchat.startCobrowse();
		   lastExecution = Date.now();
		}
}

// Function to let the X button remove the iFrame and DIV
//function backOut(){
//	while (cbdiv.hasChildNodes()) {  
//		cbdiv.removeChild(cbdiv.firstChild);
//	}
//	cbdiv.remove();
//}

// Event listener to use Ctrl-Enter to bring up the Co-Browse dialog.
document.addEventListener("keydown", function(event) {
  if (event.ctrlKey && event.key === "Enter") {
	debounceCoBrowse();
	}
});

