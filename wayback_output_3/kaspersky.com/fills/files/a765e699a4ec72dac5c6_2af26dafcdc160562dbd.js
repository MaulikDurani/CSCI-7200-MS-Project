// Copyright 2006-2017 ClickTale Ltd., US Patent Pending

window.ClickTaleGlobal = window.ClickTaleGlobal || {};
ClickTaleGlobal.scripts = ClickTaleGlobal.scripts || {};


ClickTaleGlobal.scripts.filter = ClickTaleGlobal.scripts.filter || (function () {
	var recordingThreshold = Math.random() * 100;

	return {
		isRecordingApproved: function(percentage) {
			return recordingThreshold <= percentage;
		}
	}
})();
	
		
// Copyright 2006-2017 ClickTale Ltd., US Patent Pending
// PID: 78



/*browsers exclusion start*/function doOnlyWhen(toDoHandler, toCheckHandler, interval, times, failHandler) {
    if ((!toDoHandler) || (!toCheckHandler)) return;
    if (typeof interval == "undefined") interval = 1000;
    if (typeof times == "undefined") times = 20;

    if (--times < 0 && typeof failHandler === 'function') {
        failHandler();
        return;
    }
    if (toCheckHandler()) {
        toDoHandler();
        return;
    }

    setTimeout(function () { doOnlyWhen(toDoHandler, toCheckHandler, interval, times); }, interval);
}
doOnlyWhen(function () { var ct_UA = ClickTaleDetectAgent(); if (!(((ct_UA.t == ct_UA.IE && ct_UA.v <= 8)))) { (function(){
window.ClickTaleSettings = window.ClickTaleSettings || {};
window.ClickTaleSettings.PTC = window.ClickTaleSettings.PTC || {};
window.ClickTaleSettings.PTC.originalPCCLocation = "P11_PID78";
var d=!0,g=null,j=!1,m=this;var n,o,p,q;function r(){return m.navigator?m.navigator.userAgent:g}q=p=o=n=j;var s;if(s=r()){var aa=m.navigator;n=0==s.indexOf("Opera");o=!n&&-1!=s.indexOf("MSIE");p=!n&&-1!=s.indexOf("WebKit");q=!n&&!p&&"Gecko"==aa.product}var t=n,v=o,w=q,x=p,y;
a:{var z="",A;if(t&&m.opera)var B=m.opera.version,z="function"==typeof B?B():B;else if(w?A=/rv\:([^\);]+)(\)|;)/:v?A=/MSIE\s+([^\);]+)(\)|;)/:x&&(A=/WebKit\/(\S+)/),A)var C=A.exec(r()),z=C?C[1]:"";if(v){var D,E=m.document;D=E?E.documentMode:void 0;if(D>parseFloat(z)){y=""+D;break a}}y=z}var F={};
function G(b){var a;if(!(a=F[b])){a=0;for(var c=(""+y).replace(/^[\s\xa0]+|[\s\xa0]+$/g,"").split("."),e=(""+b).replace(/^[\s\xa0]+|[\s\xa0]+$/g,"").split("."),f=Math.max(c.length,e.length),i=0;0==a&&i<f;i++){var h=c[i]||"",u=e[i]||"",ba=RegExp("(\\d*)(\\D*)","g"),ca=RegExp("(\\d*)(\\D*)","g");do{var k=ba.exec(h)||["","",""],l=ca.exec(u)||["","",""];if(0==k[0].length&&0==l[0].length)break;a=((0==k[1].length?0:parseInt(k[1],10))<(0==l[1].length?0:parseInt(l[1],10))?-1:(0==k[1].length?0:parseInt(k[1],
10))>(0==l[1].length?0:parseInt(l[1],10))?1:0)||((0==k[2].length)<(0==l[2].length)?-1:(0==k[2].length)>(0==l[2].length)?1:0)||(k[2]<l[2]?-1:k[2]>l[2]?1:0)}while(0==a)}a=F[b]=0<=a}return a}var H={};function I(){H[9]||(H[9]=v&&!!document.documentMode&&9<=document.documentMode)};!v||I();!v||I();v&&G("8");!x||G("528");w&&G("1.9b")||v&&G("8")||t&&G("9.5")||x&&G("528");!w||G("8");var J;function K(b,a,c,e,f){b&&a&&("undefined"==typeof c&&(c=1E3),"undefined"==typeof e&&(e=20),0>--e?"function"===typeof f&&f():a()?b():setTimeout(function(){K(b,a,c,e,f)},c))}function da(b){var a="someText".trim,c=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;J=a&&!a.call(new String("\ufeff\u00a0"))?function(c){return c==g?"":a.call(c)}:function(a){return a==g?"":(a+"").replace(c,"")};return J(b)}
function L(b,a){var c;return function(){var e=this,f=arguments;clearTimeout(c);c=setTimeout(function(){c=g;b.apply(e,f)},a)}};function M(b,a){var c=Element.prototype;M=function(a,c){return M.e.call(a,c)};M.e=c.matches||c.webkitMatchesSelector||c.mozMatchesSelector||c.msMatchesSelector;return M(b,a)};function ea(b){function a(){c||(c=d,b())}var c=j;"complete"===document.readyState||"interactive"===document.readyState?a():document.addEventListener&&document.addEventListener("DOMContentLoaded",a,j)};function N(b){if(window.CSS&&"function"===typeof window.CSS.escape)N=function(a){return window.CSS.escape.call(window.CSS,a)};else{var a=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g,c=function(a,c){return c?"\x00"===a?"\ufffd":a.slice(0,-1)+"\\"+a.charCodeAt(a.length-1).toString(16)+" ":"\\"+a};N=function(b){return(b+"").replace(a,c)}}return N(b)};function O(b,a){"function"===typeof ClickTaleEvent&&(a?O.d[b]!==d&&(O.d[b]=d,ClickTaleEvent(b)):ClickTaleEvent(b))}O.d={};function P(b){"function"===typeof window.ClickTaleRegisterElementAction&&(ClickTaleRegisterElementAction("mouseover",b),ClickTaleRegisterElementAction("click",b))}function Q(b,a){var c={},e;for(e in b)c[e]=b[e];c.target=a;c.srcElement=a;P(c)}window.ClickTaleDetectAgent&&window.ClickTaleDetectAgent()&&window.ClickTaleDetectAgent();
function R(b,a){"object"==typeof b&&"string"==typeof a&&(window.ClickTaleContext&&-1!=document.referrer.indexOf(location.hostname)&&window.parent.ct&&window.parent.ct.ElementAddressing&&"function"===typeof window.parent.ct.ElementAddressing.setCustomElementID?window.parent.ct.ElementAddressing.setCustomElementID(b,a):(window.ClickTaleSetCustomElementID=window.ClickTaleSetCustomElementID||function(a,b){a.ClickTale=a.ClickTale||{};a.ClickTale.CustomID=b},window.ClickTaleSetCustomElementID(b,a)))}
function fa(){Array.prototype.forEach.call(document.querySelectorAll("[id]"),function(b){if(!M(b,'input[type="hidden"]')){var a=b.getAttribute("id");a.match(/(?:\r|\n)/)&&"function"===typeof ClickTaleNote&&ClickTaleNote("ctlib.api.SetCustomElementIdDuplicates: ids with line break found!");var b=document.querySelectorAll('[id="'+N(a)+'"]'),c=S;1<b.length&&!c[a]&&(c[a]=d,Array.prototype.forEach.call(b,function(c,b){R(c,a.replace(/(\r|\n|\r\n|\s+)+/g,"_").replace(/\W/g,"_")+"_"+b)}))}})}var S={};
function ha(b,a){"function"===typeof window.ClickTaleLogical&&(O.d={},S={},a?window.ClickTaleLogical(b,a):window.ClickTaleLogical(b))}function T(b,a,c,e){T.b&&(T.b=j,e=e||400,"number"==typeof c&&(e=c,c=""),a=a||document.location.href,"function"===typeof ClickTaleStop&&ClickTaleStop(),window.ClickTaleIncludedOnDOMReady=d,window.ClickTaleIncludedOnWindowLoad=d,"function"===typeof ClickTaleUploadPage&&ClickTaleUploadPage(void 0,void 0),ha(a,c),b(),setTimeout(function(){T.b=d},e))}T.b=d;function U(b){"function"===typeof ClickTaleExec&&ClickTaleExec(b)}var V=O;var W=document.location.pathname.toLowerCase();function X(b){X.buffer=X.buffer.concat(b);X.b&&(X.b=j,setTimeout(function(){for(var a=X.buffer,c={},b=0,f=a.length;b<f;b++){var i=a[b],h;a:{if((h=i.target)&&h.ClickTale)if(h=h.ClickTale.__node_map_id_1__,"string"===typeof h)break a;h=g}var u=i.attributeName;if(h&&(!c[h]||!c[h][u]))i=i.target.getAttribute(u)||"",c[h]=c[h]||{},c[h][u]=escape(i)}U("processMut("+JSON.stringify(c)+");");X.buffer=[];X.b=d},400))}X.buffer=[];X.b=d;
function Y(){fa();-1<W.indexOf("/home-security")&&(jQuery("div#prod-1 a").each(function(a,c){R(c,"ForMac"+a)}),jQuery("div#prod-2 a").each(function(a,c){R(c,"ForAndroid"+a)}));if(document.querySelector(".banner_slider")&&window.MutationObserver){var b=document.querySelector(".banner_slider");(new window.MutationObserver(L(function(){var a=jQuery(".banner_item").filter(":first").attr("class").split(" ")[1];U('window["changeCarusel"](".banner_slider",".'+a+'");')},250))).observe(b,{attributes:d,childList:d,
characterData:d})}}function Z(b){for(var a=0;a<b.length;a++){var c=b[a];c&&("string"===typeof c?(c=da(c))&&V(c):c instanceof Array&&Z(c))}}window.ClicktaleIntegrationExperienceHandler=L(function(){T(Y,document.location.href);arguments&&Z(arguments)},400);function ia(b,a){jQuery(document).on("mouseup",function(c){b===c.target&&a()})}
function ja(){if(!window.ClickTaleFirstPCCGo){window.ClickTaleFirstPCCGo=d;Y();jQuery("#page h1").text()&&0<jQuery("#page h1").text().indexOf("404")&&(V("Error 404"),V("Error 404 - "+document.location.href+""));if(window.MutationObserver){var b=new MutationObserver(X);jQuery(".hero-side-col, .hero-mid-col").each(function(){b.observe(this,{subtree:d,attributes:d,attributeFilter:["style","class"]})})}jQuery(document).click(function(a){a=jQuery(a.target);a.is("section#mainPromoHome > div.banner_cnt > div[class$='btn'], section#mainPromoHome div.dot, section#mainPromoHome li.banner_item a")?
(V("Action | Homepage: Interacted with carousel",d),a.is("section#mainPromoHome > div.banner_cnt > div[class$='btn'], section#mainPromoHome div.dot")&&(a="jQuery('section#mainPromoHome div.dot').removeClass('selected');jQuery('section#mainPromoHome div.dot:eq("+jQuery("section#mainPromoHome div.dot").index(jQuery("section#mainPromoHome div.dot.selected"))+")').addClass('selected');",U(a))):-1<W.indexOf("/total-security")&&(a.is("div.dr-buy-now > input[type='image']")?V("Action | Total Security Multi device: Buy Now clicked",
d):a.is("div.dr-fieldset > div.dr-field > input, div.dr-fieldset > div.dr-field > label, div.dr-fieldset > div.dr-field span[class!='strike'], .dr-field.buyar-marker > input, .dr-field.buyar-marker > a.dr-help, a.dr-more-pcs")?V("Action | Total Security Multi device: Interacted with 'I need protection' box",d):a.is("ul#dr-tabs > li > a")?(a=a.text(),V("Action | Total Security Multi device: Clicked on "+a,d)):a.is("div#BVRRAttributeFilteringContentID > div[id^='BVRRFilterAttribute'] > div.BVDI_AFFilterAttributeHeader")?
V("Action | Total Security Multi device: Product reviews filters clicked",d):a.is('aside input[ng-model*="autorenew"], div.buy-box-wrapper input[ng-model*="autorenew"], div.buy-box-wrapper div.buy-block input:visible')&&V("Action | Total Security: Interacted with upgrade",d))});jQuery("div#mainHeaderTopNav li.navItemMegaMenu").on("mouseenter mouseleave",function(a){var c=jQuery("div#mainHeaderTopNav li.navItemMegaMenu").index(jQuery(this)),b="jQuery('div#mainHeaderTopNav li.navItemMegaMenu:eq("+c+
") .sub-nav-wrapper').",c="jQuery('div#mainHeaderTopNav li.navItemMegaMenu:eq("+c+")  > a').";"mouseenter"==a.type?(b+="css('left', '0');",c+="css({ 'border': '1px solid #ccc', 'background-color': '#fff' });"):(b+="css('left', '-9999px');",c+="css({ 'border': '0', 'background-color': 'initial' });");U(b+c)});jQuery(document).mousedown(function(a){var c=a.target,b=jQuery(c),f=jQuery(this);ia(c,function(a,b,c,e,f){return function(){if(-1<W.indexOf("/home-security")&&b.is('div[id^="prod-"] a.open_alt'))P(f);
else if(document.getElementById("hmc-devices-form")){var c="";switch(d){case -1<W.indexOf("/home-security"):c="Home Security";break;case -1<W.indexOf("/total-security"):c="Total Security";break;case "/"==W:c="Protection"}if(-1<c.indexOf("Security")){b.is("a > div.button > content:visible, a > content:visible, a > div.button:visible, a > span, a > span > content, a > tab-text")&&Q(f,jQuery(a).closest("a")[0]);if(0<b.closest("div.product-item div.button[ng-class], div.buy-box-wrapper div.buy-block div.button:visible").length){V("Action | "+
c+": Buy Now Clicked",d);return}if(b.is("div.page-info ul.quick-menu a")){P(f);return}if("Total Security"==c){if(b.is('a[ng-href="#hmc-modal"]')){P(f);V("Action | "+c+": Help Me Choose Clicked",d);return}}else{if(0<b.closest('div.product-item a.button[ng-show*="showBuyButton"]:visible').length){V("Action | "+c+": Buy Clicked",d);return}if(0<b.closest("ul.tabs.filter-controls > li > a").length){V("Action | "+c+": Device Selector Clicked",d);return}}}if(c.match(/Protection|Home Security/))if(0<b.closest("#hmc-os-selection > div.form-element:visible label").length){var e=
b.closest("label").siblings("input")[0];e&&Q(f,e);(e=jQuery.trim(b.closest("label").find("content").text()))&&V("Action | "+c+": "+e+" Selected")}else b.is("input.hmc-next-button")?V("Action | "+c+": Start Clicked",d):"Protection"==c&&0<b.closest("a.cta, a.all-products").length&&(e=jQuery(a).closest("a")[0])&&Q(f,e)}}}(c,b,f,this.id,a));-1<W.indexOf("/home-security")&&(b.is("div#page > div.tabs a b")?(a=b.text(),V("Action | Home security: "+a+" clicked",d)):b.is(".buy > input")&&V("Action | Home security: Buy now clicked",
d))})}}
(function(b){function a(){2==++window.okToStartOn2&&b()}window.okToStartOn2=0;ea(function(){a()});if("function"==typeof ClickTaleIsRecording&&ClickTaleIsRecording()===d)a();else{var c=window.ClickTaleOnRecording||function(){};window.ClickTaleOnRecording=function(){a();return c.apply(this,arguments)}}})(function(){K(ja,function(){return window.jQuery&&"function"===typeof jQuery.fn.on?d:j},250,40);K(function(){var b=window.ga.getAll();b&&0<b.length&&""!=b[0].get("name")&&"function"==typeof ClickTaleGetUID&&ClickTaleGetUID()!=
g&&window.ga(b[0].get("name")+".send","event","ClickTale","UID",ClickTaleGetUID().toString(),{dimension1:ClickTaleGetUID().toString(),nonInteraction:1})},function(){return!(!window.ga||!window.ga.getAll)},1E3,4)});})(); } }, function () { return (typeof ClickTaleDetectAgent === 'function'); }, 500, 20);
