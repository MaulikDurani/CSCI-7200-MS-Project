var prmOm = {};

prmOm.notFiredTrackPageView = omReadCookie('omJsInitStartTime') || omReadCookie('omNotFiredTrackPageView') || 0;
if (prmOm.notFiredTrackPageView) {
	prmOm.notFiredTrackPageViewJson = '"t1":' + prmOm.notFiredTrackPageView;
	omSetCookie('omNotFiredTrackPageView', prmOm.notFiredTrackPageView, 1000);
}

prmOm.jsInitStartTime = new Date().getTime();
omSetCookie('omJsInitStartTime', prmOm.jsInitStartTime, 1000);

/*
 ============== DO NOT ALTER ANYTHING BELOW THIS LINE ! ============

 Adobe Visitor API for JavaScript version: 1.5.6
 Copyright 1996-2015 Adobe, Inc. All Rights Reserved
 More info available at http://www.omniture.com
*/
function Visitor(m,t){if(!m)throw"Visitor requires Adobe Marketing Cloud Org ID";var a=this;a.version="1.5.6";var l=window,i=l.Visitor;i.version=a.version;l.s_c_in||(l.s_c_il=[],l.s_c_in=0);a._c="Visitor";a._il=l.s_c_il;a._in=l.s_c_in;a._il[a._in]=a;l.s_c_in++;a.pa={Ka:[]};var o=l.document,h=i.Ma;h||(h=null);var z=i.Na;z||(z=void 0);var j=i.ja;j||(j=!0);var k=i.La;k||(k=!1);a.S=function(a){var c=0,b,e;if(a)for(b=0;b<a.length;b++)e=a.charCodeAt(b),c=(c<<5)-c+e,c&=c;return c};a.r=function(a){var c=
"0123456789",b="",e="",f,g=8,n=10,h=10;if(1==a){c+="ABCDEF";for(a=0;16>a;a++)f=Math.floor(Math.random()*g),b+=c.substring(f,f+1),f=Math.floor(Math.random()*g),e+=c.substring(f,f+1),g=16;return b+"-"+e}for(a=0;19>a;a++)f=Math.floor(Math.random()*n),b+=c.substring(f,f+1),0==a&&9==f?n=3:(1==a||2==a)&&10!=n&&2>f?n=10:2<a&&(n=10),f=Math.floor(Math.random()*h),e+=c.substring(f,f+1),0==a&&9==f?h=3:(1==a||2==a)&&10!=h&&2>f?h=10:2<a&&(h=10);return b+e};a.ma=function(){var a;!a&&l.location&&(a=l.location.hostname);
if(a)if(/^[0-9.]+$/.test(a))a="";else{var c=a.split("."),b=c.length-1,e=b-1;1<b&&2>=c[b].length&&(2==c[b-1].length||0>",ac,ad,ae,af,ag,ai,al,am,an,ao,aq,ar,as,at,au,aw,ax,az,ba,bb,be,bf,bg,bh,bi,bj,bm,bo,br,bs,bt,bv,bw,by,bz,ca,cc,cd,cf,cg,ch,ci,cl,cm,cn,co,cr,cu,cv,cw,cx,cz,de,dj,dk,dm,do,dz,ec,ee,eg,es,et,eu,fi,fm,fo,fr,ga,gb,gd,ge,gf,gg,gh,gi,gl,gm,gn,gp,gq,gr,gs,gt,gw,gy,hk,hm,hn,hr,ht,hu,id,ie,im,in,io,iq,ir,is,it,je,jo,jp,kg,ki,km,kn,kp,kr,ky,kz,la,lb,lc,li,lk,lr,ls,lt,lu,lv,ly,ma,mc,md,me,mg,mh,mk,ml,mn,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,na,nc,ne,nf,ng,nl,no,nr,nu,nz,om,pa,pe,pf,ph,pk,pl,pm,pn,pr,ps,pt,pw,py,qa,re,ro,rs,ru,rw,sa,sb,sc,sd,se,sg,sh,si,sj,sk,sl,sm,sn,so,sr,st,su,sv,sx,sy,sz,tc,td,tf,tg,th,tj,tk,tl,tm,tn,to,tp,tr,tt,tv,tw,tz,ua,ug,uk,us,uy,uz,va,vc,ve,vg,vi,vn,vu,wf,ws,yt,".indexOf(","+
c[b]+","))&&e--;if(0<e)for(a="";b>=e;)a=c[b]+(a?".":"")+a,b--}return a};a.cookieRead=function(a){var a=encodeURIComponent(a),c=(";"+o.cookie).split(" ").join(";"),b=c.indexOf(";"+a+"="),e=0>b?b:c.indexOf(";",b+1);return 0>b?"":decodeURIComponent(c.substring(b+2+a.length,0>e?c.length:e))};a.cookieWrite=function(d,c,b){var e=a.cookieLifetime,f,c=""+c,e=e?(""+e).toUpperCase():"";b&&"SESSION"!=e&&"NONE"!=e?(f=""!=c?parseInt(e?e:0,10):-60)?(b=new Date,b.setTime(b.getTime()+1E3*f)):1==b&&(b=new Date,f=
b.getYear(),b.setYear(f+2+(1900>f?1900:0))):b=0;return d&&"NONE"!=e?(o.cookie=encodeURIComponent(d)+"="+encodeURIComponent(c)+"; path=/;"+(b?" expires="+b.toGMTString()+";":"")+(a.cookieDomain?" domain="+a.cookieDomain+";":""),a.cookieRead(d)==c):0};a.g=h;a.A=function(a,c){try{"function"==typeof a?a.apply(l,c):a[1].apply(a[0],c)}catch(b){}};a.ra=function(d,c){c&&(a.g==h&&(a.g={}),a.g[d]==z&&(a.g[d]=[]),a.g[d].push(c))};a.m=function(d,c){if(a.g!=h){var b=a.g[d];if(b)for(;0<b.length;)a.A(b.shift(),
c)}};a.j=h;a.oa=function(d,c,b){var e=0,f=0,g;if(c&&o){for(g=0;!e&&2>g;){try{e=(e=o.getElementsByTagName(0<g?"HEAD":"head"))&&0<e.length?e[0]:0}catch(n){e=0}g++}if(!e)try{o.body&&(e=o.body)}catch(j){e=0}if(e)for(g=0;!f&&2>g;){try{f=o.createElement(0<g?"SCRIPT":"script")}catch(i){f=0}g++}}!c||!e||!f?b&&b():(f.type="text/javascript",f.setAttribute("async","async"),f.src=c,e.firstChild?e.insertBefore(f,e.firstChild):e.appendChild(f),a.pa.Ka.push(c),b&&(a.j==h&&(a.j={}),a.j[d]=setTimeout(b,a.loadTimeout)))};
a.ka=function(d){a.j!=h&&a.j[d]&&(clearTimeout(a.j[d]),a.j[d]=0)};a.T=k;a.U=k;a.isAllowed=function(){if(!a.T&&(a.T=j,a.cookieRead(a.cookieName)||a.cookieWrite(a.cookieName,"T",1)))a.U=j;return a.U};a.a=h;a.d=h;var B=i.$a;B||(B="MC");var r=i.fb;r||(r="MCMID");var C=i.ab;C||(C="MCCIDH");var D=i.eb;D||(D="MCSYNCS");var F=i.bb;F||(F="MCIDTS");var x=i.cb;x||(x="MCOPTOUT");var A=i.Ya;A||(A="A");var p=i.Va;p||(p="MCAID");var y=i.Za;y||(y="AAM");var w=i.Xa;w||(w="MCAAMLH");var q=i.Wa;q||(q="MCAAMB");var s=
i.gb;s||(s="NONE");a.C=0;a.R=function(){if(!a.C){var d=a.version;a.audienceManagerServer&&(d+="|"+a.audienceManagerServer);a.audienceManagerServerSecure&&(d+="|"+a.audienceManagerServerSecure);a.C=a.S(d)}return a.C};a.V=k;a.f=function(){if(!a.V){a.V=j;var d=a.R(),c=k,b=a.cookieRead(a.cookieName),e,f,g,n,i=new Date;a.a==h&&(a.a={});if(b&&"T"!=b){b=b.split("|");b[0].match(/^[\-0-9]+$/)&&(parseInt(b[0],10)!=d&&(c=j),b.shift());1==b.length%2&&b.pop();for(d=0;d<b.length;d+=2)if(e=b[d].split("-"),f=e[0],
g=b[d+1],1<e.length?(n=parseInt(e[1],10),e=0<e[1].indexOf("s")):(n=0,e=k),c&&(f==C&&(g=""),0<n&&(n=i.getTime()/1E3-60)),f&&g&&(a.c(f,g,1),0<n&&(a.a["expire"+f]=n+(e?"s":""),i.getTime()>=1E3*n||e&&!a.cookieRead(a.sessionCookieName))))a.d||(a.d={}),a.d[f]=j}if(!a.b(p)&&(b=a.cookieRead("s_vi")))b=b.split("|"),1<b.length&&0<=b[0].indexOf("v1")&&(g=b[1],d=g.indexOf("["),0<=d&&(g=g.substring(0,d)),g&&g.match(/^[0-9a-fA-F\-]+$/)&&a.c(p,g))}};a.ta=function(){var d=a.R(),c,b;for(c in a.a)!Object.prototype[c]&&
a.a[c]&&"expire"!=c.substring(0,6)&&(b=a.a[c],d+=(d?"|":"")+c+(a.a["expire"+c]?"-"+a.a["expire"+c]:"")+"|"+b);a.cookieWrite(a.cookieName,d,1)};a.b=function(d,c){return a.a!=h&&(c||!a.d||!a.d[d])?a.a[d]:h};a.c=function(d,c,b){a.a==h&&(a.a={});a.a[d]=c;b||a.ta()};a.na=function(d,c){var b=a.b(d,c);return b?b.split("*"):h};a.sa=function(d,c,b){a.c(d,c?c.join("*"):"",b)};a.Sa=function(d,c){var b=a.na(d,c);if(b){var e={},f;for(f=0;f<b.length;f+=2)e[b[f]]=b[f+1];return e}return h};a.Ua=function(d,c,b){var e=
h,f;if(c)for(f in e=[],c)Object.prototype[f]||(e.push(f),e.push(c[f]));a.sa(d,e,b)};a.k=function(d,c,b){var e=new Date;e.setTime(e.getTime()+1E3*c);a.a==h&&(a.a={});a.a["expire"+d]=Math.floor(e.getTime()/1E3)+(b?"s":"");0>c?(a.d||(a.d={}),a.d[d]=j):a.d&&(a.d[d]=k);b&&(a.cookieRead(a.sessionCookieName)||a.cookieWrite(a.sessionCookieName,"1"))};a.Q=function(a){if(a&&("object"==typeof a&&(a=a.d_mid?a.d_mid:a.visitorID?a.visitorID:a.id?a.id:a.uuid?a.uuid:""+a),a&&(a=a.toUpperCase(),"NOTARGET"==a&&(a=
s)),!a||a!=s&&!a.match(/^[0-9a-fA-F\-]+$/)))a="";return a};a.i=function(d,c){a.ka(d);a.h!=h&&(a.h[d]=k);if(d==B){var b=a.b(r);if(!b){b="object"==typeof c&&c.mid?c.mid:a.Q(c);if(!b){if(a.v){a.getAnalyticsVisitorID(h,k,j);return}b=a.r()}a.c(r,b)}if(!b||b==s)b="";"object"==typeof c&&((c.d_region||c.dcs_region||c.d_blob||c.blob)&&a.i(y,c),a.v&&c.mid&&a.i(A,{id:c.id}));a.m(r,[b])}if(d==y&&"object"==typeof c){b=604800;c.id_sync_ttl!=z&&c.id_sync_ttl&&(b=parseInt(c.id_sync_ttl,10));var e=a.b(w);e||((e=c.d_region)||
(e=c.dcs_region),e&&(a.k(w,b),a.c(w,e)));e||(e="");a.m(w,[e]);e=a.b(q);if(c.d_blob||c.blob)(e=c.d_blob)||(e=c.blob),a.k(q,b),a.c(q,e);e||(e="");a.m(q,[e]);!c.error_msg&&a.t&&a.c(C,a.t)}if(d==A){b=a.b(p);b||((b=a.Q(c))?a.k(q,-1):b=s,a.c(p,b));if(!b||b==s)b="";a.m(p,[b])}a.idSyncDisableSyncs?u.ba=j:(u.ba=k,b={},b.ibs=c.ibs,b.subdomain=c.subdomain,u.Ia(b));c===Object(c)&&(b=s,c.d_optout&&c.d_optout instanceof Array&&(b=c.d_optout.join(",")),e=parseInt(c.d_ottl,10),isNaN(e)&&(e=7200),a.k(x,e,!0),a.c(x,
b),a.m(x,[b]))};a.h=h;a.n=function(d,c,b,e){var f="",g;if(a.isAllowed()&&(a.f(),f=a.b(d),!f&&(d==r||d==x?g=B:d==w||d==q?g=y:d==p&&(g=A),g))){if(c&&(a.h==h||!a.h[g]))a.h==h&&(a.h={}),a.h[g]=j,a.oa(g,c,function(){if(!a.b(d)){var b="";d==r?b=a.r():g==y&&(b={error_msg:"timeout"});a.i(g,b)}});a.ra(d,b);c||a.i(g,{id:s});return""}if((d==r||d==p)&&f==s)f="",e=j;b&&e&&a.A(b,[f]);return f};a._setMarketingCloudFields=function(d){a.f();a.i(B,d)};a.setMarketingCloudVisitorID=function(d){a._setMarketingCloudFields(d)};
a.v=k;a.getMarketingCloudVisitorID=function(d,c){if(a.isAllowed()){a.marketingCloudServer&&0>a.marketingCloudServer.indexOf(".demdex.net")&&(a.v=j);var b=a.s("_setMarketingCloudFields");return a.n(r,b,d,c)}return""};a.qa=function(){a.getAudienceManagerBlob()};i.AuthState={UNKNOWN:0,AUTHENTICATED:1,LOGGED_OUT:2};a.q={};a.P=k;a.t="";a.setCustomerIDs=function(d){if(a.isAllowed()&&d){a.f();var c,b;for(c in d)if(!Object.prototype[c]&&(b=d[c]))if("object"==typeof b){var e={};b.id&&(e.id=b.id);b.authState!=
z&&(e.authState=b.authState);a.q[c]=e}else a.q[c]={id:b};var d=a.getCustomerIDs(),e=a.b(C),f="";e||(e=0);for(c in d)Object.prototype[c]||(b=d[c],f+=(f?"|":"")+c+"|"+(b.id?b.id:"")+(b.authState?b.authState:""));a.t=a.S(f);a.t!=e&&(a.P=j,a.qa())}};a.getCustomerIDs=function(){a.f();var d={},c,b;for(c in a.q)Object.prototype[c]||(b=a.q[c],d[c]||(d[c]={}),b.id&&(d[c].id=b.id),d[c].authState=b.authState!=z?b.authState:i.AuthState.UNKNOWN);return d};a._setAnalyticsFields=function(d){a.f();a.i(A,d)};a.setAnalyticsVisitorID=
function(d){a._setAnalyticsFields(d)};a.getAnalyticsVisitorID=function(d,c,b){if(a.isAllowed()){var e="";b||(e=a.getMarketingCloudVisitorID(function(){a.getAnalyticsVisitorID(d,j)}));if(e||b){var f=b?a.marketingCloudServer:a.trackingServer,g="";a.loadSSL&&(b?a.marketingCloudServerSecure&&(f=a.marketingCloudServerSecure):a.trackingServerSecure&&(f=a.trackingServerSecure));f&&(g="http"+(a.loadSSL?"s":"")+"://"+f+"/id?d_visid_ver="+a.version+"&callback=s_c_il%5B"+a._in+"%5D._set"+(b?"MarketingCloud":
"Analytics")+"Fields&mcorgid="+encodeURIComponent(a.marketingCloudOrgID)+(e?"&mid="+e:"")+(a.idSyncDisable3rdPartySyncing?"&d_coppa=true":""));return a.n(b?r:p,g,d,c)}}return""};a._setAudienceManagerFields=function(d){a.f();a.i(y,d)};a.s=function(d){var c=a.audienceManagerServer,b="",e=a.b(r),f=a.b(q,j),g=a.b(p),g=g&&g!=s?"&d_cid_ic=AVID%01"+encodeURIComponent(g):"";a.loadSSL&&a.audienceManagerServerSecure&&(c=a.audienceManagerServerSecure);if(c){var b=a.getCustomerIDs(),h,i;if(b)for(h in b)Object.prototype[h]||
(i=b[h],g+="&d_cid_ic="+encodeURIComponent(h)+"%01"+encodeURIComponent(i.id?i.id:"")+(i.authState?"%01"+i.authState:""));d||(d="_setAudienceManagerFields");b="http"+(a.loadSSL?"s":"")+"://"+c+"/id?d_visid_ver="+a.version+"&d_rtbd=json&d_ver=2"+(!e&&a.v?"&d_verify=1":"")+"&d_orgid="+encodeURIComponent(a.marketingCloudOrgID)+"&d_nsid="+(a.idSyncContainerID||0)+(e?"&d_mid="+e:"")+(a.idSyncDisable3rdPartySyncing?"&d_coppa=true":"")+(f?"&d_blob="+encodeURIComponent(f):"")+g+"&d_cb=s_c_il%5B"+a._in+"%5D."+
d}return b};a.getAudienceManagerLocationHint=function(d,c){if(a.isAllowed()&&a.getMarketingCloudVisitorID(function(){a.getAudienceManagerLocationHint(d,j)})){var b=a.b(p);b||(b=a.getAnalyticsVisitorID(function(){a.getAudienceManagerLocationHint(d,j)}));if(b)return b=a.s(),a.n(w,b,d,c)}return""};a.getAudienceManagerBlob=function(d,c){if(a.isAllowed()&&a.getMarketingCloudVisitorID(function(){a.getAudienceManagerBlob(d,j)})){var b=a.b(p);b||(b=a.getAnalyticsVisitorID(function(){a.getAudienceManagerBlob(d,
j)}));if(b)return b=a.s(),a.P&&a.k(q,-1),a.n(q,b,d,c)}return""};a.o="";a.u={};a.D="";a.F={};a.getSupplementalDataID=function(d,c){!a.o&&!c&&(a.o=a.r(1));var b=a.o;a.D&&!a.F[d]?(b=a.D,a.F[d]=j):b&&(a.u[d]&&(a.D=a.o,a.F=a.u,a.o=b=!c?a.r(1):"",a.u={}),b&&(a.u[d]=j));return b};i.OptOut={GLOBAL:"global"};a.getOptOut=function(d,c){if(a.isAllowed()){var b=a.s("_setMarketingCloudFields");return a.n(x,b,d,c)}return""};a.isOptedOut=function(d,c,b){return a.isAllowed()?(c||(c=i.OptOut.GLOBAL),(b=a.getOptOut(function(b){a.A(d,
[b==i.OptOut.GLOBAL||0<=b.indexOf(c)])},b))?b==i.OptOut.GLOBAL||0<=b.indexOf(c):h):k};var v={l:!!l.postMessage,ha:1,O:864E5};a.Oa=v;a.X={postMessage:function(a,c,b){var e=1;c&&(v.l?b.postMessage(a,c.replace(/([^:]+:\/\/[^\/]+).*/,"$1")):c&&(b.location=c.replace(/#.*$/,"")+"#"+ +new Date+e++ +"&"+a))},K:function(a,c){var b;try{if(v.l)if(a&&(b=function(b){if("string"===typeof c&&b.origin!==c||"[object Function]"===Object.prototype.toString.call(c)&&!1===c(b.origin))return!1;a(b)}),window.addEventListener)window[a?
"addEventListener":"removeEventListener"]("message",b,!1);else window[a?"attachEvent":"detachEvent"]("onmessage",b)}catch(e){}}};var G={Y:function(){if(o.addEventListener)return function(a,c,b){a.addEventListener(c,function(a){"function"===typeof b&&b(a)},k)};if(o.attachEvent)return function(a,c,b){a.attachEvent("on"+c,function(a){"function"===typeof b&&b(a)})}}(),map:function(a,c){if(Array.prototype.map)return a.map(c);if(void 0===a||a===h)throw new TypeError;var b=Object(a),e=b.length>>>0;if("function"!==
typeof c)throw new TypeError;for(var f=Array(e),g=0;g<e;g++)g in b&&(f[g]=c.call(c,b[g],g,b));return f},za:function(a,c){return this.map(a,function(a){return encodeURIComponent(a)}).join(c)}};a.Ta=G;var u={ia:3E4,N:649,fa:k,id:h,I:h,aa:function(a){if("string"===typeof a)return a=a.split("/"),a[0]+"//"+a[2]},e:h,url:h,Aa:function(){var d="http://fast.",c="?d_nsid="+a.idSyncContainerID+"#"+encodeURIComponent(o.location.href);this.e||(this.e="nosubdomainreturned");a.loadSSL&&(d=a.idSyncSSLUseAkamai?
"https://fast.":"https://");d=d+this.e+".demdex.net/dest5.html"+c;this.I=this.aa(d);this.id="destination_publishing_iframe_"+this.e+"_"+a.idSyncContainerID;return d},va:function(){var d="?d_nsid="+a.idSyncContainerID+"#"+encodeURIComponent(o.location.href);"string"===typeof a.B&&a.B.length&&(this.id="destination_publishing_iframe_"+(new Date).getTime()+"_"+a.idSyncContainerID,this.I=this.aa(a.B),this.url=a.B+d)},ba:h,H:k,M:k,w:h,hb:h,Ga:h,ib:h,L:k,z:[],Ea:[],Fa:[],ca:v.l?15:100,J:[],Ca:[],$:j,da:k,
Z:function(){function a(){e=document.createElement("iframe");e.id=b.id;e.style.cssText="display: none; width: 0; height: 0;";e.src=b.url;b.Ga=j;c();document.body.appendChild(e)}function c(){G.Y(e,"load",function(){e.className="aamIframeLoaded";b.w=j;b.p()})}this.M=j;var b=this,e=document.getElementById(this.id);e?"IFRAME"!==e.nodeName?(this.id+="_2",a()):"aamIframeLoaded"!==e.className?c():(this.w=j,this.p()):a();this.Ba=e},p:function(d){var c=this;d===Object(d)&&this.J.push(d);if((this.da||!v.l||
this.w)&&this.J.length)this.Ha(this.J.shift()),this.p();!a.idSyncDisableSyncs&&this.w&&this.z.length&&!this.L&&(this.fa||(this.fa=j,setTimeout(function(){c.ca=v.l?15:150},this.ia)),this.L=j,this.ea())},Ha:function(a){var c=encodeURIComponent,b,e,f,g,h;if((b=a.ibs)&&b instanceof Array&&(e=b.length))for(f=0;f<e;f++)g=b[f],h=[c("ibs"),c(g.id||""),c(g.tag||""),G.za(g.url||[],","),c(g.ttl||""),"","",g.fireURLSync?"true":"false"],this.$?this.G(h.join("|")):g.fireURLSync&&this.wa(g,h.join("|"));this.Ca.push(a)},
wa:function(d,c){a.f();var b=a.b(D),e=k,f=k,g=Math.ceil((new Date).getTime()/v.O);if(b){if(b=b.split("*"),f=this.Ja(b,d.id,g),e=f.xa,f=f.ya,!e||!f)this.G(c),b.push(d.id+"-"+(g+Math.ceil(d.ttl/60/24))),this.Da(b),a.c(D,b.join("*"))}else this.G(c),a.c(D,d.id+"-"+(g+Math.ceil(d.ttl/60/24)))},Ja:function(a,c,b){var e=k,f=k,g,h,i;for(h=0;h<a.length;h++)g=a[h],i=parseInt(g.split("-")[1],10),g.match("^"+c+"-")?(e=j,b<i?f=j:(a.splice(h,1),h--)):b>=i&&(a.splice(h,1),h--);return{xa:e,ya:f}},Da:function(a){if(a.join("*").length>
this.N)for(a.sort(function(a,b){return parseInt(a.split("-")[1],10)-parseInt(b.split("-")[1],10)});a.join("*").length>this.N;)a.shift()},G:function(d){var c=encodeURIComponent;this.z.push((a.Qa?c("---destpub-debug---"):c("---destpub---"))+d)},ea:function(){var d=this,c;this.z.length?(c=this.z.shift(),a.X.postMessage(c,this.url,this.Ba.contentWindow),this.Ea.push(c),setTimeout(function(){d.ea()},this.ca)):this.L=k},K:function(a){var c=/^---destpub-to-parent---/;"string"===typeof a&&c.test(a)&&(c=a.replace(c,
"").split("|"),"canSetThirdPartyCookies"===c[0]&&(this.$="true"===c[1]?j:k,this.da=j,this.p()),this.Fa.push(a))},Ia:function(d){this.url===h&&(this.e="string"===typeof a.W&&a.W.length?a.W:d.subdomain||"",this.url=this.Aa());d.ibs instanceof Array&&d.ibs.length&&(this.H=j);if(!a.idSyncDisable3rdPartySyncing&&(this.H||a.la)&&this.e&&"nosubdomainreturned"!==this.e&&!this.M)(i.ga||"complete"===o.readyState||"loaded"===o.readyState)&&this.Z();"function"===typeof a.idSyncIDCallResult?a.idSyncIDCallResult(d):
this.p(d);"function"===typeof a.idSyncAfterIDCallResult&&a.idSyncAfterIDCallResult(d)},ua:function(d,c){return a.Ra||!d||c-d>v.ha}};a.Pa=u;0>m.indexOf("@")&&(m+="@AdobeOrg");a.marketingCloudOrgID=m;a.cookieName="AMCV_"+m;a.sessionCookieName="AMCVS_"+m;a.cookieDomain=a.ma();a.cookieDomain==l.location.hostname&&(a.cookieDomain="");a.loadSSL=0<=l.location.protocol.toLowerCase().indexOf("https");a.loadTimeout=500;a.marketingCloudServer=a.audienceManagerServer="dpm.demdex.net";if(t&&"object"==typeof t){for(var E in t)!Object.prototype[E]&&
(a[E]=t[E]);a.idSyncContainerID=a.idSyncContainerID||0;a.f();E=a.b(F);var H=Math.ceil((new Date).getTime()/v.O);!a.idSyncDisableSyncs&&u.ua(E,H)&&(a.k(q,-1),a.c(F,H));a.getMarketingCloudVisitorID();a.getAudienceManagerLocationHint();a.getAudienceManagerBlob()}if(!a.idSyncDisableSyncs){u.va();G.Y(window,"load",function(){var d=u;i.ga=j;!a.idSyncDisable3rdPartySyncing&&(d.H||a.la)&&d.e&&"nosubdomainreturned"!==d.e&&d.url&&!d.M&&d.Z()});try{a.X.K(function(a){u.K(a.data)},u.I)}catch(I){}}}
Visitor.getInstance=function(m,t){var a,l=window.s_c_il,i;0>m.indexOf("@")&&(m+="@AdobeOrg");if(l)for(i=0;i<l.length;i++)if((a=l[i])&&"Visitor"==a._c&&a.marketingCloudOrgID==m)return a;return new Visitor(m,t)};(function(){function m(){t.ga=a}var t=window.Visitor,a=t.ja;a||(a=!0);window.addEventListener?window.addEventListener("load",m):window.attachEvent&&window.attachEvent("onload",m)})();

/* Init */

if (typeof kaspersky != 'object') var kaspersky = {};

/* Settings */

prmOm.platformName = kaspersky.platformName || '[NULL]';

if (prmOm.platformName == 'NextGen') {
	prmOm.site = 'ng';
} else if (prmOm.platformName == 'Digital River') {
	prmOm.site = 'ng-dr';
} else {
	prmOm.site = 'ng'; // CUSTOM
}

prmOm.sCodeVersion = '20170131';
prmOm.sCodeBuild = '130';

if (prmOm.site == 'ng') {
	prmOm.sCodeName = 's_code_single_suite.js';
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
	prmOm.isECommProvider = false;
	prmOm.platformName = 'NextGen';
	prmOm.eCommProviderChars = 'XX';
	prmOm.eCommProvider = '[NULL]';
} else if (prmOm.site == 'ng-dr') {
	prmOm.sCodeName = 's_code_dr.js';
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
	prmOm.isECommProvider = true;
	prmOm.platformName = 'Digital River';
	prmOm.eCommProviderChars = 'DR';
	prmOm.eCommProvider = 'Digital River';
} else if (prmOm.site == 'ng-avangate') {
	prmOm.sCodeName = 's_code_avangate.js';
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
	prmOm.isECommProvider = true;
	prmOm.platformName = 'Avangate';
	prmOm.eCommProviderChars = 'AV';
	prmOm.eCommProvider = 'Avangate';
} else if (prmOm.site == 'ng-nexway') {
	prmOm.sCodeName = 's_code_nexway.js';
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
	prmOm.isECommProvider = true;
	prmOm.platformName = 'Nexway';
	prmOm.eCommProviderChars = 'NW';
	prmOm.eCommProvider = 'Nexway';
} else if (prmOm.site == 'partnerportal') {
	prmOm.sCodeName = 's_code_partnerportal.js';
	prmOm.sAccountLive = 'kaspersky-partnerportal';
	prmOm.sAccountStaging = 'kaspersky-partnerportal-dev';
	prmOm.downloadRegexp = /.{10000}/;
	prmOm.siteRegexp = /kasperskyhub\.com|kaspersky-partners\.ru|kasperskypartner\.de|kasperskypartners\.eu|portal\.kasperskyamericas\.com|kaspersky\.portal\.relayware\.com|kasperskypartners\.com|kasperskypartners\.ru|empartner\.kaspersky\.com|kasperskylab\.portal\.relayware\.com/;
	prmOm.saleButtonRegexp = /.{10000}/;
	prmOm.isECommProvider = false;
	prmOm.platformName = 'Partner Portal';
	prmOm.eCommProvider = '';
} else {
	prmOm.sAccountLive = 'kaspersky-single-suite';
	prmOm.sAccountStaging = 'kaspersky-single-suite-dev';
}

if (prmOm.site == 'ng' || prmOm.site == 'ng-dr' || prmOm.site == 'ng-avangate' || prmOm.site == 'ng-nexway') {
	prmOm.downloadRegexp = /.+\.kaspersky-labs\.com/;
	prmOm.siteRegexp = /kaspersky\.com?\..{2}|kaspersky\..{2,3}|kaspersky-labs\.com|store\.[a-z]{2,3}\.kaspersky\.com|secure.avangate.com|store.digitalriver.com|gc.digitalriver.com|secure\.element5\.com|ccc\.element5\.com|esd\.element5\.com|kaspersky\.nexway\.ch|klcolombia\.nexway\.com|bnlitaly\.nexway\.com|kaspersky\.softk\.kz|kaspersky\.softkey\.ru|kaspersky\.softkey\.ua|kaspersky\.allsoft\.ru|shop\.allsoft\.ru/;
	prmOm.saleButtonRegexp = /(store|boutique|tienda|eloja)\.kaspersky\.com?\..{2}|(store|boutique|tienda|eloja)\.kaspersky\..{2,3}|(store|boutique|tienda|eloja)\.[a-z]{2,3}\.kaspersky\.com|secure.avangate.com|store.digitalriver.com|gc.digitalriver.com|secure\.element5\.com|ccc\.element5\.com|esd\.element5\.com|kaspersky\.nexway\.ch|klcolombia\.nexway\.com|bnlitaly\.nexway\.com|kaspersky\.softk\.kz|kaspersky\.softkey\.ru|kaspersky\.softkey\.ua|kaspersky\.allsoft\.ru|shop\.allsoft\.ru/;
	prmOm.scRegexp = /(store|boutique|tienda|eloja)\.kaspersky\.com?\..{2}|(store|boutique|tienda|eloja)\.kaspersky\..{2,3}|(store|boutique|tienda|eloja)\.[a-z]{2,3}\.kaspersky\.com|secure.avangate.com|store.digitalriver.com|gc.digitalriver.com|secure\.element5\.com|ccc\.element5\.com|esd\.element5\.com|kaspersky\.nexway\.ch|klcolombia\.nexway\.com|bnlitaly\.nexway\.com|kaspersky\.softk\.kz|kaspersky\.softkey\.ru|kaspersky\.softkey\.ua|kaspersky\.allsoft\.ru|shop\.allsoft\.ru/;
}

prmOm.storeRegexp = /app\.appsflyer\.com|itunes\.apple\.com|play\.google\.com|go\.onelink\.me|windowsphone\.com|softonic\.com/;

prmOm.devRegexp = /master-|developer([-\d])|drhadmin|hqcms|stg-|drh-|msk\d-|fr\d-|tridi|appdev|ws\.us|upaldev|stage\.|stage-|legacy-|\.kaspersky-labs\.com|\.drextenv\.net|\inactive\.digit|dev-|gc2-/;

prmOm.trackingServer = 'kaspersky.d3.sc.omtrdc.net';
prmOm.trackingServerSecure = 'kaspersky.d3.sc.omtrdc.net';

prmOm.prevUrl = '';

/* Visitor Init */

var visitor = Visitor.getInstance('983502BE532960BE0A490D4C@AdobeOrg', {
	trackingServer: prmOm.trackingServer,
	trackingServerSecure: prmOm.trackingServerSecure
});

/* s Init */

var s = new AppMeasurement();

s.visitor = Visitor.getInstance('983502BE532960BE0A490D4C@AdobeOrg');

if ((kaspersky.isStaging === 0 || kaspersky.isStaging === "0" || kaspersky.testmode === 0 || kaspersky.testmode === "0") && document.location.hostname && document.location.hostname.search(prmOm.devRegexp) == -1) {
	s.account = prmOm.sAccountLive;
} else {
	s.account = prmOm.sAccountStaging;
}

s.charSet = kaspersky.pageCharset || kaspersky.pagecharset || 'UTF-8';
s.trackInlineStats = false;
s.linkLeaveQueryString = true;
s.trackDownloadLinks = false;
s.trackExternalLinks = false;
s.linkInternalFilters = 'javascript:,' + prmOm.internalLinksFilter;
s.linkTrackVars = '';
s.linkTrackEvents = '';
s.useForcedLinkTracking = true;
s.forcedLinkTrackingTimeout = 250;
s.usePlugins = false;
	
if (document.location.hostname.search(/kaspersky\.[^.]+\.[^.]+$/)) {
	s.cookieDomainPeriods = 3;
} else {
	s.cookieDomainPeriods = 2;
}

s.visitorNamespace = 'kaspersky';
s.dc = 122;
s.trackingServer = prmOm.trackingServer;
s.trackingServerSecure = prmOm.trackingServerSecure;

// TODO Remove

kaspersky.pages = {'ShoppingCart':'Shopping Cart','OptInAutoRenew':'AR Conditions','BillingInformation':'Billing Details','PaymentInformation':'Payment Details','ShippingInformation':'Shipping Details','BuyerVAT':'VAT','BuyerVATNumber':'VAT','VAT Exemption Registration':'VAT','ConfirmOrder':'Payment Confirmation','ThankYou':'Thank You','UnableToProcessOrder':'Error',
    'Customer Details':'Billing Details','Order Confirmation':'Thank You','EmptyShoppingCart':'Empty Shopping Cart','TaxInfoPopupPage':'Tax Info Popup'}; // TODO Remove

/* Legacy Tracking */

function trackTrialSubmit(fname) {}
function trackFraud(revMax,uMax) {}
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

function trackIPP(screen) {
    trackPage(screen);
}

function trackPage(screen) {
	var tmppagename;
    tmppagename = kaspersky.pages[screen] ? kaspersky.pages[screen] : screen;
    trackPageView(tmppagename);
}

function trackMaxymiser(t) {
	var tmpOm = {};
	tmpOm.eVar37 = t;
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackMaxymiser', ' > ', 1);
	trackEvent('Maximizer', null, tmpOm);
}

/* Tracking */
	
function trackCroSegment(segmentName) {
	var tmpOm = {};
	tmpOm.eVar37 = segmentName;
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackCroSegment', ' > ', 1);
	trackEvent('CRO Segment', null, tmpOm);
}

function trackCta(ctaHref, ctaName, clickType, tmpOm) {
	var tmpOm = tmpOm || {};
	tmpOm.prop68 = ctaName;
	tmpOm.eVar68 = 'D=c68';
	tmpOm.eVar71 = 'v1:CTA:{"ct":' + clickType + '}';
	tmpOm.eVar80 = ctaHref;
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackCta', ' > ', 1);
	tmpOm = omSetTmpOmProperties(tmpOm, 'o');
	s.tl(true, 'o', '', tmpOm);
}

function trackDownload(downloadHref, downloadType, clickType, tmpOm) {
	var tmpOm = tmpOm || {};
	var downloadHost = omGetHostName(downloadHref);
	if (downloadHost && downloadHost.search(prmOm.downloadRegexp) != -1) {
		downloadHref = removeHashFromString(omRemoveAllUrlParameters(downloadHref));
		if (/Free Download$/.test(kaspersky.pageName)) {
			downloadType = 'Free Builds';
		} else if (downloadType == 'TrialBuilds') {
			downloadType = 'Trial Builds';
		} else if (downloadType == 'UpdateBuilds') {
			downloadType = 'Update Builds';
		} else {
			downloadType = '[NULL]';
		}
		if (!clickType) {
			clickType = '[NULL]';
		}
		tmpOm.eVar7 = downloadHref;
		tmpOm.eVar71 = 'v1:Download:{"ct":' + clickType + '}{"dt":' + downloadType + '}';
		tmpOm.eVar80 = downloadHref;
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackDownload', ' > ', 1);
		tmpOm = omSetTmpOmProperties(tmpOm, 'd');
		s.tl(true, 'd', downloadHref, tmpOm);
	}
}

function trackEvent(name, parametersObj, tmpOm) {
	var tmpOm = tmpOm || {};
	parametersObj = parametersObj || '{}';
	tmpOm.eVar71 = 'v1:' + name + ':' + JSON.stringify(parametersObj);
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackEvent', ' > ', 1);
	tmpOm = omSetTmpOmProperties(tmpOm, 'o');
	s.tl(true, 'o', '', tmpOm);
}

function trackExit(exitHref, clickType, tmpOm) {
	if (typeof exitHref != 'object') {
		var tmpOm = tmpOm || {};
		var processedHref = '';
		var exitHost = omGetHostName(exitHref);
		tmpOm.eVar71 = 'v1:Exit:{"ct":' + clickType + '}';
		tmpOm.eVar80 = exitHref;
		if (exitHost && exitHost.search(prmOm.siteRegexp) == -1 && exitHost.search(prmOm.storeRegexp) != -1) {
			processedHref = removeHashFromString(omRemoveUrlParameter(omRemoveUrlParameter(omRemoveUrlParameter(exitHref, 'pid'), 'c'), '_ga'));
			tmpOm.productName = tmpOm.dataOmnitureProductName || processedHref || '[NULL]';
		}
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackExit', ' > ', 1);
		tmpOm = omSetTmpOmProperties(tmpOm, 'e');
		s.tl(true, 'e', exitHref, tmpOm);
	}
}

function trackGoToPayment(method) {
	var tmpOm = {};
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackGoToPayment', ' > ', 1);
	trackEvent('Transition To Payment', {method: method}, tmpOm);
}

function trackLena(type, value) {
	var tmpOm = {};
	if (type == 'open') {
	    tmpOm.eVar57 = value;
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackLena', ' > ', 1);
	    trackEvent('Virtual Agent > Lena Chat opening > ' + value, null, tmpOm);
	} else if (type == 'maximize') {
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackLena', ' > ', 1);
	    trackEvent('Virtual Agent > Lena Chat opening', null, tmpOm);
	} else if (type == 'question') {
	    if (s.getValOnce(1, 'event37', 1) == '1') {
	        // s.events = 'event37'; // TODO CHECK
			tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackLena', ' > ', 1);
	        trackEvent('Virtual Agent > Lena Chat asking', null, tmpOm);
	    }
	}
}

function trackSaleButton(saleButtonHref, saleButtonName, clickType, tmpOm) {
	var tmpOm = tmpOm || {};
	var saleButtonHost = omGetHostName(saleButtonHref);
	saleButtonHref = omRemoveUrlParameter(saleButtonHref, '_ga');
	if (saleButtonHost && saleButtonHost.search(prmOm.saleButtonRegexp) != -1 && document.location.hostname.search(prmOm.saleButtonRegexp) == -1) {
		if (saleButtonName == '') saleButtonName = '[NULL]';
		tmpOm.eVar71 = 'v1:Transition To Shopping Cart:{"ct":' + clickType + '}{"sbt":' + saleButtonName + '}';
		tmpOm.eVar80 = saleButtonHref;
		tmpOm.productName = tmpOm.dataOmnitureProductName || '[NULL]';
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackSaleButton', ' > ', 1);
		tmpOm = omSetTmpOmProperties(tmpOm, 'o');
		s.tl(true, 'o', '', tmpOm);
	}
}

function trackPageView(pageName) {
	var tmpOm = {};
	if (omReadCookie('omTrackPageViewStartTime') != null) {
		tmpOm.notSentJson = s.apl(tmpOm.notSentJson, '"t2":' + omReadCookie('omTrackPageViewStartTime'), ', ', 1);
		omSetCookie('omNotSentJson', tmpOm.notSentJson, 1000);
	}
	tmpOm.trackPageViewStartTime = new Date().getTime();
	omSetCookie('omTrackPageViewStartTime', tmpOm.trackPageViewStartTime, 1000);
	if (pageName == null || pageName == '') pageName = '[NULL]';
	// HOTFIX
	if (prmOm.site == 'ng-dr' || prmOm.site == 'ng-avangate' || prmOm.site == 'ng-nexway') {
		if (kaspersky.ipp == 1 || kaspersky.sectiontype == 'IPP' || kaspersky.sectionType == 'IPP' || kaspersky.sectiontype == 'ipp' || kaspersky.sectionType == 'ipp') {
			pageName = 'IPP > ' + pageName;
		} else {
			if ((prmOm.site == 'ng-dr' && kaspersky.account != 'kasper') || prmOm.site == 'ng-avangate') pageName = 'Shopping Cart > ' + pageName;
		}
		if (pageName == 'ThreePgCheckoutAddressPaymentInfoPage') pageName = 'Shopping Cart > Billing Details';
		if (kaspersky.sectiontype && kaspersky.sectiontype == 'marketplace') {
			pageName = 'Private Store > '+ pageName.replace(/([a-z])([A-Z])/g, '$1 $2');
		}
		if (prmOm.site == 'ng-dr' && kaspersky.account != 'kasper') pageName = omAddSpaces(pageName);
	}
	// /HOTFIX
	tmpOm.trackPageViewPageName = pageName;
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackPageView', ' > ', 1);
	tmpOm = omSetTmpOmProperties(tmpOm, 'p');
	s.t(tmpOm);
	tmpOm.trackPageViewEndTime = new Date().getTime();
	console.log('OMNITURE: trackPageView = ' + (tmpOm.trackPageViewEndTime - tmpOm.trackPageViewStartTime) + ' ms');
	console.log('OMNITURE: trackPageViewSinceJsInit = ' + (tmpOm.trackPageViewStartTime - prmOm.jsInitStartTime) + ' ms');
	omRemoveCookie('omTrackPageViewStartTime');
	omRemoveCookie('omNotSentJson');
}

function trackUpsellPage(upsellValue) {
	var tmpOm = {};
	tmpOm.prop12 = upsellValue;
	tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'trackUpsellPage', ' > ', 1);
	trackEvent('Upsell > Accepted', '{ups:' + upsellValue + '}', null, tmpOm);
}

