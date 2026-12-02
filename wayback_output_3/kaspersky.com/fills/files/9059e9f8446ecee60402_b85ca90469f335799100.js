/*
 ============== DO NOT ALTER ANYTHING BELOW THIS LINE ! ============

 Adobe Visitor API for JavaScript version: 1.4
 Copyright 1996-2013 Adobe, Inc. All Rights Reserved
 More info available at http://www.omniture.com
*/
function Visitor(m,w){if(!m)throw"Visitor requires Adobe Marketing Cloud Org ID";var a=this;a.version="1.4";var k=window,p=k.Visitor;k.s_c_in||(k.s_c_il=[],k.s_c_in=0);a._c="Visitor";a._il=k.s_c_il;a._in=k.s_c_in;a._il[a._in]=a;k.s_c_in++;var n=k.document,h=k.Ha;h||(h=null);var i=k.Ia;i||(i=!0);var j=k.Ga;j||(j=!1);a.Q=function(a){var b=0,c,e;if(a)for(c=0;c<a.length;c++)e=a.charCodeAt(c),b=(b<<5)-b+e,b&=b;return b};a.p=function(a){var b="0123456789",c="",e="",f,g=8,i=10,h=10;if(1==a){b+="ABCDEF";
for(a=0;16>a;a++)f=Math.floor(Math.random()*g),c+=b.substring(f,f+1),f=Math.floor(Math.random()*g),e+=b.substring(f,f+1),g=16;return c+"-"+e}for(a=0;19>a;a++)f=Math.floor(Math.random()*i),c+=b.substring(f,f+1),0==a&&9==f?i=3:(1==a||2==a)&&10!=i&&2>f?i=10:2<a&&(i=10),f=Math.floor(Math.random()*h),e+=b.substring(f,f+1),0==a&&9==f?h=3:(1==a||2==a)&&10!=h&&2>f?h=10:2<a&&(h=10);return c+e};a.ka=function(){var a;!a&&k.location&&(a=k.location.hostname);if(a)if(/^[0-9.]+$/.test(a))a="";else{var b=a.split("."),
c=b.length-1,e=c-1;1<c&&2>=b[c].length&&(2==b[c-1].length||0>",ac,ad,ae,af,ag,ai,al,am,an,ao,aq,ar,as,at,au,aw,ax,az,ba,bb,be,bf,bg,bh,bi,bj,bm,bo,br,bs,bt,bv,bw,by,bz,ca,cc,cd,cf,cg,ch,ci,cl,cm,cn,co,cr,cu,cv,cw,cx,cz,de,dj,dk,dm,do,dz,ec,ee,eg,es,et,eu,fi,fm,fo,fr,ga,gb,gd,ge,gf,gg,gh,gi,gl,gm,gn,gp,gq,gr,gs,gt,gw,gy,hk,hm,hn,hr,ht,hu,id,ie,im,in,io,iq,ir,is,it,je,jo,jp,kg,ki,km,kn,kp,kr,ky,kz,la,lb,lc,li,lk,lr,ls,lt,lu,lv,ly,ma,mc,md,me,mg,mh,mk,ml,mn,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,na,nc,ne,nf,ng,nl,no,nr,nu,nz,om,pa,pe,pf,ph,pk,pl,pm,pn,pr,ps,pt,pw,py,qa,re,ro,rs,ru,rw,sa,sb,sc,sd,se,sg,sh,si,sj,sk,sl,sm,sn,so,sr,st,su,sv,sx,sy,sz,tc,td,tf,tg,th,tj,tk,tl,tm,tn,to,tp,tr,tt,tv,tw,tz,ua,ug,uk,us,uy,uz,va,vc,ve,vg,vi,vn,vu,wf,ws,yt,".indexOf(","+
b[c]+","))&&e--;if(0<e)for(a="";c>=e;)a=b[c]+(a?".":"")+a,c--}return a};a.cookieRead=function(a){var a=encodeURIComponent(a),b=(";"+n.cookie).split(" ").join(";"),c=b.indexOf(";"+a+"="),e=0>c?c:b.indexOf(";",c+1);return 0>c?"":decodeURIComponent(b.substring(c+2+a.length,0>e?b.length:e))};a.cookieWrite=function(d,b,c){var e=a.cookieLifetime,f,b=""+b,e=e?(""+e).toUpperCase():"";c&&"SESSION"!=e&&"NONE"!=e?(f=""!=b?parseInt(e?e:0):-60)?(c=new Date,c.setTime(c.getTime()+1E3*f)):1==c&&(c=new Date,f=c.getYear(),
c.setYear(f+2+(1900>f?1900:0))):c=0;return d&&"NONE"!=e?(n.cookie=encodeURIComponent(d)+"="+encodeURIComponent(b)+"; path=/;"+(c?" expires="+c.toGMTString()+";":"")+(a.cookieDomain?" domain="+a.cookieDomain+";":""),a.cookieRead(d)==b):0};a.g=h;a.M=function(a,b){try{"function"==typeof a?a.apply(k,b):a[1].apply(a[0],b)}catch(c){}};a.na=function(d,b){b&&(a.g==h&&(a.g={}),void 0==a.g[d]&&(a.g[d]=[]),a.g[d].push(b))};a.o=function(d,b){if(a.g!=h){var c=a.g[d];if(c)for(;0<c.length;)a.M(c.shift(),b)}};a.k=
h;a.la=function(d,b,c){var e=0,f=0,g;if(b&&n){for(g=0;!e&&2>g;){try{e=(e=n.getElementsByTagName(0<g?"HEAD":"head"))&&0<e.length?e[0]:0}catch(i){e=0}g++}if(!e)try{n.body&&(e=n.body)}catch(j){e=0}if(e)for(g=0;!f&&2>g;){try{f=n.createElement(0<g?"SCRIPT":"script")}catch(k){f=0}g++}}!b||!e||!f?c&&c():(f.type="text/javascript",f.setAttribute("async","async"),f.src=b,e.firstChild?e.insertBefore(f,e.firstChild):e.appendChild(f),c&&(a.k==h&&(a.k={}),a.k[d]=setTimeout(c,a.loadTimeout)))};a.ja=function(d){a.k!=
h&&a.k[d]&&(clearTimeout(a.k[d]),a.k[d]=0)};a.R=j;a.S=j;a.isAllowed=function(){if(!a.R&&(a.R=i,a.cookieRead(a.cookieName)||a.cookieWrite(a.cookieName,"T",1)))a.S=i;return a.S};a.a=h;a.e=h;var z=a.Ta;z||(z="MC");var q=a.Ya;q||(q="MCMID");var A=a.Va;A||(A="MCCIDH");var C=a.Ua;C||(C="MCAS");var B=a.Xa;B||(B="MCSYNCS");var D=a.Wa;D||(D="MCIDTS");var x=a.Ra;x||(x="A");var l=a.Oa;l||(l="MCAID");var v=a.Sa;v||(v="AAM");var u=a.Qa;u||(u="MCAAMLH");var o=a.Pa;o||(o="MCAAMB");var r=a.Za;r||(r="NONE");a.A=0;
a.P=function(){if(!a.A){var d=a.version;a.audienceManagerServer&&(d+="|"+a.audienceManagerServer);a.audienceManagerServerSecure&&(d+="|"+a.audienceManagerServerSecure);if(a.audienceManagerCustomerIDDPIDs)for(var b in a.audienceManagerCustomerIDDPIDs)!Object.prototype[b]&&a.audienceManagerCustomerIDDPIDs[b]&&(d+=b+"="+a.audienceManagerCustomerIDDPIDs[b]);a.A=a.Q(d)}return a.A};a.T=j;a.f=function(){if(!a.T){a.T=i;var d=a.P(),b=j,c=a.cookieRead(a.cookieName),e,f,g,F=new Date;a.a==h&&(a.a={});if(c&&"T"!=
c){c=c.split("|");c[0].match(/^[\-0-9]+$/)&&(parseInt(c[0])!=d&&(b=i),c.shift());1==c.length%2&&c.pop();for(d=0;d<c.length;d+=2)e=c[d].split("-"),f=e[0],g=c[d+1],e=1<e.length?parseInt(e[1]):0,b&&(f==A&&(g=""),0<e&&(e=F.getTime()/1E3-60)),f&&g&&(a.c(f,g,1),0<e&&(a.a["expire"+f]=e,F.getTime()>=1E3*e&&(a.e||(a.e={}),a.e[f]=i)))}if(!a.b(l)&&(c=a.cookieRead("s_vi")))c=c.split("|"),1<c.length&&0<=c[0].indexOf("v1")&&(g=c[1],d=g.indexOf("["),0<=d&&(g=g.substring(0,d)),g&&g.match(/^[0-9a-fA-F\-]+$/)&&a.c(l,
g))}};a.oa=function(){var d=a.P(),b,c;for(b in a.a)!Object.prototype[b]&&a.a[b]&&"expire"!=b.substring(0,6)&&(c=a.a[b],d+=(d?"|":"")+b+(a.a["expire"+b]?"-"+a.a["expire"+b]:"")+"|"+c);a.cookieWrite(a.cookieName,d,1)};a.b=function(d,b){return a.a!=h&&(b||!a.e||!a.e[d])?a.a[d]:h};a.c=function(d,b,c){a.a==h&&(a.a={});a.a[d]=b;c||a.oa()};a.m=function(d,b){var c=new Date;c.setTime(c.getTime()+1E3*b);a.a==h&&(a.a={});a.a["expire"+d]=Math.floor(c.getTime()/1E3);0>b?(a.e||(a.e={}),a.e[d]=i):a.e&&(a.e[d]=j)};
a.O=function(a){if(a&&("object"==typeof a&&(a=a.d_mid?a.d_mid:a.visitorID?a.visitorID:a.id?a.id:a.uuid?a.uuid:""+a),a&&(a=a.toUpperCase(),"NOTARGET"==a&&(a=r)),!a||a!=r&&!a.match(/^[0-9a-fA-F\-]+$/)))a="";return a};a.j=function(d,b){a.ja(d);a.i!=h&&(a.i[d]=j);if(d==z){var c=a.b(q);if(!c){c="object"==typeof b&&b.mid?b.mid:a.O(b);if(!c){if(a.t){a.getAnalyticsVisitorID(h,j,i);return}c=a.p()}a.c(q,c)}if(!c||c==r)c="";"object"==typeof b&&((b.d_region||b.dcs_region||b.d_blob||b.blob)&&a.j(v,b),a.t&&b.mid&&
a.j(x,{id:b.id}));a.o(q,[c])}if(d==v&&"object"==typeof b){c=604800;void 0!=b.id_sync_ttl&&b.id_sync_ttl&&(c=parseInt(b.id_sync_ttl));var e=a.b(u);e||((e=b.d_region)||(e=b.dcs_region),e&&(a.m(u,c),a.c(u,e)));e||(e="");a.o(u,[e]);e=a.b(o);if(b.d_blob||b.blob)(e=b.d_blob)||(e=b.blob),a.m(o,c),a.c(o,e);e||(e="");a.o(o,[e]);!b.error_msg&&a.r&&a.c(A,a.r);a.idSyncDisableSyncs?s.$=i:(s.$=j,s.Ea({xa:b.ibs,d:b.subdomain}))}if(d==x){c=a.b(l);c||((c=a.O(b))?a.m(o,-1):c=r,a.c(l,c));if(!c||c==r)c="";a.o(l,[c])}};
a.i=h;a.q=function(d,b,c,e){var f="",g;if(a.isAllowed()&&(a.f(),f=a.b(d),!f&&(d==q?g=z:d==u||d==o?g=v:d==l&&(g=x),g))){if(b&&(a.i==h||!a.i[g]))a.i==h&&(a.i={}),a.i[g]=i,a.la(g,b,function(){if(!a.b(d)){var b="";d==q?b=a.p():g==v&&(b={error_msg:"timeout"});a.j(g,b)}});a.na(d,c);b||a.j(g,{id:r});return""}if((d==q||d==l)&&f==r)f="",e=i;c&&e&&a.M(c,[f]);return f};a._setMarketingCloudFields=function(d){a.f();a.j(z,d)};a.setMarketingCloudVisitorID=function(d){a._setMarketingCloudFields(d)};a.t=j;a.getMarketingCloudVisitorID=
function(d,b){return a.isAllowed()?(a.marketingCloudServer&&0>a.marketingCloudServer.indexOf(".demdex.net")&&(a.t=i),a.q(q,a.z("_setMarketingCloudFields"),d,b)):""};a.ma=function(){a.getAudienceManagerBlob()};a.h={};a.N=j;a.r="";a.setCustomerIDs=function(d){a.h=d;if(a.isAllowed()){a.f();var d=a.b(A),b="",c,e;d||(d=0);for(c in a.h)e=a.h[c],!Object.prototype[c]&&e&&(b+=(b?"|":"")+c+"|"+e);a.r=a.Q(b);a.r!=d&&(a.N=i,a.ma())}};a.getCustomerIDs=function(){return a.h};a._setAnalyticsFields=function(d){a.f();
a.j(x,d)};a.setAnalyticsVisitorID=function(d){a._setAnalyticsFields(d)};a.getAnalyticsVisitorID=function(d,b,c){if(a.isAllowed()){var e="";c||(e=a.getMarketingCloudVisitorID(function(){a.getAnalyticsVisitorID(d,i)}));if(e||c){var f=c?a.marketingCloudServer:a.trackingServer,g="";a.loadSSL&&(c?a.marketingCloudServerSecure&&(f=a.marketingCloudServerSecure):a.trackingServerSecure&&(f=a.trackingServerSecure));f&&(g="http"+(a.loadSSL?"s":"")+"://"+f+"/id?callback=s_c_il%5B"+a._in+"%5D._set"+(c?"MarketingCloud":
"Analytics")+"Fields&mcorgid="+encodeURIComponent(a.marketingCloudOrgID)+(e?"&mid="+e:""));return a.q(c?q:l,g,d,b)}}return""};a._setAudienceManagerFields=function(d){a.f();a.j(v,d)};a.z=function(d){var b=a.audienceManagerServer,c="",e=a.b(q),f=a.b(o,i),g=a.b(l),g=g&&g!=r?"&d_cid_ic=AVID%01"+encodeURIComponent(g):"",h="",j,k;a.loadSSL&&a.audienceManagerServerSecure&&(b=a.audienceManagerServerSecure);if(b){if(a.h)for(j in a.h)if(!Object.prototype[j]&&(c=a.h[j]))g+="&d_cid_ic="+encodeURIComponent(j)+
"%01"+encodeURIComponent(c),a.audienceManagerCustomerIDDPIDs&&(k=a.audienceManagerCustomerIDDPIDs[j])&&(h+="&d_cid="+k+"%01"+encodeURIComponent(c));d||(d="_setAudienceManagerFields");c="http"+(a.loadSSL?"s":"")+"://"+b+"/id?d_rtbd=json&d_ver=2"+(!e&&a.t?"&d_verify=1":"")+"&d_orgid="+encodeURIComponent(a.marketingCloudOrgID)+"&d_nsid="+(a.idSyncContainerID||0)+(e?"&d_mid="+e:"")+(f?"&d_blob="+encodeURIComponent(f):"")+g+h+"&d_cb=s_c_il%5B"+a._in+"%5D."+d}return c};a.getAudienceManagerLocationHint=
function(d,b){if(a.isAllowed()&&a.getMarketingCloudVisitorID(function(){a.getAudienceManagerLocationHint(d,i)})){var c=a.b(l);c||(c=a.getAnalyticsVisitorID(function(){a.getAudienceManagerLocationHint(d,i)}));if(c)return a.q(u,a.z(),d,b)}return""};a.getAudienceManagerBlob=function(d,b){if(a.isAllowed()&&a.getMarketingCloudVisitorID(function(){a.getAudienceManagerBlob(d,i)})){var c=a.b(l);c||(c=a.getAnalyticsVisitorID(function(){a.getAudienceManagerBlob(d,i)}));if(c)return c=a.z(),a.N&&a.m(o,-1),a.q(o,
c,d,b)}return""};p.AUTH_STATE_UNAUTHENTICATED=0;p.AUTH_STATE_AUTHENTICATED=1;p.AUTH_STATE_ASSUMED_AUTHENTICATED=2;p.AUTH_STATE_LOGGEDOUT=3;a.setAuthState=function(d){a.isAllowed()&&(a.f(),a.c(C,d))};a.getAuthState=function(){return a.isAllowed()?(a.f(),a.b(C)):0};a.n="";a.s={};a.B="";a.C={};a.getSupplementalDataID=function(d,b){!a.n&&!b&&(a.n=a.p(1));var c=a.n;a.B&&!a.C[d]?(c=a.B,a.C[d]=i):c&&(a.s[d]&&(a.B=a.n,a.C=a.s,a.n=c=!b?a.p(1):"",a.s={}),c&&(a.s[d]=i));return c};var t={l:!!k.postMessage,ha:1,
L:864E5};a.Ja=t;a.V={postMessage:function(a,b,c){var e=1;b&&(t.l?c.postMessage(a,b.replace(/([^:]+:\/\/[^\/]+).*/,"$1")):b&&(c.location=b.replace(/#.*$/,"")+"#"+ +new Date+e++ +"&"+a))},H:function(a,b){var c;try{if(t.l)if(a&&(c=function(c){if("string"===typeof b&&c.origin!==b||"[object Function]"===Object.prototype.toString.call(b)&&!1===b(c.origin))return!1;a(c)}),window.addEventListener)window[a?"addEventListener":"removeEventListener"]("message",c,!1);else window[a?"attachEvent":"detachEvent"]("onmessage",
c)}catch(e){}}};var E={W:function(){if(n.addEventListener)return function(a,b,c){a.addEventListener(b,function(a){"function"===typeof c&&c(a)},j)};if(n.attachEvent)return function(a,b,c){a.attachEvent("on"+b,function(a){"function"===typeof c&&c(a)})}}(),map:function(a,b){if(Array.prototype.map)return a.map(b);if(void 0===a||a===h)throw new TypeError;var c=Object(a),e=c.length>>>0;if("function"!==typeof b)throw new TypeError;for(var f=Array(e),g=0;g<e;g++)g in c&&(f[g]=b.call(b,c[g],g,c));return f},
ua:function(a,b){return this.map(a,function(a){return encodeURIComponent(a)}).join(b)}};a.Na=E;var s={ia:3E4,K:649,ga:j,ea:j,id:h,F:h,Z:function(a){if("string"===typeof a)return a=a.split("/"),a[0]+"//"+a[2]},d:h,url:h,wa:function(){var d="http://fast.",b="?d_nsid="+a.idSyncContainerID+"#"+encodeURIComponent(n.location.href);this.d||(this.d="nosubdomainreturned");a.loadSSL&&(d=a.idSyncSSLUseAkamai?"https://fast.":"https://");d=d+this.d+".demdex.net/dest5.html"+b;this.F=this.Z(d);this.id="destination_publishing_iframe_"+
this.d+"_"+a.idSyncContainerID;return d},qa:function(){var d="?d_nsid="+a.idSyncContainerID+"#"+encodeURIComponent(n.location.href);"string"===typeof a.w&&a.w.length&&(this.id="destination_publishing_iframe_"+(new Date).getTime()+"_"+a.idSyncContainerID,this.F=this.Z(a.w),this.url=a.w+d)},$:h,J:j,aa:j,I:j,u:[],Ba:[],Ca:[],ba:t.l?15:100,G:[],za:[],Y:i,ca:j,X:function(){this.J=i;var a=this,b=document.createElement("iframe");b.id=this.id;b.style.cssText="display: none; width: 0; height: 0;";b.src=this.url;
E.W(b,"load",function(){b.className="loaded";a.aa=i;a.v()});n.body.appendChild(b);this.ya=b},v:function(d){var b=this;d===Object(d)&&this.G.push(d);if((this.ca||!t.l)&&this.G.length)this.Da(this.G.shift()),this.v();!a.idSyncDisableSyncs&&this.aa&&this.u.length&&!this.I&&(this.ea||(this.ea=i,setTimeout(function(){b.ba=t.l?15:150},this.ia)),this.I=i,this.da())},Da:function(a){var b=encodeURIComponent,c,e,f,g,i;if((c=a.xa)&&c instanceof Array&&(e=c.length))for(f=0;f<e;f++)g=c[f],i=[b("ibs"),b(g.id||
""),b(g.tag||""),E.ua(g.url||[],","),b(g.fa||""),"","",g.va?"true":"false"],this.Y?this.D(i.join("|")):g.va&&this.ra(g,i.join("|"));this.za.push(a)},ra:function(d,b){a.f();var c=a.b(B),e=j,f=j,g=Math.ceil((new Date).getTime()/t.L);if(c){if(c=c.split("*"),f=this.Fa(c,d.id,g),e=f.sa,f=f.ta,!e||!f)this.D(b),c.push(d.id+"-"+(g+Math.ceil(d.fa/60/24))),this.Aa(c),a.c(B,c.join("*"))}else this.D(b),a.c(B,d.id+"-"+(g+Math.ceil(d.fa/60/24)))},Fa:function(a,b,c){var e=j,f=j,g,h,k;for(h=0;h<a.length;h++)g=a[h],
k=parseInt(g.split("-")[1],10),g.match("^"+b+"-")?(e=i,c<k?f=i:(a.splice(h,1),h--)):c>=k&&(a.splice(h,1),h--);return{sa:e,ta:f}},Aa:function(a){if(a.join("*").length>this.K)for(a.sort(function(a,c){return parseInt(a.split("-")[1],10)-parseInt(c.split("-")[1],10)});a.join("*").length>this.K;)a.shift()},D:function(d){var b=encodeURIComponent;this.u.push((a.La?b("---destpub-debug---"):b("---destpub---"))+d)},da:function(){var d=this,b;this.u.length?(b=this.u.shift(),a.V.postMessage(b,this.url,this.ya.contentWindow),
this.Ba.push(b),setTimeout(function(){d.da()},this.ba)):this.I=j},H:function(a){var b=/^---destpub-to-parent---/;"string"===typeof a&&b.test(a)&&(b=a.replace(b,"").split("|"),"canSetThirdPartyCookies"===b[0]&&(this.Y="true"===b[1]?i:j,this.ca=i,this.v()),this.Ca.push(a))},Ea:function(d){this.url===h&&(this.d="string"===typeof a.U&&a.U.length?a.U:d.d||"",this.url=this.wa());this.d&&"nosubdomainreturned"!==this.d&&this.ga&&!this.J&&this.X();"function"===typeof a.idSyncIDCallResult?a.idSyncIDCallResult(d):
this.v(d);"function"===typeof a.idSyncAfterIDCallResult&&a.idSyncAfterIDCallResult(d)},pa:function(d,b){return a.Ma||!d||b-d>t.ha}};a.Ka=s;0>m.indexOf("@")&&(m+="@AdobeOrg");a.marketingCloudOrgID=m;a.cookieName="AMCV_"+m;a.cookieDomain=a.ka();a.cookieDomain==k.location.hostname&&(a.cookieDomain="");a.loadSSL=0<=k.location.protocol.toLowerCase().indexOf("https");a.loadTimeout=500;a.marketingCloudServer=a.audienceManagerServer="dpm.demdex.net";if(w&&"object"==typeof w){for(var y in w)Object.prototype[y]||
(a[y]=w[y]);a.idSyncContainerID=a.idSyncContainerID||0;a.f();p=a.b(D);y=Math.ceil((new Date).getTime()/t.L);!a.idSyncDisableSyncs&&s.pa(p,y)&&(a.m(o,-1),a.c(D,y));a.getMarketingCloudVisitorID();a.getAudienceManagerLocationHint();a.getAudienceManagerBlob()}if(!a.idSyncDisableSyncs){s.qa();E.W(window,"load",function(){var a=s;a.ga=i;a.d&&"nosubdomainreturned"!==a.d&&a.url&&!a.J&&a.X()});try{a.V.H(function(a){s.H(a.data)},s.F)}catch(G){}}}
Visitor.getInstance=function(m,w){var a,k=window.s_c_il,p;0>m.indexOf("@")&&(m+="@AdobeOrg");if(k)for(p=0;p<k.length;p++)if((a=k[p])&&"Visitor"==a._c&&a.marketingCloudOrgID==m)return a;return new Visitor(m,w)};

var visitor = Visitor.getInstance("983502BE532960BE0A490D4C@AdobeOrg", {
    trackingServer: "kaspersky.d2.sc.omtrdc.net",
    trackingServerSecure: "kaspersky.d2.sc.omtrdc.net"
});

var adobeTrackingServer="kaspersky.d2.sc.omtrdc.net"

if ( typeof kaspersky != 'object' ) {
    var kaspersky = {};
}

if ( !document.location.hostname || /master-|developer([-\d])|drhadmin|hqcms|stg-|drh-|msk\d-|fr\d-|tridi|appdev|ws\.us|upaldev|stage\.|stage-|legacy-|\.kaspersky-labs\.com|\.drextenv\.net|\inactive\.digit|dev-|gc2-/.test(document.location.hostname) ) {
    var s_account="kaspersky-master,kaspersky-global-dev";
}
else if ( /\.com\.(tw|hk)|\.co\.za|facebook|sky-sea|irkaspersky|kasperskysa|greekantivirus/.test(document.location.hostname) ) {
    var s_account="kaspersky-test";
}
else {
    var s_account="kasperskycomdev,kaspersky-global";
}

var s = new AppMeasurement();
s.visitor = Visitor.getInstance("983502BE532960BE0A490D4C@AdobeOrg");
s.account=s_account;
/************************** CONFIG SECTION **************************/
/* You may add or alter any code config here. */
s.prop30="20160210"
s.charSet="UTF-8"
/* Conversion Config */
s.currencyCode="USD"
/* Link Tracking Config */
s.trackDownloadLinks=true
s.trackExternalLinks=true
s.trackInlineStats=true
s.linkDownloadFileTypes="pdf,txt,exe,sis,cab,rpm,msp,deb,msi,tbz,tgz,gz,zip,ini,doc,docx,nsf,xls,xlsx,ppt,pptx,csv,apk,dmg,rtf,wav,mp3,mov,mpg,avi,wmv"
s.linkInternalFilters="javascript:,kaspersky.com,kaspersky-labs.com,.digitalriver.com,secure.element5.com,ccc.element5.com,esd.element5.com"
s.linkLeaveQueryString=true
s.linkTrackVars="None"
s.linkTrackEvents="None"
s.useForcedLinkTracking=true;
s.forcedLinkTrackingTimeout=250;

// downloads tracking 1.5
function trackFile(obj, fname, addTrackEvents) {
    s.trackDownloadLinks = false;
    //s.trackExternalLinks=false;
    if (obj.href) {
        s.dObj = obj;
    }
    if ( !fname ) {
        if (obj.href && obj.href!='') {
            location.href = obj.href;
            return;
        } else return;
    } else if ( /[?%&=/]/.test(fname) ) {
        fname = 'Incorrect value';
    }

    if ( s.eVar7 = s.getValOnce(fname,'evar7',0) ) {
        s.linkTrackVars = 'prop7,prop8,eVar7,events';
        s.linkTrackEvents = 'event4'+(addTrackEvents?addTrackEvents:'');
        s.prop7 = 'D=v7';
        s.prop8 = 'D=pageName';
        s.events = 'event4'+(addTrackEvents?addTrackEvents:'');
        s.tl((obj.type=='submit'||obj.type=='image'?true:obj), 'd', fname);
        s.prop7 = s.eVar7 = s.prop8 = s.events = s.eVar66 = '';
    }
}

// get file name from URL v1.2
function getFilename(url) {
    var t = url.split('/');
    t = t[t.length-1];
    if ( t.indexOf('%2F') > -1 ) {
        t = url.split('%2F');
        t = t[t.length-1];
    }
    return t;
}

// trial downloads 1.3
function trackTrial(obj, fname, type) {
    var addTrackEvents = '';
    if ( /kis/.test(type.toLowerCase()) ) {
        addTrackEvents = ',event10';
    } else if ( /kav/.test(type.toLowerCase()) ) {
        addTrackEvents = ',event11';
    } else if ( /^(kavmac|ksmac|kismac|ksm)$/.test(type.toLowerCase()) ) {
        addTrackEvents = ',event12';
    } else if ( /kms/.test(type.toLowerCase()) )  {
        addTrackEvents = ',event14';
    } else if ( /pure/.test(type.toLowerCase()) )  {
        addTrackEvents = ',event15';
    } else if ( /^kismd/.test(type.toLowerCase()) ) {
        addTrackEvents = ',event20';
        var trialSuffix = 'kismd ';
    } else if ( /^ktsmd/.test(type)) {
        addTrackEvents = ',event28';
        var trialSuffix = 'ktsmd ';
    }
    trackFile(obj, 'Trial '+(trialSuffix ? trialSuffix : '')+( fname ? (/^http/.test(fname) ? getFilename(fname) : fname) : getFilename(obj.href) ), addTrackEvents);
}

function trackTrialKMS(obj, id) {
    trackFile(obj, 'Trial '+getFilename(document.getElementById(id).value), ',event14');
}

// product updates v2.1
function trackPU(obj, fname) {
    trackFile(obj, ( fname ? fname : getFilename(obj.href) ));
}

// product updates new
function trackPU2(obj, id) {
    trackFile(obj, getFilename(document.getElementById(id).value));
}

// doc downloads
function trackDoc(obj, fname) {
    trackFile(obj, ( fname ? fname : getFilename(obj.href) ));
}

// beta downloads
function trackBeta(obj) {
    trackFile(obj, 'Beta '+getFilename(obj.href));
}

// DB updates downloads
function trackDBUpdate(obj, fname) {
    trackFile(obj, fname);
}

// downloads from DR
function trackDRFile(obj) {
    trackFile(obj, 'DR '+getFilename(obj.href));
}

// exits tracking 1.2
function trackExit(obj, linkname) {
    if (obj.href) {
        s.dObj = obj;
    }
    s.trackExternalLinks = false;
    if ( linkname.indexOf('Google Play') > -1 ) {
        s.linkTrackVars = 'events';
        s.linkTrackEvents = 'event25';
        s.events = 'event25';
    }
    s.tl(obj, 'e', linkname);
    s.events = '';
}

// custom links tracking
function trackLink(obj, linkname) {
    if (obj.href) {
        s.dObj = obj;
    }
    s.trackExternalLinks = false;
    s.tl(obj, 'o', linkname);
}

// upsell
function trackUpsellPage(result) {
    s.linkTrackVars = 'prop12,eVar18';
    s.prop12 = s.eVar18 = result;
    s.tl(true, 'o', 'gC Upsell page');
}

// country selector tracking 2.1
function trackCountrySelector(obj) {
    var lname = !/[<>]/.test(obj.innerHTML)?obj.innerHTML:obj.firstChild.alt?obj.firstChild.alt:'';
    if ( lname ) {
        lname = 'Kaspersky '+ s.repl(lname, '&amp;', '&') +' ('+ obj.href +')';
        trackExit(obj, lname);
    }
}

//tabs
function trackTabSwitching(obj, title) {
    s.trackExternalLinks = false;
    s.linkTrackVars = 'hier1';
    t_hier1 = ( typeof t_hier1 != 'undefined' ? t_hier1 : s.hier1 );
    s.hier1 = t_hier1 +' | '+ title;
    t_obj = obj;
    setTimeout('s.tl(t_obj, \'o\', \''+ s.pageName +' > '+ title +'\');s.hier1=t_hier1;', 100);
}

// LRC
function trackLRC()
{
    var t = 0;
    var c = 's_lrc';
    if ( s.prop14 && s.prop14 != 'X' ) {
        if ( s.Util.getQueryParamUpdated('SERIAL') && !document.referrer ) {
            t = 'AUTO';
            if ( s.Util.cookieRead(c) != 'event1,event2' ) {
                s.eVar1 = (s.Util.cookieRead(c)!='event1'?'LRC':'');
                s.events = s.apl(s.events, 'event1,event2', ',', 1);
                s.Util.cookieWrite(c,'event1,event2');
            }
        } else if ( s.Util.getQueryParamUpdated('activex') ) {
            t = 'ACTIVEX';
            if ( s.Util.cookieRead(c) == 'event1' ) {
                s.events = s.apl(s.events, 'event2', ',', 1);
                s.Util.cookieWrite(c,'');
            }
        } else {
            t = 'MANUALLY';
            if ( s.Util.cookieRead(c) == 'event1' ) {
                s.events = s.apl(s.events, 'event2', ',', 1);
                s.Util.cookieWrite(c,'');
            }
        }
    } else if ( !document.referrer ) {
        t = 'NOSERIAL';
        if ( s.getValOnce('event1',c,0) ) {
            s.eVar1 = 'LRC';
            s.events = s.apl(s.events, 'event1', ',', 1);
        }
    } else if ( document.referrer.indexOf('/license_renewal') == -1 ) {
        t = 'REFERRER';
        if ( s.getValOnce('event1',c,0) ) {
            s.eVar1 = 'LRC';
            s.events = s.apl(s.events, 'event1', ',', 1);
        }
    }
    if ( t ) {
        s.eVar34 = s.crossVisitParticipation(t,'evar34','30','10','>','purchase',0)
    }
}

// inProduct v3.4
function trackInProduct() {
    var inp, inp_arr, inp_err=0;
    if ( typeof s.split != 'function' || typeof s.Util.getQueryParamUpdated != 'function' ) {
        return;
    }
    if ( inp = s.Util.getQueryParamUpdated('inp') ) {
        inp = s.repl(s.repl(inp, '%3A', ':'), '%3a', ':');//fix for encoded colon
        inp = s.repl(inp, ':0:0:0:0::', ':0:0:0:0:0:');//fix for v2014
        if ( inp.substring(inp.length-3) == 'cwd' ) { //fix for cwd
            inp = s.repl(inp, '::', ':0:');
        }
        inp_arr = s.split(inp, ':');
        if ( inp_arr.length == 10 || ( inp_arr.length == 9 && inp.substring(inp.length-1) == ':' ) ) {
            //b
            if ( inp_arr[0].length > 0 && inp_arr[1] && inp_arr[2] && inp_arr[3] ) {
                s.eVar28 = inp_arr[0]+':'+inp_arr[1]+':'+inp_arr[2]+':'+inp_arr[3];
            } else {
                inp_err = 'b';
            }
            //l
            if ( inp_arr[4].length > 0 && inp_arr[5].length > 0 && inp_arr[6].length > 0 && inp_arr[7].length > 0 && inp_arr[8].length > 0 ) {
                s.eVar32 = inp_arr[4]+':'+inp_arr[5]+':'+inp_arr[6]+':'+inp_arr[7]+':'+inp_arr[8];
            } else {
                inp_err = 'l';
            }
            //i
            if ( inp_arr[9] ) {
                s.eVar31 = inp_arr[9].replace(/\([^()]+\)/g,'()');
            }
        } else {
            inp_err = 1;
        }
        if ( inp_err ) {
            s.prop20 = 'ERROR inp='+inp+ ( inp_err == 1 ? '' : ' | '+inp_err );
        }
    }
}

//IPP Theme IDs: Global,DACH,Nordics,Benelux,US,UK
kaspersky['ipp_theme_ids'] = '29254400,29342800,29344300,29343700,29702800,27809700';

//IPP pages renaming 1.3
kaspersky['pages'] = {
    'ShoppingCart':'Shopping Cart','OptInAutoRenew':'AR Conditions','BillingInformation':'Billing Details','PaymentInformation':'Payment Details','ShippingInformation':'Shipping Details','BuyerVAT':'VAT','BuyerVATNumber':'VAT','ConfirmOrder':'Payment Confirmation','ThankYou':'Thank You','UnableToProcessOrder':'Error',
    'Customer Details':'Billing Details','Order Confirmation':'Thank You','EmptyShoppingCart':'Empty Shopping Cart'};

//IPP events 1.2
kaspersky['ipp_events'] = {
    'ShoppingCart':'event41','OptInAutoRenew':'event42','BillingInformation':'event43','PaymentInformation':'event44','ConfirmOrder':'event45','ThankYou':'event46',
    'Shopping Cart':'event41','AR Conditions':'event42','Billing Details':'event43','Payment Details':'event44','Payment Confirmation':'event45','Thank You':'event46',
    'Customer Details':'event43','Payment Details':'event44','Order Confirmation':'event46','Store':'event40'};

//IPP 1.4.4
function trackIPP(screen) {
    if ( typeof s_theme_id != 'undefined' && kaspersky['ipp_theme_ids'].indexOf(s_theme_id) > -1 ) {
        s_current_ipp_screen = typeof s_current_ipp_screen != 'undefined' ? s_current_ipp_screen : '';
        screen = kaspersky['pages'][screen] ? kaspersky['pages'][screen] : screen;
        if ( s_current_ipp_screen == screen ) {
            return;
        } else {
            s_current_ipp_screen = screen;
        }
        s.prop19 = screen;
        s.eVar47 = 'IPP';
        if ( kaspersky['ipp_events'][screen] ) {
            if ( s.Util.cookieRead('ipp_checkpoints').indexOf(':'+ kaspersky['ipp_events'][screen] +':') == -1 ) {
                s.getValOnce(s.Util.cookieRead('ipp_checkpoints') +':'+ kaspersky['ipp_events'][screen] +':', 'ipp_checkpoints', 0);
                //s.events = s.apl(s.events, kaspersky['ipp_events'][screen], ',', 1);
                s.events = kaspersky['ipp_events'][screen];
                s.linkTrackEvents = s.events;
            }
        }
        s.linkTrackVars = 'prop19,prop20,eVar47,events';
        //s.prop20 = 'IPP Screen: '+screen;
        s.usePlugins = false;
        s.tl(true, 'o', 'IPP Screen: '+screen);
        s.prop19 = s.prop20 = s.eVar47 = s.events = '';
        s.usePlugins = true;
    }
}

//TrackForm View (Contact Us) EP10
function trackFormView(fname) {
    s.linkTrackVars = 'eVar1,events';
    s.linkTrackEvents = 'event1';
    s.eVar1 = 'EP10 Form: ' + fname;
    s.events = 'event1';
    s.tl(true, 'o', fname);
    s.eVar1 = s.events = '';
}

//TrackForm Submit (Contact + Reg) EP10
function trackFormSubmit(fname) {
    if ( (!s.Util.cookieRead('eVar1')) || (s.Util.cookieRead('eVar1').indexOf(fname) == -1) ) {
        s.getValOnce(s.apl(s.Util.cookieRead('eVar1'), fname, ',', 1),'eVar1',0);
        s.linkTrackVars = 'events';
        s.linkTrackEvents = 'event2';
        s.events = 'event2';
        s.tl(true, 'o', fname);
        s.eVar1 = s.events = '';
    }
}

//WDL
function trackWDL(offerID, action) {
    if ( action == 'view' ) {
        s.eVar40 = 'view:'+offerID;
        s.events = s.apl(s.events, 'event16', ',', 1);
    } else {
        s_wdl = '';
        s.linkTrackVars = 'eVar40,events';
        s.linkTrackEvents = 'event17';
        s.eVar40 = 'click:'+offerID;
        s.events = 'event17';
        s.tl(true, 'o', 'WDL click:'+offerID);
    }
}

//KL Referrer 1.1
function trackKLReferrer()
{
    var h, r = document.referrer;
    if ( -1 == r.indexOf('//store.kaspersky.com') ) {
        if ( h = /^https?:\/\/(?:www\.)?([^\/]*)kaspersky([^\/]*)\.(com\/)?((africa|au|de|fr|in|it|nl|nz|pt|sp|se|dk|no|fi)\/)?/.exec(r) ) {
            if ( h[1] || h[2] || !h[3] || ( h[3] && h[4] ) ) {
                if ( r != 'http://www.kaspersky.com' && r != 'http://www.kaspersky.com.' && -1 == r.indexOf('.com./') ) {
                    s.eVar35 = r;
                }
            }
        }
    }
}

// track CTA v2.0
function trackCta(e) {
    var objEvent = e || event || window.event;
    var target = objEvent.target || objEvent.srcElement;
    var ctaName = target.getAttribute('data-omniture-cta-name');
    var ctaHref;
	while (target != document.body && ctaName == null) {
		target = target.parentNode;
		if (target) ctaName = target.getAttribute('data-omniture-cta-name');
	}
	if (ctaName != null) {
		ctaHref = target.getAttribute('href');
		s.linkTrackVars = 'eVar3,eVar68';
		s.eVar68 = ctaName;
		s.tl(target, 'o', ctaHref);
		s.eVar68 = '';
	}
}

// Integration with Maxymiser v1.2
function trackMaxymiser(t) {
    if ( s.eVar37 ) {
        return;
    }
    if ( t ) {
        s.linkTrackVars = 'eVar3,eVar9,eVar37';
        s.eVar37 = t;
        s.tl(true, 'o', 'Maxymiser: '+t);
    } else if ( window.mmcore && window.mmcore.GenInfo ) {
        var isProduction, testName, generatedCombination, variantName;
        var isProduction = ( mmcore.GetCookie( 'cfgID' ) == '2' || mmcore.GetCookie( 'cfgID' ) !== '1' && mmcore.GetCookie( 'cfgid' ) !== '1' ) ? 'Prod' : 'Sand';
        if ( isProduction == 'Sand' ) {
            return;
        }
        for ( testName in mmcore.GenInfo ) {
            generatedCombination = testName +':';
            for ( variantName in mmcore.GenInfo[testName] ) {
                generatedCombination += variantName +'-'+ mmcore.GenInfo[testName][variantName] +'|';
            }
        }
        if ( generatedCombination ){
            s.eVar37 = generatedCombination.substr(0, generatedCombination.length-1);
        }
    }
}


/* Plugin Config */
s.usePlugins=true

s.successfulSearchEvent = 'event5';
s.nullSearchEvent       = 'event8';
s.searchTermVariable    = 'eVar5';
s.iteration = 0;

function s_doPlugins(s) {
    if ( s.linkType && !/o|e|d/.test(s.linkType) ) {
        s.linkTrackVars = null;
    }

    s.pageName = s.pageName?s.repl(s.pageName, '__', ''):'';
    s.pageName = s.pageName?s.repl(s.repl(s.pageName, '&amp;', '&'), '&gt;', '>'):'';//fix 1-sep
    if ( typeof s_lrpage == 'string' && !s.iteration ) {
        s.pageName += ' > '+ s_lrpage;
    } else if ( s.prop14 && !s.iteration ) {
        s.pageName += ' > '+ s.prop14;
    }
    if ( typeof s_page_variation == 'string' && !s.iteration ) {
       s.eVar37 = s_page_variation;
       s.pageName += ' - '+s_page_variation;
    }
    var a = s.split(s.pageName, ' > ')
    s.prop1 = (a[0]?a[0]:'');
    s.prop2 = (a[1]?'D=c1+" | '+a[1]+'"':'');
    s.prop3 = (a[2]?'D=c2+" | '+a[2]+'"':'');
    s.prop4 = (a[3]?'D=c3+" | '+a[3]+'"':'');
    s.hier1 = s.repl(s.pageName, ' > ', ' | ');
    s.channel = 'D=c1';
    s.eVar3 = 'D=pageName';
    s.eVar9 = 'D=g';
    s.eVar65 = 'kasperskycomdev';
    s.eVar58 = 'en-GL';

    //////////// Forms section ////////////

    //LP Register Form View ONLY FOR DEBUGGING - business-product-lp
    if ( ((s.pageName.indexOf('business-security > ')> -1) || (s.pageName.indexOf('kesb landing pages')> -1)) && s.Util.cookieRead('register_open').indexOf('registerForm') == -1 ) {
        s.events = s.apl(s.events, 'event1', ',', 1);
        s.getValOnce(s.apl(s.Util.cookieRead('register_open'), 'registerForm', ',', 1),'register_open',0);
        s.eVar1 = 'EP10 Form: register';
    }

    if (location.href.indexOf('free-trials/business-security') > -1) {
        s.eVar1 = 'EP10 Trial Form';
        s.events = s.apl(s.events, 'event1', ',', 1);
    }

    //Trial Forms submission EP10
    if ( (location.href.indexOf('done=1') > -1) || (location.href.indexOf('trial-formular_danke') > -1) ) {
        s.events = s.apl(s.events, 'event2', ',', 1);
    }

    //////////// End of Forms section ////////////


    // External CMP
    if ( !s.campaign ) {
        if ( !(/reseller|cid|campaign|typnews/.test(document.location.pathname)) && (typeof kaspersky_reseller != 'undefined' && kaspersky_reseller) ) {
            s.campaign = kaspersky_reseller;
        } else
        s.campaign = s.Util.getQueryParamUpdated('reseller,cid,campaign,typnews','|').split('|')[0];
    }
    if ( s.campaign ) {
        s.campaign = /[?%&=/]/.test(s.campaign)?'Incorrect value':s.getValOnce(s.campaign,'extcamp',0);
    }
    s.eVar19=s.eVar20=s.eVar21=s.eVar22=s.prop17=s.campaign?'D=v0':'';

    // Internal CMP
    if(!s.eVar4) {
        s.eVar4=s.getValOnce(s.Util.getQueryParamUpdated('icid'),'intcamp',0);
    }

    /* Finding Method */
    if(s.campaign) { s.eVar11 = 'External campaign' }
    if(s.eVar4) { s.eVar11 = 'Internal campaign' }
    if(s.eVar5 || s.prop6) { s.eVar11 = 'Site search' }

    // Shopping Cart
    if ( s.events ) {
        s.events = s.repl(s.events, ',scOpen', '');
        s.events = s.repl(s.events, 'scOpen,', '');
        s.events = s.repl(s.events, 'scOpen', '');
        s.events = s.getCartOpen("s_scOpen");
        s.events = s.resetGetCartOpen("s_scOpen");
        s.events = s.getCheckout("s_scCheckout");
    }

    // Order ID
    if(s.purchaseID) {
        s.eVar12=s.transactionID=s.purchaseID;
        s.products = s.repl(s.products,' ','');
    }

    // Affiliates
    if ( s.campaign == 'ond' ) {
        s.eVar13 = 'oND';
        s.prop13 = 'D=pageName';
    } else if ( s.Util.getQueryParamUpdated('aid') && (t=s.Util.getQueryParamUpdated('pid')) ) {
        s.eVar13 = 'CJ (PID='+t+')';
        s.prop13 = 'D=pageName';
    }

    // Internal search (successful)
    if(s.eVar5) {
        s.events = s.apl(s.events, 'event5', ',', 1);
        s.eVar5 = s.eVar5.toLowerCase();
        s.prop5 = 'D=v5';
    }
    // Internal search (unsuccessful)
    if (s.prop6) {
        s.events = s.apl(s.events, 'event8', ',', 1);
    }

    // Search origination pages
    if ( document.referrer && location.href.indexOf('/search') > -1 && document.location.search.indexOf('query=') == -1 ) {
        s.prop11 = document.referrer;
    }

    // PPC Keywords
    t = document.referrer;
    if ( t.indexOf('google') != -1 && s.Util.getQueryParamUpdated('thru') ) {
        if ( t = s.Util.getQueryParamUpdated('q','',t).toLowerCase() ) {
            if ( /[\w\-\. ]{3,}/.test(t) ) {
                s.eVar29 = t;
            }
        }
    }

    // KLReferrer
    trackKLReferrer();

    // Typo Domains
    if ( !/parctl|wmuf|antiphishing/.test(document.location.pathname) && ( t = s.Util.getQueryParamUpdated('domain') ) ) {
        s.eVar36 = t;
    }

    // ATT
    if ( s.eVar14 == 'After Trial' ) {
        s.eVar55 = s.eVar55?s.eVar55:'NO_VERDICT';
        if ( s.getValOnce('ATT','event22',0) ) {
            s.events = s.apl(s.events, 'event22', ',', 1);
        }
    }

    // LRC
    if ( s.prop14 ) {
        s.eVar14 = 'Renewal';
        s.eVar15 = 'D=c15';
        s.prop16 = s.eVar16 = 'D=c14+": "+c15';
        s.eVar17 = 'D=c14';
        if ( s.getValOnce('LRC','event23',0) ) {
            s.events = s.apl(s.events, 'event23', ',', 1);
        }
    }
    if ( typeof s_lrc != 'undefined' && s_lrc ) {
        trackLRC();
    }

    // Banners
    s.eVar8 = s.getValOnce(s.Util.getQueryParamUpdated('bid'),'evar8',0);
    if ( typeof kl_banner != 'undefined' && kl_banner ) {
        s.eVar6 = kl_banner;
        s.prop18 = 'D=v6';
    }

    //WDL
    if ( typeof s_wdl != 'undefined' && s_wdl ) {
        trackWDL(s_wdl, 'view');
    }

    //IPP 1.3
    if ( typeof s_theme_id != 'undefined' && kaspersky['ipp_theme_ids'].indexOf(s_theme_id) > -1 ) {
        if ( typeof s_current_ipp_screen == 'undefined' ) {
            s_current_ipp_screen = typeof s_page_id != 'undefined' ? s_page_id : kaspersky['pagename'] ? kaspersky['pagename'] : '';
            s_current_ipp_screen = kaspersky['pages'][s_current_ipp_screen] ? kaspersky['pages'][s_current_ipp_screen] : s_current_ipp_screen;
            s.prop19 = s_current_ipp_screen;
            s.eVar47 = 'IPP';

            if ( kaspersky['ipp_events'][s_current_ipp_screen] ) {
                if ( s.Util.cookieRead('ipp_checkpoints').indexOf(':'+ kaspersky['ipp_events'][s_current_ipp_screen] +':') == -1 ) {
                    s.getValOnce(s.Util.cookieRead('ipp_checkpoints') +':'+ kaspersky['ipp_events'][s_current_ipp_screen] +':', 'ipp_checkpoints', 0);
                    s.events = s.apl(s.events, kaspersky['ipp_events'][s_current_ipp_screen], ',', 1);
                }
            }

            s.pageName = 'IPP > '+s.prop19;
            s.hier1 = 'IPP | '+s.prop19;
            s.channel = 'IPP';
            s.prop1 = s.prop2 = s.prop3 = s.prop4 = '';
            //s.prop20 = 'IPP Page: '+ ( s_current_ipp_screen ? s_current_ipp_screen : s.pageName );
        }
    }
    s.eVar47 = s.eVar47 ? s.eVar47 : 'Default';

    if ( typeof s_theme_id != 'undefined' && s_theme_id == '30272800' ) {
        s.eVar47 = 'Mobile';
    }

    trackInProduct();
	
	// Special Rules for IPP > Empty Page
	if (s.pageName == 'IPP > Empty Page') {
        s.hier1 = 'IPP | Empty Page';
        s.channel = 'IPP';
        s.prop1 = s.prop2 = s.prop3 = s.prop4 = '';
		s.eVar47 = 'IPP';
		s.eVar59 = 'IPP';
	}

    // inProduct event interception 1.0
    if ( t = s.Util.getQueryParamUpdated('inpev') ) {
        if ( t == 'inst' ) {
            s.events = s.apl(s.events, 'event26', ',', 1);
        } else if ( t == 'uninst' ) {
            s.events = s.apl(s.events, 'event27', ',', 1);
        }
    }

    // Integration with Maxymiser
    trackMaxymiser();

    // New/Repeat Status and Pathing Variables
    s.prop50 = s.eVar50 = s.getNewRepeat(365);
    if ( s.pageName && s.prop50 ) {
        s.prop49 = 'D=c50+" : "+pageName';
    }

    if ( !s.server ) {
        s.server = window.location.hostname;
    }

    s.iteration++;

    if (s.linkType != null && (s.linkType == 'o' || s.linkType == 'e' || s.linkType == 'd') ) {
        if (s.linkTrackVars.toLowerCase() != 'none') {
            s.linkTrackVars += ',eVar65';
        } else s.linkTrackVars = 'eVar65';
    }
}
s.doPlugins=s_doPlugins


/************************** PLUGINS SECTION *************************/
/* You may insert any plugins you wish to use here.                 */

/*******************************************************************/
/*
 * Plugin: getQueryParam
 */
s.Util.getQueryParamUpdated = new Function("b","delim","a","c",""
+"var e;var arr;var va='';var v;var aP;a||(a=s.pageURL?s.pageURL:window.location);c||(c='&');delim||(delim=':');"
+"dl=',';v = '';if (b) {arr=b.split(dl)}else return'';for(i=0;i<arr.length;i++){if(a && (aP=''+a,e=aP.indexOf('?'"
+"),e>=0 && (aP=c+aP.substring(e+1)+c,e=aP.toLowerCase().indexOf(c.toLowerCase()+arr[i].toLowerCase()+'='), e>=0&&"
+"(va=aP.substring(e+c.length+arr[i].length+1)))) ){e=va.indexOf(c);e_alt=va.indexOf('#');if (e_alt>-1){"
+"e = Math.min(e,e_alt);}if (e>=0&&(va=va.substring(0,e)),va.length>0){v=v+delim+va}}};return v.substring(1)");

//s.c_r(name) s.Util.cookieRead(name)
//s.c_w(cookieName,value,time) s.Util.cookieWrite(cookieName,value,time)

/*
 * Plugin: getValOnce 0.2 - get a value once per session or number of days
 */
s.getValOnce=new Function("v","c","e",""
+"var s=this,k=s.Util.cookieRead(c),a=new Date;e=e?e:0;if(v){a.setTime(a.getTime("
+")+e*86400000);s.Util.cookieWrite(c,v,e?a:0);}return v==k?'':v");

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
 * Plugin: getNewRepeat 1.1 - 365 Return whether user is new or repeat
 */
s.getNewRepeat=new Function("d",""
+"var s=this,e=new Date(),cval,sval,ct=e.getTime();e.setTime(ct+d*24*"
+"60*60*1000);cval=s.Util.cookieRead('s_nr');if(cval.length==0){s.Util.cookieWrite('s_nr',ct+'"
+"-New',e);return 'New';}sval=cval.split('-');if(ct-sval[0]<30*60*100"
+"0&&sval[1]=='New'){s.Util.cookieWrite('s_nr',ct+'-New',e);return 'New';}else {s."
+"Util.cookieWrite('s_nr',ct+'-Repeat',e);return 'Repeat';}");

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
 *    Plug-in: crossVisitParticipation v1.7 - stacks values from
 *    specified variable in cookie and returns value
 */
s.crossVisitParticipation=new Function("v","cn","ex","ct","dl","ev","dv",""
+"var s=this,ce;if(typeof(dv)==='undefined')dv=0;if(s.events&&ev){var"
+" ay=s.split(ev,',');var ea=s.split(s.events,',');for(var u=0;u<ay.l"
+"ength;u++){for(var x=0;x<ea.length;x++){if(ay[u]==ea[x]){ce=1;}}}}i"
+"f(!v||v==''){if(ce){s.Util.cookieWrite(cn,'');return'';}else return'';}v=escape("
+"v);var arry=new Array(),a=new Array(),c=s.Util.cookieRead(cn),g=0,h=new Array()"
+";if(c&&c!=''){arry=s.split(c,'],[');for(q=0;q<arry.length;q++){z=ar"
+"ry[q];z=s.repl(z,'[','');z=s.repl(z,']','');z=s.repl(z,\"'\",'');arry"
+"[q]=s.split(z,',')}}var e=new Date();e.setFullYear(e.getFullYear()+"
+"5);if(dv==0&&arry.length>0&&arry[arry.length-1][0]==v)arry[arry.len"
+"gth-1]=[v,new Date().getTime()];else arry[arry.length]=[v,new Date("
+").getTime()];var start=arry.length-ct<0?0:arry.length-ct;var td=new"
+" Date();for(var x=start;x<arry.length;x++){var diff=Math.round((td."
+"getTime()-arry[x][1])/86400000);if(diff<ex){h[g]=unescape(arry[x][0"
+"]);a[g]=[arry[x][0],arry[x][1]];g++;}}var data=s.join(a,{delim:',',"
+"front:'[',back:']',wrap:\"'\"});s.Util.cookieWrite(cn,data,e);var r=s.join(h,{deli"
+"m:dl});if(ce)s.Util.cookieWrite(cn,'');return r;");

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

if ( window.addEventListener ) {
    cancelEvent('other');
} else if ( window.attachEvent ) {
    cancelEvent('ieOld');
}

function cancelEvent(param) {
    if (param!='ieOld')    {
        document.body.addEventListener('click', function(e) {
            try{
                trackCta(e);
                if (typeof s.dObj != 'undefined' && s.dObj != null && s.dObj.href) {
                if (e.stopPropagation) e.stopPropagation();
                if (e.preventDefault) e.preventDefault();
                if (window.event) e.returnValue = false;
                if (e.cancel != null) e.cancel = true;
                    window.setTimeout( function() {
                        var h = s.dObj.href;
                        s.dObj = null;
                        window.location.href = h;
                        },delay=s.forcedLinkTrackingTimeout&&s.forcedLinkTrackingTimeout>150?s.forcedLinkTrackingTimeout:250);
                    }
            }catch(err){};
        }, false);
    } else {
        window.document.attachEvent('onclick', function(e) {
            try{
                trackCta(e);
                if (typeof s.dObj != 'undefined' && s.dObj != null && s.dObj.href) {
                //console.log("IE event listener");
                if (e.stopPropagation) e.stopPropagation();
                if (e.preventDefault) e.preventDefault();
                if (window.event) e.returnValue = false;
                if (e.cancel != null) e.cancel = true;
                    window.setTimeout( function() {
                        var h = s.dObj.href;
                        s.dObj = null;
                        window.location.href = h;
                        },delay=s.forcedLinkTrackingTimeout&&s.forcedLinkTrackingTimeout>150?s.forcedLinkTrackingTimeout:250);
                    }
            }catch(err){};
        });
    }
}

/* WARNING: Changing any of the below variables will cause drastic
changes to how your visitor data is collected.  Changes should only be
made when instructed to do so by your account manager.*/
s.visitorNamespace="kaspersky"
s.dc=122
s.trackingServer=adobeTrackingServer

/*
 ============== DO NOT ALTER ANYTHING BELOW THIS LINE ! ===============

AppMeasurement for JavaScript version: 1.4.5
Copyright 1996-2015 Adobe, Inc. All Rights Reserved
More info available at http://www.omniture.com
*/
function AppMeasurement(){var a=this;a.version="1.4.5";var k=window;k.s_c_in||(k.s_c_il=[],k.s_c_in=0);a._il=k.s_c_il;a._in=k.s_c_in;a._il[a._in]=a;k.s_c_in++;a._c="s_c";var q=k.yb;q||(q=null);var r=k,n,t;try{for(n=r.parent,t=r.location;n&&n.location&&t&&""+n.location!=""+t&&r.location&&""+n.location!=""+r.location&&n.location.host==t.host;)r=n,n=r.parent}catch(u){}a.nb=function(a){try{console.log(a)}catch(b){}};a.za=function(a){return""+parseInt(a)==""+a};a.replace=function(a,b,d){return!a||0>a.indexOf(b)?
a:a.split(b).join(d)};a.escape=function(c){var b,d;if(!c)return c;c=encodeURIComponent(c);for(b=0;7>b;b++)d="+~!*()'".substring(b,b+1),0<=c.indexOf(d)&&(c=a.replace(c,d,"%"+d.charCodeAt(0).toString(16).toUpperCase()));return c};a.unescape=function(c){if(!c)return c;c=0<=c.indexOf("+")?a.replace(c,"+"," "):c;try{return decodeURIComponent(c)}catch(b){}return unescape(c)};a.eb=function(){var c=k.location.hostname,b=a.fpCookieDomainPeriods,d;b||(b=a.cookieDomainPeriods);if(c&&!a.cookieDomain&&!/^[0-9.]+$/.test(c)&&
(b=b?parseInt(b):2,b=2<b?b:2,d=c.lastIndexOf("."),0<=d)){for(;0<=d&&1<b;)d=c.lastIndexOf(".",d-1),b--;a.cookieDomain=0<d?c.substring(d):c}return a.cookieDomain};a.c_r=a.cookieRead=function(c){c=a.escape(c);var b=" "+a.d.cookie,d=b.indexOf(" "+c+"="),f=0>d?d:b.indexOf(";",d);c=0>d?"":a.unescape(b.substring(d+2+c.length,0>f?b.length:f));return"[[B]]"!=c?c:""};a.c_w=a.cookieWrite=function(c,b,d){var f=a.eb(),e=a.cookieLifetime,g;b=""+b;e=e?(""+e).toUpperCase():"";d&&"SESSION"!=e&&"NONE"!=e&&((g=""!=
b?parseInt(e?e:0):-60)?(d=new Date,d.setTime(d.getTime()+1E3*g)):1==d&&(d=new Date,g=d.getYear(),d.setYear(g+5+(1900>g?1900:0))));return c&&"NONE"!=e?(a.d.cookie=c+"="+a.escape(""!=b?b:"[[B]]")+"; path=/;"+(d&&"SESSION"!=e?" expires="+d.toGMTString()+";":"")+(f?" domain="+f+";":""),a.cookieRead(c)==b):0};a.F=[];a.ba=function(c,b,d){if(a.ta)return 0;a.maxDelay||(a.maxDelay=250);var f=0,e=(new Date).getTime()+a.maxDelay,g=a.d.visibilityState,m=["webkitvisibilitychange","visibilitychange"];g||(g=a.d.webkitVisibilityState);
if(g&&"prerender"==g){if(!a.ca)for(a.ca=1,d=0;d<m.length;d++)a.d.addEventListener(m[d],function(){var b=a.d.visibilityState;b||(b=a.d.webkitVisibilityState);"visible"==b&&(a.ca=0,a.delayReady())});f=1;e=0}else d||a.l("_d")&&(f=1);f&&(a.F.push({m:c,a:b,t:e}),a.ca||setTimeout(a.delayReady,a.maxDelay));return f};a.delayReady=function(){var c=(new Date).getTime(),b=0,d;for(a.l("_d")?b=1:a.na();0<a.F.length;){d=a.F.shift();if(b&&!d.t&&d.t>c){a.F.unshift(d);setTimeout(a.delayReady,parseInt(a.maxDelay/2));
break}a.ta=1;a[d.m].apply(a,d.a);a.ta=0}};a.setAccount=a.sa=function(c){var b,d;if(!a.ba("setAccount",arguments))if(a.account=c,a.allAccounts)for(b=a.allAccounts.concat(c.split(",")),a.allAccounts=[],b.sort(),d=0;d<b.length;d++)0!=d&&b[d-1]==b[d]||a.allAccounts.push(b[d]);else a.allAccounts=c.split(",")};a.foreachVar=function(c,b){var d,f,e,g,m="";e=f="";if(a.lightProfileID)d=a.J,(m=a.lightTrackVars)&&(m=","+m+","+a.ga.join(",")+",");else{d=a.c;if(a.pe||a.linkType)m=a.linkTrackVars,f=a.linkTrackEvents,
a.pe&&(e=a.pe.substring(0,1).toUpperCase()+a.pe.substring(1),a[e]&&(m=a[e].xb,f=a[e].wb));m&&(m=","+m+","+a.A.join(",")+",");f&&m&&(m+=",events,")}b&&(b=","+b+",");for(f=0;f<d.length;f++)e=d[f],(g=a[e])&&(!m||0<=m.indexOf(","+e+","))&&(!b||0<=b.indexOf(","+e+","))&&c(e,g)};a.L=function(c,b,d,f,e){var g="",m,p,k,w,n=0;"contextData"==c&&(c="c");if(b){for(m in b)if(!(Object.prototype[m]||e&&m.substring(0,e.length)!=e)&&b[m]&&(!d||0<=d.indexOf(","+(f?f+".":"")+m+","))){k=!1;if(n)for(p=0;p<n.length;p++)m.substring(0,
n[p].length)==n[p]&&(k=!0);if(!k&&(""==g&&(g+="&"+c+"."),p=b[m],e&&(m=m.substring(e.length)),0<m.length))if(k=m.indexOf("."),0<k)p=m.substring(0,k),k=(e?e:"")+p+".",n||(n=[]),n.push(k),g+=a.L(p,b,d,f,k);else if("boolean"==typeof p&&(p=p?"true":"false"),p){if("retrieveLightData"==f&&0>e.indexOf(".contextData."))switch(k=m.substring(0,4),w=m.substring(4),m){case "transactionID":m="xact";break;case "channel":m="ch";break;case "campaign":m="v0";break;default:a.za(w)&&("prop"==k?m="c"+w:"eVar"==k?m="v"+
w:"list"==k?m="l"+w:"hier"==k&&(m="h"+w,p=p.substring(0,255)))}g+="&"+a.escape(m)+"="+a.escape(p)}}""!=g&&(g+="&."+c)}return g};a.gb=function(){var c="",b,d,f,e,g,m,p,k,n="",q="",r=d="";if(a.lightProfileID)b=a.J,(n=a.lightTrackVars)&&(n=","+n+","+a.ga.join(",")+",");else{b=a.c;if(a.pe||a.linkType)n=a.linkTrackVars,q=a.linkTrackEvents,a.pe&&(d=a.pe.substring(0,1).toUpperCase()+a.pe.substring(1),a[d]&&(n=a[d].xb,q=a[d].wb));n&&(n=","+n+","+a.A.join(",")+",");q&&(q=","+q+",",n&&(n+=",events,"));a.events2&&
(r+=(""!=r?",":"")+a.events2)}a.AudienceManagement&&a.AudienceManagement.isReady()&&(c+=a.L("d",a.AudienceManagement.getEventCallConfigParams()));for(d=0;d<b.length;d++){e=b[d];g=a[e];f=e.substring(0,4);m=e.substring(4);!g&&"events"==e&&r&&(g=r,r="");if(g&&(!n||0<=n.indexOf(","+e+","))){switch(e){case "supplementalDataID":e="sdid";break;case "timestamp":e="ts";break;case "dynamicVariablePrefix":e="D";break;case "visitorID":e="vid";break;case "marketingCloudVisitorID":e="mid";break;case "analyticsVisitorID":e=
"aid";break;case "audienceManagerLocationHint":e="aamlh";break;case "audienceManagerBlob":e="aamb";break;case "authState":e="as";break;case "pageURL":e="g";255<g.length&&(a.pageURLRest=g.substring(255),g=g.substring(0,255));break;case "pageURLRest":e="-g";break;case "referrer":e="r";break;case "vmk":case "visitorMigrationKey":e="vmt";break;case "visitorMigrationServer":e="vmf";a.ssl&&a.visitorMigrationServerSecure&&(g="");break;case "visitorMigrationServerSecure":e="vmf";!a.ssl&&a.visitorMigrationServer&&
(g="");break;case "charSet":e="ce";break;case "visitorNamespace":e="ns";break;case "cookieDomainPeriods":e="cdp";break;case "cookieLifetime":e="cl";break;case "variableProvider":e="vvp";break;case "currencyCode":e="cc";break;case "channel":e="ch";break;case "transactionID":e="xact";break;case "campaign":e="v0";break;case "latitude":e="lat";break;case "longitude":e="lon";break;case "resolution":e="s";break;case "colorDepth":e="c";break;case "javascriptVersion":e="j";break;case "javaEnabled":e="v";
break;case "cookiesEnabled":e="k";break;case "browserWidth":e="bw";break;case "browserHeight":e="bh";break;case "connectionType":e="ct";break;case "homepage":e="hp";break;case "events":r&&(g+=(""!=g?",":"")+r);if(q)for(m=g.split(","),g="",f=0;f<m.length;f++)p=m[f],k=p.indexOf("="),0<=k&&(p=p.substring(0,k)),k=p.indexOf(":"),0<=k&&(p=p.substring(0,k)),0<=q.indexOf(","+p+",")&&(g+=(g?",":"")+m[f]);break;case "events2":g="";break;case "contextData":c+=a.L("c",a[e],n,e);g="";break;case "lightProfileID":e=
"mtp";break;case "lightStoreForSeconds":e="mtss";a.lightProfileID||(g="");break;case "lightIncrementBy":e="mti";a.lightProfileID||(g="");break;case "retrieveLightProfiles":e="mtsr";break;case "deleteLightProfiles":e="mtsd";break;case "retrieveLightData":a.retrieveLightProfiles&&(c+=a.L("mts",a[e],n,e));g="";break;default:a.za(m)&&("prop"==f?e="c"+m:"eVar"==f?e="v"+m:"list"==f?e="l"+m:"hier"==f&&(e="h"+m,g=g.substring(0,255)))}g&&(c+="&"+e+"="+("pev"!=e.substring(0,3)?a.escape(g):g))}"pev3"==e&&a.e&&
(c+=a.e)}return c};a.u=function(a){var b=a.tagName;if("undefined"!=""+a.Bb||"undefined"!=""+a.rb&&"HTML"!=(""+a.rb).toUpperCase())return"";b=b&&b.toUpperCase?b.toUpperCase():"";"SHAPE"==b&&(b="");b&&(("INPUT"==b||"BUTTON"==b)&&a.type&&a.type.toUpperCase?b=a.type.toUpperCase():!b&&a.href&&(b="A"));return b};a.va=function(a){var b=a.href?a.href:"",d,f,e;d=b.indexOf(":");f=b.indexOf("?");e=b.indexOf("/");b&&(0>d||0<=f&&d>f||0<=e&&d>e)&&(f=a.protocol&&1<a.protocol.length?a.protocol:l.protocol?l.protocol:
"",d=l.pathname.lastIndexOf("/"),b=(f?f+"//":"")+(a.host?a.host:l.host?l.host:"")+("/"!=h.substring(0,1)?l.pathname.substring(0,0>d?0:d)+"/":"")+b);return b};a.G=function(c){var b=a.u(c),d,f,e="",g=0;return b&&(d=c.protocol,f=c.onclick,!c.href||"A"!=b&&"AREA"!=b||f&&d&&!(0>d.toLowerCase().indexOf("javascript"))?f?(e=a.replace(a.replace(a.replace(a.replace(""+f,"\r",""),"\n",""),"\t","")," ",""),g=2):"INPUT"==b||"SUBMIT"==b?(c.value?e=c.value:c.innerText?e=c.innerText:c.textContent&&(e=c.textContent),
g=3):c.src&&"IMAGE"==b&&(e=c.src):e=a.va(c),e)?{id:e.substring(0,100),type:g}:0};a.zb=function(c){for(var b=a.u(c),d=a.G(c);c&&!d&&"BODY"!=b;)if(c=c.parentElement?c.parentElement:c.parentNode)b=a.u(c),d=a.G(c);d&&"BODY"!=b||(c=0);c&&(b=c.onclick?""+c.onclick:"",0<=b.indexOf(".tl(")||0<=b.indexOf(".trackLink("))&&(c=0);return c};a.qb=function(){var c,b,d=a.linkObject,f=a.linkType,e=a.linkURL,g,m;a.ha=1;d||(a.ha=0,d=a.clickObject);if(d){c=a.u(d);for(b=a.G(d);d&&!b&&"BODY"!=c;)if(d=d.parentElement?d.parentElement:
d.parentNode)c=a.u(d),b=a.G(d);b&&"BODY"!=c||(d=0);if(d){var p=d.onclick?""+d.onclick:"";if(0<=p.indexOf(".tl(")||0<=p.indexOf(".trackLink("))d=0}}else a.ha=1;!e&&d&&(e=a.va(d));e&&!a.linkLeaveQueryString&&(g=e.indexOf("?"),0<=g&&(e=e.substring(0,g)));if(!f&&e){var n=0,q=0,r;if(a.trackDownloadLinks&&a.linkDownloadFileTypes)for(p=e.toLowerCase(),g=p.indexOf("?"),m=p.indexOf("#"),0<=g?0<=m&&m<g&&(g=m):g=m,0<=g&&(p=p.substring(0,g)),g=a.linkDownloadFileTypes.toLowerCase().split(","),m=0;m<g.length;m++)(r=
g[m])&&p.substring(p.length-(r.length+1))=="."+r&&(f="d");if(a.trackExternalLinks&&!f&&(p=e.toLowerCase(),a.ya(p)&&(a.linkInternalFilters||(a.linkInternalFilters=k.location.hostname),g=0,a.linkExternalFilters?(g=a.linkExternalFilters.toLowerCase().split(","),n=1):a.linkInternalFilters&&(g=a.linkInternalFilters.toLowerCase().split(",")),g))){for(m=0;m<g.length;m++)r=g[m],0<=p.indexOf(r)&&(q=1);q?n&&(f="e"):n||(f="e")}}a.linkObject=d;a.linkURL=e;a.linkType=f;if(a.trackClickMap||a.trackInlineStats)a.e=
"",d&&(f=a.pageName,e=1,d=d.sourceIndex,f||(f=a.pageURL,e=0),k.s_objectID&&(b.id=k.s_objectID,d=b.type=1),f&&b&&b.id&&c&&(a.e="&pid="+a.escape(f.substring(0,255))+(e?"&pidt="+e:"")+"&oid="+a.escape(b.id.substring(0,100))+(b.type?"&oidt="+b.type:"")+"&ot="+c+(d?"&oi="+d:"")))};a.hb=function(){var c=a.ha,b=a.linkType,d=a.linkURL,f=a.linkName;b&&(d||f)&&(b=b.toLowerCase(),"d"!=b&&"e"!=b&&(b="o"),a.pe="lnk_"+b,a.pev1=d?a.escape(d):"",a.pev2=f?a.escape(f):"",c=1);a.abort&&(c=0);if(a.trackClickMap||a.trackInlineStats){var b=
{},d=0,e=a.cookieRead("s_sq"),g=e?e.split("&"):0,m,p,k,e=0;if(g)for(m=0;m<g.length;m++)p=g[m].split("="),f=a.unescape(p[0]).split(","),p=a.unescape(p[1]),b[p]=f;f=a.account.split(",");if(c||a.e){c&&!a.e&&(e=1);for(p in b)if(!Object.prototype[p])for(m=0;m<f.length;m++)for(e&&(k=b[p].join(","),k==a.account&&(a.e+=("&"!=p.charAt(0)?"&":"")+p,b[p]=[],d=1)),g=0;g<b[p].length;g++)k=b[p][g],k==f[m]&&(e&&(a.e+="&u="+a.escape(k)+("&"!=p.charAt(0)?"&":"")+p+"&u=0"),b[p].splice(g,1),d=1);c||(d=1);if(d){e="";
m=2;!c&&a.e&&(e=a.escape(f.join(","))+"="+a.escape(a.e),m=1);for(p in b)!Object.prototype[p]&&0<m&&0<b[p].length&&(e+=(e?"&":"")+a.escape(b[p].join(","))+"="+a.escape(p),m--);a.cookieWrite("s_sq",e)}}}return c};a.ib=function(){if(!a.vb){var c=new Date,b=r.location,d,f,e=f=d="",g="",m="",k="1.2",n=a.cookieWrite("s_cc","true",0)?"Y":"N",q="",s="";if(c.setUTCDate&&(k="1.3",(0).toPrecision&&(k="1.5",c=[],c.forEach))){k="1.6";f=0;d={};try{f=new Iterator(d),f.next&&(k="1.7",c.reduce&&(k="1.8",k.trim&&(k=
"1.8.1",Date.parse&&(k="1.8.2",Object.create&&(k="1.8.5")))))}catch(t){}}d=screen.width+"x"+screen.height;e=navigator.javaEnabled()?"Y":"N";f=screen.pixelDepth?screen.pixelDepth:screen.colorDepth;g=a.w.innerWidth?a.w.innerWidth:a.d.documentElement.offsetWidth;m=a.w.innerHeight?a.w.innerHeight:a.d.documentElement.offsetHeight;try{a.b.addBehavior("#default#homePage"),q=a.b.Ab(b)?"Y":"N"}catch(u){}try{a.b.addBehavior("#default#clientCaps"),s=a.b.connectionType}catch(x){}a.resolution=d;a.colorDepth=f;
a.javascriptVersion=k;a.javaEnabled=e;a.cookiesEnabled=n;a.browserWidth=g;a.browserHeight=m;a.connectionType=s;a.homepage=q;a.vb=1}};a.K={};a.loadModule=function(c,b){var d=a.K[c];if(!d){d=k["AppMeasurement_Module_"+c]?new k["AppMeasurement_Module_"+c](a):{};a.K[c]=a[c]=d;d.Na=function(){return d.Ra};d.Sa=function(b){if(d.Ra=b)a[c+"_onLoad"]=b,a.ba(c+"_onLoad",[a,d],1)||b(a,d)};try{Object.defineProperty?Object.defineProperty(d,"onLoad",{get:d.Na,set:d.Sa}):d._olc=1}catch(f){d._olc=1}}b&&(a[c+"_onLoad"]=
b,a.ba(c+"_onLoad",[a,d],1)||b(a,d))};a.l=function(c){var b,d;for(b in a.K)if(!Object.prototype[b]&&(d=a.K[b])&&(d._olc&&d.onLoad&&(d._olc=0,d.onLoad(a,d)),d[c]&&d[c]()))return 1;return 0};a.lb=function(){var c=Math.floor(1E13*Math.random()),b=a.visitorSampling,d=a.visitorSamplingGroup,d="s_vsn_"+(a.visitorNamespace?a.visitorNamespace:a.account)+(d?"_"+d:""),f=a.cookieRead(d);if(b){f&&(f=parseInt(f));if(!f){if(!a.cookieWrite(d,c))return 0;f=c}if(f%1E4>v)return 0}return 1};a.M=function(c,b){var d,
f,e,g,m,k;for(d=0;2>d;d++)for(f=0<d?a.oa:a.c,e=0;e<f.length;e++)if(g=f[e],(m=c[g])||c["!"+g]){if(!b&&("contextData"==g||"retrieveLightData"==g)&&a[g])for(k in a[g])m[k]||(m[k]=a[g][k]);a[g]=m}};a.Ga=function(c,b){var d,f,e,g;for(d=0;2>d;d++)for(f=0<d?a.oa:a.c,e=0;e<f.length;e++)g=f[e],c[g]=a[g],b||c[g]||(c["!"+g]=1)};a.cb=function(a){var b,d,f,e,g,m=0,k,n="",q="";if(a&&255<a.length&&(b=""+a,d=b.indexOf("?"),0<d&&(k=b.substring(d+1),b=b.substring(0,d),e=b.toLowerCase(),f=0,"http://"==e.substring(0,
7)?f+=7:"https://"==e.substring(0,8)&&(f+=8),d=e.indexOf("/",f),0<d&&(e=e.substring(f,d),g=b.substring(d),b=b.substring(0,d),0<=e.indexOf("google")?m=",q,ie,start,search_key,word,kw,cd,":0<=e.indexOf("yahoo.co")&&(m=",p,ei,"),m&&k)))){if((a=k.split("&"))&&1<a.length){for(f=0;f<a.length;f++)e=a[f],d=e.indexOf("="),0<d&&0<=m.indexOf(","+e.substring(0,d)+",")?n+=(n?"&":"")+e:q+=(q?"&":"")+e;n&&q?k=n+"&"+q:q=""}d=253-(k.length-q.length)-b.length;a=b+(0<d?g.substring(0,d):"")+"?"+k}return a};a.Ma=function(c){var b=
a.d.visibilityState,d=["webkitvisibilitychange","visibilitychange"];b||(b=a.d.webkitVisibilityState);if(b&&"prerender"==b){if(c)for(b=0;b<d.length;b++)a.d.addEventListener(d[b],function(){var b=a.d.visibilityState;b||(b=a.d.webkitVisibilityState);"visible"==b&&c()});return!1}return!0};a.Y=!1;a.C=!1;a.Ta=function(){a.C=!0;a.i()};a.W=!1;a.Q=!1;a.Qa=function(c){a.marketingCloudVisitorID=c;a.Q=!0;a.i()};a.T=!1;a.N=!1;a.Ia=function(c){a.analyticsVisitorID=c;a.N=!0;a.i()};a.V=!1;a.P=!1;a.Ka=function(c){a.audienceManagerLocationHint=
c;a.P=!0;a.i()};a.U=!1;a.O=!1;a.Ja=function(c){a.audienceManagerBlob=c;a.O=!0;a.i()};a.La=function(c){a.maxDelay||(a.maxDelay=250);return a.l("_d")?(c&&setTimeout(function(){c()},a.maxDelay),!1):!0};a.X=!1;a.B=!1;a.na=function(){a.B=!0;a.i()};a.isReadyToTrack=function(){var c=!0,b=a.visitor;a.Y||a.C||(a.Ma(a.Ta)?a.C=!0:a.Y=!0);if(a.Y&&!a.C)return!1;b&&b.isAllowed()&&(a.W||a.marketingCloudVisitorID||!b.getMarketingCloudVisitorID||(a.W=!0,a.marketingCloudVisitorID=b.getMarketingCloudVisitorID([a,a.Qa]),
a.marketingCloudVisitorID&&(a.Q=!0)),a.T||a.analyticsVisitorID||!b.getAnalyticsVisitorID||(a.T=!0,a.analyticsVisitorID=b.getAnalyticsVisitorID([a,a.Ia]),a.analyticsVisitorID&&(a.N=!0)),a.V||a.audienceManagerLocationHint||!b.getAudienceManagerLocationHint||(a.V=!0,a.audienceManagerLocationHint=b.getAudienceManagerLocationHint([a,a.Ka]),a.audienceManagerLocationHint&&(a.P=!0)),a.U||a.audienceManagerBlob||!b.getAudienceManagerBlob||(a.U=!0,a.audienceManagerBlob=b.getAudienceManagerBlob([a,a.Ja]),a.audienceManagerBlob&&
(a.O=!0)),a.W&&!a.Q&&!a.marketingCloudVisitorID||a.T&&!a.N&&!a.analyticsVisitorID||a.V&&!a.P&&!a.audienceManagerLocationHint||a.U&&!a.O&&!a.audienceManagerBlob)&&(c=!1);a.X||a.B||(a.La(a.na)?a.B=!0:a.X=!0);a.X&&!a.B&&(c=!1);return c};a.k=q;a.o=0;a.callbackWhenReadyToTrack=function(c,b,d){var f;f={};f.Xa=c;f.Wa=b;f.Ua=d;a.k==q&&(a.k=[]);a.k.push(f);0==a.o&&(a.o=setInterval(a.i,100))};a.i=function(){var c;if(a.isReadyToTrack()&&(a.o&&(clearInterval(a.o),a.o=0),a.k!=q))for(;0<a.k.length;)c=a.k.shift(),
c.Wa.apply(c.Xa,c.Ua)};a.Oa=function(c){var b,d,f=q,e=q;if(!a.isReadyToTrack()){b=[];if(c!=q)for(d in f={},c)f[d]=c[d];e={};a.Ga(e,!0);b.push(f);b.push(e);a.callbackWhenReadyToTrack(a,a.track,b);return!0}return!1};a.fb=function(){var c=a.cookieRead("s_fid"),b="",d="",f;f=8;var e=4;if(!c||0>c.indexOf("-")){for(c=0;16>c;c++)f=Math.floor(Math.random()*f),b+="0123456789ABCDEF".substring(f,f+1),f=Math.floor(Math.random()*e),d+="0123456789ABCDEF".substring(f,f+1),f=e=16;c=b+"-"+d}a.cookieWrite("s_fid",
c,1)||(c=0);return c};a.t=a.track=function(c,b){var d,f=new Date,e="s"+Math.floor(f.getTime()/108E5)%10+Math.floor(1E13*Math.random()),g=f.getYear(),g="t="+a.escape(f.getDate()+"/"+f.getMonth()+"/"+(1900>g?g+1900:g)+" "+f.getHours()+":"+f.getMinutes()+":"+f.getSeconds()+" "+f.getDay()+" "+f.getTimezoneOffset());a.visitor&&(a.visitor.getAuthState&&(a.authState=a.visitor.getAuthState()),!a.supplementalDataID&&a.visitor.getSupplementalDataID&&(a.supplementalDataID=a.visitor.getSupplementalDataID("AppMeasurement:"+
a._in,a.expectSupplementalData?!1:!0)));a.l("_s");a.Oa(c)||(b&&a.M(b),c&&(d={},a.Ga(d,0),a.M(c)),a.lb()&&(a.analyticsVisitorID||a.marketingCloudVisitorID||(a.fid=a.fb()),a.qb(),a.usePlugins&&a.doPlugins&&a.doPlugins(a),a.account&&(a.abort||(a.trackOffline&&!a.timestamp&&(a.timestamp=Math.floor(f.getTime()/1E3)),f=k.location,a.pageURL||(a.pageURL=f.href?f.href:f),a.referrer||a.Ha||(a.referrer=r.document.referrer),a.Ha=1,a.referrer=a.cb(a.referrer),a.l("_g")),a.hb()&&!a.abort&&(a.ib(),g+=a.gb(),a.pb(e,
g),a.l("_t"),a.referrer=""))),c&&a.M(d,1));a.abort=a.supplementalDataID=a.timestamp=a.pageURLRest=a.linkObject=a.clickObject=a.linkURL=a.linkName=a.linkType=k.s_objectID=a.pe=a.pev1=a.pev2=a.pev3=a.e=a.lightProfileID=0};a.tl=a.trackLink=function(c,b,d,f,e){a.linkObject=c;a.linkType=b;a.linkName=d;e&&(a.j=c,a.q=e);return a.track(f)};a.trackLight=function(c,b,d,f){a.lightProfileID=c;a.lightStoreForSeconds=b;a.lightIncrementBy=d;return a.track(f)};a.clearVars=function(){var c,b;for(c=0;c<a.c.length;c++)if(b=
a.c[c],"prop"==b.substring(0,4)||"eVar"==b.substring(0,4)||"hier"==b.substring(0,4)||"list"==b.substring(0,4)||"channel"==b||"events"==b||"eventList"==b||"products"==b||"productList"==b||"purchaseID"==b||"transactionID"==b||"state"==b||"zip"==b||"campaign"==b)a[b]=void 0};a.tagContainerMarker="";a.pb=function(c,b){var d,f=a.trackingServer;d="";var e=a.dc,g="sc.",k=a.visitorNamespace;f?a.trackingServerSecure&&a.ssl&&(f=a.trackingServerSecure):(k||(k=a.account,f=k.indexOf(","),0<=f&&(k=k.substring(0,
f)),k=k.replace(/[^A-Za-z0-9]/g,"")),d||(d="2o7.net"),e=e?(""+e).toLowerCase():"d1","2o7.net"==d&&("d1"==e?e="112":"d2"==e&&(e="122"),g=""),f=k+"."+e+"."+g+d);d=a.ssl?"https://":"http://";e=a.AudienceManagement&&a.AudienceManagement.isReady();d+=f+"/b/ss/"+a.account+"/"+(a.mobile?"5.":"")+(e?"10":"1")+"/JS-"+a.version+(a.ub?"T":"")+(a.tagContainerMarker?"-"+a.tagContainerMarker:"")+"/"+c+"?AQB=1&ndh=1&pf=1&"+(e?"callback=s_c_il["+a._in+"].AudienceManagement.passData&":"")+b+"&AQE=1";a.ab(d);a.da()};
a.ab=function(c){a.g||a.jb();a.g.push(c);a.fa=a.r();a.Fa()};a.jb=function(){a.g=a.mb();a.g||(a.g=[])};a.mb=function(){var c,b;if(a.ka()){try{(b=k.localStorage.getItem(a.ia()))&&(c=k.JSON.parse(b))}catch(d){}return c}};a.ka=function(){var c=!0;a.trackOffline&&a.offlineFilename&&k.localStorage&&k.JSON||(c=!1);return c};a.wa=function(){var c=0;a.g&&(c=a.g.length);a.v&&c++;return c};a.da=function(){if(!a.v)if(a.xa=q,a.ja)a.fa>a.I&&a.Da(a.g),a.ma(500);else{var c=a.Va();if(0<c)a.ma(c);else if(c=a.ua())a.v=
1,a.ob(c),a.sb(c)}};a.ma=function(c){a.xa||(c||(c=0),a.xa=setTimeout(a.da,c))};a.Va=function(){var c;if(!a.trackOffline||0>=a.offlineThrottleDelay)return 0;c=a.r()-a.Ca;return a.offlineThrottleDelay<c?0:a.offlineThrottleDelay-c};a.ua=function(){if(0<a.g.length)return a.g.shift()};a.ob=function(c){if(a.debugTracking){var b="AppMeasurement Debug: "+c;c=c.split("&");var d;for(d=0;d<c.length;d++)b+="\n\t"+a.unescape(c[d]);a.nb(b)}};a.Pa=function(){return a.marketingCloudVisitorID||a.analyticsVisitorID};
a.S=!1;var s;try{s=JSON.parse('{"x":"y"}')}catch(x){s=null}s&&"y"==s.x?(a.S=!0,a.R=function(a){return JSON.parse(a)}):k.$&&k.$.parseJSON?(a.R=function(a){return k.$.parseJSON(a)},a.S=!0):a.R=function(){return null};a.sb=function(c){var b,d,f;a.Pa()&&2047<c.length&&("undefined"!=typeof XMLHttpRequest&&(b=new XMLHttpRequest,"withCredentials"in b?d=1:b=0),b||"undefined"==typeof XDomainRequest||(b=new XDomainRequest,d=2),b&&a.AudienceManagement&&a.AudienceManagement.isReady()&&(a.S?b.pa=!0:b=0));!b&&
a.kb&&(c=c.substring(0,2047));!b&&a.d.createElement&&a.AudienceManagement&&a.AudienceManagement.isReady()&&(b=a.d.createElement("SCRIPT"))&&"async"in b&&((f=(f=a.d.getElementsByTagName("HEAD"))&&f[0]?f[0]:a.d.body)?(b.type="text/javascript",b.setAttribute("async","async"),d=3):b=0);b||(b=new Image,b.alt="");b.ra=function(){try{a.la&&(clearTimeout(a.la),a.la=0),b.timeout&&(clearTimeout(b.timeout),b.timeout=0)}catch(c){}};b.onload=b.tb=function(){b.ra();a.$a();a.Z();a.v=0;a.da();if(b.pa){b.pa=!1;try{var c=
a.R(b.responseText);AudienceManagement.passData(c)}catch(d){}}};b.onabort=b.onerror=b.bb=function(){b.ra();(a.trackOffline||a.ja)&&a.v&&a.g.unshift(a.Za);a.v=0;a.fa>a.I&&a.Da(a.g);a.Z();a.ma(500)};b.onreadystatechange=function(){4==b.readyState&&(200==b.status?b.tb():b.bb())};a.Ca=a.r();if(1==d||2==d){var e=c.indexOf("?");f=c.substring(0,e);e=c.substring(e+1);e=e.replace(/&callback=[a-zA-Z0-9_.\[\]]+/,"");1==d?(b.open("POST",f,!0),b.send(e)):2==d&&(b.open("POST",f),b.send(e))}else if(b.src=c,3==d){if(a.Aa)try{f.removeChild(a.Aa)}catch(g){}f.firstChild?
f.insertBefore(b,f.firstChild):f.appendChild(b);a.Aa=a.Ya}b.abort&&(a.la=setTimeout(b.abort,5E3));a.Za=c;a.Ya=k["s_i_"+a.replace(a.account,",","_")]=b;if(a.useForcedLinkTracking&&a.D||a.q)a.forcedLinkTrackingTimeout||(a.forcedLinkTrackingTimeout=250),a.aa=setTimeout(a.Z,a.forcedLinkTrackingTimeout)};a.$a=function(){if(a.ka()&&!(a.Ba>a.I))try{k.localStorage.removeItem(a.ia()),a.Ba=a.r()}catch(c){}};a.Da=function(c){if(a.ka()){a.Fa();try{k.localStorage.setItem(a.ia(),k.JSON.stringify(c)),a.I=a.r()}catch(b){}}};
a.Fa=function(){if(a.trackOffline){if(!a.offlineLimit||0>=a.offlineLimit)a.offlineLimit=10;for(;a.g.length>a.offlineLimit;)a.ua()}};a.forceOffline=function(){a.ja=!0};a.forceOnline=function(){a.ja=!1};a.ia=function(){return a.offlineFilename+"-"+a.visitorNamespace+a.account};a.r=function(){return(new Date).getTime()};a.ya=function(a){a=a.toLowerCase();return 0!=a.indexOf("#")&&0!=a.indexOf("about:")&&0!=a.indexOf("opera:")&&0!=a.indexOf("javascript:")?!0:!1};a.setTagContainer=function(c){var b,d,
f;a.ub=c;for(b=0;b<a._il.length;b++)if((d=a._il[b])&&"s_l"==d._c&&d.tagContainerName==c){a.M(d);if(d.lmq)for(b=0;b<d.lmq.length;b++)f=d.lmq[b],a.loadModule(f.n);if(d.ml)for(f in d.ml)if(a[f])for(b in c=a[f],f=d.ml[f],f)!Object.prototype[b]&&("function"!=typeof f[b]||0>(""+f[b]).indexOf("s_c_il"))&&(c[b]=f[b]);if(d.mmq)for(b=0;b<d.mmq.length;b++)f=d.mmq[b],a[f.m]&&(c=a[f.m],c[f.f]&&"function"==typeof c[f.f]&&(f.a?c[f.f].apply(c,f.a):c[f.f].apply(c)));if(d.tq)for(b=0;b<d.tq.length;b++)a.track(d.tq[b]);
d.s=a;break}};a.Util={urlEncode:a.escape,urlDecode:a.unescape,cookieRead:a.cookieRead,cookieWrite:a.cookieWrite,getQueryParam:function(c,b,d){var f;b||(b=a.pageURL?a.pageURL:k.location);d||(d="&");return c&&b&&(b=""+b,f=b.indexOf("?"),0<=f&&(b=d+b.substring(f+1)+d,f=b.indexOf(d+c+"="),0<=f&&(b=b.substring(f+d.length+c.length+1),f=b.indexOf(d),0<=f&&(b=b.substring(0,f)),0<b.length)))?a.unescape(b):""}};a.A="supplementalDataID timestamp dynamicVariablePrefix visitorID marketingCloudVisitorID analyticsVisitorID audienceManagerLocationHint authState fid vmk visitorMigrationKey visitorMigrationServer visitorMigrationServerSecure charSet visitorNamespace cookieDomainPeriods fpCookieDomainPeriods cookieLifetime pageName pageURL referrer contextData currencyCode lightProfileID lightStoreForSeconds lightIncrementBy retrieveLightProfiles deleteLightProfiles retrieveLightData pe pev1 pev2 pev3 pageURLRest".split(" ");
a.c=a.A.concat("purchaseID variableProvider channel server pageType transactionID campaign state zip events events2 products audienceManagerBlob tnt".split(" "));a.ga="timestamp charSet visitorNamespace cookieDomainPeriods cookieLifetime contextData lightProfileID lightStoreForSeconds lightIncrementBy".split(" ");a.J=a.ga.slice(0);a.oa="account allAccounts debugTracking visitor trackOffline offlineLimit offlineThrottleDelay offlineFilename usePlugins doPlugins configURL visitorSampling visitorSamplingGroup linkObject clickObject linkURL linkName linkType trackDownloadLinks trackExternalLinks trackClickMap trackInlineStats linkLeaveQueryString linkTrackVars linkTrackEvents linkDownloadFileTypes linkExternalFilters linkInternalFilters useForcedLinkTracking forcedLinkTrackingTimeout trackingServer trackingServerSecure ssl abort mobile dc lightTrackVars maxDelay expectSupplementalData AudienceManagement".split(" ");
for(n=0;250>=n;n++)76>n&&(a.c.push("prop"+n),a.J.push("prop"+n)),a.c.push("eVar"+n),a.J.push("eVar"+n),6>n&&a.c.push("hier"+n),4>n&&a.c.push("list"+n);n="latitude longitude resolution colorDepth javascriptVersion javaEnabled cookiesEnabled browserWidth browserHeight connectionType homepage".split(" ");a.c=a.c.concat(n);a.A=a.A.concat(n);a.ssl=0<=k.location.protocol.toLowerCase().indexOf("https");a.charSet="UTF-8";a.contextData={};a.offlineThrottleDelay=0;a.offlineFilename="AppMeasurement.offline";
a.Ca=0;a.fa=0;a.I=0;a.Ba=0;a.linkDownloadFileTypes="exe,zip,wav,mp3,mov,mpg,avi,wmv,pdf,doc,docx,xls,xlsx,ppt,pptx";a.w=k;a.d=k.document;try{a.kb="Microsoft Internet Explorer"==navigator.appName}catch(y){}a.Z=function(){a.aa&&(k.clearTimeout(a.aa),a.aa=q);a.j&&a.D&&a.j.dispatchEvent(a.D);a.q&&("function"==typeof a.q?a.q():a.j&&a.j.href&&(a.d.location=a.j.href));a.j=a.D=a.q=0};a.Ea=function(){a.b=a.d.body;a.b?(a.p=function(c){var b,d,f,e,g;if(!(a.d&&a.d.getElementById("cppXYctnr")||c&&c["s_fe_"+a._in])){if(a.qa)if(a.useForcedLinkTracking)a.b.removeEventListener("click",
a.p,!1);else{a.b.removeEventListener("click",a.p,!0);a.qa=a.useForcedLinkTracking=0;return}else a.useForcedLinkTracking=0;a.clickObject=c.srcElement?c.srcElement:c.target;try{if(!a.clickObject||a.H&&a.H==a.clickObject||!(a.clickObject.tagName||a.clickObject.parentElement||a.clickObject.parentNode))a.clickObject=0;else{var m=a.H=a.clickObject;a.ea&&(clearTimeout(a.ea),a.ea=0);a.ea=setTimeout(function(){a.H==m&&(a.H=0)},1E4);f=a.wa();a.track();if(f<a.wa()&&a.useForcedLinkTracking&&c.target){for(e=c.target;e&&
e!=a.b&&"A"!=e.tagName.toUpperCase()&&"AREA"!=e.tagName.toUpperCase();)e=e.parentNode;if(e&&(g=e.href,a.ya(g)||(g=0),d=e.target,c.target.dispatchEvent&&g&&(!d||"_self"==d||"_top"==d||"_parent"==d||k.name&&d==k.name))){try{b=a.d.createEvent("MouseEvents")}catch(n){b=new k.MouseEvent}if(b){try{b.initMouseEvent("click",c.bubbles,c.cancelable,c.view,c.detail,c.screenX,c.screenY,c.clientX,c.clientY,c.ctrlKey,c.altKey,c.shiftKey,c.metaKey,c.button,c.relatedTarget)}catch(q){b=0}b&&(b["s_fe_"+a._in]=b.s_fe=
1,c.stopPropagation(),c.stopImmediatePropagation&&c.stopImmediatePropagation(),c.preventDefault(),a.j=c.target,a.D=b)}}}}}catch(r){a.clickObject=0}}},a.b&&a.b.attachEvent?a.b.attachEvent("onclick",a.p):a.b&&a.b.addEventListener&&(navigator&&(0<=navigator.userAgent.indexOf("WebKit")&&a.d.createEvent||0<=navigator.userAgent.indexOf("Firefox/2")&&k.MouseEvent)&&(a.qa=1,a.useForcedLinkTracking=1,a.b.addEventListener("click",a.p,!0)),a.b.addEventListener("click",a.p,!1))):setTimeout(a.Ea,30)};a.Ea()}
function s_gi(a){var k,q=window.s_c_il,r,n,t=a.split(","),u,s,x=0;if(q)for(r=0;!x&&r<q.length;){k=q[r];if("s_c"==k._c&&(k.account||k.oun))if(k.account&&k.account==a)x=1;else for(n=k.account?k.account:k.oun,n=k.allAccounts?k.allAccounts:n.split(","),u=0;u<t.length;u++)for(s=0;s<n.length;s++)t[u]==n[s]&&(x=1);r++}x||(k=new AppMeasurement);k.setAccount?k.setAccount(a):k.sa&&k.sa(a);return k}AppMeasurement.getInstance=s_gi;window.s_objectID||(window.s_objectID=0);
function s_pgicq(){var a=window,k=a.s_giq,q,r,n;if(k)for(q=0;q<k.length;q++)r=k[q],n=s_gi(r.oun),n.setAccount(r.un),n.setTagContainer(r.tagContainerName);a.s_giq=0}s_pgicq();

/* execute */
if ( 1 == kaspersky['execute'] ) {
    s.t()
}