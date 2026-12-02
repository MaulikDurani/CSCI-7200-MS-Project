//<![CDATA[
var width = 1280;
var height = 1800;
var expressInstall = "http://www.telekom.com/static/-/p1397167131/flash/expressInstall.swf";
var flashvars = {
dataFile: "http://www.telekom.com/static/json/238/118/teaserwall.swf",
randomize: "false",
locale: "DE",
loadingText: "Die Top-Storys werden geladen.",
videoPlayerPath: "http://www.telekom.com/static/-/p1397167131/flash/TelekomVideoPlayer"
};
var params = {};
params.scale = "noscale";
params.allowFullScreen = "true";
params.allowScriptAccess = "always";
params.menu = "false";
params.bgcolor = "#e5e5e5";
params.wmode = "transparent";
var attributes = {};
attributes.id = "teaserwall";
attributes.name = "teaserwall";
$(document).ready(function() {
$('.visual').prepend('<div id="space4teaser"></div>');
$('#space4teaser').slideDown();
swfobject.embedSWF("http://www.telekom.com/static/-/238/118/teaserwall.swf", "teaserwall", "100%", "100%", "9.0.0", expressInstall, flashvars, params, attributes);
});
function swapTeaserWall(depth) {
$("#teaserwall").css("z-index", depth);
if (depth == 0) {
//$("#header").css("z-index", 11);
}
}
var teaserwallFallbackURL = "http://www.telekom.com/static/flash-fallback/238/118/teaserwall.swf" // Set teaserwall alternative HTML-URL //]]>