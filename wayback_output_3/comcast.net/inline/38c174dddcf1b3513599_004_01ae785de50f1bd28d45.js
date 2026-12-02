// <![CDATA[
(function() {
var matches = document.cookie.match(/site\.theme=\"(.*?)\"/);
if (matches) {
var cn = document.body.className;
document.body.className = cn.replace('theme-c0', matches[1]);
}
})();
// ]]>