/* Object */

function omGetTmpObject() {
		
	var object = {};
	var productsOnlyArrayParsed = [];
	var productsArrayParsed = [];
	
	// Init
	
	object.account = kaspersky.account || '';
	object.cartId = kaspersky.cartId || '';
	object.couponCode = kaspersky.couponCode || kaspersky.couponcode || '';
	object.currencyCode = kaspersky.currency || 'USD';
	object.events = kaspersky.events || '';
	object.locale = kaspersky.locale || ''; // TODO Remove Legacy
	object.microStore = kaspersky.microStore || kaspersky.microstore || '';
	object.myKasperskyId = kaspersky.myKasperskyId || '';
	object.offerId = kaspersky.offerId || kaspersky.offerid || '';
	object.orderId = kaspersky.orderId || kaspersky.orderid || '';
	object.orderLevelDiscount = kaspersky.orderLevelDiscount || kaspersky.orderleveldiscount || '';
	object.pageName = kaspersky.pageName || kaspersky.pagename || '[NULL]';
	object.pageCharset = kaspersky.pageCharset || kaspersky.pagecharset || '[NULL]';
	object.pageLocale = kaspersky.pageLocale || '';
	object.partnerId = kaspersky.partnerId || '';
	object.paymentMethod = kaspersky.paymentMethod || kaspersky.paymentmethod || '';
	object.platformName = kaspersky.platformName || prmOm.platformName || '[NULL]';
	object.platformVersion = kaspersky.platformVersion || '[NULL]';
	object.products = kaspersky.products || '';
	object.serialNumber = kaspersky.serialNumber || '';
	object.verdictLicenseProduct = kaspersky.verdictLicenseProduct || '';
	object.verdictSite = kaspersky.verdictSite || '';
	object.searchQuery = kaspersky.searchQuery || '';
	if (kaspersky.searchTotalResults === 0) {
		object.searchTotalResults = 'No results';
	} else if (object.searchQuery != '') {
		object.searchTotalResults = '[NULL]';
	} else {
		object.searchTotalResults = kaspersky.searchTotalResults || '';
	}
	object.siteLocale = kaspersky.siteLocale || '';
	if (kaspersky.ipp == 1 || kaspersky.sectiontype == 'IPP' || kaspersky.sectionType == 'IPP' || kaspersky.sectiontype == 'ipp' || kaspersky.sectionType == 'ipp'){ // Legacy
		object.siteType = 'IPP';
	} else if (kaspersky.theme == '29825400' || kaspersky.theme == '30272800' || kaspersky.sectiontype == 'mobile') {
		object.siteType = 'Mobile';
	} else if (prmOm.site == 'ng-dr' || prmOm.site == 'ng-avangate') {
		object.siteType = 'Default';
	} else if (prmOm.site == 'ng-nexway' || prmOm.sectiontype == 'shoppingcart') {
		object.siteType = 'Default';
	} else {
		object.siteType = kaspersky.siteType || kaspersky.sitetype || '[NULL]';
	}
	object.siteRegion = kaspersky.siteRegion || '';
	object.state = kaspersky.state || '';
	object.themeId = kaspersky.themeId || kaspersky.theme || kaspersky.designtemplate || '';
	object.totalOrderAmountWoVat = kaspersky.totalorderamountwovat || '';
	object.totalOrderAmount = kaspersky.totalorderamount || '';
	object.vatAmount = kaspersky.vatamount || '';
	object.referrer = kaspersky.referrer || ''; // TODO Add parsing of the URL
	object.zip = kaspersky.zip || '';
	
	// eComm

	if (prmOm.site == 'ng-dr' || prmOm.site == 'ng-avangate' || prmOm.site == 'ng-nexway') {
		object.account = kaspersky.account || '[NULL]';
		if (object.cartId != '') {
			object.cartId = prmOm.eCommProviderChars + '-' + object.cartId;
		} else {
			object.cartId = '[NULL]';
		}
	}
	
	if (object.orderId || object.events == 'purchase') {
		if (object.orderId != '') {
			object.orderId = prmOm.eCommProviderChars + '-' + object.orderId;
		}
		if (object.events != 'purchase') object.prop20 = '[ERROR] events is not equal to "purchase"';
		object.paymentMethod = object.paymentMethod || '[NULL]';
		object.offerId = kaspersky.offerId || kaspersky.offerid || '';
		object.paymentMethod = kaspersky.paymentMethod || kaspersky.paymentmethod || '[NULL]';
		object.orderLevelDiscount = kaspersky.orderLevelDiscount || kaspersky.orderleveldiscount || '';
	}
	
	if (prmOm.site == 'ng-dr' || prmOm.site == 'ng-nexway') {
		object.siteLocale = object.siteLocale || object.locale.replace('_', '-') || '[NULL]'; // TODO Legacy
	} else if (prmOm.site == 'ng-avangate') {
		object.siteLocale = object.siteLocale || object.locale || '[NULL]'; // TODO Legacy;
	} else {
		object.siteLocale = object.siteLocale || '[NULL]';
	}
	
	if (prmOm.site == 'ng-dr' || prmOm.site == 'ng-avangate' || prmOm.site == 'ng-nexway') {
		object.themeId = object.themeId || '[NULL]';
	}
	
	// Products
	
	object.products = object.products.replace(' ', ''); // HOTFIX
	
	if (object.products && object.products != '') {
		object.productsArray = object.products.split(',');
		for (var i = 0; i < object.productsArray.length; i++) {
			productsOnlyArrayParsed.push(object.productsArray[i].replace(/^[^;]*;([^;]+);.+$/, prmOm.eCommProviderChars + '-$1'));
			productsArrayParsed.push(object.productsArray[i].replace(/^([^;]*);([^;]+);(.+)$/, '$1;' + prmOm.eCommProviderChars + '-$2;$3'));
		}
		object.productsOnlyStr = productsOnlyArrayParsed.join(',');
		object.productsStr = productsArrayParsed.join(',');
		object.products = object.productsStr;
	} else {
		object.productsOnlyStr = '';
		object.productsStr = '';
		object.products = '';
	}
	
	// Get Parameters

	object.bid = s.Util.getQueryParam('bid');
	object.aid = s.Util.getQueryParam('aid');
	object.pid = s.Util.getQueryParam('pid');
		
	object.campaign = s.Util.getQueryParam('affiliate') || s.Util.getQueryParam('reseller') || s.Util.getQueryParam('typnews') || s.Util.getQueryParam('omcampaign') || s.Util.getQueryParam('ADDITIONAL_reseller') || s.Util.getQueryParam('campaign') || s.Util.getQueryParam('cid') || s.Util.getQueryParam('c_id') || '';
	
	if (object.campaign != '') {
		omSetCookie('omCampaign', object.campaign, 1000);
		omSetCookie('klcampaign', object.campaign, 1000);
	}
	
	// LRC
	
	object.croSegmentStr = decodeURIComponent(object.croSegment1 || s.Util.getQueryParam('klab1') || '') + ':' + decodeURIComponent(object.croSegment2 || s.Util.getQueryParam('klab2') || '') + ':' + decodeURIComponent(object.croSegment3 || s.Util.getQueryParam('klab3') || '') + ':' + decodeURIComponent(object.croSegment4 || s.Util.getQueryParam('klab4') || '') + ':' + decodeURIComponent(object.croSegment5 || s.Util.getQueryParam('klab5') || '');
	
	if (object.verdictLicenseProduct && object.verdictLicenseProduct != '' && object.verdictLicenseProduct != '[NULL]') {
		object.isLrcOrAtt = true;
		object.serialNumber = kaspersky.serialNumber.toUpperCase() || '[NULL]';
		if (object.verdictLicenseProduct.search(/^.+_T$/i) == -1) {
			object.verdictSite = kaspersky.verdictSite || 'LRC';
		} else {
			object.verdictSite = 'ATT';
		}
		object.verdictPartNumber = kaspersky.verdictPartNumber || '[NULL]';
		if (object.siteLocale == 'en-global') {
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
				object.verdictRegion = 'AE';
		} else if (object.siteLocale == 'ae-ae') {
				object.verdictRegion = 'AE';
		} else if (object.siteLocale == 'ja-jp') {
				object.verdictRegion = 'JP';
		} else if (object.siteLocale == 'en-in') {
				object.verdictRegion = 'IN';
		}
		object.verdictRegion = object.verdictRegion || '[NULL]';
		object.verdictChannel = kaspersky.verdictChannel || '[NULL]';
		// if (object.verdictChannel != 'Online' && object.verdictChannel != 'Retail') object.verdictChannel = '[NULL]';
		object.verdictPartner = kaspersky.verdictPartner || '[NULL]';
		object.verdictLicenseProduct = kaspersky.verdictLicenseProduct.split('_')[0] || '[NULL]'; // TODO Validate
		object.verdictDevices = kaspersky.verdictDevices || '[NULL]';
		object.verdictTerm = kaspersky.verdictTerm === 0 ? 0 : (kaspersky.verdictTerm || '[NULL]');
		if (kaspersky.verdictLicenseStatus == true) {
			object.verdictLicenseStatus = 'ACTIVE';
		} else if (kaspersky.verdictLicenseStatus == false) {
			object.verdictLicenseStatus = 'EXPIRED';
		}
		object.verdictLicenseStatus = object.verdictLicenseStatus || '[NULL]';
		object.verdict = (object.verdictRegion + '_' + object.verdictSite + '_' + object.verdictPartner + '_' + object.verdictChannel + '_' + object.verdictLicenseProduct + '_' + object.verdictDevices + '_' + object.verdictTerm + '_' + object.verdictLicenseStatus).toUpperCase();
	}
	
	// Other Legacy & Hotfixes
	
	object.eVar37 = window.kaspersky_testid || kaspersky.eVar37 || '';
	
	if (prmOm.site == 'partnerportal') {
		object.siteType = 'Default';
		object.siteRegion = object.siteRegion || '[NULL]';
	}
		
	return object;
	
}
	
