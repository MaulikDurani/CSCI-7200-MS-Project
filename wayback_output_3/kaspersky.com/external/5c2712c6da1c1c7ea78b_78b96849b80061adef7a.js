/*! Copyright ? 2015, 2016, Oracle and/or its affiliates. All rights reserved. */
/*! mmapi v1.8 */
/*v1.8.19.6045*/
/*Please do not modify this file except configuration section at the bottom.*/
(function(a,G){function K(b){this.enableUtility=function(a){var d=b.getParam("un",b.baseStorage.storeStrategy.persistent)||"";(new RegExp("(^|,)"+a+"($|,)")).test(d)||(d=d.split(","),d.push(a),b.setParam("un",d.join(",").replace(/(^,)|(,$)/g,""),b.baseStorage.storeStrategy.persistent));return this};this.disableUtility=function(a){var d=b.getParam("un",b.baseStorage.storeStrategy.persistent)||"";(new RegExp("(^|,)"+a+"($|,)")).test(d)&&(d=d.replace(new RegExp("(^|,)"+a+"($|,)","gi"),",").replace(/(^,)|(,$)/g,
""),b.setParam("un",d,b.baseStorage.storeStrategy.persistent));return this};this.enable=function(){b.enable();return this};this.disable=function(){b.disable();return this};this.getConfig=function(){return{storageType:b.storageType,cprefix:b.cprefix,domain:b.domain,baseContentUrl:b.baseContentUrl,cookie_domain:b.cookie_domain,srv:b.srv,async:b.async,beforeInit:b.beforeInit,beforeRequest:b.beforeRequest,afterResponse:b.afterResponse,afterResponseExecution:b.afterResponseExecution}}}function R(b){var a=
this,d=b.domain,v=encodeURIComponent,y=decodeURIComponent;a.set=function(a,b,n,p){p||(b=v(b));a=v(a)+"="+b+";domain="+d+";path=/";n?(b=new Date,b.setTime(b.getTime()+864E5*n),n=";expires="+b.toGMTString()):n="";document.cookie=a+n;return this};a.remove=function(b){a.set(b,"",-1);return this};a.get=function(b,a){var d=new RegExp("(?:^|; )"+v(b).replace(/([.$?*|{}()\[\]\\\/+^])/g,"\\$1")+"=([^;]+)"),d=(document.cookie.match(d)||[,""])[1];return a?d:y(d)}}function V(b){function m(b){for(var a={},d="",
h=0,f;f=B.getItem(b+h++);)d+=f;"cookie"==p&&(d=decodeURIComponent(d));try{a=JSON.parse(d)}catch(n){}return a}function d(){u=m(H);n=m(I);D&&"cookie"!==p&&(r.set(w+"store.s","s"),D=!1,n={});var b=(new Date).getTime(),a=u[q],d;for(d in a)a.hasOwnProperty(d)&&z(a[d]).e<=b&&delete a[d];y();u[q]=u[q]||{};n[q]=n[q]||{}}function v(b,a,d){a=JSON.stringify(a);var h="{}"===a,f=0;for("cookie"==p&&(a=encodeURIComponent(a));B.getItem(b+f);)B.removeItem(b+f++);if(!h)for(f=0;h=a.substr(3E3*f,3E3);)B.setItem(b+f++,
h,d)}function y(){v(H,u);v(I,n,0)}function z(a){var b=a.indexOf("|");return{v:JSON.parse(a.substring(b+1,a.length)),e:a.substring(0,b)}}if(!/^(cookie)$/.test(b.type))throw"(mm module: storage) Invalid storage type: "+b.type;var u,n,p=b.type||"cookie",w=b.cprefix+".",H=w+"store.p.",I=w+"store.s.",r=new R({domain:b.domain}),q=b.namespace||"def",D=!r.get(w+"store.s"),B="local"===p&&a.localStorage?a.localStorage:"session"===p&&a.sessionStorage?a.sessionStorage:{setItem:function(a,b,d){r.set(a,b,d==G?
365:d,!0)},getItem:function(a){return r.get(a,!0)},removeItem:function(a){r.remove(a)}};this.get=function(a){d();var b=u[q],p=n[q],h={},f;for(f in b)b.hasOwnProperty(f)&&(h[f]=b[f]);for(f in p)p.hasOwnProperty(f)&&(h[f]=p[f]);if(!a){a={};for(var m in h)h.hasOwnProperty(m)&&(a[m]=z(h[m]).v);return a}return(h[a]?z(h[a]):0).v};this.set=function(a,b,p){d();var h=u[q],f=n[q];delete h[a];delete f[a];null!==b&&b!==G&&(p?(f=new Date,f.setTime(f.getTime()+864E5*p),b=f.getTime()+"|"+JSON.stringify(b),h[a]=
b):f[a]="0|"+JSON.stringify(b));y();return this};this.removeAll=function(){d();u[q]={};n[q]={};y();return this};this.testStorage=function(){var a=(""+Math.random()).substring(0,5);r.set(w+"tst",a,10);a=r.get(w+"tst",!0)===a?1:0;r.remove(w+"tst");return a};d()}function M(b){function m(c,e){return c.hasOwnProperty(e)&&"string"===typeof c[e]}function d(c,e,a){try{"function"===typeof c&&c.apply(e,a)}catch(b){N&&N.log(b)}}function v(c,e){if(A[c])for(var a=A[c].length-1;0<=a;a--)A[c][a].call({},e)}function y(c){E=
"boolean"===typeof c?c:!1}function z(c){if(E){var e=document.getElementsByTagName("head")[0];e.insertBefore(c,e.lastChild)}else document.write(c.outerHTML||(new XMLSerializer).serializeToString(c))}function u(c,e){var a=document.createElement("script");a.type="text/javascript";a.id=e;a.src=c;return a}function n(c){if("object"!==typeof c)return c;if(c.constructor===Array)return c.join(";");var e=[],a;for(a in c)if(c.hasOwnProperty(a))if(c[a].constructor===Array)for(var b in c[a])c[a].hasOwnProperty(b)&&
e.push(a+"="+c[a][b]);else e.push(a+"="+encodeURIComponent(c[a]));return e.join(";")}function p(c){c=c?B(c):{};var a={};"string"===typeof c["mm-dlp-api"]&&(a.fv={ref:c["original-ref"].substring(0,256),url:c["original-url"].substring(0,1024)},a.origin=/http(s)?:\/\/.*?([^/]|$)+/.exec(a.fv.url)[0]);for(var b in c){var k=c[b];c.hasOwnProperty(b)&&"mmcore."===b.substring(0,7)&&(a[b.substring(7)]=k)}return a}function w(){var c="mmRequestCallbacks["+F+"]",e={},x=a.screen;e.fv={dmn:b.domain,ref:document.referrer.substring(0,
256),url:location.href.substring(0,1024),scrw:x.width,scrh:x.height,clrd:x.colorDepth,cok:t[l.persistent].testStorage()};e.lver="1.8";e.jsncl=c;e.ri=F;e.lto=-(new Date).getTimezoneOffset();return e}function H(c,e){var x=c&&c.Packages||[],k=x.length;if(0<k){a.mmInitCallback=function(b){b(g,c,{skipResponseProcessing:!0,skipPersistentData:!0,useLoaderStorage:!0,debug:W});0===--k&&(e(),a.mmInitCallback=G)};for(var d=0;d<x.length;d++){var X=u(0===x[d].indexOf("//")?x[d]:b.baseContentUrl+x[d],"mmpack."+
d);z(X)}}else e()}function I(c){c=document.getElementById(c);c.parentNode?c.parentNode.removeChild(c):c&&c.removeAttribute("src")}function r(c,e,b){c=(S[c-1]=e)&&e.PersistData||[];for(var k=c.length;k--;)g.setParam(c[k].Name,c[k].Value,l.persistent,c[k].Expiration);if(m(e,"mmcoreResponse")&&a.hasOwnProperty("mmcore"))try{Function(e.mmcoreResponse).call(a)}catch(d){N.log(d)}v("response",e);b(!!e);v("responseExecuted",e)}function q(c,e){var b=u(c,"mmrequest."+F);(function(c,e){a.mmRequestCallbacks[c]=
function(d){I(b.id);1===c?H(d,function(){r(c,d,e);E=!0;var b=p(document.location.search).origin;b&&a.parent&&a.parent.postMessage&&a.parent.postMessage(JSON.stringify({hash:"unhide",command:"unhide",data:{}}),b)}):r(c,d,e);delete a.mmRequestCallbacks[c]}})(F,e);b.setAttribute("onerror","window['mmRequestCallbacks']["+F+"](false);");z(b);F++}function D(){var c={};return{get:function(a){return a?c[a]:c},set:function(a,b){c[a]=b},removeAll:function(){c={}}}}function B(c){c=c.split(/\?|&/);for(var a=
{},b,k,d=0;d<c.length;d++)if(c[d]){b=c[d].split("=");try{k=decodeURIComponent(b[1]||"")}catch(g){k=b[1]||""}a[b[0]]=k}return a}function K(c){function a(c,e,g){var f,l;if(f=d[c]){b[c]=e;f=f.split(/;/);for(var h=0;h<f.length;h++)l=f[h].split("="),(c=l[0].replace(/^\s+|\s+$/gm,""))&&g(e,c,l[1]||"")}}var b={},d=B(c);J||(b.pageid=d.pageid);b.jsver=d.jsver;a("uv",{},function(c,a,b){c.hasOwnProperty(a)||(c[a]=[]);c[a].push(b)});a("uat",{},function(c,a,b){c[a]=decodeURIComponent(b)});a("ids",{},function(c,
a,b){b&&(c[a]=decodeURIComponent(b))});a("rul",[],function(c,a,b){c.push(a)});return b}function M(){if(a.hasOwnProperty("mmcore")){var c=a.mmcore;c.server=b.srv;g.CGRequestInternal=g.CGRequest;g.CGRequest=function(a,b){J=!0;O=a;P=b;c.CGRequest()};var e=c._Tag;c._Tag=function(a){if(-1==a.indexOf(b.srv))e.apply(c,arguments);else{c._Clear.call(c);var d=g.mergeParams(P,K(a));T=E;J||(E=c._async);g.CGRequestInternal(O,d);E=T;P=O=G;J=!1}};var d=c.SetCookie;c.SetCookie=function(a){/^(mmid|pd|srv)$/.test(a)||
d.apply(c,arguments)}}}function L(c){return c||a.location.hostname.replace(/^www\./i,"")}function h(c,a,b){var d="";0<a.length&&"."!=a.substring(a.length-1)&&(d=".");a=a+d+b;d=c.get(a);"string"===typeof d&&d&&(g.setParam(b,d,l.persistent,365),c.remove(a))}function f(c){var b;b=a.hasOwnProperty("mmcore")&&a.mmcore.cookie_domain?a.mmcore.cookie_domain:m(c,"mmcoreCookieDomain")?c.mmcoreCookieDomain:c.cookie_domain;c=a.hasOwnProperty("mmcore")&&a.mmcore.cprefix?a.mmcore.cprefix:m(c,"mmcoreCprefix")?c.mmcoreCprefix:
c.cprefix+".";b=new R({domain:L(b)});h(b,c,"pd");h(b,c,"srv");h(b,"","mmid")}function Q(c){var a=g.getParam,b=function(c,a,b,d){g.setParam(c,a,"undefined"===typeof b?1:b,d)};d(c.beforeInit,{},[a,b,{getParam:a,setParam:b,disable:function(){C[l.page].set("disabled",1)},setAsync:y}]);U()||(g.on("request",function(){d(c.beforeRequest,{},[a,b])}),g.on("response",function(k){d(c.afterResponse,{},[a,b,k])}),g.on("responseExecuted",function(k){d(c.afterResponseExecution,{},[a,b,k])}))}function Y(c){a.mmcoreInitCallback=
function(b){f(c);M();g.CGRequest(function(){"function"===typeof b&&b.apply(a.mmcore,arguments)},{});delete a.mmcoreInitCallback};"local"!==c.mmcoreUrl&&z(u(c.mmcoreUrl,"mmcoreIntegration"))}function U(){return 1==C[l.persistent].get("disabled")||1==C[l.page].get("disabled")}this.version="1.8";var g=this,S=[],F=1,E=!1,A={},W={},t=[],C=[],l={persistent:0,deferredRequest:1,request:2,page:3},O,P,T,J=!1;this.baseStorage=function(c){return new V({type:b.storageType,namespace:c,domain:L(b.cookie_domain),
cprefix:b.cprefix})};this.baseStorage.storeStrategy=l;this.mergeParams=function(c,a){c="undefined"===typeof c?{}:c;a="undefined"===typeof a?{}:a;if("object"!==typeof a)return a;var b={},d;if("object"===typeof c)for(d in c)c.hasOwnProperty(d)&&(b[d]=c[d]);for(d in a)a.hasOwnProperty(d)&&(b[d]=b[d]?b[d].constructor===Array&&a[d].constructor===Array?b[d].concat(a[d]):g.mergeParams(b[d],a[d]):a[d]);return b};this.CGRequest=function(c,d){c=c||function(){};d=d||{};a.mmRequestCallbacks=a.mmRequestCallbacks||
{};v("request");var f=g.mergeParams(w(),g.mergeParams(g.mergeParams(t[l.persistent].get(),g.mergeParams(t[l.deferredRequest].get(),g.mergeParams(t[l.page].get(),t[l.request].get()))),p(location.search))),k=[],h=b.srv,f=g.mergeParams(f,d),m;for(m in f)f.hasOwnProperty(m)&&k.push(encodeURIComponent(m)+"="+encodeURIComponent(n(f[m])));t[l.deferredRequest].removeAll();t[l.request].removeAll();q(h+k.join("&"),c);return this};this.getResponses=function(){return S};this.setParam=function(a,b,d,f){t[d].set(a,
b,f);return this};this.getParam=function(a,b){return t[b].get(a)};this.removeParam=function(a,b){t[b].set(a,null,-1);return this};this.on=function(a,b){A[a]&&A[a].push(b);return g};this.disable=function(){C[l.persistent].set("disabled",1,0);return this};this.enable=function(){C[l.persistent].set("disabled",null,-1);return this};(function(b){function d(){Q(b);U()||(m(b,"mmcoreUrl")&&b.mmcoreUrl?Y(b):(f(b),g.CGRequest(G,{})))}for(var h in b)b.hasOwnProperty(h)&&(g[h]=b[h]);var k=p(document.location.search);
if(1!=k.disabled){g.calcCookieDomain=L(g.cookie_domain);y(b.async);C[l.persistent]=g.baseStorage("ls");C[l.page]=D();t[l.persistent]=g.baseStorage("mmparams.p");t[l.deferredRequest]=g.baseStorage("mmparams.d");t[l.request]=D();t[l.page]=D();A.request=[];A.response=[];A.responseExecuted=[];h=p(document.referrer).pruh;var k=k.pruh,n=a.mmpruh,q=g.getParam("pruh",0),r=(h?h+",":"")+(k?k+",":"")+(n?n+",":"")+(q?q:"");r?(a.mmInitCallback=function(a){a(g,r,d)},z(u(b.baseContentUrl+"utils/pruh.js","MM.PRUH"))):
d()}})(b);return this}if(!a.mmsystem){var N=a.console||{log:function(){},error:function(){}},Q=new M({
 storageType:'cookie',
 cprefix:'mmapi',
 domain:'kaspersky.com',
 baseContentUrl:'//service.maxymiser.net/platform/eu/api/',
 cookie_domain:'.kaspersky.com',
 srv:'//service.maxymiser.net/cg/v5/?',
 async:false,
 mmcoreUrl:'',
 mmcoreCookieDomain:'',
 mmcoreCprefix:'',
beforeInit: function(getParam, setParam) {
        /* Cross-domain data restore from window.name */
        function restoreVisitorIdFromWindow() {
            var key, crossDomainData;
            if (window.JSON && window.JSON.stringify && window.JSON.parse) {
                window.name = window.name.replace(/\|\*mm(.*)mm\*\|/,
                    function(matchedString, capturedData) {
                        crossDomainData = JSON.parse(capturedData);
                        for (key in crossDomainData) {
                            if (crossDomainData.hasOwnProperty(key)) {
                                setParam(key, crossDomainData[key],
                                    0);
                            }
                        }
                        return '';
                    });
            }
        }
        restoreVisitorIdFromWindow();
    },
    beforeRequest: function(getParam, setParam) { /* custom code placeholder */ },
    afterResponse: function(getParam, setParam, genInfo) {
        /* Cross-domain data capture to window.name */
        function captureVisitorIdToWindow(crossDomainParams) {
            var i, cgParamName, cgParamValue,
                crossDomainData = {},
                hasCrossDomainParams = false;
            if (window.JSON && window.JSON.stringify && window.JSON.parse) {
                for (i = crossDomainParams.length; i--;) {
                    cgParamName = crossDomainParams[i];
                    cgParamValue = getParam(cgParamName, 0);
                    if (typeof cgParamValue === 'undefined' ||
                        cgParamValue === 'undefined') {
                        // nothing to save
                    } else {
                        hasCrossDomainParams = true;
                        crossDomainData[cgParamName] = cgParamValue;
                    }
                }
                if (hasCrossDomainParams) {
                    window.name = window.name.replace(
                        /\|\*mm(.*)mm\*\|/, '') + ('|*mm' + JSON.stringify(
                        crossDomainData) + 'mm*|');
                }
            }
        }
        captureVisitorIdToWindow(['pd', 'mmid', 'srv']);
    },
    afterResponseExecution: function(getParam, setParam, genInfo) { /* custom code placeholder */ }
});a.mmsystem=new K(Q)}})(window);
