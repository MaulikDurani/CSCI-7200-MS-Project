// <![CDATA[
/* Begin comcastexprod consolidation code v3 */
String.prototype.pget = function(A) {
if (typeof A != 'string') return "";
if (A.length > 3) return "";
A = A.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
var regex = new RegExp("[\\?&]"+A+"=([^&#]*)");
var results = regex.exec(this);
if( results == null ) return "";
else return results[1];
}
String.prototype.xmove = function(A, B) {
var C = this;
if (C.pget(A)) C = C.replace('&' + A + '=' + C.pget(A), '');
if (C.pget(B))
return C.replace('&' + B + '=', '&' + A + '=');
else return C;
}
String.prototype.xadd = function(A) {
return this.replace('&s=', A + '&s=');
}
String.prototype.xrem = function(A) {
var B = this.replace('event' + A + ',', '');
return B.replace('event' + A + '&', '&');
}
String.prototype.xmovev = function(A, B) {
var C = this.xrem(B);
C = C.replace('event' + A + ',', 'event' + B + ',');
return C.replace('event' + A + '&', 'event' + B + '&');
}
s.mr = (function(mr) {
if (typeof mr.shimmed != 'undefined' && mr.shimmed)
return mr;
var clone_mr = function() {
var args = Array.prototype.slice.apply(arguments);
var A = args[1];
if (A) {
var old_un = this.un;
this.un = "comcastexprod";
//some blacklisted vars have to be cleared first:
var blacklist = ['h1', 'c10', 'c12', 'v6', 'v22', 'v26'];
for (x in blacklist)
if (A.pget(blacklist[x]))
A = A.replace('&'+blacklist[x]+'='+A.pget(blacklist[x]),'');
A = A.xmove('c10', 'c3');
A = A.xmove('c18', 'c5');
A = A.xmove('c23', 'c9');
if (A.pget('c13')) { A = A.xmove('c2', 'c13'); A = A.xadd('&zip=D%3Dc2'); }
A = A.xmove('c12', 'c14');
if (A.pget('c21')) { A = A.xadd('&c30=comcast.net%3A' + A.pget('c21')); }
A = A.xmove('v14', 'c27');
A = A.xmove('v29', 'v1');
A = A.xmove('v10', 'v3');
A = A.xmove('v4' , 'v27');
A = A.xmove('v46', 'c22');
A = A.xmove('c22', 'v13');
A = A.xmove('v18', 'v30');
if (A.pget('v15')) { A = A.xadd('&v30=comcast.net%3A' + A.pget('v15')); }
A = A.xmove('v8' , 'v16');
A = A.xmove('v27', 'v12');
A = A.xmove('v12', 'v17');
A = A.xmove('v12', 'v20');
A = A.xmove('v16', 'v23');
A = A.xmove('v15', 'v25');
if (A.pget('v35')) { A = A.xmove('c6' , 'v35'); A = A.xadd('&v6=D%3Dc6'); }
if (A.pget('h2')) A = A.replace('&h2=' + A.pget('h2'), '&h1=comcast.net%3A' + A.pget('h2'));
if (A.pget('h4')) A = A.replace('&h4=' + A.pget('h4'), '&h2=comcast.net%3A' + A.pget('h4'));
A = A.xmovev('8', '17');
A = A.xmovev('9', '18');
A = A.xmovev('10', '21');
A = A.xmovev('3', '10');
A = A.xmovev('12', '3');
A = A.xmovev('7', '12');
A = A.xmovev('13', '19');
A = A.xmovev('14', '4');
A = A.xmovev('15', '24');
A = A.xmovev('16', '9');
if (A.pget('v2')) { A = A.xmove('v9', 'v2'); A = A.xadd('&c9=D%3Dv9'); }
A = A.xmove('v2' , 'v5');
if (A.pget('v34')) { A = A.xmove('c5', 'v34'); A = A.xadd('&v5=D%3Dc5'); };
A = A.xadd('&c38=D%3Dg');
A = A.xadd('&c40=comcast.net&v40=comcast.net');
var blacklist = ['h3', 'h4', 'c1', 'c3', 'c11', 'c13', 'c14', 'c16', 'c17', 'c19', 'c21',
'c24', 'c25', 'c26', 'c28', 'c29', 'c31', 'c32', 'c33', 'c34', 'c35', 'c50',
'v11', 'v13', 'v19', 'v20', 'v24', 'v31', 'v32', 'v33', 'v34', 'v35', 'v36'];
for (x in blacklist)
if (A.pget(blacklist[x]))
A = A.replace('&'+blacklist[x]+'='+A.pget(blacklist[x]),'');
args[1] = A;
mr.apply(this, args);
this.un = old_un;
}
return mr.apply(this, arguments);
};
clone_mr.shimmed = true;
return clone_mr;
})(s.mr);
/* End comcastexprod consolidation code */
trackPageLoad();
var s_code = s.t();
if (s_code) document.write(s_code);
s.un_original = s.un;
Tracking.resetVars();
// ]]>