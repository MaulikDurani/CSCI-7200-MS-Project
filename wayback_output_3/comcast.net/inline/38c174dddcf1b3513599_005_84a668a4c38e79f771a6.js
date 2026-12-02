// <![CDATA[
var f_ADTARGET_ZIP = (function() {
var zip_matches = document.cookie.match(/(?:a_z|adt_zip)=\"(.*?)\"/);
if(!zip_matches)
zip_matches = document.cookie.match(/(?:a_z|adt_zip)=%22(.*?)%22/);
var flag_matches = document.cookie.match(/(?:a_oof|adt_optout_flag)=(true|false)/);
if(flag_matches && flag_matches[1]=="true") {
return "US:UNKNOWN";
} else {
if(zip_matches) {
return "US:"+zip_matches[1];
} else return "US:UNKNOWN";
}
})();
document['f_ADTARGET_ZIP'] = f_ADTARGET_ZIP;
var authcount = (function() {
var str = '',
c = '0',
pa = '0',
xauth = '0';
if (typeof CIM != 'undefined' && typeof CIM.VisitTracker != 'undefined' && typeof CIM.VisitTracker.get_cookie() != 'undefined') {
var authData = CIM.VisitTracker.get_cookie();
if (typeof authData.c != 'undefined') {c = authData.c;}
pa = CIM.VisitTracker.is_authed() ? 1 : CIM.VisitTracker.previously_authed();
if (CIM.VisitTracker.is_authed() === true) {xauth = '1';}
str = '&c='+ c +'&pa='+ pa +'&xauth='+ xauth;
}
return str;
})();
// ]]>