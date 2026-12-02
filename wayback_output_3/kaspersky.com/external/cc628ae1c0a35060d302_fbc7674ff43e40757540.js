/* Init */

var prmOm = {};
if (typeof kaspersky != 'object') var kaspersky = {};

/* TODO MANUALLY SET THESE DEFAULTS */

prmOm.defaultPlatformName = 'NextGen';
prmOm.sCodeName = 's_code_single_suite.js';

/* SAME CODE BELOW THIS LINE */

prmOm.sCodeVersion = '20191008';
prmOm.sCodeBuild = '233';

/*
prmOm.notFiredTrackPageView = omReadCookie('omJsInitStartTime') || omReadCookie('omNotFiredTrackPageView') || 0;
if (prmOm.notFiredTrackPageView) {
	prmOm.notFiredTrackPageViewJson = '"t1":' + prmOm.notFiredTrackPageView;
	omSetCookie('omNotFiredTrackPageView', prmOm.notFiredTrackPageView, 1000);
}

prmOm.jsInitStartTime = new Date().getTime();
omSetCookie('omJsInitStartTime', prmOm.jsInitStartTime, 1000);
*/

/* prmOm settings */

if (/^www\.kaspersky\.(cz|ua|gr|ro|hu|rs|bg|ca)$/i.test(document.location.hostname)) prmOm.defaultPlatformName = 'Avangate Websites';
prmOm.isStaging = (kaspersky.isStaging === 0 || kaspersky.isStaging === "0" || kaspersky.testmode === 0 || kaspersky.testmode === "0") ? prmOm.isStaging = 0 : prmOm.isStaging = 1;
prmOm.pageCharset = kaspersky.pageCharset || kaspersky.pagecharset || 'UTF-8';
prmOm.platformName = kaspersky.platformName || prmOm.defaultPlatformName;
if (kaspersky.platformName == 'Micro Site') kaspersky.trackPageViewOnLoad = 0;

var omPlatformsSettings = {
	'NextGen': 'ng',
	'Avangate Websites': 'aw',
	'Digital River': 'dr',
	'Avangate': 'av',
	'Nexway': 'nw',
	'Cleverbridge': 'cb',
	'Element5': 'ef',
	'Allsoft': 'as',
	'Partner Portal': 'pp',
	'Avangate Partner Control Panel': 'ap',
	'Kaspersky Daily Blog': 'bl',
	'Kaspersky Motorsport': 'ms',
	'Earth 2050': 'ea',
	'OldGen': 'og',
	'OldGen Proxied': 'po',
	'Micro Site': 'mi',
	'Press Center': 'pc',
	'Marketo': 'ma',
	'Kaba365': 'kb',
	'Cloud': 'ng',
	'Other': 'ot'
};

if (prmOm.platformName == 'NextGen') {
	prmOm.siteClass = 'Websites';
} else if (prmOm.platformName == 'Avangate Websites') {
	prmOm.siteClass = 'Websites';
} else if (prmOm.platformName == 'Digital River') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'DR';
	prmOm.eCommProvider = 'Digital River';
	prmOm.siteClass = 'Shopping Cart';
} else if (prmOm.platformName == 'Avangate') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'AV';
	prmOm.eCommProvider = 'Avangate';
	prmOm.siteClass = 'Shopping Cart';
} else if (prmOm.platformName == 'Nexway') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'NW';
	prmOm.eCommProvider = 'Nexway';
	prmOm.siteClass = 'Shopping Cart';
} else if (prmOm.platformName == 'Cleverbridge') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'CB';
	prmOm.eCommProvider = 'Cleverbridge';
	prmOm.siteClass = 'Shopping Cart';
} else if (prmOm.platformName == 'Element5') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'EF';
	prmOm.eCommProvider = 'Element5';
	prmOm.siteClass = 'Shopping Cart';
} else if (prmOm.platformName == 'Allsoft') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'AS';
	prmOm.eCommProvider = 'Allsoft';
	prmOm.siteClass = 'Shopping Cart';
} else if (prmOm.platformName == 'Partner Portal') {
	prmOm.siteClass = 'Partner Portal';
} else if (prmOm.platformName == 'Avangate Partner Control Panel') {
	prmOm.isECommProvider = true;
	prmOm.eCommProviderChars = 'AP';
	prmOm.eCommProvider = 'Avangate Partner Control Panel';
	prmOm.siteClass = 'Avangate Partner Control Panel';
} else if (prmOm.platformName == 'Kaspersky Daily Blog') {
	prmOm.siteClass = prmOm.platformName;
} else if (prmOm.platformName == 'Kaspersky Motorsport') {
	prmOm.siteClass = prmOm.platformName;
	prmOm.siteRegexp = /kms\.racing|kasperskymotorsport\.com/i;
} else if (prmOm.platformName == 'Earth 2050') {
	prmOm.siteClass = prmOm.platformName;
	prmOm.siteRegexp = /2050\.earth/i;
	prmOm.siteRegion = '[N/A]';
} else if (prmOm.platformName == 'OldGen') {
	prmOm.siteClass = kaspersky.siteClass || 'Websites';
} else if (prmOm.platformName == 'OldGen Proxied') {
	prmOm.siteClass = kaspersky.siteClass || 'Websites';
} else if (prmOm.platformName == 'Micro Site') {
	prmOm.siteClass = kaspersky.siteClass || 'Micro Sites';
} else if (prmOm.platformName == 'Press Center') {
	prmOm.siteClass = kaspersky.siteClass || 'Press Center';
} else if (prmOm.platformName == 'Marketo') {
	prmOm.siteClass = kaspersky.siteClass || 'Marketo';
} else if (prmOm.platformName == 'Kaba365') {
	prmOm.siteClass = kaspersky.siteClass || 'Kaba365';
} else if (prmOm.platformName == 'Cloud') {
	prmOm.siteClass = kaspersky.siteClass || 'Kes Cloud';
} else if (prmOm.platformName == 'Default') {
	prmOm.siteClass = kaspersky.siteClass || 'Other';
} else {
	prmOm.pn = ''; // Traffic will be dropped completely for unknown platform
}

prmOm.isECommProvider = prmOm.isECommProvider || false;
prmOm.eCommProviderChars = prmOm.eCommProviderChars || 'XX';
prmOm.eCommProvider = prmOm.eCommProvider || '[NULL]';
prmOm.pn = omPlatformsSettings[prmOm.platformName] || '';

if (prmOm.pn == '') {
	prmOm.sAccountLive = '';
	prmOm.sAccountStaging = '';
} else if (prmOm.pn != 'pp' && prmOm.pn != 'ap') {
	if (prmOm.pn != 'ea' && prmOm.pn != 'ms') {
		prmOm.siteRegexp = /kaspersky|mysecuritycloud|securelist|digitalriver|klstore|kas\.pr|klamericas\.secure\.footprint\.net|secure\.avangate\.com|secure\.element5\.com|ccc\.element5\.com|esd\.element5\.com|klcolombia\.nexway\.com|bnlitaly\.nexway\.com|shop\.allsoft\.ru|kaba365\.com|kl-racing\.com|klracing\.co\.za/i;
	}
	prmOm.downloadRegexp = /.+\.kaspersky-labs\.com|klamericas\.secure\.footprint\.net|media\.kaspersky\.com|(download|lm)\.kaba365\.com|data\.kaspersky\.co\.jp/i;
	prmOm.downloadHrefRegexp = /^(https?:\/\/(go|usa)\.kaspersky\.com\/files\/.+)|(https?:\/\/advanced\.kaspersky\.ru\/files\/.+)/i;
	prmOm.saleButtonRegexp = /^(https?:\/\/((((store\.kaspersky\.([^\/]+))|(gc\.digitalriver\.com)|(home\.kaspersky\.co\.jp))\/store\/kasper.+\/buy\/.+)|((store|secure)\.([a-z]{2,3}\.)?(kaspersky|avangate|2checkout)\.([^\/]+)\/order\/checkout\.php\?(.+\&)?PRODS(\[[^]]+\]|\d*)\=.+)|((boutique|eloja|store|tienda)(-ipp)?.kaspersky.([^\/]+)\/qte(_mvt)?.html\?(.+\&)?R\=.+)|(allsoft\.kaspersky\.[a-z]{2}\/basket\/add\/.+)|(softkey\.kaspersky\.[a-z]{2}\/\?(.+\&)?prodid\=.+)|((esd|secure)\.element5\.com\/(esales\/)?cart\.html\?(.+\&)?PRODUCT(\[|%5b)[^]]+(\]|%5d)\=.+)|(order\.shareit\.com\/cart\/add\?(.+\&)?PRODUCT\[[^]]+\]\=.+)|(kasperskystore\.pl\/addtocart\?(.+\&)?sku\=.+)))|(\/_svc\/price\.svc\/..-..\/route\.axd\?d\=.+)|(kaba365\.com\/mod\/(buy|cart)\.asp\?(parID|act)\=.+)|(\/mod\/(buy|cart)\.asp\?(parID|act)\=.+)|(kasperskyestore\.co\.kr\/mall\/products\/.+)|(shop\.kaspersky\.([^\/]+)\/764\/purl-webshop-)$/i;
	prmOm.scRegexp = /(store|boutique|tienda|eloja)\.kaspersky\.com?\..{2}|(store|boutique|tienda|eloja)\.kaspersky\..{2,3}|(store|boutique|tienda|eloja)(-ipp)?\.[a-z]{2,3}\.kaspersky\.com|secure\.avangate\.com|store\.digitalriver\.com|gc\.digitalriver\.com|secure\.element5\.com|ccc\.element5\.com|esd\.element5\.com|kaspersky\.nexway\.ch|klcolombia\.nexway\.com|bnlitaly\.nexway\.com|kaspersky\.softk\.kz|kaspersky\.softkey\.ru|kaspersky\.softkey\.ua|kaspersky\.allsoft\.ru|shop\.allsoft\.ru|sh\.kaba365\.com|passport\.pcstars\.com|kasperskyestore\.co\.kr|shop\.kaspersky\.([^\/]+)/i;
	if (kaspersky.ipp == 1 || kaspersky.sectiontype == 'IPP' || kaspersky.sectionType == 'IPP' || kaspersky.sectiontype == 'ipp' || kaspersky.sectionType == 'ipp'){ // Legacy
		prmOm.siteType = 'IPP';
	} else if (kaspersky.theme == '29825400' || kaspersky.theme == '30272800' || kaspersky.sectiontype == 'mobile') {
		prmOm.siteType = 'Mobile';
	} else if (kaspersky.section == 'IFrame') {
		prmOm.siteType = 'IFrame';
	} else {
		prmOm.siteType = kaspersky.siteType || kaspersky.sitetype || 'Default';
	}
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
} else if (prmOm.pn == 'pp' || prmOm.pn == 'ap') {
	prmOm.downloadRegexp = /.{10000}/i;
	prmOm.downloadHrefRegexp = /.{10000}/i;
	prmOm.siteRegexp = /kasperskyhub\.com|kaspersky-partners\.ru|kasperskypartner\.de|kasperskypartners\.eu|portal\.kasperskyamericas\.com|kaspersky\.portal\.relayware\.com|kasperskypartners\.com|kasperskypartners\.ru|empartner\.kaspersky\.com|kasperskylab\.portal\.relayware\.com|secure\.avangate\.com/i;
	prmOm.siteType = 'Default';
	prmOm.saleButtonRegexp = /.{10000}/i;
	prmOm.scRegexp = /secure\.avangate\.com/i;
	prmOm.sAccountLive = 'kaspersky-single-suite,kaspersky-partnerportal';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
} else {
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
}

prmOm.storeRegexp = /app\.appsflyer\.com|itunes\.apple\.com|play\.google\.com|go\.onelink\.me|windowsphone\.com|softonic\.com/i;
prmOm.stagingRegexp = /master-|staging|developer([-\d])|drhadmin|hqcms|stg-|drh-|msk\d-|fr\d-|tridi|appdev|ws\.us|upaldev|stage\.|stage-|legacy-|\.kaspersky-labs\.com|\.drextenv\.net|\inactive\.digit|dev-|gc2-/i;

prmOm.trackingServer = 'kaspersky.d3.sc.omtrdc.net';
prmOm.trackingServerSecure = 'kaspersky.d3.sc.omtrdc.net';

prmOm.cookieDomain = omChooseCookieDomain();
prmOm.cookieDomainPeriods = prmOm.cookieDomain.split('.').length - 1;

prmOm.prevUrl = document.location.href.toLowerCase();

if (((typeof kaspersky.isStaging == 'undefined' && typeof kaspersky.testmode == 'undefined') || ((typeof kaspersky.isStaging != 'undefined' || typeof kaspersky.testmode != 'undefined') && prmOm.isStaging == 0) || (typeof kaspersky.hotfixLrcProxy != 'undefined' && kaspersky.hotfixLrcProxy == 1)) && document.location.hostname && document.location.hostname.search(prmOm.stagingRegexp) == -1) {
	prmOm.account = prmOm.sAccountLive; // TODO Safe condition
} else {
	prmOm.account = prmOm.sAccountStaging;
}

// new property
prmOm.userData = {
	firstname: '',
	lastname: '',
	email: '',
	tick: false,
	optInStatement: '',
	MD5hash: ''
}

prmOm.isUserTypedEmail = false;

prmOm.formsInitialized = ':';

// TODO Remove

kaspersky.pages = {'ShoppingCart':'Shopping Cart','OptInAutoRenew':'AR Conditions','BillingInformation':'Billing Details','PaymentInformation':'Payment Details','ShippingInformation':'Shipping Details','BuyerVAT':'VAT','BuyerVATNumber':'VAT','VAT Exemption Registration':'VAT','ConfirmOrder':'Payment Confirmation','ThankYou':'Thank You','UnableToProcessOrder':'Error',
	'Customer Details':'Billing Details','Order Confirmation':'Thank You','EmptyShoppingCart':'Empty Shopping Cart','TaxInfoPopupPage':'Tax Info Popup'}; // TODO Remove

/* Legacy Tracking */

function trackKLReferrer() {}
function trackTrialSubmit() {}
function trackFraud() {}
function getFilename(url) {}
function trackFile() {}
function trackTrial() {}
function trackTrialKMS() {}
function trackPU() {}
function trackPU2() {}
function trackDoc() {}
function trackBeta() {}
function trackDBUpdate() {}
function trackDRFile() {}
function trackLink() {}
function trackCountrySelector() {}
function trackLRC() {}

function trackIPP(screen) {
	var tmpOm = {};
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackIPP', ' > ', 0);
	trackPage(screen);
}

function trackPage(screen) {
	var tmpOm = {};
	var tmppagename;
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackPage', ' > ', 0);
	tmppagename = kaspersky.pages[screen] ? kaspersky.pages[screen] : screen;
	trackPageView(tmppagename);
}

function trackMaxymiser(t) {
	var tmpOm = {};
	tmpOm.eVar37 = t;
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackMaxymiser', ' > ', 0);
	trackEvent('Maximizer', null, tmpOm);
}

/* Tracking */

function trackAuditories(vendorName, groups) {
	var tmpOm = {};
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackAuditories', ' > ', 0);
	tmpOm.eVar78 = vendorName + ':' + groups;
	trackEvent('Set User Auditories', null, tmpOm);
}

function trackAddToCart(products) {
	var tmpOm = {};
	omTransmitToDataLayer('add_to_cart', 'additionToCart');
	
	omGetProductsString(tmpOm, products, 'scAdd');
	sng.events = 'scAdd';
	tmpOm.events = sng.getCartOpen('s_scOpen'); 
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackAddToCart', ' > ', 0);
	trackEvent('Add To Cart', null, tmpOm);
}

// new function
function trackCheckoutFormFilling(eventType, value, txt, hash) {
	if (omReadCookie('omAdobeTriggers')) return;
	if (eventType == 'email' && prmOm.isUserTypedEmail == false) prmOm.isUserTypedEmail = true;
	
	var tmpOm = {};
	prmOm.userData[eventType] = value;
	prmOm.userData.optInStatement = txt;
	prmOm.userData.MD5hash = hash;
	data = JSON.stringify(prmOm.userData).match(/.{1,230}/g);
	// change the text if it is too long
	if (data.length > 4) {
		prmOm.userData.optInStatement = 'Agreement text is too long';
		data = JSON.stringify(prmOm.userData).match(/.{1,230}/g);
	}
	if (prmOm.isUserTypedEmail) {
		omCutDataToEvars(tmpOm, 87, 4, data);
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackCheckoutFormFilling', ' > ', 0);
		trackEvent('Checkout Form Filling', null, tmpOm);
	} else {
		return;
	}
}
	
function trackCroSegment(segmentName) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = {};
		tmpOm.eVar37 = segmentName;
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackCroSegment', ' > ', 0);
		trackEvent('CRO Segment', null, tmpOm);
	}
}

function trackCta(ctaHref, ctaName, clickType, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		clickType = clickType || '[NULL]';
		tmpOm.prop68 = ctaName;
		tmpOm.eVar68 = 'D=c68';
		tmpOm.eVar71 = 'v1:CTA:{"ct":' + clickType + '}';
		tmpOm.eVar80 = omRemoveUrlParameter(ctaHref, '_ga');
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackCta', ' > ', 0);
		tmpContext = omSetContext(omIframe);
		tmpOm = omSetOmnitureParameters(tmpOm, 'o', tmpContext);
		omTransmitToDataLayer('call_to_action_click', 'cta', ctaHref);
		sng.tl(true, 'o', '', tmpOm);
	} else {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			var omPostMessage = {};
			var myKasperskyId = '';
			if (typeof window.dataLayer != 'undefined' && typeof window.dataLayer[0] != 'undefined' && typeof window.dataLayer[0].userID != 'undefined') myKasperskyId = window.dataLayer[0].userID;
			omPostMessage.pageName = kaspersky.pageName || '[NULL]';
			omPostMessage.ctaHref = ctaHref || '[NULL]';
			omPostMessage.ctaName = ctaName || '[NULL]';
			omPostMessage.clickType = clickType || '[NULL]';
			omPostMessage.myKasperskyId = kaspersky.myKasperskyId || myKasperskyId || '';
			omPostMessage.sender = 'Omniture';
			omPostMessage.eventKey = 'trackCta';
			omPostMessage.debugTrace = 'trackCta';
			top.postMessage(JSON.stringify(omPostMessage), '*');
		}
	}
}

function trackDownload(downloadHref, downloadType, clickType, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		var downloadHost = omGetHostName(downloadHref);
		if (downloadHref && downloadHost && (downloadHost.search(prmOm.downloadRegexp) != -1 || downloadHref.search(prmOm.downloadHrefRegexp) != -1)) {
			downloadHref = removeHashFromString(omRemoveAllUrlParametersForDownloads(downloadHref));
			if (/Free Download$/.test(kaspersky.pageName)) {
				downloadType = 'Free Builds';
			} else if (downloadType == 'TrialBuilds') {
				downloadType = 'Trial Builds';
			} else if (downloadType == 'UpdateBuilds') {
				downloadType = 'Update Builds';
			} else {
				downloadType = '[NULL]';
			}
			clickType = clickType || '[NULL]';
			tmpOm.eVar7 = downloadHref;
			tmpOm.eVar71 = 'v1:Download:{"ct":' + clickType + '}{"dt":' + downloadType + '}';
			tmpOm.eVar80 = downloadHref;
			tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackDownload', ' > ', 0);
			tmpContext = omSetContext(omIframe);
			tmpOm = omSetOmnitureParameters(tmpOm, 'd', tmpContext);
			omTransmitToDataLayer('download_click', 'download', downloadHref);
			sng.tl(true, 'd', downloadHref, tmpOm);
		}
	} else {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			var omPostMessage = {};
			var myKasperskyId = '';
			if (typeof window.dataLayer != 'undefined' && typeof window.dataLayer[0] != 'undefined' && typeof window.dataLayer[0].userID != 'undefined') myKasperskyId = window.dataLayer[0].userID;
			omPostMessage.pageName = kaspersky.pageName || '[NULL]';
			omPostMessage.downloadHref = downloadHref || '[NULL]';
			omPostMessage.downloadType = downloadType || '[NULL]';
			omPostMessage.clickType = clickType || '[NULL]';
			omPostMessage.myKasperskyId = kaspersky.myKasperskyId || myKasperskyId || '';
			omPostMessage.sender = 'Omniture';
			omPostMessage.eventKey = 'trackDownload';
			omPostMessage.debugTrace = 'trackDownload';
			top.postMessage(JSON.stringify(omPostMessage), '*');
		}
	}
}

function trackEvent(name, parametersObj, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		parametersObj = parametersObj || '{}';
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			tmpOm.eVar71 = 'v1:' + name + ':' + JSON.stringify(parametersObj);
		} else {
			tmpOm.eVar71 = 'v1:' + name + ':[ERROR]';
		}
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackEvent', ' > ', 0);
		tmpContext = omSetContext(omIframe);
		tmpOm = omSetOmnitureParameters(tmpOm, 'o', tmpContext);
		sng.tl(true, 'o', '', tmpOm);
	} else {
		// TODO
	}
}

function trackExit(exitHref, clickType, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		if (typeof exitHref != 'object') {
			var tmpOm = tmpOm || {};
			var omIframe = omIframe || {};
			var tmpContext = {};
			var processedHref = '';
			var exitHost = omGetHostName(exitHref);
			clickType = clickType || '[NULL]';
			tmpOm.eVar71 = 'v1:Exit:{"ct":' + clickType + '}';
			tmpOm.eVar80 = omRemoveUrlParameter(exitHref, '_ga');
			if (exitHost && exitHost.search(prmOm.siteRegexp) == -1 && exitHost.search(prmOm.storeRegexp) != -1) {
				processedHref = removeHashFromString(omRemoveUrlParameter(omRemoveUrlParameter(omRemoveUrlParameter(exitHref, 'pid'), 'c'), '_ga'));
				tmpOm.productName = tmpOm.dataOmnitureProductName || processedHref || '[NULL]';
			}
			tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackExit', ' > ', 0);
			tmpContext = omSetContext(omIframe);
			tmpOm = omSetOmnitureParameters(tmpOm, 'e', tmpContext);
			omTransmitToDataLayer('outbound_click', 'outbound', exitHref);
			sng.tl(true, 'e', exitHref, tmpOm);
		}
	} else {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			var omPostMessage = {};
			var myKasperskyId = '';
			if (typeof window.dataLayer != 'undefined' && typeof window.dataLayer[0] != 'undefined' && typeof window.dataLayer[0].userID != 'undefined') myKasperskyId = window.dataLayer[0].userID;
			omPostMessage.pageName = kaspersky.pageName || '[NULL]';
			omPostMessage.exitHref = exitHref || '[NULL]';
			omPostMessage.clickType = clickType || '[NULL]';
			omPostMessage.myKasperskyId = kaspersky.myKasperskyId || myKasperskyId || '';
			omPostMessage.sender = 'Omniture';
			omPostMessage.eventKey = 'trackExit';
			omPostMessage.debugTrace = 'trackExit';
			top.postMessage(JSON.stringify(omPostMessage), '*');
		}
	}
}

function trackForm(formName, eventName, inputName) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		if (eventName.toLowerCase() == 'input') {
			if (prmOm.formsInitialized.indexOf(':' + formName + ':') == -1) {
				prmOm.formsInitialized = prmOm.formsInitialized + formName + ':';
				trackForm(formName, 'Initialization');
			}
		}
		tmpOm.eVar71 = 'v1:Forms > ' + (eventName || '[NULL]') + ':[NULL]';
		tmpOm.eVar110 = formName || '[NULL]';
		tmpOm.eVar111 = eventName || '[NULL]';
		tmpOm.eVar112 = inputName || '[NULL]';
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackForm', ' > ', 0);
		tmpContext = omSetContext(omIframe);
		tmpOm = omSetOmnitureParameters(tmpOm, 'o', tmpContext);
		sng.tl(true, 'o', '', tmpOm);
	} else {
		// TODO
	}
}

function trackGoToPayment(paymentMethod) {
	var tmpOm = {};
	var paymentMethod = paymentMethod || '[NULL]';
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackGoToPayment', ' > ', 0);
	trackEvent('Go To Payment', {"pm": paymentMethod}, tmpOm);
}

function trackChangePaymentMethod(paymentMethod) {
	var tmpOm = {};
	paymentMethod = paymentMethod ? paymentMethod : '[NULL]';
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackChangePaymentMethod', ' > ', 0);
	trackEvent('Change Payment Method', {"pm": paymentMethod}, tmpOm);
}

function trackLena(type, value) {
	var tmpOm = {};
	if (type == 'open') {
		tmpOm.eVar58 = value;
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackLena', ' > ', 0);
		trackEvent('Virtual Agent > Lena Chat Open', null, tmpOm);
	} else if (type == 'maximize') {
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackLena', ' > ', 0);
		trackEvent('Virtual Agent > Lena Chat Maximize', null, tmpOm);
	} else if (type == 'question') {
		if (sng.getValOnce(1, 'event37', 1) == '1') {
			// sng.events = 'event37'; // TODO CHECK
			tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackLena', ' > ', 0);
			trackEvent('Virtual Agent > Lena Chat Asking', null, tmpOm);
		}
	}
}

function trackMarketLincGroup(value) {
	var tmpOm = {};
	tmpOm.eVar50 = value;
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackMarketLincGroup', ' > ', 0);
	trackEvent('MarketLinc > Set Group', null, tmpOm);
}

function trackMarketLincVisitor(value) {
	var tmpOm = {};
	tmpOm.eVar49 = value;
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackMarketLincVisitor', ' > ', 0);
	trackEvent('MarketLinc > Set Visitor', null, tmpOm);
}

function trackPageView(pageName, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		/*
		if (omReadCookie('omTrackPageViewStartTime') != null) {
			tmpOm.notSentJson = sng.apl(tmpOm.notSentJson, '"t2":' + omReadCookie('omTrackPageViewStartTime'), ', ', 1);
			omSetCookie('omNotSentJson', tmpOm.notSentJson, 1000);
		}
		tmpOm.trackPageViewStartTime = new Date().getTime();
		omSetCookie('omTrackPageViewStartTime', tmpOm.trackPageViewStartTime, 1000);
		*/
		if (pageName == null || pageName == '') pageName = '[NULL]';
		tmpOm.trackPageViewPageName = pageName;
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackPageView', ' > ', 0);
		tmpContext = omSetContext(omIframe);
		tmpOm = omSetOmnitureParameters(tmpOm, 'p', tmpContext);
		sng.t(tmpOm);
		if (tmpContext.orderId && tmpContext.omNewOrders != tmpContext.omCurrentOrders) {
			omSetCookie('omOrders', tmpContext.omNewOrders, 1000);
			omSetCookie('omAdobeTriggers', 'yes', 3);
		}
		/*
		tmpOm.trackPageViewEndTime = new Date().getTime();
		console.log('OMNITURE: trackPageView = ' + (tmpOm.trackPageViewEndTime - tmpOm.trackPageViewStartTime) + ' ms');
		console.log('OMNITURE: trackPageViewSinceJsInit = ' + (tmpOm.trackPageViewStartTime - prmOm.jsInitStartTime) + ' ms');
		omRemoveCookie('omTrackPageViewStartTime');
		omRemoveCookie('omNotSentJson');
		*/
	} else {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			var omPostMessage = {};
			var myKasperskyId = '';
			if (typeof window.dataLayer != 'undefined' && typeof window.dataLayer[0] != 'undefined' && typeof window.dataLayer[0].userID != 'undefined') myKasperskyId = window.dataLayer[0].userID;
			omPostMessage.trackPageViewPageName = pageName || '[NULL]';
			omPostMessage.myKasperskyId = kaspersky.myKasperskyId || myKasperskyId || '';
			omPostMessage.sender = 'Omniture';
			omPostMessage.eventKey = 'trackPageView';
			omPostMessage.debugTrace = 'trackPageView';
			top.postMessage(JSON.stringify(omPostMessage), '*');
		}
	}
}

function trackRegistration(type, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		tmpOm.eVar71 = 'v1:Registration:{"st":' + type + '}';
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackRegistration', ' > ', 0);
		tmpContext = omSetContext(omIframe);
		tmpOm = omSetOmnitureParameters(tmpOm, 'o', tmpContext);
		sng.tl(true, 'o', '', tmpOm);
	} else {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			var omPostMessage = {};
			var myKasperskyId = '';
			if (typeof window.dataLayer != 'undefined' && typeof window.dataLayer[0] != 'undefined' && typeof window.dataLayer[0].userID != 'undefined') myKasperskyId = window.dataLayer[0].userID;
			omPostMessage.pageName = kaspersky.pageName || '[NULL]';
			omPostMessage.type = type || '[NULL]';
			omPostMessage.myKasperskyId = kaspersky.myKasperskyId || myKasperskyId || '';
			omPostMessage.sender = 'Omniture';
			omPostMessage.eventKey = 'trackRegistration';
			omPostMessage.debugTrace = 'trackRegistration';
			top.postMessage(JSON.stringify(omPostMessage), '*');
		}
	}
}

function trackRemoveFromCart(products) {
	var tmpOm = {};	
	omGetProductsString(tmpOm, products, 'scRemove');
	tmpOm.events = 'scRemove';
	tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackRemoveFromCart', ' > ', 0);
	trackEvent('Remove From Cart', null, tmpOm);
}

function trackSaleButton(saleButtonHref, saleButtonName, clickType, tmpOm) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		var saleButtonHost = omGetHostName(saleButtonHref);
		clickType = clickType || '[NULL]';
		saleButtonHref = omRemoveUrlParameter(saleButtonHref, '_ga');
		if (saleButtonName || (saleButtonHref && saleButtonHost && saleButtonHref.search(prmOm.saleButtonRegexp) != -1)) {
			if (saleButtonName == '') saleButtonName = '[NULL]';
			tmpOm.eVar71 = 'v1:Transition To Shopping Cart:{"ct":' + clickType + '}{"sbt":' + saleButtonName + '}';
			tmpOm.eVar80 = saleButtonHref || '[NULL]';
			tmpOm.productName = tmpOm.dataOmnitureProductName || '[NULL]';
			tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackSaleButton', ' > ', 0);
			tmpContext = omSetContext(omIframe);
			tmpOm = omSetOmnitureParameters(tmpOm, 'o', tmpContext);
			omTransmitToDataLayer('sale_button_click', 'sale', saleButtonHref);
			sng.tl(true, 'o', '', tmpOm);
		}
	} else {
		// TODO
	}
}

function trackSignin(type) { // TODO Remove legacy
	trackSignIn(type);
}

function trackSignIn(type, tmpOm, omIframe) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = tmpOm || {};
		var omIframe = omIframe || {};
		var tmpContext = {};
		tmpOm.eVar71 = 'v1:Sign In:{"st":' + type + '}';
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackSignIn', ' > ', 0);
		tmpContext = omSetContext(omIframe);
		tmpOm = omSetOmnitureParameters(tmpOm, 'o', tmpContext);
		sng.tl(true, 'o', '', tmpOm);
	} else {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			var omPostMessage = {};
			var myKasperskyId = '';
			if (typeof window.dataLayer != 'undefined' && typeof window.dataLayer[0] != 'undefined' && typeof window.dataLayer[0].userID != 'undefined') myKasperskyId = window.dataLayer[0].userID;
			omPostMessage.pageName = kaspersky.pageName || '[NULL]';
			omPostMessage.type = type || '[NULL]';
			omPostMessage.myKasperskyId = kaspersky.myKasperskyId || myKasperskyId || '';
			omPostMessage.sender = 'Omniture';
			omPostMessage.eventKey = 'trackSignIn';
			omPostMessage.debugTrace = 'trackSignIn';
			top.postMessage(JSON.stringify(omPostMessage), '*');
		}
	}
}

function trackUpsellPage(upsellValue) {
	if (prmOm.siteType != 'IFrame') {
		var tmpOm = {};
		tmpOm.prop12 = upsellValue;
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'trackUpsellPage', ' > ', 0);
		trackEvent('Upsell > Accepted', '{ups:' + upsellValue + '}', null, tmpOm);
	} else {
		// TODO Not need?
	}
}

/* Object */

function omSetContext(omIframe) {
		
	var object = {};
	var productsOnlyArray = [];
	var productsArrayParsed = [];
	var productsArrayFixed = [];
	var productsString = '';
	var omIframe = omIframe || {};
	var tmpCampaign;
	var tmpCampaignArray;

	object.omIframeSender = omIframe.sender || '';
	
	// Init
	
	if (kaspersky._isProxying) {
		object._isProxying = true;
		kaspersky._isProxying = false;
	}
	
	object.account = kaspersky.account || '';
	object.cartId = kaspersky.cartId || kaspersky.cartid || '';
	object.couponCode = kaspersky.couponCode || kaspersky.couponcode || '';
	object.currencyCode = kaspersky.currency || 'USD';
	object.errorCode = kaspersky.errorCode || kaspersky.error || '';
	object.events = kaspersky.events || '';
	object.hmcTool = kaspersky.hmcTool || '';
	object.locale = kaspersky.locale || ''; // TODO Remove Legacy
	object.microStore = kaspersky.microStore || kaspersky.microstore || '';
	object.myKasperskyId = omIframe.myKasperskyId || kaspersky.myKasperskyId || '';
	object.offerId = kaspersky.offerId || kaspersky.offerid || '';
	object.orderId = kaspersky.orderId || kaspersky.orderid || '';
	object.orderLevelDiscount = kaspersky.orderLevelDiscount || kaspersky.orderleveldiscount || '';
	object.pageName = kaspersky.pageName || kaspersky.pagename || '[NULL]';
	object.pageCharset = kaspersky.pageCharset || kaspersky.pagecharset || '[NULL]';
	object.pageLocale = kaspersky.pageLocale || '';
	object.pageType = kaspersky.pageType || '';
	object.partnerId = kaspersky.partnerId || '';
	object.paymentMethod = kaspersky.paymentMethod || kaspersky.paymentmethod || '';
	object.platformVersion = (kaspersky.version && kaspersky.version.rev) ? kaspersky.version.rev || '[NULL]' : kaspersky.version || kaspersky.platformVersion || '[NULL]';
	object.linkToCart = kaspersky.linkToCart || '';
	
	// products and events
	if (typeof kaspersky.products == 'string' && kaspersky.products != '') {
		object.productsString = kaspersky.products || '';
	} else if (typeof kaspersky.products == 'object' && kaspersky.products[0] && kaspersky.products[0].id) {
		object.productsArray = kaspersky.products || '';
	} else {
		object.products = '';
	}
	if (kaspersky.productsView && typeof(kaspersky.productsView) == 'object') {
		omGetProductsString(object, kaspersky.productsView, 'scView');
		object.productsView = kaspersky.productsView;
		// only at DR Cart
		object.events = 'scView';
	}
	if (kaspersky.productsPurchase && typeof(kaspersky.productsPurchase) == 'object') {
		omGetProductsString(object, kaspersky.productsPurchase, 'purchase');
		object.productsPurchase = kaspersky.productsPurchase;
	}
	object.serialNumber = kaspersky.serialNumber || '';
	object.verdictLicenseProduct = kaspersky.verdictLicenseProduct || '';
	object.verdictLicenseType = kaspersky.verdictLicenseType || '';
	object.verdictSite = kaspersky.verdictSite || '';
	object.verdictString = kaspersky.verdictString || '';
	object.searchQuery = kaspersky.searchQuery || '';
	if (kaspersky.searchTotalResults === 0) {
		object.searchTotalResults = 'No results';
	} else if (object.searchQuery != '') {
		object.searchTotalResults = kaspersky.searchTotalResults || '[NULL]';
	} else {
		object.searchTotalResults = '';
	}
	object.siteLocale = (kaspersky.siteLocale || '').toLowerCase();
	object.siteRegion = prmOm.siteRegion || kaspersky.siteRegion || '';
	object.state = kaspersky.state || '';
	object.themeId = kaspersky.themeId || kaspersky.theme || kaspersky.designtemplate || '';
	object.totalOrderAmountWoVat = kaspersky.totalorderamountwovat || '';
	object.totalOrderAmount = kaspersky.totalorderamount || '';
	object.vatAmount = kaspersky.vatamount || '';
	object.referrer = kaspersky.referrer || ''; // TODO Add parsing of the URL
	object.zip = kaspersky.zip || '';
	
	// eComm

	if (prmOm.isECommProvider) {
		object.account = kaspersky.account || '[NULL]';
		if (object.cartId != '') {
			object.cartId = prmOm.eCommProviderChars + '-' + object.cartId;
		} else {
			object.cartId = '[NULL]';
		}
	}
	
	// Purchase fixes and deduplication
	
	object.timestamp = kaspersky.timestamp || '[NULL]';
	object.isDuplicatedOrder = (kaspersky.isDuplicatedOrder == 1 || kaspersky.isDuplicatedOrder == '1') ? true : false;
	
	if (object.orderId || object.events == 'purchase') {
		object.isOrder = true;
		object.omCurrentOrders = omReadCookie('omOrders') || '';
		if (object.orderId != '') {
			object.orderId = prmOm.eCommProviderChars + '-' + object.orderId;
		} else {
			object.orderId = prmOm.eCommProviderChars + '-[NULL]';
		}
		if (object.orderId) object.omNewOrders = sng.apl(object.omCurrentOrders, object.orderId, ',', 1);
		if (object.omNewOrders != object.omCurrentOrders) {
			object.isDuplicatedOrder = false;
			if (object.events != 'purchase') object.prop20 = '[ERROR] events is not equal to "purchase"';
			object.offerId = kaspersky.offerId || kaspersky.offerid || '';
			object.paymentMethod = kaspersky.paymentMethod || kaspersky.paymentmethod || '[NULL]';
		} else {
			object.isOrder = false;
			object.cartId = '';
			object.isDuplicatedOrder = true;
			object.events = '';
			object.orderId = '';
			object.paymentMethod = '';
			object.products = '';
			object.offerId = '';
			object.couponCode = '';
			object.zip = '';
			object.state = '';
		}
	} else {
		object.isOrder = false;
	}
	
	if (prmOm.pn == 'dr' || prmOm.pn == 'nw') {
		object.siteLocale = object.siteLocale || object.locale.replace('_', '-') || '[NULL]'; // TODO Legacy
	} else if (prmOm.pn == 'av' || prmOm.pn == 'aw') {
		object.siteLocale = object.siteLocale || object.locale || '[NULL]'; // TODO Legacy;
	} else if (prmOm.pn == 'as') {
		object.siteLocale = object.locale || '[NULL]'; // TODO Legacy;
	} else {
		object.siteLocale = object.siteLocale || '[NULL]';
	}
	
	if (prmOm.isECommProvider) {
		object.themeId = object.themeId || '[NULL]';
	}
	
	// Products
	
	if (object.productsString) {
		// FIX FOR OLD IMPLEMENTATIONS
		object.productsString = object.productsString.replace(' ', '');
		productsArrayParsed = object.productsString.split(',');
		for (var i = 0; i < productsArrayParsed.length; i++) {
			productsOnlyArray.push(productsArrayParsed[i].replace(/^[^;]*;([^;]+);.+$/, prmOm.eCommProviderChars + '-$1'));
			productsArrayFixed.push(productsArrayParsed[i].replace(/^([^;]*);([^;]+);(.+)$/, '$1;' + prmOm.eCommProviderChars + '-$2;$3'));
		}
		object.productsOnlyString = productsOnlyArray.join(',');
		object.productsString = productsArrayFixed.join(',');
		object.products = object.productsString;
	} else if (object.productsArray) {
		for (var i = 0; i < object.productsArray.length; i++) {
			object.productsOnlyString = ',' + object.productsArray[i].id;
			productsString += ',' + ';' + prmOm.eCommProviderChars + '-' + object.productsArray[i].id + ';' + object.productsArray[i].quantity;
			if (object.isOrder) {
				productsString += ';' + object.productsArray[i].sumWoVat + ';event58=' + object.productsArray[i].sum;
			}
		}
		object.productsOnlyString = object.productsOnlyString.substr(1);
		object.products = productsString.substr(1);
	} else {
		object.productsOnlyString = '';
		object.products = '';
	}
	
	// Get Parameters

	object.inpev = omGetQueryParam('inpev') || '';
	
	object.prevInp = decodeURIComponent(omGetQueryParam('prev-inp') || '');
	
	object.bid = decodeURIComponent(omGetQueryParam('bid') || '');
	object.aid = decodeURIComponent(omGetQueryParam('aid') || '');
	object.pid = decodeURIComponent(omGetQueryParam('pid') || '');
	
	object.gpWithSpage = (decodeURIComponent(omGetQueryParam('spage') || omGetQueryParam('ADDITIONAL_spage') || omGetQueryParam('referer6') || '')) ? true : false;
		
	tmpCampaign = omGetQueryParam('campaign') || omGetQueryParam('affiliate') || omGetQueryParam('reseller') || omGetQueryParam('typnews') || omGetQueryParam('ADDITIONAL_reseller') || omGetQueryParam('cid') || omGetQueryParam('c_id') || omGetQueryParam('referer2') || '';
		
	object.isTcidCampaign = tmpCampaign.indexOf('tcid_') == 0 ? true : false;
	
	if (tmpCampaign != '') {
		omSetCookie('omCampaign', tmpCampaign, 1000);
	}
	
	if (!object.gpWithSpage) {
		
		object.campaign = tmpCampaign;
		object.campaignArray = object.campaign.split('_');
		
		if (object.campaign == '') {
			object.kenshooProfileId = decodeURIComponent(omGetQueryParam('ksprof_id') || '');
			object.kenshooKeyword = decodeURIComponent(omGetQueryParam('ksaffcode') || '');
			object.kenshooDevice = decodeURIComponent(omGetQueryParam('ksdevice') || '');
			object.kenshooClickId = decodeURIComponent(omGetQueryParam('ksid') || '');
			object.kenshooAdId = decodeURIComponent(omGetQueryParam('kschadid') || '');
			object.kenshooChannelName = decodeURIComponent(omGetQueryParam('kschname') || '');
			if (object.kenshooProfileId != '' || object.kenshooKeyword != '' || object.kenshooDevice != '' || object.kenshooClickId != '' || object.kenshooAdId != '' || object.kenshooChannelName != '') {
				object.campaign = 'KSHOO_' + object.kenshooProfileId + '_' + object.kenshooKeyword + '_' + object.kenshooDevice + '_' + object.kenshooAdId + '_' + object.kenshooChannelName;
			}
		}
	
		object.gpAffiliate = omGetQueryParam('affiliate') || '';
		object.gpReseller = omGetQueryParam('reseller') || '';
		object.gpTypnews = omGetQueryParam('typnews') || '';
		object.gpCjPid = decodeURIComponent(omGetQueryParam('CJ_PID') || '');
		object.gpOndAffiliateId = decodeURIComponent(omGetQueryParam('ond_affiliate_id') || '');
		object.gpAvgAffiliate = decodeURIComponent(omGetQueryParam('avgaffiliate') || '');
		
		if (object.isTcidCampaign) {
			if (object.campaign.search(/tcid_(admitad|actionpay|vivnetworks|conversant)_/) == 0) {
				object.isAffiliate = true;
			}
		} else if (object.gpAffiliate == 'oND_NAM' || object.gpAffiliate == 'oND' || object.gpReseller == 'oND_NAM' || object.gpReseller == 'oND' || object.gpAffiliate.indexOf('DRaff_oND_') == 0 || object.gpReseller.indexOf('DRaff_oND_') == 0) {
			object.isAffiliate = true;
			object.affiliateName = 'oND';
			object.aid = object.gpOndAffiliateId || object.aid || '[NULL]';
			object.pid = object.pid || '[NULL]';
		} else if (object.gpReseller.indexOf('Affiliation_CJ_') == 0 || object.gpTypnews.indexOf('Affiliation_CJ_') == 0 || object.gpReseller.indexOf('DRAff_CJ_') == 0 || object.gpAffiliate.indexOf('DRAff_CJ_') == 0 || object.gpAffiliate == 'CJ_COM' || object.gpAffiliate == 'CJ_NAM' || object.gpTypnews == 'CJ_COM' || object.gpTypnews == 'CJ_NAM' || object.gpCjPid != '') {
			object.isAffiliate = true;
			object.affiliateName = 'CJ';
			object.pid = object.pid || object.gpCjPid || '[NULL]';
		} else if (object.gpAvgAffiliate != '') {
			object.isAffiliate = true;
			object.affiliateName = 'Avangate';
			object.pid = object.gpAvgAffiliate;
		} else {
			object.isAffiliate = false;
		}
		
	} else {
		object.campaign = '';
		object.isAffiliate = false;
	}

	object.gpUtmSource = decodeURIComponent(omGetQueryParam('utm_source') || '');
	object.gpUtmMedium = decodeURIComponent(omGetQueryParam('utm_medium') || '');
	object.gpUtmCampaign = decodeURIComponent(omGetQueryParam('utm_campaign') || '');
	object.gpUtmTerm = decodeURIComponent(omGetQueryParam('utm_term') || '');
	object.gpUtmContent = decodeURIComponent(omGetQueryParam('utm_content') || '');
	
	if (object.gpUtmSource || object.gpUtmMedium || object.gpUtmCampaign || object.gpUtmTerm || object.gpUtmContent) {
		object.hasUtm = true;
		object.gpUtmSource = object.gpUtmSource || '[NULL]';
		object.gpUtmMedium = object.gpUtmMedium || '[NULL]';
		object.gpUtmCampaign = object.gpUtmCampaign || '[NULL]';
		object.gpUtmTerm = object.gpUtmTerm || '[NULL]';
		object.gpUtmContent = object.gpUtmContent || '[NULL]';
	} else {
		object.hasUtm = false;
	}
	
	object.croSegmentStr = decodeURIComponent(object.croSegment1 || omGetQueryParam('klab1') || '') + ':' + decodeURIComponent(object.croSegment2 || omGetQueryParam('klab2') || '') + ':' + decodeURIComponent(object.croSegment3 || omGetQueryParam('klab3') || '') + ':' + decodeURIComponent(object.croSegment4 || omGetQueryParam('klab4') || '') + ':' + decodeURIComponent(object.croSegment5 || omGetQueryParam('klab5') || '');
	
	// LRC
	
	if (kaspersky.hotfixLrcProxy == 1 && kaspersky.verdictString == '' && kaspersky.serialNumber != '') {
		object.isLrcOrAtt = true;
		object.verdict = '[NULL]';
		object.prop20 = 'hotfixLrcProxy';
		object.verdictSite = 'LRC';
	} else if (kaspersky.hotfixLrcProxy == 1 && kaspersky.verdictString != '') {
		object.isLrcOrAtt = true;
		var verdictUsaArray = /^([^_]+)_([^_]+)_([^_]+)_([^_]+)_([^_]+)_([0-9]+)[^_]+_([0-9]+)[^_]+_([^_]+)$/ig.exec(kaspersky.verdictString);
		object.verdictRegion = verdictUsaArray[1];
		object.verdictSite = verdictUsaArray[2];
		if (verdictUsaArray[4].indexOf('Undefined') != -1) {
			object.verdictPartner = '[NULL]';
		} else {
			object.verdictPartner = verdictUsaArray[4];
		}
		if (verdictUsaArray[3].indexOf('Undefined') != -1) {
			object.verdictChannel = '[NULL]';
		} else {
			object.verdictChannel = verdictUsaArray[3];
		}
		if (verdictUsaArray[5].indexOf('Undefined') != -1) {
			object.verdictLicenseProduct = '[NULL]';
		} else {
			object.verdictLicenseProduct = verdictUsaArray[5];
		}
		object.verdictDevices = verdictUsaArray[6];
		object.verdictTerm = verdictUsaArray[7];
		object.verdictSourceCase = (decodeURIComponent(omGetQueryParam('uni') || '') == '') ? 'REGULAR' : 'UNINSTALL';
		object.verdictLicenseStatus = verdictUsaArray[8].toUpperCase();
		object.eCommProvider = 'Digital River';
		object.serialNumber = object.serialNumber || omGetQueryParam('serial') || '[NULL]';
		object.serialNumber = object.serialNumber.toUpperCase() || '[NULL]';
		object.verdict = (object.verdictRegion + '_' + object.verdictSite + '_' + object.verdictPartner + '_' + object.verdictChannel + '_' + object.verdictLicenseProduct + '_' + object.verdictDevices + '_' + object.verdictTerm + '_' + object.verdictLicenseStatus + '_' + object.verdictSourceCase).toUpperCase();
		object.prop20 = 'hotfixLrcProxy';
	} else if (object.verdictLicenseProduct && object.verdictLicenseProduct != '' && object.verdictLicenseProduct != '[NULL]') {
		object.isLrcOrAtt = true;
		object.serialNumber = object.serialNumber || omGetQueryParam('serial') || '[NULL]';
		object.serialNumber = object.serialNumber.toUpperCase() || '[NULL]';
		if (object.verdictLicenseType.toUpperCase() != 'TRIAL' && object.verdictLicenseProduct.search(/^.+_T$/i) == -1) {
        	object.verdictSite = kaspersky.verdictSite || 'LRC';
		} else {
			object.verdictSite = 'ATT';
		}
		object.verdictPartNumber = kaspersky.verdictPartNumber || '[NULL]';
		if (typeof kaspersky.verdictRegion != 'undefined' && kaspersky.verdictRegion != '' && kaspersky.verdictRegion != '[NULL]') {
			object.verdictRegion = kaspersky.verdictRegion;
			object.prop20 = object.prop20 + '[verdictRegion exists]';
		} else if (object.siteLocale == 'en-global') {
			object.verdictRegion = 'GL';
		} else if (object.siteLocale == 'ru-ru') {
			object.verdictRegion = 'RU';
		} else if (object.siteLocale == 'en-us') {
			object.verdictRegion = 'US';
		} else if (object.siteLocale == 'en-gb') {
			object.verdictRegion = 'UK';
		} else if (object.siteLocale == 'pt-br') {
			object.verdictRegion = 'BR';
		} else if (object.siteLocale == 'fr-fr') {
			object.verdictRegion = 'FR';
		} else if (object.siteLocale == 'de-de') {
			object.verdictRegion = 'DE';
		} else if (object.siteLocale == 'it-it') {
			object.verdictRegion = 'IT';
		} else if (object.siteLocale == 'es-es') {
			object.verdictRegion = 'ES';
		} else if (object.siteLocale == 'nl-nl') {
			object.verdictRegion = 'NL';
		} else if (object.siteLocale == 'en-au') {
			object.verdictRegion = 'AU';
		} else if (object.siteLocale == 'en-ae') {
			object.verdictRegion = 'ME';
		} else if (object.siteLocale == 'ar-ae') {
			object.verdictRegion = 'ME';
		} else if (object.siteLocale == 'ja-jp') {
			object.verdictRegion = 'JP';
		} else if (object.siteLocale == 'en-in') {
			object.verdictRegion = 'IN';
		} else if (object.siteLocale == 'en-za') {
			object.verdictRegion = 'ZA';
		} else if (object.siteLocale == 'zh-cn') {
			object.verdictRegion = 'CN';
		} else if (object.siteLocale == 'tr-tr') {
			object.verdictRegion = 'TR';
		} else if (object.siteLocale == 'es-mx') {
			object.verdictRegion = 'LA';
		} else if (object.siteLocale == 'sv-se') {
			object.verdictRegion = 'SE';
		} else if (object.siteLocale == 'da-dk') {
			object.verdictRegion = 'DK';
		} else if (object.siteLocale == 'nb-no') {
			object.verdictRegion = 'NO';
		} else if (object.siteLocale == 'pl-pl') {
			object.verdictRegion = 'PL';
		} else {
			object.verdictRegion = '[NULL]';
		}
		object.verdictRegion = object.verdictRegion || '[NULL]';
		object.verdictChannel = kaspersky.verdictChannel || '[NULL]';
		// if (object.verdictChannel != 'Online' && object.verdictChannel != 'Retail') object.verdictChannel = '[NULL]';
		object.verdictPartner = kaspersky.verdictPartner || kaspersky.verdictPartnerId || '[NULL]';
		object.verdictLicenseProduct = kaspersky.verdictLicenseProduct.split('_')[0] || '[NULL]'; // TODO Validate
		object.verdictDevices = kaspersky.verdictDevices || '[NULL]';
		object.verdictTerm = kaspersky.verdictTerm === 0 ? 0 : (kaspersky.verdictTerm || '[NULL]');
		object.verdictSourceCase = (decodeURIComponent(omGetQueryParam('uni') || '') == '') ? 'REGULAR' : 'UNINSTALL';
        if (kaspersky.verdictLicenseStatus == true) {
			object.verdictLicenseStatus = 'ACTIVE';
		} else if (kaspersky.verdictLicenseStatus == false) {
			object.verdictLicenseStatus = 'EXPIRED';
		}
		object.verdictLicenseStatus = object.verdictLicenseStatus || '[NULL]';
		object.verdict = (object.verdictRegion + '_' + object.verdictSite + '_' + object.verdictPartner + '_' + object.verdictChannel + '_' + object.verdictLicenseProduct + '_' + object.verdictDevices + '_' + object.verdictTerm + '_' + object.verdictLicenseStatus + '_' + object.verdictSourceCase).toUpperCase();
    }
	
	// Other Legacy & Hotfixes
	
	object.eVar37 = window.kaspersky_testid || kaspersky.eVar37 || '';
	
	if (prmOm.pn == 'pp' || prmOm.pn == 'ap') {
		object.siteRegion = object.siteRegion || '[NULL]';
	}
	
	return object;
	
}
	
function omSetOmnitureParameters(tmpOm, instanceType, tmpContext) {
		
	sng.linkTrackVars = ''; // HOTFIX
	if (tmpContext._isProxying) tmpOm.debugTrace = 'sng.t Proxied > ' + tmpOm.debugTrace; // HOTFIX Proxying
	
	tmpOm.currencyCode = tmpContext.currencyCode;
		
	tmpOm.pageNameReal = tmpOm.trackPageViewPageName || tmpContext.pageName;
	// HOTFIX
	if (prmOm.pn == 'dr' || prmOm.pn == 'av' || prmOm.pn == 'nw') {
		if (kaspersky.ipp == 1 || kaspersky.sectiontype == 'IPP' || kaspersky.sectionType == 'IPP' || kaspersky.sectiontype == 'ipp' || kaspersky.sectionType == 'ipp') {
			tmpOm.pageNameReal = 'IPP > ' + tmpOm.pageNameReal;
		} else {
			if ((prmOm.pn == 'dr' && kaspersky.account != 'kasper' && kaspersky.account != 'kasperin') || prmOm.pn == 'av') tmpOm.pageNameReal = 'Shopping Cart > ' + tmpOm.pageNameReal;
		}
		if (tmpOm.pageNameReal == 'ThreePgCheckoutAddressPaymentInfoPage') tmpOm.pageNameReal = 'Shopping Cart > Billing Details';
		if (kaspersky.sectiontype && kaspersky.sectiontype == 'marketplace') {
			tmpOm.pageNameReal = 'Private Store > '+ tmpOm.pageNameReal.replace(/([a-z])([A-Z])/g, '$1 $2');
		}
		if (prmOm.pn == 'dr' && kaspersky.account != 'kasper' && kaspersky.account != 'kasperin') tmpOm.pageNameReal = omAddSpaces(tmpOm.pageNameReal);
	}
	tmpOm.pageNameReal = tmpOm.pageNameReal.replace('Shopping Cart > Shopping Cart > ', 'Shopping Cart > ');
	tmpOm.pageNameReal = tmpOm.pageNameReal.replace('Shopping Cart > IPP > ', 'IPP > ');
	// /HOTFIX
	if ((tmpOm.pageNameReal.indexOf('Error') != -1 && tmpOm.pageNameReal.indexOf('404') != -1) || tmpContext.pageType == 'errorPage' || tmpContext.errorCode == 404) {
		tmpOm.pageName = '';
		tmpOm.pageType = 'errorPage';
		tmpOm.pageNameReal = (tmpOm.pageNameReal != '[NULL]') ? tmpOm.pageNameReal : 'Error Pages > 404';
	} else if (tmpContext.errorCode) {
		tmpOm.pageNameReal = 'Error Pages > ' + tmpContext.errorCode;
	} else {
		tmpOm.pageName = tmpOm.pageNameReal;
	}
	tmpOm.pageNameArray = tmpOm.pageNameReal.split(' > ');
	tmpOm.channel = tmpOm.pageNameArray[0];
	
	tmpOm.pageURL = document.location.href;
	if (/o|e|d/.test(instanceType)) {
		// Current instance is sng.tl
		if (tmpOm.isSalePage) tmpOm.eVar59 = tmpOm.pageNameReal;
		tmpOm.instanceType = instanceType;
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'sng.tl', ' > ', 0);
	} else if (instanceType == 'p') {
		// Current instance is sng.t or Click Map (not in use)
		tmpOm.products = tmpContext.products || '';
		if (tmpOm.pageURL.toLowerCase() != prmOm.prevUrl) {
			tmpOm.referrer = prmOm.prevUrl || tmpContext.referrer || document.referrer;
			prmOm.prevUrl = tmpOm.pageURL.toLowerCase();
		} else {
			tmpOm.referrer = tmpContext.referrer || document.referrer;
		}
		tmpOm.campaign = tmpContext.campaign;
		tmpOm.prop5 = tmpContext.searchQuery;
		tmpOm.prop6 = tmpContext.searchTotalResults;
		if (tmpContext.isLrcOrAtt && tmpContext.verdictSite == 'LRC') {
			tmpOm.prop14 = tmpContext.verdict;
			tmpOm.prop15 = tmpContext.serialNumber;
			tmpOm.prop16 = 'D=c14+": "+c15';
		}
		if (tmpOm.campaign) tmpOm.prop17 = 'D=v0';
		if (tmpContext.isLrcOrAtt && tmpContext.verdictSite == 'ATT') {
			tmpOm.prop55 = tmpContext.verdict;
		}
		tmpOm.eVar4 = omGetQueryParam('icid');
		if (tmpOm.prop5) tmpOm.eVar5 = 'D=c5';
		tmpOm.eVar8 = omGetQueryParam('bid') || '';
		if (tmpContext.isAffiliate) {
			if (tmpContext.isTcidCampaign) {
				tmpOm.eVar13 = 'D=v0';
			} else {
				tmpOm.eVar13 = '{"af":' + tmpContext.affiliateName + '}';
				if (tmpContext.pid) tmpOm.eVar13 = tmpOm.eVar13 + '{"pid":' + tmpContext.pid + '}';
				if (tmpContext.aid) tmpOm.eVar13 = tmpOm.eVar13 + '{"aid":' + tmpContext.aid + '}';
			}
		}
		if (tmpContext.isLrcOrAtt && tmpContext.verdictSite == 'LRC') {
			tmpOm.eVar14 = 'D=c14';
			tmpOm.eVar15 = 'D=c15';
			tmpOm.eVar16 = 'D=c14+": "+c15';
		}
		if (tmpOm.prop12) tmpOm.eVar18 = 'D=c12';
		if (!tmpOm.gpHasSpage) {
			tmpOm.eVar23 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['aclid']) || omGetQueryParam('aclid') || '');
			tmpOm.eVar24 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acregion']) || omGetQueryParam('acregion') || '');
			tmpOm.eVar25 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acaid']) || omGetQueryParam('acaid') || '');
			tmpOm.eVar26 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acipmccid']) || omGetQueryParam('acipmccid') || '');
			tmpOm.eVar27 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acaiid']) || omGetQueryParam('acaiid') || '');
		}
		tmpOm.eVar35 = omRemoveUrlParameter(omRemoveUrlParameter(decodeURIComponent(tmpOm.referrer), '_ga'), 'mkt_tok'); // Due to filtering Referrer by internal filters
		tmpOm.eVar44 = 'D=v3';
		// tmpOm.eVar49
		// tmpOm.eVar50
		if (tmpContext.isLrcOrAtt && tmpContext.verdictSite == 'ATT') {
			tmpOm.eVar55 = 'D=c55';
		}
		tmpOm.eVar64 = tmpContext.hmcTool;
		if (typeof ClickTaleGetUID == 'function') {
			tmpOm.eVar60 = ClickTaleGetUID();
		}
		tmpOm.eVar67 = tmpContext.microStore;
		if (!tmpOm.gpHasSpage) {
			tmpOm.eVar69 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acmid']) || omGetQueryParam('acmid') || '');
			tmpOm.eVar70 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acbid']) || omGetQueryParam('acbid') || '');
		}
		tmpOm.eVar71 = 'v1:Page View:[NULL]';
		if (tmpOm.campaign) tmpOm.eVar73 = 'D=v0';
		if (tmpOm.campaign) tmpOm.eVar74 = 'D=v0';
		if (tmpContext.hasUtm) tmpOm.eVar86 = 'v1:' + tmpContext.gpUtmSource + ':' + tmpContext.gpUtmMedium + ':' + tmpContext.gpUtmCampaign + ':' + tmpContext.gpUtmTerm + ':' + tmpContext.gpUtmContent;
		tmpOm.instanceType = instanceType;
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'sng.t', ' > ', 0);
		tmpOm = omSetInp(tmpOm);
		
		// transmit data to AC
		
		if (tmpContext.linkToCart) {
			
			var productsData = {
				linkTocart: tmpContext.linkToCart,
				locale: tmpContext.siteLocale,
				products: omPrepareProductsForTriggers(tmpContext.productsView),
			};
			
			var productsDataStr = JSON.stringify(productsData).match(/.{1,230}/g);
			omCutDataToEvars(tmpOm, 91, 16, productsDataStr);
		}
		// events
		sng.events = tmpContext.events;
		if (prmOm.pn != 'dr') {
			sng.events = sng.getCartOpen('s_scOpen');
		}
		tmpOm.events = sng.resetGetCartOpen('s_scOpen');
		sng.events = '';
		if (tmpContext.orderId && tmpContext.omIframeSender != 'Omniture') { // Exclude commercial data from iFrame instances due to allocating revenue to each hit so multiplying it
			tmpOm.eVar2 = tmpContext.paymentMethod;
			tmpOm.eVar12 = tmpContext.orderId;
			tmpOm.eVar53 = tmpContext.couponCode;
			tmpOm.eVar54 = tmpContext.offerId;
			tmpOm.eVar85 = tmpContext.currencyCode;
			tmpOm.state = tmpContext.state;
			tmpOm.zip = tmpContext.zip;
			tmpOm.events = sng.apl(tmpOm.events, 'event58', ',', 1);
		} else if (tmpContext.orderId && tmpContext.omIframeSender == 'Omniture') {
			tmpOm.events = '';
			tmpOm.eVar2 = '';
			tmpOm.eVar12 = '';
			tmpOm.eVar53 = '';
			tmpOm.eVar54 = '';
			tmpOm.eVar85 = '';
			tmpOm.state = '';
			tmpOm.zip = '';
		}
	} else {
		tmpOm.instanceType = '[NULL]';
	}

	tmpOm.server = window.location.hostname;
	if (tmpContext.cartId) tmpOm.prop1 = tmpContext.cartId;
	// tmpOm.prop20
	tmpOm.prop29 = 'v1:' + prmOm.sCodeName + ':' + tmpOm.debugTrace + ':' + tmpOm.instanceType;
	tmpOm.prop30 = 'v1:' + prmOm.sCodeVersion + ':' + prmOm.sCodeBuild + ':' + prmOm.platformName + ':' + tmpContext.platformVersion;
	tmpOm.prop31 = removeHashFromString(omRemoveAllUrlParameters(document.location.href));
	tmpOm.prop37 = tmpOm.eVar37 || tmpContext.eVar37;
	tmpOm.prop47 = prmOm.siteType;
	if (prmOm.isECommProvider) {
		tmpOm.prop48 = 'v1:' + prmOm.eCommProvider + ':' + tmpContext.account + ':' + tmpContext.themeId;
	}
	if (tmpOm.pageNameArray[0] == 'Landing Pages' || (tmpOm.pageNameArray[0] == 'Other Pages' && tmpOm.pageNameArray[1] == 'Custom HTML')) {
		tmpOm.prop51 = 'Landing Pages'; // TODO Hotifx
	} else {
		tmpOm.prop51 = prmOm.siteClass;
	}
	tmpOm.prop56 = tmpContext.pageLocale;
	if (prmOm.pn == 'pp' || prmOm.pn == 'ap' || prmOm.pn == 'ea') {
		tmpOm.prop57 = tmpContext.siteRegion || '[NULL]';
	} else if (prmOm.pn == 'ng' || prmOm.pn == 'bl' || prmOm.pn == 'ms' || prmOm.pn == 'og' || prmOm.pn == 'po' || prmOm.pn == 'mi' || prmOm.pn == 'pc' || prmOm.pn == 'ma' || prmOm.pn == 'kb' || prmOm.pn == 'ot') {
		tmpOm.prop57 = tmpContext.siteLocale;
	} else if (prmOm.isECommProvider || prmOm.pn == 'aw') {
		tmpOm.prop57 = tmpContext.siteLocale + ':' + tmpContext.account;
	} else {
		tmpOm.prop57 = tmpContext.siteLocale || '[NULL]';
	}
	tmpOm.prop58 = document.title;
	if (prmOm.pn == 'pp' || prmOm.pn == 'ap') tmpOm.prop59 = tmpContext.partnerId;
	if (prmOm.pn == 'dr' && tmpContext.myKasperskyId) tmpOm.prop75 = tmpContext.myKasperskyId;
	if (tmpContext.cartId) tmpOm.eVar1 = 'D=c1';
	tmpOm.eVar3 = tmpOm.pageNameReal;
	tmpOm.eVar9 = omRemoveUrlParameter(omRemoveUrlParameter(document.location.href, '_ga'), 'mkt_tok');
	if (tmpOm.prop37) tmpOm.eVar37 = 'D=c37';
	tmpOm.eVar45 = tmpContext.prevInp;
	tmpOm.eVar47 = 'D=c47';
	if (prmOm.isECommProvider) {
		tmpOm.eVar48 = 'D=c48';
	}
	tmpOm.eVar57 = 'D=c57';
	// TODO tmpOm.eVar72
	if ((prmOm.pn != 'pp' || prmOm.pn == 'ap') && tmpContext.myKasperskyId) tmpOm.eVar75 = 'D=c75';
	tmpOm.eVar77 = tmpOm.customProperties;
	// tmpOm.eVar78
	tmpOm.list2 = tmpOm.eVar7 || tmpContext.productsOnlyString || tmpContext.productName || tmpOm.productName;
	if (tmpContext.croSegmentStr != '::::') tmpOm.eVar79 = 'v1:' + tmpContext.croSegmentStr;
	
	if (tmpContext.inpev == 'inst') {
		tmpOm.events = sng.apl(tmpOm.events, 'event26', ',', 1);
	} else if (tmpContext.inpev == 'uninst') {
		tmpOm.events = sng.apl(tmpOm.events, 'event27', ',', 1);
	}
	
	/*
	if (instanceType == 'p') {
		tmpOm.prop20 = tmpOm.prop20 || '';
		// tmpOm.prop20 = '"t3":' + prmOm.jsInitStartTime + ',"t4":' + (prmOm.jsInitEndTime - prmOm.jsInitStartTime) + ',"t5":' + tmpOm.trackPageViewStartTime + ',"t6":' + (tmpOm.trackPageViewStartTime - prmOm.jsInitStartTime);
		if (typeof tmpOm.notSentJson != 'undefined') {
			tmpOm.prop20 = sng.apl(tmpOm.prop20, prmOm.notSentJson, ',', 1);
			console.log('OMNITURE: ' + tmpOm.notSentJson);
			omRemoveCookie('omNotSentJson');
		}
		if (typeof prmOm.notFiredTrackPageViewJson != 'undefined') {
			tmpOm.prop20 = sng.apl(tmpOm.prop20, prmOm.notFiredTrackPageViewJson, ',', 1);
			console.log('OMNITURE: ' + prmOm.notFiredTrackPageViewJson);
			omRemoveCookie('omNotFiredTrackPageView');
		}
		if (tmpOm.prop20) tmpOm.prop20 = '{' + tmpOm.prop20 + '}';
	}
	*/
	
	tmpOm.prop20 = kaspersky.isDuplicatedOrder + ':' + tmpContext.timestamp;
	
	if (window.dataLayer && window.dataLayer[0]) {
		tmpOm.prop20 = window.dataLayer[0].site_region + ':' + window.dataLayer[0].site_locale + ':' + window.dataLayer[0].site_id + ':' + window.dataLayer[0].site_cms + ':' + window.dataLayer[0].page_type + ':' + window.dataLayer[0].page_name;
	} else {
		tmpOm.prop20 = '[NO DATALAYER]';
	}
	
	return tmpOm;
	
}

/* Plugins */

function omAddSpaces(inputStr) {
	var previousChar = '';
	var currentChar = '';
	var resultStr = '';
	for (var i = 0; i < inputStr.length; i++) {
		currentChar = inputStr.charAt(i);
		if (previousChar != '' && currentChar == currentChar.toUpperCase() && previousChar != previousChar.toUpperCase()) {
			resultStr = resultStr + ' ' + currentChar;
		} else if (previousChar != '' && currentChar == '_') {
			resultStr = resultStr + ' ' + currentChar;
		} else {
			resultStr = resultStr + currentChar;
		}
	}
	return resultStr;
}

function omChooseCookieDomain() {
	var domain = document.location.hostname.replace(/^www\./i, '');
	domain = domain.replace(/^(.*)(\.kaspersky.*)$/i, '$2');
	if (domain[0] != '.') domain = '.' + domain;
	return domain;
}

function omGetAbsoluteUrl(url) {
	var origin = omGetOrigin(url) || '';
	if (!url) {
		return '';
	} else if (url.indexOf(origin) == 0) {
		return url;
	} else {
		if (url[0] != '/') url = '/' + url;
		return origin + url;
	}
}

function omGetHostName(href) {
	var l = document.createElement('a');
	l.href = href;
	return l.hostname || '';
}

function omGetOrigin(href) {
	var l = document.createElement('a');
	l.href = href;
	return l.origin || '';
}

function omGetQueryParam(param, url) {
	var paramValue = '';
	var url = url || document.location.href || '';
	var a = url.split('#')[0] || '';
	var b = a.split('?')[1] || '';
	var vars = b.split('&');
	param = param.toLowerCase();
	for (var i = 0; i < vars.length; i++) {
		var pair = vars[i].split('=');
		if (decodeURIComponent(pair[0]).toLowerCase() == param) {
			return decodeURIComponent(pair[1]);
		}
	}
}

function omReadCookie(name) {
	var nameEQ = name + '=';
	var ca = document.cookie.split(';');
	for(var i = 0; i < ca.length; i++) {
		var c = ca[i];
		while (c.charAt(0) == ' ') c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
	}
	return null;
}

function omRemoveAllUrlParameters(inputURL, inputParam) {
	var outputURL = inputURL.split('?')[0];
	if (inputParam === undefined || inputURL.indexOf('?') == -1) {
		return outputURL;
	} else {
		var param,
			params_arr = [],
			queryString = (inputURL.indexOf('?') !== -1) ? inputURL.split('?')[1] : '';
		if (queryString !== '') {
			params_arr = queryString.split('&');
			for (var i = 0; i < params_arr.length; i++) {
				param = params_arr[i].split('=')[0];
				if (param === inputParam) {
					params_arr.splice(i, 1);
					i = i - 1;
				}
			}
		}
		if (params_arr.length) {
			outputURL += "?" + params_arr.join('&');
		}
		return outputURL;
	}
}

function omRemoveAllUrlParametersForDownloads(inputURL) {
	if (omGetHostName(inputURL).search(/data\.kaspersky\.co\.jp/i) != -1) {
		return omRemoveUrlParameter(inputURL, '_ga');
	} else if (inputURL.search(prmOm.downloadHrefRegexp) != -1) {
		var outputURL = inputURL.split('?')[0];
		if (inputURL.indexOf('?') == -1) {
			return outputURL;
		} else {
			var param,
				params_arr = [],
				queryString = (inputURL.indexOf('?') !== -1) ? inputURL.split('?')[1] : '';
			if (queryString !== '') {
				params_arr = queryString.split('&');
				for (var i = 0; i < params_arr.length; i++) {
					param = params_arr[i].split('=')[0];
					if (param != 'file' && param != 'lang' && param != 'track' && param != 'program') {
						params_arr.splice(i, 1);
						i = i - 1;
					}
				}
			}
			if (params_arr.length) {
				outputURL += "?" + params_arr.join('&');
			}
			return outputURL;
		}
	} else {
		return omRemoveAllUrlParameters(inputURL);
	}
}

function omRemoveUrlParameter(url, parameter) {
	if (typeof url == 'string' && url != '') {
		var urlparts = url.split('?');   
		if (urlparts.length >= 2) {
			var prefix = encodeURIComponent(parameter)+'=';
			var pars = urlparts[1].split(/[&;]/g);
			for (var i = pars.length; i-- > 0;) {
				if (pars[i].lastIndexOf(prefix, 0) !== -1) {
					pars.splice(i, 1);
				}
			}
			url = urlparts[0] + (pars.length > 0 ? '?' + pars.join('&') : "");
			return url;
		} else {
			return url;
		}
	} else {
		return '';
	}
}

function omRemoveCookie(name) {
	omSetCookie(name, '', -1);
}
	
function omSafeParseJson(json) {
	var obj = {};
	try {
		obj = JSON.parse(json)
	} catch (e) {
		//
	}
	return obj;
}

function omSetCookie(name, value, days) {
	var expires = '';
	if (days) {
		var date = new Date();
		date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
		expires = '; expires=' + date.toGMTString();
	}
	document.cookie = name + '=' + value + expires + '; path=/; domain=' + prmOm.cookieDomain + ';';
}

function omSetInp(tmpOm) {
	var inp, inp_arr, inp_err = 0;
	if (inp = omGetQueryParam('inpkss')) {
		inp = inp.replace('%3A', ':');
		inp = inp.replace('%3a', ':'); // fix for encoded colon
		inp_arr = inp.split(':');
		if (inp_arr.length == 8) {
			//build
			if (inp_arr[0].length > 0 && inp_arr[1] && inp_arr[2] && inp_arr[3]) {
				tmpOm.eVar28 = inp_arr[0]+':'+inp_arr[1]+':'+inp_arr[2]+':'+inp_arr[3];
			} else {
				inp_err = 1;
			}
			//scenario
			if (inp_arr[4] && inp_arr[5] && inp_arr[6]) {
				tmpOm.eVar46 = inp_arr[4]+':'+inp_arr[5]+':'+inp_arr[6];
			} else {
				inp_err = 1;
			}
			//item
			if (inp_arr[7]) {
				tmpOm.eVar31 = inp_arr[7];
			}
		} else {
			inp_err = 1;
		}
		if (inp_err) {
			tmpOm.prop20 = '[ERROR] inpkss = '+inp;
		}
	} else if (inp = omGetQueryParam('inp')) {
		inp = inp.replace('%3A', ':'); // Fix
		inp = inp.replace('%3a', ':'); // Fix
		inp = inp.replace(':0:0:0:0::', ':0:0:0:0:0:'); // Fix for v2014
		if (inp.substring(inp.length - 3) == 'cwd') { // Fix for cwd
			inp = inp.replace('::', ':0:');
		}
		inp_arr = inp.split(':');
		if (inp_arr.length == 10 || (inp_arr.length == 9 && inp.substring(inp.length-1) == ':')) {
			//b
			if ( inp_arr[0].length > 0 && inp_arr[1] && inp_arr[2] && inp_arr[3] ) {
				tmpOm.eVar28 = inp_arr[0]+':'+inp_arr[1]+':'+inp_arr[2]+':'+inp_arr[3];
			} else {
				inp_err = 'b';
			}
			//l
			if (inp_arr[4].length > 0 && inp_arr[5].length > 0 && inp_arr[6].length > 0 && inp_arr[7].length > 0 && inp_arr[8].length > 0) {
				tmpOm.eVar32 = inp_arr[4]+':'+inp_arr[5]+':'+inp_arr[6]+':'+inp_arr[7]+':'+inp_arr[8];
			} else {
				inp_err = 'l';
			}
			//i
			if (inp_arr[9]) {
				tmpOm.eVar31 = inp_arr[9].replace(/\([^()]+\)/g,'()');
			}
		} else {
			inp_err = 1;
		}
		if (inp_err) {
			tmpOm.prop20 = '[ERROR] inp = ' + inp + (inp_err == 1 ? '' : ' | ' + inp_err);
		}
	}
	return tmpOm;
}

function removeHashFromString(str) {
	str = str.split('#')[0];
	return str;
}

// GTM dataLayer transmitter
function omTransmitToDataLayer(eventName, category, href) {
	var dataLayer = window.dataLayer || [];
	var href = href || '';
	if (dataLayer) {
		var eventObject = {
			eventValue: undefined,
			eventNonInteract: 0
		};
		eventObject.event = eventName;
		eventObject.category = category;
		if (eventName == 'email_click') {
			eventObject.action = href.replace(/^mailto\:/i, '');
			eventObject.label = document.URL;
		}
		if (eventName == 'phone_click') {
			eventObject.action = 'click';
			eventObject.label = href.replace(/^tel\:/i, '');
		}
		if (eventName == 'download_click') {
			var filetypes = /\.(zip|exe|dmg|pdf|doc.*|xls.*|ppt.*|mp3|txt|rar|wma|mov|avi|wmv|flv|wav|iso)$/i;
			var match_file_path = /track=trial|track=pu|\/files\/|\/downloads\/purchase\/|store\/apps\/details/i;
			var file_paths = [/\/files/i,/\/downloads\/purchase/i,/store\/apps\/details/i];
			var file_path_types = ['Path:Files','Path:Downloads','Path:Google Play Store'];
			
			if (href.match(filetypes)) {
				var extension = (/[.]/.exec(href)) ? /[^.]+$/.exec(href) : undefined;
				eventObject.action = extension[0];
			} else if (href.match(match_file_path)) {
				for (i = 0; i < file_paths.length; i++) {
					if(href.match(file_paths[i])) {
						eventObject.action = file_path_types[i];
					}
				}
			} else {
				eventObject.action = href.slice(-3);
			}
			
			eventObject.label = href.replace(/ /g,'-');
		}
		if (eventName == 'outbound_click') {
			var href_short_list = href.split('?')[0].split('/').reverse();
			var href_short = 'other';
			for (i = 0; i < href_short_list.length; i++) {
				if (href_short_list[i].length > 0) {
					href_short = href_short_list[i];
					break;
				}
			}
			eventObject.action = href_short;
			eventObject.label = href.replace(/^https?\:\/\//i, '');
		}
		dataLayer.push(eventObject);
	}
}

function omGetProductsString(obj, products, eventType) {
	var productsArr = [];
	var productsOnlyId = [];
	var product;
	for (var i = 0; i < products.length; i++) {
		product = prmOm.eCommProviderChars + '-' + products[i].id + ';' + products[i].quantity;
		if (eventType == 'purchase') {
				product += ';' + products[i].sumWoVat + ';event58=' + products[i].sum;
		};
		productsArr.push(product);
		productsOnlyId.push(products[i].id);
	};
	obj.products = ';' + productsArr.join(';');
	obj.productsOnlyString  = productsOnlyId.join(',');
}

// new function
function omCutDataToEvars(tmpOm, N, count, data) {
	if (data.length > count) {
		return;
	};
	var value = '';
	for (i = 0; i < count; i++) {
		if (i >= data.length) {
			value = '[NULL]';
		} else {
			value = data[i];
		}
		tmpOm['eVar' + String(N+i)] = value;
	};
}

// new function
function omPrepareProductsForTriggers(products) {
	var preparedProducts = [];

	for (i = 0; i < products.length; i++) {
		var item = {};
		item.name = products[i].itemName;
		item.intName = products[i].itemInternalName;
		item.price = products[i].price;
		item.discountPrice = products[i].discountedPrice;
		item.formattedPrice = products[i].formattedPrice;
		item.licenseType = products[i].licenseType;
		preparedProducts.push(item);
	};

	return preparedProducts;
}

/* Handlers */

if (window.addEventListener) {
	window.addEventListener('click', function(e) {
		omHandleClick(e, 'click');
	}, true);
	window.addEventListener('contextmenu', function(e) {
		omHandleClick(e, 'contextmenu');
	}, true);
	window.addEventListener('message', function(e) {
		omHandleMessage(e);
	}, true);
} else if (window.attachEvent) {
	window.attachEvent('onclick', function(e) {
		omHandleClick(e, 'click');
	});
	window.attachEvent('oncontextmenu', function(e) {
		omHandleClick(e, 'contextmenu');
	});
	window.attachEvent('onmessage', function(e) {
		omHandleMessage(e);
	});
}

function omHandleClick(e, clickType) {
	var tmpOm = {};
	var objEvent = e || event || window.event;
	var target = objEvent.target || objEvent.srcElement;
	var elementNode;
	var saleButtonUrl;
	var saleButtonName;
	var saleButtonDetected = false;
	var ctaHref;
	var ctaName;
	var ctaDetected = false;
	var download = {
		detected: false
	};
	var exitDetected = false;
	var exitHref;
	var exitHost;
	var mailSendDetected = false;
	var phoneCallDetected = false;
	var bubbling;
	if (target.nodeName == 'HTML') {
		bubbling = false;
	} else {
		bubbling = true;
	}
	while (bubbling && target) {
		if (saleButtonDetected == false) {
			saleButtonUrl = omGetAbsoluteUrl(target.getAttribute('data-omniture-buy-url') || target.href || '');
			saleButtonName = target.getAttribute('data-omniture-sale-button-type') || '';
			if (saleButtonName || (saleButtonUrl && saleButtonUrl.search(prmOm.saleButtonRegexp) != -1)) {
				saleButtonDetected = true;
				tmpOm.dataOmnitureProductName = target.getAttribute('data-omniture-product-name') || '';
				tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'omHandleClick', ' > ', 0);
				tmpOm.isSalePage = true;
				trackSaleButton(saleButtonUrl, saleButtonName, clickType, tmpOm);
			}
		}
		if (download.detected == false) {
			elementNode = target.shadowRoot ? target.shadowRoot.querySelector('a[data-omniture-download-button-type]') : target;
			if (elementNode) {
				download.url = omGetAbsoluteUrl(elementNode.getAttribute('data-omniture-download-url') || elementNode.href || '');
				download.host = omGetHostName(download.url);
				if (download.url && download.host && (clickType == 'contextmenu' || !target.shadowRoot) && (download.host.search(prmOm.downloadRegexp) != -1 || download.url.search(prmOm.downloadHrefRegexp) != -1)) {
					download.detected = true;
					download.buttonType = elementNode.getAttribute('data-omniture-download-button-type') || '';
					tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'omHandleClick', ' > ', 0);
					tmpOm.prop20 = target.shadowRoot ? 'Is Shadow Root' : 'Is Not Shadow Root';
					trackDownload(download.url || download.shadowUrl, download.buttonType, clickType, tmpOm);
				}
			}
		}
		if (ctaDetected == false) {
			elementNode = target.shadowRoot ? target.shadowRoot && target.shadowRoot.querySelector('a[data-omniture-cta-name]') : target;
			if (elementNode) {
				ctaName = elementNode.getAttribute('data-omniture-cta-name');
				if (ctaName) {
					ctaDetected = true;
					ctaHref = target.getAttribute('href');
					tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'omHandleClick', ' > ', 0);
					trackCta(ctaHref, ctaName, clickType, tmpOm);
				}
			}
		}
		if (exitDetected == false) {
			elementNode = target.shadowRoot ? target.shadowRoot && target.shadowRoot.querySelector('a[href][class="button"]') : target;
			if (elementNode) {
				exitHref = elementNode.getAttribute('href');
				exitHost = elementNode.hostname;
				if (exitHref && exitHost && exitHost.search(prmOm.siteRegexp) == -1 && exitHref.search(/^http.*/) == 0) {
					exitDetected = true;
					tmpOm.dataOmnitureProductName = elementNode.getAttribute('data-omniture-product-name') || '';
					tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'omHandleClick', ' > ', 0);
					trackExit(exitHref, clickType, tmpOm);
				}
			}
		}
		if (mailSendDetected == false) {
			var mailHref = target.href || '';
			if (mailHref.match(/^mailto\:/i)) {
				mailSendDetected = true;
				omTransmitToDataLayer('email_click', 'email', mailHref);
			}
		}
		if (phoneCallDetected == false) {
			var phoneHref = target.href || '';
			if (phoneHref.match(/^tel\:/i)) {
				phoneCallDetected = true;
				omTransmitToDataLayer('phone_click', 'telephone', phoneHref);
			}
		}
		if (target.nodeName == 'A') {
			bubbling = false;
		} else if (target != document.body && target != document) {
			target = target.parentNode;
		} else  {
			bubbling = false;
		}
	}
}

function omHandleMessage(e) {
	var omMessage = {};
	if (typeof e.data == 'string') {
		if (typeof JSON == 'object' && typeof JSON.stringify == 'function') {
			omMessage = omSafeParseJson(e.data) || {};
		} else {
			omMessage = {};
		}
	} else {
		omMessage = e.data || {};
	}
	if (omMessage.sender == 'Omniture' && omMessage.eventKey != '') {
		var tmpOm = {};
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, omMessage.debugTrace || '[NULL]', ' > ', 0);
		tmpOm.debugTrace = sng.apl(tmpOm.debugTrace, 'omHandleMessage', ' > ', 0);
		if (omMessage.eventKey == 'trackCta') {
			trackCta(omMessage.ctaHref, omMessage.ctaName, omMessage.clickType, tmpOm, omMessage);
		} else if (omMessage.eventKey == 'trackDownload') {
			trackDownload(omMessage.downloadHref, omMessage.downloadType, omMessage.clickType, tmpOm, omMessage);
		} else if (omMessage.eventKey == 'exitHref') {
			trackExit(omMessage.exitHref, omMessage.clickType, tmpOm, omMessage);
		} else if (omMessage.eventKey == 'trackPageView') {
			trackPageView(kaspersky.pageName + ' > ' + omMessage.trackPageViewPageName, tmpOm, omMessage);
		} else if (omMessage.eventKey == 'trackRegistration') {
			trackRegistration(omMessage.type, tmpOm, omMessage);
		} else if (omMessage.eventKey == 'trackSignIn') {
			trackSignIn(omMessage.type, tmpOm, omMessage);
		}
	}
}

if (kaspersky.siteLocale && kaspersky.siteLocale.toLowerCase() == 'en-au') {

//No Custom JavaScript
/**
 * @license
 * at.js 1.7.1 | (c) Adobe Systems Incorporated | All rights reserved
 * zepto.js | (c) 2010-2016 Thomas Fuchs | zeptojs.com/license
*/
window.adobe=window.adobe||{},window.adobe.target=function(){"use strict";function n(){}function t(n){if(null===n||void 0===n)throw new TypeError("Object.assign cannot be called with null or undefined");return Object(n)}function e(n){return Xc.call(n)}function r(n){return e(n)}function i(n){var t=void 0===n?"undefined":Yc(n);return null!=n&&("object"===t||"function"===t)}function o(n){return!!i(n)&&r(n)===Qc}function u(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return o(n)?setTimeout(n,Number(t)||0):-1}function c(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1;-1!==n&&clearTimeout(n)}function a(n){return null==n}function f(n){return n}function s(n){return o(n)?n:f}function l(n){return a(n)?[]:Object.keys(n)}function d(n,t){return a(t)?[]:(na(t)?ra:ia)(s(n),t)}function h(n){return n&&n.length?n[0]:void 0}function p(n){return a(n)?[]:[].concat.apply([],n)}function v(n){for(var t=this,e=n?n.length:0,r=e;r-=1;)if(!o(n[r]))throw new TypeError("Expected a function");return function(){for(var r=arguments.length,i=Array(r),o=0;o<r;o++)i[o]=arguments[o];for(var u=0,c=e?n[u].apply(t,i):i[0];(u+=1)<e;)c=n[u].call(t,c);return c}}function m(n,t){if(!a(t)){(na(t)?ta:ea)(s(n),t)}}function g(n){return null!=n&&"object"===(void 0===n?"undefined":Yc(n))}function y(n){return"string"==typeof n||!na(n)&&g(n)&&r(n)===oa}function b(n){if(!y(n))return-1;for(var t=0,e=n.length,r=0;r<e;r+=1)t=(t<<5)-t+n.charCodeAt(r)&4294967295;return t}function x(n){return"number"==typeof n&&n>-1&&n%1==0&&n<=ua}function E(n){return null!=n&&x(n.length)&&!o(n)}function w(n,t){return ca(function(n){return t[n]},n)}function C(n){for(var t=0,e=n.length,r=Array(e);t<e;)r[t]=n[t],t+=1;return r}function S(n){return n.split("")}function O(n){return a(n)?[]:E(n)?y(n)?S(n):C(n):w(l(n),n)}function T(n){if(null==n)return!0;if(E(n)&&(na(n)||y(n)||o(n.splice)))return!n.length;for(var t in n)if(fa.call(n,t))return!1;return!0}function A(n){return a(n)?"":la.call(n)}function N(n){return y(n)?!A(n):T(n)}function k(n){return Object.getPrototypeOf(Object(n))}function D(n){if(!g(n)||r(n)!==da)return!1;var t=k(n);if(null===t)return!0;var e=ma.call(t,"constructor")&&t.constructor;return"function"==typeof e&&e instanceof e&&va.call(e)===ga}function j(n){return g(n)&&1===n.nodeType&&!D(n)}function I(n){return"number"==typeof n||g(n)&&r(n)===ba}function _(n,t){return a(t)?[]:(na(t)?ca:xa)(s(n),t)}function R(){}function P(){return(new Date).getTime()}function M(n,t,e){return a(e)?t:(na(e)?Ea:wa)(s(n),t,e)}function L(n){return null==n?n:Sa.call(n)}function q(n,t){return N(t)?[]:t.split(n)}function U(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $(){var n=P();return"xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g,function(t){var e=(n+U(0,16))%16|0;return n=Math.floor(n/16),("x"===t?e:3&e|8).toString(16)})}function F(n){return Ad.test(n)}function H(n){if(F(n))return n;var t=L(q(".",n)),e=t.length;return e>=3&&Nd.test(t[1])?t[2]+"."+t[1]+"."+t[0]:1===e?t[0]:t[1]+"."+t[0]}function B(n,t){n.enabled&&m(function(e){a(t[e])||(n[e]=t[e])},jd)}function V(n){var t=n.documentMode;return!t||t>=10}function z(n){var t=n.compatMode;return t&&"CSS1Compat"===t}function Z(n,t,e){var r=n.location.protocol===kd,i="";r||(i=H(n.location.hostname)),e[Nl]=i,e[rl]=z(t)&&V(t),B(e,n[hd]||{})}function G(n){Z(Oa,Ta,n);var t=Oa.location.protocol===kd;Dd=Jc({},n),Dd[vl]=n[vl]/1e3,Dd[ml]=n[ml]/1e3,Dd[Ol]="x-only"===Dd[cl],Dd[Tl]="disabled"!==Dd[cl],Dd[Al]=Dd[wl]||t?"https:":""}function K(){return Dd}function J(n,t){return t={exports:{}},n(t,t.exports),t.exports}function W(n){try{return decodeURIComponent(n)}catch(t){return n}}function X(n){try{return encodeURIComponent(n)}catch(t){return n}}function Y(n,t){return Object.prototype.hasOwnProperty.call(n,t)}function Q(n){if(Kd[n])return Kd[n];Gd.href=n;var t=Ud(Gd.href);return t.queryKey=Zd(t.query),Kd[n]=t,Kd[n]}function nn(n,t,e){return{name:n,value:t,expires:e}}function tn(n){var t=q("#",n);return T(t)||t.length<3?null:isNaN(parseInt(t[2],10))?null:nn(W(t[0]),W(t[1]),Number(t[2]))}function en(n){return N(n)?[]:q("|",n)}function rn(){var n=_(tn,en(Md(el))),t=Math.ceil(P()/1e3),e=function(n){return i(n)&&t<=n.expires};return M(function(n,t){return n[t.name]=t,n},{},d(e,n))}function on(n){var t=rn(),e=t[n];return i(e)?e.value:""}function un(n){return[X(n.name),X(n.value),n.expires].join("#")}function cn(n){return n.expires}function an(n){var t=_(cn,n);return Math.max.apply(null,t)}function fn(n,t){var e=O(n),r=Math.abs(1e3*an(e)-P()),i=_(un,e).join("|"),o=new Date(P()+r);Ld(el,i,{domain:t,expires:o})}function sn(n){var t=n.name,e=n.value,r=n.expires,i=n.domain,o=rn();o[t]=nn(t,e,Math.ceil(r+P()/1e3)),fn(o,i)}function ln(n){return ya(Md(n))}function dn(n,t){var e=n.location,r=e.search,i=Zd(r);return ya(i[t])}function hn(n,t){var e=n.referrer,r=Q(e),i=r.queryKey;return!a(i)&&ya(i[t])}function pn(n,t,e){return ln(e)||dn(n,e)||hn(t,e)}function vn(){var n=K(),t=n[Nl];Ld(xf,Ef,{domain:t});var e=Md(xf)===Ef;return qd(xf),e}function mn(){return pn(Oa,Ta,yf)}function gn(){var n=K(),t=n[rl];return n[Ol]?t&&!mn():t&&vn()&&!mn()}function yn(){return pn(Oa,Ta,gf)}function bn(){return pn(Oa,Ta,bf)}function xn(n,t){var e=n.console;return!a(e)&&o(e[t])}function En(n,t){var e=n.console;xn(n,"warn")&&e.warn.apply(e,[Wd].concat(t))}function wn(n,t){var e=n.console;xn(n,"debug")&&yn()&&e.debug.apply(e,[Wd].concat(t))}function Cn(){for(var n=arguments.length,t=Array(n),e=0;e<n;e++)t[e]=arguments[e];En(Oa,t)}function Sn(){for(var n=arguments.length,t=Array(n),e=0;e<n;e++)t[e]=arguments[e];wn(Oa,t)}function On(n){return M(function(t,e){return t[e]=n[e],t},{},Yd)}function Tn(n,t,e){var r=n[dd]||[];if(e){var i=r.push;r[ll]=Xd,r[fd]=On(t),r[sd]=[],r[ld]=[],r.push=function(n){r[ld].push(n),i.call(this,n)}}n[dd]=r}function An(n,t,e,r){if(t){var i={};i[md]=P(),n[dd][e].push(Jc(i,r))}}function Nn(){Tn(Oa,K(),yn())}function kn(n,t){An(Oa,yn(),n,t)}function Dn(){var n={};return n[_s]=!0,n}function jn(n){var t={};return t[_s]=!1,t[Ds]=n,t}function In(n){return N(n)?jn(Vf):n.length>wf?jn(zf):Dn()}function _n(n){if(!i(n))return jn(Bf);var t=n[Ps],e=In(t);return e[_s]?o(n[Rs])?o(n[Ds])?Dn():jn(Gf):jn(Zf):e}function Rn(n){if(!i(n))return jn(Bf);var t=n[Ps],e=In(t);if(!e[_s])return e;var r=n[Ms];return na(r)?Dn():jn(Kf)}function Pn(n){if(!i(n))return jn(Bf);var t=n[Ps],e=In(t);return e[_s]?Dn():e}function Mn(n,t){if(!i(n))return jn(Bf);var e=n[Ls];if(N(e))return jn(Jf);var r=q(".",e);if(!T(d(function(n){return!Cf.test(n)},r)))return jn(Wf);var u=n[qs];return!na(u)||T(u)?jn(Xf):T(d(function(n){return a(t[n])},u))?o(n[Us])?Dn():jn(Yf):jn(Qf)}function Ln(n){return new nh(n)}function qn(n){return nh.resolve(n)}function Un(n){return nh.reject(n)}function $n(n){return na(n)?nh.race(n):Un(new TypeError(th))}function Fn(n){return na(n)?nh.all(n):Un(new TypeError(th))}function Hn(n,t,e){var r=-1;return $n([n,Ln(function(n,i){r=u(function(){return i(new Error(e))},t)})]).then(function(n){return c(r),n},function(n){throw c(r),n})}function Bn(n){return o(n[Cd])&&o(n[bd])}function Vn(n,t){return!!t&&(!a(n)&&(!a(n[wd])&&Bn(n[wd])))}function zn(n,t){return n[bd](t)}function Zn(n,t){return Ln(function(e,r){n[Cd](function(){n[bd](t)?e(!0):r(new Error(eh))},!0)})}function Gn(){var n=Oa[Ed][wd];return zn(n,n[Sd][Od])}function Kn(){var n=K(),t=n[xd];return Vn(Oa[Ed],t)}function Jn(){var n=Oa[Ed][wd];return Zn(n,n[Sd][Od])}function Wn(){var n=Oa[Ed][wd];return zn(n,n[Sd][Td])}function Xn(n,t){sn({name:td,value:n,expires:t[ml],domain:t[Nl]})}function Yn(n){var t=K();t[Ol]||Xn(n,t)}function Qn(){var n=K();return n[Ol]?rh:Kn()&&!Gn()?rh:(N(on(td))&&Xn(rh,n),on(td))}function nt(n){var t=K();t[Ol]||sn({name:Ql,value:n,expires:t[vl],domain:t[Nl]})}function tt(){return K()[Ol]?"":on(Ql)}function et(n){if(N(n))return"";var t=ih.exec(n);return T(t)||2!==t.length?"":t[1]}function rt(){if(!K()[bl])return"";var n=Md(nd);return N(n)?"":n}function it(n){var t=K();if(t[bl]){var e=t[Nl],r=new Date(P()+t[xl]),i=Md(nd),o={domain:e,expires:r};if(ya(i))return void Ld(nd,i,o);var u=et(n);N(u)||Ld(nd,u,o)}}function ot(n){return n[Aa]===sf}function ut(n,t){var e=n(),r=t(),i={};return i.sessionId=e,ya(r)?(i.deviceId=r,i):i}function ct(n,t,e,r){var i=new n.CustomEvent(e,{detail:r});t.dispatchEvent(i)}function at(n){return!T(n)&&!T(d(ot,n))}function ft(){ct(Oa,Ta,oh,{type:oh})}function st(n){var t={type:uh,mbox:n.mbox,tracking:ut(Qn,tt)};ct(Oa,Ta,uh,t)}function lt(n,t){var e=n.responseTokens,r={type:ch,mbox:n.mbox,redirect:at(t),tracking:ut(Qn,tt)};T(e)||(r.responseTokens=e),ct(Oa,Ta,ch,r)}function dt(n){ct(Oa,Ta,ah,{type:ah,mbox:n.mbox,message:n.message,tracking:ut(Qn,tt)})}function ht(n){var t={type:fh,mbox:n.mbox,tracking:ut(Qn,tt)};ct(Oa,Ta,fh,t)}function pt(n){ct(Oa,Ta,sh,{type:sh,mbox:n.mbox,tracking:ut(Qn,tt)})}function vt(n){ct(Oa,Ta,lh,{type:lh,mbox:n.mbox,message:n.message,actions:n.actions,tracking:ut(Qn,tt)})}function mt(n){var t={type:dh,mbox:n.mbox,tracking:ut(Qn,tt)};ct(Oa,Ta,dh,t)}function gt(n){var t={type:hh,mbox:n.mbox,url:n.url,tracking:ut(Qn,tt)};ct(Oa,Ta,hh,t)}function yt(n){throw new Error(n)}function bt(n){var t=n[bh]||gh,e=n[xh]||yt(mh),r=n[Eh]||{},i=n[wh]||null,o=n[Ch]||!1,u=n[Sh]||3e3,c=!!a(n[Oh])||!0===n[Oh],f={};return f[bh]=t,f[xh]=e,f[Eh]=r,f[wh]=i,f[Ch]=o,f[Sh]=u,f[Oh]=c,f}function xt(n,t,e,r){return n.onload=function(){var i=1223===n.status?204:n.status;if(i<100||i>599)return r[Ds]=ph,kn(sd,r),void e(new Error(ph));var o=n.responseText,u=n.getAllResponseHeaders(),c={status:i,headers:u,response:o};r[zs]=c,kn(sd,r),t(c)},n}function Et(n,t,e){return n.onerror=function(){e[Ds]=ph,kn(sd,e),t(new Error(ph))},n}function wt(n,t,e,r){return n.timeout=t,n.ontimeout=function(){r[Ds]=vh,kn(sd,r),e(new Error(vh))},n}function Ct(n,t){return!0===t&&(n.withCredentials=t),n}function St(n,t){return m(function(t,e){m(function(t){return n.setRequestHeader(e,t)},t)},t),n}function Ot(n,t){var e={},r=bt(t),i=r[bh],o=r[xh],u=r[Eh],c=r[wh],a=r[Ch],f=r[Sh],s=r[Oh];return e[Zs]=r,Ln(function(t,r){var l=new n.XMLHttpRequest;l=xt(l,t,r,e),l=Et(l,r,e),l.open(i,o,s),l=Ct(l,a),l=St(l,u),s&&(l=wt(l,f,r,e)),l.send(c)})}function Tt(n){return Ot(Oa,n)}function At(n,t){var e=t.sessionId;return ya(e)&&n(e),t}function Nt(n,t){var e=t.tntId;return ya(e)&&n(e),t}function kt(n,t){return n(t.tntId),t}function Dt(n,t){n[dd].push(t)}function jt(n,t){var e=t.trace;return i(e)&&Dt(n,e),t}function It(n){var t=n[Ds];if(ya(t)){var e={};throw e[$s]=Ds,e[Ds]=t,e}return n}function _t(n){var t=n.message;return N(t)?kh:t}function Rt(n){var t=n.duration;return I(t)?t:Nh}function Pt(n,t,e){var r=n[Nl],i=_t(e),o=new Date(P()+Rt(e));t(Th,i,{domain:r,expires:o})}function Mt(n,t,e){var r=e.disabled;if(i(r)){var o={};throw o[$s]=Ah,o[Ds]=_t(r),Pt(n,t,r),o}return e}function Lt(n){return ya(n[kf])}function qt(n){return i(n[Nf])||na(n[Nf])}function Ut(n){return ya(n[sf])}function $t(n){return na(n[Hs])&&!T(n[Hs])}function Ft(n){return i(n[Gs])&&ya(n[Gs][Va])}function Ht(n){return a(n[kf])&&a(n[sf])&&a(n[Hs])&&a(n[Gs])}function Bt(n){return ya(n[Js])}function Vt(n){return na(n[Ks])&&!T(n[Ks])}function zt(n){if(Bt(n)){var t={};return t[Aa]=df,t[Da]=n[Js],[t]}return[]}function Zt(n){return Vt(n)?[n.html].concat(n.plugins):[n.html]}function Gt(n){var t=d(Lt,n);if(T(t))return qn([]);var e=p(_(zt,t)),r={};return r[Aa]=Ya,r[ja]=p(_(Zt,t)).join(""),qn([r].concat(e))}function Kt(n){return n[Nf]}function Jt(n){return M(function(n,t){return n.push(Kt(t)),n},[],n)}function Wt(n){var t=d(qt,n);if(T(t))return qn([]);var e={};return e[Aa]=nf,e[ja]=Jt(t),qn([e])}function Xt(n,t){return qn([n({action:sf,url:t[sf]})])}function Yt(n){return{action:af,content:n}}function Qt(n){return Vt(n)?_(Yt,n.plugins):[]}function ne(n){var t=n[Ja];if(N(t))return"";var e=Dh.exec(t);return T(e)||2!==e.length?"":e[1]}function te(n,t){var e=document.createElement($f);e.innerHTML=t;var r=e.firstElementChild;return a(r)?t:(r.id=n,r.outerHTML)}function ee(n){var t=n[ja],e=ne(n);if(N(e)||N(t))return n;var r=n[Ja];return n[Ja]=r.replace(jh,""),n[ja]=te(e,t),n}function re(n){var t=n[ka];return N(t)?n:(n[ja]="<"+Uf+" "+If+'="'+t+'" />',n)}function ie(n){var t=ee(n);if(!y(t[ja]))return Sn(cs,t),null;var e=n[Ia];return jf===e&&(n[Aa]=Qa),n}function oe(n){var t=ee(n);return y(t[ja])?t:(Sn(cs,t),null)}function ue(n){var t=ee(n);return y(t[ja])?t:(Sn(cs,t),null)}function ce(n){var t=ee(n);return y(t[ja])?t:(Sn(cs,t),null)}function ae(n){var t=ee(re(n));return y(t[ja])?t:(Sn(cs,t),null)}function fe(n){var t=ee(re(n));return y(t[ja])?t:(Sn(cs,t),null)}function se(n){return y(n[ja])?n:(Sn(cs,n),null)}function le(n){var t=n[Na],e=n[ka];return N(t)||N(e)?(Sn(as,n),null):n}function de(n){var t=n[Ga],e=n[ka];if(N(t)||N(e))return Sn(fs,n),null;var r={};return r[t]=e,n[Xa]=r,n}function he(n){var t=n[_a],e=n[Ra];if(N(t)||N(e))return Sn(ss,n),null;var r={};return r[Pa]=t,r[Ma]=e,n[Aa]=ef,n[Xa]=r,n}function pe(n){var t=Number(n[La]),e=Number(n[qa]);if(isNaN(t)||isNaN(e))return Sn(ls,n),null;var r=n[Fa],i={};return i[Ua]=t,i[$a]=e,ya(r)&&(i[Fa]=r),n[Aa]=ef,n[Xa]=i,n}function ve(n){var t=Number(n[Ha]),e=Number(n[Ba]);return isNaN(t)||isNaN(e)?(Sn(ds,n),null):n}function me(n,t){return n(t)}function ge(n){return N(n[Da])?(Sn(ps,n),null):n}function ye(n,t){switch(t[Aa]){case Ya:return ie(t);case ff:return oe(t);case vf:return ue(t);case mf:return ce(t);case hf:return ae(t);case pf:return fe(t);case af:return se(t);case tf:return le(t);case ef:return de(t);case of:return he(t);case uf:return pe(t);case cf:return t;case rf:return ve(t);case sf:return me(n,t);case lf:return ge(t);default:return null}}function be(n,t){return d(function(n){return!a(n)},_(function(t){return ye(n,t)},t))}function xe(n,t){return qn([].concat(be(n,t.actions),Qt(t)))}function Ee(n){var t=n.queryKey,e=t[Ih];if(!y(e))return t;if(N(e))return t;var r=Math.round(P()/1e3);return t[Ih]=e.replace(/\|TS=\d+/,"|TS="+r),t}function we(n,t){var e={};return m(function(n,t){a(e[t])&&(e[t]=[]),na(n)?e[t].push.apply(e[t],n):e[t].push(n)},n),m(function(n,t){a(e[t])&&(e[t]=[]),na(n)?e[t].push.apply(e[t],n):e[t].push(n)},t),e}function Ce(n,t){var e=Q(n),r=e.protocol,i=e.host,o=e.path,u=""===e.port?"":":"+e.port,c=N(e.anchor)?"":"#"+e.anchor,a=Ee(e),f=Jd(we(a,t));return r+"://"+i+u+o+(N(f)?"":"?"+f)+c}function Se(n){var t={};return m(function(n){a(t[n.type])&&(t[n.type]={}),t[n.type][n.name]=n.defaultValue},n[Fs]),t}function Oe(n){return a(n[Zs])?{}:n[Zs]}function Te(n){return-1!==n.indexOf(Ps)}function Ae(n){var t={};return a(n[Ps])?t:(m(function(n,e){Te(e)||(t[e]=n)},n[Ps]),t)}function Ne(n,t){m(function(e,r){var i=t[r];a(i)||(n[r]=i)},n)}function ke(n,t,e,r){return Ne(n,t),Ne(e,r),Jc({},n,e)}function De(n,t,e){var r={};return r[bh]=gh,r[xh]=Ce(n,t),r[Sh]=e,r}function je(n){return n>=200&&n<300||304===n}function Ie(n,t){if(!je(n[$s]))return[];var e=n[zs];if(N(e))return[];var r={};return r[Aa]=Ya,r[ja]=e,[r].concat(zt(t),Qt(t))}function _e(n,t,e,r){var i=r[Gs],o=Se(i),u=Oe(o),c=Ae(o),a=Zd(n.location.search),f=e[Fs],s=i[xh],l=ke(u,a,c,f),d=e[Sh],h=function(n){return Ie(n,r)};return t(De(s,l,d)).then(h)['catch'](function(){return[]})}function Re(n){return qn([].concat(zt(n),Qt(n)))}function Pe(n,t,e,r,i){var o=[];return m(function(i){return Ut(i)?void o.push(Xt(e,i)):$t(i)?void o.push(xe(e,i)):Ft(i)?void o.push(_e(n,t,r,i)):void(Ht(i)&&o.push(Re(i)))},i),o.concat(Gt(i),Wt(i))}function Me(n){var t=[];return m(function(n){var e=n[Bs];i(e)&&t.push(e)},n),t}function Le(n,t){m(function(n){n.id=$()},n);var e={};return e[Hs]=n,e[Bs]=t,e}function qe(n,t,e,r,i){var o=i[Ws];if(!na(o))return qn(Le([],[]));var u=Pe(n,t,e,r,o),c=Me(o),a=function(n){return Le(p(n),c)};return Fn(u).then(a)}function Ue(n,t,e){var r=e[Va];if(N(r))return Sn(hs,e),null;var i=String(e[za])===Rh,o=String(e[Za])===Rh,u={};return i&&(u=Jc({},Zd(n.location.search))),o&&(u[_h]=t()),e[Va]=Ce(r,u),e}function $e(n){return!T(n)&&2===n.length&&ya(n[0])}function Fe(n){var t=n.indexOf("=");return-1===t?[]:[n.substr(0,t),n.substr(t+1)]}function He(n,t,e,r){m(function(n,o){i(n)?(t.push(o),He(n,t,e,r),t.pop()):T(t)?e[r(o)]=n:e[r(t.concat(o).join("."))]=n},n)}function Be(n){return d(function(n,t){return ya(t)},Zd(n))}function Ve(n){var t=M(function(n,t){return n.push(Fe(t)),n},[],d(ya,n));return M(function(n,t){return n[W(A(t[0]))]=W(A(t[1])),n},{},d($e,t))}function ze(n,t){var e={};return a(t)?He(n,[],e,f):He(n,[],e,t),e}function Ze(n){if(!o(n))return{};var t=null;try{t=n()}catch(n){return{}}return a(t)?{}:na(t)?Ve(t):y(t)&&ya(t)?Be(t):i(t)?ze(t):{}}function Ge(){var n=Oa.devicePixelRatio;if(!a(n))return n;n=1;var t=Oa.screen,e=t.systemXDPI,r=t.logicalXDPI;return!a(e)&&!a(r)&&e>r&&(n=e/r),n}function Ke(){var n=Oa.screen,t=n.orientation,e=n.width,r=n.height;if(a(t))return e>r?"landscape":"portrait";if(a(t.type))return null;var i=q("-",t.type);if(T(i))return null;var o=i[0];return a(o)?null:o}function Je(){return Ph}function We(){var n=Oa.screen,t=Ta.documentElement,e={};e[Il]=t.clientHeight,e[_l]=t.clientWidth,e[Rl]=-(new Date).getTimezoneOffset(),e[Pl]=n.height,e[Ml]=n.width,e[ql]=n.colorDepth,e[Ul]=Ge();var r=Ke();a(r)||(e[Ll]=r);var i=Je();return a(i)||(e[$l]=i),e}function Xe(){return Mh}function Ye(){var n=new Date;return n.getTime()-6e4*n.getTimezoneOffset()}function Qe(){var n=K(),t=Oa.location,e={};return e[Hl]=Qn(),n[Ol]||(e[Bl]=tt()),e[Vl]=Xe(),e[zl]=$(),e[Zl]=n[ll],e[Gl]=Lh,e[Kl]=Ye(),e[Jl]=t.hostname,e[Wl]=t.href,e[Xl]=Ta.referrer,n[Tl]&&(e[Yl]=n[cl]),Lh+=1,e}function nr(n){return Jc({},n,Ze(Oa.targetPageParamsAll))}function tr(n){return Jc({},n,Ze(Oa.targetPageParams))}function er(n){var t=K(),e=t[fl],r=t[kl],i=t[Dl];return e!==n?nr(r||{}):Jc(nr(r||{}),tr(i||{}))}function rr(n,t){var e={};e[Fl]=n;var r=Ve(t),i=Qe(),o=We(),u=er(n);return Jc({},e,r,i,o,u)}function ir(){var n=K(),t=n[fl],e={};e[Fl]=t;var r=Qe(),i=We(),o=er(t);return Jc({},e,r,i,o)}function or(n,t,e){if(N(t))return null;if(a(n[qh]))return null;if(!o(n[qh][Uh]))return null;var r=n[qh][Uh](t,{sdidParamExpiry:e,doesOptInApply:!0});return i(r)&&o(r[$h])&&r[$h]()?r:null}function ur(n){return""+ap+n}function cr(n){if(!o(n[op]))return{};var t=n[op]();return i(t)?ze(t,ur):{}}function ar(n){var t={};return ya(n[up])&&(t[fp]=n[up]),ya(n[cp])&&(t[sp]=n[cp]),t}function fr(n,t){var e={};return o(n[ip])?(e[rp]=n[ip](Ps+":"+t),e):{}}function sr(n,t){if(a(n))return{};var e=cr(n),r=ar(n),i=fr(n,t);return Jc({},i,r,e)}function lr(n){var t={},e=n[Xh],r=n[Wh],i=n[Kh],o=n[Jh];return ya(e)&&(t[ep]=e),ya(r)&&(t[Qh]=r),ya(i)&&(t[np]=i),isNaN(parseInt(o,10))||(t[tp]=o),t}function dr(n){return M(function(n,t){return Jc(n,t)},{},n)}function hr(n,t,e){return e&&o(t[Zh])&&!a(n[qh][Gh])}function pr(n,t){var e={};return e[n]=t,e}function vr(n,t,e){return hr(n,t,e)?Ln(function(e){t[Zh](function(n){return e(pr(Yh,n))},n[qh][Gh].GLOBAL,!0)}):qn(pr(Yh,!1))}function mr(n,t,e){return o(n[t])?Ln(function(r){n[t](function(n){return r(pr(e,n))},!0)}):qn({})}function gr(n,t,e){return Fn([mr(t,Hh,Xh),mr(t,Bh,Kh),mr(t,Vh,Wh),mr(t,zh,Jh),vr(n,t,e)]).then(dr)}function yr(n){return Sn(dp,n),{}}function br(n,t,e,r){return a(t)?qn({}):Hn(gr(n,t,r),e,lp)['catch'](yr)}function xr(){return{status:Ds,error:Fh}}function Er(n,t,e){return a(n)?qn({}):!0===e[Yh]?Un(xr()):qn(Jc({},t,lr(e)))}function wr(n,t,e){if(!hr(n,t,e))return pr(Yh,!1);var r=t[Zh](null,n[qh][Gh].GLOBAL);return pr(Yh,r)}function Cr(n,t,e){return o(n[t])?pr(e,n[t]()):{}}function Sr(n,t,e){return dr([Cr(t,Hh,Xh),Cr(t,Bh,Kh),Cr(t,Vh,Wh),Cr(t,zh,Jh),wr(n,t,e)])}function Or(n,t,e){return a(t)?{}:Sr(n,t,e)}function Tr(n,t,e){return a(n)?{}:!0===e[Yh]?{}:Jc({},t,lr(e))}function Ar(){var n=K(),t=n[ol],e=n[Cl];return or(Oa,t,e)}function Nr(){var n=Ar(),t=K(),e=t[yl],r=t[El];return br(Oa,n,e,r)}function kr(){var n=Ar(),t=K(),e=t[El];return Or(Oa,n,e)}function Dr(n){var t=Ar(),e=sr(t,n),r=function(n){return Er(t,e,n)};return Nr().then(r)}function jr(n){var t=Ar();return Tr(t,sr(t,n),kr())}function Ir(n,t){hp[n]=t}function _r(n){return hp[n]}function Rr(n){var t=n[hd];if(a(t))return!1;var e=t[vd];return!(!na(e)||T(e))}function Pr(n){var t=n[Ls];if(!y(t)||T(t))return!1;var e=n[ll];if(!y(e)||T(e))return!1;var r=n[al];return!(!a(r)&&!I(r))&&!!o(n[Xs])}function Mr(n){return Ln(function(t,e){n(function(n,r){if(!a(n))return void e(n);t(r)})})}function Lr(n,t,e,r,i,o){var u={};u[n]=t,u[e]=r,u[i]=o;var c={};return c[pd]=u,c}function qr(n){var t=n[Ls],e=n[ll],r=n[al]||mp;return Hn(Mr(n[Xs]),r,vp).then(function(n){var r=Lr(Ls,t,ll,e,Fs,n);return Sn(pp,Rs,r),kn(sd,r),n})['catch'](function(n){var r=Lr(Ls,t,ll,e,Ds,n);return Sn(pp,Ds,r),kn(sd,r),{}})}function Ur(n){var t=M(function(n,t){return Jc(n,t)},{},n);return Ir(vd,t),t}function $r(n){return Rr(n)?Fn(_(qr,d(Pr,n[hd][vd]))).then(Ur):qn({})}function Fr(){var n=_r(vd);return a(n)?{}:n}function Hr(){return $r(Oa)}function Br(){return Fr(Oa)}function Vr(n,t,e,r){if(!r)return e;var i=n();return N(i)?e:e.replace(t,""+gp+i)}function zr(n){return bp.replace(yp,n)}function Zr(n,t){var e=n[il],r=n[ul],i=n[bl];return[n[Al],xp,Vr(t,e,r,i),zr(e)].join("")}function Gr(n){return d(function(n,t){return!(Kn()&&!Wn())||t!==rp},n)}function Kr(n,t,e,r){var i=Jc({},r[Fs],Gr(e)),o={};return o[xh]=Zr(n,t),o[wh]=Jd(i),o[Sh]=r[Sh],o}function Jr(n){return Jc({},n[0],n[1])}function Wr(n,t){var e=t[Ps],r=function(e){return Kr(n,rt,Jr(e),t)};return!Kn()||Gn()?Fn([Dr(e),Hr()]).then(r):Jn().then(function(){return Fn([Dr(e),Hr()])}).then(r)}function Xr(n,t){return Kr(n,rt,Jr([jr(t[Ps]),Br()]),t)}function Yr(n){return n>=200&&n<300||304===n}function Qr(n){var t={};return t[$s]=Ds,t[Ds]=n,t}function ni(n,t,e,r,i,o){return v([function(n){return At(Yn,n)},function(n){return Nt(nt,n)},function(n){return kt(it,n)},function(n){return jt(t,n)},It,function(t){return Mt(n,Ld,t)},function(n){return qe(t,e,r,i,n)}])(o)}function ti(){var n={};return n[gd]=[yd],n}function ei(n,t){var e=n[Ol],r=n[jl],i=t[xh],o=t[wh],u=i+"?"+o,c={};return c[Ch]=!0,c[bh]=gh,c[Sh]=t[Sh],c[xh]=u,e?c:u.length>r?(c[bh]=yh,c[xh]=i,c[Eh]=ti(),c[wh]=o,c):c}function ri(n){if(!Yr(n[$s]))return Qr(ks);try{return JSON.parse(n[zs])}catch(n){return Qr(n.message||Ep)}}function ii(n,t,e,r){var i=function(n){return ei(t,n)},o=function(t){return Ue(n,Qn,t)},u=function(i){return ni(t,n,e,o,r,ri(i))};return Wr(t,r).then(i).then(e).then(u)}function oi(n){var t=K();return ii(Oa,t,Tt,n)}function ui(n){return Xr(K(),n)}function ci(n,t){var e=t[al];return I(e)?e<=0?n[al]:e:n[al]}function ai(n){return i(n)&&ya(n[Ds])?n[Ds]:i(n)&&ya(n[Vs])?n[Vs]:ya(n)?n:ks}function fi(n,t){var e=t[Ps],r=i(t[Fs])?t[Fs]:{},o={};return o[Ps]=e,o[Fs]=Jc({},rr(e),r),o[al]=ci(n,t),o}function si(n,t,e){var r=e[Hs],i={};i[Ps]=t[Ps],i[Bs]=e[Bs],Sn(wp,es,r),t[Rs](r),n(i,r)}function li(n,t,e){var r=e[$s]||Is,i=ai(e),o={};o[Ps]=t[Ps],o[Vs]=i,Cn(wp,rs,e),t[Ds](r,i),n(o)}function di(n,t,e,r,i,o,c,a){var f=t(a),s=f[Ds];if(!f[_s])return void Cn(wp,s);if(!n())return u(a[Ds](js,Ff)),void Cn(Ff);var l={};l[Ps]=a[Ps];var d=function(n){return si(i,a,n)},h=function(n){return li(o,a,n)};r(l),e(fi(c,a)).then(d)['catch'](h)}function hi(n){di(gn,_n,oi,st,lt,dt,K(),n)}function pi(n){var t=n.charAt(0),e=n.charAt(1),r=n.charAt(2),i={key:n};return i.val="-"===e?""+t+e+"\\3"+r+" ":t+"\\3"+e+" ",i}function vi(n){var t=n.match(Ap);if(T(t))return n;var e=_(pi,t);return M(function(n,t){return n.replace(t.key,t.val)},n,e)}function mi(n){for(var t=[],e=A(n),r=e.indexOf(Sp),i=void 0,o=void 0,u=void 0,c=void 0;-1!==r;)i=A(e.substring(0,r)),o=A(e.substring(r)),c=o.indexOf(Op),u=A(o.substring(Tp,c)),e=A(o.substring(c+1)),r=e.indexOf(Sp),i&&u&&t.push({sel:i,eq:Number(u)});return e&&t.push({sel:e}),t}function gi(n){if(j(n))return Cp(n);if(!y(n))return Cp(n);var t=vi(n);if(-1===t.indexOf(Sp))return Cp(t);var e=mi(t);return M(function(n,t){var e=t.sel,r=t.eq;return n=n.find(e),I(r)&&(n=n.eq(r)),n},Cp(Ta),e)}function yi(n){return gi(n).length>0}function bi(n){return Cp("<"+$f+"/>").append(n)}function xi(n){return Cp(n)}function Ei(n){return gi(n).prev()}function wi(n){return gi(n).next()}function Ci(n){return gi(n).parent()}function Si(n,t){return gi(t).is(n)}function Oi(n,t){return gi(t).find(n)}function Ti(n){return gi(n).children()}function Ai(n,t,e){return gi(e).on(n,t)}function Ni(n){return i(n)&&ya(n[Ds])?n[Ds]:i(n)&&ya(n[Vs])?n[Vs]:ya(n)?n:ks}function ki(n){return function(){Sn(gs,n),n[Rs]()}}function Di(n){return function(t){var e=t[$s]||Is,r=Ni(t);Cn(ys,n,t),n[Ds](e,r)}}function ji(n,t){var e=t[Ps],r=Jc({},t),u=i(t[Fs])?t[Fs]:{},c=n[al],a=t[al];return r[Fs]=Jc({},rr(e),u),r[al]=I(a)&&a>=0?a:c,r[Rs]=o(t[Rs])?t[Rs]:R,r[Ds]=o(t[Ds])?t[Ds]:R,r}function Ii(n,t){var e=ki(t),r=Di(t);n(t).then(e)['catch'](r)}function _i(n,t){return Ii(n,t),!t.preventDefault}function Ri(n,t,e){var r=e[Ja],i=e[Pf],o=O(gi(r)),u=function(){return _i(n,e)};m(function(n){return t(i,u,n)},o)}function Pi(n){var t=n[Pf],e=n[Ja];return ya(t)&&(ya(e)||j(e))}function Mi(n,t,e,r,i,o,u){if(!r())return void Cn(Ff);var c=Pn(u),a=c[Ds];if(!c[_s])return void Cn(Np,a);var f=ji(n,u);if(Pi(f))return void i(t,e,f);o(t,f)}function Li(){var n={};return n[gd]=[yd],n}function qi(n,t){var e=t[xh],r=t[wh],i=e+"?"+r;return Ln(function(t,e){if(n[kp][Dp](i))return void t();e(jp)})}function Ui(n){var t=n[xh],e=n[wh],r={};return r[bh]=yh,r[xh]=t+"?"+e,r[Ch]=!0,r[Oh]=!1,r[Eh]=Li(),Tt(r)}function $i(n){return kp in n&&Dp in n[kp]}function Fi(n,t){var e=ui(t);return $i(n)?qi(n,e):Ui(e)}function Hi(n){Mi(K(),function(n){return Fi(Oa,n)},Ai,gn,Ri,Ii,n)}function Bi(n){return gi(n).empty().remove()}function Vi(n,t){return gi(t).after(n)}function zi(n,t){return gi(t).before(n)}function Zi(n,t){return gi(t).append(n)}function Gi(n,t){return gi(t).prepend(n)}function Ki(n,t){return gi(t).html(n)}function Ji(n){return gi(n).html()}function Wi(n,t){return gi(t).text(n)}function Xi(n,t){return gi(t).attr(n)}function Yi(n,t,e){return gi(e).attr(n,t)}function Qi(n,t){return gi(t).removeAttr(n)}function no(n,t,e){var r=Xi(n,e);ya(r)&&(Qi(n,e),Yi(t,r,e))}function to(n,t){return ya(Xi(n,t))}function eo(n){var t={};t[Aa]=n,kn(sd,t)}function ro(n,t){var e={};e[Aa]=n,e[Ds]=t,kn(sd,e)}function io(n){return Xi(Sf,n)}function oo(n){return to(Sf,n)}function uo(n){return m(function(n){return no(If,Sf,n)},O(Oi(Uf,n))),n}function co(n){return m(function(n){return no(Sf,If,n)},O(Oi(Uf,n))),n}function ao(n){return Sn(ms,n),Xi(If,Yi(If,n,xi("<"+Uf+"/>")))}function fo(n){var t=d(oo,O(Oi(Uf,n)));return T(t)?n:(m(ao,_(io,t)),n)}function so(n){return v([uo,fo,co])(n)}function lo(n){var t=Xi(If,n);return ya(t)?t:null}function ho(n){return d(ya,_(lo,O(Oi(Df,n))))}function po(n){return M(function(n,t){return n.then(function(){return Sn(Ns,t),Rp(t)})},qn(),n)}function vo(n){return eo(n),n}function mo(n,t){return Sn(ts,t),ro(n,t),n}function go(n,t){var e=gi(t[Ja]),r=so(bi(t[ja])),i=ho(r),o=void 0;try{o=qn(n(e,r))}catch(n){return Un(mo(t,n))}return T(i)?o.then(function(){return vo(t)})['catch'](function(n){return mo(t,n)}):o.then(function(){return po(i)}).then(function(){return vo(t)})['catch'](function(n){return mo(t,n)})}function yo(n,t){return Ki(Ji(t),n)}function bo(n){return Sn(us,n),go(yo,n)}function xo(n){var t=gi(n[Ja]),e=n[ja];return Sn(us,n),eo(n),Wi(e,t),qn(n)}function Eo(n,t){return Zi(Ji(t),n)}function wo(n){return Sn(us,n),go(Eo,n)}function Co(n,t){return Gi(Ji(t),n)}function So(n){return Sn(us,n),go(Co,n)}function Oo(n,t){var e=Ci(n);return Bi(zi(Ji(t),n)),e}function To(n){return Sn(us,n),go(Oo,n)}function Ao(n,t){return Ei(zi(Ji(t),n))}function No(n){return Sn(us,n),go(Ao,n)}function ko(n,t){return wi(Vi(Ji(t),n))}function Do(n){return Sn(us,n),go(ko,n)}function jo(n,t){return Ci(zi(Ji(t),n))}function Io(n){return Sn(us,n),go(jo,n)}function _o(n,t){return If===t&&Si(Uf,n)}function Ro(n,t){Qi(If,n),Yi(If,ao(t),n)}function Po(n){var t=n[Na],e=n[ka],r=gi(n[Ja]);return Sn(us,n),eo(n),_o(r,t)?Ro(r,e):Yi(t,e,r),qn(n)}function Mo(n,t){return gi(t).addClass(n)}function Lo(n,t){return gi(t).removeClass(n)}function qo(n,t){return gi(t).hasClass(n)}function Uo(n,t){return gi(t).css(n)}function $o(n,t,e){m(function(n){m(function(t,r){return n.style.setProperty(r,t,e)},t)},O(n))}function Fo(n){var t=gi(n[Ja]),e=n[Ka];return Sn(us,n),eo(n),N(e)?Uo(n[Xa],t):$o(t,n[Xa],e),qn(n)}function Ho(n){var t=gi(n[Ja]);return Sn(us,n),eo(n),Bi(t),qn(n)}function Bo(n){var t=n[Ha],e=n[Ba],r=gi(n[Ja]),i=O(Ti(r)),o=i[t],u=i[e];return yi(o)&&yi(u)?(Sn(us,n),eo(n),t<e?Vi(o,u):zi(o,u),qn(n)):(Sn(vs,n),ro(n,vs),qn(n))}function Vo(n,t){return Sn(us,t),eo(t),n(Pp,t),qn(t)}function zo(n,t){return Sn(us,t),eo(t),n(Mp,t),qn(t)}function Zo(n){var t=bi(n);return M(function(n,t){return n.push(Ji(bi(t))),n},[],O(Oi(Lp,t))).join("")}function Go(n){var t=Jc({},n),e=t[ja];if(N(e))return t;var r=gi(t[Ja]);return Si(Lf,r)?(t[Aa]=ff,t[ja]=Zo(e),t):t}function Ko(n,t){var e=t[Va];Sn(us,t),n.location.replace(e)}function Jo(n,t){var e=Go(t);switch(e[Aa]){case Ya:return bo(e);case Qa:return xo(e);case ff:return wo(e);case vf:return So(e);case mf:return To(e);case hf:return No(e);case pf:return Do(e);case af:return Io(e);case tf:return Po(e);case ef:return Fo(e);case cf:return Ho(e);case rf:return Bo(e);case lf:return Vo(n,e);case df:return zo(n,e);default:return qn(e)}}function Wo(){}function Xo(n,t,e){n.emit(t,e)}function Yo(n,t,e){n.on(t,e)}function Qo(n,t,e){n.once(t,e)}function nu(n,t){n.off(t)}function tu(n,t){Xo(Up,n,t)}function eu(n,t){Yo(Up,n,t)}function ru(n,t){Qo(Up,n,t)}function iu(n){nu(Up,n)}function ou(n,t){return"<"+qf+" "+_f+'="'+n+'" '+Rf+'="'+Qs+'">'+t+"</"+qf+">"}function uu(n,t){return ou($p+b(t),t+" {"+n+"}")}function cu(n){if(!0===n[pl]&&!yi(Hp)){var t=n[hl];Zi(ou(Fp,t),Lf)}}function au(n){!0===n[pl]&&yi(Hp)&&Bi(qf+"["+_f+'="'+Fp+'"]')}function fu(n,t){if(!T(t)){var e=n[dl];Zi(_(function(n){return uu(e,n)},t).join("\n"),Lf)}}function su(n){var t="\n."+Ys+" {"+n[dl]+"}\n";Zi(ou(Bp,t),Lf)}function lu(){cu(K())}function du(){au(K())}function hu(n){fu(K(),n)}function pu(n){Bi("#"+($p+b(n)))}function vu(){su(K())}function mu(n,t){for(var e=0,r=-1,i=n.length;e<i;){if(n[e].id===t.id){r=e;break}e+=1}-1!==r&&n.splice(r,1)}function gu(n){return Gp[n]=Gp[n]||{},!Gp[n][Kp]&&(Gp[n][Kp]=!0,!0)}function yu(n){Gp[n]&&(Gp[n][Kp]=!1)}function bu(n,t){return Gp[n]=Gp[n]||{},Gp[n][t]||[]}function xu(n,t,e){Gp[n]=Gp[n]||{},Gp[n][t]=e}function Eu(n){delete Gp[n]}function wu(n,t,e){Gp[n]=Gp[n]||{},Gp[n][t]=Gp[n][t]||[],Gp[n][t].push(e)}function Cu(n,t,e){Gp[n]=Gp[n]||{},Gp[n][t]=Gp[n][t]||[],mu(Gp[n][t],e)}function Su(){m(function(n){return n()},Xp)}function Ou(){a(Yp)&&(Yp=new Wp(Su),Yp.observe(Ta,Jp))}function Tu(){return!a(Wp)}function Au(n,t){Xp[n]=t,t(),Ou()}function Nu(n){delete Xp[n],a(Yp)||T(Xp)&&(Yp.disconnect(),Yp=null)}function ku(n){if(Ta[nv]===tv)return void Oa.requestAnimationFrame(n);u(n,Qp)}function Du(){if(!T(ev)){ku(function(){m(function(n){return n()},ev),Du()})}}function ju(n,t){ev[n]=t,t(),Du()}function Iu(n){delete ev[n]}function _u(n,t){if(Tu())return void Au(n,t);ju(n,t)}function Ru(n){if(Tu())return void Nu(n);Iu(n)}function Pu(n){hu(d(ya,_(function(n){return n[Wa]},n)))}function Mu(n){Mo(nl,Lo(Ys,n))}function Lu(n){var t=n[Ja],e=n[Wa];(ya(t)||j(t))&&(rv(n)?Mo(tl,Lo(Ys,t)):Mu(t)),ya(e)&&pu(e)}function qu(n){m(Lu,n)}function Uu(n,t,e){var r=bu(n,Vp),i=bu(n,zp),o=r.concat(i);if(Eu(n),!T(o))return qu(o),void e(o);t()}function $u(n){var t=bu(n,Vp),e=bu(n,Zp);return T(t)&&T(e)}function Fu(n,t,e){var r=rd+"-"+n;Jo(t,e).then(function(){Sn(os,e),Lu(e),Cu(n,Zp,e),$u(n)&&tu(r)})['catch'](function(t){Sn(ts,t),Lu(e),Cu(n,Zp,e),wu(n,zp,e),$u(n)&&tu(r)})}function Hu(n,t){u(function(){return tu(id+"-"+n)},t)}function Bu(n,t,e,r){var i=ed+"-"+n,o=id+"-"+n,u=rd+"-"+n;eu(i,function(){if(gu(n)){if($u(n))return tu(u),void yu(n);var e=bu(n,Vp),r=[];m(function(e){if(yi(e[Ja]))return wu(n,Zp,e),void Fu(n,t,e);r.push(e)},e),xu(n,Vp,r),yu(n)}}),ru(u,function(){Ru(n),iu(i),iu(o),Uu(n,e,r)}),ru(o,function(){Ru(n),iu(i),iu(u),Uu(n,e,r)}),_u(n,function(){return tu(i)})}function Vu(n,t,e){var r=K(),i=r[gl],o=$();return Hu(o,i),Pu(e),n(),xu(o,Vp,e),Ln(function(n,e){return Bu(o,t,n,e)})}function zu(n){Ko(Oa,n)}function Zu(n,t,e){return Vu(n,t,e)}
function Gu(n,t,e){var r={};r[t]=e[Da];var i={};return i[Ps]=n+Tf,i[Pf]=Mf,i[Ja]=e[Ja],i[Fs]=r,i}function Ku(n){return ya(n)?n:j(n)?n:Lf}function Ju(n){Mo(nl,Lo(Ys,n))}function Wu(n,t){a(t[Ja])&&(t[Ja]=n)}function Xu(n,t){m(function(t){return Wu(n,t)},t)}function Yu(n,t){var e={};return e[Ps]=n,e[Vs]=ns,e[Hs]=t,e}function Qu(n){var t={};return t[Ds]=n,t}function nc(n,t){var e=Yu(n,t),r=Qu(e);Cn(ns,t),kn(sd,r),vt(e)}function tc(n){var t={};t[Ps]=n,Sn(is),pt(t)}function ec(n){return _(function(n){return Jc({},n)},n)}function rc(n){var t=n[Ps],e=Ku(n[Ja]),r=Rn(n),i=r[Ds];if(!r[_s])return Cn(iv,i),void Ju(e);if(!gn())return Cn(Ff),void Ju(e);var o=n[Ms],u={};if(u[Ps]=t,T(o))return Sn(iv,Cs),Ju(e),tu(od,t),void mt(u);var c=h(d(ov,o));if(!a(c))return u[Va]=c[Va],Sn(iv,Ss),gt(u),void zu(c);var f=function(n,e){return Hi(Gu(t,n,e))},s=function(){return tu(ud,t)},l=ec(o);Xu(e,l),ht(u),Zu(s,f,l).then(function(){return tc(t)})['catch'](function(n){return nc(t,n)})}function ic(){return{log:Sn,error:Cn}}function oc(n){var t={};return t[il]=n[il],t[ul]=n[ul],t[al]=n[al],t[fl]=n[fl],t[sl]=n[sl],t}function uc(n,t,e){for(var r=q(".",t),i=r.length,o=0;o<i-1;o+=1){var u=r[o];n[u]=n[u]||{},n=n[u]}n[r[i-1]]=e}function cc(n,t,e,r){var i={logger:ic(),settings:oc(t)},o=e(r,i),u=o[Ds];if(!o[_s])throw new Error(u);var c=n[uv][cv];c[av]=c[av]||{};var a=r[Ls],f=r[qs],s=r[Us],l=M(function(n,t){return n.push(i[t]),n},[],f);uc(c[av],a,s.apply(void 0,l))}function ac(n){cc(Oa,K(),Mn,n)}function fc(n){return i(n)&&ya(n[Ds])?n[Ds]:!a(n)&&ya(n[Vs])?n[Vs]:ya(n)?n:ks}function sc(n,t){return Mo(""+Af+t,Yi(Of,t,n))}function lc(n,t,e){var r=e[Hs],i={};i[Ps]=n,i[Bs]=e[Bs];var o={};o[Ps]=n,o[Ja]=t,o[Ms]=r,Sn(xs,n),lt(i,r),rc(o)}function dc(n,t,e){var r=fc(e),i={};i[Ps]=n,i[Vs]=r,Cn(Es,n,e),dt(i),Mo(nl,Lo(Ys,t))}function hc(n,t){return[].slice.call(n,t)}function pc(n){return Ps+":"+n}function vc(n,t){var e=_r(n);a(e)?Ir(pc(n),[t]):(e.push(t),Ir(pc(n),e))}function mc(n){return _r(pc(n))}function gc(n,t,e){var r=K(),i={};i[Ps]=n,i[Fs]=t,i[al]=r[al];var o={};o[Ps]=n;var u=function(t){return lc(n,e,t)},c=function(t){return dc(n,e,t)};st(o),oi(i).then(u)['catch'](c)}function yc(n,t){if(!j(n))return Cn(sv,Ts,Os,t),gi(Lf);if(Si(Lf,Ci(n)))return Sn(sv,As,t),gi(Lf);var e=Ei(n);return Si($f,e)&&qo(Ys,e)?e:(Sn(sv,bs,Os,t),gi(Lf))}function bc(n,t,e){if(!gn()&&!bn())return void Cn(Ff);var r=In(t),i=r[Ds];if(!r[_s])return void Cn(sv,i);var o=yc(n,t),u=rr(t,e),c={};c[Ps]=t,c[Fs]=u,c[Ja]=sc(o,t),Sn(sv,t,u,o),vc(t,c),gn()&&gc(t,u,o)}function xc(n,t){var e=gi("#"+n);return yi(e)?e:(Sn(lv,bs,Os,t),gi(Lf))}function Ec(n,t,e){if(!gn()&&!bn())return void Cn(Ff);if(N(n))return void Cn(lv,ws);var r=In(t),i=r[Ds];if(!r[_s])return void Cn(lv,i);var o=xc(n,t),u=rr(t,e),c={};c[Ps]=t,c[Fs]=u,c[Ja]=sc(o,t),Sn(lv,t,u,o),vc(t,c)}function wc(n,t){if(!gn())return void Cn(Ff);var e=In(n),r=e[Ds];if(!e[_s])return void Cn(dv,r);var i=Ve(t);i[Vl]=$();var o=mc(n);Sn(dv,o),m(function(n){var t=n[Ps],e=n[Fs],r=n[Ja];gc(t,Jc({},e,i),r)},o)}function Cc(n){var t=hc(arguments,1);fv.skipStackDepth=2,bc(fv(),n,t)}function Sc(n,t){Ec(n,t,hc(arguments,2))}function Oc(n){wc(n,hc(arguments,1))}function Tc(n){n[vv]=n[vv]||{},n[vv].querySelectorAll=gi}function Ac(n,t){t.addEventListener(Mf,function(t){o(n[vv][mv])&&n[vv][mv](t)},!0)}function Nc(n,t,e){if(bn()){Tc(n);var r=e[Sl],i=function(){return Ac(n,t)},o=function(){return Cn(hv)};Sn(pv),Rp(r).then(i)['catch'](o)}}function kc(n){return i(n)&&ya(n[Ds])?n[Ds]:!a(n)&&ya(n[Vs])?n[Vs]:ya(n)?n:ks}function Dc(n,t,e){var r=e[Hs],i={};i[Ps]=n,i[Bs]=e[Bs];var o={};o[Ps]=n,o[Ja]=t,o[Ms]=r,Sn(xs,n),lt(i,r),rc(o)}function jc(n,t){var e={};e[Ps]=n,e[Vs]=kc(t),Cn(Es,n,t),dt(e),tu(ad,n)}function Ic(){var n=K(),t=n[fl],e={};e[Ps]=t,e[Fs]=ir(),e[al]=n[al];var r=function(n){return Dc(t,Lf,n)},i=function(n){return jc(t,n)};Sn(xs,t);var o={};o[Ps]=t,st(o),oi(e).then(r)['catch'](i)}function _c(){ru(cd,lu)}function Rc(n,t){eu(n,function(e){e===t&&(du(),iu(n))})}function Pc(n){if(!n[sl])return void Sn(gv,yv);var t=n[fl],e=In(t),r=e[Ds];if(!e[_s])return void Cn(gv,r);_c(),Rc(ad,t),Rc(od,t),Rc(ud,t),Ic()}function Mc(n){var t=function(){};n.adobe=n.adobe||{},n.adobe.target={VERSION:"",event:{},getOffer:t,applyOffer:t,trackEvent:t,registerExtension:t,init:t},n.mboxCreate=t,n.mboxDefine=t,n.mboxUpdate=t}function Lc(n,t,e){if(n.adobe&&n.adobe.target&&void 0!==n.adobe.target.getOffer)return void Cn(Hf);G(e);var r=K(),i=r[ll];if(n.adobe.target.VERSION=i,n.adobe.target.event={LIBRARY_LOADED:oh,REQUEST_START:uh,REQUEST_SUCCEEDED:ch,REQUEST_FAILED:ah,CONTENT_RENDERING_START:fh,CONTENT_RENDERING_SUCCEEDED:sh,CONTENT_RENDERING_FAILED:lh,CONTENT_RENDERING_NO_OFFERS:dh,CONTENT_RENDERING_REDIRECT:hh},!r[rl])return Mc(n),void Cn(Ff);Nc(n,t,r),gn()&&(vu(),Nn(),Ar(),Pc(r)),n.adobe.target.getOffer=hi,n.adobe.target.trackEvent=Hi,n.adobe.target.applyOffer=rc,n.adobe.target.registerExtension=ac,n.mboxCreate=Cc,n.mboxDefine=Sc,n.mboxUpdate=Oc,tu(cd),ft()}var qc,Uc=window,$c=document,Fc=!$c.documentMode||$c.documentMode>=10,Hc=$c.compatMode&&"CSS1Compat"===$c.compatMode,Bc=Hc&&Fc,Vc=Uc.targetGlobalSettings;if(!Bc||Vc&&!1===Vc.enabled)return Uc.adobe=Uc.adobe||{},Uc.adobe.target={VERSION:"",event:{},getOffer:n,applyOffer:n,trackEvent:n,registerExtension:n,init:n},Uc.mboxCreate=n,Uc.mboxDefine=n,Uc.mboxUpdate=n,"console"in Uc&&"warn"in Uc.console&&Uc.console.warn("AT: Adobe Target content delivery is disabled. Update your DOCTYPE to support Standards mode."),Uc.adobe.target;/*
object-assign
(c) Sindre Sorhus
@license MIT
*/
var zc=Object.getOwnPropertySymbols,Zc=Object.prototype.hasOwnProperty,Gc=Object.prototype.propertyIsEnumerable,Kc=function(){try{if(!Object.assign)return!1;var n=new String("abc");if(n[5]="de","5"===Object.getOwnPropertyNames(n)[0])return!1;for(var t={},e=0;e<10;e++)t["_"+String.fromCharCode(e)]=e;if("0123456789"!==Object.getOwnPropertyNames(t).map(function(n){return t[n]}).join(""))return!1;var r={};return"abcdefghijklmnopqrst".split("").forEach(function(n){r[n]=n}),"abcdefghijklmnopqrst"===Object.keys(Object.assign({},r)).join("")}catch(n){return!1}}()?Object.assign:function(n,e){for(var r,i,o=t(n),u=1;u<arguments.length;u++){r=Object(arguments[u]);for(var c in r)Zc.call(r,c)&&(o[c]=r[c]);if(zc){i=zc(r);for(var a=0;a<i.length;a++)Gc.call(r,i[a])&&(o[i[a]]=r[i[a]])}}return o},Jc=Kc,Wc=Object.prototype,Xc=Wc.toString,Yc="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(n){return typeof n}:function(n){return n&&"function"==typeof Symbol&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},Qc="[object Function]",na=Array.isArray,ta=function(n,t){return t.forEach(n)},ea=function(n,t){ta(function(e){return n(t[e],e)},l(t))},ra=function(n,t){return t.filter(n)},ia=function(n,t){var e={};return ea(function(t,r){n(t,r)&&(e[r]=t)},t),e},oa="[object String]",ua=9007199254740991,ca=function(n,t){return t.map(n)},aa=Object.prototype,fa=aa.hasOwnProperty,sa=String.prototype,la=sa.trim,da="[object Object]",ha=Function.prototype,pa=Object.prototype,va=ha.toString,ma=pa.hasOwnProperty,ga=va.call(Object),ya=function(n){return!N(n)},ba="[object Number]",xa=function(n,t){var e={};return ea(function(t,r){e[r]=n(t,r)},t),e},Ea=function(n,t,e){return e.reduce(n,t)},wa=function(n,t,e){var r=t;return ea(function(t,e){r=n(r,t,e)},e),r},Ca=Array.prototype,Sa=Ca.reverse,Oa=window,Ta=document,Aa="action",Na="attribute",ka="value",Da="clickTrackId",ja="content",Ia="contentType",_a="finalHeight",Ra="finalWidth",Pa="height",Ma="width",La="finalLeftPosition",qa="finalTopPosition",Ua="left",$a="top",Fa="position",Ha="from",Ba="to",Va="url",za="includeAllUrlParameters",Za="passMboxSession",Ga="property",Ka="priority",Ja="selector",Wa="cssSelector",Xa="style",Ya="setContent",Qa="setText",nf="setJson",tf="setAttribute",ef="setStyle",rf="rearrange",of="resize",uf="move",cf="remove",af="customCode",ff="appendContent",sf="redirect",lf="trackClick",df="signalClick",hf="insertBefore",pf="insertAfter",vf="prependContent",mf="replaceContent",gf="mboxDebug",yf="mboxDisable",bf="mboxEdit",xf="check",Ef="true",wf=250,Cf=/^[a-zA-Z]+$/,Sf="data-at-src",Of="data-at-mbox-name",Tf="-clicked",Af="mbox-name-",Nf="json",kf="html",Df="script",jf="text",If="src",_f="id",Rf="class",Pf="type",Mf="click",Lf="head",qf="style",Uf="img",$f="div",Ff='Adobe Target content delivery is disabled. Ensure that you can save cookies to your current domain, there is no "mboxDisable" cookie and there is no "mboxDisable" parameter in query string.',Hf="Adobe Target has already been initialized.",Bf="options argument is required",Vf="mbox option is required",zf="mbox option is too long",Zf="success option is required",Gf="error option is required",Kf="offer option is required",Jf="name option is required",Wf="name is invalid",Xf="modules option is required",Yf="register option is required",Qf="modules do not exists",ns="Failed actions",ts="Unexpected error",es="actions to be rendered",rs="request failed",is="All actions rendered successfully",os="Action rendered successfully",us="Rendering action",cs="Action has no content",as="Action has no attribute or value",fs="Action has no property or value",ss="Action has no height or width",ls="Action has no left, top or position",ds="Action has no from or to",hs="Action has no url",ps="Action has no click track ID",vs="Rearrange elements are missing",ms="Loading image",gs="Track event request succeeded",ys="Track event request failed",bs="Mbox container not found",xs="Rendering mbox",Es="Rendering mbox failed",ws="ID is missing",Cs="No actions to be rendered",Ss="Redirect action",Os="default to HEAD",Ts="document.currentScript is missing or not supported",As="executing from HTML HEAD",Ns="Script load",ks="unknown error",Ds="error",js="warning",Is="unknown",_s="valid",Rs="success",Ps="mbox",Ms="offer",Ls="name",qs="modules",Us="register",$s="status",Fs="params",Hs="actions",Bs="responseTokens",Vs="message",zs="response",Zs="request",Gs="dynamic",Ks="plugins",Js="clickToken",Ws="offers",Xs="provider",Ys="mboxDefault",Qs="at-flicker-control",nl="at-element-marker",tl="at-element-click-tracking",el=Ps,rl="enabled",il="clientCode",ol="imsOrgId",ul="serverDomain",cl="crossDomain",al="timeout",fl="globalMboxName",sl="globalMboxAutoCreate",ll="version",dl="defaultContentHiddenStyle",hl="bodyHiddenStyle",pl="bodyHidingEnabled",vl="deviceIdLifetime",ml="sessionIdLifetime",gl="selectorsPollingTimeout",yl="visitorApiTimeout",bl="overrideMboxEdgeServer",xl="overrideMboxEdgeServerTimeout",El="optoutEnabled",wl="secureOnly",Cl="supplementalDataIdParamTimeout",Sl="authoringScriptUrl",Ol="crossDomainOnly",Tl="crossDomainEnabled",Al="scheme",Nl="cookieDomain",kl="mboxParams",Dl="globalMboxParams",jl="urlSizeLimit",Il="browserHeight",_l="browserWidth",Rl="browserTimeOffset",Pl="screenHeight",Ml="screenWidth",Ll="screenOrientation",ql="colorDepth",Ul="devicePixelRatio",$l="webGLRenderer",Fl=Ps,Hl="mboxSession",Bl="mboxPC",Vl="mboxPage",zl="mboxRid",Zl="mboxVersion",Gl="mboxCount",Kl="mboxTime",Jl="mboxHost",Wl="mboxURL",Xl="mboxReferrer",Yl="mboxXDomain",Ql="PC",nd="mboxEdgeCluster",td="session",ed="at-tick",rd="at-render-complete",id="at-timeout",od="at-no-offers",ud="at-selectors-hidden",cd="at-library-loaded",ad="at-global-mbox-failed",fd="settings",sd="clientTraces",ld="serverTraces",dd="___target_traces",hd="targetGlobalSettings",pd="dataProvider",vd=pd+"s",md="timestamp",gd="Content-Type",yd="application/x-www-form-urlencoded",bd="isApproved",xd="optinEnabled",Ed="adobe",wd="optIn",Cd="fetchPermissions",Sd="Categories",Od="TARGET",Td="ANALYTICS",Ad=/^(?!0)(?!.*\.$)((1?\d?\d|25[0-5]|2[0-4]\d)(\.|$)){4}$/,Nd=/^(com|edu|gov|net|mil|org|nom|co|name|info|biz)$/i,kd="file:",Dd={},jd=[rl,il,ol,ul,Nl,cl,al,sl,kl,Dl,dl,"defaultContentVisibleStyle",hl,pl,gl,yl,bl,xl,El,xd,wl,Cl,Sl,jl],Id="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{},_d=J(function(n,t){!function(e){var r=!1;if("function"==typeof qc&&qc.amd&&(qc(e),r=!0),"object"===(void 0===t?"undefined":Yc(t))&&(n.exports=e(),r=!0),!r){var i=window.Cookies,o=window.Cookies=e();o.noConflict=function(){return window.Cookies=i,o}}}(function(){function n(){for(var n=0,t={};n<arguments.length;n++){var e=arguments[n];for(var r in e)t[r]=e[r]}return t}function t(e){function r(t,i,o){var u;if("undefined"!=typeof document){if(arguments.length>1){if(o=n({path:"/"},r.defaults,o),"number"==typeof o.expires){var c=new Date;c.setMilliseconds(c.getMilliseconds()+864e5*o.expires),o.expires=c}o.expires=o.expires?o.expires.toUTCString():"";try{u=JSON.stringify(i),/^[\{\[]/.test(u)&&(i=u)}catch(n){}i=e.write?e.write(i,t):encodeURIComponent(String(i)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),t=encodeURIComponent(String(t)),t=t.replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent),t=t.replace(/[\(\)]/g,escape);var a="";for(var f in o)o[f]&&(a+="; "+f,!0!==o[f]&&(a+="="+o[f]));return document.cookie=t+"="+i+a}t||(u={});for(var s=document.cookie?document.cookie.split("; "):[],l=/(%[0-9A-Z]{2})+/g,d=0;d<s.length;d++){var h=s[d].split("="),p=h.slice(1).join("=");'"'===p.charAt(0)&&(p=p.slice(1,-1));try{var v=h[0].replace(l,decodeURIComponent);if(p=e.read?e.read(p,v):e(p,v)||p.replace(l,decodeURIComponent),this.json)try{p=JSON.parse(p)}catch(n){}if(t===v){u=p;break}t||(u[v]=p)}catch(n){}}return u}}return r.set=r,r.get=function(n){return r.call(r,n)},r.getJSON=function(){return r.apply({json:!0},[].slice.call(arguments))},r.defaults={},r.remove=function(t,e){r(t,"",n(e,{expires:-1}))},r.withConverter=t,r}return t(function(){})})}),Rd=_d,Pd={get:Rd.get,set:Rd.set,remove:Rd.remove},Md=Pd.get,Ld=Pd.set,qd=Pd.remove,Ud=function(n,t){t=t||{};for(var e={key:["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"],q:{name:"queryKey",parser:/(?:^|&)([^&=]*)=?([^&]*)/g},parser:{strict:/^(?:([^:\/?#]+):)?(?:\/\/((?:(([^:@]*)(?::([^:@]*))?)?@)?([^:\/?#]*)(?::(\d*))?))?((((?:[^?#\/]*\/)*)([^?#]*))(?:\?([^#]*))?(?:#(.*))?)/,loose:/^(?:(?![^:@]+:[^:@\/]*@)([^:\/?#.]+):)?(?:\/\/)?((?:(([^:@]*)(?::([^:@]*))?)?@)?([^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/}},r=e.parser[t.strictMode?"strict":"loose"].exec(n),i={},o=14;o--;)i[e.key[o]]=r[o]||"";return i[e.q.name]={},i[e.key[12]].replace(e.q.parser,function(n,t,r){t&&(i[e.q.name][t]=r)}),i},$d=function(n,t,e,r){t=t||"&",e=e||"=";var i={};if("string"!=typeof n||0===n.length)return i;var o=/\+/g;n=n.split(t);var u=1e3;r&&"number"==typeof r.maxKeys&&(u=r.maxKeys);var c=n.length;u>0&&c>u&&(c=u);for(var a=0;a<c;++a){var f,s,l,d,h=n[a].replace(o,"%20"),p=h.indexOf(e);p>=0?(f=h.substr(0,p),s=h.substr(p+1)):(f=h,s=""),l=decodeURIComponent(f),d=decodeURIComponent(s),Y(i,l)?Array.isArray(i[l])?i[l].push(d):i[l]=[i[l],d]:i[l]=d}return i},Fd=function(n){switch(void 0===n?"undefined":Yc(n)){case"string":return n;case"boolean":return n?"true":"false";case"number":return isFinite(n)?n:"";default:return""}},Hd=function(n,t,e,r){return t=t||"&",e=e||"=",null===n&&(n=void 0),"object"===(void 0===n?"undefined":Yc(n))?Object.keys(n).map(function(r){var i=encodeURIComponent(Fd(r))+e;return Array.isArray(n[r])?n[r].map(function(n){return i+encodeURIComponent(Fd(n))}).join(t):i+encodeURIComponent(Fd(n[r]))}).join(t):r?encodeURIComponent(Fd(r))+e+encodeURIComponent(Fd(n)):""},Bd=J(function(n,t){t.decode=t.parse=$d,t.encode=t.stringify=Hd}),Vd=(Bd.encode,Bd.stringify,Bd.decode,Bd.parse,Bd),zd={parse:function(n){return"string"==typeof n&&(n=n.trim().replace(/^[?#&]/,"")),Vd.parse(n)},stringify:function(n){return Vd.stringify(n)}},Zd=zd.parse,Gd=Ta.createElement("a"),Kd={},Jd=zd.stringify,Wd="AT:",Xd="1",Yd=[rl,il,ol,ul,Nl,cl,al,sl,kl,Dl,dl,"defaultContentVisibleStyle",hl,pl,gl,yl,bl,xl,El,wl,Cl,Sl],Qd=J(function(n){!function(t){function e(){}function r(n,t){return function(){n.apply(t,arguments)}}function i(n){if("object"!==Yc(this))throw new TypeError("Promises must be constructed via new");if("function"!=typeof n)throw new TypeError("not a function");this._state=0,this._handled=!1,this._value=void 0,this._deferreds=[],s(n,this)}function o(n,t){for(;3===n._state;)n=n._value;if(0===n._state)return void n._deferreds.push(t);n._handled=!0,i._immediateFn(function(){var e=1===n._state?t.onFulfilled:t.onRejected;if(null===e)return void(1===n._state?u:c)(t.promise,n._value);var r;try{r=e(n._value)}catch(n){return void c(t.promise,n)}u(t.promise,r)})}function u(n,t){try{if(t===n)throw new TypeError("A promise cannot be resolved with itself.");if(t&&("object"===(void 0===t?"undefined":Yc(t))||"function"==typeof t)){var e=t.then;if(t instanceof i)return n._state=3,n._value=t,void a(n);if("function"==typeof e)return void s(r(e,t),n)}n._state=1,n._value=t,a(n)}catch(t){c(n,t)}}function c(n,t){n._state=2,n._value=t,a(n)}function a(n){2===n._state&&0===n._deferreds.length&&i._immediateFn(function(){n._handled||i._unhandledRejectionFn(n._value)});for(var t=0,e=n._deferreds.length;t<e;t++)o(n,n._deferreds[t]);n._deferreds=null}function f(n,t,e){this.onFulfilled="function"==typeof n?n:null,this.onRejected="function"==typeof t?t:null,this.promise=e}function s(n,t){var e=!1;try{n(function(n){e||(e=!0,u(t,n))},function(n){e||(e=!0,c(t,n))})}catch(n){if(e)return;e=!0,c(t,n)}}var l=setTimeout;i.prototype['catch']=function(n){return this.then(null,n)},i.prototype.then=function(n,t){var r=new this.constructor(e);return o(this,new f(n,t,r)),r},i.all=function(n){var t=Array.prototype.slice.call(n);return new i(function(n,e){function r(o,u){try{if(u&&("object"===(void 0===u?"undefined":Yc(u))||"function"==typeof u)){var c=u.then;if("function"==typeof c)return void c.call(u,function(n){r(o,n)},e)}t[o]=u,0==--i&&n(t)}catch(n){e(n)}}if(0===t.length)return n([]);for(var i=t.length,o=0;o<t.length;o++)r(o,t[o])})},i.resolve=function(n){return n&&"object"===(void 0===n?"undefined":Yc(n))&&n.constructor===i?n:new i(function(t){t(n)})},i.reject=function(n){return new i(function(t,e){e(n)})},i.race=function(n){return new i(function(t,e){for(var r=0,i=n.length;r<i;r++)n[r].then(t,e)})},i._immediateFn="function"==typeof setImmediate&&function(n){setImmediate(n)}||function(n){l(n,0)},i._unhandledRejectionFn=function(n){"undefined"!=typeof console&&console&&console.warn("Possible Unhandled Promise Rejection:",n)},i._setImmediateFn=function(n){i._immediateFn=n},i._setUnhandledRejectionFn=function(n){i._unhandledRejectionFn=n},void 0!==n&&n.exports?n.exports=i:t.Promise||(t.Promise=i)}(Id)}),nh=window.Promise||Qd,th="Expected an array of promises",eh="Target is not Opted In",rh=$(),ih=/.*\.(\d+)_\d+/;!function(n,t){function e(n,e){var r=t.createEvent("CustomEvent");return e=e||{bubbles:!1,cancelable:!1,detail:void 0},r.initCustomEvent(n,e.bubbles,e.cancelable,e.detail),r}o(n.CustomEvent)||(e.prototype=n.Event.prototype,n.CustomEvent=e)}(Oa,Ta);var oh="at-library-loaded",uh="at-request-start",ch="at-request-succeeded",ah="at-request-failed",fh="at-content-rendering-start",sh="at-content-rendering-succeeded",lh="at-content-rendering-failed",dh="at-content-rendering-no-offers",hh="at-content-rendering-redirect",ph="Network request failed",vh="Request timed out",mh="URL is required",gh="GET",yh="POST",bh="method",xh="url",Eh="headers",wh="data",Ch="credentials",Sh="timeout",Oh="async",Th="mboxDisable",Ah="disabled",Nh=864e5,kh="3rd party cookies disabled",Dh=/CLKTRK#(\S+)/,jh=/CLKTRK#(\S+)\s/,Ih="adobe_mc_sdid",_h="mboxSession",Rh="true",Ph=function(){var n=Ta.createElement("canvas"),t=n.getContext("webgl")||n.getContext("experimental-webgl");if(a(t))return null;var e=t.getExtension("WEBGL_debug_renderer_info");if(a(e))return null;var r=t.getParameter(e.UNMASKED_RENDERER_WEBGL);return a(r)?null:r}(),Mh=$(),Lh=1,qh="Visitor",Uh="getInstance",$h="isAllowed",Fh="Disabled due to optout",Hh="getMarketingCloudVisitorID",Bh="getAudienceManagerBlob",Vh="getAnalyticsVisitorID",zh="getAudienceManagerLocationHint",Zh="isOptedOut",Gh="OptOut",Kh="MCAAMB",Jh="MCAAMLH",Wh="MCAID",Xh="MCMID",Yh="MCOPTOUT",Qh="mboxMCAVID",np="mboxAAMB",tp="mboxMCGLH",ep="mboxMCGVID",rp="mboxMCSDID",ip="getSupplementalDataID",op="getCustomerIDs",up="trackingServer",cp=up+"Secure",ap="vst.",fp=ap+"trk",sp=ap+"trks",lp="Visitor API requests timed out",dp="Visitor API requests error",hp={},pp="Data provider",vp="timed out",mp=2e3,gp="mboxedge",yp="<clientCode>",bp="/m2/"+yp+"/mbox/json",xp="//",Ep="JSON parser error",wp="[getOffer()]",Cp=function(n){var t=function(){function t(n){return null==n?String(n):J[W.call(n)]||"object"}function e(n){return"function"==t(n)}function r(n){return null!=n&&n==n.window}function i(n){return null!=n&&n.nodeType==n.DOCUMENT_NODE}function o(n){return"object"==t(n)}function u(n){return o(n)&&!r(n)&&Object.getPrototypeOf(n)==Object.prototype}function c(n){var t=!!n&&"length"in n&&n.length,e=O.type(n);return"function"!=e&&!r(n)&&("array"==e||0===t||"number"==typeof t&&t>0&&t-1 in n)}function a(n){return j.call(n,function(n){return null!=n})}function f(n){return n.length>0?O.fn.concat.apply([],n):n}function s(n){return n.replace(/::/g,"/").replace(/([A-Z]+)([A-Z][a-z])/g,"$1_$2").replace(/([a-z\d])([A-Z])/g,"$1_$2").replace(/_/g,"-").toLowerCase()}function l(n){return n in P?P[n]:P[n]=new RegExp("(^|\\s)"+n+"(\\s|$)")}function d(n,t){return"number"!=typeof t||M[s(n)]?t:t+"px"}function h(n){var t,e;return R[n]||(t=_.createElement(n),_.body.appendChild(t),e=getComputedStyle(t,"").getPropertyValue("display"),t.parentNode.removeChild(t),"none"==e&&(e="block"),R[n]=e),R[n]}function p(n){return"children"in n?I.call(n.children):O.map(n.childNodes,function(n){if(1==n.nodeType)return n})}function v(n,t){var e,r=n?n.length:0;for(e=0;e<r;e++)this[e]=n[e];this.length=r,this.selector=t||""}function m(n,t,e){for(S in t)e&&(u(t[S])||nn(t[S]))?(u(t[S])&&!u(n[S])&&(n[S]={}),nn(t[S])&&!nn(n[S])&&(n[S]=[]),m(n[S],t[S],e)):t[S]!==C&&(n[S]=t[S])}function g(n,t){return null==t?O(n):O(n).filter(t)}function y(n,t,r,i){return e(t)?t.call(n,r,i):t}function b(n,t,e){null==e?n.removeAttribute(t):n.setAttribute(t,e)}function x(n,t){var e=n.className||"",r=e&&e.baseVal!==C;if(t===C)return r?e.baseVal:e;r?e.baseVal=t:n.className=t}function E(n){try{return n?"true"==n||"false"!=n&&("null"==n?null:+n+""==n?+n:/^[\[\{]/.test(n)?O.parseJSON(n):n):n}catch(t){return n}}function w(n,t){t(n);for(var e=0,r=n.childNodes.length;e<r;e++)w(n.childNodes[e],t)}var C,S,O,T,A,N,k=[],D=k.concat,j=k.filter,I=k.slice,_=n.document,R={},P={},M={"column-count":1,columns:1,"font-weight":1,"line-height":1,opacity:1,"z-index":1,zoom:1},L=/^\s*<(\w+|!)[^>]*>/,q=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,U=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,$=/^(?:body|html)$/i,F=/([A-Z])/g,H=["val","css","html","text","data","width","height","offset"],B=["after","prepend","before","append"],V=_.createElement("table"),z=_.createElement("tr"),Z={tr:_.createElement("tbody"),tbody:V,thead:V,tfoot:V,td:z,th:z,"*":_.createElement("div")},G=/complete|loaded|interactive/,K=/^[\w-]*$/,J={},W=J.toString,X={},Y=_.createElement("div"),Q={tabindex:"tabIndex",readonly:"readOnly",'for':"htmlFor",'class':"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"},nn=Array.isArray||function(n){return n instanceof Array};return X.matches=function(n,t){if(!t||!n||1!==n.nodeType)return!1;var e=n.matches||n.webkitMatchesSelector||n.mozMatchesSelector||n.oMatchesSelector||n.matchesSelector;if(e)return e.call(n,t);var r,i=n.parentNode,o=!i;return o&&(i=Y).appendChild(n),r=~X.qsa(i,t).indexOf(n),o&&Y.removeChild(n),r},A=function(n){return n.replace(/-+(.)?/g,function(n,t){return t?t.toUpperCase():""})},N=function(n){return j.call(n,function(t,e){return n.indexOf(t)==e})},X.fragment=function(n,t,e){var r,i,o;return q.test(n)&&(r=O(_.createElement(RegExp.$1))),r||(n.replace&&(n=n.replace(U,"<$1></$2>")),t===C&&(t=L.test(n)&&RegExp.$1),t in Z||(t="*"),o=Z[t],o.innerHTML=""+n,r=O.each(I.call(o.childNodes),function(){o.removeChild(this)})),u(e)&&(i=O(r),O.each(e,function(n,t){H.indexOf(n)>-1?i[n](t):i.attr(n,t)})),r},X.Z=function(n,t){return new v(n,t)},X.isZ=function(n){return n instanceof X.Z},X.init=function(n,t){var r;if(!n)return X.Z();if("string"==typeof n)if(n=n.trim(),"<"==n[0]&&L.test(n))r=X.fragment(n,RegExp.$1,t),n=null;else{if(t!==C)return O(t).find(n);r=X.qsa(_,n)}else{if(e(n))return O(_).ready(n);if(X.isZ(n))return n;if(nn(n))r=a(n);else if(o(n))r=[n],n=null;else if(L.test(n))r=X.fragment(n.trim(),RegExp.$1,t),n=null;else{if(t!==C)return O(t).find(n);r=X.qsa(_,n)}}return X.Z(r,n)},O=function(n,t){return X.init(n,t)},O.extend=function(n){var t,e=I.call(arguments,1);return"boolean"==typeof n&&(t=n,n=e.shift()),e.forEach(function(e){m(n,e,t)}),n},X.qsa=function(n,t){var e,r="#"==t[0],i=!r&&"."==t[0],o=r||i?t.slice(1):t,u=K.test(o);return n.getElementById&&u&&r?(e=n.getElementById(o))?[e]:[]:1!==n.nodeType&&9!==n.nodeType&&11!==n.nodeType?[]:I.call(u&&!r&&n.getElementsByClassName?i?n.getElementsByClassName(o):n.getElementsByTagName(t):n.querySelectorAll(t))},O.contains=_.documentElement.contains?function(n,t){return n!==t&&n.contains(t)}:function(n,t){for(;t&&(t=t.parentNode);)if(t===n)return!0;return!1},O.type=t,O.isFunction=e,O.isWindow=r,O.isArray=nn,O.isPlainObject=u,O.isEmptyObject=function(n){var t;for(t in n)return!1;return!0},O.isNumeric=function(n){var t=Number(n),e=void 0===n?"undefined":Yc(n);return null!=n&&"boolean"!=e&&("string"!=e||n.length)&&!isNaN(t)&&isFinite(t)||!1},O.inArray=function(n,t,e){return k.indexOf.call(t,n,e)},O.camelCase=A,O.trim=function(n){return null==n?"":String.prototype.trim.call(n)},O.uuid=0,O.support={},O.expr={},O.noop=function(){},O.map=function(n,t){var e,r,i,o=[];if(c(n))for(r=0;r<n.length;r++)null!=(e=t(n[r],r))&&o.push(e);else for(i in n)null!=(e=t(n[i],i))&&o.push(e);return f(o)},O.each=function(n,t){var e,r;if(c(n)){for(e=0;e<n.length;e++)if(!1===t.call(n[e],e,n[e]))return n}else for(r in n)if(!1===t.call(n[r],r,n[r]))return n;return n},O.grep=function(n,t){return j.call(n,t)},n.JSON&&(O.parseJSON=JSON.parse),O.each("Boolean Number String Function Array Date RegExp Object Error".split(" "),function(n,t){J["[object "+t+"]"]=t.toLowerCase()}),O.fn={constructor:X.Z,length:0,forEach:k.forEach,reduce:k.reduce,push:k.push,sort:k.sort,splice:k.splice,indexOf:k.indexOf,concat:function(){var n,t,e=[];for(n=0;n<arguments.length;n++)t=arguments[n],e[n]=X.isZ(t)?t.toArray():t;return D.apply(X.isZ(this)?this.toArray():this,e)},map:function(n){return O(O.map(this,function(t,e){return n.call(t,e,t)}))},slice:function(){return O(I.apply(this,arguments))},ready:function(n){return G.test(_.readyState)&&_.body?n(O):_.addEventListener("DOMContentLoaded",function(){n(O)},!1),this},get:function(n){return n===C?I.call(this):this[n>=0?n:n+this.length]},toArray:function(){return this.get()},size:function(){return this.length},remove:function(){return this.each(function(){null!=this.parentNode&&this.parentNode.removeChild(this)})},each:function(n){for(var t,e=this.length,r=0;r<e&&(t=this[r],!1!==n.call(t,r,t));)r++;return this},filter:function(n){return e(n)?this.not(this.not(n)):O(j.call(this,function(t){return X.matches(t,n)}))},add:function(n,t){return O(N(this.concat(O(n,t))))},is:function(n){return this.length>0&&X.matches(this[0],n)},not:function(n){var t=[];if(e(n)&&n.call!==C)this.each(function(e){n.call(this,e)||t.push(this)});else{var r="string"==typeof n?this.filter(n):c(n)&&e(n.item)?I.call(n):O(n);this.forEach(function(n){r.indexOf(n)<0&&t.push(n)})}return O(t)},has:function(n){return this.filter(function(){return o(n)?O.contains(this,n):O(this).find(n).size()})},eq:function(n){return-1===n?this.slice(n):this.slice(n,+n+1)},first:function(){var n=this[0];return n&&!o(n)?n:O(n)},last:function(){var n=this[this.length-1];return n&&!o(n)?n:O(n)},find:function(n){var t=this;return n?"object"==(void 0===n?"undefined":Yc(n))?O(n).filter(function(){var n=this;return k.some.call(t,function(t){return O.contains(t,n)})}):1==this.length?O(X.qsa(this[0],n)):this.map(function(){return X.qsa(this,n)}):O()},closest:function(n,t){var e=[],r="object"==(void 0===n?"undefined":Yc(n))&&O(n);return this.each(function(o,u){for(;u&&!(r?r.indexOf(u)>=0:X.matches(u,n));)u=u!==t&&!i(u)&&u.parentNode;u&&e.indexOf(u)<0&&e.push(u)}),O(e)},parents:function(n){for(var t=[],e=this;e.length>0;)e=O.map(e,function(n){if((n=n.parentNode)&&!i(n)&&t.indexOf(n)<0)return t.push(n),n});return g(t,n)},parent:function(n){return g(N(this.pluck("parentNode")),n)},children:function(n){return g(this.map(function(){return p(this)}),n)},contents:function(){return this.map(function(){return this.contentDocument||I.call(this.childNodes)})},siblings:function(n){return g(this.map(function(n,t){return j.call(p(t.parentNode),function(n){return n!==t})}),n)},empty:function(){return this.each(function(){this.innerHTML=""})},pluck:function(n){return O.map(this,function(t){return t[n]})},show:function(){return this.each(function(){"none"==this.style.display&&(this.style.display=""),"none"==getComputedStyle(this,"").getPropertyValue("display")&&(this.style.display=h(this.nodeName))})},replaceWith:function(n){return this.before(n).remove()},wrap:function(n){var t=e(n);if(this[0]&&!t)var r=O(n).get(0),i=r.parentNode||this.length>1;return this.each(function(e){O(this).wrapAll(t?n.call(this,e):i?r.cloneNode(!0):r)})},wrapAll:function(n){if(this[0]){O(this[0]).before(n=O(n));for(var t;(t=n.children()).length;)n=t.first();O(n).append(this)}return this},wrapInner:function(n){var t=e(n);return this.each(function(e){var r=O(this),i=r.contents(),o=t?n.call(this,e):n;i.length?i.wrapAll(o):r.append(o)})},unwrap:function(){return this.parent().each(function(){O(this).replaceWith(O(this).children())}),this},clone:function(){return this.map(function(){return this.cloneNode(!0)})},hide:function(){return this.css("display","none")},toggle:function(n){return this.each(function(){var t=O(this);(n===C?"none"==t.css("display"):n)?t.show():t.hide()})},prev:function(n){return O(this.pluck("previousElementSibling")).filter(n||"*")},next:function(n){return O(this.pluck("nextElementSibling")).filter(n||"*")},html:function(n){return 0 in arguments?this.each(function(t){var e=this.innerHTML;O(this).empty().append(y(this,n,t,e))}):0 in this?this[0].innerHTML:null},text:function(n){return 0 in arguments?this.each(function(t){var e=y(this,n,t,this.textContent);this.textContent=null==e?"":""+e}):0 in this?this.pluck("textContent").join(""):null},attr:function(n,t){var e;return"string"!=typeof n||1 in arguments?this.each(function(e){if(1===this.nodeType)if(o(n))for(S in n)b(this,S,n[S]);else b(this,n,y(this,t,e,this.getAttribute(n)))}):0 in this&&1==this[0].nodeType&&null!=(e=this[0].getAttribute(n))?e:C},removeAttr:function(n){return this.each(function(){1===this.nodeType&&n.split(" ").forEach(function(n){b(this,n)},this)})},prop:function(n,t){return n=Q[n]||n,1 in arguments?this.each(function(e){this[n]=y(this,t,e,this[n])}):this[0]&&this[0][n]},removeProp:function(n){return n=Q[n]||n,this.each(function(){delete this[n]})},data:function(n,t){var e="data-"+n.replace(F,"-$1").toLowerCase(),r=1 in arguments?this.attr(e,t):this.attr(e);return null!==r?E(r):C},val:function(n){return 0 in arguments?(null==n&&(n=""),this.each(function(t){this.value=y(this,n,t,this.value)})):this[0]&&(this[0].multiple?O(this[0]).find("option").filter(function(){return this.selected}).pluck("value"):this[0].value)},offset:function(t){if(t)return this.each(function(n){var e=O(this),r=y(this,t,n,e.offset()),i=e.offsetParent().offset(),o={top:r.top-i.top,left:r.left-i.left};"static"==e.css("position")&&(o.position="relative"),e.css(o)});if(!this.length)return null;if(_.documentElement!==this[0]&&!O.contains(_.documentElement,this[0]))return{top:0,left:0};var e=this[0].getBoundingClientRect();return{left:e.left+n.pageXOffset,top:e.top+n.pageYOffset,width:Math.round(e.width),height:Math.round(e.height)}},css:function(n,e){if(arguments.length<2){var r=this[0];if("string"==typeof n){if(!r)return;return r.style[A(n)]||getComputedStyle(r,"").getPropertyValue(n)}if(nn(n)){if(!r)return;var i={},o=getComputedStyle(r,"");return O.each(n,function(n,t){i[t]=r.style[A(t)]||o.getPropertyValue(t)}),i}}var u="";if("string"==t(n))e||0===e?u=s(n)+":"+d(n,e):this.each(function(){this.style.removeProperty(s(n))});else for(S in n)n[S]||0===n[S]?u+=s(S)+":"+d(S,n[S])+";":this.each(function(){this.style.removeProperty(s(S))});return this.each(function(){this.style.cssText+=";"+u})},index:function(n){return n?this.indexOf(O(n)[0]):this.parent().children().indexOf(this[0])},hasClass:function(n){return!!n&&k.some.call(this,function(n){return this.test(x(n))},l(n))},addClass:function(n){return n?this.each(function(t){if("className"in this){T=[];var e=x(this);y(this,n,t,e).split(/\s+/g).forEach(function(n){O(this).hasClass(n)||T.push(n)},this),T.length&&x(this,e+(e?" ":"")+T.join(" "))}}):this},removeClass:function(n){return this.each(function(t){if("className"in this){if(n===C)return x(this,"");T=x(this),y(this,n,t,T).split(/\s+/g).forEach(function(n){T=T.replace(l(n)," ")}),x(this,T.trim())}})},toggleClass:function(n,t){return n?this.each(function(e){var r=O(this);y(this,n,e,x(this)).split(/\s+/g).forEach(function(n){(t===C?!r.hasClass(n):t)?r.addClass(n):r.removeClass(n)})}):this},scrollTop:function(n){if(this.length){var t="scrollTop"in this[0];return n===C?t?this[0].scrollTop:this[0].pageYOffset:this.each(t?function(){this.scrollTop=n}:function(){this.scrollTo(this.scrollX,n)})}},scrollLeft:function(n){if(this.length){var t="scrollLeft"in this[0];return n===C?t?this[0].scrollLeft:this[0].pageXOffset:this.each(t?function(){this.scrollLeft=n}:function(){this.scrollTo(n,this.scrollY)})}},position:function(){if(this.length){var n=this[0],t=this.offsetParent(),e=this.offset(),r=$.test(t[0].nodeName)?{top:0,left:0}:t.offset();return e.top-=parseFloat(O(n).css("margin-top"))||0,e.left-=parseFloat(O(n).css("margin-left"))||0,r.top+=parseFloat(O(t[0]).css("border-top-width"))||0,r.left+=parseFloat(O(t[0]).css("border-left-width"))||0,{top:e.top-r.top,left:e.left-r.left}}},offsetParent:function(){return this.map(function(){for(var n=this.offsetParent||_.body;n&&!$.test(n.nodeName)&&"static"==O(n).css("position");)n=n.offsetParent;return n})}},O.fn.detach=O.fn.remove,["width","height"].forEach(function(n){var t=n.replace(/./,function(n){return n[0].toUpperCase()});O.fn[n]=function(e){var o,u=this[0];return e===C?r(u)?u["inner"+t]:i(u)?u.documentElement["scroll"+t]:(o=this.offset())&&o[n]:this.each(function(t){u=O(this),u.css(n,y(this,e,t,u[n]()))})}}),B.forEach(function(e,r){var i=r%2;O.fn[e]=function(){var e,o,u=O.map(arguments,function(n){var r=[];return e=t(n),"array"==e?(n.forEach(function(n){return n.nodeType!==C?r.push(n):O.zepto.isZ(n)?r=r.concat(n.get()):void(r=r.concat(X.fragment(n)))}),r):"object"==e||null==n?n:X.fragment(n)}),c=this.length>1;return u.length<1?this:this.each(function(t,e){o=i?e:e.parentNode,e=0==r?e.nextSibling:1==r?e.firstChild:2==r?e:null;var a=O.contains(_.documentElement,o),f=/^(text|application)\/(javascript|ecmascript)$/;u.forEach(function(t){if(c)t=t.cloneNode(!0);else if(!o)return O(t).remove();o.insertBefore(t,e),a&&w(t,function(t){if(null!=t.nodeName&&"SCRIPT"===t.nodeName.toUpperCase()&&(!t.type||f.test(t.type.toLowerCase()))&&!t.src){var e=t.ownerDocument?t.ownerDocument.defaultView:n;e.eval.call(e,t.innerHTML)}})})})},O.fn[i?e+"To":"insert"+(r?"Before":"After")]=function(n){return O(n)[e](this),this}}),X.Z.prototype=v.prototype=O.fn,X.uniq=N,X.deserializeValue=E,O.zepto=X,O}();return function(t){function e(n){return n._zid||(n._zid=h++)}function r(n,t,r,u){if(t=i(t),t.ns)var c=o(t.ns);return(g[e(n)]||[]).filter(function(n){return n&&(!t.e||n.e==t.e)&&(!t.ns||c.test(n.ns))&&(!r||e(n.fn)===e(r))&&(!u||n.sel==u)})}function i(n){var t=(""+n).split(".");return{e:t[0],ns:t.slice(1).sort().join(" ")}}function o(n){return new RegExp("(?:^| )"+n.replace(" "," .* ?")+"(?: |$)")}function u(n,t){return n.del&&!b&&n.e in x||!!t}function c(n){return E[n]||b&&x[n]||n}function a(n,r,o,a,f,l,h){var p=e(n),v=g[p]||(g[p]=[]);r.split(/\s/).forEach(function(e){if("ready"==e)return t(document).ready(o);var r=i(e);r.fn=o,r.sel=f,r.e in E&&(o=function(n){var e=n.relatedTarget;if(!e||e!==this&&!t.contains(this,e))return r.fn.apply(this,arguments)}),r.del=l;var p=l||o;r.proxy=function(t){if(t=s(t),!t.isImmediatePropagationStopped()){t.data=a;var e=p.apply(n,t._args==d?[t]:[t].concat(t._args));return!1===e&&(t.preventDefault(),t.stopPropagation()),e}},r.i=v.length,v.push(r),"addEventListener"in n&&n.addEventListener(c(r.e),r.proxy,u(r,h))})}function f(n,t,i,o,a){var f=e(n);(t||"").split(/\s/).forEach(function(t){r(n,t,i,o).forEach(function(t){delete g[f][t.i],"removeEventListener"in n&&n.removeEventListener(c(t.e),t.proxy,u(t,a))})})}function s(n,e){if(e||!n.isDefaultPrevented){e||(e=n),t.each(O,function(t,r){var i=e[t];n[t]=function(){return this[r]=w,i&&i.apply(e,arguments)},n[r]=C});try{n.timeStamp||(n.timeStamp=(new Date).getTime())}catch(n){}(e.defaultPrevented!==d?e.defaultPrevented:"returnValue"in e?!1===e.returnValue:e.getPreventDefault&&e.getPreventDefault())&&(n.isDefaultPrevented=w)}return n}function l(n){var t,e={originalEvent:n};for(t in n)S.test(t)||n[t]===d||(e[t]=n[t]);return s(e,n)}
var d,h=1,p=Array.prototype.slice,v=t.isFunction,m=function(n){return"string"==typeof n},g={},y={},b="onfocusin"in n,x={focus:"focusin",blur:"focusout"},E={mouseenter:"mouseover",mouseleave:"mouseout"};y.click=y.mousedown=y.mouseup=y.mousemove="MouseEvents",t.event={add:a,remove:f},t.proxy=function(n,r){var i=2 in arguments&&p.call(arguments,2);if(v(n)){var o=function(){return n.apply(r,i?i.concat(p.call(arguments)):arguments)};return o._zid=e(n),o}if(m(r))return i?(i.unshift(n[r],n),t.proxy.apply(null,i)):t.proxy(n[r],n);throw new TypeError("expected function")},t.fn.bind=function(n,t,e){return this.on(n,t,e)},t.fn.unbind=function(n,t){return this.off(n,t)},t.fn.one=function(n,t,e,r){return this.on(n,t,e,r,1)};var w=function(){return!0},C=function(){return!1},S=/^([A-Z]|returnValue$|layer[XY]$|webkitMovement[XY]$)/,O={preventDefault:"isDefaultPrevented",stopImmediatePropagation:"isImmediatePropagationStopped",stopPropagation:"isPropagationStopped"};t.fn.delegate=function(n,t,e){return this.on(t,n,e)},t.fn.undelegate=function(n,t,e){return this.off(t,n,e)},t.fn.live=function(n,e){return t(document.body).delegate(this.selector,n,e),this},t.fn.die=function(n,e){return t(document.body).undelegate(this.selector,n,e),this},t.fn.on=function(n,e,r,i,o){var u,c,s=this;return n&&!m(n)?(t.each(n,function(n,t){s.on(n,e,r,t,o)}),s):(m(e)||v(i)||!1===i||(i=r,r=e,e=d),i!==d&&!1!==r||(i=r,r=d),!1===i&&(i=C),s.each(function(s,d){o&&(u=function(n){return f(d,n.type,i),i.apply(this,arguments)}),e&&(c=function(n){var r,o=t(n.target).closest(e,d).get(0);if(o&&o!==d)return r=t.extend(l(n),{currentTarget:o,liveFired:d}),(u||i).apply(o,[r].concat(p.call(arguments,1)))}),a(d,n,i,r,e,c||u)}))},t.fn.off=function(n,e,r){var i=this;return n&&!m(n)?(t.each(n,function(n,t){i.off(n,e,t)}),i):(m(e)||v(r)||!1===r||(r=e,e=d),!1===r&&(r=C),i.each(function(){f(this,n,r,e)}))},t.fn.trigger=function(n,e){return n=m(n)||t.isPlainObject(n)?t.Event(n):s(n),n._args=e,this.each(function(){n.type in x&&"function"==typeof this[n.type]?this[n.type]():"dispatchEvent"in this?this.dispatchEvent(n):t(this).triggerHandler(n,e)})},t.fn.triggerHandler=function(n,e){var i,o;return this.each(function(u,c){i=l(m(n)?t.Event(n):n),i._args=e,i.target=c,t.each(r(c,n.type||n),function(n,t){if(o=t.proxy(i),i.isImmediatePropagationStopped())return!1})}),o},"focusin focusout focus blur load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select keydown keypress keyup error".split(" ").forEach(function(n){t.fn[n]=function(t){return 0 in arguments?this.bind(n,t):this.trigger(n)}}),t.Event=function(n,t){m(n)||(t=n,n=t.type);var e=document.createEvent(y[n]||"Events"),r=!0;if(t)for(var i in t)"bubbles"==i?r=!!t[i]:e[i]=t[i];return e.initEvent(n,r,!0),s(e)}}(t),function(){try{getComputedStyle(void 0)}catch(e){var t=getComputedStyle;n.getComputedStyle=function(n,e){try{return t(n,e)}catch(n){return null}}}}(),function(n){var t=n.zepto,e=t.qsa,r=/^\s*>/,i="Zepto"+ +new Date;t.qsa=function(t,o){var u,c,a=o;try{a?r.test(a)&&(c=n(t).addClass(i),a="."+i+" "+a):a="*",u=e(t,a)}catch(n){throw n}finally{c&&c.removeClass(i)}return u}}(t),t}(window),Sp=":eq(",Op=")",Tp=Sp.length,Ap=/((\.|#)(-)?\d{1})/g,Np="[trackEvent()]",kp="navigator",Dp="sendBeacon",jp="sendBeacon() request failed",Ip=nh,_p=function(n,t){return new Ip(function(e,r){"onload"in t?(t.onload=function(){e(t)},t.onerror=function(){r(new Error("Failed to load script "+n))}):"readyState"in t&&(t.onreadystatechange=function(){var n=t.readyState;"loaded"!==n&&"complete"!==n||(t.onreadystatechange=null,e(t))})})},Rp=function(n){var t=document.createElement("script");t.src=n,t.async=!0;var e=_p(n,t);return document.getElementsByTagName("head")[0].appendChild(t),e},Pp="clickTrackId",Mp="mboxTarget",Lp="script,link,"+qf;Wo.prototype={on:function(n,t,e){var r=this.e||(this.e={});return(r[n]||(r[n]=[])).push({fn:t,ctx:e}),this},once:function(n,t,e){function r(){i.off(n,r),t.apply(e,arguments)}var i=this;return r._=t,this.on(n,r,e)},emit:function(n){var t=[].slice.call(arguments,1),e=((this.e||(this.e={}))[n]||[]).slice(),r=0,i=e.length;for(r;r<i;r++)e[r].fn.apply(e[r].ctx,t);return this},off:function(n,t){var e=this.e||(this.e={}),r=e[n],i=[];if(r&&t)for(var o=0,u=r.length;o<u;o++)r[o].fn!==t&&r[o].fn._!==t&&i.push(r[o]);return i.length?e[n]=i:delete e[n],this}};var qp=Wo,Up=function(){return new qp}(),$p="at-",Fp="at-body-style",Hp="#"+Fp,Bp="at-makers-style",Vp="m",zp="f",Zp="p",Gp={},Kp="l",Jp={childList:!0,subtree:!0},Wp=Oa.MutationObserver,Xp={},Yp=null,Qp=1e3,nv="visibilityState",tv="visible",ev={},rv=function(n){return n[Aa]===lf||n[Aa]===df},iv="[applyOffer()]",ov=function(n){return!a(n[Va])},uv="adobe",cv="target",av="ext",fv=J(function(n,t){!function(e,r){"function"==typeof qc&&qc.amd?qc([],r):"object"===(void 0===t?"undefined":Yc(t))?n.exports=r():e.currentExecutingScript=r()}(Id||window,function(){function n(n,t){var e,r=null;if(t=t||f,"string"==typeof n&&n)for(e=t.length;e--;)if(t[e].src===n){r=t[e];break}return r}function t(n){var t,e,r=null;for(n=n||f,t=0,e=n.length;t<e;t++)if(!n[t].hasAttribute("src")){if(r){r=null;break}r=n[t]}return r}function e(n,t){var r,i,o=null,u="number"==typeof t;return t=u?Math.round(t):0,"string"==typeof n&&n&&(u?r=n.match(/(data:text\/javascript(?:;[^,]+)?,.+?|(?:|blob:)(?:http[s]?|file):\/\/[\/]?.+?\/[^:\)]*?)(?::\d+)(?::\d+)?/):(r=n.match(/^(?:|[^:@]*@|.+\)@(?=data:text\/javascript|blob|http[s]?|file)|.+?\s+(?: at |@)(?:[^:\(]+ )*[\(]?)(data:text\/javascript(?:;[^,]+)?,.+?|(?:|blob:)(?:http[s]?|file):\/\/[\/]?.+?\/[^:\)]*?)(?::\d+)(?::\d+)?/))&&r[1]||(r=n.match(/\)@(data:text\/javascript(?:;[^,]+)?,.+?|(?:|blob:)(?:http[s]?|file):\/\/[\/]?.+?\/[^:\)]*?)(?::\d+)(?::\d+)?/)),r&&r[1]&&(t>0?(i=n.slice(n.indexOf(r[0])+r[0].length),o=e(i,t-1)):o=r[1])),o}function r(){return null}function i(){return null}function o(){if(0===f.length)return null;var r,i,c,v,m,g=[],y=o.skipStackDepth||1;for(r=0;r<f.length;r++)l&&s?u.test(f[r].readyState)&&g.push(f[r]):g.push(f[r]);if(i=new Error,h&&(c=i.stack),!c&&p)try{throw i}catch(n){c=n.stack}if(c&&(v=e(c,y),!(m=n(v,g))&&a&&v===a&&(m=t(g))),m||1===g.length&&(m=g[0]),m||d&&(m=document.currentScript),!m&&l&&s)for(r=g.length;r--;)if("interactive"===g[r].readyState){m=g[r];break}return m||(m=g[g.length-1]||null),m}var u=/^(interactive|loaded|complete)$/,c=window.location?window.location.href:null,a=c?c.replace(/#.*$/,"").replace(/\?.*$/,"")||null:null,f=document.getElementsByTagName("script"),s="readyState"in(f[0]||document.createElement("script")),l=!window.opera||"[object Opera]"!==window.opera.toString(),d="currentScript"in document;"stackTraceLimit"in Error&&Error.stackTraceLimit!==1/0&&(Error.stackTraceLimit=1/0);var h=!1,p=!1;!function(){try{var n=new Error;throw h="string"==typeof n.stack&&!!n.stack,n}catch(n){p="string"==typeof n.stack&&!!n.stack}}(),o.skipStackDepth=1;var v=o;return v.near=o,v.far=r,v.origin=i,v})}),sv="[mboxCreate()]",lv="[mboxDefine()]",dv="[mboxUpdate()]",hv="Unable to load target-vec.js",pv="Loading target-vec.js",vv="_AT",mv="clickHandlerForExperienceEditor",gv="[global mbox]",yv="auto-create disabled";return{init:Lc}}(),window.adobe.target.init(window,document,{clientCode:"kaspersky",imsOrgId:"983502BE532960BE0A490D4C@AdobeOrg",serverDomain:"kaspersky.tt.omtrdc.net",crossDomain:"disabled",timeout:Number("5000"),globalMboxName:"target-global-mbox",globalMboxAutoCreate:"true"===String("true"),version:"1.7.1",defaultContentHiddenStyle:"visibility: hidden;",defaultContentVisibleStyle:"visibility: visible;",bodyHiddenStyle:"body {opacity: 0 !important}",bodyHidingEnabled:!0,deviceIdLifetime:632448e5,sessionIdLifetime:186e4,selectorsPollingTimeout:5e3,visitorApiTimeout:2e3,overrideMboxEdgeServer:!0,overrideMboxEdgeServerTimeout:186e4,optoutEnabled:!1,optinEnabled:!1,secureOnly:!1,supplementalDataIdParamTimeout:30,authoringScriptUrl:"//cdn.tt.omtrdc.net/cdn/target-vec.js",urlSizeLimit:2048});
//No Custom JavaScript

} // end if siteLocale is au

/**
 * @license
 * Adobe Visitor API for JavaScript version: 4.3.0
 * Copyright 2019 Adobe, Inc. All Rights Reserved
 * More info available at https://marketing.adobe.com/resources/help/en_US/mcvid/
 */
var e=function(){"use strict";function e(t){return(e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(t)}function t(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function n(){return{callbacks:{},add:function(e,t){this.callbacks[e]=this.callbacks[e]||[];var n=this.callbacks[e].push(t)-1,i=this;return function(){i.callbacks[e].splice(n,1)}},execute:function(e,t){if(this.callbacks[e]){t=void 0===t?[]:t,t=t instanceof Array?t:[t];try{for(;this.callbacks[e].length;){var n=this.callbacks[e].shift();"function"==typeof n?n.apply(null,t):n instanceof Array&&n[1].apply(n[0],t)}delete this.callbacks[e]}catch(e){}}},executeAll:function(e,t){(t||e&&!j.isObjectEmpty(e))&&Object.keys(this.callbacks).forEach(function(t){var n=void 0!==e[t]?e[t]:"";this.execute(t,n)},this)},hasCallbacks:function(){return Boolean(Object.keys(this.callbacks).length)}}}function i(e){for(var t=/^\d+$/,n=0,i=e.length;n<i;n++)if(!t.test(e[n]))return!1;return!0}function r(e,t){for(;e.length<t.length;)e.push("0");for(;t.length<e.length;)t.push("0")}function a(e,t){for(var n=0;n<e.length;n++){var i=parseInt(e[n],10),r=parseInt(t[n],10);if(i>r)return 1;if(r>i)return-1}return 0}function o(e,t){if(e===t)return 0;var n=e.toString().split("."),o=t.toString().split(".");return i(n.concat(o))?(r(n,o),a(n,o)):NaN}function s(e){return e===Object(e)&&0===Object.keys(e).length}function l(e){return"function"==typeof e||e instanceof Array&&e.length}function c(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){return!0};this.log=he("log",e,t),this.warn=he("warn",e,t),this.error=he("error",e,t)}function u(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.isEnabled,n=e.cookieName,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=i.cookies;return t&&n&&r?{remove:function(){r.remove(n)},get:function(){var e=r.get(n),t={};try{t=JSON.parse(e)}catch(e){t={}}return t},set:function(e,t){t=t||{},r.set(n,JSON.stringify(e),{domain:t.optInCookieDomain||"",cookieLifetime:t.optInStorageExpiry||3419e4,expires:!0})}}:{get:Te,set:Te,remove:Te}}function d(e){this.name=this.constructor.name,this.message=e,"function"==typeof Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error(e).stack}function f(){function e(e,t){var n=ve(e);return n.length?n.every(function(e){return!!t[e]}):De(t)}function t(){M(y),O(le.COMPLETE),_(h.status,h.permissions),m.set(h.permissions,{optInCookieDomain:l,optInStorageExpiry:c}),C.execute(Ne)}function n(e){return function(n,i){if(!Se(n))throw new Error("[OptIn] Invalid category(-ies). Please use the `OptIn.Categories` enum.");return O(le.CHANGED),Object.assign(y,be(ve(n),e)),i||t(),h}}var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=i.doesOptInApply,a=i.previousPermissions,o=i.preOptInApprovals,s=i.isOptInStorageEnabled,l=i.optInCookieDomain,c=i.optInStorageExpiry,d=i.isIabContext,f=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},g=f.cookies,p=Le(a);Pe(p,"Invalid `previousPermissions`!"),Pe(o,"Invalid `preOptInApprovals`!");var m=u({isEnabled:!!s,cookieName:"adobeujs-optin"},{cookies:g}),h=this,_=se(h),C=ge(),I=Oe(p),v=Oe(o),D=m.get(),S={},b=function(e,t){return Me(e)||t&&Me(t)?le.COMPLETE:le.PENDING}(I,D),A=function(e,t,n){var i=be(fe,!r);return r?Object.assign({},i,e,t,n):i}(v,I,D),y=Ae(A),O=function(e){return b=e},M=function(e){return A=e};h.deny=n(!1),h.approve=n(!0),h.denyAll=h.deny.bind(h,fe),h.approveAll=h.approve.bind(h,fe),h.isApproved=function(t){return e(t,h.permissions)},h.isPreApproved=function(t){return e(t,v)},h.fetchPermissions=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=t?h.on(le.COMPLETE,e):Te;return!r||r&&h.isComplete||!!o?setTimeout(e(h.permissions),0):t||C.add(Ne,function(){return e(h.permissions)}),n},h.complete=function(){h.status===le.CHANGED&&t()},h.registerPlugin=function(e){if(!e||!e.name||"function"!=typeof e.onRegister)throw new Error(xe);S[e.name]||(S[e.name]=e,e.onRegister.call(e,h))},h.execute=Fe(S),Object.defineProperties(h,{permissions:{get:function(){return A}},status:{get:function(){return b}},Categories:{get:function(){return ce}},doesOptInApply:{get:function(){return!!r}},isPending:{get:function(){return h.status===le.PENDING}},isComplete:{get:function(){return h.status===le.COMPLETE}},__plugins:{get:function(){return Object.keys(S)}},isIabContext:{get:function(){return d}}})}function g(e,t){function n(){r=null,e.call(e,new d("The call took longer than you wanted!"))}function i(){r&&(clearTimeout(r),e.apply(e,arguments))}if(void 0===t)return e;var r=setTimeout(n,t);return i}function p(){if(window.__cmp)return window.__cmp;var e=window;if(e===window.top)return void Ce.error("__cmp not found");for(var t;!t;){e=e.parent;try{e.frames.__cmpLocator&&(t=e)}catch(e){}if(e===window.top)break}if(!t)return void Ce.error("__cmp not found");var n={};return window.__cmp=function(e,i,r){var a=Math.random()+"",o={__cmpCall:{command:e,parameter:i,callId:a}};n[a]=r,t.postMessage(o,"*")},window.addEventListener("message",function(e){var t=e.data;if("string"==typeof t)try{t=JSON.parse(e.data)}catch(e){}if(t.__cmpReturn){var i=t.__cmpReturn;n[i.callId]&&(n[i.callId](i.returnValue,i.success),delete n[i.callId])}},!1),window.__cmp}function m(){var e=this;e.name="iabPlugin",e.version="0.0.1";var t=ge(),n={allConsentData:null},i=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return n[e]=t};e.fetchConsentData=function(e){var t=e.callback,n=e.timeout,i=g(t,n);r({callback:i})},e.isApproved=function(e){var t=e.callback,i=e.category,a=e.timeout;if(n.allConsentData)return t(null,s(i,n.allConsentData.vendorConsents,n.allConsentData.purposeConsents));var o=g(function(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=n.vendorConsents,a=n.purposeConsents;t(e,s(i,r,a))},a);r({category:i,callback:o})},e.onRegister=function(t){var n=Object.keys(ue),i=function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=i.purposeConsents,a=i.gdprApplies,o=i.vendorConsents;!e&&a&&o&&r&&(n.forEach(function(e){var n=s(e,o,r);t[n?"approve":"deny"](e,!0)}),t.complete())};e.fetchConsentData({callback:i})};var r=function(e){var r=e.callback;if(n.allConsentData)return r(null,n.allConsentData);t.add("FETCH_CONSENT_DATA",r);var s={};o(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.purposeConsents,o=e.gdprApplies,l=e.vendorConsents;(arguments.length>1?arguments[1]:void 0)&&(s={purposeConsents:r,gdprApplies:o,vendorConsents:l},i("allConsentData",s)),a(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(arguments.length>1?arguments[1]:void 0)&&(s.consentString=e.consentData,i("allConsentData",s)),t.execute("FETCH_CONSENT_DATA",[null,n.allConsentData])})})},a=function(e){var t=p();t&&t("getConsentData",null,e)},o=function(e){var t=Re(ue),n=p();n&&n("getVendorConsents",t,e)},s=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=!!t[ue[e]];return i&&function(){return de[e].every(function(e){return n[e]})}()}}function h(e,t,n){var i=null==e?void 0:e[t];return void 0===i?n:i}var _="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{};Object.assign=Object.assign||function(e){for(var t,n,i=1;i<arguments.length;++i){n=arguments[i];for(t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e};var C,I,v={HANDSHAKE:"HANDSHAKE",GETSTATE:"GETSTATE",PARENTSTATE:"PARENTSTATE"},D={MCMID:"MCMID",MCAID:"MCAID",MCAAMB:"MCAAMB",MCAAMLH:"MCAAMLH",MCOPTOUT:"MCOPTOUT",CUSTOMERIDS:"CUSTOMERIDS"},S={MCMID:"getMarketingCloudVisitorID",MCAID:"getAnalyticsVisitorID",MCAAMB:"getAudienceManagerBlob",MCAAMLH:"getAudienceManagerLocationHint",MCOPTOUT:"getOptOut",ALLFIELDS:"getVisitorValues"},b={CUSTOMERIDS:"getCustomerIDs"},A={MCMID:"getMarketingCloudVisitorID",MCAAMB:"getAudienceManagerBlob",MCAAMLH:"getAudienceManagerLocationHint",MCOPTOUT:"getOptOut",MCAID:"getAnalyticsVisitorID",CUSTOMERIDS:"getCustomerIDs",ALLFIELDS:"getVisitorValues"},y={MC:"MCMID",A:"MCAID",AAM:"MCAAMB"},O={MCMID:"MCMID",MCOPTOUT:"MCOPTOUT",MCAID:"MCAID",MCAAMLH:"MCAAMLH",MCAAMB:"MCAAMB"},M={UNKNOWN:0,AUTHENTICATED:1,LOGGED_OUT:2},k={GLOBAL:"global"},E={MESSAGES:v,STATE_KEYS_MAP:D,ASYNC_API_MAP:S,SYNC_API_MAP:b,ALL_APIS:A,FIELDGROUP_TO_FIELD:y,FIELDS:O,AUTH_STATE:M,OPT_OUT:k},T=E.STATE_KEYS_MAP,L=function(e){function t(){}function n(t,n){var i=this;return function(){var r=e(0,t),a={};return a[t]=r,i.setStateAndPublish(a),n(r),r}}var i=this;this.getMarketingCloudVisitorID=function(e){e=e||t;var i=this.findField(T.MCMID,e),r=n.call(this,T.MCMID,e);return void 0!==i?i:r()},this.getVisitorValues=function(e){i.getMarketingCloudVisitorID(function(t){e({MCMID:t})})}},P=E.MESSAGES,w=E.ASYNC_API_MAP,R=E.SYNC_API_MAP,F=function(){function e(){}function t(e,t){var n=this;return function(){return n.callbackRegistry.add(e,t),n.messageParent(P.GETSTATE),""}}function n(n){this[w[n]]=function(i){i=i||e;var r=this.findField(n,i),a=t.call(this,n,i);return void 0!==r?r:a()}}function i(t){this[R[t]]=function(){return this.findField(t,e)||{}}}Object.keys(w).forEach(n,this),Object.keys(R).forEach(i,this)},N=E.ASYNC_API_MAP,x=function(){Object.keys(N).forEach(function(e){this[N[e]]=function(t){this.callbackRegistry.add(e,t)}},this)},j=function(e,t){return t={exports:{}},e(t,t.exports),t.exports}(function(t,n){n.isObjectEmpty=function(e){return e===Object(e)&&0===Object.keys(e).length},n.isValueEmpty=function(e){return""===e||n.isObjectEmpty(e)},n.getIeVersion=function(){if(document.documentMode)return document.documentMode;for(var e=7;e>4;e--){var t=document.createElement("div");if(t.innerHTML="\x3c!--[if IE "+e+"]><span></span><![endif]--\x3e",t.getElementsByTagName("span").length)return t=null,e;t=null}return null},n.encodeAndBuildRequest=function(e,t){return e.map(encodeURIComponent).join(t)},n.isObject=function(t){return null!==t&&"object"===e(t)&&!1===Array.isArray(t)},n.defineGlobalNamespace=function(){return window.adobe=n.isObject(window.adobe)?window.adobe:{},window.adobe},n.pluck=function(e,t){return t.reduce(function(t,n){return e[n]&&(t[n]=e[n]),t},Object.create(null))},n.parseOptOut=function(e,t,n){t||(t=n,e.d_optout&&e.d_optout instanceof Array&&(t=e.d_optout.join(",")));var i=parseInt(e.d_ottl,10);return isNaN(i)&&(i=7200),{optOut:t,d_ottl:i}},n.normalizeBoolean=function(e){var t=e;return"true"===e?t=!0:"false"===e&&(t=!1),t}}),V=(j.isObjectEmpty,j.isValueEmpty,j.getIeVersion,j.encodeAndBuildRequest,j.isObject,j.defineGlobalNamespace,j.pluck,j.parseOptOut,j.normalizeBoolean,n),U=E.MESSAGES,H={0:"prefix",1:"orgID",2:"state"},B=function(e,t){this.parse=function(e){try{var t={};return e.data.split("|").forEach(function(e,n){if(void 0!==e){t[H[n]]=2!==n?e:JSON.parse(e)}}),t}catch(e){}},this.isInvalid=function(n){var i=this.parse(n);if(!i||Object.keys(i).length<2)return!0;var r=e!==i.orgID,a=!t||n.origin!==t,o=-1===Object.keys(U).indexOf(i.prefix);return r||a||o},this.send=function(n,i,r){var a=i+"|"+e;r&&r===Object(r)&&(a+="|"+JSON.stringify(r));try{n.postMessage(a,t)}catch(e){}}},G=E.MESSAGES,q=function(e,t,n,i){function r(e){Object.assign(g,e)}function a(e){Object.assign(g.state,e),Object.assign(g.state.ALLFIELDS,e),g.callbackRegistry.executeAll(g.state)}function o(e){if(!h.isInvalid(e)){m=!1;var t=h.parse(e);g.setStateAndPublish(t.state)}}function s(e){!m&&p&&(m=!0,h.send(i,e))}function l(){r(new L(n._generateID)),g.getMarketingCloudVisitorID(),g.callbackRegistry.executeAll(g.state,!0),_.removeEventListener("message",c)}function c(e){if(!h.isInvalid(e)){var t=h.parse(e);m=!1,_.clearTimeout(g._handshakeTimeout),_.removeEventListener("message",c),r(new F(g)),_.addEventListener("message",o),g.setStateAndPublish(t.state),g.callbackRegistry.hasCallbacks()&&s(G.GETSTATE)}}function u(){p&&postMessage?(_.addEventListener("message",c),s(G.HANDSHAKE),g._handshakeTimeout=setTimeout(l,250)):l()}function d(){_.s_c_in||(_.s_c_il=[],_.s_c_in=0),g._c="Visitor",g._il=_.s_c_il,g._in=_.s_c_in,g._il[g._in]=g,_.s_c_in++}function f(){function e(e){0!==e.indexOf("_")&&"function"==typeof n[e]&&(g[e]=function(){})}Object.keys(n).forEach(e),g.getSupplementalDataID=n.getSupplementalDataID,g.isAllowed=function(){return!0}}var g=this,p=t.whitelistParentDomain;g.state={ALLFIELDS:{}},g.version=n.version,g.marketingCloudOrgID=e,g.cookieDomain=n.cookieDomain||"",g._instanceType="child";var m=!1,h=new B(e,p);g.callbackRegistry=V(),g.init=function(){d(),f(),r(new x(g)),u()},g.findField=function(e,t){if(g.state[e])return t(g.state[e]),g.state[e]},g.messageParent=s,g.setStateAndPublish=a},Y=E.MESSAGES,X=E.ALL_APIS,z=E.ASYNC_API_MAP,W=E.FIELDGROUP_TO_FIELD,J=function(e,t){function n(){var t={};return Object.keys(X).forEach(function(n){var i=X[n],r=e[i]();j.isValueEmpty(r)||(t[n]=r)}),t}function i(){var t=[];return e._loading&&Object.keys(e._loading).forEach(function(n){if(e._loading[n]){var i=W[n];t.push(i)}}),t.length?t:null}function r(t){return function n(r){var a=i();if(a){var o=z[a[0]];e[o](n,!0)}else t()}}function a(e,i){var r=n();t.send(e,i,r)}function o(e){l(e),a(e,Y.HANDSHAKE)}function s(e){r(function(){a(e,Y.PARENTSTATE)})()}function l(n){function i(i){r.call(e,i),t.send(n,Y.PARENTSTATE,{CUSTOMERIDS:e.getCustomerIDs()})}var r=e.setCustomerIDs;e.setCustomerIDs=i}return function(e){if(!t.isInvalid(e)){(t.parse(e).prefix===Y.HANDSHAKE?o:s)(e.source)}}},K=function(e,t){function n(e){return function(n){i[e]=n,r++,r===a&&t(i)}}var i={},r=0,a=Object.keys(e).length;Object.keys(e).forEach(function(t){var i=e[t];if(i.fn){var r=i.args||[];r.unshift(n(t)),i.fn.apply(i.context||null,r)}})},Q=function(e){var t;if(!e&&_.location&&(e=_.location.hostname),t=e)if(/^[0-9.]+$/.test(t))t="";else{var n=",ac,ad,ae,af,ag,ai,al,am,an,ao,aq,ar,as,at,au,aw,ax,az,ba,bb,be,bf,bg,bh,bi,bj,bm,bo,br,bs,bt,bv,bw,by,bz,ca,cc,cd,cf,cg,ch,ci,cl,cm,cn,co,cr,cu,cv,cw,cx,cz,de,dj,dk,dm,do,dz,ec,ee,eg,es,et,eu,fi,fm,fo,fr,ga,gb,gd,ge,gf,gg,gh,gi,gl,gm,gn,gp,gq,gr,gs,gt,gw,gy,hk,hm,hn,hr,ht,hu,id,ie,im,in,io,iq,ir,is,it,je,jo,jp,kg,ki,km,kn,kp,kr,ky,kz,la,lb,lc,li,lk,lr,ls,lt,lu,lv,ly,ma,mc,md,me,mg,mh,mk,ml,mn,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,na,nc,ne,nf,ng,nl,no,nr,nu,nz,om,pa,pe,pf,ph,pk,pl,pm,pn,pr,ps,pt,pw,py,qa,re,ro,rs,ru,rw,sa,sb,sc,sd,se,sg,sh,si,sj,sk,sl,sm,sn,so,sr,st,su,sv,sx,sy,sz,tc,td,tf,tg,th,tj,tk,tl,tm,tn,to,tp,tr,tt,tv,tw,tz,ua,ug,uk,us,uy,uz,va,vc,ve,vg,vi,vn,vu,wf,ws,yt,",i=t.split("."),r=i.length-1,a=r-1;if(r>1&&i[r].length<=2&&(2===i[r-1].length||n.indexOf(","+i[r]+",")<0)&&a--,a>0)for(t="";r>=a;)t=i[r]+(t?".":"")+t,r--}return t},$={compare:o,isLessThan:function(e,t){return o(e,t)<0},areVersionsDifferent:function(e,t){return 0!==o(e,t)},isGreaterThan:function(e,t){return o(e,t)>0},isEqual:function(e,t){return 0===o(e,t)}},Z=!!_.postMessage,ee={postMessage:function(e,t,n){var i=1;t&&(Z?n.postMessage(e,t.replace(/([^:]+:\/\/[^\/]+).*/,"$1")):t&&(n.location=t.replace(/#.*$/,"")+"#"+ +new Date+i+++"&"+e))},receiveMessage:function(e,t){var n;try{Z&&(e&&(n=function(n){if("string"==typeof t&&n.origin!==t||"[object Function]"===Object.prototype.toString.call(t)&&!1===t(n.origin))return!1;e(n)}),_.addEventListener?_[e?"addEventListener":"removeEventListener"]("message",n):_[e?"attachEvent":"detachEvent"]("onmessage",n))}catch(e){}}},te=function(e){var t,n,i="0123456789",r="",a="",o=8,s=10,l=10;if(1==e){for(i+="ABCDEF",t=0;16>t;t++)n=Math.floor(Math.random()*o),r+=i.substring(n,n+1),n=Math.floor(Math.random()*o),a+=i.substring(n,n+1),o=16;return r+"-"+a}for(t=0;19>t;t++)n=Math.floor(Math.random()*s),r+=i.substring(n,n+1),0===t&&9==n?s=3:(1==t||2==t)&&10!=s&&2>n?s=10:2<t&&(s=10),n=Math.floor(Math.random()*l),a+=i.substring(n,n+1),0===t&&9==n?l=3:(1==t||2==t)&&10!=l&&2>n?l=10:2<t&&(l=10);return r+a},ne=function(e,t){return{corsMetadata:function(){var e="none",t=!0;return"undefined"!=typeof XMLHttpRequest&&XMLHttpRequest===Object(XMLHttpRequest)&&("withCredentials"in new XMLHttpRequest?e="XMLHttpRequest":"undefined"!=typeof XDomainRequest&&XDomainRequest===Object(XDomainRequest)&&(t=!1),Object.prototype.toString.call(_.HTMLElement).indexOf("Constructor")>0&&(t=!1)),{corsType:e,corsCookiesEnabled:t}}(),getCORSInstance:function(){return"none"===this.corsMetadata.corsType?null:new _[this.corsMetadata.corsType]},fireCORS:function(t,n,i){function r(e){var n;try{if((n=JSON.parse(e))!==Object(n))return void a.handleCORSError(t,null,"Response is not JSON")}catch(e){return void a.handleCORSError(t,e,"Error parsing response as JSON")}try{for(var i=t.callback,r=_,o=0;o<i.length;o++)r=r[i[o]];r(n)}catch(e){a.handleCORSError(t,e,"Error forming callback function")}}var a=this;n&&(t.loadErrorHandler=n);try{var o=this.getCORSInstance();o.open("get",t.corsUrl+"&ts="+(new Date).getTime(),!0),"XMLHttpRequest"===this.corsMetadata.corsType&&(o.withCredentials=!0,o.timeout=e.loadTimeout,o.setRequestHeader("Content-Type","application/x-www-form-urlencoded"),o.onreadystatechange=function(){4===this.readyState&&200===this.status&&r(this.responseText)}),o.onerror=function(e){a.handleCORSError(t,e,"onerror")},o.ontimeout=function(e){a.handleCORSError(t,e,"ontimeout")},o.send(),e._log.requests.push(t.corsUrl)}catch(e){this.handleCORSError(t,e,"try-catch")}},handleCORSError:function(t,n,i){e.CORSErrors.push({corsData:t,error:n,description:i}),t.loadErrorHandler&&("ontimeout"===i?t.loadErrorHandler(!0):t.loadErrorHandler(!1))}}},ie={POST_MESSAGE_ENABLED:!!_.postMessage,DAYS_BETWEEN_SYNC_ID_CALLS:1,MILLIS_PER_DAY:864e5,ADOBE_MC:"adobe_mc",ADOBE_MC_SDID:"adobe_mc_sdid",VALID_VISITOR_ID_REGEX:/^[0-9a-fA-F\-]+$/,ADOBE_MC_TTL_IN_MIN:5,VERSION_REGEX:/vVersion\|((\d+\.)?(\d+\.)?(\*|\d+))(?=$|\|)/,FIRST_PARTY_SERVER_COOKIE:"s_ecid"},re=function(e,t){var n=_.document;return{THROTTLE_START:3e4,MAX_SYNCS_LENGTH:649,throttleTimerSet:!1,id:null,onPagePixels:[],iframeHost:null,getIframeHost:function(e){if("string"==typeof e){var t=e.split("/");return t[0]+"//"+t[2]}},subdomain:null,url:null,getUrl:function(){var t,i="http://fast.",r="?d_nsid="+e.idSyncContainerID+"#"+encodeURIComponent(n.location.origin);return this.subdomain||(this.subdomain="nosubdomainreturned"),e.loadSSL&&(i=e.idSyncSSLUseAkamai?"https://fast.":"https://"),t=i+this.subdomain+".demdex.net/dest5.html"+r,this.iframeHost=this.getIframeHost(t),this.id="destination_publishing_iframe_"+this.subdomain+"_"+e.idSyncContainerID,t},checkDPIframeSrc:function(){var t="?d_nsid="+e.idSyncContainerID+"#"+encodeURIComponent(n.location.href);"string"==typeof e.dpIframeSrc&&e.dpIframeSrc.length&&(this.id="destination_publishing_iframe_"+(e._subdomain||this.subdomain||(new Date).getTime())+"_"+e.idSyncContainerID,this.iframeHost=this.getIframeHost(e.dpIframeSrc),this.url=e.dpIframeSrc+t)},idCallNotProcesssed:null,doAttachIframe:!1,startedAttachingIframe:!1,iframeHasLoaded:null,iframeIdChanged:null,newIframeCreated:null,originalIframeHasLoadedAlready:null,iframeLoadedCallbacks:[],regionChanged:!1,timesRegionChanged:0,sendingMessages:!1,messages:[],messagesPosted:[],messagesReceived:[],messageSendingInterval:ie.POST_MESSAGE_ENABLED?null:100,onPageDestinationsFired:[],jsonForComparison:[],jsonDuplicates:[],jsonWaiting:[],jsonProcessed:[],canSetThirdPartyCookies:!0,receivedThirdPartyCookiesNotification:!1,readyToAttachIframePreliminary:function(){return!(e.idSyncDisableSyncs||e.disableIdSyncs||e.idSyncDisable3rdPartySyncing||e.disableThirdPartyCookies||e.disableThirdPartyCalls)},readyToAttachIframe:function(){return this.readyToAttachIframePreliminary()&&(this.doAttachIframe||e._doAttachIframe)&&(this.subdomain&&"nosubdomainreturned"!==this.subdomain||e._subdomain)&&this.url&&!this.startedAttachingIframe},attachIframe:function(){function e(){r=n.createElement("iframe"),r.sandbox="allow-scripts allow-same-origin",r.title="Adobe ID Syncing iFrame",r.id=i.id,r.name=i.id+"_name",r.style.cssText="display: none; width: 0; height: 0;",r.src=i.url,i.newIframeCreated=!0,t(),n.body.appendChild(r)}function t(e){r.addEventListener("load",function(){r.className="aamIframeLoaded",i.iframeHasLoaded=!0,i.fireIframeLoadedCallbacks(e),i.requestToProcess()})}this.startedAttachingIframe=!0;var i=this,r=n.getElementById(this.id);r?"IFRAME"!==r.nodeName?(this.id+="_2",this.iframeIdChanged=!0,e()):(this.newIframeCreated=!1,"aamIframeLoaded"!==r.className?(this.originalIframeHasLoadedAlready=!1,t("The destination publishing iframe already exists from a different library, but hadn't loaded yet.")):(this.originalIframeHasLoadedAlready=!0,this.iframeHasLoaded=!0,this.iframe=r,this.fireIframeLoadedCallbacks("The destination publishing iframe already exists from a different library, and had loaded alresady."),this.requestToProcess())):e(),this.iframe=r},fireIframeLoadedCallbacks:function(e){this.iframeLoadedCallbacks.forEach(function(t){"function"==typeof t&&t({message:e||"The destination publishing iframe was attached and loaded successfully."})}),this.iframeLoadedCallbacks=[]},requestToProcess:function(t){function n(){r.jsonForComparison.push(t),r.jsonWaiting.push(t),r.processSyncOnPage(t)}var i,r=this;if(t===Object(t)&&t.ibs)if(i=JSON.stringify(t.ibs||[]),this.jsonForComparison.length){var a,o,s,l=!1;for(a=0,o=this.jsonForComparison.length;a<o;a++)if(s=this.jsonForComparison[a],i===JSON.stringify(s.ibs||[])){l=!0;break}l?this.jsonDuplicates.push(t):n()}else n();if((this.receivedThirdPartyCookiesNotification||!ie.POST_MESSAGE_ENABLED||this.iframeHasLoaded)&&this.jsonWaiting.length){var c=this.jsonWaiting.shift();this.process(c),this.requestToProcess()}e.idSyncDisableSyncs||e.disableIdSyncs||!this.iframeHasLoaded||!this.messages.length||this.sendingMessages||(this.throttleTimerSet||(this.throttleTimerSet=!0,setTimeout(function(){r.messageSendingInterval=ie.POST_MESSAGE_ENABLED?null:150},this.THROTTLE_START)),this.sendingMessages=!0,this.sendMessages())},getRegionAndCheckIfChanged:function(t,n){var i=e._getField("MCAAMLH"),r=t.d_region||t.dcs_region;return i?r&&(e._setFieldExpire("MCAAMLH",n),e._setField("MCAAMLH",r),parseInt(i,10)!==r&&(this.regionChanged=!0,this.timesRegionChanged++,e._setField("MCSYNCSOP",""),e._setField("MCSYNCS",""),i=r)):(i=r)&&(e._setFieldExpire("MCAAMLH",n),e._setField("MCAAMLH",i)),i||(i=""),i},processSyncOnPage:function(e){var t,n,i,r;if((t=e.ibs)&&t instanceof Array&&(n=t.length))for(i=0;i<n;i++)r=t[i],r.syncOnPage&&this.checkFirstPartyCookie(r,"","syncOnPage")},process:function(e){var t,n,i,r,a,o=encodeURIComponent,s=!1;if((t=e.ibs)&&t instanceof Array&&(n=t.length))for(s=!0,i=0;i<n;i++)r=t[i],a=[o("ibs"),o(r.id||""),o(r.tag||""),j.encodeAndBuildRequest(r.url||[],","),o(r.ttl||""),"","",r.fireURLSync?"true":"false"],r.syncOnPage||(this.canSetThirdPartyCookies?this.addMessage(a.join("|")):r.fireURLSync&&this.checkFirstPartyCookie(r,a.join("|")));s&&this.jsonProcessed.push(e)},checkFirstPartyCookie:function(t,n,i){var r="syncOnPage"===i,a=r?"MCSYNCSOP":"MCSYNCS";e._readVisitor();var o,s,l=e._getField(a),c=!1,u=!1,d=Math.ceil((new Date).getTime()/ie.MILLIS_PER_DAY);l?(o=l.split("*"),s=this.pruneSyncData(o,t.id,d),c=s.dataPresent,u=s.dataValid,c&&u||this.fireSync(r,t,n,o,a,d)):(o=[],this.fireSync(r,t,n,o,a,d))},pruneSyncData:function(e,t,n){var i,r,a,o=!1,s=!1;for(r=0;r<e.length;r++)i=e[r],a=parseInt(i.split("-")[1],10),i.match("^"+t+"-")?(o=!0,n<a?s=!0:(e.splice(r,1),r--)):n>=a&&(e.splice(r,1),r--);return{dataPresent:o,dataValid:s}},manageSyncsSize:function(e){if(e.join("*").length>this.MAX_SYNCS_LENGTH)for(e.sort(function(e,t){return parseInt(e.split("-")[1],10)-parseInt(t.split("-")[1],10)});e.join("*").length>this.MAX_SYNCS_LENGTH;)e.shift()},fireSync:function(t,n,i,r,a,o){var s=this;if(t){if("img"===n.tag){var l,c,u,d,f=n.url,g=e.loadSSL?"https:":"http:";for(l=0,c=f.length;l<c;l++){u=f[l],d=/^\/\//.test(u);var p=new Image;p.addEventListener("load",function(t,n,i,r){return function(){s.onPagePixels[t]=null,e._readVisitor();var o,l=e._getField(a),c=[];if(l){o=l.split("*");var u,d,f;for(u=0,d=o.length;u<d;u++)f=o[u],f.match("^"+n.id+"-")||c.push(f)}s.setSyncTrackingData(c,n,i,r)}}(this.onPagePixels.length,n,a,o)),p.src=(d?g:"")+u,this.onPagePixels.push(p)}}}else this.addMessage(i),this.setSyncTrackingData(r,n,a,o)},addMessage:function(t){var n=encodeURIComponent,i=n(e._enableErrorReporting?"---destpub-debug---":"---destpub---");this.messages.push((ie.POST_MESSAGE_ENABLED?"":i)+t)},setSyncTrackingData:function(t,n,i,r){t.push(n.id+"-"+(r+Math.ceil(n.ttl/60/24))),this.manageSyncsSize(t),e._setField(i,t.join("*"))},sendMessages:function(){var e,t=this,n="",i=encodeURIComponent;this.regionChanged&&(n=i("---destpub-clear-dextp---"),this.regionChanged=!1),this.messages.length?ie.POST_MESSAGE_ENABLED?(e=n+i("---destpub-combined---")+this.messages.join("%01"),this.postMessage(e),this.messages=[],this.sendingMessages=!1):(e=this.messages.shift(),this.postMessage(n+e),setTimeout(function(){t.sendMessages()},this.messageSendingInterval)):this.sendingMessages=!1},postMessage:function(e){ee.postMessage(e,this.url,this.iframe.contentWindow),this.messagesPosted.push(e)},receiveMessage:function(e){var t,n=/^---destpub-to-parent---/;"string"==typeof e&&n.test(e)&&(t=e.replace(n,"").split("|"),"canSetThirdPartyCookies"===t[0]&&(this.canSetThirdPartyCookies="true"===t[1],this.receivedThirdPartyCookiesNotification=!0,this.requestToProcess()),this.messagesReceived.push(e))},processIDCallData:function(i){(null==this.url||i.subdomain&&"nosubdomainreturned"===this.subdomain)&&("string"==typeof e._subdomain&&e._subdomain.length?this.subdomain=e._subdomain:this.subdomain=i.subdomain||"",this.url=this.getUrl()),i.ibs instanceof Array&&i.ibs.length&&(this.doAttachIframe=!0),this.readyToAttachIframe()&&(e.idSyncAttachIframeOnWindowLoad?(t.windowLoaded||"complete"===n.readyState||"loaded"===n.readyState)&&this.attachIframe():this.attachIframeASAP()),"function"==typeof e.idSyncIDCallResult?e.idSyncIDCallResult(i):this.requestToProcess(i),"function"==typeof e.idSyncAfterIDCallResult&&e.idSyncAfterIDCallResult(i)},canMakeSyncIDCall:function(t,n){return e._forceSyncIDCall||!t||n-t>ie.DAYS_BETWEEN_SYNC_ID_CALLS},attachIframeASAP:function(){function e(){t.startedAttachingIframe||(n.body?t.attachIframe():setTimeout(e,30))}var t=this;e()}}},ae={audienceManagerServer:{},audienceManagerServerSecure:{},cookieDomain:{},cookieLifetime:{},cookieName:{},doesOptInApply:{},disableThirdPartyCalls:{},discardTrackingServerECID:{},idSyncAfterIDCallResult:{},idSyncAttachIframeOnWindowLoad:{},idSyncContainerID:{},idSyncDisable3rdPartySyncing:{},disableThirdPartyCookies:{},idSyncDisableSyncs:{},disableIdSyncs:{},idSyncIDCallResult:{},idSyncSSLUseAkamai:{},isCoopSafe:{},isIabContext:{},isOptInStorageEnabled:{},loadSSL:{},loadTimeout:{},marketingCloudServer:{},marketingCloudServerSecure:{},optInCookieDomain:{},optInStorageExpiry:{},overwriteCrossDomainMCIDAndAID:{},preOptInApprovals:{},previousPermissions:{},resetBeforeVersion:{},sdidParamExpiry:{},serverState:{},sessionCookieName:{},secureCookie:{},takeTimeoutMetrics:{},trackingServer:{},trackingServerSecure:{},whitelistIframeDomains:{},whitelistParentDomain:{}},oe={getConfigNames:function(){return Object.keys(ae)},getConfigs:function(){return ae},normalizeConfig:function(e){return"function"!=typeof e?e:e()}},se=function(e){var t={};return e.on=function(e,n,i){if(!n||"function"!=typeof n)throw new Error("[ON] Callback should be a function.");t.hasOwnProperty(e)||(t[e]=[]);var r=t[e].push({callback:n,context:i})-1;return function(){t[e].splice(r,1),t[e].length||delete t[e]}},e.publish=function(e){if(t.hasOwnProperty(e)){var n=[].slice.call(arguments,1);t[e].slice(0).forEach(function(e){e.callback.apply(e.context,n)})}},e.publish},le={PENDING:"pending",CHANGED:"changed",COMPLETE:"complete"},ce={AAM:"aam",ADCLOUD:"adcloud",ANALYTICS:"aa",CAMPAIGN:"campaign",ECID:"ecid",LIVEFYRE:"livefyre",TARGET:"target",VIDEO_ANALYTICS:"videoaa"},ue=(C={},t(C,ce.AAM,565),t(C,ce.ECID,565),C),de=(I={},t(I,ce.AAM,[1,2,5]),t(I,ce.ECID,[1,2,5]),I),fe=function(e){return Object.keys(e).map(function(t){return e[t]})}(ce),ge=function(){var e={};return e.callbacks=Object.create(null),e.add=function(t,n){if(!l(n))throw new Error("[callbackRegistryFactory] Make sure callback is a function or an array of functions.");e.callbacks[t]=e.callbacks[t]||[];var i=e.callbacks[t].push(n)-1;return function(){e.callbacks[t].splice(i,1)}},e.execute=function(t,n){if(e.callbacks[t]){n=void 0===n?[]:n,n=n instanceof Array?n:[n];try{for(;e.callbacks[t].length;){var i=e.callbacks[t].shift();"function"==typeof i?i.apply(null,n):i instanceof Array&&i[1].apply(i[0],n)}delete e.callbacks[t]}catch(e){}}},e.executeAll=function(t,n){(n||t&&!s(t))&&Object.keys(e.callbacks).forEach(function(n){var i=void 0!==t[n]?t[n]:"";e.execute(n,i)},e)},e.hasCallbacks=function(){return Boolean(Object.keys(e.callbacks).length)},e},pe=function(){},me=function(e){var t=window,n=t.console;return!!n&&"function"==typeof n[e]},he=function(e,t,n){return n()?function(){if(me(e)){for(var n=arguments.length,i=new Array(n),r=0;r<n;r++)i[r]=arguments[r];console[e].apply(console,[t].concat(i))}}:pe},_e=c,Ce=new _e("[ADOBE OPT-IN]"),Ie=function(t,n){return e(t)===n},ve=function(e,t){return e instanceof Array?e:Ie(e,"string")?[e]:t||[]},De=function(e){var t=Object.keys(e);return!!t.length&&t.every(function(t){return!0===e[t]})},Se=function(e){return!(!e||ye(e))&&ve(e).every(function(e){return fe.indexOf(e)>-1})},be=function(e,t){return e.reduce(function(e,n){return e[n]=t,e},{})},Ae=function(e){return JSON.parse(JSON.stringify(e))},ye=function(e){return"[object Array]"===Object.prototype.toString.call(e)&&!e.length},Oe=function(e){if(Ee(e))return e;try{return JSON.parse(e)}catch(e){return{}}},Me=function(e){return void 0===e||(Ee(e)?Se(Object.keys(e)):ke(e))},ke=function(e){try{var t=JSON.parse(e);return!!e&&Ie(e,"string")&&Se(Object.keys(t))}catch(e){return!1}},Ee=function(e){return null!==e&&Ie(e,"object")&&!1===Array.isArray(e)},Te=function(){},Le=function(e){return Ie(e,"function")?e():e},Pe=function(e,t){Me(e)||Ce.error("".concat(t))},we=function(e){return Object.keys(e).map(function(t){return e[t]})},Re=function(e){return we(e).filter(function(e,t,n){return n.indexOf(e)===t})},Fe=function(e){return function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.command,i=t.params,r=void 0===i?{}:i,a=t.callback,o=void 0===a?Te:a;if(!n||-1===n.indexOf("."))throw new Error("[OptIn.execute] Please provide a valid command.");try{var s=n.split("."),l=e[s[0]],c=s[1];if(!l||"function"!=typeof l[c])throw new Error("Make sure the plugin and API name exist.");var u=Object.assign(r,{callback:o});l[c].call(l,u)}catch(e){Ce.error("[execute] Something went wrong: "+e.message)}}};d.prototype=Object.create(Error.prototype),d.prototype.constructor=d;var Ne="fetchPermissions",xe="[OptIn#registerPlugin] Plugin is invalid.";f.Categories=ce,f.TimeoutError=d;var je=Object.freeze({OptIn:f,IabPlugin:m}),Ve={get:function(e){e=encodeURIComponent(e);var t=(";"+document.cookie).split(" ").join(";"),n=t.indexOf(";"+e+"="),i=n<0?n:t.indexOf(";",n+1);return n<0?"":decodeURIComponent(t.substring(n+2+e.length,i<0?t.length:i))},set:function(e,t,n){var i=h(n,"cookieLifetime"),r=h(n,"expires"),a=h(n,"domain"),o=h(n,"secure"),s=o?"Secure":"";if(r&&"SESSION"!==i&&"NONE"!==i){var l=""!==t?parseInt(i||0,10):-60;if(l)r=new Date,r.setTime(r.getTime()+1e3*l);else if(1===r){r=new Date;var c=r.getYear();r.setYear(c+2+(c<1900?1900:0))}}else r=0;return e&&"NONE"!==i?(document.cookie=encodeURIComponent(e)+"="+encodeURIComponent(t)+"; path=/;"+(r?" expires="+r.toGMTString()+";":"")+(a?" domain="+a+";":"")+s,this.get(e)===t):0},remove:function(e,t){var n=h(t,"domain")
;n=n?" domain="+n+";":"",document.cookie=encodeURIComponent(e)+"=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;"+n}},Ue=function(e,t){e.publishDestinations=function(n){var i=arguments[1],r=arguments[2];try{r="function"==typeof r?r:n.callback}catch(e){r=function(){}}var a=t;if(!a.readyToAttachIframePreliminary())return void r({error:"The destination publishing iframe is disabled in the Visitor library."});if("string"==typeof n){if(!n.length)return void r({error:"subdomain is not a populated string."});if(!(i instanceof Array&&i.length))return void r({error:"messages is not a populated array."});var o=!1;if(i.forEach(function(e){"string"==typeof e&&e.length&&(a.addMessage(e),o=!0)}),!o)return void r({error:"None of the messages are populated strings."})}else{if(!j.isObject(n))return void r({error:"Invalid parameters passed."});var s=n;if("string"!=typeof(n=s.subdomain)||!n.length)return void r({error:"config.subdomain is not a populated string."});var l=s.urlDestinations;if(!(l instanceof Array&&l.length))return void r({error:"config.urlDestinations is not a populated array."});var c=[];l.forEach(function(e){j.isObject(e)&&(e.hideReferrer?e.message&&a.addMessage(e.message):c.push(e))});!function e(){c.length&&setTimeout(function(){var t=new Image,n=c.shift();t.src=n.url,a.onPageDestinationsFired.push(n),e()},100)}()}a.iframe?(r({message:"The destination publishing iframe is already attached and loaded."}),a.requestToProcess()):!e.subdomain&&e._getField("MCMID")?(a.subdomain=n,a.doAttachIframe=!0,a.url=a.getUrl(),a.readyToAttachIframe()?(a.iframeLoadedCallbacks.push(function(e){r({message:"Attempted to attach and load the destination publishing iframe through this API call. Result: "+(e.message||"no result")})}),a.attachIframe()):r({error:"Encountered a problem in attempting to attach and load the destination publishing iframe through this API call."})):a.iframeLoadedCallbacks.push(function(e){r({message:"Attempted to attach and load the destination publishing iframe through normal Visitor API processing. Result: "+(e.message||"no result")})})}},He=je.OptIn;j.defineGlobalNamespace(),window.adobe.OptInCategories=He.Categories;var Be=function(t,n,i){function r(e){var t=e;return function(e){var n=e||h.location.href;try{var i=d._extractParamFromUri(n,t);if(i)return L.parsePipeDelimetedKeyValues(i)}catch(e){}}}function a(e){function t(e,t,n){e&&e.match(ie.VALID_VISITOR_ID_REGEX)&&(n===v&&(m=!0),t(e))}t(e[v],d.setMarketingCloudVisitorID,v),d._setFieldExpire(y,-1),t(e[b],d.setAnalyticsVisitorID)}function o(e){e=e||{},d._supplementalDataIDCurrent=e.supplementalDataIDCurrent||"",d._supplementalDataIDCurrentConsumed=e.supplementalDataIDCurrentConsumed||{},d._supplementalDataIDLast=e.supplementalDataIDLast||"",d._supplementalDataIDLastConsumed=e.supplementalDataIDLastConsumed||{}}function s(e){function t(e,t,n){return n=n?n+="|":n,n+=e+"="+encodeURIComponent(t)}function n(e,n){var i=n[0],r=n[1];return null!=r&&r!==O&&(e=t(i,r,e)),e}var i=e.reduce(n,"");return function(e){var t=L.getTimestampInSeconds();return e=e?e+="|":e,e+="TS="+t}(i)}function l(e){var t=e.minutesToLive,n="";return(d.idSyncDisableSyncs||d.disableIdSyncs)&&(n=n||"Error: id syncs have been disabled"),"string"==typeof e.dpid&&e.dpid.length||(n=n||"Error: config.dpid is empty"),"string"==typeof e.url&&e.url.length||(n=n||"Error: config.url is empty"),void 0===t?t=20160:(t=parseInt(t,10),(isNaN(t)||t<=0)&&(n=n||"Error: config.minutesToLive needs to be a positive number")),{error:n,ttl:t}}function c(){return!!d.configs.doesOptInApply&&!(f.optIn.isComplete&&u())}function u(){return d.configs.isIabContext?f.optIn.isApproved(f.optIn.Categories.ECID)&&p:f.optIn.isApproved(f.optIn.Categories.ECID)}if(!i||i.split("").reverse().join("")!==t)throw new Error("Please use `Visitor.getInstance` to instantiate Visitor.");var d=this,f=window.adobe,g="",p=!1,m=!1;d.version="4.3.0";var h=_,C=h.Visitor;C.version=d.version,C.AuthState=E.AUTH_STATE,C.OptOut=E.OPT_OUT,h.s_c_in||(h.s_c_il=[],h.s_c_in=0),d._c="Visitor",d._il=h.s_c_il,d._in=h.s_c_in,d._il[d._in]=d,h.s_c_in++,d._instanceType="regular",d._log={requests:[]},d.marketingCloudOrgID=t,d.cookieName="AMCV_"+t,d.sessionCookieName="AMCVS_"+t,d.cookieDomain=Q(),d.cookieDomain===h.location.hostname&&(d.cookieDomain=""),d.loadSSL=h.location.protocol.toLowerCase().indexOf("https")>=0,d.loadTimeout=3e4,d.CORSErrors=[],d.marketingCloudServer=d.audienceManagerServer="dpm.demdex.net",d.sdidParamExpiry=30;var I=null,v="MCMID",D="MCIDTS",S="A",b="MCAID",A="AAM",y="MCAAMB",O="NONE",M=function(e){return!Object.prototype[e]},k=ne(d);d.FIELDS=E.FIELDS,d.cookieRead=function(e){return Ve.get(e)},d.cookieWrite=function(e,t,n){var i=d.cookieLifetime?(""+d.cookieLifetime).toUpperCase():"",r=!1;return d.configs&&d.configs.secureCookie&&"https:"===location.protocol&&(r=!0),Ve.set(e,""+t,{expires:n,domain:d.cookieDomain,cookieLifetime:i,secure:r})},d.resetState=function(e){e?d._mergeServerState(e):o()},d._isAllowedDone=!1,d._isAllowedFlag=!1,d.isAllowed=function(){return d._isAllowedDone||(d._isAllowedDone=!0,(d.cookieRead(d.cookieName)||d.cookieWrite(d.cookieName,"T",1))&&(d._isAllowedFlag=!0)),"T"===d.cookieRead(d.cookieName)&&d._helpers.removeCookie(d.cookieName),d._isAllowedFlag},d.setMarketingCloudVisitorID=function(e){d._setMarketingCloudFields(e)},d._use1stPartyMarketingCloudServer=!1,d.getMarketingCloudVisitorID=function(e,t){d.marketingCloudServer&&d.marketingCloudServer.indexOf(".demdex.net")<0&&(d._use1stPartyMarketingCloudServer=!0);var n=d._getAudienceManagerURLData("_setMarketingCloudFields"),i=n.url;return d._getRemoteField(v,i,e,t,n)},d.getVisitorValues=function(e,t){var n={MCMID:{fn:d.getMarketingCloudVisitorID,args:[!0],context:d},MCOPTOUT:{fn:d.isOptedOut,args:[void 0,!0],context:d},MCAID:{fn:d.getAnalyticsVisitorID,args:[!0],context:d},MCAAMLH:{fn:d.getAudienceManagerLocationHint,args:[!0],context:d},MCAAMB:{fn:d.getAudienceManagerBlob,args:[!0],context:d}},i=t&&t.length?j.pluck(n,t):n;K(i,e)},d._currentCustomerIDs={},d._customerIDsHashChanged=!1,d._newCustomerIDsHash="",d.setCustomerIDs=function(t){function n(){d._customerIDsHashChanged=!1}if(!d.isOptedOut()&&t){if(!j.isObject(t)||j.isObjectEmpty(t))return!1;d._readVisitor();var i,r;for(i in t)if(M(i)&&(r=t[i]))if("object"===e(r)){var a={};r.id&&(a.id=r.id),void 0!=r.authState&&(a.authState=r.authState),d._currentCustomerIDs[i]=a}else d._currentCustomerIDs[i]={id:r};var o=d.getCustomerIDs(),s=d._getField("MCCIDH"),l="";s||(s=0);for(i in o)M(i)&&(r=o[i],l+=(l?"|":"")+i+"|"+(r.id?r.id:"")+(r.authState?r.authState:""));d._newCustomerIDsHash=String(d._hash(l)),d._newCustomerIDsHash!==s&&(d._customerIDsHashChanged=!0,d._mapCustomerIDs(n))}},d.getCustomerIDs=function(){d._readVisitor();var e,t,n={};for(e in d._currentCustomerIDs)M(e)&&(t=d._currentCustomerIDs[e],n[e]||(n[e]={}),t.id&&(n[e].id=t.id),void 0!=t.authState?n[e].authState=t.authState:n[e].authState=C.AuthState.UNKNOWN);return n},d.setAnalyticsVisitorID=function(e){d._setAnalyticsFields(e)},d.getAnalyticsVisitorID=function(e,t,n){if(!L.isTrackingServerPopulated()&&!n)return d._callCallback(e,[""]),"";var i="";if(n||(i=d.getMarketingCloudVisitorID(function(t){d.getAnalyticsVisitorID(e,!0)})),i||n){var r=n?d.marketingCloudServer:d.trackingServer,a="";d.loadSSL&&(n?d.marketingCloudServerSecure&&(r=d.marketingCloudServerSecure):d.trackingServerSecure&&(r=d.trackingServerSecure));var o={};if(r){var s="http"+(d.loadSSL?"s":"")+"://"+r+"/id",l="d_visid_ver="+d.version+"&mcorgid="+encodeURIComponent(d.marketingCloudOrgID)+(i?"&mid="+encodeURIComponent(i):"")+(d.idSyncDisable3rdPartySyncing||d.disableThirdPartyCookies?"&d_coppa=true":""),c=["s_c_il",d._in,"_set"+(n?"MarketingCloud":"Analytics")+"Fields"];a=s+"?"+l+"&callback=s_c_il%5B"+d._in+"%5D._set"+(n?"MarketingCloud":"Analytics")+"Fields",o.corsUrl=s+"?"+l,o.callback=c}return o.url=a,d._getRemoteField(n?v:b,a,e,t,o)}return""},d.getAudienceManagerLocationHint=function(e,t){if(d.getMarketingCloudVisitorID(function(t){d.getAudienceManagerLocationHint(e,!0)})){var n=d._getField(b);if(!n&&L.isTrackingServerPopulated()&&(n=d.getAnalyticsVisitorID(function(t){d.getAudienceManagerLocationHint(e,!0)})),n||!L.isTrackingServerPopulated()){var i=d._getAudienceManagerURLData(),r=i.url;return d._getRemoteField("MCAAMLH",r,e,t,i)}}return""},d.getLocationHint=d.getAudienceManagerLocationHint,d.getAudienceManagerBlob=function(e,t){if(d.getMarketingCloudVisitorID(function(t){d.getAudienceManagerBlob(e,!0)})){var n=d._getField(b);if(!n&&L.isTrackingServerPopulated()&&(n=d.getAnalyticsVisitorID(function(t){d.getAudienceManagerBlob(e,!0)})),n||!L.isTrackingServerPopulated()){var i=d._getAudienceManagerURLData(),r=i.url;return d._customerIDsHashChanged&&d._setFieldExpire(y,-1),d._getRemoteField(y,r,e,t,i)}}return""},d._supplementalDataIDCurrent="",d._supplementalDataIDCurrentConsumed={},d._supplementalDataIDLast="",d._supplementalDataIDLastConsumed={},d.getSupplementalDataID=function(e,t){d._supplementalDataIDCurrent||t||(d._supplementalDataIDCurrent=d._generateID(1));var n=d._supplementalDataIDCurrent;return d._supplementalDataIDLast&&!d._supplementalDataIDLastConsumed[e]?(n=d._supplementalDataIDLast,d._supplementalDataIDLastConsumed[e]=!0):n&&(d._supplementalDataIDCurrentConsumed[e]&&(d._supplementalDataIDLast=d._supplementalDataIDCurrent,d._supplementalDataIDLastConsumed=d._supplementalDataIDCurrentConsumed,d._supplementalDataIDCurrent=n=t?"":d._generateID(1),d._supplementalDataIDCurrentConsumed={}),n&&(d._supplementalDataIDCurrentConsumed[e]=!0)),n};var T=!1;d._liberatedOptOut=null,d.getOptOut=function(e,t){var n=d._getAudienceManagerURLData("_setMarketingCloudFields"),i=n.url;if(u())return d._getRemoteField("MCOPTOUT",i,e,t,n);if(d._registerCallback("liberatedOptOut",e),null!==d._liberatedOptOut)return d._callAllCallbacks("liberatedOptOut",[d._liberatedOptOut]),T=!1,d._liberatedOptOut;if(T)return null;T=!0;var r="liberatedGetOptOut";return n.corsUrl=n.corsUrl.replace(/dpm\.demdex\.net\/id\?/,"dpm.demdex.net/optOutStatus?"),n.callback=[r],_[r]=function(e){if(e===Object(e)){var t,n,i=j.parseOptOut(e,t,O);t=i.optOut,n=1e3*i.d_ottl,d._liberatedOptOut=t,setTimeout(function(){d._liberatedOptOut=null},n)}d._callAllCallbacks("liberatedOptOut",[t]),T=!1},k.fireCORS(n),null},d.isOptedOut=function(e,t,n){t||(t=C.OptOut.GLOBAL);var i=d.getOptOut(function(n){var i=n===C.OptOut.GLOBAL||n.indexOf(t)>=0;d._callCallback(e,[i])},n);return i?i===C.OptOut.GLOBAL||i.indexOf(t)>=0:null},d._fields=null,d._fieldsExpired=null,d._hash=function(e){var t,n,i=0;if(e)for(t=0;t<e.length;t++)n=e.charCodeAt(t),i=(i<<5)-i+n,i&=i;return i},d._generateID=te,d._generateLocalMID=function(){var e=d._generateID(0);return w.isClientSideMarketingCloudVisitorID=!0,e},d._callbackList=null,d._callCallback=function(e,t){try{"function"==typeof e?e.apply(h,t):e[1].apply(e[0],t)}catch(e){}},d._registerCallback=function(e,t){t&&(null==d._callbackList&&(d._callbackList={}),void 0==d._callbackList[e]&&(d._callbackList[e]=[]),d._callbackList[e].push(t))},d._callAllCallbacks=function(e,t){if(null!=d._callbackList){var n=d._callbackList[e];if(n)for(;n.length>0;)d._callCallback(n.shift(),t)}},d._addQuerystringParam=function(e,t,n,i){var r=encodeURIComponent(t)+"="+encodeURIComponent(n),a=L.parseHash(e),o=L.hashlessUrl(e);if(-1===o.indexOf("?"))return o+"?"+r+a;var s=o.split("?"),l=s[0]+"?",c=s[1];return l+L.addQueryParamAtLocation(c,r,i)+a},d._extractParamFromUri=function(e,t){var n=new RegExp("[\\?&#]"+t+"=([^&#]*)"),i=n.exec(e);if(i&&i.length)return decodeURIComponent(i[1])},d._parseAdobeMcFromUrl=r(ie.ADOBE_MC),d._parseAdobeMcSdidFromUrl=r(ie.ADOBE_MC_SDID),d._attemptToPopulateSdidFromUrl=function(e){var n=d._parseAdobeMcSdidFromUrl(e),i=1e9;n&&n.TS&&(i=L.getTimestampInSeconds()-n.TS),n&&n.SDID&&n.MCORGID===t&&i<d.sdidParamExpiry&&(d._supplementalDataIDCurrent=n.SDID,d._supplementalDataIDCurrentConsumed.SDID_URL_PARAM=!0)},d._attemptToPopulateIdsFromUrl=function(){var e=d._parseAdobeMcFromUrl();if(e&&e.TS){var n=L.getTimestampInSeconds(),i=n-e.TS;if(Math.floor(i/60)>ie.ADOBE_MC_TTL_IN_MIN||e.MCORGID!==t)return;a(e)}},d._mergeServerState=function(e){if(e)try{if(e=function(e){return L.isObject(e)?e:JSON.parse(e)}(e),e[d.marketingCloudOrgID]){var t=e[d.marketingCloudOrgID];!function(e){L.isObject(e)&&d.setCustomerIDs(e)}(t.customerIDs),o(t.sdid)}}catch(e){throw new Error("`serverState` has an invalid format.")}},d._timeout=null,d._loadData=function(e,t,n,i){t=d._addQuerystringParam(t,"d_fieldgroup",e,1),i.url=d._addQuerystringParam(i.url,"d_fieldgroup",e,1),i.corsUrl=d._addQuerystringParam(i.corsUrl,"d_fieldgroup",e,1),w.fieldGroupObj[e]=!0,i===Object(i)&&i.corsUrl&&"XMLHttpRequest"===k.corsMetadata.corsType&&k.fireCORS(i,n,e)},d._clearTimeout=function(e){null!=d._timeout&&d._timeout[e]&&(clearTimeout(d._timeout[e]),d._timeout[e]=0)},d._settingsDigest=0,d._getSettingsDigest=function(){if(!d._settingsDigest){var e=d.version;d.audienceManagerServer&&(e+="|"+d.audienceManagerServer),d.audienceManagerServerSecure&&(e+="|"+d.audienceManagerServerSecure),d._settingsDigest=d._hash(e)}return d._settingsDigest},d._readVisitorDone=!1,d._readVisitor=function(){if(!d._readVisitorDone){d._readVisitorDone=!0;var e,t,n,i,r,a,o=d._getSettingsDigest(),s=!1,l=d.cookieRead(d.cookieName),c=new Date;if(l||m||d.discardTrackingServerECID||(l=d.cookieRead(ie.FIRST_PARTY_SERVER_COOKIE)),null==d._fields&&(d._fields={}),l&&"T"!==l)for(l=l.split("|"),l[0].match(/^[\-0-9]+$/)&&(parseInt(l[0],10)!==o&&(s=!0),l.shift()),l.length%2==1&&l.pop(),e=0;e<l.length;e+=2)t=l[e].split("-"),n=t[0],i=l[e+1],t.length>1?(r=parseInt(t[1],10),a=t[1].indexOf("s")>0):(r=0,a=!1),s&&("MCCIDH"===n&&(i=""),r>0&&(r=c.getTime()/1e3-60)),n&&i&&(d._setField(n,i,1),r>0&&(d._fields["expire"+n]=r+(a?"s":""),(c.getTime()>=1e3*r||a&&!d.cookieRead(d.sessionCookieName))&&(d._fieldsExpired||(d._fieldsExpired={}),d._fieldsExpired[n]=!0)));!d._getField(b)&&L.isTrackingServerPopulated()&&(l=d.cookieRead("s_vi"))&&(l=l.split("|"),l.length>1&&l[0].indexOf("v1")>=0&&(i=l[1],e=i.indexOf("["),e>=0&&(i=i.substring(0,e)),i&&i.match(ie.VALID_VISITOR_ID_REGEX)&&d._setField(b,i)))}},d._appendVersionTo=function(e){var t="vVersion|"+d.version,n=e?d._getCookieVersion(e):null;return n?$.areVersionsDifferent(n,d.version)&&(e=e.replace(ie.VERSION_REGEX,t)):e+=(e?"|":"")+t,e},d._writeVisitor=function(){var e,t,n=d._getSettingsDigest();for(e in d._fields)M(e)&&d._fields[e]&&"expire"!==e.substring(0,6)&&(t=d._fields[e],n+=(n?"|":"")+e+(d._fields["expire"+e]?"-"+d._fields["expire"+e]:"")+"|"+t);n=d._appendVersionTo(n),d.cookieWrite(d.cookieName,n,1)},d._getField=function(e,t){return null==d._fields||!t&&d._fieldsExpired&&d._fieldsExpired[e]?null:d._fields[e]},d._setField=function(e,t,n){null==d._fields&&(d._fields={}),d._fields[e]=t,n||d._writeVisitor()},d._getFieldList=function(e,t){var n=d._getField(e,t);return n?n.split("*"):null},d._setFieldList=function(e,t,n){d._setField(e,t?t.join("*"):"",n)},d._getFieldMap=function(e,t){var n=d._getFieldList(e,t);if(n){var i,r={};for(i=0;i<n.length;i+=2)r[n[i]]=n[i+1];return r}return null},d._setFieldMap=function(e,t,n){var i,r=null;if(t){r=[];for(i in t)M(i)&&(r.push(i),r.push(t[i]))}d._setFieldList(e,r,n)},d._setFieldExpire=function(e,t,n){var i=new Date;i.setTime(i.getTime()+1e3*t),null==d._fields&&(d._fields={}),d._fields["expire"+e]=Math.floor(i.getTime()/1e3)+(n?"s":""),t<0?(d._fieldsExpired||(d._fieldsExpired={}),d._fieldsExpired[e]=!0):d._fieldsExpired&&(d._fieldsExpired[e]=!1),n&&(d.cookieRead(d.sessionCookieName)||d.cookieWrite(d.sessionCookieName,"1"))},d._findVisitorID=function(t){return t&&("object"===e(t)&&(t=t.d_mid?t.d_mid:t.visitorID?t.visitorID:t.id?t.id:t.uuid?t.uuid:""+t),t&&"NOTARGET"===(t=t.toUpperCase())&&(t=O),t&&(t===O||t.match(ie.VALID_VISITOR_ID_REGEX))||(t="")),t},d._setFields=function(t,n){if(d._clearTimeout(t),null!=d._loading&&(d._loading[t]=!1),w.fieldGroupObj[t]&&w.setState(t,!1),"MC"===t){!0!==w.isClientSideMarketingCloudVisitorID&&(w.isClientSideMarketingCloudVisitorID=!1);var i=d._getField(v);if(!i||d.overwriteCrossDomainMCIDAndAID){if(!(i="object"===e(n)&&n.mid?n.mid:d._findVisitorID(n))){if(d._use1stPartyMarketingCloudServer&&!d.tried1stPartyMarketingCloudServer)return d.tried1stPartyMarketingCloudServer=!0,void d.getAnalyticsVisitorID(null,!1,!0);i=d._generateLocalMID()}d._setField(v,i)}i&&i!==O||(i=""),"object"===e(n)&&((n.d_region||n.dcs_region||n.d_blob||n.blob)&&d._setFields(A,n),d._use1stPartyMarketingCloudServer&&n.mid&&d._setFields(S,{id:n.id})),d._callAllCallbacks(v,[i])}if(t===A&&"object"===e(n)){var r=604800;void 0!=n.id_sync_ttl&&n.id_sync_ttl&&(r=parseInt(n.id_sync_ttl,10));var a=P.getRegionAndCheckIfChanged(n,r);d._callAllCallbacks("MCAAMLH",[a]);var o=d._getField(y);(n.d_blob||n.blob)&&(o=n.d_blob,o||(o=n.blob),d._setFieldExpire(y,r),d._setField(y,o)),o||(o=""),d._callAllCallbacks(y,[o]),!n.error_msg&&d._newCustomerIDsHash&&d._setField("MCCIDH",d._newCustomerIDsHash)}if(t===S){var s=d._getField(b);s&&!d.overwriteCrossDomainMCIDAndAID||(s=d._findVisitorID(n),s?s!==O&&d._setFieldExpire(y,-1):s=O,d._setField(b,s)),s&&s!==O||(s=""),d._callAllCallbacks(b,[s])}if(d.idSyncDisableSyncs||d.disableIdSyncs)P.idCallNotProcesssed=!0;else{P.idCallNotProcesssed=!1;var l={};l.ibs=n.ibs,l.subdomain=n.subdomain,P.processIDCallData(l)}if(n===Object(n)){var c,f;u()&&d.isAllowed()&&(c=d._getField("MCOPTOUT"));var g=j.parseOptOut(n,c,O);c=g.optOut,f=g.d_ottl,d._setFieldExpire("MCOPTOUT",f,!0),d._setField("MCOPTOUT",c),d._callAllCallbacks("MCOPTOUT",[c])}},d._loading=null,d._getRemoteField=function(e,t,n,i,r){var a,o="",s=L.isFirstPartyAnalyticsVisitorIDCall(e),l={MCAAMLH:!0,MCAAMB:!0};if(u()&&d.isAllowed()){d._readVisitor(),o=d._getField(e,!0===l[e]);if(function(){return(!o||d._fieldsExpired&&d._fieldsExpired[e])&&(!d.disableThirdPartyCalls||s)}()){if(e===v||"MCOPTOUT"===e?a="MC":"MCAAMLH"===e||e===y?a=A:e===b&&(a=S),a)return!t||null!=d._loading&&d._loading[a]||(null==d._loading&&(d._loading={}),d._loading[a]=!0,d._loadData(a,t,function(t){if(!d._getField(e)){t&&w.setState(a,!0);var n="";e===v?n=d._generateLocalMID():a===A&&(n={error_msg:"timeout"}),d._setFields(a,n)}},r)),d._registerCallback(e,n),o||(t||d._setFields(a,{id:O}),"")}else o||(e===v?(d._registerCallback(e,n),o=d._generateLocalMID(),d.setMarketingCloudVisitorID(o)):e===b?(d._registerCallback(e,n),o="",d.setAnalyticsVisitorID(o)):(o="",i=!0))}return e!==v&&e!==b||o!==O||(o="",i=!0),n&&i&&d._callCallback(n,[o]),o},d._setMarketingCloudFields=function(e){d._readVisitor(),d._setFields("MC",e)},d._mapCustomerIDs=function(e){d.getAudienceManagerBlob(e,!0)},d._setAnalyticsFields=function(e){d._readVisitor(),d._setFields(S,e)},d._setAudienceManagerFields=function(e){d._readVisitor(),d._setFields(A,e)},d._getAudienceManagerURLData=function(e){var t=d.audienceManagerServer,n="",i=d._getField(v),r=d._getField(y,!0),a=d._getField(b),o=a&&a!==O?"&d_cid_ic=AVID%01"+encodeURIComponent(a):"";if(d.loadSSL&&d.audienceManagerServerSecure&&(t=d.audienceManagerServerSecure),t){var s,l,c=d.getCustomerIDs();if(c)for(s in c)M(s)&&(l=c[s],o+="&d_cid_ic="+encodeURIComponent(s)+"%01"+encodeURIComponent(l.id?l.id:"")+(l.authState?"%01"+l.authState:""));e||(e="_setAudienceManagerFields");var u="http"+(d.loadSSL?"s":"")+"://"+t+"/id",f="d_visid_ver="+d.version+(g&&-1!==u.indexOf("demdex.net")?"&gdpr=1&gdpr_force=1&gdpr_consent="+g:"")+"&d_rtbd=json&d_ver=2"+(!i&&d._use1stPartyMarketingCloudServer?"&d_verify=1":"")+"&d_orgid="+encodeURIComponent(d.marketingCloudOrgID)+"&d_nsid="+(d.idSyncContainerID||0)+(i?"&d_mid="+encodeURIComponent(i):"")+(d.idSyncDisable3rdPartySyncing||d.disableThirdPartyCookies?"&d_coppa=true":"")+(!0===I?"&d_coop_safe=1":!1===I?"&d_coop_unsafe=1":"")+(r?"&d_blob="+encodeURIComponent(r):"")+o,p=["s_c_il",d._in,e];return n=u+"?"+f+"&d_cb=s_c_il%5B"+d._in+"%5D."+e,{url:n,corsUrl:u+"?"+f,callback:p}}return{url:n}},d.appendVisitorIDsTo=function(e){try{var t=[[v,d._getField(v)],[b,d._getField(b)],["MCORGID",d.marketingCloudOrgID]];return d._addQuerystringParam(e,ie.ADOBE_MC,s(t))}catch(t){return e}},d.appendSupplementalDataIDTo=function(e,t){if(!(t=t||d.getSupplementalDataID(L.generateRandomString(),!0)))return e;try{var n=s([["SDID",t],["MCORGID",d.marketingCloudOrgID]]);return d._addQuerystringParam(e,ie.ADOBE_MC_SDID,n)}catch(t){return e}};var L={parseHash:function(e){var t=e.indexOf("#");return t>0?e.substr(t):""},hashlessUrl:function(e){var t=e.indexOf("#");return t>0?e.substr(0,t):e},addQueryParamAtLocation:function(e,t,n){var i=e.split("&");return n=null!=n?n:i.length,i.splice(n,0,t),i.join("&")},isFirstPartyAnalyticsVisitorIDCall:function(e,t,n){if(e!==b)return!1;var i;return t||(t=d.trackingServer),n||(n=d.trackingServerSecure),!("string"!=typeof(i=d.loadSSL?n:t)||!i.length)&&(i.indexOf("2o7.net")<0&&i.indexOf("omtrdc.net")<0)},isObject:function(e){return Boolean(e&&e===Object(e))},removeCookie:function(e){Ve.remove(e,{domain:d.cookieDomain})},isTrackingServerPopulated:function(){return!!d.trackingServer||!!d.trackingServerSecure},getTimestampInSeconds:function(){return Math.round((new Date).getTime()/1e3)},parsePipeDelimetedKeyValues:function(e){return e.split("|").reduce(function(e,t){var n=t.split("=");return e[n[0]]=decodeURIComponent(n[1]),e},{})},generateRandomString:function(e){e=e||5;for(var t="",n="abcdefghijklmnopqrstuvwxyz0123456789";e--;)t+=n[Math.floor(Math.random()*n.length)];return t},normalizeBoolean:function(e){return"true"===e||"false"!==e&&e},parseBoolean:function(e){return"true"===e||"false"!==e&&null},replaceMethodsWithFunction:function(e,t){for(var n in e)e.hasOwnProperty(n)&&"function"==typeof e[n]&&(e[n]=t);return e}};d._helpers=L;var P=re(d,C);d._destinationPublishing=P,d.timeoutMetricsLog=[];var w={isClientSideMarketingCloudVisitorID:null,MCIDCallTimedOut:null,AnalyticsIDCallTimedOut:null,AAMIDCallTimedOut:null,fieldGroupObj:{},setState:function(e,t){switch(e){case"MC":!1===t?!0!==this.MCIDCallTimedOut&&(this.MCIDCallTimedOut=!1):this.MCIDCallTimedOut=t;break;case S:!1===t?!0!==this.AnalyticsIDCallTimedOut&&(this.AnalyticsIDCallTimedOut=!1):this.AnalyticsIDCallTimedOut=t;break;case A:!1===t?!0!==this.AAMIDCallTimedOut&&(this.AAMIDCallTimedOut=!1):this.AAMIDCallTimedOut=t}}};d.isClientSideMarketingCloudVisitorID=function(){return w.isClientSideMarketingCloudVisitorID},d.MCIDCallTimedOut=function(){return w.MCIDCallTimedOut},d.AnalyticsIDCallTimedOut=function(){return w.AnalyticsIDCallTimedOut},d.AAMIDCallTimedOut=function(){return w.AAMIDCallTimedOut},d.idSyncGetOnPageSyncInfo=function(){return d._readVisitor(),d._getField("MCSYNCSOP")},d.idSyncByURL=function(e){if(!d.isOptedOut()){var t=l(e||{});if(t.error)return t.error;var n,i,r=e.url,a=encodeURIComponent,o=P;return r=r.replace(/^https:/,"").replace(/^http:/,""),n=j.encodeAndBuildRequest(["",e.dpid,e.dpuuid||""],","),i=["ibs",a(e.dpid),"img",a(r),t.ttl,"",n],o.addMessage(i.join("|")),o.requestToProcess(),"Successfully queued"}},d.idSyncByDataSource=function(e){if(!d.isOptedOut())return e===Object(e)&&"string"==typeof e.dpuuid&&e.dpuuid.length?(e.url="//dpm.demdex.net/ibs:dpid="+e.dpid+"&dpuuid="+e.dpuuid,d.idSyncByURL(e)):"Error: config or config.dpuuid is empty"},Ue(d,P),d._getCookieVersion=function(e){e=e||d.cookieRead(d.cookieName);var t=ie.VERSION_REGEX.exec(e);return t&&t.length>1?t[1]:null},d._resetAmcvCookie=function(e){var t=d._getCookieVersion();t&&!$.isLessThan(t,e)||L.removeCookie(d.cookieName)},d.setAsCoopSafe=function(){I=!0},d.setAsCoopUnsafe=function(){I=!1},function(){if(d.configs=Object.create(null),L.isObject(n))for(var e in n)M(e)&&(d[e]=n[e],d.configs[e]=n[e])}(),function(){[["getMarketingCloudVisitorID"],["setCustomerIDs",void 0],["getAnalyticsVisitorID"],["getAudienceManagerLocationHint"],["getLocationHint"],["getAudienceManagerBlob"]].forEach(function(e){var t=e[0],n=2===e.length?e[1]:"",i=d[t];d[t]=function(e){return u()&&d.isAllowed()?i.apply(d,arguments):("function"==typeof e&&d._callCallback(e,[n]),n)}})}(),d.init=function(){if(c())var e=f.optIn.fetchPermissions(function(){f.optIn.isApproved(f.optIn.Categories.ECID)&&(d.configs.isIabContext?f.optIn.execute({command:"iabPlugin.fetchConsentData",callback:function(t,n){if(p=!0,t)throw new Error("[IAB plugin] : "+t);n.gdprApplies&&(g=n.consentString),d.init(),e()}}):(d.init(),e()))},!0);else!function(){if(L.isObject(n)){d.idSyncContainerID=d.idSyncContainerID||0,I="boolean"==typeof d.isCoopSafe?d.isCoopSafe:L.parseBoolean(d.isCoopSafe),d.resetBeforeVersion&&d._resetAmcvCookie(d.resetBeforeVersion),d._attemptToPopulateIdsFromUrl(),d._attemptToPopulateSdidFromUrl(),d._readVisitor();var e=d._getField(D),t=Math.ceil((new Date).getTime()/ie.MILLIS_PER_DAY);d.idSyncDisableSyncs||d.disableIdSyncs||!P.canMakeSyncIDCall(e,t)||(d._setFieldExpire(y,-1),d._setField(D,t)),d.getMarketingCloudVisitorID(),d.getAudienceManagerLocationHint(),d.getAudienceManagerBlob(),d._mergeServerState(d.serverState)}else d._attemptToPopulateIdsFromUrl(),d._attemptToPopulateSdidFromUrl()}(),function(){if(!d.idSyncDisableSyncs&&!d.disableIdSyncs){P.checkDPIframeSrc();var e=function(){var e=P;e.readyToAttachIframe()&&e.attachIframe()};h.addEventListener("load",function(){C.windowLoaded=!0,e()});try{ee.receiveMessage(function(e){P.receiveMessage(e.data)},P.iframeHost)}catch(e){}}}(),function(){d.whitelistIframeDomains&&ie.POST_MESSAGE_ENABLED&&(d.whitelistIframeDomains=d.whitelistIframeDomains instanceof Array?d.whitelistIframeDomains:[d.whitelistIframeDomains],d.whitelistIframeDomains.forEach(function(e){var n=new B(t,e),i=J(d,n);ee.receiveMessage(i,e)}))}()}};Be.config=oe,_.Visitor=Be;var Ge=Be,qe=je.OptIn,Ye=je.IabPlugin;return Ge.getInstance=function(e,t){if(!e)throw new Error("Visitor requires Adobe Marketing Cloud Org ID.");e.indexOf("@")<0&&(e+="@AdobeOrg");var n=function(){var t=_.s_c_il;if(t)for(var n=0;n<t.length;n++){var i=t[n];if(i&&"Visitor"===i._c&&i.marketingCloudOrgID===e)return i}}();if(n)return n;var i=function(){if(j.isObject(t))return Object.keys(t).reduce(function(e,n){var i="doesOptInApply"!==n?t[n]:oe.normalizeConfig(t[n]),r=j.normalizeBoolean(i);return e[n]=r,e},Object.create(null))}();!function(e){_.adobe.optIn=_.adobe.optIn||function(){var t=j.pluck(e,["doesOptInApply","previousPermissions","preOptInApprovals","isOptInStorageEnabled","optInStorageExpiry","isIabContext"]),n=e.optInCookieDomain||e.cookieDomain;n=n||Q(),n=n===window.location.hostname?"":n,t.optInCookieDomain=n;var i=new qe(t,{cookies:Ve});if(t.isIabContext){var r=new Ye(window.__cmp);i.registerPlugin(r)}return i}()}(i||{});var r=e,a=r.split("").reverse().join(""),o=new Ge(e,null,a);j.isObject(i)&&i.cookieDomain&&(o.cookieDomain=i.cookieDomain),function(){_.s_c_il.splice(--_.s_c_in,1)}();var s=j.getIeVersion();if("number"==typeof s&&s<10)return o._helpers.replaceMethodsWithFunction(o,function(){});var l=function(){try{return _.self!==_.parent}catch(e){return!0}}()&&!function(e){return e.cookieWrite("TEST_AMCV_COOKIE","T",1),"T"===e.cookieRead("TEST_AMCV_COOKIE")&&(e._helpers.removeCookie("TEST_AMCV_COOKIE"),!0)}(o)&&_.parent?new q(e,i,o,_.parent):new Ge(e,i,a);return o=null,l.init(),l},function(){function e(){Ge.windowLoaded=!0}_.addEventListener?_.addEventListener("load",e):_.attachEvent&&_.attachEvent("onload",e),Ge.codeLoadEnd=(new Date).getTime()}(),Ge}();

/* s init */

var sng = s_gi(prmOm.account);

if ('pn' != 'Avangate' && typeof s != 'object') var s = sng;

sng.cookieDomainPeriods = prmOm.cookieDomainPeriods;
sng.visitor = Visitor.getInstance('983502BE532960BE0A490D4C@AdobeOrg', {
	trackingServer: prmOm.trackingServer,
	trackingServerSecure: prmOm.trackingServerSecure,
	cookieDomain: prmOm.cookieDomain
});
sng.charSet = prmOm.pageCharset;
sng.trackInlineStats = false;
sng.linkLeaveQueryString = true;
sng.trackDownloadLinks = false;
sng.trackExternalLinks = false;
sng.linkInternalFilters = '';
sng.linkTrackVars = '';
sng.linkTrackEvents = '';
sng.useForcedLinkTracking = true;
sng.forcedLinkTrackingTimeout = 250;
sng.usePlugins = false;
sng.visitorNamespace = 'kaspersky';
sng.dc = 122;
sng.trackingServer = prmOm.trackingServer;
sng.trackingServerSecure = prmOm.trackingServerSecure;

/*
 * Plugin: getQueryParam 2.3
 */
sng.getQueryParam=new Function("p","d","u",""
+"var s=this,v='',i,t;d=d?d:'';u=u?u:(s.pageURL?s.pageURL:s.wd.locati"
+"on);if(u=='f')u=s.gtfs().location;while(p){i=p.indexOf(',');i=i<0?p"
+".length:i;t=s.p_gpv(p.substring(0,i),u+'');if(t){t=t.indexOf('#')>-"
+"1?t.substring(0,t.indexOf('#')):t;}if(t)v+=v?d+t:t;p=p.substring(i="
+"=p.length?i:i+1)}return v");
sng.p_gpv=new Function("k","u",""
+"var s=this,v='',i=u.indexOf('?'),q;if(k&&i>-1){q=u.substring(i+1);v"
+"=s.pt(q,'&','p_gvf',k)}return v");
sng.p_gvf=new Function("t","k",""
+"if(t){var s=this,i=t.indexOf('='),p=i<0?t:t.substring(0,i),v=i<0?'T"
+"rue':t.substring(i+1);if(p.toLowerCase()==k.toLowerCase())return s."
+"epa(v)}return ''");

/*
* Plugin Utility: apl v1.1
*/
sng.apl=new Function("L","v","d","u",""
+"var s=this,m=0;if(!L)L='';if(u){var i,n,a=s.split(L,d);for(i=0;i<a."
+"length;i++){n=a[i];m=m||(u==1?(n==v):(n.toLowerCase()==v.toLowerCas"
+"e()));}}if(!m)L=L?L+d+v:v;return L");

/*
 * Utility Function: split v1.5 - split a string (JS 1.0 compatible)
 */
sng.split=new Function("l","d",""
+"var i,x=0,a=new Array;while(l){i=l.indexOf(d);i=i>-1?i:l.length;a[x"
+"++]=l.substring(0,i);l=l.substring(i+d.length);}return a");

/*
 * Utility Function: join
 */
sng.join = new Function("v","p",""
+"var s = this;var f,b,d,w;if(p){f=p.front?p.front:'';b=p.back?p.back"
+":'';d=p.delim?p.delim:'';w=p.wrap?p.wrap:'';}var str='';for(var x=0"
+";x<v.length;x++){if(typeof(v[x])=='object' )str+=s.join( v[x],p);el"
+"se str+=w+v[x]+w;if(x<v.length-1)str+=d;}return f+str+b;");

/*
 * Plugin Utility: Replace v1.0
 */
sng.repl=new Function("x","o","n",""
+"var i=x.indexOf(o),l=n.length;while(x&&i>=0){x=x.substring(0,i)+n+x."
+"substring(i+o.length);i=x.indexOf(o,i+l)}return x");

/*
 * Plugins: getCartOpen, resetGetCartOpen, getCheckout
 */
sng.getCartOpen=new Function("c",""
+"var s=this,t=new Date,e=s.events?s.events:'',i=0;t.setTime(t.getTim"
+"e()+1800000);if(s.Util.cookieRead(c)||e.indexOf('scOpen')>-1){if(!s.Util.cookieWrite(c,1,t))"
+"{s.Util.cookieWrite(c,1,0)}}else{if(e.indexOf('scAdd')>-1){if(s.Util.cookieWrite(c,1,t)){i=1}"
+"else if(s.Util.cookieWrite(c,1,0)){i=1}}}if(i){e=e+',scOpen'}return e");
sng.resetGetCartOpen=new Function("c",""
+"var s=this,t=new Date,e=s.events?s.events:'';t.setTime(t.getTime()+"
+"10000);if(e.indexOf('purchase')>-1){if(s.Util.cookieRead(c)||e.indexOf('scOpen'"
+")>-1){if(!s.Util.cookieWrite(c,'',t)){s.Util.cookieWrite(c,'',0);}}}return e");
sng.getCheckout=new Function("c",""
+"var s=this,t=new Date,e=s.events?s.events:'';t.setTime(t.getTime()+"
+"1800000);if(e.indexOf('scCheckout')>-1){if(s.Util.cookieRead(c)){e=s.repl(s.rep"
+"l(e,'scCheckout',''),',,',',')}if(!s.Util.cookieWrite(c,1,t)){s.Util.cookieWrite(c,1,0)}}t.se"
+"tTime(t.getTime()+10000);if(s.Util.cookieRead(c)&&e.indexOf('purchase')>-1){if("
+"!s.Util.cookieWrite(c,'',t)){s.Util.cookieWrite(c,'',0);}}return e");

/*
prmOm.jsInitEndTime = new Date().getTime();
console.log('OMNITURE: jsInit = ' + (prmOm.jsInitEndTime - prmOm.jsInitStartTime) + ' ms');
omRemoveCookie('omJsInitStartTime');
*/

// Auto Tracking Page View On Load

if (kaspersky.trackPageViewOnLoad !== 0 && prmOm.siteType != 'IFrame') { // HOTFIX
	trackPageView(kaspersky.pageName || kaspersky.pagename);
}

/*
 ============== DO NOT ALTER ANYTHING BELOW THIS LINE ! ===============

AppMeasurement for JavaScript version: 2.15.0
Copyright 1996-2016 Adobe, Inc. All Rights Reserved
More info available at http://www.adobe.com/marketing-cloud.html
*/
function AppMeasurement(r){var a=this;a.version="2.15.0";var k=window;k.s_c_in||(k.s_c_il=[],k.s_c_in=0);a._il=k.s_c_il;a._in=k.s_c_in;a._il[a._in]=a;k.s_c_in++;a._c="s_c";var q=k.AppMeasurement.ac;q||(q=null);var p=k,m,s;try{for(m=p.parent,s=p.location;m&&m.location&&s&&""+m.location!=""+s&&p.location&&""+m.location!=""+p.location&&m.location.host==s.host;)p=m,m=p.parent}catch(u){}a.D=function(a){try{console.log(a)}catch(b){}};a.Pa=function(a){return""+parseInt(a)==""+a};a.replace=function(a,b,d){return!a||
0>a.indexOf(b)?a:a.split(b).join(d)};a.escape=function(c){var b,d;if(!c)return c;c=encodeURIComponent(c);for(b=0;7>b;b++)d="+~!*()'".substring(b,b+1),0<=c.indexOf(d)&&(c=a.replace(c,d,"%"+d.charCodeAt(0).toString(16).toUpperCase()));return c};a.unescape=function(c){if(!c)return c;c=0<=c.indexOf("+")?a.replace(c,"+"," "):c;try{return decodeURIComponent(c)}catch(b){}return unescape(c)};a.Hb=function(){var c=k.location.hostname,b=a.fpCookieDomainPeriods,d;b||(b=a.cookieDomainPeriods);if(c&&!a.Ha&&!/^[0-9.]+$/.test(c)&&
(b=b?parseInt(b):2,b=2<b?b:2,d=c.lastIndexOf("."),0<=d)){for(;0<=d&&1<b;)d=c.lastIndexOf(".",d-1),b--;a.Ha=0<d?c.substring(d):c}return a.Ha};a.c_r=a.cookieRead=function(c){c=a.escape(c);var b=" "+a.d.cookie,d=b.indexOf(" "+c+"="),f=0>d?d:b.indexOf(";",d);c=0>d?"":a.unescape(b.substring(d+2+c.length,0>f?b.length:f));return"[[B]]"!=c?c:""};a.c_w=a.cookieWrite=function(c,b,d){var f=a.Hb(),e=a.cookieLifetime,g;b=""+b;e=e?(""+e).toUpperCase():"";d&&"SESSION"!=e&&"NONE"!=e&&((g=""!=b?parseInt(e?e:0):-60)?
(d=new Date,d.setTime(d.getTime()+1E3*g)):1===d&&(d=new Date,g=d.getYear(),d.setYear(g+2+(1900>g?1900:0))));return c&&"NONE"!=e?(a.d.cookie=a.escape(c)+"="+a.escape(""!=b?b:"[[B]]")+"; path=/;"+(d&&"SESSION"!=e?" expires="+d.toUTCString()+";":"")+(f?" domain="+f+";":""),a.cookieRead(c)==b):0};a.Eb=function(){var c=a.Util.getIeVersion();"number"===typeof c&&10>c&&(a.unsupportedBrowser=!0,a.sb(a,function(){}))};a.sb=function(a,b){for(var d in a)a.hasOwnProperty(d)&&"function"===typeof a[d]&&(a[d]=b)};
a.M=[];a.fa=function(c,b,d){if(a.Ia)return 0;a.maxDelay||(a.maxDelay=250);var f=0,e=(new Date).getTime()+a.maxDelay,g=a.d.visibilityState,h=["webkitvisibilitychange","visibilitychange"];g||(g=a.d.webkitVisibilityState);if(g&&"prerender"==g){if(!a.ga)for(a.ga=1,d=0;d<h.length;d++)a.d.addEventListener(h[d],function(){var c=a.d.visibilityState;c||(c=a.d.webkitVisibilityState);"visible"==c&&(a.ga=0,a.delayReady())});f=1;e=0}else d||a.o("_d")&&(f=1);f&&(a.M.push({m:c,a:b,t:e}),a.ga||setTimeout(a.delayReady,
a.maxDelay));return f};a.delayReady=function(){var c=(new Date).getTime(),b=0,d;for(a.o("_d")?b=1:a.za();0<a.M.length;){d=a.M.shift();if(b&&!d.t&&d.t>c){a.M.unshift(d);setTimeout(a.delayReady,parseInt(a.maxDelay/2));break}a.Ia=1;a[d.m].apply(a,d.a);a.Ia=0}};a.setAccount=a.sa=function(c){var b,d;if(!a.fa("setAccount",arguments))if(a.account=c,a.allAccounts)for(b=a.allAccounts.concat(c.split(",")),a.allAccounts=[],b.sort(),d=0;d<b.length;d++)0!=d&&b[d-1]==b[d]||a.allAccounts.push(b[d]);else a.allAccounts=
c.split(",")};a.foreachVar=function(c,b){var d,f,e,g,h="";e=f="";if(a.lightProfileID)d=a.Q,(h=a.lightTrackVars)&&(h=","+h+","+a.ka.join(",")+",");else{d=a.g;if(a.pe||a.linkType)h=a.linkTrackVars,f=a.linkTrackEvents,a.pe&&(e=a.pe.substring(0,1).toUpperCase()+a.pe.substring(1),a[e]&&(h=a[e].Yb,f=a[e].Xb));h&&(h=","+h+","+a.G.join(",")+",");f&&h&&(h+=",events,")}b&&(b=","+b+",");for(f=0;f<d.length;f++)e=d[f],(g=a[e])&&(!h||0<=h.indexOf(","+e+","))&&(!b||0<=b.indexOf(","+e+","))&&c(e,g)};a.q=function(c,
b,d,f,e){var g="",h,l,k,n,m=0;"contextData"==c&&(c="c");if(b){for(h in b)if(!(Object.prototype[h]||e&&h.substring(0,e.length)!=e)&&b[h]&&(!d||0<=d.indexOf(","+(f?f+".":"")+h+","))){k=!1;if(m)for(l=0;l<m.length;l++)h.substring(0,m[l].length)==m[l]&&(k=!0);if(!k&&(""==g&&(g+="&"+c+"."),l=b[h],e&&(h=h.substring(e.length)),0<h.length))if(k=h.indexOf("."),0<k)l=h.substring(0,k),k=(e?e:"")+l+".",m||(m=[]),m.push(k),g+=a.q(l,b,d,f,k);else if("boolean"==typeof l&&(l=l?"true":"false"),l){if("retrieveLightData"==
f&&0>e.indexOf(".contextData."))switch(k=h.substring(0,4),n=h.substring(4),h){case "transactionID":h="xact";break;case "channel":h="ch";break;case "campaign":h="v0";break;default:a.Pa(n)&&("prop"==k?h="c"+n:"eVar"==k?h="v"+n:"list"==k?h="l"+n:"hier"==k&&(h="h"+n,l=l.substring(0,255)))}g+="&"+a.escape(h)+"="+a.escape(l)}}""!=g&&(g+="&."+c)}return g};a.usePostbacks=0;a.Kb=function(){var c="",b,d,f,e,g,h,l,k,n="",m="",p=e="",r=a.V();if(a.lightProfileID)b=a.Q,(n=a.lightTrackVars)&&(n=","+n+","+a.ka.join(",")+
",");else{b=a.g;if(a.pe||a.linkType)n=a.linkTrackVars,m=a.linkTrackEvents,a.pe&&(e=a.pe.substring(0,1).toUpperCase()+a.pe.substring(1),a[e]&&(n=a[e].Yb,m=a[e].Xb));n&&(n=","+n+","+a.G.join(",")+",");m&&(m=","+m+",",n&&(n+=",events,"));a.events2&&(p+=(""!=p?",":"")+a.events2)}if(r&&a.xa()&&r.getCustomerIDs){e=q;if(g=r.getCustomerIDs())for(d in g)Object.prototype[d]||(f=g[d],"object"==typeof f&&(e||(e={}),f.id&&(e[d+".id"]=f.id),f.authState&&(e[d+".as"]=f.authState)));e&&(c+=a.q("cid",e))}a.AudienceManagement&&
a.AudienceManagement.isReady()&&(c+=a.q("d",a.AudienceManagement.getEventCallConfigParams()));for(d=0;d<b.length;d++){e=b[d];g=a[e];f=e.substring(0,4);h=e.substring(4);g||("events"==e&&p?(g=p,p=""):"marketingCloudOrgID"==e&&r&&a.X("ECID")&&(g=r.marketingCloudOrgID));if(g&&(!n||0<=n.indexOf(","+e+","))){switch(e){case "customerPerspective":e="cp";break;case "marketingCloudOrgID":e="mcorgid";break;case "supplementalDataID":e="sdid";break;case "timestamp":e="ts";break;case "dynamicVariablePrefix":e=
"D";break;case "visitorID":e="vid";break;case "marketingCloudVisitorID":e="mid";break;case "analyticsVisitorID":e="aid";break;case "audienceManagerLocationHint":e="aamlh";break;case "audienceManagerBlob":e="aamb";break;case "authState":e="as";break;case "pageURL":e="g";255<g.length&&(a.pageURLRest=g.substring(255),g=g.substring(0,255));break;case "pageURLRest":e="-g";break;case "referrer":e="r";break;case "vmk":case "visitorMigrationKey":e="vmt";break;case "visitorMigrationServer":e="vmf";a.ssl&&
a.visitorMigrationServerSecure&&(g="");break;case "visitorMigrationServerSecure":e="vmf";!a.ssl&&a.visitorMigrationServer&&(g="");break;case "charSet":e="ce";break;case "visitorNamespace":e="ns";break;case "cookieDomainPeriods":e="cdp";break;case "cookieLifetime":e="cl";break;case "variableProvider":e="vvp";break;case "currencyCode":e="cc";break;case "channel":e="ch";break;case "transactionID":e="xact";break;case "campaign":e="v0";break;case "latitude":e="lat";break;case "longitude":e="lon";break;
case "resolution":e="s";break;case "colorDepth":e="c";break;case "javascriptVersion":e="j";break;case "javaEnabled":e="v";break;case "cookiesEnabled":e="k";break;case "browserWidth":e="bw";break;case "browserHeight":e="bh";break;case "connectionType":e="ct";break;case "homepage":e="hp";break;case "events":p&&(g+=(""!=g?",":"")+p);if(m)for(h=g.split(","),g="",f=0;f<h.length;f++)l=h[f],k=l.indexOf("="),0<=k&&(l=l.substring(0,k)),k=l.indexOf(":"),0<=k&&(l=l.substring(0,k)),0<=m.indexOf(","+l+",")&&(g+=
(g?",":"")+h[f]);break;case "events2":g="";break;case "contextData":c+=a.q("c",a[e],n,e);g="";break;case "lightProfileID":e="mtp";break;case "lightStoreForSeconds":e="mtss";a.lightProfileID||(g="");break;case "lightIncrementBy":e="mti";a.lightProfileID||(g="");break;case "retrieveLightProfiles":e="mtsr";break;case "deleteLightProfiles":e="mtsd";break;case "retrieveLightData":a.retrieveLightProfiles&&(c+=a.q("mts",a[e],n,e));g="";break;default:a.Pa(h)&&("prop"==f?e="c"+h:"eVar"==f?e="v"+h:"list"==
f?e="l"+h:"hier"==f&&(e="h"+h,g=g.substring(0,255)))}g&&(c+="&"+e+"="+("pev"!=e.substring(0,3)?a.escape(g):g))}"pev3"==e&&a.e&&(c+=a.e)}a.ja&&(c+="&lrt="+a.ja,a.ja=null);return c};a.C=function(a){var b=a.tagName;if("undefined"!=""+a.ec||"undefined"!=""+a.Tb&&"HTML"!=(""+a.Tb).toUpperCase())return"";b=b&&b.toUpperCase?b.toUpperCase():"";"SHAPE"==b&&(b="");b&&(("INPUT"==b||"BUTTON"==b)&&a.type&&a.type.toUpperCase?b=a.type.toUpperCase():!b&&a.href&&(b="A"));return b};a.La=function(a){var b=k.location,
d=a.href?a.href:"",f,e,g;f=d.indexOf(":");e=d.indexOf("?");g=d.indexOf("/");d&&(0>f||0<=e&&f>e||0<=g&&f>g)&&(e=a.protocol&&1<a.protocol.length?a.protocol:b.protocol?b.protocol:"",f=b.pathname.lastIndexOf("/"),d=(e?e+"//":"")+(a.host?a.host:b.host?b.host:"")+("/"!=d.substring(0,1)?b.pathname.substring(0,0>f?0:f)+"/":"")+d);return d};a.N=function(c){var b=a.C(c),d,f,e="",g=0;return b&&(d=c.protocol,f=c.onclick,!c.href||"A"!=b&&"AREA"!=b||f&&d&&!(0>d.toLowerCase().indexOf("javascript"))?f?(e=a.replace(a.replace(a.replace(a.replace(""+
f,"\r",""),"\n",""),"\t","")," ",""),g=2):"INPUT"==b||"SUBMIT"==b?(c.value?e=c.value:c.innerText?e=c.innerText:c.textContent&&(e=c.textContent),g=3):"IMAGE"==b&&c.src&&(e=c.src):e=a.La(c),e)?{id:e.substring(0,100),type:g}:0};a.bc=function(c){for(var b=a.C(c),d=a.N(c);c&&!d&&"BODY"!=b;)if(c=c.parentElement?c.parentElement:c.parentNode)b=a.C(c),d=a.N(c);d&&"BODY"!=b||(c=0);c&&(b=c.onclick?""+c.onclick:"",0<=b.indexOf(".tl(")||0<=b.indexOf(".trackLink("))&&(c=0);return c};a.Sb=function(){var c,b,d=a.linkObject,
f=a.linkType,e=a.linkURL,g,h;a.la=1;d||(a.la=0,d=a.clickObject);if(d){c=a.C(d);for(b=a.N(d);d&&!b&&"BODY"!=c;)if(d=d.parentElement?d.parentElement:d.parentNode)c=a.C(d),b=a.N(d);b&&"BODY"!=c||(d=0);if(d&&!a.linkObject){var l=d.onclick?""+d.onclick:"";if(0<=l.indexOf(".tl(")||0<=l.indexOf(".trackLink("))d=0}}else a.la=1;!e&&d&&(e=a.La(d));e&&!a.linkLeaveQueryString&&(g=e.indexOf("?"),0<=g&&(e=e.substring(0,g)));if(!f&&e){var m=0,n=0,p;if(a.trackDownloadLinks&&a.linkDownloadFileTypes)for(l=e.toLowerCase(),
g=l.indexOf("?"),h=l.indexOf("#"),0<=g?0<=h&&h<g&&(g=h):g=h,0<=g&&(l=l.substring(0,g)),g=a.linkDownloadFileTypes.toLowerCase().split(","),h=0;h<g.length;h++)(p=g[h])&&l.substring(l.length-(p.length+1))=="."+p&&(f="d");if(a.trackExternalLinks&&!f&&(l=e.toLowerCase(),a.Oa(l)&&(a.linkInternalFilters||(a.linkInternalFilters=k.location.hostname),g=0,a.linkExternalFilters?(g=a.linkExternalFilters.toLowerCase().split(","),m=1):a.linkInternalFilters&&(g=a.linkInternalFilters.toLowerCase().split(",")),g))){for(h=
0;h<g.length;h++)p=g[h],0<=l.indexOf(p)&&(n=1);n?m&&(f="e"):m||(f="e")}}a.linkObject=d;a.linkURL=e;a.linkType=f;if(a.trackClickMap||a.trackInlineStats)a.e="",d&&(f=a.pageName,e=1,d=d.sourceIndex,f||(f=a.pageURL,e=0),k.s_objectID&&(b.id=k.s_objectID,d=b.type=1),f&&b&&b.id&&c&&(a.e="&pid="+a.escape(f.substring(0,255))+(e?"&pidt="+e:"")+"&oid="+a.escape(b.id.substring(0,100))+(b.type?"&oidt="+b.type:"")+"&ot="+c+(d?"&oi="+d:"")))};a.Lb=function(){var c=a.la,b=a.linkType,d=a.linkURL,f=a.linkName;b&&(d||
f)&&(b=b.toLowerCase(),"d"!=b&&"e"!=b&&(b="o"),a.pe="lnk_"+b,a.pev1=d?a.escape(d):"",a.pev2=f?a.escape(f):"",c=1);a.abort&&(c=0);if(a.trackClickMap||a.trackInlineStats||a.Ob()){var b={},d=0,e=a.nb(),g=e?e.split("&"):0,h,l,k,e=0;if(g)for(h=0;h<g.length;h++)l=g[h].split("="),f=a.unescape(l[0]).split(","),l=a.unescape(l[1]),b[l]=f;f=a.account.split(",");h={};for(k in a.contextData)k&&!Object.prototype[k]&&"a.activitymap."==k.substring(0,14)&&(h[k]=a.contextData[k],a.contextData[k]="");a.e=a.q("c",h)+
(a.e?a.e:"");if(c||a.e){c&&!a.e&&(e=1);for(l in b)if(!Object.prototype[l])for(k=0;k<f.length;k++)for(e&&(g=b[l].join(","),g==a.account&&(a.e+=("&"!=l.charAt(0)?"&":"")+l,b[l]=[],d=1)),h=0;h<b[l].length;h++)g=b[l][h],g==f[k]&&(e&&(a.e+="&u="+a.escape(g)+("&"!=l.charAt(0)?"&":"")+l+"&u=0"),b[l].splice(h,1),d=1);c||(d=1);if(d){e="";h=2;!c&&a.e&&(e=a.escape(f.join(","))+"="+a.escape(a.e),h=1);for(l in b)!Object.prototype[l]&&0<h&&0<b[l].length&&(e+=(e?"&":"")+a.escape(b[l].join(","))+"="+a.escape(l),
h--);a.tb(e)}}}return c};a.nb=function(){if(a.useLinkTrackSessionStorage){if(a.Ca())return k.sessionStorage.getItem(a.R)}else return a.cookieRead(a.R)};a.Ca=function(){return k.sessionStorage?!0:!1};a.tb=function(c){a.useLinkTrackSessionStorage?a.Ca()&&k.sessionStorage.setItem(a.R,c):a.cookieWrite(a.R,c)};a.Mb=function(){if(!a.Wb){var c=new Date,b=p.location,d,f,e=f=d="",g="",h="",l="1.2",k=a.cookieWrite("s_cc","true",0)?"Y":"N",m="",q="";if(c.setUTCDate&&(l="1.3",(0).toPrecision&&(l="1.5",c=[],c.forEach))){l=
"1.6";f=0;d={};try{f=new Iterator(d),f.next&&(l="1.7",c.reduce&&(l="1.8",l.trim&&(l="1.8.1",Date.parse&&(l="1.8.2",Object.create&&(l="1.8.5")))))}catch(r){}}d=screen.width+"x"+screen.height;e=navigator.javaEnabled()?"Y":"N";f=screen.pixelDepth?screen.pixelDepth:screen.colorDepth;g=a.w.innerWidth?a.w.innerWidth:a.d.documentElement.offsetWidth;h=a.w.innerHeight?a.w.innerHeight:a.d.documentElement.offsetHeight;try{a.b.addBehavior("#default#homePage"),m=a.b.cc(b)?"Y":"N"}catch(s){}try{a.b.addBehavior("#default#clientCaps"),
q=a.b.connectionType}catch(t){}a.resolution=d;a.colorDepth=f;a.javascriptVersion=l;a.javaEnabled=e;a.cookiesEnabled=k;a.browserWidth=g;a.browserHeight=h;a.connectionType=q;a.homepage=m;a.Wb=1}};a.S={};a.loadModule=function(c,b){var d=a.S[c];if(!d){d=k["AppMeasurement_Module_"+c]?new k["AppMeasurement_Module_"+c](a):{};a.S[c]=a[c]=d;d.ib=function(){return d.qb};d.ub=function(b){if(d.qb=b)a[c+"_onLoad"]=b,a.fa(c+"_onLoad",[a,d],1)||b(a,d)};try{Object.defineProperty?Object.defineProperty(d,"onLoad",
{get:d.ib,set:d.ub}):d._olc=1}catch(f){d._olc=1}}b&&(a[c+"_onLoad"]=b,a.fa(c+"_onLoad",[a,d],1)||b(a,d))};a.o=function(c){var b,d;for(b in a.S)if(!Object.prototype[b]&&(d=a.S[b])&&(d._olc&&d.onLoad&&(d._olc=0,d.onLoad(a,d)),d[c]&&d[c]()))return 1;return 0};a.Ob=function(){return a.ActivityMap&&a.ActivityMap._c?!0:!1};a.Pb=function(){var c=Math.floor(1E13*Math.random()),b=a.visitorSampling,d=a.visitorSamplingGroup,d="s_vsn_"+(a.visitorNamespace?a.visitorNamespace:a.account)+(d?"_"+d:""),f=a.cookieRead(d);
if(b){b*=100;f&&(f=parseInt(f));if(!f){if(!a.cookieWrite(d,c))return 0;f=c}if(f%1E4>b)return 0}return 1};a.T=function(c,b){var d,f,e,g,h,k,m;m={};for(d=0;2>d;d++)for(f=0<d?a.Da:a.g,e=0;e<f.length;e++)if(g=f[e],(h=c[g])||c["!"+g]){if(h&&!b&&("contextData"==g||"retrieveLightData"==g)&&a[g])for(k in a[g])h[k]||(h[k]=a[g][k]);a[g]||(m["!"+g]=1);m[g]=a[g];a[g]=h}return m};a.$b=function(c){var b,d,f,e;for(b=0;2>b;b++)for(d=0<b?a.Da:a.g,f=0;f<d.length;f++)e=d[f],c[e]=a[e],c[e]||"prop"!==e.substring(0,4)&&
"eVar"!==e.substring(0,4)&&"hier"!==e.substring(0,4)&&"list"!==e.substring(0,4)&&"channel"!==e&&"events"!==e&&"eventList"!==e&&"products"!==e&&"productList"!==e&&"purchaseID"!==e&&"transactionID"!==e&&"state"!==e&&"zip"!==e&&"campaign"!==e&&"events2"!==e&&"latitude"!==e&&"longitude"!==e&&"ms_a"!==e&&"contextData"!==e&&"supplementalDataID"!==e&&"tnt"!==e&&"timestamp"!==e&&"abort"!==e&&"referrer"!==e||(c["!"+e]=1)};a.Gb=function(a){var b,d,f,e,g,h=0,k,m="",n="";if(a&&255<a.length&&(b=""+a,d=b.indexOf("?"),
0<d&&(k=b.substring(d+1),b=b.substring(0,d),e=b.toLowerCase(),f=0,"http://"==e.substring(0,7)?f+=7:"https://"==e.substring(0,8)&&(f+=8),d=e.indexOf("/",f),0<d&&(e=e.substring(f,d),g=b.substring(d),b=b.substring(0,d),0<=e.indexOf("google")?h=",q,ie,start,search_key,word,kw,cd,":0<=e.indexOf("yahoo.co")&&(h=",p,ei,"),h&&k)))){if((a=k.split("&"))&&1<a.length){for(f=0;f<a.length;f++)e=a[f],d=e.indexOf("="),0<d&&0<=h.indexOf(","+e.substring(0,d)+",")?m+=(m?"&":"")+e:n+=(n?"&":"")+e;m&&n?k=m+"&"+n:n=""}d=
253-(k.length-n.length)-b.length;a=b+(0<d?g.substring(0,d):"")+"?"+k}return a};a.bb=function(c){var b=a.d.visibilityState,d=["webkitvisibilitychange","visibilitychange"];b||(b=a.d.webkitVisibilityState);if(b&&"prerender"==b){if(c)for(b=0;b<d.length;b++)a.d.addEventListener(d[b],function(){var b=a.d.visibilityState;b||(b=a.d.webkitVisibilityState);"visible"==b&&c()});return!1}return!0};a.ca=!1;a.J=!1;a.wb=function(){a.J=!0;a.H()};a.K=!1;a.U=!1;a.xb=function(c){a.marketingCloudVisitorID=c.MCMID;a.visitorOptedOut=
c.MCOPTOUT;a.analyticsVisitorID=c.MCAID;a.audienceManagerLocationHint=c.MCAAMLH;a.audienceManagerBlob=c.MCAAMB;a.K=!1;a.U=!0;a.H()};a.ab=function(c){a.maxDelay||(a.maxDelay=250);return a.o("_d")?(c&&setTimeout(function(){c()},a.maxDelay),!1):!0};a.aa=!1;a.I=!1;a.za=function(){a.I=!0;a.H()};a.isReadyToTrack=function(){var c=!0;if(!a.mb()||!a.lb())return!1;a.xa()||(c=!1);a.pb()||(c=!1);return c};a.mb=function(){a.ca||a.J||(a.bb(a.wb)?a.J=!0:a.ca=!0);return a.ca&&!a.J?!1:!0};a.lb=function(){var c=a.va();
if(c)if(a.ta||a.ba)if(a.ta){if(!c.isApproved(c.Categories.ANALYTICS))return!1}else return!1;else return c.fetchPermissions(a.rb,!0),a.ba=!0,!1;return!0};a.X=function(c){var b=a.va();return b&&!b.isApproved(b.Categories[c])?!1:!0};a.va=function(){return k.adobe&&k.adobe.optIn?k.adobe.optIn:null};a.xa=function(){var c=a.V();return c&&c.getVisitorValues&&(a.K||a.U||(a.K=!0,c.getVisitorValues(a.xb)),a.K&&!a.U)?!1:!0};a.V=function(){var c=a.visitor;c&&!c.isAllowed()&&(c=null);return c};a.pb=function(){a.aa||
a.I||(a.ab(a.za)?a.I=!0:a.aa=!0);return a.aa&&!a.I?!1:!0};a.ba=!1;a.rb=function(){a.ba=!1;a.ta=!0};a.l=q;a.r=0;a.callbackWhenReadyToTrack=function(c,b,d){var f;f={};f.Bb=c;f.Ab=b;f.yb=d;a.l==q&&(a.l=[]);a.l.push(f);0==a.r&&(a.r=setInterval(a.H,100))};a.H=function(){var c;if(a.isReadyToTrack()&&(a.vb(),a.l!=q))for(;0<a.l.length;)c=a.l.shift(),c.Ab.apply(c.Bb,c.yb)};a.vb=function(){a.r&&(clearInterval(a.r),a.r=0)};a.kb=function(c){var b,d=q;if(!a.isReadyToTrack()){d={};a.$b(d);if(c!=q)for(b in c)d[b]=
c[b];a.callbackWhenReadyToTrack(a,a.track,[d]);return!0}return!1};a.Ib=function(){var c=a.cookieRead("s_fid"),b="",d="",f;f=8;var e=4;if(!c||0>c.indexOf("-")){for(c=0;16>c;c++)f=Math.floor(Math.random()*f),b+="0123456789ABCDEF".substring(f,f+1),f=Math.floor(Math.random()*e),d+="0123456789ABCDEF".substring(f,f+1),f=e=16;c=b+"-"+d}a.cookieWrite("s_fid",c,1)||(c=0);return c};a.t=a.track=function(c,b){var d,f=new Date,e="s"+Math.floor(f.getTime()/108E5)%10+Math.floor(1E13*Math.random()),g=f.getYear(),
g="t="+a.escape(f.getDate()+"/"+f.getMonth()+"/"+(1900>g?g+1900:g)+" "+f.getHours()+":"+f.getMinutes()+":"+f.getSeconds()+" "+f.getDay()+" "+f.getTimezoneOffset()),h=a.V();a.o("_s");b&&a.T(b);a.kb(c)||(c&&(d=a.T(c,1)),a.Pb()&&!a.visitorOptedOut&&(a.wa()||(a.fid=a.Ib()),a.Sb(),a.usePlugins&&a.doPlugins&&a.doPlugins(a),a.account&&(a.abort||(a.trackOffline&&!a.timestamp&&(a.timestamp=Math.floor(f.getTime()/1E3)),f=k.location,a.pageURL||(a.pageURL=f.href?f.href:f),a.referrer||a.Za||(f=a.Util.getQueryParam("adobe_mc_ref",
null,null,!0),a.referrer=f||void 0===f?void 0===f?"":f:p.document.referrer),a.Za=1,a.referrer=a.Gb(a.referrer),a.o("_g")),a.Lb()&&!a.abort&&(h&&a.X("TARGET")&&!a.supplementalDataID&&h.getSupplementalDataID&&(a.supplementalDataID=h.getSupplementalDataID("AppMeasurement:"+a._in,a.expectSupplementalData?!1:!0)),a.X("AAM")||(a.contextData["cm.ssf"]=1),a.Mb(),g+=a.Kb(),a.ob(e,g),a.o("_t"),a.referrer=""))));a.abort=a.supplementalDataID=a.timestamp=a.pageURLRest=a.linkObject=a.clickObject=a.linkURL=a.linkName=
a.linkType=k.s_objectID=a.pe=a.pev1=a.pev2=a.pev3=a.e=a.lightProfileID=0;d&&a.T(d,1)};a.Ba=[];a.registerPreTrackCallback=function(c){for(var b=[],d=1;d<arguments.length;d++)b.push(arguments[d]);"function"==typeof c?a.Ba.push([c,b]):a.debugTracking&&a.D("DEBUG: Non function type passed to registerPreTrackCallback")};a.fb=function(c){a.ua(a.Ba,c)};a.Aa=[];a.registerPostTrackCallback=function(c){for(var b=[],d=1;d<arguments.length;d++)b.push(arguments[d]);"function"==typeof c?a.Aa.push([c,b]):a.debugTracking&&
a.D("DEBUG: Non function type passed to registerPostTrackCallback")};a.eb=function(c){a.ua(a.Aa,c)};a.ua=function(c,b){if("object"==typeof c)for(var d=0;d<c.length;d++){var f=c[d][0],e=c[d][1].slice();e.unshift(b);if("function"==typeof f)try{f.apply(null,e)}catch(g){a.debugTracking&&a.D(g.message)}}};a.tl=a.trackLink=function(c,b,d,f,e){a.linkObject=c;a.linkType=b;a.linkName=d;e&&(a.k=c,a.v=e);return a.track(f)};a.trackLight=function(c,b,d,f){a.lightProfileID=c;a.lightStoreForSeconds=b;a.lightIncrementBy=
d;return a.track(f)};a.clearVars=function(){var c,b;for(c=0;c<a.g.length;c++)if(b=a.g[c],"prop"==b.substring(0,4)||"eVar"==b.substring(0,4)||"hier"==b.substring(0,4)||"list"==b.substring(0,4)||"channel"==b||"events"==b||"eventList"==b||"products"==b||"productList"==b||"purchaseID"==b||"transactionID"==b||"state"==b||"zip"==b||"campaign"==b)a[b]=void 0};a.tagContainerMarker="";a.ob=function(c,b){var d=a.gb()+"/"+c+"?AQB=1&ndh=1&pf=1&"+(a.ya()?"callback=s_c_il["+a._in+"].doPostbacks&et=1&":"")+b+"&AQE=1";
a.fb(d);a.cb(d);a.W()};a.gb=function(){var c=a.hb();return"http"+(a.ssl?"s":"")+"://"+c+"/b/ss/"+a.account+"/"+(a.mobile?"5.":"")+(a.ya()?"10":"1")+"/JS-"+a.version+(a.Vb?"T":"")+(a.tagContainerMarker?"-"+a.tagContainerMarker:"")};a.ya=function(){return a.AudienceManagement&&a.AudienceManagement.isReady()||0!=a.usePostbacks};a.hb=function(){var c=a.dc,b=a.trackingServer;b?a.trackingServerSecure&&a.ssl&&(b=a.trackingServerSecure):(c=c?(""+c).toLowerCase():"d1","d1"==c?c="112":"d2"==c&&(c="122"),b=
a.jb()+"."+c+".2o7.net");return b};a.jb=function(){var c=a.visitorNamespace;c||(c=a.account.split(",")[0],c=c.replace(/[^0-9a-z]/gi,""));return c};a.Ya=/{(%?)(.*?)(%?)}/;a.Zb=RegExp(a.Ya.source,"g");a.Fb=function(c){if("object"==typeof c.dests)for(var b=0;b<c.dests.length;++b){var d=c.dests[b];if("string"==typeof d.c&&"aa."==d.id.substr(0,3))for(var f=d.c.match(a.Zb),e=0;e<f.length;++e){var g=f[e],h=g.match(a.Ya),k="";"%"==h[1]&&"timezone_offset"==h[2]?k=(new Date).getTimezoneOffset():"%"==h[1]&&
"timestampz"==h[2]&&(k=a.Jb());d.c=d.c.replace(g,a.escape(k))}}};a.Jb=function(){var c=new Date,b=new Date(6E4*Math.abs(c.getTimezoneOffset()));return a.j(4,c.getFullYear())+"-"+a.j(2,c.getMonth()+1)+"-"+a.j(2,c.getDate())+"T"+a.j(2,c.getHours())+":"+a.j(2,c.getMinutes())+":"+a.j(2,c.getSeconds())+(0<c.getTimezoneOffset()?"-":"+")+a.j(2,b.getUTCHours())+":"+a.j(2,b.getUTCMinutes())};a.j=function(a,b){return(Array(a+1).join(0)+b).slice(-a)};a.pa={};a.doPostbacks=function(c){if("object"==typeof c)if(a.Fb(c),
"object"==typeof a.AudienceManagement&&"function"==typeof a.AudienceManagement.isReady&&a.AudienceManagement.isReady()&&"function"==typeof a.AudienceManagement.passData)a.AudienceManagement.passData(c);else if("object"==typeof c&&"object"==typeof c.dests)for(var b=0;b<c.dests.length;++b){var d=c.dests[b];"object"==typeof d&&"string"==typeof d.c&&"string"==typeof d.id&&"aa."==d.id.substr(0,3)&&(a.pa[d.id]=new Image,a.pa[d.id].alt="",a.pa[d.id].src=d.c)}};a.cb=function(c){a.i||a.Nb();a.i.push(c);a.ia=
a.B();a.Wa()};a.Nb=function(){a.i=a.Qb();a.i||(a.i=[])};a.Qb=function(){var c,b;if(a.oa()){try{(b=k.localStorage.getItem(a.ma()))&&(c=k.JSON.parse(b))}catch(d){}return c}};a.oa=function(){var c=!0;a.trackOffline&&a.offlineFilename&&k.localStorage&&k.JSON||(c=!1);return c};a.Ma=function(){var c=0;a.i&&(c=a.i.length);a.p&&c++;return c};a.W=function(){if(a.p&&(a.A&&a.A.complete&&a.A.F&&a.A.ra(),a.p))return;a.Na=q;if(a.na)a.ia>a.P&&a.Ua(a.i),a.qa(500);else{var c=a.zb();if(0<c)a.qa(c);else if(c=a.Ja())a.p=
1,a.Rb(c),a.Ub(c)}};a.qa=function(c){a.Na||(c||(c=0),a.Na=setTimeout(a.W,c))};a.zb=function(){var c;if(!a.trackOffline||0>=a.offlineThrottleDelay)return 0;c=a.B()-a.Sa;return a.offlineThrottleDelay<c?0:a.offlineThrottleDelay-c};a.Ja=function(){if(0<a.i.length)return a.i.shift()};a.Rb=function(c){if(a.debugTracking){var b="AppMeasurement Debug: "+c;c=c.split("&");var d;for(d=0;d<c.length;d++)b+="\n\t"+a.unescape(c[d]);a.D(b)}};a.wa=function(){return a.marketingCloudVisitorID||a.analyticsVisitorID};
a.Z=!1;var t;try{t=JSON.parse('{"x":"y"}')}catch(w){t=null}t&&"y"==t.x?(a.Z=!0,a.Y=function(a){return JSON.parse(a)}):k.$&&k.$.parseJSON?(a.Y=function(a){return k.$.parseJSON(a)},a.Z=!0):a.Y=function(){return null};a.Ub=function(c){var b,d,f;a.wa()&&2047<c.length&&(a.$a()&&(d=1,b=new XMLHttpRequest),b&&(a.AudienceManagement&&a.AudienceManagement.isReady()||0!=a.usePostbacks)&&(a.Z?b.Ea=!0:b=0));!b&&a.Xa&&(c=c.substring(0,2047));!b&&a.d.createElement&&(0!=a.usePostbacks||a.AudienceManagement&&a.AudienceManagement.isReady())&&
(b=a.d.createElement("SCRIPT"))&&"async"in b&&((f=(f=a.d.getElementsByTagName("HEAD"))&&f[0]?f[0]:a.d.body)?(b.type="text/javascript",b.setAttribute("async","async"),d=2):b=0);b||(b=new Image,b.alt="",b.abort||"undefined"===typeof k.InstallTrigger||(b.abort=function(){b.src=q}));b.Ta=Date.now();b.Ga=function(){try{b.F&&(clearTimeout(b.F),b.F=0)}catch(a){}};b.onload=b.ra=function(){b.Ta&&(a.ja=Date.now()-b.Ta);a.eb(c);b.Ga();a.Db();a.da();a.p=0;a.W();if(b.Ea){b.Ea=!1;try{a.doPostbacks(a.Y(b.responseText))}catch(d){}}};
b.onabort=b.onerror=b.Ka=function(){b.Ga();(a.trackOffline||a.na)&&a.p&&a.i.unshift(a.Cb);a.p=0;a.ia>a.P&&a.Ua(a.i);a.da();a.qa(500)};b.onreadystatechange=function(){4==b.readyState&&(200==b.status?b.ra():b.Ka())};a.Sa=a.B();if(1==d)f=c.indexOf("?"),d=c.substring(0,f),f=c.substring(f+1),f=f.replace(/&callback=[a-zA-Z0-9_.\[\]]+/,""),b.open("POST",d,!0),b.withCredentials=!0,b.send(f);else if(b.src=c,2==d){if(a.Qa)try{f.removeChild(a.Qa)}catch(e){}f.firstChild?f.insertBefore(b,f.firstChild):f.appendChild(b);
a.Qa=a.A}b.F=setTimeout(function(){b.F&&(b.complete?b.ra():(a.trackOffline&&b.abort&&b.abort(),b.Ka()))},5E3);a.Cb=c;a.A=k["s_i_"+a.replace(a.account,",","_")]=b;if(a.useForcedLinkTracking&&a.L||a.v)a.forcedLinkTrackingTimeout||(a.forcedLinkTrackingTimeout=250),a.ea=setTimeout(a.da,a.forcedLinkTrackingTimeout)};a.$a=function(){return"undefined"!==typeof XMLHttpRequest&&"withCredentials"in new XMLHttpRequest?!0:!1};a.Db=function(){if(a.oa()&&!(a.Ra>a.P))try{k.localStorage.removeItem(a.ma()),a.Ra=a.B()}catch(c){}};
a.Ua=function(c){if(a.oa()){a.Wa();try{k.localStorage.setItem(a.ma(),k.JSON.stringify(c)),a.P=a.B()}catch(b){}}};a.Wa=function(){if(a.trackOffline){if(!a.offlineLimit||0>=a.offlineLimit)a.offlineLimit=10;for(;a.i.length>a.offlineLimit;)a.Ja()}};a.forceOffline=function(){a.na=!0};a.forceOnline=function(){a.na=!1};a.ma=function(){return a.offlineFilename+"-"+a.visitorNamespace+a.account};a.B=function(){return(new Date).getTime()};a.Oa=function(a){a=a.toLowerCase();return 0!=a.indexOf("#")&&0!=a.indexOf("about:")&&
0!=a.indexOf("opera:")&&0!=a.indexOf("javascript:")?!0:!1};a.setTagContainer=function(c){var b,d,f;a.Vb=c;for(b=0;b<a._il.length;b++)if((d=a._il[b])&&"s_l"==d._c&&d.tagContainerName==c){a.T(d);if(d.lmq)for(b=0;b<d.lmq.length;b++)f=d.lmq[b],a.loadModule(f.n);if(d.ml)for(f in d.ml)if(a[f])for(b in c=a[f],f=d.ml[f],f)!Object.prototype[b]&&("function"!=typeof f[b]||0>(""+f[b]).indexOf("s_c_il"))&&(c[b]=f[b]);if(d.mmq)for(b=0;b<d.mmq.length;b++)f=d.mmq[b],a[f.m]&&(c=a[f.m],c[f.f]&&"function"==typeof c[f.f]&&
(f.a?c[f.f].apply(c,f.a):c[f.f].apply(c)));if(d.tq)for(b=0;b<d.tq.length;b++)a.track(d.tq[b]);d.s=a;break}};a.Util={urlEncode:a.escape,urlDecode:a.unescape,cookieRead:a.cookieRead,cookieWrite:a.cookieWrite,getQueryParam:function(c,b,d,f){var e,g="";b||(b=a.pageURL?a.pageURL:k.location);d=d?d:"&";if(!c||!b)return g;b=""+b;e=b.indexOf("?");if(0>e)return g;b=d+b.substring(e+1)+d;if(!f||!(0<=b.indexOf(d+c+d)||0<=b.indexOf(d+c+"="+d))){e=b.indexOf("#");0<=e&&(b=b.substr(0,e)+d);e=b.indexOf(d+c+"=");if(0>
e)return g;b=b.substring(e+d.length+c.length+1);e=b.indexOf(d);0<=e&&(b=b.substring(0,e));0<b.length&&(g=a.unescape(b));return g}},getIeVersion:function(){if(document.documentMode)return document.documentMode;for(var a=7;4<a;a--){var b=document.createElement("div");b.innerHTML="\x3c!--[if IE "+a+"]><span></span><![endif]--\x3e";if(b.getElementsByTagName("span").length)return a}return null}};a.G="supplementalDataID timestamp dynamicVariablePrefix visitorID marketingCloudVisitorID analyticsVisitorID audienceManagerLocationHint authState fid vmk visitorMigrationKey visitorMigrationServer visitorMigrationServerSecure charSet visitorNamespace cookieDomainPeriods fpCookieDomainPeriods cookieLifetime pageName pageURL customerPerspective referrer contextData currencyCode lightProfileID lightStoreForSeconds lightIncrementBy retrieveLightProfiles deleteLightProfiles retrieveLightData".split(" ");
a.g=a.G.concat("purchaseID variableProvider channel server pageType transactionID campaign state zip events events2 products audienceManagerBlob tnt".split(" "));a.ka="timestamp charSet visitorNamespace cookieDomainPeriods cookieLifetime contextData lightProfileID lightStoreForSeconds lightIncrementBy".split(" ");a.Q=a.ka.slice(0);a.Da="account allAccounts debugTracking visitor visitorOptedOut trackOffline offlineLimit offlineThrottleDelay offlineFilename usePlugins doPlugins configURL visitorSampling visitorSamplingGroup linkObject clickObject linkURL linkName linkType trackDownloadLinks trackExternalLinks trackClickMap trackInlineStats linkLeaveQueryString linkTrackVars linkTrackEvents linkDownloadFileTypes linkExternalFilters linkInternalFilters useForcedLinkTracking forcedLinkTrackingTimeout useLinkTrackSessionStorage trackingServer trackingServerSecure ssl abort mobile dc lightTrackVars maxDelay expectSupplementalData usePostbacks registerPreTrackCallback registerPostTrackCallback AudienceManagement".split(" ");
for(m=0;250>=m;m++)76>m&&(a.g.push("prop"+m),a.Q.push("prop"+m)),a.g.push("eVar"+m),a.Q.push("eVar"+m),6>m&&a.g.push("hier"+m),4>m&&a.g.push("list"+m);m="pe pev1 pev2 pev3 latitude longitude resolution colorDepth javascriptVersion javaEnabled cookiesEnabled browserWidth browserHeight connectionType homepage pageURLRest marketingCloudOrgID ms_a".split(" ");a.g=a.g.concat(m);a.G=a.G.concat(m);a.ssl=0<=k.location.protocol.toLowerCase().indexOf("https");a.charSet="UTF-8";a.contextData={};a.offlineThrottleDelay=
0;a.offlineFilename="AppMeasurement.offline";a.R="s_sq";a.Sa=0;a.ia=0;a.P=0;a.Ra=0;a.linkDownloadFileTypes="exe,zip,wav,mp3,mov,mpg,avi,wmv,pdf,doc,docx,xls,xlsx,ppt,pptx";a.w=k;a.d=k.document;try{if(a.Xa=!1,navigator){var v=navigator.userAgent;if("Microsoft Internet Explorer"==navigator.appName||0<=v.indexOf("MSIE ")||0<=v.indexOf("Trident/")&&0<=v.indexOf("Windows NT 6"))a.Xa=!0}}catch(x){}a.da=function(){a.ea&&(k.clearTimeout(a.ea),a.ea=q);a.k&&a.L&&a.k.dispatchEvent(a.L);a.v&&("function"==typeof a.v?
a.v():a.k&&a.k.href&&(a.d.location=a.k.href));a.k=a.L=a.v=0};a.Va=function(){a.b=a.d.body;a.b?(a.u=function(c){var b,d,f,e,g;if(!(a.d&&a.d.getElementById("cppXYctnr")||c&&c["s_fe_"+a._in])){if(a.Fa)if(a.useForcedLinkTracking)a.b.removeEventListener("click",a.u,!1);else{a.b.removeEventListener("click",a.u,!0);a.Fa=a.useForcedLinkTracking=0;return}else a.useForcedLinkTracking=0;a.clickObject=c.srcElement?c.srcElement:c.target;try{if(!a.clickObject||a.O&&a.O==a.clickObject||!(a.clickObject.tagName||
a.clickObject.parentElement||a.clickObject.parentNode))a.clickObject=0;else{var h=a.O=a.clickObject;a.ha&&(clearTimeout(a.ha),a.ha=0);a.ha=setTimeout(function(){a.O==h&&(a.O=0)},1E4);f=a.Ma();a.track();if(f<a.Ma()&&a.useForcedLinkTracking&&c.target){for(e=c.target;e&&e!=a.b&&"A"!=e.tagName.toUpperCase()&&"AREA"!=e.tagName.toUpperCase();)e=e.parentNode;if(e&&(g=e.href,a.Oa(g)||(g=0),d=e.target,c.target.dispatchEvent&&g&&(!d||"_self"==d||"_top"==d||"_parent"==d||k.name&&d==k.name))){try{b=a.d.createEvent("MouseEvents")}catch(l){b=
new k.MouseEvent}if(b){try{b.initMouseEvent("click",c.bubbles,c.cancelable,c.view,c.detail,c.screenX,c.screenY,c.clientX,c.clientY,c.ctrlKey,c.altKey,c.shiftKey,c.metaKey,c.button,c.relatedTarget)}catch(m){b=0}b&&(b["s_fe_"+a._in]=b.s_fe=1,c.stopPropagation(),c.stopImmediatePropagation&&c.stopImmediatePropagation(),c.preventDefault(),a.k=c.target,a.L=b)}}}}}catch(n){a.clickObject=0}}},a.b&&a.b.attachEvent?a.b.attachEvent("onclick",a.u):a.b&&a.b.addEventListener&&(navigator&&(0<=navigator.userAgent.indexOf("WebKit")&&
a.d.createEvent||0<=navigator.userAgent.indexOf("Firefox/2")&&k.MouseEvent)&&(a.Fa=1,a.useForcedLinkTracking=1,a.b.addEventListener("click",a.u,!0)),a.b.addEventListener("click",a.u,!1))):setTimeout(a.Va,30)};a.Eb();a.fc||(r?a.setAccount(r):a.D("Error, missing Report Suite ID in AppMeasurement initialization"),a.Va(),a.loadModule("ActivityMap"))}
function s_gi(r){var a,k=window.s_c_il,q,p,m=r.split(","),s,u,t=0;if(k)for(q=0;!t&&q<k.length;){a=k[q];if("s_c"==a._c&&(a.account||a.oun))if(a.account&&a.account==r)t=1;else for(p=a.account?a.account:a.oun,p=a.allAccounts?a.allAccounts:p.split(","),s=0;s<m.length;s++)for(u=0;u<p.length;u++)m[s]==p[u]&&(t=1);q++}t?a.setAccount&&a.setAccount(r):a=new AppMeasurement(r);return a}AppMeasurement.getInstance=s_gi;window.s_objectID||(window.s_objectID=0);
function s_pgicq(){var r=window,a=r.s_giq,k,q,p;if(a)for(k=0;k<a.length;k++)q=a[k],p=s_gi(q.oun),p.setAccount(q.un),p.setTagContainer(q.tagContainerName);r.s_giq=0}s_pgicq();