function omSetTmpOmProperties(tmpOm, instanceType) {
	
	var tmpObject = omGetTmpObject();
		
	s.linkTrackVars = '';
		
	tmpOm.currencyCode = tmpObject.currencyCode;
		
	tmpOm.pageNameReal = tmpOm.trackPageViewPageName || tmpObject.pageName;
	
	if (/o|e|d/.test(instanceType)) {
		// Current instance is s.tl
		if (tmpOm.isSalePage) tmpOm.eVar59 = tmpOm.pageNameReal;
		tmpOm.instanceType = instanceType;
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 's.tl', ' > ', 1);
	} else if (instanceType == 'p') {
		// Current instance is s.t or Click Map (not in use)
		tmpOm.products = tmpObject.products || '';
		tmpOm.pageUrl = document.location.href;
		tmpOm.referrer = prmOm.prevUrl || tmpObject.referrer || document.referrer;
		prmOm.prevUrl = tmpOm.pageUrl;
		tmpOm.pageNameArray = tmpOm.pageNameReal.split(' > ');
		if (tmpOm.pageNameReal.indexOf('Error') != -1 && tmpOm.pageNameReal.indexOf('404') != -1) {
			tmpOm.pageName = '';
			tmpOm.pageType = 'errorPage';
		} else {
			tmpOm.pageName = tmpOm.pageNameReal;
		}
		tmpOm.channel = tmpOm.pageNameArray[0];
		tmpOm.campaign = tmpObject.campaign;
		tmpOm.prop5 = tmpObject.searchQuery;
		tmpOm.prop6 = tmpObject.searchTotalResults;
		if (tmpObject.isLrcOrAtt && tmpObject.verdictSite == 'LRC') {
			tmpOm.prop14 = tmpObject.verdict;
			tmpOm.prop15 = tmpObject.serialNumber;
			tmpOm.prop16 = 'D=c14+": "+c15';
		}
		if (tmpOm.campaign) tmpOm.prop17 = 'D=v0';
		if (tmpObject.isLrcOrAtt && tmpObject.verdictSite == 'ATT') {
			tmpOm.prop55 = tmpObject.verdict;
		}
		tmpOm.eVar4 = s.Util.getQueryParam('icid');
		if (tmpOm.prop5) tmpOm.eVar5 = 'D=c5';
		if (tmpOm.campaign == 'ond') {
			tmpOm.eVar13 = '{"af":oND}';
		} else if (tmpObject.aid && tmpObject.pid) { // TODO
			tmpOm.eVar13 = '{"af":CJ}{"pid":' + tmpObject.pid + '}{"aid":' + tmpObject.aid + '}';
		}
		if (tmpObject.isLrcOrAtt && tmpObject.verdictSite == 'LRC') {
			tmpOm.eVar14 = 'D=c14';
			tmpOm.eVar15 = 'D=c15';
			tmpOm.eVar16 = 'D=c14+": "+c15';
		}
		if (tmpOm.prop12) tmpOm.eVar18 = 'D=c12';
		tmpOm.eVar23 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['aclid']) || s.Util.getQueryParam('aclid'));
		tmpOm.eVar25 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acaid']) || s.Util.getQueryParam('acaid'));
		tmpOm.eVar26 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acipmccid']) || s.Util.getQueryParam('acipmccid'));
		tmpOm.eVar27 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acaiid']) || s.Util.getQueryParam('acaiid'));
		tmpOm.eVar35 = omRemoveUrlParameter(decodeURIComponent(prmOm.prevReferrer || tmpObject.referrer || document.referrer), '_ga'); // Due to filtering Referrer by internal filters
		tmpOm.eVar44 = 'D=v3';
		if (tmpObject.isLrcOrAtt && tmpObject.verdictSite == 'ATT') {
			tmpOm.eVar55 = 'D=c55';
		}
		if (typeof ClickTaleGetUID == 'function') {
			tmpOm.eVar60 = ClickTaleGetUID();
		}
		tmpOm.eVar67 = tmpObject.microStore;
		tmpOm.eVar69 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acmid']) || s.Util.getQueryParam('acmid'));
		tmpOm.eVar70 = decodeURIComponent((kaspersky['qs'] && kaspersky['qs']['acbid']) || s.Util.getQueryParam('acbid'));
		tmpOm.eVar71 = 'v1:Page View:[NULL]';
		if (tmpOm.campaign) tmpOm.eVar73 = 'D=v0';
		if (tmpOm.campaign) tmpOm.eVar74 = 'D=v0';
		tmpOm.instanceType = instanceType;
		tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 's.t', ' > ', 1);
		tmpOm = omSetInp(tmpOm);
		
		// Purchase Event
		tmpOm.events = s.apl(tmpOm.events, tmpObject.events, ',', 1);
		s.events = tmpOm.events;
		tmpOm.events = s.getCartOpen('s_scOpen');
		s.events = tmpOm.events;
		tmpOm.events = s.resetGetCartOpen('s_scOpen');
		s.events = tmpOm.events;
		tmpOm.events = s.getCheckout('s_scCheckout');
		s.events = '';
		if (tmpObject.orderId) {
			tmpOm.eVar2 = tmpObject.paymentMethod;
			tmpOm.eVar12 = tmpObject.orderId;
			tmpOm.eVar53 = tmpObject.couponCode;
			tmpOm.eVar54 = tmpObject.offerId;
			tmpOm.state = tmpObject.state;
			tmpOm.zip = tmpObject.zip;
		}
	} else {
		tmpOm.instanceType = '[NULL]';
	}

	tmpOm.server = window.location.hostname;
	if (tmpObject.cartId) tmpOm.prop1 = tmpObject.cartId;
	// tmpOm.prop20
	tmpOm.prop29 = 'v1:' + prmOm.sCodeName + ':' + tmpOm.debugTrace + ':' + tmpOm.instanceType;
	tmpOm.prop30 = 'v1:' + prmOm.sCodeVersion + ':' + prmOm.sCodeBuild + ':' + tmpObject.platformName + ':' + tmpObject.platformVersion;
	tmpOm.prop31 = removeHashFromString(omRemoveAllUrlParameters(document.location.href));
	tmpOm.prop37 = tmpOm.eVar37 || tmpObject.eVar37;
	tmpOm.prop47 = tmpObject.siteType;
	if (prmOm.isECommProvider) {
		tmpOm.prop48 = 'v1:' + prmOm.eCommProvider + ':' + tmpObject.account + ':' + tmpObject.themeId;
	}
	if (prmOm.site == 'partnerportal') tmpOm.prop56 = tmpObject.pageLocale;
	if (prmOm.site == 'partnerportal') tmpOm.prop57 = tmpObject.siteRegion;
	if (prmOm.site == 'ng') tmpOm.prop57 = tmpObject.siteLocale;
	if (prmOm.site == 'ng-dr' || prmOm.site == 'ng-avangate' || prmOm.site == 'ng-nexway') tmpOm.prop57 = tmpObject.siteLocale + ':' + tmpObject.account;
	tmpOm.prop58 = document.title;
	if (prmOm.site == 'partnerportal') tmpOm.prop59 = prmOm.partnerId;
	if (prmOm.site != 'partnerportal') tmpOm.prop61 = prmOm.myKasperskyId;
	if (tmpObject.cartId) tmpOm.eVar1 = 'D=c1';
	tmpOm.eVar3 = tmpOm.pageNameReal;
	tmpOm.eVar9 = omRemoveUrlParameter(document.location.href, '_ga');
	if (tmpOm.prop37) tmpOm.eVar37 = 'D=c37';
	tmpOm.eVar47 = 'D=c47';
	if (prmOm.isECommProvider) {
		tmpOm.eVar48 = 'D=c48';
	}
	tmpOm.eVar57 = 'D=c57';
	// TODO tmpOm.eVar72
	tmpOm.eVar77 = tmpOm.customProperties;
	tmpOm.list2 = tmpOm.eVar7 || tmpObject.productsOnlyStr || tmpObject.productName || tmpOm.productName;
	if (tmpObject.croSegmentStr != '::::') tmpOm.eVar79 = 'v1:' + tmpObject.croSegmentStr;
	
	tmpOm.inpev = s.Util.getQueryParam('inpev');
	
	if (tmpOm.inpev == 'inst') {
		tmpOm.events = s.apl(tmpOm.events, 'event26', ',', 1);
	} else if (tmpOm.inpev == 'uninst') {
		tmpOm.events = s.apl(tmpOm.events, 'event27', ',', 1);
    }
	
	if (instanceType == 'p') {
		tmpOm.prop20 = tmpOm.prop20 || '';
		// tmpOm.prop20 = '"t3":' + prmOm.jsInitStartTime + ',"t4":' + (prmOm.jsInitEndTime - prmOm.jsInitStartTime) + ',"t5":' + tmpOm.trackPageViewStartTime + ',"t6":' + (tmpOm.trackPageViewStartTime - prmOm.jsInitStartTime);
		if (typeof tmpOm.notSentJson != 'undefined') {
			tmpOm.prop20 = s.apl(tmpOm.prop20, prmOm.notSentJson, ',', 1);
			console.log('OMNITURE: ' + tmpOm.notSentJson);
			omRemoveCookie('omNotSentJson');
		}
		if (typeof prmOm.notFiredTrackPageViewJson != 'undefined') {
			tmpOm.prop20 = s.apl(tmpOm.prop20, prmOm.notFiredTrackPageViewJson, ',', 1);
			console.log('OMNITURE: ' + prmOm.notFiredTrackPageViewJson);
			omRemoveCookie('omNotFiredTrackPageView');
		}
		if (tmpOm.prop20) tmpOm.prop20 = '{' + tmpOm.prop20 + '}';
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

function omGetHostName(href) {
    var l = document.createElement('a');
    l.href = href;
    return l.hostname;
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
	if (inputParam === undefined || inputURL.indexOf('?') !== -1) {
		return outputURL;
	} else {
		var param,
			params_arr = [],
			queryString = (inputURL.indexOf('?') !== -1) ? inputURL.split('?')[1] : '';
		if (queryString !== '') {
			params_arr = queryString.split('&');
			for (var i = 0; i < params_arr.length; i++) {
				param = params_arr[i].split('=')[0];
				if (param === inputParam) params_arr.splice(i, 1);
			}
		}
		if (params_arr.length) {
			outputURL += "?" + params_arr.join('&');
		}
		return outputURL;
	}
}

function omRemoveUrlParameter(url, parameter) {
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
}

function omRemoveCookie(name) {
    omSetCookie(name, '', -1);
}

function omSetCookie(name, value, days) {
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        var expires = '; expires=' + date.toGMTString();
    }
    else var expires = "";
    document.cookie = name + '=' + value + expires + '; path=/';
}

function omSetInp(tmpOm) {
	var inp, inp_arr, inp_err = 0;
	if (typeof s.Util.getQueryParam != 'function') {
	    return;
	}
	if (inp = s.Util.getQueryParam('inpkss')) {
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
	} else if (inp = s.Util.getQueryParam('inp')) {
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

/* Handlers */

if (window.addEventListener) {
	document.body.addEventListener('click', function(e) {
		handleClickByOmniture(e, 'click');
	}, false);
	document.body.addEventListener('contextmenu', function(e) {
		handleClickByOmniture(e, 'contextmenu');
	}, false);
} else if (window.attachEvent) {
	window.document.attachEvent('onclick', function(e) {
		handleClickByOmniture(e, 'click');
	});
	window.document.attachEvent('oncontextmenu', function(e) {
		handleClickByOmniture(e, 'contextmenu');
	});
}

function handleClickByOmniture(e, clickType) {
	var tmpOm = {};
	var objEvent = e || event || window.event;
	var target = objEvent.target || objEvent.srcElement;
	var saleButtonHref;
	var saleButtonName;
	var saleButtonDetected = false;
	var ctaHref;
	var ctaName;
	var ctaDetected = false;
	var downloadHref;
	var downloadName;
	var downloadButtonType;
	var downloadDetected = false;
	var exitDetected = false;
	var exitHref;
	var exitHost;
	var bubbling = true;
	if (e.href) {
		if (e.stopPropagation) e.stopPropagation();
		if (e.preventDefault) e.preventDefault();
		if (window.event) e.returnValue = false;
		if (e.cancel != null) e.cancel = true;
	}
	while (bubbling) {
		if (saleButtonDetected == false) {
			saleButtonHref = target.getAttribute('href');
			saleButtonHost = target.hostname;
			if (saleButtonHref && saleButtonHost && saleButtonHost.search(prmOm.saleButtonRegexp) != -1 && document.location.hostname.search(prmOm.scRegexp) == -1) {
				saleButtonDetected = true;
				saleButtonName = target.getAttribute('data-omniture-sale-button-type') || '';
				tmpOm.dataOmnitureProductName = target.getAttribute('data-omniture-product-name') || '';
				tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'handleClickByOmniture', ' > ', 1);
				tmpOm.isSalePage = true;
				trackSaleButton(saleButtonHref, saleButtonName, clickType, tmpOm);
			}
		}
		if (downloadDetected == false) {
			downloadHref = target.getAttribute('href');
			downloadHost = target.hostname;
			if (downloadHref && downloadHost && downloadHost.search(prmOm.downloadRegexp) != -1) {
				downloadDetected = true;
				downloadButtonType = target.getAttribute('data-omniture-download-button-type') || '';
				tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'handleClickByOmniture', ' > ', 1);
				trackDownload(downloadHref, downloadButtonType, clickType, tmpOm);
			}
		}
		if (ctaDetected == false) {
			ctaName = target.getAttribute('data-omniture-cta-name');
			if (ctaName) {
				ctaDetected = true;
				ctaHref = target.getAttribute('href');
				tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'handleClickByOmniture', ' > ', 1);
				trackCta(ctaHref, ctaName, clickType, tmpOm);
			}
		}
		if (exitDetected == false) {
			exitHref = target.getAttribute('href');
			exitHost = target.hostname;
			if (exitHref && exitHost && exitHost.search(prmOm.siteRegexp) == -1 && exitHref.search(/^http.*/) == 0) {
				exitDetected = true;
				tmpOm.dataOmnitureProductName = target.getAttribute('data-omniture-product-name') || '';
				tmpOm.debugTrace = s.apl(tmpOm.debugTrace, 'handleClickByOmniture', ' > ', 1);
				trackExit(exitHref, clickType, tmpOm);
			}
		}
		if (target != document.body) {
			target = target.parentNode;
		} else {
			bubbling = false;
		}
	}
	if (e.href) {
		window.setTimeout(
			function() {
				window.location.href(e.href);
			},
			350
		);
	}
}

/*
 * Plugin: getQueryParam 2.3
 */
s.getQueryParam=new Function("p","d","u",""
+"var s=this,v='',i,t;d=d?d:'';u=u?u:(s.pageURL?s.pageURL:s.wd.locati"
+"on);if(u=='f')u=s.gtfs().location;while(p){i=p.indexOf(',');i=i<0?p"
+".length:i;t=s.p_gpv(p.substring(0,i),u+'');if(t){t=t.indexOf('#')>-"
+"1?t.substring(0,t.indexOf('#')):t;}if(t)v+=v?d+t:t;p=p.substring(i="
+"=p.length?i:i+1)}return v");
s.p_gpv=new Function("k","u",""
+"var s=this,v='',i=u.indexOf('?'),q;if(k&&i>-1){q=u.substring(i+1);v"
+"=s.pt(q,'&','p_gvf',k)}return v");
s.p_gvf=new Function("t","k",""
+"if(t){var s=this,i=t.indexOf('='),p=i<0?t:t.substring(0,i),v=i<0?'T"
+"rue':t.substring(i+1);if(p.toLowerCase()==k.toLowerCase())return s."
+"epa(v)}return ''");

/*
* Plugin Utility: apl v1.1
*/
s.apl=new Function("L","v","d","u",""
+"var s=this,m=0;if(!L)L='';if(u){var i,n,a=s.split(L,d);for(i=0;i<a."
+"length;i++){n=a[i];m=m||(u==1?(n==v):(n.toLowerCase()==v.toLowerCas"
+"e()));}}if(!m)L=L?L+d+v:v;return L");

/*
 * Utility Function: split v1.5 - split a string (JS 1.0 compatible)
 */
s.split=new Function("l","d",""
+"var i,x=0,a=new Array;while(l){i=l.indexOf(d);i=i>-1?i:l.length;a[x"
+"++]=l.substring(0,i);l=l.substring(i+d.length);}return a");

/*
 * Utility Function: join
 */
s.join = new Function("v","p",""
+"var s = this;var f,b,d,w;if(p){f=p.front?p.front:'';b=p.back?p.back"
+":'';d=p.delim?p.delim:'';w=p.wrap?p.wrap:'';}var str='';for(var x=0"
+";x<v.length;x++){if(typeof(v[x])=='object' )str+=s.join( v[x],p);el"
+"se str+=w+v[x]+w;if(x<v.length-1)str+=d;}return f+str+b;");

/*
 * Plugin Utility: Replace v1.0
 */
s.repl=new Function("x","o","n",""
+"var i=x.indexOf(o),l=n.length;while(x&&i>=0){x=x.substring(0,i)+n+x."
+"substring(i+o.length);i=x.indexOf(o,i+l)}return x");

/*
 * Plugins: getCartOpen, resetGetCartOpen, getCheckout
 */
s.getCartOpen=new Function("c",""
+"var s=this,t=new Date,e=s.events?s.events:'',i=0;t.setTime(t.getTim"
+"e()+1800000);if(s.Util.cookieRead(c)||e.indexOf('scOpen')>-1){if(!s.Util.cookieWrite(c,1,t))"
+"{s.Util.cookieWrite(c,1,0)}}else{if(e.indexOf('scAdd')>-1){if(s.Util.cookieWrite(c,1,t)){i=1}"
+"else if(s.Util.cookieWrite(c,1,0)){i=1}}}if(i){e=e+',scOpen'}return e");
s.resetGetCartOpen=new Function("c",""
+"var s=this,t=new Date,e=s.events?s.events:'';t.setTime(t.getTime()+"
+"10000);if(e.indexOf('purchase')>-1){if(s.Util.cookieRead(c)||e.indexOf('scOpen'"
+")>-1){if(!s.Util.cookieWrite(c,'',t)){s.Util.cookieWrite(c,'',0);}}}return e");
s.getCheckout=new Function("c",""
+"var s=this,t=new Date,e=s.events?s.events:'';t.setTime(t.getTime()+"
+"1800000);if(e.indexOf('scCheckout')>-1){if(s.Util.cookieRead(c)){e=s.repl(s.rep"
+"l(e,'scCheckout',''),',,',',')}if(!s.Util.cookieWrite(c,1,t)){s.Util.cookieWrite(c,1,0)}}t.se"
+"tTime(t.getTime()+10000);if(s.Util.cookieRead(c)&&e.indexOf('purchase')>-1){if("
+"!s.Util.cookieWrite(c,'',t)){s.Util.cookieWrite(c,'',0);}}return e");

/*
 ============== DO NOT ALTER ANYTHING BELOW THIS LINE ! ===============

AppMeasurement for JavaScript version: 1.6.1
Copyright 1996-2016 Adobe, Inc. All Rights Reserved
More info available at http://www.adobe.com/marketing-cloud.html
*/
function AppMeasurement(){var a=this;a.version="1.6.1";var k=window;k.s_c_in||(k.s_c_il=[],k.s_c_in=0);a._il=k.s_c_il;a._in=k.s_c_in;a._il[a._in]=a;k.s_c_in++;a._c="s_c";var q=k.AppMeasurement.Cb;q||(q=null);var r=k,n,t;try{for(n=r.parent,t=r.location;n&&n.location&&t&&""+n.location!=""+t&&r.location&&""+n.location!=""+r.location&&n.location.host==t.host;)r=n,n=r.parent}catch(u){}a.sb=function(a){try{console.log(a)}catch(b){}};a.Da=function(a){return""+parseInt(a)==""+a};a.replace=function(a,b,d){return!a||
0>a.indexOf(b)?a:a.split(b).join(d)};a.escape=function(c){var b,d;if(!c)return c;c=encodeURIComponent(c);for(b=0;7>b;b++)d="+~!*()'".substring(b,b+1),0<=c.indexOf(d)&&(c=a.replace(c,d,"%"+d.charCodeAt(0).toString(16).toUpperCase()));return c};a.unescape=function(c){if(!c)return c;c=0<=c.indexOf("+")?a.replace(c,"+"," "):c;try{return decodeURIComponent(c)}catch(b){}return unescape(c)};a.kb=function(){var c=k.location.hostname,b=a.fpCookieDomainPeriods,d;b||(b=a.cookieDomainPeriods);if(c&&!a.cookieDomain&&
!/^[0-9.]+$/.test(c)&&(b=b?parseInt(b):2,b=2<b?b:2,d=c.lastIndexOf("."),0<=d)){for(;0<=d&&1<b;)d=c.lastIndexOf(".",d-1),b--;a.cookieDomain=0<d?c.substring(d):c}return a.cookieDomain};a.c_r=a.cookieRead=function(c){c=a.escape(c);var b=" "+a.d.cookie,d=b.indexOf(" "+c+"="),f=0>d?d:b.indexOf(";",d);c=0>d?"":a.unescape(b.substring(d+2+c.length,0>f?b.length:f));return"[[B]]"!=c?c:""};a.c_w=a.cookieWrite=function(c,b,d){var f=a.kb(),e=a.cookieLifetime,g;b=""+b;e=e?(""+e).toUpperCase():"";d&&"SESSION"!=
e&&"NONE"!=e&&((g=""!=b?parseInt(e?e:0):-60)?(d=new Date,d.setTime(d.getTime()+1E3*g)):1==d&&(d=new Date,g=d.getYear(),d.setYear(g+5+(1900>g?1900:0))));return c&&"NONE"!=e?(a.d.cookie=c+"="+a.escape(""!=b?b:"[[B]]")+"; path=/;"+(d&&"SESSION"!=e?" expires="+d.toGMTString()+";":"")+(f?" domain="+f+";":""),a.cookieRead(c)==b):0};a.H=[];a.ea=function(c,b,d){if(a.wa)return 0;a.maxDelay||(a.maxDelay=250);var f=0,e=(new Date).getTime()+a.maxDelay,g=a.d.visibilityState,m=["webkitvisibilitychange","visibilitychange"];
g||(g=a.d.webkitVisibilityState);if(g&&"prerender"==g){if(!a.fa)for(a.fa=1,d=0;d<m.length;d++)a.d.addEventListener(m[d],function(){var b=a.d.visibilityState;b||(b=a.d.webkitVisibilityState);"visible"==b&&(a.fa=0,a.delayReady())});f=1;e=0}else d||a.l("_d")&&(f=1);f&&(a.H.push({m:c,a:b,t:e}),a.fa||setTimeout(a.delayReady,a.maxDelay));return f};a.delayReady=function(){var c=(new Date).getTime(),b=0,d;for(a.l("_d")?b=1:a.qa();0<a.H.length;){d=a.H.shift();if(b&&!d.t&&d.t>c){a.H.unshift(d);setTimeout(a.delayReady,
parseInt(a.maxDelay/2));break}a.wa=1;a[d.m].apply(a,d.a);a.wa=0}};a.setAccount=a.sa=function(c){var b,d;if(!a.ea("setAccount",arguments))if(a.account=c,a.allAccounts)for(b=a.allAccounts.concat(c.split(",")),a.allAccounts=[],b.sort(),d=0;d<b.length;d++)0!=d&&b[d-1]==b[d]||a.allAccounts.push(b[d]);else a.allAccounts=c.split(",")};a.foreachVar=function(c,b){var d,f,e,g,m="";e=f="";if(a.lightProfileID)d=a.L,(m=a.lightTrackVars)&&(m=","+m+","+a.ja.join(",")+",");else{d=a.e;if(a.pe||a.linkType)m=a.linkTrackVars,
f=a.linkTrackEvents,a.pe&&(e=a.pe.substring(0,1).toUpperCase()+a.pe.substring(1),a[e]&&(m=a[e].Bb,f=a[e].Ab));m&&(m=","+m+","+a.C.join(",")+",");f&&m&&(m+=",events,")}b&&(b=","+b+",");for(f=0;f<d.length;f++)e=d[f],(g=a[e])&&(!m||0<=m.indexOf(","+e+","))&&(!b||0<=b.indexOf(","+e+","))&&c(e,g)};a.p=function(c,b,d,f,e){var g="",m,p,k,w,n=0;"contextData"==c&&(c="c");if(b){for(m in b)if(!(Object.prototype[m]||e&&m.substring(0,e.length)!=e)&&b[m]&&(!d||0<=d.indexOf(","+(f?f+".":"")+m+","))){k=!1;if(n)for(p=
0;p<n.length;p++)m.substring(0,n[p].length)==n[p]&&(k=!0);if(!k&&(""==g&&(g+="&"+c+"."),p=b[m],e&&(m=m.substring(e.length)),0<m.length))if(k=m.indexOf("."),0<k)p=m.substring(0,k),k=(e?e:"")+p+".",n||(n=[]),n.push(k),g+=a.p(p,b,d,f,k);else if("boolean"==typeof p&&(p=p?"true":"false"),p){if("retrieveLightData"==f&&0>e.indexOf(".contextData."))switch(k=m.substring(0,4),w=m.substring(4),m){case "transactionID":m="xact";break;case "channel":m="ch";break;case "campaign":m="v0";break;default:a.Da(w)&&("prop"==
k?m="c"+w:"eVar"==k?m="v"+w:"list"==k?m="l"+w:"hier"==k&&(m="h"+w,p=p.substring(0,255)))}g+="&"+a.escape(m)+"="+a.escape(p)}}""!=g&&(g+="&."+c)}return g};a.mb=function(){var c="",b,d,f,e,g,m,p,k,n="",r="",s=e="";if(a.lightProfileID)b=a.L,(n=a.lightTrackVars)&&(n=","+n+","+a.ja.join(",")+",");else{b=a.e;if(a.pe||a.linkType)n=a.linkTrackVars,r=a.linkTrackEvents,a.pe&&(e=a.pe.substring(0,1).toUpperCase()+a.pe.substring(1),a[e]&&(n=a[e].Bb,r=a[e].Ab));n&&(n=","+n+","+a.C.join(",")+",");r&&(r=","+r+",",
n&&(n+=",events,"));a.events2&&(s+=(""!=s?",":"")+a.events2)}if(a.visitor&&1.5<=parseFloat(a.visitor.version)&&a.visitor.getCustomerIDs){e=q;if(g=a.visitor.getCustomerIDs())for(d in g)Object.prototype[d]||(f=g[d],e||(e={}),f.id&&(e[d+".id"]=f.id),f.authState&&(e[d+".as"]=f.authState));e&&(c+=a.p("cid",e))}a.AudienceManagement&&a.AudienceManagement.isReady()&&(c+=a.p("d",a.AudienceManagement.getEventCallConfigParams()));for(d=0;d<b.length;d++){e=b[d];g=a[e];f=e.substring(0,4);m=e.substring(4);!g&&
"events"==e&&s&&(g=s,s="");if(g&&(!n||0<=n.indexOf(","+e+","))){switch(e){case "supplementalDataID":e="sdid";break;case "timestamp":e="ts";break;case "dynamicVariablePrefix":e="D";break;case "visitorID":e="vid";break;case "marketingCloudVisitorID":e="mid";break;case "analyticsVisitorID":e="aid";break;case "audienceManagerLocationHint":e="aamlh";break;case "audienceManagerBlob":e="aamb";break;case "authState":e="as";break;case "pageURL":e="g";255<g.length&&(a.pageURLRest=g.substring(255),g=g.substring(0,
255));break;case "pageURLRest":e="-g";break;case "referrer":e="r";break;case "vmk":case "visitorMigrationKey":e="vmt";break;case "visitorMigrationServer":e="vmf";a.ssl&&a.visitorMigrationServerSecure&&(g="");break;case "visitorMigrationServerSecure":e="vmf";!a.ssl&&a.visitorMigrationServer&&(g="");break;case "charSet":e="ce";break;case "visitorNamespace":e="ns";break;case "cookieDomainPeriods":e="cdp";break;case "cookieLifetime":e="cl";break;case "variableProvider":e="vvp";break;case "currencyCode":e=
"cc";break;case "channel":e="ch";break;case "transactionID":e="xact";break;case "campaign":e="v0";break;case "latitude":e="lat";break;case "longitude":e="lon";break;case "resolution":e="s";break;case "colorDepth":e="c";break;case "javascriptVersion":e="j";break;case "javaEnabled":e="v";break;case "cookiesEnabled":e="k";break;case "browserWidth":e="bw";break;case "browserHeight":e="bh";break;case "connectionType":e="ct";break;case "homepage":e="hp";break;case "events":s&&(g+=(""!=g?",":"")+s);if(r)for(m=
g.split(","),g="",f=0;f<m.length;f++)p=m[f],k=p.indexOf("="),0<=k&&(p=p.substring(0,k)),k=p.indexOf(":"),0<=k&&(p=p.substring(0,k)),0<=r.indexOf(","+p+",")&&(g+=(g?",":"")+m[f]);break;case "events2":g="";break;case "contextData":c+=a.p("c",a[e],n,e);g="";break;case "lightProfileID":e="mtp";break;case "lightStoreForSeconds":e="mtss";a.lightProfileID||(g="");break;case "lightIncrementBy":e="mti";a.lightProfileID||(g="");break;case "retrieveLightProfiles":e="mtsr";break;case "deleteLightProfiles":e=
"mtsd";break;case "retrieveLightData":a.retrieveLightProfiles&&(c+=a.p("mts",a[e],n,e));g="";break;default:a.Da(m)&&("prop"==f?e="c"+m:"eVar"==f?e="v"+m:"list"==f?e="l"+m:"hier"==f&&(e="h"+m,g=g.substring(0,255)))}g&&(c+="&"+e+"="+("pev"!=e.substring(0,3)?a.escape(g):g))}"pev3"==e&&a.c&&(c+=a.c)}return c};a.B=function(a){var b=a.tagName;if("undefined"!=""+a.Fb||"undefined"!=""+a.wb&&"HTML"!=(""+a.wb).toUpperCase())return"";b=b&&b.toUpperCase?b.toUpperCase():"";"SHAPE"==b&&(b="");b&&(("INPUT"==b||
"BUTTON"==b)&&a.type&&a.type.toUpperCase?b=a.type.toUpperCase():!b&&a.href&&(b="A"));return b};a.za=function(a){var b=a.href?a.href:"",d,f,e;d=b.indexOf(":");f=b.indexOf("?");e=b.indexOf("/");b&&(0>d||0<=f&&d>f||0<=e&&d>e)&&(f=a.protocol&&1<a.protocol.length?a.protocol:l.protocol?l.protocol:"",d=l.pathname.lastIndexOf("/"),b=(f?f+"//":"")+(a.host?a.host:l.host?l.host:"")+("/"!=h.substring(0,1)?l.pathname.substring(0,0>d?0:d)+"/":"")+b);return b};a.I=function(c){var b=a.B(c),d,f,e="",g=0;return b&&
(d=c.protocol,f=c.onclick,!c.href||"A"!=b&&"AREA"!=b||f&&d&&!(0>d.toLowerCase().indexOf("javascript"))?f?(e=a.replace(a.replace(a.replace(a.replace(""+f,"\r",""),"\n",""),"\t","")," ",""),g=2):"INPUT"==b||"SUBMIT"==b?(c.value?e=c.value:c.innerText?e=c.innerText:c.textContent&&(e=c.textContent),g=3):c.src&&"IMAGE"==b&&(e=c.src):e=a.za(c),e)?{id:e.substring(0,100),type:g}:0};a.Db=function(c){for(var b=a.B(c),d=a.I(c);c&&!d&&"BODY"!=b;)if(c=c.parentElement?c.parentElement:c.parentNode)b=a.B(c),d=a.I(c);
d&&"BODY"!=b||(c=0);c&&(b=c.onclick?""+c.onclick:"",0<=b.indexOf(".tl(")||0<=b.indexOf(".trackLink("))&&(c=0);return c};a.vb=function(){var c,b,d=a.linkObject,f=a.linkType,e=a.linkURL,g,m;a.ka=1;d||(a.ka=0,d=a.clickObject);if(d){c=a.B(d);for(b=a.I(d);d&&!b&&"BODY"!=c;)if(d=d.parentElement?d.parentElement:d.parentNode)c=a.B(d),b=a.I(d);b&&"BODY"!=c||(d=0);if(d&&!a.linkObject){var p=d.onclick?""+d.onclick:"";if(0<=p.indexOf(".tl(")||0<=p.indexOf(".trackLink("))d=0}}else a.ka=1;!e&&d&&(e=a.za(d));e&&
!a.linkLeaveQueryString&&(g=e.indexOf("?"),0<=g&&(e=e.substring(0,g)));if(!f&&e){var n=0,r=0,q;if(a.trackDownloadLinks&&a.linkDownloadFileTypes)for(p=e.toLowerCase(),g=p.indexOf("?"),m=p.indexOf("#"),0<=g?0<=m&&m<g&&(g=m):g=m,0<=g&&(p=p.substring(0,g)),g=a.linkDownloadFileTypes.toLowerCase().split(","),m=0;m<g.length;m++)(q=g[m])&&p.substring(p.length-(q.length+1))=="."+q&&(f="d");if(a.trackExternalLinks&&!f&&(p=e.toLowerCase(),a.Ca(p)&&(a.linkInternalFilters||(a.linkInternalFilters=k.location.hostname),
g=0,a.linkExternalFilters?(g=a.linkExternalFilters.toLowerCase().split(","),n=1):a.linkInternalFilters&&(g=a.linkInternalFilters.toLowerCase().split(",")),g))){for(m=0;m<g.length;m++)q=g[m],0<=p.indexOf(q)&&(r=1);r?n&&(f="e"):n||(f="e")}}a.linkObject=d;a.linkURL=e;a.linkType=f;if(a.trackClickMap||a.trackInlineStats)a.c="",d&&(f=a.pageName,e=1,d=d.sourceIndex,f||(f=a.pageURL,e=0),k.s_objectID&&(b.id=k.s_objectID,d=b.type=1),f&&b&&b.id&&c&&(a.c="&pid="+a.escape(f.substring(0,255))+(e?"&pidt="+e:"")+
"&oid="+a.escape(b.id.substring(0,100))+(b.type?"&oidt="+b.type:"")+"&ot="+c+(d?"&oi="+d:"")))};a.nb=function(){var c=a.ka,b=a.linkType,d=a.linkURL,f=a.linkName;b&&(d||f)&&(b=b.toLowerCase(),"d"!=b&&"e"!=b&&(b="o"),a.pe="lnk_"+b,a.pev1=d?a.escape(d):"",a.pev2=f?a.escape(f):"",c=1);a.abort&&(c=0);if(a.trackClickMap||a.trackInlineStats||a.ActivityMap){var b={},d=0,e=a.cookieRead("s_sq"),g=e?e.split("&"):0,m,p,k,e=0;if(g)for(m=0;m<g.length;m++)p=g[m].split("="),f=a.unescape(p[0]).split(","),p=a.unescape(p[1]),
b[p]=f;f=a.account.split(",");m={};for(k in a.contextData)k&&!Object.prototype[k]&&"a.activitymap."==k.substring(0,14)&&(m[k]=a.contextData[k],a.contextData[k]="");a.c=a.p("c",m)+(a.c?a.c:"");if(c||a.c){c&&!a.c&&(e=1);for(p in b)if(!Object.prototype[p])for(k=0;k<f.length;k++)for(e&&(g=b[p].join(","),g==a.account&&(a.c+=("&"!=p.charAt(0)?"&":"")+p,b[p]=[],d=1)),m=0;m<b[p].length;m++)g=b[p][m],g==f[k]&&(e&&(a.c+="&u="+a.escape(g)+("&"!=p.charAt(0)?"&":"")+p+"&u=0"),b[p].splice(m,1),d=1);c||(d=1);if(d){e=
"";m=2;!c&&a.c&&(e=a.escape(f.join(","))+"="+a.escape(a.c),m=1);for(p in b)!Object.prototype[p]&&0<m&&0<b[p].length&&(e+=(e?"&":"")+a.escape(b[p].join(","))+"="+a.escape(p),m--);a.cookieWrite("s_sq",e)}}}return c};a.ob=function(){if(!a.zb){var c=new Date,b=r.location,d,f,e=f=d="",g="",m="",k="1.2",n=a.cookieWrite("s_cc","true",0)?"Y":"N",q="",s="";if(c.setUTCDate&&(k="1.3",(0).toPrecision&&(k="1.5",c=[],c.forEach))){k="1.6";f=0;d={};try{f=new Iterator(d),f.next&&(k="1.7",c.reduce&&(k="1.8",k.trim&&
(k="1.8.1",Date.parse&&(k="1.8.2",Object.create&&(k="1.8.5")))))}catch(t){}}d=screen.width+"x"+screen.height;e=navigator.javaEnabled()?"Y":"N";f=screen.pixelDepth?screen.pixelDepth:screen.colorDepth;g=a.w.innerWidth?a.w.innerWidth:a.d.documentElement.offsetWidth;m=a.w.innerHeight?a.w.innerHeight:a.d.documentElement.offsetHeight;try{a.b.addBehavior("#default#homePage"),q=a.b.Eb(b)?"Y":"N"}catch(u){}try{a.b.addBehavior("#default#clientCaps"),s=a.b.connectionType}catch(x){}a.resolution=d;a.colorDepth=
f;a.javascriptVersion=k;a.javaEnabled=e;a.cookiesEnabled=n;a.browserWidth=g;a.browserHeight=m;a.connectionType=s;a.homepage=q;a.zb=1}};a.M={};a.loadModule=function(c,b){var d=a.M[c];if(!d){d=k["AppMeasurement_Module_"+c]?new k["AppMeasurement_Module_"+c](a):{};a.M[c]=a[c]=d;d.Sa=function(){return d.Wa};d.Xa=function(b){if(d.Wa=b)a[c+"_onLoad"]=b,a.ea(c+"_onLoad",[a,d],1)||b(a,d)};try{Object.defineProperty?Object.defineProperty(d,"onLoad",{get:d.Sa,set:d.Xa}):d._olc=1}catch(f){d._olc=1}}b&&(a[c+"_onLoad"]=
b,a.ea(c+"_onLoad",[a,d],1)||b(a,d))};a.l=function(c){var b,d;for(b in a.M)if(!Object.prototype[b]&&(d=a.M[b])&&(d._olc&&d.onLoad&&(d._olc=0,d.onLoad(a,d)),d[c]&&d[c]()))return 1;return 0};a.qb=function(){var c=Math.floor(1E13*Math.random()),b=a.visitorSampling,d=a.visitorSamplingGroup,d="s_vsn_"+(a.visitorNamespace?a.visitorNamespace:a.account)+(d?"_"+d:""),f=a.cookieRead(d);if(b){f&&(f=parseInt(f));if(!f){if(!a.cookieWrite(d,c))return 0;f=c}if(f%1E4>v)return 0}return 1};a.N=function(c,b){var d,
f,e,g,m,k;for(d=0;2>d;d++)for(f=0<d?a.ra:a.e,e=0;e<f.length;e++)if(g=f[e],(m=c[g])||c["!"+g]){if(!b&&("contextData"==g||"retrieveLightData"==g)&&a[g])for(k in a[g])m[k]||(m[k]=a[g][k]);a[g]=m}};a.La=function(c,b){var d,f,e,g;for(d=0;2>d;d++)for(f=0<d?a.ra:a.e,e=0;e<f.length;e++)g=f[e],c[g]=a[g],b||c[g]||(c["!"+g]=1)};a.ib=function(a){var b,d,f,e,g,k=0,p,n="",q="";if(a&&255<a.length&&(b=""+a,d=b.indexOf("?"),0<d&&(p=b.substring(d+1),b=b.substring(0,d),e=b.toLowerCase(),f=0,"http://"==e.substring(0,
7)?f+=7:"https://"==e.substring(0,8)&&(f+=8),d=e.indexOf("/",f),0<d&&(e=e.substring(f,d),g=b.substring(d),b=b.substring(0,d),0<=e.indexOf("google")?k=",q,ie,start,search_key,word,kw,cd,":0<=e.indexOf("yahoo.co")&&(k=",p,ei,"),k&&p)))){if((a=p.split("&"))&&1<a.length){for(f=0;f<a.length;f++)e=a[f],d=e.indexOf("="),0<d&&0<=k.indexOf(","+e.substring(0,d)+",")?n+=(n?"&":"")+e:q+=(q?"&":"")+e;n&&q?p=n+"&"+q:q=""}d=253-(p.length-q.length)-b.length;a=b+(0<d?g.substring(0,d):"")+"?"+p}return a};a.Ra=function(c){var b=
a.d.visibilityState,d=["webkitvisibilitychange","visibilitychange"];b||(b=a.d.webkitVisibilityState);if(b&&"prerender"==b){if(c)for(b=0;b<d.length;b++)a.d.addEventListener(d[b],function(){var b=a.d.visibilityState;b||(b=a.d.webkitVisibilityState);"visible"==b&&c()});return!1}return!0};a.aa=!1;a.F=!1;a.Za=function(){a.F=!0;a.i()};a.Y=!1;a.R=!1;a.Va=function(c){a.marketingCloudVisitorID=c;a.R=!0;a.i()};a.ba=!1;a.S=!1;a.$a=function(c){a.visitorOptedOut=c;a.S=!0;a.i()};a.V=!1;a.O=!1;a.Na=function(c){a.analyticsVisitorID=
c;a.O=!0;a.i()};a.X=!1;a.Q=!1;a.Pa=function(c){a.audienceManagerLocationHint=c;a.Q=!0;a.i()};a.W=!1;a.P=!1;a.Oa=function(c){a.audienceManagerBlob=c;a.P=!0;a.i()};a.Qa=function(c){a.maxDelay||(a.maxDelay=250);return a.l("_d")?(c&&setTimeout(function(){c()},a.maxDelay),!1):!0};a.Z=!1;a.D=!1;a.qa=function(){a.D=!0;a.i()};a.isReadyToTrack=function(){var c=!0,b=a.visitor;a.aa||a.F||(a.Ra(a.Za)?a.F=!0:a.aa=!0);if(a.aa&&!a.F)return!1;b&&b.isAllowed()&&(a.Y||a.marketingCloudVisitorID||!b.getMarketingCloudVisitorID||
(a.Y=!0,a.marketingCloudVisitorID=b.getMarketingCloudVisitorID([a,a.Va]),a.marketingCloudVisitorID&&(a.R=!0)),a.ba||a.visitorOptedOut||!b.isOptedOut||(a.ba=!0,a.visitorOptedOut=b.isOptedOut([a,a.$a]),a.visitorOptedOut!=q&&(a.S=!0)),a.V||a.analyticsVisitorID||!b.getAnalyticsVisitorID||(a.V=!0,a.analyticsVisitorID=b.getAnalyticsVisitorID([a,a.Na]),a.analyticsVisitorID&&(a.O=!0)),a.X||a.audienceManagerLocationHint||!b.getAudienceManagerLocationHint||(a.X=!0,a.audienceManagerLocationHint=b.getAudienceManagerLocationHint([a,
a.Pa]),a.audienceManagerLocationHint&&(a.Q=!0)),a.W||a.audienceManagerBlob||!b.getAudienceManagerBlob||(a.W=!0,a.audienceManagerBlob=b.getAudienceManagerBlob([a,a.Oa]),a.audienceManagerBlob&&(a.P=!0)),a.Y&&!a.R&&!a.marketingCloudVisitorID||a.V&&!a.O&&!a.analyticsVisitorID||a.X&&!a.Q&&!a.audienceManagerLocationHint||a.W&&!a.P&&!a.audienceManagerBlob||a.ba&&!a.S)&&(c=!1);a.Z||a.D||(a.Qa(a.qa)?a.D=!0:a.Z=!0);a.Z&&!a.D&&(c=!1);return c};a.k=q;a.q=0;a.callbackWhenReadyToTrack=function(c,b,d){var f;f={};
f.eb=c;f.cb=b;f.ab=d;a.k==q&&(a.k=[]);a.k.push(f);0==a.q&&(a.q=setInterval(a.i,100))};a.i=function(){var c;if(a.isReadyToTrack()&&(a.Ya(),a.k!=q))for(;0<a.k.length;)c=a.k.shift(),c.cb.apply(c.eb,c.ab)};a.Ya=function(){a.q&&(clearInterval(a.q),a.q=0)};a.Ta=function(c){var b,d,f=q,e=q;if(!a.isReadyToTrack()){b=[];if(c!=q)for(d in f={},c)f[d]=c[d];e={};a.La(e,!0);b.push(f);b.push(e);a.callbackWhenReadyToTrack(a,a.track,b);return!0}return!1};a.lb=function(){var c=a.cookieRead("s_fid"),b="",d="",f;f=8;
var e=4;if(!c||0>c.indexOf("-")){for(c=0;16>c;c++)f=Math.floor(Math.random()*f),b+="0123456789ABCDEF".substring(f,f+1),f=Math.floor(Math.random()*e),d+="0123456789ABCDEF".substring(f,f+1),f=e=16;c=b+"-"+d}a.cookieWrite("s_fid",c,1)||(c=0);return c};a.t=a.track=function(c,b){var d,f=new Date,e="s"+Math.floor(f.getTime()/108E5)%10+Math.floor(1E13*Math.random()),g=f.getYear(),g="t="+a.escape(f.getDate()+"/"+f.getMonth()+"/"+(1900>g?g+1900:g)+" "+f.getHours()+":"+f.getMinutes()+":"+f.getSeconds()+" "+
f.getDay()+" "+f.getTimezoneOffset());a.visitor&&(a.visitor.jb&&(a.authState=a.visitor.jb()),!a.supplementalDataID&&a.visitor.getSupplementalDataID&&(a.supplementalDataID=a.visitor.getSupplementalDataID("AppMeasurement:"+a._in,a.expectSupplementalData?!1:!0)));a.l("_s");a.Ta(c)||(b&&a.N(b),c&&(d={},a.La(d,0),a.N(c)),a.qb()&&!a.visitorOptedOut&&(a.analyticsVisitorID||a.marketingCloudVisitorID||(a.fid=a.lb()),a.vb(),a.usePlugins&&a.doPlugins&&a.doPlugins(a),a.account&&(a.abort||(a.trackOffline&&!a.timestamp&&
(a.timestamp=Math.floor(f.getTime()/1E3)),f=k.location,a.pageURL||(a.pageURL=f.href?f.href:f),a.referrer||a.Ma||(a.referrer=r.document.referrer),a.Ma=1,a.referrer=a.ib(a.referrer),a.l("_g")),a.nb()&&!a.abort&&(a.ob(),g+=a.mb(),a.ub(e,g),a.l("_t"),a.referrer=""))),c&&a.N(d,1));a.abort=a.supplementalDataID=a.timestamp=a.pageURLRest=a.linkObject=a.clickObject=a.linkURL=a.linkName=a.linkType=k.s_objectID=a.pe=a.pev1=a.pev2=a.pev3=a.c=a.lightProfileID=0};a.tl=a.trackLink=function(c,b,d,f,e){a.linkObject=
c;a.linkType=b;a.linkName=d;e&&(a.j=c,a.u=e);return a.track(f)};a.trackLight=function(c,b,d,f){a.lightProfileID=c;a.lightStoreForSeconds=b;a.lightIncrementBy=d;return a.track(f)};a.clearVars=function(){var c,b;for(c=0;c<a.e.length;c++)if(b=a.e[c],"prop"==b.substring(0,4)||"eVar"==b.substring(0,4)||"hier"==b.substring(0,4)||"list"==b.substring(0,4)||"channel"==b||"events"==b||"eventList"==b||"products"==b||"productList"==b||"purchaseID"==b||"transactionID"==b||"state"==b||"zip"==b||"campaign"==b)a[b]=
void 0};a.tagContainerMarker="";a.ub=function(c,b){var d,f=a.trackingServer;d="";var e=a.dc,g="sc.",k=a.visitorNamespace;f?a.trackingServerSecure&&a.ssl&&(f=a.trackingServerSecure):(k||(k=a.account,f=k.indexOf(","),0<=f&&(k=k.substring(0,f)),k=k.replace(/[^A-Za-z0-9]/g,"")),d||(d="2o7.net"),e=e?(""+e).toLowerCase():"d1","2o7.net"==d&&("d1"==e?e="112":"d2"==e&&(e="122"),g=""),f=k+"."+e+"."+g+d);d=a.ssl?"https://":"http://";e=a.AudienceManagement&&a.AudienceManagement.isReady();d+=f+"/b/ss/"+a.account+
"/"+(a.mobile?"5.":"")+(e?"10":"1")+"/JS-"+a.version+(a.yb?"T":"")+(a.tagContainerMarker?"-"+a.tagContainerMarker:"")+"/"+c+"?AQB=1&ndh=1&pf=1&"+(e?"callback=s_c_il["+a._in+"].AudienceManagement.passData&":"")+b+"&AQE=1";a.hb(d);a.ga()};a.hb=function(c){a.g||a.pb();a.g.push(c);a.ia=a.A();a.Ja()};a.pb=function(){a.g=a.rb();a.g||(a.g=[])};a.rb=function(){var c,b;if(a.na()){try{(b=k.localStorage.getItem(a.la()))&&(c=k.JSON.parse(b))}catch(d){}return c}};a.na=function(){var c=!0;a.trackOffline&&a.offlineFilename&&
k.localStorage&&k.JSON||(c=!1);return c};a.Aa=function(){var c=0;a.g&&(c=a.g.length);a.o&&c++;return c};a.ga=function(){if(a.o&&(a.v&&a.v.complete&&a.v.timeout&&a.v.pa(),a.o))return;a.Ba=q;if(a.ma)a.ia>a.K&&a.Ha(a.g),a.oa(500);else{var c=a.bb();if(0<c)a.oa(c);else if(c=a.xa())a.o=1,a.tb(c),a.xb(c)}};a.oa=function(c){a.Ba||(c||(c=0),a.Ba=setTimeout(a.ga,c))};a.bb=function(){var c;if(!a.trackOffline||0>=a.offlineThrottleDelay)return 0;c=a.A()-a.Ga;return a.offlineThrottleDelay<c?0:a.offlineThrottleDelay-
c};a.xa=function(){if(0<a.g.length)return a.g.shift()};a.tb=function(c){if(a.debugTracking){var b="AppMeasurement Debug: "+c;c=c.split("&");var d;for(d=0;d<c.length;d++)b+="\n\t"+a.unescape(c[d]);a.sb(b)}};a.Ua=function(){return a.marketingCloudVisitorID||a.analyticsVisitorID};a.U=!1;var s;try{s=JSON.parse('{"x":"y"}')}catch(x){s=null}s&&"y"==s.x?(a.U=!0,a.T=function(a){return JSON.parse(a)}):k.$&&k.$.parseJSON?(a.T=function(a){return k.$.parseJSON(a)},a.U=!0):a.T=function(){return null};a.xb=function(c){var b,
d,f;a.Ua()&&2047<c.length&&("undefined"!=typeof XMLHttpRequest&&(b=new XMLHttpRequest,"withCredentials"in b?d=1:b=0),b||"undefined"==typeof XDomainRequest||(b=new XDomainRequest,d=2),b&&a.AudienceManagement&&a.AudienceManagement.isReady()&&(a.U?b.ta=!0:b=0));!b&&a.Ka&&(c=c.substring(0,2047));!b&&a.d.createElement&&a.AudienceManagement&&a.AudienceManagement.isReady()&&(b=a.d.createElement("SCRIPT"))&&"async"in b&&((f=(f=a.d.getElementsByTagName("HEAD"))&&f[0]?f[0]:a.d.body)?(b.type="text/javascript",
b.setAttribute("async","async"),d=3):b=0);b||(b=new Image,b.alt="",b.abort||"undefined"===typeof k.InstallTrigger||(b.abort=function(){b.src=q}));b.va=function(){try{b.timeout&&(clearTimeout(b.timeout),b.timeout=0)}catch(a){}};b.onload=b.pa=function(){b.va();a.gb();a.ca();a.o=0;a.ga();if(b.ta){b.ta=!1;try{var c=a.T(b.responseText);a.AudienceManagement.passData(c)}catch(d){}}};b.onabort=b.onerror=b.ya=function(){b.va();(a.trackOffline||a.ma)&&a.o&&a.g.unshift(a.fb);a.o=0;a.ia>a.K&&a.Ha(a.g);a.ca();
a.oa(500)};b.onreadystatechange=function(){4==b.readyState&&(200==b.status?b.pa():b.ya())};a.Ga=a.A();if(1==d||2==d){var e=c.indexOf("?");f=c.substring(0,e);e=c.substring(e+1);e=e.replace(/&callback=[a-zA-Z0-9_.\[\]]+/,"");1==d?(b.open("POST",f,!0),b.send(e)):2==d&&(b.open("POST",f),b.send(e))}else if(b.src=c,3==d){if(a.Ea)try{f.removeChild(a.Ea)}catch(g){}f.firstChild?f.insertBefore(b,f.firstChild):f.appendChild(b);a.Ea=a.v}b.timeout=setTimeout(function(){b.timeout&&(b.complete?b.pa():(a.trackOffline&&
b.abort&&b.abort(),b.ya()))},5E3);a.fb=c;a.v=k["s_i_"+a.replace(a.account,",","_")]=b;if(a.useForcedLinkTracking&&a.G||a.u)a.forcedLinkTrackingTimeout||(a.forcedLinkTrackingTimeout=250),a.da=setTimeout(a.ca,a.forcedLinkTrackingTimeout)};a.gb=function(){if(a.na()&&!(a.Fa>a.K))try{k.localStorage.removeItem(a.la()),a.Fa=a.A()}catch(c){}};a.Ha=function(c){if(a.na()){a.Ja();try{k.localStorage.setItem(a.la(),k.JSON.stringify(c)),a.K=a.A()}catch(b){}}};a.Ja=function(){if(a.trackOffline){if(!a.offlineLimit||
0>=a.offlineLimit)a.offlineLimit=10;for(;a.g.length>a.offlineLimit;)a.xa()}};a.forceOffline=function(){a.ma=!0};a.forceOnline=function(){a.ma=!1};a.la=function(){return a.offlineFilename+"-"+a.visitorNamespace+a.account};a.A=function(){return(new Date).getTime()};a.Ca=function(a){a=a.toLowerCase();return 0!=a.indexOf("#")&&0!=a.indexOf("about:")&&0!=a.indexOf("opera:")&&0!=a.indexOf("javascript:")?!0:!1};a.setTagContainer=function(c){var b,d,f;a.yb=c;for(b=0;b<a._il.length;b++)if((d=a._il[b])&&"s_l"==
d._c&&d.tagContainerName==c){a.N(d);if(d.lmq)for(b=0;b<d.lmq.length;b++)f=d.lmq[b],a.loadModule(f.n);if(d.ml)for(f in d.ml)if(a[f])for(b in c=a[f],f=d.ml[f],f)!Object.prototype[b]&&("function"!=typeof f[b]||0>(""+f[b]).indexOf("s_c_il"))&&(c[b]=f[b]);if(d.mmq)for(b=0;b<d.mmq.length;b++)f=d.mmq[b],a[f.m]&&(c=a[f.m],c[f.f]&&"function"==typeof c[f.f]&&(f.a?c[f.f].apply(c,f.a):c[f.f].apply(c)));if(d.tq)for(b=0;b<d.tq.length;b++)a.track(d.tq[b]);d.s=a;break}};a.Util={urlEncode:a.escape,urlDecode:a.unescape,
cookieRead:a.cookieRead,cookieWrite:a.cookieWrite,getQueryParam:function(c,b,d){var f;b||(b=a.pageURL?a.pageURL:k.location);d||(d="&");return c&&b&&(b=""+b,f=b.indexOf("?"),0<=f&&(b=d+b.substring(f+1)+d,f=b.indexOf(d+c+"="),0<=f&&(b=b.substring(f+d.length+c.length+1),f=b.indexOf(d),0<=f&&(b=b.substring(0,f)),0<b.length)))?a.unescape(b):""}};a.C="supplementalDataID timestamp dynamicVariablePrefix visitorID marketingCloudVisitorID analyticsVisitorID audienceManagerLocationHint authState fid vmk visitorMigrationKey visitorMigrationServer visitorMigrationServerSecure charSet visitorNamespace cookieDomainPeriods fpCookieDomainPeriods cookieLifetime pageName pageURL referrer contextData currencyCode lightProfileID lightStoreForSeconds lightIncrementBy retrieveLightProfiles deleteLightProfiles retrieveLightData".split(" ");
a.e=a.C.concat("purchaseID variableProvider channel server pageType transactionID campaign state zip events events2 products audienceManagerBlob tnt".split(" "));a.ja="timestamp charSet visitorNamespace cookieDomainPeriods cookieLifetime contextData lightProfileID lightStoreForSeconds lightIncrementBy".split(" ");a.L=a.ja.slice(0);a.ra="account allAccounts debugTracking visitor trackOffline offlineLimit offlineThrottleDelay offlineFilename usePlugins doPlugins configURL visitorSampling visitorSamplingGroup linkObject clickObject linkURL linkName linkType trackDownloadLinks trackExternalLinks trackClickMap trackInlineStats linkLeaveQueryString linkTrackVars linkTrackEvents linkDownloadFileTypes linkExternalFilters linkInternalFilters useForcedLinkTracking forcedLinkTrackingTimeout trackingServer trackingServerSecure ssl abort mobile dc lightTrackVars maxDelay expectSupplementalData AudienceManagement".split(" ");
for(n=0;250>=n;n++)76>n&&(a.e.push("prop"+n),a.L.push("prop"+n)),a.e.push("eVar"+n),a.L.push("eVar"+n),6>n&&a.e.push("hier"+n),4>n&&a.e.push("list"+n);n="pe pev1 pev2 pev3 latitude longitude resolution colorDepth javascriptVersion javaEnabled cookiesEnabled browserWidth browserHeight connectionType homepage pageURLRest".split(" ");a.e=a.e.concat(n);a.C=a.C.concat(n);a.ssl=0<=k.location.protocol.toLowerCase().indexOf("https");a.charSet="UTF-8";a.contextData={};a.offlineThrottleDelay=0;a.offlineFilename=
"AppMeasurement.offline";a.Ga=0;a.ia=0;a.K=0;a.Fa=0;a.linkDownloadFileTypes="exe,zip,wav,mp3,mov,mpg,avi,wmv,pdf,doc,docx,xls,xlsx,ppt,pptx";a.w=k;a.d=k.document;try{if(a.Ka=!1,navigator){var y=navigator.userAgent;if("Microsoft Internet Explorer"==navigator.appName||0<=y.indexOf("MSIE ")||0<=y.indexOf("Trident/")&&0<=y.indexOf("Windows NT 6"))a.Ka=!0}}catch(z){}a.ca=function(){a.da&&(k.clearTimeout(a.da),a.da=q);a.j&&a.G&&a.j.dispatchEvent(a.G);a.u&&("function"==typeof a.u?a.u():a.j&&a.j.href&&(a.d.location=
a.j.href));a.j=a.G=a.u=0};a.Ia=function(){a.b=a.d.body;a.b?(a.r=function(c){var b,d,f,e,g;if(!(a.d&&a.d.getElementById("cppXYctnr")||c&&c["s_fe_"+a._in])){if(a.ua)if(a.useForcedLinkTracking)a.b.removeEventListener("click",a.r,!1);else{a.b.removeEventListener("click",a.r,!0);a.ua=a.useForcedLinkTracking=0;return}else a.useForcedLinkTracking=0;a.clickObject=c.srcElement?c.srcElement:c.target;try{if(!a.clickObject||a.J&&a.J==a.clickObject||!(a.clickObject.tagName||a.clickObject.parentElement||a.clickObject.parentNode))a.clickObject=
0;else{var m=a.J=a.clickObject;a.ha&&(clearTimeout(a.ha),a.ha=0);a.ha=setTimeout(function(){a.J==m&&(a.J=0)},1E4);f=a.Aa();a.track();if(f<a.Aa()&&a.useForcedLinkTracking&&c.target){for(e=c.target;e&&e!=a.b&&"A"!=e.tagName.toUpperCase()&&"AREA"!=e.tagName.toUpperCase();)e=e.parentNode;if(e&&(g=e.href,a.Ca(g)||(g=0),d=e.target,c.target.dispatchEvent&&g&&(!d||"_self"==d||"_top"==d||"_parent"==d||k.name&&d==k.name))){try{b=a.d.createEvent("MouseEvents")}catch(n){b=new k.MouseEvent}if(b){try{b.initMouseEvent("click",
c.bubbles,c.cancelable,c.view,c.detail,c.screenX,c.screenY,c.clientX,c.clientY,c.ctrlKey,c.altKey,c.shiftKey,c.metaKey,c.button,c.relatedTarget)}catch(q){b=0}b&&(b["s_fe_"+a._in]=b.s_fe=1,c.stopPropagation(),c.stopImmediatePropagation&&c.stopImmediatePropagation(),c.preventDefault(),a.j=c.target,a.G=b)}}}}}catch(r){a.clickObject=0}}},a.b&&a.b.attachEvent?a.b.attachEvent("onclick",a.r):a.b&&a.b.addEventListener&&(navigator&&(0<=navigator.userAgent.indexOf("WebKit")&&a.d.createEvent||0<=navigator.userAgent.indexOf("Firefox/2")&&
k.MouseEvent)&&(a.ua=1,a.useForcedLinkTracking=1,a.b.addEventListener("click",a.r,!0)),a.b.addEventListener("click",a.r,!1))):setTimeout(a.Ia,30)};a.Ia();a.loadModule("ActivityMap")}
function s_gi(a){var k,q=window.s_c_il,r,n,t=a.split(","),u,s,x=0;if(q)for(r=0;!x&&r<q.length;){k=q[r];if("s_c"==k._c&&(k.account||k.oun))if(k.account&&k.account==a)x=1;else for(n=k.account?k.account:k.oun,n=k.allAccounts?k.allAccounts:n.split(","),u=0;u<t.length;u++)for(s=0;s<n.length;s++)t[u]==n[s]&&(x=1);r++}x||(k=new AppMeasurement);k.setAccount?k.setAccount(a):k.sa&&k.sa(a);return k}AppMeasurement.getInstance=s_gi;window.s_objectID||(window.s_objectID=0);
function s_pgicq(){var a=window,k=a.s_giq,q,r,n;if(k)for(q=0;q<k.length;q++)r=k[q],n=s_gi(r.oun),n.setAccount(r.un),n.setTagContainer(r.tagContainerName);a.s_giq=0}s_pgicq();

prmOm.jsInitEndTime = new Date().getTime();
console.log('OMNITURE: jsInit = ' + (prmOm.jsInitEndTime - prmOm.jsInitStartTime) + ' ms');
omRemoveCookie('omJsInitStartTime');

// Auto Tracking Page View On Load

if (kaspersky.trackPageViewOnLoad !== 0) {
	trackPageView(kaspersky.pageName || kaspersky.pagename);
}