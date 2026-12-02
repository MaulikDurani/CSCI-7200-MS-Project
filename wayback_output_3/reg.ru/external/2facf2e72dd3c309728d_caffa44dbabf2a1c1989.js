function stopEvent(e){return e&&(e.preventDefault?(e.preventDefault(),e.stopPropagation()):(e.returnValue=!1,e.cancelBubble=!0)),!1}function alert_animate(e,n,t,o){
null==document.getElementById(e)&&t&&n.after('<span class="red new_red" id="'+e+'">'+t+"</span>"),n.addClass("error").animate({borderBottomColor:"#E4E4E4",
borderLeftColor:"#E4E4E4",borderRightColor:"#E4E4E4",borderTopColor:"#E4E4E4"},o)}function extPopUp(Url,Width,Height){day=new Date,id=day.getTime(),eval("page"+id+" = window.open(Url, '"+id+"', 'toolbar=1,scrollbars=1,location=1,statusbar=1,menubar=1,resizable=1,width=Width,height=Height');");
}function extPopUpIE(Url){day=new Date,id=day.getTime(),eval("page"+id+" = window.open(Url, '"+id+"', 'toolbar=1,scrollbars=1,location=1,statusbar=1,menubar=1,resizable=1');");
}function changeall_selections(e,n,t){for(var o=0,a=n.length,i=0;i<e.elements.length;i++){var r=e.elements[i],d=r.name.substring(0,a);if(d==n&&!r.disabled)if(o++,
t>=o||!e.select_all.checked)r.checked=e.select_all.checked;else if(o==t+1)return void alert("Выделено только "+t+" позиций! Массовая операция невозможна для более чем "+t+" элементов.");
}}function gotoifconf(e,n){confirm(e)&&(location.href=n)}function gotoifconf_glamor(e,n){window.glamor_confirm?glamor_confirm(e,{ok:function(){location.href=n;
}}):gotoifconf(e,n)}function validate_regform_domains_count(e,n,t){var o=!1,a=!0,i=$("#"+e).val(),r="";return 0==i.replace(/[ ,;]/g,"").length?r=ru?"Пожалуйста, введите хотя бы одно имя домена для проверки.":"Please enter at least one domain name to check.":i.split(/[\s;,]+/).length>n&&(r="С помощью этой формы можно проверить не более "+n+" доменов одновременно.",
r+=t?"<br />Рекомендуем Вам разбить список на несколько блоков и проверять их последовательно.":'<br />Чтобы одновременно проверить больше доменов, используйте сервис &laquo;<a href="/domain/new/bulk" class="b-link">Регистрация доменов списком</a>&raquo;.'),
""!=r?(alert(r),!1):!0}function capitalize_first_letter(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function bind_default_value_for_input(e,n){
$(document).ready(function(){n||(n=$(e).val()),$(e).focus(function(){$(this).click()}),$(e).click(function(){$(this).val()==n&&$(this).val("")}),$(e).blur(function(){
""==$(this).val()&&$(this).val(n)})})}function check_email(e){return/^[0-9a-z_+\-\.]+\@([0-9a-zа-яё\-_]+\.)+[a-zа-яё]{2,}$/i.test(e)}function check_dname(e){
return/^(([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,8})$/i.test(e)}function check_not_idn_dname(e){return/xn\-\-/i.test(e)?0:/^(([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,8})$/i.test(e);
}function check_dnames(e){return/^((\*\.){0,1}([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,8})$/i.test(e)}function check_not_idn_dnames(e){
return/xn\-\-/i.test(e)?0:/^((\*\.){0,1}([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,8)}$/i.test(e)}function format_sum_to_triad(e){return(e+"").replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g,"$1 ");
}function format_sum_to_number(e){return parseFloat(e.replace(/(-?)(?:[^\d,\.]+|([\d,\.]+))/g,"$1$2").replace(",",".")).toFixed(2)}function url_param(e){
var n=new RegExp("[\\?&]"+e+"=([^&#]*)").exec(window.location.href);return n?n[1]:0}function truncate_domain_middle(e,n){"undefined"==typeof n&&(n=8);var t=new RegExp("(^\\S{%i})\\S{2,}([^\\.\\s]{%i})(\\.\\S+)".replace(/%i/g,n)),o=e.match(t);
if(null===o)return e;var a=o[1],i=o[2]+o[3],r=i.length-n-1;return r>0&&(i=o[2].substr(r)+o[3]),a+"&hellip;"+i}function set_force_refresh_page(){return $('#new_messages_refresh_form input[name="force_refresh"]').attr("value",1),
!0}function submit_message(e,n,t,o,a,i,r,d){return $(document).ready(function(){var s=0,c=!1;if(c&&console.log("messages_div_id: "+e),d)$.ajax({url:"/user/process_message?id="+d+"&status="+n+"&process_result="+t,
async:!1,dataType:"json",success:function(e){if("ok"==e.result);else{if("redirect"!=e.result)return alert("Ошибка при обращении к  БД"),!1;window.location=e.redirect;
}}}),s=1;else{var l=$("#terms_accepted_"+a);if(!l.attr("checked")&&"accepted"==t&&!i)return alert("Вы должны согласиться с условиями Договора-Оферты!"),
!1;var f=$(e+' input[type=checkbox]:not([name="select_all"])').length;c&&console.log("ALL CHECKBOX NUM:"+f);var u=$(e+' input[type=checkbox]:checked:not([name="select_all"])');
c&&console.log("all cheked_num: "+u.length);var m=$(e+' input:enabled[type=checkbox]:checked:not([name="select_all"])');if(c&&console.log("enabled cheked_num: "+m.length),
!m.length&&"delayed"!=n)return alert("Вы должны выбрать как минимум 1 домен!"),!1;var A=[];if("delayed"!=n)m.attr("disabled","disabled").each(function(){
var e=$(this).attr("name");e&&A.push(e)});else{var g=$(e+' input[type=checkbox]:enabled:not([name="select_all"])');g.each(function(){var e=$(this).attr("name");
e&&A.push(e)}),s=1}A.length>0&&$.ajax({url:"/user/process_messages?ids="+A.join(" ")+"&status="+n+"&process_result="+t,async:!1,dataType:"json",success:function(e){
if("ok"==e.result);else{if("redirect"!=e.result)return alert("Ошибка при обращении к  БД"),!1;window.location=e.redirect}}});var h=$(e+' input[type=checkbox]:disabled:not([name="select_all"])');
c&&alert("disabled: "+h.length)}(s||u.length==h.length&&h.length==f)&&($(o+a).remove(),show_layer_number=a-1,show_layer_number<1?r?$(r).show():1==$('#new_messages_refresh_form input[name="force_refresh"]').attr("value")&&document.refresh_page.submit():$(o+show_layer_number).show());
}),!0}!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{
var n;n="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this,n.Raven=e()}}(function(){var e,n,t;return function o(e,n,t){
function a(r,d){if(!n[r]){if(!e[r]){var s="function"==typeof require&&require;if(!d&&s)return s(r,!0);if(i)return i(r,!0);var c=new Error("Cannot find module '"+r+"'");
throw c.code="MODULE_NOT_FOUND",c}var l=n[r]={exports:{}};e[r][0].call(l.exports,function(n){var t=e[r][1][n];return a(t?t:n)},l,l.exports,o,e,n,t)}return n[r].exports;
}for(var i="function"==typeof require&&require,r=0;r<t.length;r++)a(t[r]);return a}({1:[function(e,n,t){"use strict";function o(e){this.name="RavenConfigError",
this.message=e}o.prototype=new Error,o.prototype.constructor=o,n.exports=o},{}],2:[function(e,n,t){"use strict";var o=function(e,n,t){var o=e[n],a=e;if(n in e){
var i="warn"===n?"warning":n;e[n]=function(){var e=[].slice.call(arguments),n=""+e.join(" "),r={level:i,logger:"console",extra:{arguments:e}};t&&t(n,r),
o&&Function.prototype.apply.call(o,a,e)}}};n.exports={wrapMethod:o}},{}],3:[function(e,n,t){"use strict";function o(){return+new Date}function a(){this._hasJSON=!("object"!=typeof JSON||!JSON.stringify),
this._hasDocument="undefined"!=typeof document,this._lastCapturedException=null,this._lastEventId=null,this._globalServer=null,this._globalKey=null,this._globalProject=null,
this._globalContext={},this._globalOptions={logger:"javascript",ignoreErrors:[],ignoreUrls:[],whitelistUrls:[],includePaths:[],crossOrigin:"anonymous",
collectWindowErrors:!0,maxMessageLength:0,stackTraceLimit:50},this._ignoreOnError=0,this._isRavenInstalled=!1,this._originalErrorStackTraceLimit=Error.stackTraceLimit,
this._originalConsole=window.console||{},this._originalConsoleMethods={},this._plugins=[],this._startTime=o(),this._wrappedBuiltIns=[],this._breadcrumbs=[],
this._breadcrumbLimit=20,this._lastCapturedEvent=null,this._keypressTimeout,this._location=window.location,this._lastHref=this._location&&this._location.href;
for(var e in this._originalConsole)this._originalConsoleMethods[e]=this._originalConsole[e]}var i=e(6),r=e(1),d=e(5),s=d.isFunction,c=d.isUndefined,l=d.isError,f=d.isEmptyObject,u=d.hasKey,m=d.joinRegExp,A=d.each,g=d.objectMerge,h=d.truncate,w=d.urlencode,p=d.uuid4,v=d.htmlTreeAsString,S=d.parseUrl,y=d.isString,E=e(2).wrapMethod,N="source protocol user pass host port path".split(" "),B=/^(?:(\w+):)?\/\/(?:(\w+)(:\w+)?@)?([\w\.-]+)(?::(\d+))?(\/.*)/;
a.prototype={VERSION:"3.1.1",debug:!1,TraceKit:i,config:function(e,n){var t=this;if(this._globalServer)return this._logDebug("error","Error: Raven has already been configured"),
this;if(!e)return this;n&&A(n,function(e,n){"tags"===e||"extra"===e?t._globalContext[e]=n:t._globalOptions[e]=n});var o=this._parseDSN(e),a=o.path.lastIndexOf("/"),r=o.path.substr(1,a);
return this._dsn=e,this._globalOptions.ignoreErrors.push(/^Script error\.?$/),this._globalOptions.ignoreErrors.push(/^Javascript error: Script error\.? on line 0$/),
this._globalOptions.ignoreErrors=m(this._globalOptions.ignoreErrors),this._globalOptions.ignoreUrls=this._globalOptions.ignoreUrls.length?m(this._globalOptions.ignoreUrls):!1,
this._globalOptions.whitelistUrls=this._globalOptions.whitelistUrls.length?m(this._globalOptions.whitelistUrls):!1,this._globalOptions.includePaths=m(this._globalOptions.includePaths),
this._globalKey=o.user,this._globalSecret=o.pass&&o.pass.substr(1),this._globalProject=o.path.substr(a+1),this._globalServer=this._getGlobalServer(o),this._globalEndpoint=this._globalServer+"/"+r+"api/"+this._globalProject+"/store/",
i.collectWindowErrors=!!this._globalOptions.collectWindowErrors,this},install:function(){var e=this;return this.isSetup()&&!this._isRavenInstalled&&(i.report.subscribe(function(){
e._handleOnErrorStackInfo.apply(e,arguments)}),this._wrapBuiltIns(),this._drainPlugins(),this._isRavenInstalled=!0),Error.stackTraceLimit=this._globalOptions.stackTraceLimit,
this},context:function(e,n,t){return s(e)&&(t=n||[],n=e,e=void 0),this.wrap(e,n).apply(this,t)},wrap:function(e,n,t){function o(){var o=[],i=arguments.length,r=!e||e&&e.deep!==!1;
for(t&&s(t)&&t.apply(this,arguments);i--;)o[i]=r?a.wrap(e,arguments[i]):arguments[i];try{return n.apply(this,o)}catch(d){throw a._ignoreNextOnError(),a.captureException(d,e),
d}}var a=this;if(c(n)&&!s(e))return e;if(s(e)&&(n=e,e=void 0),!s(n))return n;try{if(n.__raven__)return n}catch(i){return n}if(n.__raven_wrapper__)return n.__raven_wrapper__;
for(var r in n)u(n,r)&&(o[r]=n[r]);return o.prototype=n.prototype,n.__raven_wrapper__=o,o.__raven__=!0,o.__inner__=n,o},uninstall:function(){return i.report.uninstall(),
this._restoreBuiltIns(),Error.stackTraceLimit=this._originalErrorStackTraceLimit,this._isRavenInstalled=!1,this},captureException:function(e,n){if(!l(e))return this.captureMessage(e,n);
this._lastCapturedException=e;try{var t=i.computeStackTrace(e);this._handleStackInfo(t,n)}catch(o){if(e!==o)throw o}return this},captureMessage:function(e,n){
return this._globalOptions.ignoreErrors.test&&this._globalOptions.ignoreErrors.test(e)?void 0:(this._send(g({message:e+""},n)),this)},captureBreadcrumb:function(e){
var n=g({timestamp:o()/1e3},e);this._breadcrumbs.push(n),this._breadcrumbs.length>this._breadcrumbLimit&&this._breadcrumbs.shift()},addPlugin:function(e){
var n=Array.prototype.slice.call(arguments,1);return this._plugins.push([e,n]),this._isRavenInstalled&&this._drainPlugins(),this},setUserContext:function(e){
return this._globalContext.user=e,this},setExtraContext:function(e){return this._mergeContext("extra",e),this},setTagsContext:function(e){return this._mergeContext("tags",e),
this},clearContext:function(){return this._globalContext={},this},getContext:function(){return JSON.parse(JSON.stringify(this._globalContext))},setRelease:function(e){
return this._globalOptions.release=e,this},setDataCallback:function(e){return this._globalOptions.dataCallback=e,this},setShouldSendCallback:function(e){
return this._globalOptions.shouldSendCallback=e,this},setTransport:function(e){return this._globalOptions.transport=e,this},lastException:function(){return this._lastCapturedException;
},lastEventId:function(){return this._lastEventId},isSetup:function(){return this._hasJSON?this._globalServer?!0:(this.ravenNotConfiguredError||(this.ravenNotConfiguredError=!0,
this._logDebug("error","Error: Raven has not been configured.")),!1):!1},afterLoad:function(){var e=window.RavenConfig;e&&this.config(e.dsn,e.config).install();
},showReportDialog:function(e){if(window.document){e=e||{};var n=e.eventId||this.lastEventId();if(!n)throw new r("Missing eventId");var t=e.dsn||this._dsn;
if(!t)throw new r("Missing DSN");var o=encodeURIComponent,a="";a+="?eventId="+o(n),a+="&dsn="+o(t);var i=e.user||this._globalContext.user;i&&(i.name&&(a+="&name="+o(i.name)),
i.email&&(a+="&email="+o(i.email)));var d=this._getGlobalServer(this._parseDSN(t)),s=document.createElement("script");s.async=!0,s.src=d+"/api/embed/error-page/"+a,
(document.head||document.body).appendChild(s)}},_ignoreNextOnError:function(){var e=this;this._ignoreOnError+=1,setTimeout(function(){e._ignoreOnError-=1;
})},_triggerEvent:function(e,n){var t,o;if(this._hasDocument){n=n||{},e="raven"+e.substr(0,1).toUpperCase()+e.substr(1),document.createEvent?(t=document.createEvent("HTMLEvents"),
t.initEvent(e,!0,!0)):(t=document.createEventObject(),t.eventType=e);for(o in n)u(n,o)&&(t[o]=n[o]);if(document.createEvent)document.dispatchEvent(t);else try{
document.fireEvent("on"+t.eventType.toLowerCase(),t)}catch(a){}}},_breadcrumbEventHandler:function(e){var n=this;return function(t){if(n._keypressTimeout=null,
n._lastCapturedEvent!==t){n._lastCapturedEvent=t;var o=t.target,a;try{a=v(o)}catch(i){a="<unknown>"}n.captureBreadcrumb({category:"ui."+e,message:a})}};
},_keypressEventHandler:function(){var e=this,n=1e3;return function(t){var o=t.target,a=o&&o.tagName;if(a&&("INPUT"===a||"TEXTAREA"===a)){var i=e._keypressTimeout;
i||e._breadcrumbEventHandler("input")(t),clearTimeout(i),e._keypressTimeout=setTimeout(function(){e._keypressTimeout=null},n)}}},_captureUrlChange:function(e,n){
var t=S(this._location.href),o=S(n),a=S(e);this._lastHref=n,t.protocol===o.protocol&&t.host===o.host&&(n=o.relative),t.protocol===a.protocol&&t.host===a.host&&(e=a.relative),
this.captureBreadcrumb({category:"navigation",data:{to:n,from:e}})},_wrapBuiltIns:function(){function e(e,n,t,o){var i=e[n];e[n]=t(i),o||a._wrappedBuiltIns.push([e,n,i]);
}function n(e){return function(n,t){for(var o=new Array(arguments.length),i=0;i<o.length;++i)o[i]=arguments[i];var r=o[0];return s(r)&&(o[0]=a.wrap(r)),
e.apply?e.apply(this,o):e(o[0],o[1])}}function t(n){var t=window[n]&&window[n].prototype;t&&t.hasOwnProperty&&t.hasOwnProperty("addEventListener")&&(e(t,"addEventListener",function(e){
return function(t,o,i,r){try{o&&o.handleEvent&&(o.handleEvent=a.wrap(o.handleEvent))}catch(d){}var s;return("EventTarget"===n||"Node"===n)&&("click"===t?s=a._breadcrumbEventHandler(t):"keypress"===t&&(s=a._keypressEventHandler())),
e.call(this,t,a.wrap(o,void 0,s),i,r)}}),e(t,"removeEventListener",function(e){return function(n,t,o,a){return t=t&&(t.__raven_wrapper__?t.__raven_wrapper__:t),
e.call(this,n,t,o,a)}}))}function o(n,t){n in t&&s(t[n])&&e(t,n,function(e){return a.wrap(e)},!0)}var a=this;e(window,"setTimeout",n),e(window,"setInterval",n),
window.requestAnimationFrame&&e(window,"requestAnimationFrame",function(e){return function(n){return e(a.wrap(n))}}),this._hasDocument&&(document.addEventListener?(document.addEventListener("click",a._breadcrumbEventHandler("click"),!1),
document.addEventListener("keypress",a._keypressEventHandler(),!1)):(document.attachEvent("onclick",a._breadcrumbEventHandler("click")),document.attachEvent("onkeypress",a._keypressEventHandler())));
for(var i=["EventTarget","Window","Node","ApplicationCache","AudioTrackList","ChannelMergerNode","CryptoOperation","EventSource","FileReader","HTMLUnknownElement","IDBDatabase","IDBRequest","IDBTransaction","KeyOperation","MediaController","MessagePort","ModalWindow","Notification","SVGElementInstance","Screen","TextTrack","TextTrackCue","TextTrackList","WebSocket","WebSocketWorker","Worker","XMLHttpRequest","XMLHttpRequestEventTarget","XMLHttpRequestUpload"],r=0;r<i.length;r++)t(i[r]);
if("XMLHttpRequest"in window){var d=XMLHttpRequest.prototype;e(d,"open",function(e){return function(n,t){return y(t)&&-1===t.indexOf(a._globalKey)&&(this.__raven_xhr={
method:n,url:t,status_code:null}),e.apply(this,arguments)}}),e(d,"send",function(n){return function(t){function i(){if(r.__raven_xhr&&(1===r.readyState||4===r.readyState)){
try{r.__raven_xhr.status_code=r.status}catch(e){}a.captureBreadcrumb({type:"http",category:"xhr",data:r.__raven_xhr})}}for(var r=this,d=["onload","onerror","onprogress"],c=0;c<d.length;c++)o(d[c],r);
return"onreadystatechange"in r&&s(r.onreadystatechange)?e(r,"onreadystatechange",function(e){return a.wrap(e,void 0,i)},!0):r.onreadystatechange=i,n.apply(this,arguments);
}})}var c=window.chrome,l=c&&c.app&&c.app.runtime,f=!l&&window.history&&history.pushState;if(f){var u=window.onpopstate;window.onpopstate=function(){var e=a._location.href;
return a._captureUrlChange(a._lastHref,e),u?u.apply(this,arguments):void 0},e(history,"pushState",function(e){return function(){var n=arguments.length>2?arguments[2]:void 0;
return n&&a._captureUrlChange(a._lastHref,n+""),e.apply(this,arguments)}})}var m=function(e,n){a.captureBreadcrumb({message:e,level:n.level,category:"console"
})};"console"in window&&console.log&&A(["debug","info","warn","error","log"],function(e,n){E(console,n,m)});var g=window.jQuery||window.$;g&&g.fn&&g.fn.ready&&e(g.fn,"ready",function(e){
return function(n){return e.call(this,a.wrap(n))}})},_restoreBuiltIns:function(){for(var e;this._wrappedBuiltIns.length;){e=this._wrappedBuiltIns.shift();
var n=e[0],t=e[1],o=e[2];n[t]=o}},_drainPlugins:function(){var e=this;A(this._plugins,function(n,t){var o=t[0],a=t[1];o.apply(e,[e].concat(a))})},_parseDSN:function(e){
var n=B.exec(e),t={},o=7;try{for(;o--;)t[N[o]]=n[o]||""}catch(a){throw new r("Invalid DSN: "+e)}if(t.pass&&!this._globalOptions.allowSecretKey)throw new r("Do not specify your secret key in the DSN. See: http://bit.ly/raven-secret-key");
return t},_getGlobalServer:function(e){var n="//"+e.host+(e.port?":"+e.port:"");return e.protocol&&(n=e.protocol+":"+n),n},_handleOnErrorStackInfo:function(){
this._ignoreOnError||this._handleStackInfo.apply(this,arguments)},_handleStackInfo:function(e,n){var t=this,o=[];e.stack&&e.stack.length&&A(e.stack,function(e,n){
var a=t._normalizeFrame(n);a&&o.push(a)}),this._triggerEvent("handle",{stackInfo:e,options:n}),this._processException(e.name,e.message,e.url,e.lineno,o.slice(0,this._globalOptions.stackTraceLimit),n);
},_normalizeFrame:function(e){if(e.url){var n={filename:e.url,lineno:e.line,colno:e.column,"function":e.func||"?"};return n.in_app=!(this._globalOptions.includePaths.test&&!this._globalOptions.includePaths.test(n.filename)||/(Raven|TraceKit)\./.test(n["function"])||/raven\.(min\.)?js$/.test(n.filename)),
n}},_processException:function(e,n,t,o,a,i){var r,d;if((!this._globalOptions.ignoreErrors.test||!this._globalOptions.ignoreErrors.test(n))&&(n+="",d=(e?e+": ":"")+n,
a&&a.length?(t=a[0].filename||t,a.reverse(),r={frames:a}):t&&(r={frames:[{filename:t,lineno:o,in_app:!0}]}),(!this._globalOptions.ignoreUrls.test||!this._globalOptions.ignoreUrls.test(t))&&(!this._globalOptions.whitelistUrls.test||this._globalOptions.whitelistUrls.test(t)))){
var s=g({exception:{values:[{type:e,value:n,stacktrace:r}]},culprit:t,message:d},i);this._send(s)}},_trimPacket:function(e){var n=this._globalOptions.maxMessageLength;
if(e.message=h(e.message,n),e.exception){var t=e.exception.values[0];t.value=h(t.value,n)}return e},_getHttpData:function(){if(this._hasDocument&&document.location&&document.location.href){
var e={headers:{"User-Agent":navigator.userAgent}};return e.url=document.location.href,document.referrer&&(e.headers.Referer=document.referrer),e}},_send:function(e){
var n=this,t=this._globalOptions,a={project:this._globalProject,logger:t.logger,platform:"javascript"},i=this._getHttpData();if(i&&(a.request=i),e=g(a,e),
e.tags=g(g({},this._globalContext.tags),e.tags),e.extra=g(g({},this._globalContext.extra),e.extra),e.extra["session:duration"]=o()-this._startTime,this._breadcrumbs&&this._breadcrumbs.length>0&&(e.breadcrumbs={
values:[].slice.call(this._breadcrumbs,0)}),f(e.tags)&&delete e.tags,this._globalContext.user&&(e.user=this._globalContext.user),t.release&&(e.release=t.release),
t.serverName&&(e.server_name=t.serverName),s(t.dataCallback)&&(e=t.dataCallback(e)||e),e&&!f(e)&&(!s(t.shouldSendCallback)||t.shouldSendCallback(e))&&(this._lastEventId=e.event_id||(e.event_id=p()),
e=this._trimPacket(e),this._logDebug("debug","Raven about to send:",e),this.isSetup())){var r={sentry_version:"7",sentry_client:"raven-js/"+this.VERSION,
sentry_key:this._globalKey};this._globalSecret&&(r.sentry_secret=this._globalSecret),this.captureBreadcrumb({category:"sentry",message:e.message,event_id:e.event_id
});var d=this._globalEndpoint;(t.transport||this._makeRequest).call(this,{url:d,auth:r,data:e,options:t,onSuccess:function c(){n._triggerEvent("success",{
data:e,src:d})},onError:function l(){n._triggerEvent("failure",{data:e,src:d})}})}},_makeRequest:function(e){function n(){200===t.status?e.onSuccess&&e.onSuccess():e.onError&&e.onError();
}var t=new XMLHttpRequest,o="withCredentials"in t||"undefined"!=typeof XDomainRequest;if(o){var a=e.url;"withCredentials"in t?t.onreadystatechange=function(){
4===t.readyState&&n()}:(t=new XDomainRequest,a=a.replace(/^https?:/,""),t.onload=n),t.open("POST",a+"?"+w(e.auth)),t.send(JSON.stringify(e.data))}},_newImage:function(){
return document.createElement("img")},_logDebug:function(e){this._originalConsoleMethods[e]&&this.debug&&Function.prototype.apply.call(this._originalConsoleMethods[e],this._originalConsole,[].slice.call(arguments,1));
},_mergeContext:function(e,n){c(n)?delete this._globalContext[e]:this._globalContext[e]=g(this._globalContext[e]||{},n)}},a.prototype.setUser=a.prototype.setUserContext,
a.prototype.setReleaseContext=a.prototype.setRelease,n.exports=a},{1:1,2:2,5:5,6:6}],4:[function(e,n,t){"use strict";var o=e(3),a=window.Raven,i=new o;i.noConflict=function(){
return window.Raven=a,i},i.afterLoad(),n.exports=i},{3:3}],5:[function(e,n,t){"use strict";function o(e){return void 0===e}function a(e){return"function"==typeof e;
}function i(e){return"[object String]"===v.toString.call(e)}function r(e){return"object"==typeof e&&null!==e}function d(e){for(var n in e)return!1;return!0;
}function s(e){var n=v.toString.call(e);return r(e)&&"[object Error]"===n||"[object Exception]"===n||e instanceof Error}function c(e,n){var t,a;if(o(e.length))for(t in e)u(e,t)&&n.call(null,t,e[t]);else if(a=e.length)for(t=0;a>t;t++)n.call(null,t,e[t]);
}function l(e,n){return n?(c(n,function(n,t){e[n]=t}),e):e}function f(e,n){return!n||e.length<=n?e:e.substr(0,n)+"…"}function u(e,n){return v.hasOwnProperty.call(e,n);
}function m(e){for(var n=[],t=0,o=e.length,a;o>t;t++)a=e[t],i(a)?n.push(a.replace(/([.*+?^=!:${}()|\[\]\/\\])/g,"\\$1")):a&&a.source&&n.push(a.source);return new RegExp(n.join("|"),"i");
}function A(e){var n=[];return c(e,function(e,t){n.push(encodeURIComponent(e)+"="+encodeURIComponent(t))}),n.join("&")}function g(e){var n=e.match(/^(([^:\/?#]+):)?(\/\/([^\/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
if(!n)return{};var t=n[6]||"",o=n[8]||"";return{protocol:n[2],host:n[4],path:n[5],relative:n[5]+t+o}}function h(){var e=window.crypto||window.msCrypto;if(!o(e)&&e.getRandomValues){
var n=new Uint16Array(8);e.getRandomValues(n),n[3]=4095&n[3]|16384,n[4]=16383&n[4]|32768;var t=function(e){for(var n=e.toString(16);n.length<4;)n="0"+n;
return n};return t(n[0])+t(n[1])+t(n[2])+t(n[3])+t(n[4])+t(n[5])+t(n[6])+t(n[7])}return"xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g,function(e){var n=16*Math.random()|0,t="x"===e?n:3&n|8;
return t.toString(16)})}function w(e){for(var n=5,t=80,o=[],a=0,i=0,r=" > ",d=r.length,s;e&&a++<n&&(s=p(e),!("html"===s||a>1&&i+o.length*d+s.length>=t));)o.push(s),
i+=s.length,e=e.parentNode;return o.reverse().join(r)}function p(e){var n=[],t,o,a,r,d;if(!e||!e.tagName)return"";if(n.push(e.tagName.toLowerCase()),e.id&&n.push("#"+e.id),
t=e.className,t&&i(t))for(o=t.split(" "),d=0;d<o.length;d++)n.push("."+o[d]);var s=["type","name","title","alt"];for(d=0;d<s.length;d++)a=s[d],r=e.getAttribute(a),
r&&n.push("["+a+'="'+r+'"]');return n.join("")}var v=Object.prototype;n.exports={isUndefined:o,isFunction:a,isString:i,isObject:r,isEmptyObject:d,isError:s,
each:c,objectMerge:l,truncate:f,hasKey:u,joinRegExp:m,urlencode:A,uuid4:h,htmlTreeAsString:w,htmlElementAsString:p,parseUrl:g}},{}],6:[function(e,n,t){
"use strict";function o(){return"undefined"==typeof document?"":document.location.href}var a=e(5),i=a.hasKey,r=a.isString,d=a.isUndefined,s={collectWindowErrors:!0,
debug:!1},c=[].slice,l="?",f=/^(?:Uncaught (?:exception: )?)?((?:Eval|Internal|Range|Reference|Syntax|Type|URI)Error): ?(.*)$/;s.report=function u(){function e(e){
u(),h.push(e)}function n(e){for(var n=h.length-1;n>=0;--n)h[n]===e&&h.splice(n,1)}function t(){m(),h=[]}function a(e,n){var t=null;if(!n||s.collectWindowErrors){
for(var o in h)if(i(h,o))try{h[o].apply(null,[e].concat(c.call(arguments,2)))}catch(a){t=a}if(t)throw t}}function d(e,n,t,i,d){var c=null;if(v)s.computeStackTrace.augmentStackTraceWithInitialElement(v,n,t,e),
A();else if(d)c=s.computeStackTrace(d),a(c,!0);else{var u={url:n,line:t,column:i},m=void 0,g=e,h;if(r(e)){var h=e.match(f);h&&(m=h[1],g=h[2])}u.func=l,
c={name:m,message:g,url:o(),stack:[u]},a(c,!0)}return S?S.apply(this,arguments):!1}function u(){y||(S=window.onerror,window.onerror=d,y=!0)}function m(){
y&&(window.onerror=S,y=!1,S=void 0)}function A(){var e=v,n=w;w=null,v=null,p=null,a.apply(null,[e,!1].concat(n))}function g(e,n){var t=c.call(arguments,1);
if(v){if(p===e)return;A()}var o=s.computeStackTrace(e);if(v=o,p=e,w=t,window.setTimeout(function(){p===e&&A()},o.incomplete?2e3:0),n!==!1)throw e}var h=[],w=null,p=null,v=null,S,y;
return g.subscribe=e,g.unsubscribe=n,g.uninstall=t,g}(),s.computeStackTrace=function m(){function e(e){return e.replace(/[\-\[\]{}()*+?.,\\\^$|#]/g,"\\$&");
}function n(n){return e(n).replace("<","(?:<|&lt;)").replace(">","(?:>|&gt;)").replace("&","(?:&|&amp;)").replace('"','(?:"|&quot;)').replace(/\s+/g,"\\s+");
}function t(e){if(!d(e.stack)&&e.stack){for(var n=/^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|<anonymous>).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,t=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|\[native).*?)(?::(\d+))?(?::(\d+))?\s*$/i,a=/^\s*at (?:((?:\[object object\])?.+) )?\(?((?:ms-appx|https?|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i,i=e.stack.split("\n"),r=[],s,c,f=/^(.*) is undefined$/.exec(e.message),u=0,m=i.length;m>u;++u){
if(s=n.exec(i[u])){var A=s[2]&&-1!==s[2].indexOf("native");c={url:A?null:s[2],func:s[1]||l,args:A?[s[2]]:[],line:s[3]?+s[3]:null,column:s[4]?+s[4]:null
}}else if(s=a.exec(i[u]))c={url:s[2],func:s[1]||l,args:[],line:+s[3],column:s[4]?+s[4]:null};else{if(!(s=t.exec(i[u])))continue;c={url:s[3],func:s[1]||l,
args:s[2]?s[2].split(","):[],line:s[4]?+s[4]:null,column:s[5]?+s[5]:null}}!c.func&&c.line&&(c.func=l),r.push(c)}return r.length?(r[0].column||d(e.columnNumber)||(r[0].column=e.columnNumber+1),
{name:e.name,message:e.message,url:o(),stack:r}):null}}function a(e){var n=e.stacktrace;if(!d(e.stacktrace)&&e.stacktrace){for(var t=/ line (\d+).*script (?:in )?(\S+)(?:: in function (\S+))?$/i,a=/ line (\d+), column (\d+)\s*(?:in (?:<anonymous function: ([^>]+)>|([^\)]+))\((.*)\))? in (.*):\s*$/i,i=n.split("\n"),r=[],s,c=0;c<i.length;c+=2){
var f=null;(s=t.exec(i[c]))?f={url:s[2],line:+s[1],column:null,func:s[3],args:[]}:(s=a.exec(i[c]))&&(f={url:s[6],line:+s[1],column:+s[2],func:s[3]||s[4],
args:s[5]?s[5].split(","):[]}),f&&(!f.func&&f.line&&(f.func=l),r.push(f))}return r.length?{name:e.name,message:e.message,url:o(),stack:r}:null}}function i(e){
var n=e.message.split("\n");if(n.length<4)return null;for(var t=/^\s*Line (\d+) of linked script ((?:file|https?|blob)\S+)(?:: in function (\S+))?\s*$/i,a=/^\s*Line (\d+) of inline#(\d+) script in ((?:file|https?|blob)\S+)(?:: in function (\S+))?\s*$/i,i=/^\s*Line (\d+) of function script\s*$/i,r=[],d=document.getElementsByTagName("script"),s,c=2;c<n.length;c+=2){
var f=null;if(s=t.exec(n[c]))f={url:s[2],func:s[3],args:[],line:+s[1],column:null};else if(s=a.exec(n[c])){f={url:s[3],func:s[4],args:[],line:+s[1],column:null
};var u=+s[1]}else if(s=i.exec(n[c])){var m=window.location.href.replace(/#.*$/,"");f={url:m,func:"",args:[],line:s[1],column:null}}f&&(f.func||(f.func=l),
r.push(f))}return r.length?{name:e.name,message:n[0],url:o(),stack:r}:null}function r(e,n,t,o){var a={url:n,line:t};if(a.url&&a.line){if(e.incomplete=!1,
a.func||(a.func=l),e.stack.length>0&&e.stack[0].url===a.url){if(e.stack[0].line===a.line)return!1;if(!e.stack[0].line&&e.stack[0].func===a.func)return e.stack[0].line=a.line,
!1}return e.stack.unshift(a),e.partial=!0,!0}return e.incomplete=!0,!1}function c(e,n){for(var t=/function\s+([_$a-zA-Z\xA0-\uFFFF][_$a-zA-Z0-9\xA0-\uFFFF]*)?\s*\(/i,a=[],i={},d=!1,u,m,A,g=c.caller;g&&!d;g=g.caller)if(g!==f&&g!==s.report){
if(m={url:null,func:l,line:null,column:null},g.name?m.func=g.name:(u=t.exec(g.toString()))&&(m.func=u[1]),"undefined"==typeof m.func)try{m.func=u.input.substring(0,u.input.indexOf("{"));
}catch(h){}i[""+g]?d=!0:i[""+g]=!0,a.push(m)}n&&a.splice(0,n);var w={name:e.name,message:e.message,url:o(),stack:a};return r(w,e.sourceURL||e.fileName,e.line||e.lineNumber,e.message||e.description),
w}function f(e,n){var r=null;n=null==n?0:+n;try{if(r=a(e))return r}catch(d){if(s.debug)throw d}try{if(r=t(e))return r}catch(d){if(s.debug)throw d}try{if(r=i(e))return r;
}catch(d){if(s.debug)throw d}try{if(r=c(e,n+1))return r}catch(d){if(s.debug)throw d}return{name:e.name,message:e.message,url:o()}}return f.augmentStackTraceWithInitialElement=r,
f.computeStackTraceFromStackProp=t,f}(),n.exports=s},{5:5}]},{},[4])(4)}),function(){!function(window){"use strict";var e;if(REGRU.is_production)return Raven.config("https://f7b3bad68adb453f88816efee117e3a2@sentry.reg.ru/3",{
whitelistUrls:[/^https:\/\/(www|hosting)\.reg\.(ru|com|ua)/],logger:"frontend",fetchContext:!0,ignoreErrors:["Attempting to use a disconnected port object","Uncaught Error: Attempting to use a disconnected port object","TypeError: chromeAPI.timers is undefined","chromeAPI.timers is undefined",/__gCrWeb\..*/,"top.GLOBALS","originalCreateNotification","canvas.contentDocument","MyApp_RemoveAllHighlights","http://tt.epicplay.com","Can't find variable: ZiteReader","jigsaw is not defined","ComboSearch is not defined","http://loading.retry.widdit.com/","atomicFindClose","fb_xd_fragment","bmi_SafeAddOnload","EBCallBackMessageReceived","conduitPage"],
ignoreUrls:[/webchat\.reg\.ru/,/mc\.yandex\.ru/,/(miscellaneous|extension)_bindings/,/chrome:/,/file:/,/resource:/,/messaging/,/ping\/index\.php/,/ga\.js/,/google-analytics\.com/,/googleadservices\.com/,/livereload\.js/,/watch\.js/,/metrika\/watch/,/watch/,/graph\.facebook\.com/i,/connect\.facebook\.net\/en_US\/all\.js/i,/eatdifferent\.com\.woopra-ns\.com/i,/static\.woopra\.com\/js\/woopra\.js/i,/extensions\//i,/^chrome:\/\//i,/127\.0\.0\.1:4001\/isrunning/i,/webappstoolbarba\.texthelp\.com\//i,/metrics\.itunes\.apple\.com\.edgesuite\.net\//i]
}).setUser({id:REGRU.user||"guest",group:REGRU.visitor_group}).setExtraContext({scripts:window.sentryDebug,server:"function"==typeof document.querySelector&&null!=(e=document.querySelector("meta[name=REGRU_FRONTEND]"))?e.getAttribute("content"):void 0
}).install()}(window)}.call(this),function(){window.Site=window.Site||{},Site.namespace=function(e){var n=e.split("."),t=n.length-1,o=window,a;for(arguments.length>1&&console.warn("Внимание! Формат Site.namespace(path, value); не актуален.\nИспользуйте Site.namespace(path); для объявления неймспейса!"),
a=0;t>=a;a++)o[n[a]]||(o[n[a]]={}),o=o[n[a]]}}(),function(){"use strict";var e=["log","debug","info","warn","error","assert","clear","dir","dirxml","trace","group","groupCollapsed","groupEnd","time","timeEnd","timeStamp","profile","profileEnd","count","exception","table"];
"undefined"==typeof window.console&&(window.console={});for(var n=0;n<e.length;n++)"undefined"==typeof window.console[e[n]]&&(window.console[e[n]]=function(){});
}(),function(){var e=this,n=e._,t={},o=Array.prototype,a=Object.prototype,i=Function.prototype,r=o.push,d=o.slice,s=o.concat,c=a.toString,l=a.hasOwnProperty,f=o.forEach,u=o.map,m=o.reduce,A=o.reduceRight,g=o.filter,h=o.every,w=o.some,p=o.indexOf,v=o.lastIndexOf,S=Array.isArray,y=Object.keys,E=i.bind,N=function(e){
return e instanceof N?e:this instanceof N?void(this._wrapped=e):new N(e)};"undefined"!=typeof exports?("undefined"!=typeof module&&module.exports&&(exports=module.exports=N),
exports._=N):e._=N,N.VERSION="1.6.0";var B=N.each=N.forEach=function(e,n,o){if(null==e)return e;if(f&&e.forEach===f)e.forEach(n,o);else if(e.length===+e.length){
for(var a=0,i=e.length;i>a;a++)if(n.call(o,e[a],a,e)===t)return}else for(var r=N.keys(e),a=0,i=r.length;i>a;a++)if(n.call(o,e[r[a]],r[a],e)===t)return;return e;
};N.map=N.collect=function(e,n,t){var o=[];return null==e?o:u&&e.map===u?e.map(n,t):(B(e,function(e,a,i){o.push(n.call(t,e,a,i))}),o)};var C="Reduce of empty array with no initial value";
N.reduce=N.foldl=N.inject=function(e,n,t,o){var a=arguments.length>2;if(null==e&&(e=[]),m&&e.reduce===m)return o&&(n=N.bind(n,o)),a?e.reduce(n,t):e.reduce(n);
if(B(e,function(e,i,r){a?t=n.call(o,t,e,i,r):(t=e,a=!0)}),!a)throw new TypeError(C);return t},N.reduceRight=N.foldr=function(e,n,t,o){var a=arguments.length>2;
if(null==e&&(e=[]),A&&e.reduceRight===A)return o&&(n=N.bind(n,o)),a?e.reduceRight(n,t):e.reduceRight(n);var i=e.length;if(i!==+i){var r=N.keys(e);i=r.length;
}if(B(e,function(d,s,c){s=r?r[--i]:--i,a?t=n.call(o,t,e[s],s,c):(t=e[s],a=!0)}),!a)throw new TypeError(C);return t},N.find=N.detect=function(e,n,t){var o;
return I(e,function(e,a,i){return n.call(t,e,a,i)?(o=e,!0):void 0}),o},N.filter=N.select=function(e,n,t){var o=[];return null==e?o:g&&e.filter===g?e.filter(n,t):(B(e,function(e,a,i){
n.call(t,e,a,i)&&o.push(e)}),o)},N.reject=function(e,n,t){return N.filter(e,function(e,o,a){return!n.call(t,e,o,a)},t)},N.every=N.all=function(e,n,o){n||(n=N.identity);
var a=!0;return null==e?a:h&&e.every===h?e.every(n,o):(B(e,function(e,i,r){return(a=a&&n.call(o,e,i,r))?void 0:t}),!!a)};var I=N.some=N.any=function(e,n,o){
n||(n=N.identity);var a=!1;return null==e?a:w&&e.some===w?e.some(n,o):(B(e,function(e,i,r){return a||(a=n.call(o,e,i,r))?t:void 0}),!!a)};N.contains=N.include=function(e,n){
return null==e?!1:p&&e.indexOf===p?-1!=e.indexOf(n):I(e,function(e){return e===n})},N.invoke=function(e,n){var t=d.call(arguments,2),o=N.isFunction(n);return N.map(e,function(e){
return(o?n:e[n]).apply(e,t)})},N.pluck=function(e,n){return N.map(e,N.property(n))},N.where=function(e,n){return N.filter(e,N.matches(n))},N.findWhere=function(e,n){
return N.find(e,N.matches(n))},N.max=function(e,n,t){if(!n&&N.isArray(e)&&e[0]===+e[0]&&e.length<65535)return Math.max.apply(Math,e);var o=-(1/0),a=-(1/0);
return B(e,function(e,i,r){var d=n?n.call(t,e,i,r):e;d>a&&(o=e,a=d)}),o},N.min=function(e,n,t){if(!n&&N.isArray(e)&&e[0]===+e[0]&&e.length<65535)return Math.min.apply(Math,e);
var o=1/0,a=1/0;return B(e,function(e,i,r){var d=n?n.call(t,e,i,r):e;a>d&&(o=e,a=d)}),o},N.shuffle=function(e){var n,t=0,o=[];return B(e,function(e){n=N.random(t++),
o[t-1]=o[n],o[n]=e}),o},N.sample=function(e,n,t){return null==n||t?(e.length!==+e.length&&(e=N.values(e)),e[N.random(e.length-1)]):N.shuffle(e).slice(0,Math.max(0,n));
};var O=function(e){return null==e?N.identity:N.isFunction(e)?e:N.property(e)};N.sortBy=function(e,n,t){return n=O(n),N.pluck(N.map(e,function(e,o,a){return{
value:e,index:o,criteria:n.call(t,e,o,a)}}).sort(function(e,n){var t=e.criteria,o=n.criteria;if(t!==o){if(t>o||void 0===t)return 1;if(o>t||void 0===o)return-1;
}return e.index-n.index}),"value")};var x=function(e){return function(n,t,o){var a={};return t=O(t),B(n,function(i,r){var d=t.call(o,i,r,n);e(a,d,i)}),
a}};N.groupBy=x(function(e,n,t){N.has(e,n)?e[n].push(t):e[n]=[t]}),N.indexBy=x(function(e,n,t){e[n]=t}),N.countBy=x(function(e,n){N.has(e,n)?e[n]++:e[n]=1;
}),N.sortedIndex=function(e,n,t,o){t=O(t);for(var a=t.call(o,n),i=0,r=e.length;r>i;){var d=i+r>>>1;t.call(o,e[d])<a?i=d+1:r=d}return i},N.toArray=function(e){
return e?N.isArray(e)?d.call(e):e.length===+e.length?N.map(e,N.identity):N.values(e):[]},N.size=function(e){return null==e?0:e.length===+e.length?e.length:N.keys(e).length;
},N.first=N.head=N.take=function(e,n,t){return null!=e?null==n||t?e[0]:0>n?[]:d.call(e,0,n):void 0},N.initial=function(e,n,t){return d.call(e,0,e.length-(null==n||t?1:n));
},N.last=function(e,n,t){return null!=e?null==n||t?e[e.length-1]:d.call(e,Math.max(e.length-n,0)):void 0},N.rest=N.tail=N.drop=function(e,n,t){return d.call(e,null==n||t?1:n);
},N.compact=function(e){return N.filter(e,N.identity)};var G=function(e,n,t){return n&&N.every(e,N.isArray)?s.apply(t,e):(B(e,function(e){N.isArray(e)||N.isArguments(e)?n?r.apply(t,e):G(e,n,t):t.push(e);
}),t)};N.flatten=function(e,n){return G(e,n,[])},N.without=function(e){return N.difference(e,d.call(arguments,1))},N.partition=function(e,n){var t=[],o=[];
return B(e,function(e){(n(e)?t:o).push(e)}),[t,o]},N.uniq=N.unique=function(e,n,t,o){N.isFunction(n)&&(o=t,t=n,n=!1);var a=t?N.map(e,t,o):e,i=[],r=[];return B(a,function(t,o){
(n?o&&r[r.length-1]===t:N.contains(r,t))||(r.push(t),i.push(e[o]))}),i},N.union=function(){return N.uniq(N.flatten(arguments,!0))},N.intersection=function(e){
var n=d.call(arguments,1);return N.filter(N.uniq(e),function(e){return N.every(n,function(n){return N.contains(n,e)})})},N.difference=function(e){var n=s.apply(o,d.call(arguments,1));
return N.filter(e,function(e){return!N.contains(n,e)})},N.zip=function(){for(var e=N.max(N.pluck(arguments,"length").concat(0)),n=new Array(e),t=0;e>t;t++)n[t]=N.pluck(arguments,""+t);
return n},N.object=function(e,n){if(null==e)return{};for(var t={},o=0,a=e.length;a>o;o++)n?t[e[o]]=n[o]:t[e[o][0]]=e[o][1];return t},N.indexOf=function(e,n,t){
if(null==e)return-1;var o=0,a=e.length;if(t){if("number"!=typeof t)return o=N.sortedIndex(e,n),e[o]===n?o:-1;o=0>t?Math.max(0,a+t):t}if(p&&e.indexOf===p)return e.indexOf(n,t);
for(;a>o;o++)if(e[o]===n)return o;return-1},N.lastIndexOf=function(e,n,t){if(null==e)return-1;var o=null!=t;if(v&&e.lastIndexOf===v)return o?e.lastIndexOf(n,t):e.lastIndexOf(n);
for(var a=o?t:e.length;a--;)if(e[a]===n)return a;return-1},N.range=function(e,n,t){arguments.length<=1&&(n=e||0,e=0),t=arguments[2]||1;for(var o=Math.max(Math.ceil((n-e)/t),0),a=0,i=new Array(o);o>a;)i[a++]=e,
e+=t;return i};var R=function(){};N.bind=function(e,n){var t,o;if(E&&e.bind===E)return E.apply(e,d.call(arguments,1));if(!N.isFunction(e))throw new TypeError;
return t=d.call(arguments,2),o=function(){if(!(this instanceof o))return e.apply(n,t.concat(d.call(arguments)));R.prototype=e.prototype;var a=new R;R.prototype=null;
var i=e.apply(a,t.concat(d.call(arguments)));return Object(i)===i?i:a}},N.partial=function(e){var n=d.call(arguments,1);return function(){for(var t=0,o=n.slice(),a=0,i=o.length;i>a;a++)o[a]===N&&(o[a]=arguments[t++]);
for(;t<arguments.length;)o.push(arguments[t++]);return e.apply(this,o)}},N.bindAll=function(e){var n=d.call(arguments,1);if(0===n.length)throw new Error("bindAll must be passed function names");
return B(n,function(n){e[n]=N.bind(e[n],e)}),e},N.memoize=function(e,n){var t={};return n||(n=N.identity),function(){var o=n.apply(this,arguments);return N.has(t,o)?t[o]:t[o]=e.apply(this,arguments);
}},N.delay=function(e,n){var t=d.call(arguments,2);return setTimeout(function(){return e.apply(null,t)},n)},N.defer=function(e){return N.delay.apply(N,[e,1].concat(d.call(arguments,1)));
},N.throttle=function(e,n,t){var o,a,i,r=null,d=0;t||(t={});var s=function(){d=t.leading===!1?0:N.now(),r=null,i=e.apply(o,a),o=a=null};return function(){
var c=N.now();d||t.leading!==!1||(d=c);var l=n-(c-d);return o=this,a=arguments,0>=l?(clearTimeout(r),r=null,d=c,i=e.apply(o,a),o=a=null):r||t.trailing===!1||(r=setTimeout(s,l)),
i}},N.debounce=function(e,n,t){var o,a,i,r,d,s=function(){var c=N.now()-r;n>c?o=setTimeout(s,n-c):(o=null,t||(d=e.apply(i,a),i=a=null))};return function(){
i=this,a=arguments,r=N.now();var c=t&&!o;return o||(o=setTimeout(s,n)),c&&(d=e.apply(i,a),i=a=null),d}},N.once=function(e){var n=!1,t;return function(){
return n?t:(n=!0,t=e.apply(this,arguments),e=null,t)}},N.wrap=function(e,n){return N.partial(n,e)},N.compose=function(){var e=arguments;return function(){
for(var n=arguments,t=e.length-1;t>=0;t--)n=[e[t].apply(this,n)];return n[0]}},N.after=function(e,n){return function(){return--e<1?n.apply(this,arguments):void 0;
}},N.keys=function(e){if(!N.isObject(e))return[];if(y)return y(e);var n=[];for(var t in e)N.has(e,t)&&n.push(t);return n},N.values=function(e){for(var n=N.keys(e),t=n.length,o=new Array(t),a=0;t>a;a++)o[a]=e[n[a]];
return o},N.pairs=function(e){for(var n=N.keys(e),t=n.length,o=new Array(t),a=0;t>a;a++)o[a]=[n[a],e[n[a]]];return o},N.invert=function(e){for(var n={},t=N.keys(e),o=0,a=t.length;a>o;o++)n[e[t[o]]]=t[o];
return n},N.functions=N.methods=function(e){var n=[];for(var t in e)N.isFunction(e[t])&&n.push(t);return n.sort()},N.extend=function(e){return B(d.call(arguments,1),function(n){
if(n)for(var t in n)e[t]=n[t]}),e},N.pick=function(e){var n={},t=s.apply(o,d.call(arguments,1));return B(t,function(t){t in e&&(n[t]=e[t])}),n},N.omit=function(e){
var n={},t=s.apply(o,d.call(arguments,1));for(var a in e)N.contains(t,a)||(n[a]=e[a]);return n},N.defaults=function(e){return B(d.call(arguments,1),function(n){
if(n)for(var t in n)void 0===e[t]&&(e[t]=n[t])}),e},N.clone=function(e){return N.isObject(e)?N.isArray(e)?e.slice():N.extend({},e):e},N.tap=function(e,n){
return n(e),e};var T=function(e,n,t,o){if(e===n)return 0!==e||1/e==1/n;if(null==e||null==n)return e===n;e instanceof N&&(e=e._wrapped),n instanceof N&&(n=n._wrapped);
var a=c.call(e);if(a!=c.call(n))return!1;switch(a){case"[object String]":return e==String(n);case"[object Number]":return e!=+e?n!=+n:0==e?1/e==1/n:e==+n;
case"[object Date]":case"[object Boolean]":return+e==+n;case"[object RegExp]":return e.source==n.source&&e.global==n.global&&e.multiline==n.multiline&&e.ignoreCase==n.ignoreCase;
}if("object"!=typeof e||"object"!=typeof n)return!1;for(var i=t.length;i--;)if(t[i]==e)return o[i]==n;var r=e.constructor,d=n.constructor;if(r!==d&&!(N.isFunction(r)&&r instanceof r&&N.isFunction(d)&&d instanceof d)&&"constructor"in e&&"constructor"in n)return!1;
t.push(e),o.push(n);var s=0,l=!0;if("[object Array]"==a){if(s=e.length,l=s==n.length)for(;s--&&(l=T(e[s],n[s],t,o)););}else{for(var f in e)if(N.has(e,f)&&(s++,
!(l=N.has(n,f)&&T(e[f],n[f],t,o))))break;if(l){for(f in n)if(N.has(n,f)&&!s--)break;l=!s}}return t.pop(),o.pop(),l};N.isEqual=function(e,n){return T(e,n,[],[]);
},N.isEmpty=function(e){if(null==e)return!0;if(N.isArray(e)||N.isString(e))return 0===e.length;for(var n in e)if(N.has(e,n))return!1;return!0},N.isElement=function(e){
return!(!e||1!==e.nodeType)},N.isArray=S||function(e){return"[object Array]"==c.call(e)},N.isObject=function(e){return e===Object(e)},B(["Arguments","Function","String","Number","Date","RegExp"],function(e){
N["is"+e]=function(n){return c.call(n)=="[object "+e+"]"}}),N.isArguments(arguments)||(N.isArguments=function(e){return!(!e||!N.has(e,"callee"))}),"function"!=typeof/./&&(N.isFunction=function(e){
return"function"==typeof e}),N.isFinite=function(e){return isFinite(e)&&!isNaN(parseFloat(e))},N.isNaN=function(e){return N.isNumber(e)&&e!=+e},N.isBoolean=function(e){
return e===!0||e===!1||"[object Boolean]"==c.call(e)},N.isNull=function(e){return null===e},N.isUndefined=function(e){return void 0===e},N.has=function(e,n){
return l.call(e,n)},N.noConflict=function(){return e._=n,this},N.identity=function(e){return e},N.constant=function(e){return function(){return e}},N.property=function(e){
return function(n){return n[e]}},N.matches=function(e){return function(n){if(n===e)return!0;for(var t in e)if(e[t]!==n[t])return!1;return!0}},N.times=function(e,n,t){
for(var o=Array(Math.max(0,e)),a=0;e>a;a++)o[a]=n.call(t,a);return o},N.random=function(e,n){return null==n&&(n=e,e=0),e+Math.floor(Math.random()*(n-e+1));
},N.now=Date.now||function(){return(new Date).getTime()};var Q={escape:{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;"}};Q.unescape=N.invert(Q.escape);
var V={escape:new RegExp("["+N.keys(Q.escape).join("")+"]","g"),unescape:new RegExp("("+N.keys(Q.unescape).join("|")+")","g")};N.each(["escape","unescape"],function(e){
N[e]=function(n){return null==n?"":(""+n).replace(V[e],function(n){return Q[e][n]})}}),N.result=function(e,n){if(null!=e){var t=e[n];return N.isFunction(t)?t.call(e):t;
}},N.mixin=function(e){B(N.functions(e),function(n){var t=N[n]=e[n];N.prototype[n]=function(){var e=[this._wrapped];return r.apply(e,arguments),P.call(this,t.apply(N,e));
}})};var b=0;N.uniqueId=function(e){var n=++b+"";return e?e+n:n},N.templateSettings={evaluate:/<%([\s\S]+?)%>/g,interpolate:/<%=([\s\S]+?)%>/g,escape:/<%-([\s\S]+?)%>/g
};var k=/(.)^/,D={"'":"'","\\":"\\","\r":"r","\n":"n","	":"t","\u2028":"u2028","\u2029":"u2029"},F=/\\|'|\r|\n|\t|\u2028|\u2029/g;N.template=function(e,n,t){
var o;t=N.defaults({},t,N.templateSettings);var a=new RegExp([(t.escape||k).source,(t.interpolate||k).source,(t.evaluate||k).source].join("|")+"|$","g"),i=0,r="__p+='";
e.replace(a,function(n,t,o,a,d){return r+=e.slice(i,d).replace(F,function(e){return"\\"+D[e]}),t&&(r+="'+\n((__t=("+t+"))==null?'':_.escape(__t))+\n'"),
o&&(r+="'+\n((__t=("+o+"))==null?'':__t)+\n'"),a&&(r+="';\n"+a+"\n__p+='"),i=d+n.length,n}),r+="';\n",t.variable||(r="with(obj||{}){\n"+r+"}\n"),r="var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n"+r+"return __p;\n";
try{o=new Function(t.variable||"obj","_",r)}catch(d){throw d.source=r,d}if(n)return o(n,N);var s=function(e){return o.call(this,e,N)};return s.source="function("+(t.variable||"obj")+"){\n"+r+"}",
s},N.chain=function(e){return N(e).chain()};var P=function(e){return this._chain?N(e).chain():e};N.mixin(N),B(["pop","push","reverse","shift","sort","splice","unshift"],function(e){
var n=o[e];N.prototype[e]=function(){var t=this._wrapped;return n.apply(t,arguments),"shift"!=e&&"splice"!=e||0!==t.length||delete t[0],P.call(this,t)};
}),B(["concat","join","slice"],function(e){var n=o[e];N.prototype[e]=function(){return P.call(this,n.apply(this._wrapped,arguments))}}),N.extend(N.prototype,{
chain:function(){return this._chain=!0,this},value:function(){return this._wrapped}}),"function"==typeof define&&define.amd&&define("underscore",[],function(){
return N})}.call(this),function e(n,t,o){function a(r,d){if(!t[r]){if(!n[r]){var s="function"==typeof require&&require;if(!d&&s)return s(r,!0);if(i)return i(r,!0);
var c=new Error("Cannot find module '"+r+"'");throw c.code="MODULE_NOT_FOUND",c}var l=t[r]={exports:{}};n[r][0].call(l.exports,function(e){var t=n[r][1][e];
return a(t?t:e)},l,l.exports,e,n,t,o)}return t[r].exports}for(var i="function"==typeof require&&require,r=0;r<o.length;r++)a(o[r]);return a}({1:[function(e,n,t){
(function(){!function(window){"use strict";var t,o,a,i,r,d,s,c,l,f;return t=e("babelfish"),s=e("strftime"),n.exports=t,i=window.lang,window.l10n=a=t("ru"),
window.t=c=function(e,n,t){return null==t&&(t=i),a.t.call(a,t,e,n)},window.t_or_undef=f=function(e,n,t){var o;return null==t&&(t=i),o=a.t.call(a,t,e,n),
o.match(/No translation for/)&&(o=void 0),o},window.t_or_default=l=function(e,n,t){var o;return null==t&&(t=i),o=f(e,n,t),o||(o=a.t.call(a,t,e.replace(/\.[^.]+$/,"._default_"),n)),
o},a.datetime=function(e,n,t){var o;return e&&n?("number"==typeof e&&(e=new Date(1e3*e)),o=/^([^\.%]+)\.([^\.%]+)$/.exec(n),o&&(n=c("formatting."+o[1]+".formats."+o[2],t)),
n=n.replace(/(%[aAbBpP])/g,function(t){switch(t){case"%a":return c("formatting.date.abbr_day_names",{format:n})[e.getDay()];case"%A":return c("formatting.date.day_names",{
format:n})[e.getDay()];case"%b":return c("formatting.date.abbr_month_names",{format:n})[e.getMonth()+1];case"%B":return c("formatting.date.month_names",{
format:n})[e.getMonth()+1];case"%p":return c(e.getHours()<12?"formatting.time.am":"formatting.time.pm",{format:n}).toUpperCase();case"%P":return c(e.getHours()<12?"formatting.time.am":"formatting.time.pm",{
format:n}).toLowerCase()}}),s.strftime(n,e)):null},r=window.parseInt,d=Math.round,o=function(e){var n;return n=e.getFullYear(),n%400&&n%100&&n%4?!1:!0},
a.distance_of_time_in_words=function(e,n,t){var a,i,s,l,f,u,m,A,g,h,w,p,v,S,y;switch("number"==typeof e&&(e=new Date(1e3*e)),"number"==typeof n&&(n=new Date(1e3*n)),
t=$.extend({scope:"formatting.datetime.distance_in_words"},t||{}),e>n&&(h=[n,e],e=h[0],n=h[1]),a=d((n.valueOf()-e.valueOf())/6e4),i=d((n.valueOf()-e.valueOf())/1e3),
!1){case!(2>a):switch(t.include_seconds||(0===a?c(t.scope+".less_than_x_minutes",{count:1}):c(t.scope+".x_minutes",{count:a})),!1){case!(5>i):return c(t.scope+".less_than_x_seconds",{
count:5});case!(10>i):return c($options.scope+".less_than_x_seconds",{count:10});case!(20>i):return c(t.scope+".less_than_x_seconds",{count:20});case!(40>i):
return c(t.scope+".half_a_minute");case!(60>i):return c(t.scope+".less_than_x_minutes",{count:1});default:return c(t.scope+".x_minutes",{count:1})}break;
case!(45>a):return c(t.scope+".x_minutes",{count:a});case!(90>a):return c(t.scope+".about_x_hours",{count:1});case!(1440>a):return c(t.scope+".about_x_hours",{
count:d($distance_in_minutes/60)});case!(2520>a):return c(t.scope+".x_days",{count:1});case!(43200>a):return c(t.scope+".x_days",{count:d(a/1440)});case!(86400>a):
return c(t.scope+".about_x_months",{count:d(a/43200)});case!(525600>a):return c(t.scope+".x_months",{count:d(a/43200)});default:for(w=[e.getFullYear(),n.getFullYear()],
l=w[0],S=w[1],e.getMonth()>=3&&l++,n.getMonth()<3&&S--,u=0,p=[l,S],f=0,m=p.length;m>f;f++)y=p[f],o(new Date(y,1,1))&&u++;switch(A=1440*u,g=a-A,v=g%525600,
s=r(g/525600,10),!1){case!(131400>v):return c(t.scope+".about_x_years",{count:s});case!(394200>v):return c(t.scope+".over_x_years",{count:s});default:return c(t.scope+".almost_x_years",{
count:s+1})}}},null}(window)}).call(this)},{babelfish:2,strftime:6}],2:[function(e,n,t){n.exports=e("./lib/babelfish")},{"./lib/babelfish":3}],3:[function(e,n,t){
"use strict";function o(e){return Object.prototype.toString.call(e)}function a(e){return"[object String]"===o(e)}function i(e){return!isNaN(e)&&isFinite(e);
}function r(e){return e===!0||e===!1}function d(e){return"[object Function]"===o(e)}function s(e){return"[object Object]"===o(e)}function c(e,n,t){if(null!==e)if(S&&e.forEach===S)e.forEach(n,t);else if(e.length===+e.length)for(var o=0,a=e.length;a>o;o+=1)n.call(t,e[o],o,e);else for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&n.call(t,e[i],i,e);
}function l(e){var n=1,t=arguments,o=t.length,a=String(e).replace(y,function(e){if("%%"===e)return"%";if(n>=o)return e;switch(e){case"%s":return String(t[n++]);
case"%d":return Number(t[n++]);case"%j":return JSON.stringify(t[n++]);default:return e}});return a}function f(e){var n={};return c(e||{},function(e,t){
return e&&"object"==typeof e?void c(f(e),function(e,o){n[t+"."+o]=e}):void(n[t]=e)}),n}function u(e,n){return e+N+n}function m(e,n,t){var o=u(n,t),a=e._storage;
if(a.hasOwnProperty(o))return o;if(n===e._defaultLocale)return null;var i=e._fallbacks_cache;if(i.hasOwnProperty(o))return i[o];for(var r=e._fallbacks[n]||[e._defaultLocale],d,s=0,c=r.length;c>s;s++)if(d=u(r[s],t),
a.hasOwnProperty(d))return i[o]=d,i[o];return i[o]=null,null}function A(e,n,t){var o=p.indexOf(e,n);return-1===o?l('[pluralizer for "%s" locale not found]',e):"undefined"==typeof t[o]?l('[plural form %d ("%s") not found in translation]',o,p.forms(e)[o]):t[o];
}function g(e){return this instanceof g?(this._defaultLocale=e?String(e):E,this._fallbacks={},this._fallbacks_cache={},this._storage={},void(this._plurals_cache={})):new g(e);
}function h(e,n,t){var o,a,i,r,d,s;return B.test(n)?(o=w.parse(n),1===o.length&&"literal"===o[0].type?o[0].text:(e._plurals_cache[t]||(e._plurals_cache[t]=new g(t)),
s=e._plurals_cache[t],a=[],a.push(['var str = "", strict, strict_exec, forms, forms_exec, plrl, cache, loc, loc_plzr, anchor;']),a.push("params = flatten(params);"),
c(o,function(e){if("literal"===e.type)return void a.push(l("str += %j;",e.text));if("variable"===e.type)return i=e.anchor,void a.push(l('str += ("undefined" === typeof (params[%j])) ? "[missed variable: %s]" : params[%j];',i,i,i));
if("plural"!==e.type)throw new Error("Unknown node type");i=e.anchor,r={},c(e.strict,function(n,o){var a=w.parse(n);return 1===a.length&&"literal"===a[0].type?(r[o]=!1,
void(e.strict[o]=a[0].text)):(r[o]=!0,void(s.hasPhrase(t,n,!0)||s.addPhrase(t,n,n)))}),d={},c(e.forms,function(n,o){var a=w.parse(n),i;return 1===a.length&&"literal"===a[0].type?(i=a[0].text,
e.forms[o]=i,void(d[i]=!1)):(d[n]=!0,void(s.hasPhrase(t,n,!0)||s.addPhrase(t,n,n)))}),a.push(l("loc = %j;",t)),a.push(l("loc_plzr = %j;",t.split(/[-_]/)[0])),
a.push(l("anchor = params[%j];",i)),a.push(l("cache = this._plurals_cache[loc];")),a.push(l("strict = %j;",e.strict)),a.push(l("strict_exec = %j;",r)),
a.push(l("forms = %j;",e.forms)),a.push(l("forms_exec = %j;",d)),a.push("if (+(anchor) != anchor) {"),a.push(l('  str += "[invalid plurals amount: %s(" + anchor + ")]";',i)),
a.push("} else {"),a.push("  if (strict[anchor] !== undefined) {"),a.push("    plrl = strict[anchor];"),a.push("    str += strict_exec[anchor] ? cache.t(loc, plrl, params) : plrl;"),
a.push("  } else {"),a.push("    plrl = pluralizer(loc_plzr, +anchor, forms);"),a.push("    str += forms_exec[plrl] ? cache.t(loc, plrl, params) : plrl;"),
a.push("  }"),a.push("}")}),a.push("return str;"),new Function("params","flatten","pluralizer",a.join("\n")))):n}var w=e("./parser"),p=e("plurals-cldr"),v=Array.isArray||function C(e){
return"[object Array]"===o(e)},S=Array.prototype.forEach,y=/%[sdj%]/g,E="en",N="#@$";g.prototype.addPhrase=function I(e,n,t,o){var d=this,l;if(r(o))l=o?1/0:0;else if(i(o)){
if(l=Math.floor(o),0>l)throw new TypeError("Invalid flatten level (should be >= 0).")}else l=1/0;if(s(t)&&l>0)return void c(t,function(t,o){d.addPhrase(e,n+"."+o,t,l-1);
});if(a(t))this._storage[u(e,n)]={translation:t,locale:e,raw:!1};else{if(!(v(t)||i(t)||r(t)||0===l&&s(t)))throw new TypeError("Invalid translation - [String|Object|Array|Number|Boolean] expected.");
this._storage[u(e,n)]={translation:t,locale:e,raw:!0}}d._fallbacks_cache={}},g.prototype.setFallback=function O(e,n){var t=this._defaultLocale;if(t===e)throw new Error("Default locale can't have fallbacks");
var o=v(n)?n.slice():[n];o[o.length-1]!==t&&o.push(t),this._fallbacks[e]=o,this._fallbacks_cache={}};var B=/#\{|\(\(|\\\\/;g.prototype.translate=function x(e,n,t){
var o=m(this,e,n),r;return o?(r=this._storage[o],r.raw?r.translation:(r.hasOwnProperty("compiled")||(r.compiled=h(this,r.translation,r.locale)),d(r.compiled)?((i(t)||a(t))&&(t={
count:t,value:t}),r.compiled.call(this,t,f,A)):r.compiled)):e+": No translation for ["+n+"]"},g.prototype.hasPhrase=function G(e,n,t){return t?this._storage.hasOwnProperty(u(e,n)):m(this,e,n)?!0:!1;
},g.prototype.getLocale=function R(e,n,t){if(t)return this._storage.hasOwnProperty(u(e,n))?e:null;var o=m(this,e,n);return o?o.split(N,2)[0]:null},g.prototype.t=g.prototype.translate,
g.prototype.stringify=function T(e){var n=this,t={};c(this._storage,function(e,n){t[n.split(N)[1]]=!0});var o={};c(t,function(t,a){var i=m(n,e,a);if(i){
var r=n._storage[i].locale;o[r]||(o[r]={}),o[r][a]=n._storage[i].translation}});var a={fallback:{},locales:o},i=(n._fallbacks[e]||[]).slice(0,-1);return i.length&&(a.fallback[e]=i),
JSON.stringify(a)},g.prototype.load=function Q(e){var n=this;a(e)&&(e=JSON.parse(e)),c(e.locales,function(e,t){c(e,function(e,o){n.addPhrase(t,o,e,0)});
}),c(e.fallback,function(e,t){n.setFallback(t,e)})},n.exports=g},{"./parser":4,"plurals-cldr":5}],4:[function(e,n,t){n.exports=function(){function e(e,n){
function t(){this.constructor=e}t.prototype=n.prototype,e.prototype=new t}function n(e,n,t,o,a,i){this.message=e,this.expected=n,this.found=t,this.offset=o,
this.line=a,this.column=i,this.name="SyntaxError"}function t(e){function t(){return e.substring(Ee,ye)}function o(){return Ee}function a(){return s(Ee).line;
}function i(){return s(Ee).column}function r(e){throw l(null,[{type:"other",description:e}],Ee)}function d(e){throw l(e,null,Ee)}function s(n){function t(n,t,o){
var a,i;for(a=t;o>a;a++)i=e.charAt(a),"\n"===i?(n.seenCR||n.line++,n.column=1,n.seenCR=!1):"\r"===i||"\u2028"===i||"\u2029"===i?(n.line++,n.column=1,n.seenCR=!0):(n.column++,
n.seenCR=!1)}return Ne!==n&&(Ne>n&&(Ne=0,Be={line:1,column:1,seenCR:!1}),t(Be,Ne,n),Ne=n),Be}function c(e){Ce>ye||(ye>Ce&&(Ce=ye,Ie=[]),Ie.push(e))}function l(t,o,a){
function i(e){var n=1;for(e.sort(function(e,n){return e.description<n.description?-1:e.description>n.description?1:0});n<e.length;)e[n-1]===e[n]?e.splice(n,1):n++;
}function r(e,n){function t(e){function n(e){return e.charCodeAt(0).toString(16).toUpperCase()}return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\x08/g,"\\b").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\f/g,"\\f").replace(/\r/g,"\\r").replace(/[\x00-\x07\x0B\x0E\x0F]/g,function(e){
return"\\x0"+n(e)}).replace(/[\x10-\x1F\x80-\xFF]/g,function(e){return"\\x"+n(e)}).replace(/[\u0180-\u0FFF]/g,function(e){return"\\u0"+n(e)}).replace(/[\u1080-\uFFFF]/g,function(e){
return"\\u"+n(e)})}var o=new Array(e.length),a,i,r;for(r=0;r<e.length;r++)o[r]=e[r].description;return a=e.length>1?o.slice(0,-1).join(", ")+" or "+o[e.length-1]:o[0],
i=n?'"'+t(n)+'"':"end of input","Expected "+a+" but "+i+" found."}var d=s(a),c=a<e.length?e.charAt(a):null;return null!==o&&i(o),new n(null!==t?t:r(o,c),o,c,a,d.line,d.column);
}function f(){var e,n;for(e=[],n=S(),n===C&&(n=u(),n===C&&(n=w()));n!==C;)e.push(n),n=S(),n===C&&(n=u(),n===C&&(n=w()));return e}function u(){var n,t,o,a,i;
return n=ye,e.substr(ye,2)===R?(t=R,ye+=2):(t=C,0===Oe&&c(T)),t!==C?(o=m(),o!==C?(e.substr(ye,2)===Q?(a=Q,ye+=2):(a=C,0===Oe&&c(V)),a!==C?(i=h(),i===C&&(i=b),
i!==C?(Ee=n,t=k(o,i),n=t):(ye=n,n=G)):(ye=n,n=G)):(ye=n,n=G)):(ye=n,n=G),n}function m(){var n,t,o,a;return n=ye,t=A(),t!==C?(124===e.charCodeAt(ye)?(o=D,
ye++):(o=C,0===Oe&&c(F)),o!==C?(a=m(),a!==C?(Ee=n,t=P(t,a),n=t):(ye=n,n=G)):(ye=n,n=G)):(ye=n,n=G),n===C&&(n=ye,t=A(),t!==C&&(Ee=n,t=U(t)),n=t),n}function A(){
var n,t,o,a,i,r;if(n=ye,61===e.charCodeAt(ye)?(t=j,ye++):(t=C,0===Oe&&c(q)),t!==C){if(o=[],z.test(e.charAt(ye))?(a=e.charAt(ye),ye++):(a=C,0===Oe&&c(H)),
a!==C)for(;a!==C;)o.push(a),z.test(e.charAt(ye))?(a=e.charAt(ye),ye++):(a=C,0===Oe&&c(H));else o=G;if(o!==C)if(32===e.charCodeAt(ye)?(a=J,ye++):(a=C,0===Oe&&c(K)),
a===C&&(a=b),a!==C){if(i=[],r=g(),r!==C)for(;r!==C;)i.push(r),r=g();else i=G;i!==C?(Ee=n,t=L(o,i),n=t):(ye=n,n=G)}else ye=n,n=G;else ye=n,n=G}else ye=n,
n=G;if(n===C){if(n=ye,t=[],o=g(),o!==C)for(;o!==C;)t.push(o),o=g();else t=G;t!==C&&(Ee=n,t=M()),n=t}return n}function g(){var n,t,o;return n=ye,92===e.charCodeAt(ye)?(t=W,
ye++):(t=C,0===Oe&&c(X)),t!==C?(Y.test(e.charAt(ye))?(o=e.charAt(ye),ye++):(o=C,0===Oe&&c(Z)),o!==C?(Ee=n,t=$(o),n=t):(ye=n,n=G)):(ye=n,n=G),n===C&&(n=ye,
t=ye,Oe++,124===e.charCodeAt(ye)?(o=D,ye++):(o=C,0===Oe&&c(F)),o===C&&(e.substr(ye,2)===Q?(o=Q,ye+=2):(o=C,0===Oe&&c(V))),Oe--,o===C?t=_:(ye=t,t=G),t!==C?(e.length>ye?(o=e.charAt(ye),
ye++):(o=C,0===Oe&&c(ee)),o!==C?(Ee=n,t=ne(),n=t):(ye=n,n=G)):(ye=n,n=G)),n}function h(){var n,t,o;return n=ye,58===e.charCodeAt(ye)?(t=te,ye++):(t=C,0===Oe&&c(oe)),
t!==C?(o=p(),o!==C?(Ee=n,t=ae(o),n=t):(ye=n,n=G)):(ye=n,n=G),n}function w(){var n,t,o,a;return n=ye,e.substr(ye,2)===ie?(t=ie,ye+=2):(t=C,0===Oe&&c(re)),
t!==C?(o=p(),o!==C?(125===e.charCodeAt(ye)?(a=de,ye++):(a=C,0===Oe&&c(se)),a!==C?(Ee=n,t=ce(o),n=t):(ye=n,n=G)):(ye=n,n=G)):(ye=n,n=G),n}function p(){var n,t,o,a,i;
if(n=ye,t=v(),t!==C)if(46===e.charCodeAt(ye)?(o=le,ye++):(o=C,0===Oe&&c(fe)),o!==C){if(a=[],i=p(),i!==C)for(;i!==C;)a.push(i),i=p();else a=G;a!==C?(Ee=n,
t=ue(),n=t):(ye=n,n=G)}else ye=n,n=G;else ye=n,n=G;return n===C&&(n=v()),n}function v(){var n,t,o,a;if(n=ye,me.test(e.charAt(ye))?(t=e.charAt(ye),ye++):(t=C,
0===Oe&&c(Ae)),t!==C){for(o=[],ge.test(e.charAt(ye))?(a=e.charAt(ye),ye++):(a=C,0===Oe&&c(he));a!==C;)o.push(a),ge.test(e.charAt(ye))?(a=e.charAt(ye),ye++):(a=C,
0===Oe&&c(he));o!==C?(Ee=n,t=ne(),n=t):(ye=n,n=G)}else ye=n,n=G;return n}function S(){var e,n,t,o,a;if(e=ye,n=[],t=ye,o=ye,Oe++,a=u(),a===C&&(a=w()),Oe--,
a===C?o=_:(ye=o,o=G),o!==C?(a=y(),a!==C?(Ee=t,o=we(a),t=o):(ye=t,t=G)):(ye=t,t=G),t!==C)for(;t!==C;)n.push(t),t=ye,o=ye,Oe++,a=u(),a===C&&(a=w()),Oe--,
a===C?o=_:(ye=o,o=G),o!==C?(a=y(),a!==C?(Ee=t,o=we(a),t=o):(ye=t,t=G)):(ye=t,t=G);else n=G;return n!==C&&(Ee=e,n=pe(n)),e=n}function y(){var n,t,o;return n=ye,
92===e.charCodeAt(ye)?(t=W,ye++):(t=C,0===Oe&&c(X)),t!==C?(ve.test(e.charAt(ye))?(o=e.charAt(ye),ye++):(o=C,0===Oe&&c(Se)),o!==C?(Ee=n,t=$(o),n=t):(ye=n,
n=G)):(ye=n,n=G),n===C&&(e.length>ye?(n=e.charAt(ye),ye++):(n=C,0===Oe&&c(ee))),n}function E(e){for(var n=[],t=0;t<e.length;t++)void 0===e[t].strict&&n.push(e[t].text);
return n}function N(e){for(var n={},t=0;t<e.length;t++)void 0!==e[t].strict&&(n[e[t].strict]=e[t].text);return n}var B=arguments.length>1?arguments[1]:{},C={},I={
start:f},O=f,x=[],G=C,R="((",T={type:"literal",value:"((",description:'"(("'},Q="))",V={type:"literal",value:"))",description:'"))"'},b=null,k=function(e,n){
return{type:"plural",forms:E(e),strict:N(e),anchor:n||"count"}},D="|",F={type:"literal",value:"|",description:'"|"'},P=function(e,n){return[e].concat(n);
},U=function(e){return[e]},j="=",q={type:"literal",value:"=",description:'"="'},z=/^[0-9]/,H={type:"class",value:"[0-9]",description:"[0-9]"},J=" ",K={
type:"literal",value:" ",description:'" "'},L=function(e,n){return{strict:e.join(""),text:n.join("")}},M=function(){return{text:t()}},W="\\",X={type:"literal",
value:"\\",description:'"\\\\"'},Y=/^[\\|)(]/,Z={type:"class",value:"[\\\\|)(]",description:"[\\\\|)(]"},$=function(e){return e},_=void 0,ee={type:"any",
description:"any character"},ne=function(){return t()},te=":",oe={type:"literal",value:":",description:'":"'},ae=function(e){return e},ie="#{",re={type:"literal",
value:"#{",description:'"#{"'},de="}",se={type:"literal",value:"}",description:'"}"'},ce=function(e){return{type:"variable",anchor:e}},le=".",fe={type:"literal",
value:".",description:'"."'},ue=function(){return t()},me=/^[a-zA-Z_$]/,Ae={type:"class",value:"[a-zA-Z_$]",description:"[a-zA-Z_$]"},ge=/^[a-zA-Z0-9_$]/,he={
type:"class",value:"[a-zA-Z0-9_$]",description:"[a-zA-Z0-9_$]"},we=function(e){return e},pe=function(e){return{type:"literal",text:e.join("")}},ve=/^[\\#()|]/,Se={
type:"class",value:"[\\\\#()|]",description:"[\\\\#()|]"},ye=0,Ee=0,Ne=0,Be={line:1,column:1,seenCR:!1},Ce=0,Ie=[],Oe=0,xe;if("startRule"in B){if(!(B.startRule in I))throw new Error("Can't start parsing from rule \""+B.startRule+'".');
O=I[B.startRule]}if(xe=O(),xe!==C&&ye===e.length)return xe;throw xe!==C&&ye<e.length&&c({type:"end",description:"end of input"}),l(null,Ie,Ce)}return e(n,Error),
{SyntaxError:n,parse:t}}()},{}],5:[function(e,n,t){"use strict";function o(e){var n;return A[e]?e:(n=e.toLowerCase().replace("_","-"),A[n]?n:(n=n.split("-")[0],
A[n]?n:null))}function a(e){var n=o(e);return A[n]?A[n].c:null}function i(e,n){var t=o(e);if(!t)return-1;if(!A[t].cFn)return 0;var a=String(n),i=a.indexOf(".")<0?"":a.split(".")[1],r=i.length,d=+n,s=+a.split(".")[0],c=0===i.length?0:+i.replace(/0+$/,"");
return A[t].cFn(d,s,r,+i,c)}function r(e,n){var t=o(e);return t?A[t].c[i(t,n)]:null}function d(e){var n=o(e);return A[n]?A[n].o:null}function s(e,n){var t=o(e);
if(!t)return-1;if(!A[t].oFn)return 0;var a=String(n),i=a.indexOf(".")<0?"":a.split(".")[1],r=i.length,d=+n,s=+a.split(".")[0],c=0===i.length?0:+i.replace(/0+$/,"");
return A[t].oFn(d,s,r,+i,c)}function c(e,n){var t=o(e);return A[t]?A[t].o[s(t,n)]:null}function l(e){return g[e]}function f(e,n){var t;for(n.c=n.c?n.c.map(l):["other"],
n.o=n.o?n.o.map(l):["other"],t=0;t<e.length;t++)A[e[t]]=n}function u(e,n,t){return t>=e&&n>=t&&t%1===0}function m(e,n){return e.indexOf(n)>=0}var A={};n.exports=r,
n.exports.indexOf=i,n.exports.forms=a,n.exports.ordinal=c,n.exports.ordinal.indexOf=s,n.exports.ordinal.forms=d;var g=["zero","one","two","few","many","other"];
f(["af","asa","bem","bez","bg","brx","ce","cgg","chr","ckb","dv","ee","el","eo","es","eu","fo","fur","gsw","ha","haw","jgo","jmc","kaj","kcg","kkj","kl","ks","ksb","ku","ky","lb","lg","mas","mgo","ml","mn","nah","nb","nd","nn","nnh","no","nr","ny","nyn","om","or","os","pap","ps","rm","rof","rwk","saq","sdh","seh","sn","so","ss","ssy","st","syr","ta","te","teo","tig","tk","tn","tr","ts","ug","uz","ve","vo","vun","wae","xh","xog"],{
c:[1,5],cFn:function(e){return 1===e?0:1}}),f(["ak","bh","guw","ln","mg","nso","pa","ti","wa"],{c:[1,5],cFn:function(e){return u(0,1,e)?0:1}}),f(["am","fa","kn","zu"],{
c:[1,5],cFn:function(e,n){return 0===n||1===e?0:1}}),f(["ar","ars"],{c:[0,1,2,3,4,5],cFn:function(e){var n=e%100;return 0===e?0:1===e?1:2===e?2:u(3,10,n)?3:u(11,99,n)?4:5;
}}),f(["as","bn"],{c:[1,5],cFn:function(e,n){return 0===n||1===e?0:1},o:[1,2,3,4,5],oFn:function(e){return m([1,5,7,8,9,10],e)?0:m([2,3],e)?1:4===e?2:6===e?3:4;
}}),f(["ast","de","et","fi","fy","gl","ji","nl","sw","ur","yi"],{c:[1,5],cFn:function(e,n,t){return 1===n&&0===t?0:1}}),f(["az"],{c:[1,5],cFn:function(e){
return 1===e?0:1},o:[1,3,4,5],oFn:function(e,n){var t=n%10,o=n%100,a=n%1e3;return m([1,2,5,7,8],t)||m([20,50,70,80],o)?0:m([3,4],t)||m([100,200,300,400,500,600,700,800,900],a)?1:0===n||6===t||m([40,60,90],o)?2:3;
}}),f(["be"],{c:[1,3,4,5],cFn:function(e){var n=e%10,t=e%100;return 1===n&&11!==t?0:u(2,4,n)&&!u(12,14,t)?1:0===n||u(5,9,n)||u(11,14,t)?2:3},o:[3,5],oFn:function(e){
var n=e%10,t=e%100;return m([2,3],n)&&!m([12,13],t)?0:1}}),f(["bm","bo","dz","id","ig","ii","in","ja","jbo","jv","jw","kde","kea","km","ko","lkt","my","nqo","root","sah","ses","sg","th","to","wo","yo","yue","zh"],{}),
f(["br"],{c:[1,2,3,4,5],cFn:function(e){var n=e%10,t=e%100,o=e%1e6;return 1!==n||m([11,71,91],t)?2!==n||m([12,72,92],t)?!u(3,4,n)&&9!==n||u(10,19,t)||u(70,79,t)||u(90,99,t)?0!==e&&0===o?3:4:2:1:0;
}}),f(["bs","hr","sh","sr"],{c:[1,3,5],cFn:function(e,n,t,o){var a=n%10,i=n%100,r=o%10,d=o%100;return 0===t&&1===a&&11!==i||1===r&&11!==d?0:0===t&&u(2,4,a)&&!u(12,14,i)||u(2,4,r)&&!u(12,14,d)?1:2;
}}),f(["ca"],{c:[1,5],cFn:function(e,n,t){return 1===n&&0===t?0:1},o:[1,2,3,5],oFn:function(e){return m([1,3],e)?0:2===e?1:4===e?2:3}}),f(["cs","sk"],{
c:[1,3,4,5],cFn:function(e,n,t){return 1===n&&0===t?0:u(2,4,n)&&0===t?1:0!==t?2:3}}),f(["cy"],{c:[0,1,2,3,4,5],cFn:function(e){return 0===e?0:1===e?1:2===e?2:3===e?3:6===e?4:5;
},o:[0,1,2,3,4,5],oFn:function(e){return m([0,7,8,9],e)?0:1===e?1:2===e?2:m([3,4],e)?3:m([5,6],e)?4:5}}),f(["da"],{c:[1,5],cFn:function(e,n,t,o,a){return 1===e||0!==a&&m([0,1],n)?0:1;
}}),f(["dsb","hsb"],{c:[1,2,3,5],cFn:function(e,n,t,o){var a=n%100,i=o%100;return 0===t&&1===a||1===i?0:0===t&&2===a||2===i?1:0===t&&u(3,4,a)||u(3,4,i)?2:3;
}}),f(["en"],{c:[1,5],cFn:function(e,n,t){return 1===n&&0===t?0:1},o:[1,2,3,5],oFn:function(e){var n=e%10,t=e%100;return 1===n&&11!==t?0:2===n&&12!==t?1:3===n&&13!==t?2:3;
}}),f(["ff","kab"],{c:[1,5],cFn:function(e,n){return m([0,1],n)?0:1}}),f(["fil","tl"],{c:[1,5],cFn:function(e,n,t,o){var a=n%10,i=o%10;return 0===t&&m([1,2,3],n)||0===t&&!m([4,6,9],a)||0!==t&&!m([4,6,9],i)?0:1;
},o:[1,5],oFn:function(e){return 1===e?0:1}}),f(["fr","hy"],{c:[1,5],cFn:function(e,n){return m([0,1],n)?0:1},o:[1,5],oFn:function(e){return 1===e?0:1}
}),f(["ga"],{c:[1,2,3,4,5],cFn:function(e){return 1===e?0:2===e?1:u(3,6,e)?2:u(7,10,e)?3:4},o:[1,5],oFn:function(e){return 1===e?0:1}}),f(["gd"],{c:[1,2,3,5],
cFn:function(e){return m([1,11],e)?0:m([2,12],e)?1:u(3,10,e)||u(13,19,e)?2:3}}),f(["gu","hi"],{c:[1,5],cFn:function(e,n){return 0===n||1===e?0:1},o:[1,2,3,4,5],
oFn:function(e){return 1===e?0:m([2,3],e)?1:4===e?2:6===e?3:4}}),f(["gv"],{c:[1,2,3,4,5],cFn:function(e,n,t){var o=n%10,a=n%100;return 0===t&&1===o?0:0===t&&2===o?1:0===t&&m([0,20,40,60,80],a)?2:0!==t?3:4;
}}),f(["he","iw"],{c:[1,2,4,5],cFn:function(e,n,t){var o=e%10;return 1===n&&0===t?0:2===n&&0===t?1:0!==t||u(0,10,e)||0!==o?3:2}}),f(["hu"],{c:[1,5],cFn:function(e){
return 1===e?0:1},o:[1,5],oFn:function(e){return m([1,5],e)?0:1}}),f(["is"],{c:[1,5],cFn:function(e,n,t,o,a){var i=n%10,r=n%100;return 0===a&&1===i&&11!==r||0!==a?0:1;
}}),f(["it"],{c:[1,5],cFn:function(e,n,t){return 1===n&&0===t?0:1},o:[4,5],oFn:function(e){return m([11,8,80,800],e)?0:1}}),f(["iu","kw","naq","se","sma","smi","smj","smn","sms"],{
c:[1,2,5],cFn:function(e){return 1===e?0:2===e?1:2}}),f(["ka"],{c:[1,5],cFn:function(e){return 1===e?0:1},o:[1,4,5],oFn:function(e,n){var t=n%100;return 1===n?0:0===n||u(2,20,t)||40===t||60===t||80===t?1:2;
}}),f(["kk"],{c:[1,5],cFn:function(e){return 1===e?0:1},o:[4,5],oFn:function(e){var n=e%10;return 6===n||9===n||0===n&&0!==e?0:1}}),f(["ksh"],{c:[0,1,5],
cFn:function(e){return 0===e?0:1===e?1:2}}),f(["lag"],{c:[0,1,5],cFn:function(e,n){return 0===e?0:m([0,1],n)&&0!==e?1:2}}),f(["lo","ms","vi"],{o:[1,5],
oFn:function(e){return 1===e?0:1}}),f(["lt"],{c:[1,3,4,5],cFn:function(e,n,t,o){var a=e%10,i=e%100;return 1!==a||u(11,19,i)?u(2,9,a)&&!u(11,19,i)?1:0!==o?2:3:0;
}}),f(["lv","prg"],{c:[0,1,5],cFn:function(e,n,t,o){var a=e%10,i=e%100,r=o%100,d=o%10;return 0===a||u(11,19,i)||2===t&&u(11,19,r)?0:1===a&&11!==i||2===t&&1===d&&11!==r||2!==t&&1===d?1:2;
}}),f(["mk"],{c:[1,5],cFn:function(e,n,t,o){var a=n%10,i=o%10;return 0===t&&1===a||1===i?0:1},o:[1,2,4,5],oFn:function(e,n){var t=n%10,o=n%100;return 1===t&&11!==o?0:2===t&&12!==o?1:m([7,8],t)&&!m([17,18],o)?2:3;
}}),f(["mo","ro"],{c:[1,3,5],cFn:function(e,n,t){var o=e%100;return 1===n&&0===t?0:0!==t||0===e||1!==e&&u(1,19,o)?1:2},o:[1,5],oFn:function(e){return 1===e?0:1;
}}),f(["mr"],{c:[1,5],cFn:function(e,n){return 0===n||1===e?0:1},o:[1,2,3,5],oFn:function(e){return 1===e?0:m([2,3],e)?1:4===e?2:3}}),f(["mt"],{c:[1,3,4,5],
cFn:function(e){var n=e%100;return 1===e?0:0===e||u(2,10,n)?1:u(11,19,n)?2:3}}),f(["ne"],{c:[1,5],cFn:function(e){return 1===e?0:1},o:[1,5],oFn:function(e){
return u(1,4,e)?0:1}}),f(["pl"],{c:[1,3,4,5],cFn:function(e,n,t){var o=n%10,a=n%100;return 1===n&&0===t?0:0===t&&u(2,4,o)&&!u(12,14,a)?1:0===t&&1!==n&&u(0,1,o)||0===t&&u(5,9,o)||0===t&&u(12,14,a)?2:3;
}}),f(["pt"],{c:[1,5],cFn:function(e){return u(0,2,e)&&2!==e?0:1}}),f(["pt-pt"],{c:[1,5],cFn:function(e,n,t){return 1===e&&0===t?0:1}}),f(["ru"],{c:[1,3,4,5],
cFn:function(e,n,t){var o=n%10,a=n%100;return 0===t&&1===o&&11!==a?0:0===t&&u(2,4,o)&&!u(12,14,a)?1:0===t&&0===o||0===t&&u(5,9,o)||0===t&&u(11,14,a)?2:3;
}}),f(["shi"],{c:[1,3,5],cFn:function(e,n){return 0===n||1===e?0:u(2,10,e)?1:2}}),f(["si"],{c:[1,5],cFn:function(e,n,t,o){return m([0,1],e)||0===n&&1===o?0:1;
}}),f(["sl"],{c:[1,2,3,5],cFn:function(e,n,t){var o=n%100;return 0===t&&1===o?0:0===t&&2===o?1:0===t&&u(3,4,o)||0!==t?2:3}}),f(["sq"],{c:[1,5],cFn:function(e){
return 1===e?0:1},o:[1,4,5],oFn:function(e){var n=e%10,t=e%100;return 1===e?0:4===n&&14!==t?1:2}}),f(["sv"],{c:[1,5],cFn:function(e,n,t){return 1===n&&0===t?0:1;
},o:[1,5],oFn:function(e){var n=e%10,t=e%100;return m([1,2],n)&&!m([11,12],t)?0:1}}),f(["tzm"],{c:[1,5],cFn:function(e){return u(0,1,e)||u(11,99,e)?0:1;
}}),f(["uk"],{c:[1,3,4,5],cFn:function(e,n,t){var o=n%10,a=n%100;return 0===t&&1===o&&11!==a?0:0===t&&u(2,4,o)&&!u(12,14,a)?1:0===t&&0===o||0===t&&u(5,9,o)||0===t&&u(11,14,a)?2:3;
},o:[3,5],oFn:function(e){var n=e%10,t=e%100;return 3===n&&13!==t?0:1}})},{}],6:[function(e,n,t){!function(){function e(e,n){S[e]||("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[WARNING] "+e+" is deprecated and will be removed in version 1.0. Instead, use `"+n+"`."),
S[e]=!0)}function t(e){e.localize=h.localize.bind(h),e.timezone=h.timezone.bind(h),e.utc=h.utc.bind(h)}function o(n,t,o){t&&t.days&&(o=t,t=void 0),o&&e("`"+v+"(format, [date], [locale])`","var s = "+v+".localize(locale); s(format, [date])");
var a=o?h.localize(o):h;return a(n,t)}function a(n,t,o){o?e("`"+v+".strftime(format, [date], [locale])`","var s = "+v+".localize(locale); s(format, [date])"):e("`"+v+".strftime(format, [date])`",v+"(format, [date])");
var a=o?h.localize(o):h;return a(n,t)}function i(n,t,o,a){"number"!=typeof o&&"string"!=typeof o||null!=a||(a=o,o=void 0),o?e("`"+v+".strftimeTZ(format, date, locale, tz)`","var s = "+v+".localize(locale).timezone(tz); s(format, [date])` or `var s = "+v+".localize(locale); s.timezone(tz)(format, [date])"):e("`"+v+".strftimeTZ(format, date, tz)`","var s = "+v+".timezone(tz); s(format, [date])` or `"+v+".timezone(tz)(format, [date])");
var i=(o?h.localize(o):h).timezone(a);return i(n,t)}function r(n,t,o){o?e("`"+v+".strftimeUTC(format, date, locale)`","var s = "+v+".localize(locale).utc(); s(format, [date])"):e("`"+v+".strftimeUTC(format, [date])`","var s = "+v+".utc(); s(format, [date])");
var a=o?y.localize(o):y;return a(n,t)}function d(n){return e("`"+v+".localizedStrftime(locale)`",v+".localize(locale)"),h.localize(n)}function s(e,n,t){
function o(e,n){var t;if(n)t=n.getTime(),d&&(n=new Date(n.getTime()+A(n)+r));else{var o=Date.now();o>h?(h=o,w=new Date(h),t=h,d&&(w=new Date(h+A(w)+r))):t=h,
n=w}return a(e,n,i,t)}function a(e,n,t,o){for(var i="",s=null,A=!1,g=e.length,h=!1,w=0;g>w;w++){var p=e.charCodeAt(w);if(A!==!0)37!==p?i+=e[w]:A=!0;else{
if(45===p){s="";continue}if(95===p){s=" ";continue}if(48===p){s="0";continue}if(58===p){h&&"undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[WARNING] detected use of unsupported %:: or %::: modifiers to strftime"),
h=!0;continue}switch(p){case 65:i+=t.days[n.getDay()];break;case 66:i+=t.months[n.getMonth()];break;case 67:i+=c(Math.floor(n.getFullYear()/100),s);break;
case 68:i+=a(t.formats.D,n,t,o);break;case 70:i+=a(t.formats.F,n,t,o);break;case 72:i+=c(n.getHours(),s);break;case 73:i+=c(f(n.getHours()),s);break;case 76:
i+=l(Math.floor(o%1e3));break;case 77:i+=c(n.getMinutes(),s);break;case 80:i+=n.getHours()<12?t.am:t.pm;break;case 82:i+=a(t.formats.R,n,t,o);break;case 83:
i+=c(n.getSeconds(),s);break;case 84:i+=a(t.formats.T,n,t,o);break;case 85:i+=c(u(n,"sunday"),s);break;case 87:i+=c(u(n,"monday"),s);break;case 88:i+=a(t.formats.X,n,t,o);
break;case 89:i+=n.getFullYear();break;case 90:if(d&&0===r)i+="GMT";else{var v=n.toString().match(/\(([\w\s]+)\)/);i+=v&&v[1]||""}break;case 97:i+=t.shortDays[n.getDay()];
break;case 98:i+=t.shortMonths[n.getMonth()];break;case 99:i+=a(t.formats.c,n,t,o);break;case 100:i+=c(n.getDate(),s);break;case 101:i+=c(n.getDate(),null==s?" ":s);
break;case 104:i+=t.shortMonths[n.getMonth()];break;case 106:var S=new Date(n.getFullYear(),0,1),y=Math.ceil((n.getTime()-S.getTime())/864e5);i+=l(y);break;
case 107:i+=c(n.getHours(),null==s?" ":s);break;case 108:i+=c(f(n.getHours()),null==s?" ":s);break;case 109:i+=c(n.getMonth()+1,s);break;case 110:i+="\n";
break;case 111:i+=String(n.getDate())+m(n.getDate());break;case 112:i+=n.getHours()<12?t.AM:t.PM;break;case 114:i+=a(t.formats.r,n,t,o);break;case 115:
i+=Math.floor(o/1e3);break;case 116:i+="	";break;case 117:var y=n.getDay();i+=0===y?7:y;break;case 118:i+=a(t.formats.v,n,t,o);break;case 119:i+=n.getDay();
break;case 120:i+=a(t.formats.x,n,t,o);break;case 121:i+=(""+n.getFullYear()).slice(2);break;case 122:if(d&&0===r)i+=h?"+00:00":"+0000";else{var E;E=0!==r?r/6e4:-n.getTimezoneOffset();
var N=0>E?"-":"+",B=h?":":"",C=Math.floor(Math.abs(E/60)),I=Math.abs(E%60);i+=N+c(C)+B+c(I)}break;default:i+=e[w]}s=null,A=!1}}return i}var i=e||g,r=n||0,d=t||!1,h=0,w,p=o;
return p.localize=function(e){return new s(e||i,r,d)},p.timezone=function(e){var n=r,t=d,o=typeof e;if("number"===o||"string"===o)if(t=!0,"string"===o){
var a="-"===e[0]?-1:1,c=parseInt(e.slice(1,3),10),l=parseInt(e.slice(3,5),10);n=a*(60*c+l)*60*1e3}else"number"===o&&(n=60*e*1e3);return new s(i,n,t)},p.utc=function(){
return new s(i,r,!0)},p}function c(e,n){return""===n||e>9?e:(null==n&&(n="0"),n+e)}function l(e){return e>99?e:e>9?"0"+e:"00"+e}function f(e){return 0===e?12:e>12?e-12:e;
}function u(e,n){n=n||"sunday";var t=e.getDay();"monday"===n&&(0===t?t=6:t--);var o=Date.UTC(e.getFullYear(),0,1),a=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()),i=Math.floor((a-o)/864e5),r=(i+7-t)/7;
return Math.floor(r)}function m(e){var n=e%10,t=e%100;if(t>=11&&13>=t||0===n||n>=4)return"th";switch(n){case 1:return"st";case 2:return"nd";case 3:return"rd";
}}function A(e){return 6e4*(e.getTimezoneOffset()||0)}var g={days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
AM:"AM",PM:"PM",am:"am",pm:"pm",formats:{D:"%m/%d/%y",F:"%Y-%m-%d",R:"%H:%M",T:"%H:%M:%S",X:"%T",c:"%a %b %d %X %Y",r:"%I:%M:%S %p",v:"%e-%b-%Y",x:"%D"
}},h=new s(g,0,!1),w="undefined"!=typeof n,p;w?(p=n.exports=o,p.strftime=a):(p=function(){return this||(1,eval)("this")}(),p.strftime=o);var v=w?"require('strftime')":"strftime",S={};
p.strftimeTZ=i,p.strftimeUTC=r,p.localizedStrftime=d,t(o),t(a);var y=h.utc();"function"!=typeof Date.now&&(Date.now=function(){return+new Date})}()},{}]
},{},[3,6,1]),window.l10n.load({fallback:{},locales:{en:{"formatting.date.abbr_day_names":["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],"formatting.date.abbr_month_names":[null,"Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
"formatting.date.day_names":["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"formatting.date.formats.default":"%m-%d-%Y","formatting.date.formats.long":"%B %d, %Y",
"formatting.date.formats.short":"%B %d","formatting.date.formats.shorter":"%b %d","formatting.date.formats.mysql":"%Y-%m-%d %T","formatting.date.formats.mysql_date":"%Y-%m-%d",
"formatting.date.formats.rfc2822":"%a, %d %b %Y %T %z","formatting.date.month_names":[null,"January","February","March","April","May","June","July","August","September","October","November","December"],
"formatting.date.order":[":month",":day",":year"],"formatting.datetime.distance_in_words.about_x_hours":"about #{count} ((hour|hours))","formatting.datetime.distance_in_words.about_x_months":"about #{count} ((month|months))",
"formatting.datetime.distance_in_words.about_x_years":"about #{count} ((year|years))","formatting.datetime.distance_in_words.almost_x_years":"almost ((year|years))",
"formatting.datetime.distance_in_words.half_a_minute":"half a minute","formatting.datetime.distance_in_words.less_than_x_minutes":"((1= less than a minute|less than #{count} minutes))",
"formatting.datetime.distance_in_words.less_than_x_seconds":"((1=less than 1 second|less than #{count} seconds))","formatting.datetime.distance_in_words.over_x_years":"((1= over 1 year|over #{count} years))",
"formatting.datetime.distance_in_words.x_days":"((1= 1 day|#{count} days))","formatting.datetime.distance_in_words.x_minutes":"((1= 1 minute|#{count} minutes))",
"formatting.datetime.distance_in_words.x_months":"((1= 1 month|#{count} months))","formatting.datetime.distance_in_words.x_seconds":"((1= 1 second|#{count} seconds))",
"formatting.datetime.prompts.day":"Day","formatting.datetime.prompts.hour":"Hour","formatting.datetime.prompts.minute":"Minute","formatting.datetime.prompts.month":"Month",
"formatting.datetime.prompts.second":"Seconds","formatting.datetime.prompts.year":"Year","formatting.number.currency.default":"USD","formatting.number.currency.RUR.precision":0,
"formatting.number.currency.USD.precision":2,"formatting.number.currency.format.delimiter":",","formatting.number.currency.format.format":"%u%n","formatting.number.currency.format.precision":2,
"formatting.number.currency.format.separator":".","formatting.number.currency.format.significant":!1,"formatting.number.currency.format.strip_insignificant_zeros":!1,
"formatting.number.currency.format.unit":"$","formatting.number.format.delimiter":",","formatting.number.format.precision":3,"formatting.number.format.separator":".",
"formatting.number.format.significant":!1,"formatting.number.format.strip_insignificant_zeros":!1,"formatting.number.human.decimal_units.format":"%n %u",
"formatting.number.human.decimal_units.units.billion":"Billion","formatting.number.human.decimal_units.units.million":"Million","formatting.number.human.decimal_units.units.quadrillion":"Quadrillion",
"formatting.number.human.decimal_units.units.thousand":"Thousand","formatting.number.human.decimal_units.units.trillion":"Trillion","formatting.number.human.decimal_units.units.unit":"",
"formatting.number.human.format.delimiter":"","formatting.number.human.format.precision":3,"formatting.number.human.format.significant":!0,"formatting.number.human.format.strip_insignificant_zeros":!0,
"formatting.number.human.storage_units.format":"%n %u","formatting.number.human.storage_units.units.byte.one":"Byte","formatting.number.human.storage_units.units.byte.other":"Bytes",
"formatting.number.human.storage_units.units.gb":"GB","formatting.number.human.storage_units.units.kb":"KB","formatting.number.human.storage_units.units.mb":"MB",
"formatting.number.human.storage_units.units.tb":"TB","formatting.number.percentage.format.delimiter":"","formatting.number.percentage.format.format":"%n%",
"formatting.number.precision.format.delimiter":"","formatting.support.array.last_word_connector":", and ","formatting.support.array.two_words_connector":" and ",
"formatting.support.array.words_connector":", ","formatting.time.am":"am","formatting.time.formats.default":"%a, %d %b %Y %I:%M:%S %p %Z","formatting.time.formats.long":"%B %d, %Y %I:%M %p",
"formatting.time.formats.short":"%d %b %I:%M %p","formatting.time.pm":"pm"}}}),window.l10n.load({fallback:{},locales:{ru:{"formatting.date.abbr_day_names":["Вс","Пн","Вт","Ср","Чт","Пт","Сб"],
"formatting.date.abbr_month_names":[null,"янв.","февр.","марта","апр.","мая","июня","июля","авг.","сент.","окт.","нояб.","дек."],"formatting.date.day_names":["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"],
"formatting.date.formats.default":"%d.%m.%Y","formatting.date.formats.long":"%-d %B %Y","formatting.date.formats.short":"%-d %B","formatting.date.formats.shorter":"%-d %b",
"formatting.date.formats.mysql":"%Y-%m-%d %T","formatting.date.formats.mysql_date":"%Y-%m-%d","formatting.date.formats.rfc2822":"%a, %d %b %Y %T %z","formatting.date.month_names":[null,"января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
"formatting.date.order":["day","month","year"],"formatting.datetime.distance_in_words.about_x_hours":"((около #{count} часа|около #{count} часов|около #{count} часов))",
"formatting.datetime.distance_in_words.about_x_months":"((около #{count} месяца|около #{count} месяцев))","formatting.datetime.distance_in_words.about_x_years":"((около #{count} года|около #{count} лет))",
"formatting.datetime.distance_in_words.almost_x_years":"((1= почти 1 год|почти #{count} года|почти #{count} лет))","formatting.datetime.distance_in_words.half_a_minute":"меньше минуты",
"formatting.datetime.distance_in_words.less_than_x_minutes":"((меньше #{count} минуты|меньше #{count} минут))","formatting.datetime.distance_in_words.less_than_x_seconds":"((меньше #{count} секунды|меньше #{count} секунд))",
"formatting.datetime.distance_in_words.over_x_years":"((больше #{count} года|больше #{count} лет))","formatting.datetime.distance_in_words.x_days":"((#{count} день|#{count} дня|#{count} дней))",
"formatting.datetime.distance_in_words.x_minutes":"((#{count} минуту|#{count} минуты|#{count} минут))","formatting.datetime.distance_in_words.x_months":"((#{count} месяц|#{count} месяца|#{count} месяцев))",
"formatting.datetime.distance_in_words.x_seconds":"((#{count} секундy|#{count} секунды|#{count} секунд))","formatting.datetime.prompts.day":"День","formatting.datetime.prompts.hour":"Часов",
"formatting.datetime.prompts.minute":"Минут","formatting.datetime.prompts.month":"Месяц","formatting.datetime.prompts.second":"Секунд","formatting.datetime.prompts.year":"Год",
"formatting.number.currency.default":"RUR","formatting.number.currency.RUR.precision":0,"formatting.number.currency.USD.precision":2,"formatting.number.currency.format.delimiter":" ",
"formatting.number.currency.format.format":"%n %u","formatting.number.currency.format.precision":2,"formatting.number.currency.format.separator":",","formatting.number.currency.format.significant":!1,
"formatting.number.currency.format.strip_insignificant_zeros":!1,"formatting.number.currency.format.unit":"руб.","formatting.number.format.delimiter":" ",
"formatting.number.format.precision":3,"formatting.number.format.separator":",","formatting.number.format.significant":!1,"formatting.number.format.strip_insignificant_zeros":!1,
"formatting.number.human.decimal_units.format":"%n %u","formatting.number.human.decimal_units.units.billion.few":"миллиардов","formatting.number.human.decimal_units.units.billion.many":"миллиардов",
"formatting.number.human.decimal_units.units.billion.one":"миллиард","formatting.number.human.decimal_units.units.billion.other":"миллиардов","formatting.number.human.decimal_units.units.million.few":"миллионов",
"formatting.number.human.decimal_units.units.million.many":"миллионов","formatting.number.human.decimal_units.units.million.one":"миллион","formatting.number.human.decimal_units.units.million.other":"миллионов",
"formatting.number.human.decimal_units.units.quadrillion.few":"квадриллионов","formatting.number.human.decimal_units.units.quadrillion.many":"квадриллионов",
"formatting.number.human.decimal_units.units.quadrillion.one":"квадриллион","formatting.number.human.decimal_units.units.quadrillion.other":"квадриллионов",
"formatting.number.human.decimal_units.units.thousand.few":"тысяч","formatting.number.human.decimal_units.units.thousand.many":"тысяч","formatting.number.human.decimal_units.units.thousand.one":"тысяча",
"formatting.number.human.decimal_units.units.thousand.other":"тысяч","formatting.number.human.decimal_units.units.trillion.few":"триллионов","formatting.number.human.decimal_units.units.trillion.many":"триллионов",
"formatting.number.human.decimal_units.units.trillion.one":"триллион","formatting.number.human.decimal_units.units.trillion.other":"триллионов","formatting.number.human.decimal_units.units.unit":"",
"formatting.number.human.format.delimiter":"","formatting.number.human.format.precision":1,"formatting.number.human.format.significant":!1,"formatting.number.human.format.strip_insignificant_zeros":!1,
"formatting.number.human.storage_units.format":"%n %u","formatting.number.human.storage_units.units.byte.few":"байта","formatting.number.human.storage_units.units.byte.many":"байт",
"formatting.number.human.storage_units.units.byte.one":"байт","formatting.number.human.storage_units.units.byte.other":"байта","formatting.number.human.storage_units.units.gb":"ГБ",
"formatting.number.human.storage_units.units.kb":"КБ","formatting.number.human.storage_units.units.mb":"МБ","formatting.number.human.storage_units.units.tb":"ТБ",
"formatting.number.percentage.format.delimiter":"","formatting.number.precision.format.delimiter":"","formatting.support.array.last_word_connector":" и ",
"formatting.support.array.two_words_connector":" и ","formatting.support.array.words_connector":", ","formatting.time.am":"утра","formatting.time.formats.default":"%a, %d %b %Y, %H:%M:%S %z",
"formatting.time.formats.long":"%d %B %Y, %H:%M","formatting.time.formats.short":"%d %b, %H:%M","formatting.time.pm":"вечера"}}});var locale=locale||{};
ru?(locale.roundPrice=function(e){return Math.round(e)},locale.formatPrice=function(e,n,t){return e=1*e,t&&(e=locale.roundPrice(e)),e=e.toString().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g,"$1&nbsp;"),
n&&(e+="&nbsp;р."),e}):(locale.roundPrice=function(e){return parseFloat(e).toFixed(2)},locale.formatPrice=function(e,n,t){return e=1*e,t&&(e=locale.roundPrice(e)),
e=e.toString().replace(/(\d)(?=(\d\d\d)+([^\d]|$))/g,"$1,"),n&&(e="$"+e),e}),function(){var e=this,n=e.Backbone,t=[],o=t.push,a=t.slice,i=t.splice,r;r="undefined"!=typeof exports?exports:e.Backbone={},
r.VERSION="1.0.0";var d=e._;d||"undefined"==typeof require||(d=require("underscore")),r.$=e.jQuery||e.Zepto||e.ender||e.$,r.noConflict=function(){return e.Backbone=n,
this},r.emulateHTTP=!1,r.emulateJSON=!1;var s=r.Events={on:function(e,n,t){if(!l(this,"on",e,[n,t])||!n)return this;this._events||(this._events={});var o=this._events[e]||(this._events[e]=[]);
return o.push({callback:n,context:t,ctx:t||this}),this},once:function(e,n,t){if(!l(this,"once",e,[n,t])||!n)return this;var o=this,a=d.once(function(){
o.off(e,a),n.apply(this,arguments)});return a._callback=n,this.on(e,a,t)},off:function(e,n,t){var o,a,i,r,s,c,f,u;if(!this._events||!l(this,"off",e,[n,t]))return this;
if(!e&&!n&&!t)return this._events={},this;for(r=e?[e]:d.keys(this._events),s=0,c=r.length;c>s;s++)if(e=r[s],i=this._events[e]){if(this._events[e]=o=[],
n||t)for(f=0,u=i.length;u>f;f++)a=i[f],(n&&n!==a.callback&&n!==a.callback._callback||t&&t!==a.context)&&o.push(a);o.length||delete this._events[e]}return this;
},trigger:function(e){if(!this._events)return this;var n=a.call(arguments,1);if(!l(this,"trigger",e,n))return this;var t=this._events[e],o=this._events.all;
return t&&f(t,n),o&&f(o,arguments),this},stopListening:function(e,n,t){var o=this._listeners;if(!o)return this;var a=!n&&!t;"object"==typeof n&&(t=this),
e&&((o={})[e._listenerId]=e);for(var i in o)o[i].off(n,t,this),a&&delete this._listeners[i];return this}},c=/\s+/,l=function(e,n,t,o){if(!t)return!0;if("object"==typeof t){
for(var a in t)e[n].apply(e,[a,t[a]].concat(o));return!1}if(c.test(t)){for(var i=t.split(c),r=0,d=i.length;d>r;r++)e[n].apply(e,[i[r]].concat(o));return!1;
}return!0},f=function(e,n){var t,o=-1,a=e.length,i=n[0],r=n[1],d=n[2];switch(n.length){case 0:for(;++o<a;)(t=e[o]).callback.call(t.ctx);return;case 1:for(;++o<a;)(t=e[o]).callback.call(t.ctx,i);
return;case 2:for(;++o<a;)(t=e[o]).callback.call(t.ctx,i,r);return;case 3:for(;++o<a;)(t=e[o]).callback.call(t.ctx,i,r,d);return;default:for(;++o<a;)(t=e[o]).callback.apply(t.ctx,n);
}},u={listenTo:"on",listenToOnce:"once"};d.each(u,function(e,n){s[n]=function(n,t,o){var a=this._listeners||(this._listeners={}),i=n._listenerId||(n._listenerId=d.uniqueId("l"));
return a[i]=n,"object"==typeof t&&(o=this),n[e](t,o,this),this}}),s.bind=s.on,s.unbind=s.off,d.extend(r,s);var m=r.Model=function(e,n){var t,o=e||{};n||(n={}),
this.cid=d.uniqueId("c"),this.attributes={},d.extend(this,d.pick(n,A)),n.parse&&(o=this.parse(o,n)||{}),(t=d.result(this,"defaults"))&&(o=d.defaults({},o,t)),
this.set(o,n),this.changed={},this.initialize.apply(this,arguments)},A=["url","urlRoot","collection"];d.extend(m.prototype,s,{changed:null,validationError:null,
idAttribute:"id",initialize:function(){},toJSON:function(e){return d.clone(this.attributes)},sync:function(){return r.sync.apply(this,arguments)},get:function(e){
return this.attributes[e]},escape:function(e){return d.escape(this.get(e))},has:function(e){return null!=this.get(e)},set:function(e,n,t){var o,a,i,r,s,c,l,f;
if(null==e)return this;if("object"==typeof e?(a=e,t=n):(a={})[e]=n,t||(t={}),!this._validate(a,t))return!1;i=t.unset,s=t.silent,r=[],c=this._changing,this._changing=!0,
c||(this._previousAttributes=d.clone(this.attributes),this.changed={}),f=this.attributes,l=this._previousAttributes,this.idAttribute in a&&(this.id=a[this.idAttribute]);
for(o in a)n=a[o],d.isEqual(f[o],n)||r.push(o),d.isEqual(l[o],n)?delete this.changed[o]:this.changed[o]=n,i?delete f[o]:f[o]=n;if(!s){r.length&&(this._pending=!0);
for(var u=0,m=r.length;m>u;u++)this.trigger("change:"+r[u],this,f[r[u]],t)}if(c)return this;if(!s)for(;this._pending;)this._pending=!1,this.trigger("change",this,t);
return this._pending=!1,this._changing=!1,this},unset:function(e,n){return this.set(e,void 0,d.extend({},n,{unset:!0}))},clear:function(e){var n={};for(var t in this.attributes)n[t]=void 0;
return this.set(n,d.extend({},e,{unset:!0}))},hasChanged:function(e){return null==e?!d.isEmpty(this.changed):d.has(this.changed,e)},changedAttributes:function(e){
if(!e)return this.hasChanged()?d.clone(this.changed):!1;var n,t=!1,o=this._changing?this._previousAttributes:this.attributes;for(var a in e)d.isEqual(o[a],n=e[a])||((t||(t={}))[a]=n);
return t},previous:function(e){return null!=e&&this._previousAttributes?this._previousAttributes[e]:null},previousAttributes:function(){return d.clone(this._previousAttributes);
},fetch:function(e){e=e?d.clone(e):{},void 0===e.parse&&(e.parse=!0);var n=this,t=e.success;return e.success=function(o){return n.set(n.parse(o,e),e)?(t&&t(n,o,e),
void n.trigger("sync",n,o,e)):!1},F(this,e),this.sync("read",this,e)},save:function(e,n,t){var o,a,i,r=this.attributes;if(null==e||"object"==typeof e?(o=e,
t=n):(o={})[e]=n,o&&(!t||!t.wait)&&!this.set(o,t))return!1;if(t=d.extend({validate:!0},t),!this._validate(o,t))return!1;o&&t.wait&&(this.attributes=d.extend({},r,o)),
void 0===t.parse&&(t.parse=!0);var s=this,c=t.success;return t.success=function(e){s.attributes=r;var n=s.parse(e,t);return t.wait&&(n=d.extend(o||{},n)),
d.isObject(n)&&!s.set(n,t)?!1:(c&&c(s,e,t),void s.trigger("sync",s,e,t))},F(this,t),a=this.isNew()?"create":t.patch?"patch":"update","patch"===a&&(t.attrs=o),
i=this.sync(a,this,t),o&&t.wait&&(this.attributes=r),i},destroy:function(e){e=e?d.clone(e):{};var n=this,t=e.success,o=function(){n.trigger("destroy",n,n.collection,e);
};if(e.success=function(a){(e.wait||n.isNew())&&o(),t&&t(n,a,e),n.isNew()||n.trigger("sync",n,a,e)},this.isNew())return e.success(),!1;F(this,e);var a=this.sync("delete",this,e);
return e.wait||o(),a},url:function(){var e=d.result(this,"urlRoot")||d.result(this.collection,"url")||D();return this.isNew()?e:e+("/"===e.charAt(e.length-1)?"":"/")+encodeURIComponent(this.id);
},parse:function(e,n){return e},clone:function(){return new this.constructor(this.attributes)},isNew:function(){return null==this.id},isValid:function(e){
return this._validate({},d.extend(e||{},{validate:!0}))},_validate:function(e,n){if(!n.validate||!this.validate)return!0;e=d.extend({},this.attributes,e);
var t=this.validationError=this.validate(e,n)||null;return t?(this.trigger("invalid",this,t,d.extend(n||{},{validationError:t})),!1):!0}});var g=["keys","values","pairs","invert","pick","omit"];
d.each(g,function(e){m.prototype[e]=function(){var n=a.call(arguments);return n.unshift(this.attributes),d[e].apply(d,n)}});var h=r.Collection=function(e,n){
n||(n={}),n.url&&(this.url=n.url),n.model&&(this.model=n.model),void 0!==n.comparator&&(this.comparator=n.comparator),this._reset(),this.initialize.apply(this,arguments),
e&&this.reset(e,d.extend({silent:!0},n))},w={add:!0,remove:!0,merge:!0},p={add:!0,merge:!1,remove:!1};d.extend(h.prototype,s,{model:m,initialize:function(){},
toJSON:function(e){return this.map(function(n){return n.toJSON(e)})},sync:function(){return r.sync.apply(this,arguments)},add:function(e,n){return this.set(e,d.defaults(n||{},p));
},remove:function(e,n){e=d.isArray(e)?e.slice():[e],n||(n={});var t,o,a,i;for(t=0,o=e.length;o>t;t++)i=this.get(e[t]),i&&(delete this._byId[i.id],delete this._byId[i.cid],
a=this.indexOf(i),this.models.splice(a,1),this.length--,n.silent||(n.index=a,i.trigger("remove",i,this,n)),this._removeReference(i));return this},set:function(e,n){
n=d.defaults(n||{},w),n.parse&&(e=this.parse(e,n)),d.isArray(e)||(e=e?[e]:[]);var t,a,r,s,c,l,f=n.at,u=this.comparator&&null==f&&n.sort!==!1,m=d.isString(this.comparator)?this.comparator:null,A=[],g=[],h={};
for(t=0,a=e.length;a>t;t++)(r=this._prepareModel(e[t],n))&&((c=this.get(r))?(n.remove&&(h[c.cid]=!0),n.merge&&(c.set(r.attributes,n),u&&!l&&c.hasChanged(m)&&(l=!0))):n.add&&(A.push(r),
r.on("all",this._onModelEvent,this),this._byId[r.cid]=r,null!=r.id&&(this._byId[r.id]=r)));if(n.remove){for(t=0,a=this.length;a>t;++t)h[(r=this.models[t]).cid]||g.push(r);
g.length&&this.remove(g,n)}if(A.length&&(u&&(l=!0),this.length+=A.length,null!=f?i.apply(this.models,[f,0].concat(A)):o.apply(this.models,A)),l&&this.sort({
silent:!0}),n.silent)return this;for(t=0,a=A.length;a>t;t++)(r=A[t]).trigger("add",r,this,n);return l&&this.trigger("sort",this,n),this},reset:function(e,n){
n||(n={});for(var t=0,o=this.models.length;o>t;t++)this._removeReference(this.models[t]);return n.previousModels=this.models,this._reset(),this.add(e,d.extend({
silent:!0},n)),n.silent||this.trigger("reset",this,n),this},push:function(e,n){return e=this._prepareModel(e,n),this.add(e,d.extend({at:this.length},n)),
e},pop:function(e){var n=this.at(this.length-1);return this.remove(n,e),n},unshift:function(e,n){return e=this._prepareModel(e,n),this.add(e,d.extend({
at:0},n)),e},shift:function(e){var n=this.at(0);return this.remove(n,e),n},slice:function(e,n){return this.models.slice(e,n)},get:function(e){return null!=e?this._byId[null!=e.id?e.id:e.cid||e]:void 0;
},at:function(e){return this.models[e]},where:function(e,n){return d.isEmpty(e)?n?void 0:[]:this[n?"find":"filter"](function(n){for(var t in e)if(e[t]!==n.get(t))return!1;
return!0})},findWhere:function(e){return this.where(e,!0)},sort:function(e){if(!this.comparator)throw new Error("Cannot sort a set without a comparator");
return e||(e={}),d.isString(this.comparator)||1===this.comparator.length?this.models=this.sortBy(this.comparator,this):this.models.sort(d.bind(this.comparator,this)),
e.silent||this.trigger("sort",this,e),this},sortedIndex:function(e,n,t){n||(n=this.comparator);var o=d.isFunction(n)?n:function(e){return e.get(n)};return d.sortedIndex(this.models,e,o,t);
},pluck:function(e){return d.invoke(this.models,"get",e)},fetch:function(e){e=e?d.clone(e):{},void 0===e.parse&&(e.parse=!0);var n=e.success,t=this;return e.success=function(o){
var a=e.reset?"reset":"set";t[a](o,e),n&&n(t,o,e),t.trigger("sync",t,o,e)},F(this,e),this.sync("read",this,e)},create:function(e,n){if(n=n?d.clone(n):{},
!(e=this._prepareModel(e,n)))return!1;n.wait||this.add(e,n);var t=this,o=n.success;return n.success=function(a){n.wait&&t.add(e,n),o&&o(e,a,n)},e.save(null,n),
e},parse:function(e,n){return e},clone:function(){return new this.constructor(this.models)},_reset:function(){this.length=0,this.models=[],this._byId={};
},_prepareModel:function(e,n){if(e instanceof m)return e.collection||(e.collection=this),e;n||(n={}),n.collection=this;var t=new this.model(e,n);return t._validate(e,n)?t:(this.trigger("invalid",this,e,n),
!1)},_removeReference:function(e){this===e.collection&&delete e.collection,e.off("all",this._onModelEvent,this)},_onModelEvent:function(e,n,t,o){("add"!==e&&"remove"!==e||t===this)&&("destroy"===e&&this.remove(n,o),
n&&e==="change:"+n.idAttribute&&(delete this._byId[n.previous(n.idAttribute)],null!=n.id&&(this._byId[n.id]=n)),this.trigger.apply(this,arguments))}});var v=["forEach","each","map","collect","reduce","foldl","inject","reduceRight","foldr","find","detect","filter","select","reject","every","all","some","any","include","contains","invoke","max","min","toArray","size","first","head","take","initial","rest","tail","drop","last","without","indexOf","shuffle","lastIndexOf","isEmpty","chain"];
d.each(v,function(e){h.prototype[e]=function(){var n=a.call(arguments);return n.unshift(this.models),d[e].apply(d,n)}});var S=["groupBy","countBy","sortBy"];
d.each(S,function(e){h.prototype[e]=function(n,t){var o=d.isFunction(n)?n:function(e){return e.get(n)};return d[e](this.models,o,t)}});var y=r.View=function(e){
this.cid=d.uniqueId("view"),this._configure(e||{}),this._ensureElement(),this.initialize.apply(this,arguments),this.delegateEvents()},E=/^(\S+)\s*(.*)$/,N=["model","collection","el","id","attributes","className","tagName","events"];
d.extend(y.prototype,s,{tagName:"div",$:function(e){return this.$el.find(e)},initialize:function(){},render:function(){return this},remove:function(){return this.$el.remove(),
this.stopListening(),this},setElement:function(e,n){return this.$el&&this.undelegateEvents(),this.$el=e instanceof r.$?e:r.$(e),this.el=this.$el[0],n!==!1&&this.delegateEvents(),
this},delegateEvents:function(e){if(!e&&!(e=d.result(this,"events")))return this;this.undelegateEvents();for(var n in e){var t=e[n];if(d.isFunction(t)||(t=this[e[n]]),
t){var o=n.match(E),a=o[1],i=o[2];t=d.bind(t,this),a+=".delegateEvents"+this.cid,""===i?this.$el.on(a,t):this.$el.on(a,i,t)}}return this},undelegateEvents:function(){
return this.$el.off(".delegateEvents"+this.cid),this},_configure:function(e){this.options&&(e=d.extend({},d.result(this,"options"),e)),d.extend(this,d.pick(e,N)),
this.options=e},_ensureElement:function(){if(this.el)this.setElement(d.result(this,"el"),!1);else{var e=d.extend({},d.result(this,"attributes"));this.id&&(e.id=d.result(this,"id")),
this.className&&(e["class"]=d.result(this,"className"));var n=r.$("<"+d.result(this,"tagName")+">").attr(e);this.setElement(n,!1)}}}),r.sync=function(e,n,t){
var o=B[e];d.defaults(t||(t={}),{emulateHTTP:r.emulateHTTP,emulateJSON:r.emulateJSON});var a={type:o,dataType:"json"};if(t.url||(a.url=d.result(n,"url")||D()),
null!=t.data||!n||"create"!==e&&"update"!==e&&"patch"!==e||(a.contentType="application/json",a.data=JSON.stringify(t.attrs||n.toJSON(t))),t.emulateJSON&&(a.contentType="application/x-www-form-urlencoded",
a.data=a.data?{model:a.data}:{}),t.emulateHTTP&&("PUT"===o||"DELETE"===o||"PATCH"===o)){a.type="POST",t.emulateJSON&&(a.data._method=o);var i=t.beforeSend;
t.beforeSend=function(e){return e.setRequestHeader("X-HTTP-Method-Override",o),i?i.apply(this,arguments):void 0}}"GET"===a.type||t.emulateJSON||(a.processData=!1),
"PATCH"!==a.type||!window.ActiveXObject||window.external&&window.external.msActiveXFilteringEnabled||(a.xhr=function(){return new ActiveXObject("Microsoft.XMLHTTP");
});var s=t.xhr=r.ajax(d.extend(a,t));return n.trigger("request",n,s,t),s};var B={create:"POST",update:"PUT",patch:"PATCH","delete":"DELETE",read:"GET"};
r.ajax=function(){return r.$.ajax.apply(r.$,arguments)};var C=r.Router=function(e){e||(e={}),e.routes&&(this.routes=e.routes),this._bindRoutes(),this.initialize.apply(this,arguments);
},I=/\((.*?)\)/g,O=/(\(\?)?:\w+/g,x=/\*\w+/g,G=/[\-{}\[\]+?.,\\\^$|#\s]/g;d.extend(C.prototype,s,{initialize:function(){},route:function(e,n,t){d.isRegExp(e)||(e=this._routeToRegExp(e)),
d.isFunction(n)&&(t=n,n=""),t||(t=this[n]);var o=this;return r.history.route(e,function(a){var i=o._extractParameters(e,a);t&&t.apply(o,i),o.trigger.apply(o,["route:"+n].concat(i)),
o.trigger("route",n,i),r.history.trigger("route",o,n,i)}),this},navigate:function(e,n){return r.history.navigate(e,n),this},_bindRoutes:function(){if(this.routes){
this.routes=d.result(this,"routes");for(var e,n=d.keys(this.routes);null!=(e=n.pop());)this.route(e,this.routes[e])}},_routeToRegExp:function(e){return e=e.replace(G,"\\$&").replace(I,"(?:$1)?").replace(O,function(e,n){
return n?e:"([^/]+)"}).replace(x,"(.*?)"),new RegExp("^"+e+"$")},_extractParameters:function(e,n){var t=e.exec(n).slice(1);return d.map(t,function(e){return e?decodeURIComponent(e):null;
})}});var R=r.History=function(){this.handlers=[],d.bindAll(this,"checkUrl"),"undefined"!=typeof window&&(this.location=window.location,this.history=window.history);
},T=/^[#\/]|\s+$/g,Q=/^\/+|\/+$/g,V=/msie [\w.]+/,b=/\/$/;R.started=!1,d.extend(R.prototype,s,{interval:50,getHash:function(window){var e=(window||this).location.href.match(/#(.*)$/);
return e?e[1]:""},getFragment:function(e,n){if(null==e)if(this._hasPushState||!this._wantsHashChange||n){e=this.location.pathname;var t=this.root.replace(b,"");
e.indexOf(t)||(e=e.substr(t.length))}else e=this.getHash();return e.replace(T,"")},start:function(e){if(R.started)throw new Error("Backbone.history has already been started");
R.started=!0,this.options=d.extend({},{root:"/"},this.options,e),this.root=this.options.root,this._wantsHashChange=this.options.hashChange!==!1,this._wantsPushState=!!this.options.pushState,
this._hasPushState=!!(this.options.pushState&&this.history&&this.history.pushState);var n=this.getFragment(),t=document.documentMode,o=V.exec(navigator.userAgent.toLowerCase())&&(!t||7>=t);
this.root=("/"+this.root+"/").replace(Q,"/"),o&&this._wantsHashChange&&(this.iframe=r.$('<iframe src="javascript:0" tabindex="-1" />').hide().appendTo("body")[0].contentWindow,
this.navigate(n)),this._hasPushState?r.$(window).on("popstate",this.checkUrl):this._wantsHashChange&&"onhashchange"in window&&!o?r.$(window).on("hashchange",this.checkUrl):this._wantsHashChange&&(this._checkUrlInterval=setInterval(this.checkUrl,this.interval)),
this.fragment=n;var a=this.location,i=a.pathname.replace(/[^\/]$/,"$&/")===this.root;return this._wantsHashChange&&this._wantsPushState&&!this._hasPushState&&!i?(this.fragment=this.getFragment(null,!0),
this.location.replace(this.root+this.location.search+"#"+this.fragment),!0):(this._wantsPushState&&this._hasPushState&&i&&a.hash&&(this.fragment=this.getHash().replace(T,""),
this.history.replaceState({},document.title,this.root+this.fragment+a.search)),this.options.silent?void 0:this.loadUrl())},stop:function(){r.$(window).off("popstate",this.checkUrl).off("hashchange",this.checkUrl),
clearInterval(this._checkUrlInterval),R.started=!1},route:function(e,n){this.handlers.unshift({route:e,callback:n})},checkUrl:function(e){var n=this.getFragment();
return n===this.fragment&&this.iframe&&(n=this.getFragment(this.getHash(this.iframe))),n===this.fragment?!1:(this.iframe&&this.navigate(n),void(this.loadUrl()||this.loadUrl(this.getHash())));
},loadUrl:function(e){var n=this.fragment=this.getFragment(e),t=d.any(this.handlers,function(e){return e.route.test(n)?(e.callback(n),!0):void 0});return t;
},navigate:function(e,n){if(!R.started)return!1;if(n&&n!==!0||(n={trigger:n}),e=this.getFragment(e||""),this.fragment!==e){this.fragment=e;var t=this.root+e;
if(this._hasPushState)this.history[n.replace?"replaceState":"pushState"]({},document.title,t);else{if(!this._wantsHashChange)return this.location.assign(t);
this._updateHash(this.location,e,n.replace),this.iframe&&e!==this.getFragment(this.getHash(this.iframe))&&(n.replace||this.iframe.document.open().close(),
this._updateHash(this.iframe.location,e,n.replace))}n.trigger&&this.loadUrl(e)}},_updateHash:function(e,n,t){if(t){var o=e.href.replace(/(javascript:|#).*$/,"");
e.replace(o+"#"+n)}else e.hash="#"+n}}),r.history=new R;var k=function(e,n){var t=this,o;o=e&&d.has(e,"constructor")?e.constructor:function(){return t.apply(this,arguments);
},d.extend(o,t,n);var a=function(){this.constructor=o};return a.prototype=t.prototype,o.prototype=new a,e&&d.extend(o.prototype,e),o.__super__=t.prototype,
o};m.extend=h.extend=C.extend=y.extend=R.extend=k;var D=function(){throw new Error('A "url" property or function must be specified')},F=function(e,n){var t=n.error;
n.error=function(o){t&&t(e,o,n),e.trigger("error",e,o,n)}}}.call(this),Backbone.View=Backbone.View.extend({destroy:function(){this.undelegateEvents(),this.unbind(),
this.remove()}}),!function(e){"function"==typeof define&&define.amd?define(["jquery"],e):e(jQuery)}(function(e){e.extend(e.fn,{validate:function(n){if(!this.length)return void(n&&n.debug&&window.console&&console.warn("Nothing selected, can't validate, returning nothing."));
var t=e.data(this[0],"validator");return t?t:(this.attr("novalidate","novalidate"),t=new e.validator(n,this[0]),e.data(this[0],"validator",t),t.settings.onsubmit&&(this.validateDelegate(":submit","click",function(n){
t.settings.submitHandler&&(t.submitButton=n.target),e(n.target).hasClass("cancel")&&(t.cancelSubmit=!0),void 0!==e(n.target).attr("formnovalidate")&&(t.cancelSubmit=!0);
}),this.submit(function(n){function o(){var o,a;return t.settings.submitHandler?(t.submitButton&&(o=e("<input type='hidden'/>").attr("name",t.submitButton.name).val(e(t.submitButton).val()).appendTo(t.currentForm)),
a=t.settings.submitHandler.call(t,t.currentForm,n),t.submitButton&&o.remove(),void 0!==a?a:!1):!0}return t.settings.debug&&n.preventDefault(),t.cancelSubmit?(t.cancelSubmit=!1,
o()):t.form()?t.pendingRequest?(t.formSubmitted=!0,!1):o():(t.focusInvalid(),!1)})),t)},valid:function(){var n,t;return e(this[0]).is("form")?n=this.validate().form():(n=!0,
t=e(this[0].form).validate(),this.each(function(){n=t.element(this)&&n})),n},removeAttrs:function(n){var t={},o=this;return e.each(n.split(/\s/),function(e,n){
t[n]=o.attr(n),o.removeAttr(n)}),t},rules:function(n,t){var o,a,i,r,d,s,c=this[0];if(n)switch(o=e.data(c.form,"validator").settings,a=o.rules,i=e.validator.staticRules(c),
n){case"add":e.extend(i,e.validator.normalizeRule(t)),delete i.messages,a[c.name]=i,t.messages&&(o.messages[c.name]=e.extend(o.messages[c.name],t.messages));
break;case"remove":return t?(s={},e.each(t.split(/\s/),function(n,t){s[t]=i[t],delete i[t],"required"===t&&e(c).removeAttr("aria-required")}),s):(delete a[c.name],
i)}return r=e.validator.normalizeRules(e.extend({},e.validator.classRules(c),e.validator.attributeRules(c),e.validator.dataRules(c),e.validator.staticRules(c)),c),
r.required&&(d=r.required,delete r.required,r=e.extend({required:d},r),e(c).attr("aria-required","true")),r.remote&&(d=r.remote,delete r.remote,r=e.extend(r,{
remote:d})),r}}),e.extend(e.expr[":"],{blank:function(n){return!e.trim(""+e(n).val())},filled:function(n){return!!e.trim(""+e(n).val())},unchecked:function(n){
return!e(n).prop("checked")}}),e.validator=function(n,t){this.settings=e.extend(!0,{},e.validator.defaults,n),this.currentForm=t,this.init()},e.validator.format=function(n,t){
return 1===arguments.length?function(){var t=e.makeArray(arguments);return t.unshift(n),e.validator.format.apply(this,t)}:(arguments.length>2&&t.constructor!==Array&&(t=e.makeArray(arguments).slice(1)),
t.constructor!==Array&&(t=[t]),e.each(t,function(e,t){n=n.replace(new RegExp("\\{"+e+"\\}","g"),function(){return t})}),n)},e.extend(e.validator,{defaults:{
messages:{},groups:{},rules:{},errorClass:"error",validClass:"valid",errorElement:"label",focusCleanup:!1,focusInvalid:!0,errorContainer:e([]),errorLabelContainer:e([]),
onsubmit:!0,ignore:":hidden",ignoreTitle:!1,onfocusin:function(e){this.lastActive=e,this.settings.focusCleanup&&(this.settings.unhighlight&&this.settings.unhighlight.call(this,e,this.settings.errorClass,this.settings.validClass),
this.hideThese(this.errorsFor(e)))},onfocusout:function(e){this.checkable(e)||!(e.name in this.submitted)&&this.optional(e)||this.element(e)},onkeyup:function(e,n){
(9!==n.which||""!==this.elementValue(e))&&(e.name in this.submitted||e===this.lastElement)&&this.element(e)},onclick:function(e){e.name in this.submitted?this.element(e):e.parentNode.name in this.submitted&&this.element(e.parentNode);
},highlight:function(n,t,o){"radio"===n.type?this.findByName(n.name).addClass(t).removeClass(o):e(n).addClass(t).removeClass(o)},unhighlight:function(n,t,o){
"radio"===n.type?this.findByName(n.name).removeClass(t).addClass(o):e(n).removeClass(t).addClass(o)}},setDefaults:function(n){e.extend(e.validator.defaults,n);
},messages:{required:"This field is required.",remote:"Please fix this field.",email:"Please enter a valid email address.",url:"Please enter a valid URL.",
date:"Please enter a valid date.",dateISO:"Please enter a valid date ( ISO ).",number:"Please enter a valid number.",digits:"Please enter only digits.",
creditcard:"Please enter a valid credit card number.",equalTo:"Please enter the same value again.",maxlength:e.validator.format("Please enter no more than {0} characters."),
minlength:e.validator.format("Please enter at least {0} characters."),rangelength:e.validator.format("Please enter a value between {0} and {1} characters long."),
range:e.validator.format("Please enter a value between {0} and {1}."),max:e.validator.format("Please enter a value less than or equal to {0}."),min:e.validator.format("Please enter a value greater than or equal to {0}.")
},autoCreateRanges:!1,prototype:{init:function(){function n(n){var t=e.data(this[0].form,"validator"),o="on"+n.type.replace(/^validate/,""),a=t.settings;
a[o]&&!this.is(a.ignore)&&a[o].call(t,this[0],n)}this.labelContainer=e(this.settings.errorLabelContainer),this.errorContext=this.labelContainer.length&&this.labelContainer||e(this.currentForm),
this.containers=e(this.settings.errorContainer).add(this.settings.errorLabelContainer),this.submitted={},this.valueCache={},this.pendingRequest=0,this.pending={},
this.invalid={},this.reset();var t,o=this.groups={};e.each(this.settings.groups,function(n,t){"string"==typeof t&&(t=t.split(/\s/)),e.each(t,function(e,t){
o[t]=n})}),t=this.settings.rules,e.each(t,function(n,o){t[n]=e.validator.normalizeRule(o)}),e(this.currentForm).validateDelegate(":text, [type='password'], [type='file'], select, textarea, [type='number'], [type='search'] ,[type='tel'], [type='url'], [type='email'], [type='datetime'], [type='date'], [type='month'], [type='week'], [type='time'], [type='datetime-local'], [type='range'], [type='color'], [type='radio'], [type='checkbox']","focusin focusout keyup",n).validateDelegate("select, option, [type='radio'], [type='checkbox']","click",n),
this.settings.invalidHandler&&e(this.currentForm).bind("invalid-form.validate",this.settings.invalidHandler),e(this.currentForm).find("[required], [data-rule-required], .required").attr("aria-required","true");
},form:function(){return this.checkForm(),e.extend(this.submitted,this.errorMap),this.invalid=e.extend({},this.errorMap),this.valid()||e(this.currentForm).triggerHandler("invalid-form",[this]),
this.showErrors(),this.valid()},checkForm:function(){this.prepareForm();for(var e=0,n=this.currentElements=this.elements();n[e];e++)this.check(n[e]);return this.valid();
},element:function(n){var t=this.clean(n),o=this.validationTargetFor(t),a=!0;return this.lastElement=o,void 0===o?delete this.invalid[t.name]:(this.prepareElement(o),
this.currentElements=e(o),a=this.check(o)!==!1,a?delete this.invalid[o.name]:this.invalid[o.name]=!0),e(n).attr("aria-invalid",!a),this.numberOfInvalids()||(this.toHide=this.toHide.add(this.containers)),
this.showErrors(),a},showErrors:function(n){if(n){e.extend(this.errorMap,n),this.errorList=[];for(var t in n)this.errorList.push({message:n[t],element:this.findByName(t)[0]
});this.successList=e.grep(this.successList,function(e){return!(e.name in n)})}this.settings.showErrors?this.settings.showErrors.call(this,this.errorMap,this.errorList):this.defaultShowErrors();
},resetForm:function(){e.fn.resetForm&&e(this.currentForm).resetForm(),this.submitted={},this.lastElement=null,this.prepareForm(),this.hideErrors(),this.elements().removeClass(this.settings.errorClass).removeData("previousValue").removeAttr("aria-invalid");
},numberOfInvalids:function(){return this.objectLength(this.invalid)},objectLength:function(e){var n,t=0;for(n in e)t++;return t},hideErrors:function(){
this.hideThese(this.toHide)},hideThese:function(e){e.not(this.containers).text(""),this.addWrapper(e).hide()},valid:function(){return 0===this.size()},
size:function(){return this.errorList.length},focusInvalid:function(){if(this.settings.focusInvalid)try{e(this.findLastActive()||this.errorList.length&&this.errorList[0].element||[]).filter(":visible").focus().trigger("focusin");
}catch(n){}},findLastActive:function(){var n=this.lastActive;return n&&1===e.grep(this.errorList,function(e){return e.element.name===n.name}).length&&n;
},elements:function(){var n=this,t={};return e(this.currentForm).find("input, select, textarea").not(":submit, :reset, :image, [disabled], [readonly]").not(this.settings.ignore).filter(function(){
return!this.name&&n.settings.debug&&window.console&&console.error("%o has no name assigned",this),this.name in t||!n.objectLength(e(this).rules())?!1:(t[this.name]=!0,
!0)})},clean:function(n){return e(n)[0]},errors:function(){var n=this.settings.errorClass.split(" ").join(".");return e(this.settings.errorElement+"."+n,this.errorContext);
},reset:function(){this.successList=[],this.errorList=[],this.errorMap={},this.toShow=e([]),this.toHide=e([]),this.currentElements=e([])},prepareForm:function(){
this.reset(),this.toHide=this.errors().add(this.containers)},prepareElement:function(e){this.reset(),this.toHide=this.errorsFor(e)},elementValue:function(n){
var t,o=e(n),a=n.type;return"radio"===a||"checkbox"===a?e("input[name='"+n.name+"']:checked").val():"number"===a&&"undefined"!=typeof n.validity?n.validity.badInput?!1:o.val():(t=o.val(),
"string"==typeof t?t.replace(/\r/g,""):t)},check:function(n){n=this.validationTargetFor(this.clean(n));var t,o,a,i=e(n).rules(),r=e.map(i,function(e,n){
return n}).length,d=!1,s=this.elementValue(n);for(o in i){a={method:o,parameters:i[o]};try{if(t=e.validator.methods[o].call(this,s,n,a.parameters),"dependency-mismatch"===t&&1===r){
d=!0;continue}if(d=!1,"pending"===t)return void(this.toHide=this.toHide.not(this.errorsFor(n)));if(!t)return this.formatAndAdd(n,a),!1}catch(c){throw this.settings.debug&&window.console&&console.log("Exception occurred when checking element "+n.id+", check the '"+a.method+"' method.",c),
c}}return d?void 0:(this.objectLength(i)&&this.successList.push(n),!0)},customDataMessage:function(n,t){return e(n).data("msg"+t.charAt(0).toUpperCase()+t.substring(1).toLowerCase())||e(n).data("msg");
},customMessage:function(e,n){var t=this.settings.messages[e];return t&&(t.constructor===String?t:t[n])},findDefined:function(){for(var e=0;e<arguments.length;e++)if(void 0!==arguments[e])return arguments[e];
},defaultMessage:function(n,t){return this.findDefined(this.customMessage(n.name,t),this.customDataMessage(n,t),!this.settings.ignoreTitle&&n.title||void 0,e.validator.messages[t],"<strong>Warning: No message defined for "+n.name+"</strong>");
},formatAndAdd:function(n,t){var o=this.defaultMessage(n,t.method),a=/\$?\{(\d+)\}/g;"function"==typeof o?o=o.call(this,t.parameters,n):a.test(o)&&(o=e.validator.format(o.replace(a,"{$1}"),t.parameters)),
this.errorList.push({message:o,element:n,method:t.method}),this.errorMap[n.name]=o,this.submitted[n.name]=o},addWrapper:function(e){return this.settings.wrapper&&(e=e.add(e.parent(this.settings.wrapper))),
e},defaultShowErrors:function(){var e,n,t;for(e=0;this.errorList[e];e++)t=this.errorList[e],this.settings.highlight&&this.settings.highlight.call(this,t.element,this.settings.errorClass,this.settings.validClass),
this.showLabel(t.element,t.message);if(this.errorList.length&&(this.toShow=this.toShow.add(this.containers)),this.settings.success)for(e=0;this.successList[e];e++)this.showLabel(this.successList[e]);
if(this.settings.unhighlight)for(e=0,n=this.validElements();n[e];e++)this.settings.unhighlight.call(this,n[e],this.settings.errorClass,this.settings.validClass);
this.toHide=this.toHide.not(this.toShow),this.hideErrors(),this.addWrapper(this.toShow).show()},validElements:function(){return this.currentElements.not(this.invalidElements());
},invalidElements:function(){return e(this.errorList).map(function(){return this.element})},showLabel:function(n,t){var o,a,i,r=this.errorsFor(n),d=this.idOrName(n),s=e(n).attr("aria-describedby");
r.length?(r.removeClass(this.settings.validClass).addClass(this.settings.errorClass),r.html(t)):(r=e("<"+this.settings.errorElement+">").attr("id",d+"-error").addClass(this.settings.errorClass).html(t||""),
o=r,this.settings.wrapper&&(o=r.hide().show().wrap("<"+this.settings.wrapper+"/>").parent()),this.labelContainer.length?this.labelContainer.append(o):this.settings.errorPlacement?this.settings.errorPlacement(o,e(n)):o.insertAfter(n),
r.is("label")?r.attr("for",d):0===r.parents("label[for='"+d+"']").length&&(i=r.attr("id").replace(/(:|\.|\[|\])/g,"\\$1"),s?s.match(new RegExp("\\b"+i+"\\b"))||(s+=" "+i):s=i,
e(n).attr("aria-describedby",s),a=this.groups[n.name],a&&e.each(this.groups,function(n,t){t===a&&e("[name='"+n+"']",this.currentForm).attr("aria-describedby",r.attr("id"));
}))),!t&&this.settings.success&&(r.text(""),"string"==typeof this.settings.success?r.addClass(this.settings.success):this.settings.success(r,n)),this.toShow=this.toShow.add(r);
},errorsFor:function(n){var t=this.idOrName(n),o=e(n).attr("aria-describedby"),a="label[for='"+t+"'], label[for='"+t+"'] *";return o&&(a=a+", #"+o.replace(/\s+/g,", #")),
this.errors().filter(a)},idOrName:function(e){return this.groups[e.name]||(this.checkable(e)?e.name:e.id||e.name)},validationTargetFor:function(n){return this.checkable(n)&&(n=this.findByName(n.name)),
e(n).not(this.settings.ignore)[0]},checkable:function(e){return/radio|checkbox/i.test(e.type)},findByName:function(n){return e(this.currentForm).find("[name='"+n+"']");
},getLength:function(n,t){switch(t.nodeName.toLowerCase()){case"select":return e("option:selected",t).length;case"input":if(this.checkable(t))return this.findByName(t.name).filter(":checked").length;
}return n.length},depend:function(e,n){return this.dependTypes[typeof e]?this.dependTypes[typeof e](e,n):!0},dependTypes:{"boolean":function(e){return e;
},string:function(n,t){return!!e(n,t.form).length},"function":function(e,n){return e(n)}},optional:function(n){var t=this.elementValue(n);return!e.validator.methods.required.call(this,t,n)&&"dependency-mismatch";
},startRequest:function(e){this.pending[e.name]||(this.pendingRequest++,this.pending[e.name]=!0)},stopRequest:function(n,t){this.pendingRequest--,this.pendingRequest<0&&(this.pendingRequest=0),
delete this.pending[n.name],t&&0===this.pendingRequest&&this.formSubmitted&&this.form()?(e(this.currentForm).submit(),this.formSubmitted=!1):!t&&0===this.pendingRequest&&this.formSubmitted&&(e(this.currentForm).triggerHandler("invalid-form",[this]),
this.formSubmitted=!1)},previousValue:function(n){return e.data(n,"previousValue")||e.data(n,"previousValue",{old:null,valid:!0,message:this.defaultMessage(n,"remote")
})}},classRuleSettings:{required:{required:!0},email:{email:!0},url:{url:!0},date:{date:!0},dateISO:{dateISO:!0},number:{number:!0},digits:{digits:!0},
creditcard:{creditcard:!0}},addClassRules:function(n,t){n.constructor===String?this.classRuleSettings[n]=t:e.extend(this.classRuleSettings,n)},classRules:function(n){
var t={},o=e(n).attr("class");return o&&e.each(o.split(" "),function(){this in e.validator.classRuleSettings&&e.extend(t,e.validator.classRuleSettings[this]);
}),t},attributeRules:function(n){var t,o,a={},i=e(n),r=n.getAttribute("type");for(t in e.validator.methods)"required"===t?(o=n.getAttribute(t),""===o&&(o=!0),
o=!!o):o=i.attr(t),/min|max/.test(t)&&(null===r||/number|range|text/.test(r))&&(o=Number(o)),o||0===o?a[t]=o:r===t&&"range"!==r&&(a[t]=!0);return a.maxlength&&/-1|2147483647|524288/.test(a.maxlength)&&delete a.maxlength,
a},dataRules:function(n){var t,o,a={},i=e(n);for(t in e.validator.methods)o=i.data("rule"+t.charAt(0).toUpperCase()+t.substring(1).toLowerCase()),void 0!==o&&(a[t]=o);
return a},staticRules:function(n){var t={},o=e.data(n.form,"validator");return o.settings.rules&&(t=e.validator.normalizeRule(o.settings.rules[n.name])||{}),
t},normalizeRules:function(n,t){return e.each(n,function(o,a){if(a===!1)return void delete n[o];if(a.param||a.depends){var i=!0;switch(typeof a.depends){
case"string":i=!!e(a.depends,t.form).length;break;case"function":i=a.depends.call(t,t)}i?n[o]=void 0!==a.param?a.param:!0:delete n[o]}}),e.each(n,function(o,a){
n[o]=e.isFunction(a)?a(t):a}),e.each(["minlength","maxlength"],function(){n[this]&&(n[this]=Number(n[this]))}),e.each(["rangelength","range"],function(){
var t;n[this]&&(e.isArray(n[this])?n[this]=[Number(n[this][0]),Number(n[this][1])]:"string"==typeof n[this]&&(t=n[this].replace(/[\[\]]/g,"").split(/[\s,]+/),
n[this]=[Number(t[0]),Number(t[1])]))}),e.validator.autoCreateRanges&&(null!=n.min&&null!=n.max&&(n.range=[n.min,n.max],delete n.min,delete n.max),null!=n.minlength&&null!=n.maxlength&&(n.rangelength=[n.minlength,n.maxlength],
delete n.minlength,delete n.maxlength)),n},normalizeRule:function(n){if("string"==typeof n){var t={};e.each(n.split(/\s/),function(){t[this]=!0}),n=t}return n;
},addMethod:function(n,t,o){e.validator.methods[n]=t,e.validator.messages[n]=void 0!==o?o:e.validator.messages[n],t.length<3&&e.validator.addClassRules(n,e.validator.normalizeRule(n));
},methods:{required:function(n,t,o){if(!this.depend(o,t))return"dependency-mismatch";if("select"===t.nodeName.toLowerCase()){var a=e(t).val();return a&&a.length>0;
}return this.checkable(t)?this.getLength(n,t)>0:e.trim(n).length>0},email:function(e,n){return this.optional(n)||/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(e);
},url:function(e,n){return this.optional(n)||/^(https?|s?ftp):\/\/(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i.test(e);
},date:function(e,n){return this.optional(n)||!/Invalid|NaN/.test(new Date(e).toString())},dateISO:function(e,n){return this.optional(n)||/^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(e);
},number:function(e,n){return this.optional(n)||/^-?(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(e)},digits:function(e,n){return this.optional(n)||/^\d+$/.test(e);
},creditcard:function(e,n){if(this.optional(n))return"dependency-mismatch";if(/[^0-9 \-]+/.test(e))return!1;var t,o,a=0,i=0,r=!1;if(e=e.replace(/\D/g,""),
e.length<13||e.length>19)return!1;for(t=e.length-1;t>=0;t--)o=e.charAt(t),i=parseInt(o,10),r&&(i*=2)>9&&(i-=9),a+=i,r=!r;return a%10===0},minlength:function(n,t,o){
var a=e.isArray(n)?n.length:this.getLength(n,t);return this.optional(t)||a>=o},maxlength:function(n,t,o){var a=e.isArray(n)?n.length:this.getLength(n,t);
return this.optional(t)||o>=a},rangelength:function(n,t,o){var a=e.isArray(n)?n.length:this.getLength(n,t);return this.optional(t)||a>=o[0]&&a<=o[1]},min:function(e,n,t){
return this.optional(n)||e>=t},max:function(e,n,t){return this.optional(n)||t>=e},range:function(e,n,t){return this.optional(n)||e>=t[0]&&e<=t[1]},equalTo:function(n,t,o){
var a=e(o);return this.settings.onfocusout&&a.unbind(".validate-equalTo").bind("blur.validate-equalTo",function(){e(t).valid()}),n===a.val()},remote:function(n,t,o){
if(this.optional(t))return"dependency-mismatch";var a,i,r=this.previousValue(t);return this.settings.messages[t.name]||(this.settings.messages[t.name]={}),
r.originalMessage=this.settings.messages[t.name].remote,this.settings.messages[t.name].remote=r.message,o="string"==typeof o&&{url:o}||o,r.old===n?r.valid:(r.old=n,
a=this,this.startRequest(t),i={},i[t.name]=n,e.ajax(e.extend(!0,{url:o,mode:"abort",port:"validate"+t.name,dataType:"json",data:i,context:a.currentForm,
success:function(o){var i,d,s,c=o===!0||"true"===o;a.settings.messages[t.name].remote=r.originalMessage,c?(s=a.formSubmitted,a.prepareElement(t),a.formSubmitted=s,
a.successList.push(t),delete a.invalid[t.name],a.showErrors()):(i={},d=o||a.defaultMessage(t,"remote"),i[t.name]=r.message=e.isFunction(d)?d(n):d,a.invalid[t.name]=!0,
a.showErrors(i)),r.valid=c,a.stopRequest(t,c)}},o)),"pending")}}}),e.format=function(){throw"$.format has been deprecated. Please use $.validator.format instead.";
};var n,t={};e.ajaxPrefilter?e.ajaxPrefilter(function(e,n,o){var a=e.port;"abort"===e.mode&&(t[a]&&t[a].abort(),t[a]=o)}):(n=e.ajax,e.ajax=function(o){
var a=("mode"in o?o:e.ajaxSettings).mode,i=("port"in o?o:e.ajaxSettings).port;return"abort"===a?(t[i]&&t[i].abort(),t[i]=n.apply(this,arguments),t[i]):n.apply(this,arguments);
}),e.extend(e.fn,{validateDelegate:function(n,t,o){return this.bind(t,function(t){var a=e(t.target);return a.is(n)?o.apply(a,arguments):void 0})}})}),jQuery.cookie=function(e,n,t){
if("undefined"==typeof n){var o=null;if(document.cookie&&""!=document.cookie)for(var a=document.cookie.split(";"),i=0;i<a.length;i++){var r=jQuery.trim(a[i]);
if(r.substring(0,e.length+1)==e+"="){o=decodeURIComponent(r.substring(e.length+1));break}}return o}t=t||{};var d="";if(t.expires&&("number"==typeof t.expires||t.expires.toGMTString)){
var s;"number"==typeof t.expires?(s=new Date,s.setTime(s.getTime()+24*t.expires*60*60*1e3)):s=t.expires,d="; expires="+s.toGMTString()}var c=t.path?"; path="+t.path:"",l=t.domain?"; domain="+t.domain:"",f=t.secure?"; secure":"";
document.cookie=[e,"=",encodeURIComponent(n),d,c,l,f].join("")},function(){!function(window){"use strict";var e,n,t,o,a,i;return e=window.jQuery,i=window.setTimeout,
n=null,t=e.csrf=function(){var t;return 1===e.cookie("is_authorized")&&e.cookie("_csrf",null),(t=n||e.cookie("_csrf")||e('head>meta[name="_csrf"]').attr("content"))?(n=t,
e("form:not(.no-csrf)").each(function(n,o){var a,i;return i=e(o),a=i.find('input[name="_csrf"]'),0===a.length?i.append(function(){return e("<input />").attr({
type:"hidden",value:t,name:"_csrf"})}):a.val(t)}),e.ajaxSetup({headers:{"X-Csrf-Token":t}}),this):this},a=function(){return n?e.post("/user/renew_token/"+n).complete(function(){
return o(),1}):1},o=function(){return i(a,16e5)},e(function(){return t(),o(),1})}(window)}.call(this),Modernizr.input.placeholder||document.write('<script src="'+Site.Config.JS.Placeholder+'"></script>'),
function(window,e){e||(e={extend:function(){for(var e=arguments[0],n=1,t=arguments.length;t>n;n++){var o=arguments[n];for(var a in o)e[a]=o[a]}return e;
}}),window.pm=function(e){n.send(e)},window.pm.bind=function(e,t,o,a,i){n.bind(e,t,o,a,i===!0)},window.pm.unbind=function(e,t){n.unbind(e,t)},window.pm.origin=null,
window.pm.poll=200;var n={send:function(t){var o=e.extend({},n.defaults,t),a=o.target;if(o.target&&o.type){var i={data:o.data,type:o.type};o.success&&(i.callback=n._callback(o.success)),
o.error&&(i.errback=n._callback(o.error)),"postMessage"in a&&!o.hash?(n._bind(),a.postMessage(JSON.stringify(i),o.origin||"*")):(n.hash._bind(),n.hash.send(o,i));
}},bind:function(e,t,o,a,i){n._replyBind(e,t,o,a,i)},_replyBind:function(e,t,o,a,i){"postMessage"in window&&!a?n._bind():n.hash._bind();var r=n.data("listeners.postmessage");
r||(r={},n.data("listeners.postmessage",r));var d=r[e];d||(d=[],r[e]=d),d.push({fn:t,callback:i,origin:o||window.pm.origin})},unbind:function(e,t){var o=n.data("listeners.postmessage");
if(o)if(e)if(t){var a=o[e];if(a){for(var i=[],r=0,d=a.length;d>r;r++){var s=a[r];s.fn!==t&&i.push(s)}o[e]=i}}else delete o[e];else for(var c in o)delete o[c];
},data:function(e,t){return void 0===t?n._data[e]:(n._data[e]=t,t)},_data:{},_CHARS:"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),
_random:function(){for(var e=[],t=0;32>t;t++)e[t]=n._CHARS[0|32*Math.random()];return e.join("")},_callback:function(e){var t=n.data("callbacks.postmessage");
t||(t={},n.data("callbacks.postmessage",t));var o=n._random();return t[o]=e,o},_bind:function(){n.data("listening.postmessage")||(window.addEventListener?window.addEventListener("message",n._dispatch,!1):window.attachEvent&&window.attachEvent("onmessage",n._dispatch),
n.data("listening.postmessage",1))},_dispatch:function(e){function t(t){o.callback&&n.send({target:e.source,data:t,type:o.callback})}try{var o=JSON.parse(e.data);
}catch(a){return}if(o.type){var i=n.data("callbacks.postmessage")||{},r=i[o.type];if(r)r(o.data);else for(var d=n.data("listeners.postmessage")||{},s=d[o.type]||[],c=0,l=s.length;l>c;c++){
var f=s[c];if(f.origin&&"*"!==f.origin&&e.origin!==f.origin){if(o.errback){var u={message:"postmessage origin mismatch",origin:[e.origin,f.origin]};n.send({
target:e.source,data:u,type:o.errback})}}else try{f.callback?f.fn(o.data,t,e):t(f.fn(o.data,e))}catch(a){if(!o.errback)throw a;n.send({target:e.source,
data:a,type:o.errback})}}}}};n.hash={send:function(e,t){var o=e.target,a=e.url;if(a){a=n.hash._url(a);var i,r=n.hash._url(window.location.href);if(window==o.parent)i="parent";else try{
for(var d=0,s=parent.frames.length;s>d;d++){var c=parent.frames[d];if(c==window){i=d;break}}}catch(l){i=window.name}if(null!=i){var f={"x-requested-with":"postmessage",
source:{name:i,url:r},postmessage:t},u="#x-postmessage-id="+n._random();o.location=a+u+encodeURIComponent(JSON.stringify(f))}}},_regex:/^\#x\-postmessage\-id\=(\w{32})/,
_regex_len:"#x-postmessage-id=".length+32,_bind:function(){n.data("polling.postmessage")||(setInterval(function(){var e=""+window.location.hash,t=n.hash._regex.exec(e);
if(t){var o=t[1];n.hash._last!==o&&(n.hash._last=o,n.hash._dispatch(e.substring(n.hash._regex_len)))}},window.pm.poll||200),n.data("polling.postmessage",1));
},_dispatch:function(e){function t(t){a.callback&&n.send({target:d,data:t,type:a.callback,hash:!0,url:e.source.url})}if(e){try{if(e=JSON.parse(decodeURIComponent(e)),
!("postmessage"===e["x-requested-with"]&&e.source&&null!=e.source.name&&e.source.url&&e.postmessage))return}catch(o){return}var a=e.postmessage,i=n.data("callbacks.postmessage")||{},r=i[a.type];
if(r)r(a.data);else{var d;d="parent"===e.source.name?window.parent:window.frames[e.source.name];for(var s=n.data("listeners.postmessage")||{},c=s[a.type]||[],l=0,f=c.length;f>l;l++){
var u=c[l];if(u.origin){var m=/https?\:\/\/[^\/]*/.exec(e.source.url)[0];if("*"!==u.origin&&m!==u.origin){if(a.errback){var A={message:"postmessage origin mismatch",
origin:[m,u.origin]};n.send({target:d,data:A,type:a.errback,hash:!0,url:e.source.url})}continue}}try{u.callback?u.fn(a.data,t):t(u.fn(a.data))}catch(o){
if(!a.errback)throw o;n.send({target:d,data:o,type:a.errback,hash:!0,url:e.source.url})}}}}},_url:function(e){return(""+e).replace(/#.*$/,"")}},e.extend(n,{
defaults:{target:null,url:null,type:null,data:null,success:null,error:null,origin:"*",hash:!1}})}(this,jQuery);var Kicksend={mailcheck:{threshold:3,defaultDomains:["yahoo.com","google.com","hotmail.com","gmail.com","me.com","aol.com","mac.com","live.com","comcast.net","googlemail.com","msn.com","hotmail.co.uk","yahoo.co.uk","facebook.com","verizon.net","sbcglobal.net","att.net","gmx.com","mail.com","outlook.com"],
defaultTopLevelDomains:["co.uk","com","net","org","info","edu","gov","mil"],run:function(e){e.domains=e.domains||Kicksend.mailcheck.defaultDomains,e.topLevelDomains=e.topLevelDomains||Kicksend.mailcheck.defaultTopLevelDomains,
e.distanceFunction=e.distanceFunction||Kicksend.sift3Distance;var n=Kicksend.mailcheck.suggest(e.email,e.domains,e.topLevelDomains,e.distanceFunction);n?e.suggested&&e.suggested(n):e.empty&&e.empty();
},suggest:function(e,n,t,o){e=e.toLowerCase();for(var a=this.splitEmail(e),i=[],r=0;r<a.length;r++){var d=this.findClosestDomain(a[r].domain,n,o);if(d)d!=a[r].domain&&i.push({
address:a[r].address,domain:d,full:a[r].address+"@"+d,original:a[r].address+"@"+a[r].domain});else{var s=this.findClosestDomain(a[r].topLevelDomain,t);if(a[r].domain&&s&&s!=a[r].topLevelDomain){
var c=a[r].domain;d=c.substring(0,c.lastIndexOf(a[r].topLevelDomain))+s,i.push({address:a[r].address,domain:d,full:a[r].address+"@"+d,original:a[r].address+"@"+a[r].domain
})}}}return 0==i.length?!1:1==i.length?i[0]:i},findClosestDomain:function(e,n,t){var o,a=99,i=null;if(!e||!n)return!1;t||(t=this.sift3Distance);for(var r=0;r<n.length;r++){
if(e===n[r])return e;o=t(e,n[r]),a>o&&(a=o,i=n[r])}return a<=this.threshold&&null!==i?i:!1},sift3Distance:function(e,n){if(null==e||0===e.length)return null==n||0===n.length?0:n.length;
if(null==n||0===n.length)return e.length;for(var t=0,o=0,a=0,i=0,r=5;t+o<e.length&&t+a<n.length;){if(e.charAt(t+o)==n.charAt(t+a))i++;else{o=0,a=0;for(var d=0;r>d;d++){
if(t+d<e.length&&e.charAt(t+d)==n.charAt(t)){o=d;break}if(t+d<n.length&&e.charAt(t)==n.charAt(t+d)){a=d;break}}}t++}return(e.length+n.length)/2-i},splitEmail:function(e){
for(var n=e.split(","),t=[],o=0;o<n.length;o++){var a,i=/^[a-zA-Z0-9.!#$%&’*+=?^_`{|}~-]+/,r=n[o].trim().split("@");if(r.length<2)return!1;for(var d=0;d<r.length;d++){
if(""===r[d])return!1;if(a=r[d].match(i)!=r[d])return!1}var s=r.pop(),c=s.split("."),l="";if(0==c.length)return!1;if(1==c.length)l=c[0];else{for(var d=1;d<c.length;d++)l+=c[d]+".";
c.length>=2&&(l=l.substring(0,l.length-1))}t.push({address:r.join("@"),domain:s,topLevelDomain:l})}return t}}};"undefined"!=typeof module&&module.exports&&(module.exports=Kicksend.mailcheck),
"undefined"!=typeof window&&window.jQuery&&!function(e){e.fn.mailcheck=function(e){var n=this;if(e.suggested){var t=e.suggested;e.suggested=function(e){
t(n,e)}}if(e.empty){var o=e.empty;e.empty=function(){o.call(null,n)}}e.email=this.val(),Kicksend.mailcheck.run(e)}}(jQuery),function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{
var n;n="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this,n.jade=e()}}(function(){var e,n,t;return function o(e,n,t){
function a(r,d){if(!n[r]){if(!e[r]){var s="function"==typeof require&&require;if(!d&&s)return s(r,!0);if(i)return i(r,!0);var c=new Error("Cannot find module '"+r+"'");
throw c.code="MODULE_NOT_FOUND",c}var l=n[r]={exports:{}};e[r][0].call(l.exports,function(n){var t=e[r][1][n];return a(t?t:n)},l,l.exports,o,e,n,t)}return n[r].exports;
}for(var i="function"==typeof require&&require,r=0;r<t.length;r++)a(t[r]);return a}({1:[function(e,n,t){"use strict";function o(e){return null!=e&&""!==e;
}function a(e){return(Array.isArray(e)?e.map(a):e&&"object"==typeof e?Object.keys(e).filter(function(n){return e[n]}):[e]).filter(o).join(" ")}function i(e){
return d[e]||e}function r(e){var n=String(e).replace(s,i);return n===""+e?e:n}t.merge=function c(e,n){if(1===arguments.length){for(var t=e[0],a=1;a<e.length;a++)t=c(t,e[a]);
return t}var i=e["class"],r=n["class"];(i||r)&&(i=i||[],r=r||[],Array.isArray(i)||(i=[i]),Array.isArray(r)||(r=[r]),e["class"]=i.concat(r).filter(o));for(var d in n)"class"!=d&&(e[d]=n[d]);
return e},t.joinClasses=a,t.cls=function l(e,n){for(var o=[],i=0;i<e.length;i++)n&&n[i]?o.push(t.escape(a([e[i]]))):o.push(a(e[i]));var r=a(o);return r.length?' class="'+r+'"':"";
},t.style=function(e){return e&&"object"==typeof e?Object.keys(e).map(function(n){return n+":"+e[n]}).join(";"):e},t.attr=function f(e,n,o,a){return"style"===e&&(n=t.style(n)),
"boolean"==typeof n||null==n?n?" "+(a?e:e+'="'+e+'"'):"":0==e.indexOf("data")&&"string"!=typeof n?(-1!==JSON.stringify(n).indexOf("&")&&console.warn("Since Jade 2.0.0, ampersands (`&`) in data attributes will be escaped to `&amp;`"),
n&&"function"==typeof n.toISOString&&console.warn("Jade will eliminate the double quotes around dates in ISO form after 2.0.0")," "+e+"='"+JSON.stringify(n).replace(/'/g,"&apos;")+"'"):o?(n&&"function"==typeof n.toISOString&&console.warn("Jade will stringify dates in ISO form after 2.0.0"),
" "+e+'="'+t.escape(n)+'"'):(n&&"function"==typeof n.toISOString&&console.warn("Jade will stringify dates in ISO form after 2.0.0")," "+e+'="'+n+'"')},
t.attrs=function u(e,n){var o=[],i=Object.keys(e);if(i.length)for(var r=0;r<i.length;++r){var d=i[r],s=e[d];"class"==d?(s=a(s))&&o.push(" "+d+'="'+s+'"'):o.push(t.attr(d,s,!1,n));
}return o.join("")};var d={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"},s=/[&<>"]/g;t.escape=r,t.rethrow=function m(n,t,o,a){if(!(n instanceof Error))throw n;
if(!("undefined"==typeof window&&t||a))throw n.message+=" on line "+o,n;try{a=a||e("fs").readFileSync(t,"utf8")}catch(i){m(n,null,o)}var r=3,d=a.split("\n"),s=Math.max(o-r,0),c=Math.min(d.length,o+r),r=d.slice(s,c).map(function(e,n){
var t=n+s+1;return(t==o?"  > ":"    ")+t+"| "+e}).join("\n");throw n.path=t,n.message=(t||"Jade")+":"+o+"\n"+r+"\n\n"+n.message,n},t.DebugItem=function A(e,n){
this.lineno=e,this.filename=n}},{fs:2}],2:[function(e,n,t){},{}]},{},[1])(1)}),function(){!function(window){"use strict";var e,n,t,o,a,i,r,d,s;return t=window.clearTimeout,
i=window.setTimeout,e=window.Raven,d={},o=function(){return(new Date).valueOf()},n=function(n){if(!e)throw n;return e.captureException(n),null},s=function(n){
return e?e.wrap(n):n},r=function(e,t){var o,a,r;try{r=s(function(){var n,t;return(t=d[e])?(n=t.callback,delete d[e],n&&n(),t=null):null}),d[e].timer=i(r,t);
}catch(a){o=a,n(o)}return null},a=function(e){var o,a,i;try{i=d[e],i&&i.timer&&(t(i.timer),i.timer=null)}catch(a){o=a,n(o)}return null},window.lazy=function(e,t,i,s){
var c,l,f,u;null==i&&(i=50),null==s&&(s=200);try{if(f=o(),u=d[e]){if(f-u.initiated>=s&&(i=0),a(e),!t)return void delete d[e]}else{if(!t)return;u=d[e]={
initiated:f,disableCount:0}}u.callback=t,u.lazyness=i,0===u.disableCount&&r(e,i)}catch(l){c=l,n(c)}return null},window.lazy.disable=function(e){var t,i,r;
try{r=d[e],r?0===r.disableCount&&a(e):r=d[e]={initiated:o(),callback:null,lazyness:0,disableCount:0},r.disableCount+=1}catch(i){t=i,n(t)}return null},window.lazy.enable=function(e){
var t,o,a;try{if(a=d[e],!a)return;a.disableCount-=1,0===a.disableCount&&a.callback&&r(e,a.lazyness)}catch(o){t=o,n(t)}return null},1}(window)}.call(this),
function(){var e=function(e,n){return function(){return e.apply(n,arguments)}};!function(window){"use strict";return window.Storage=function(){function n(n){
this.gc=e(this.gc,this),this.remove=e(this.remove,this),this.set=e(this.set,this),this.get=e(this.get,this),this._setStorageObject=e(this._setStorageObject,this),
this._checkAvailability=e(this._checkAvailability,this);var t;t=Object.assign({},this.defaults,n),this._avail=this._checkAvailability(t.storageType),this._avail&&(this._prefix=t.prefix,
this._ttl=Math.ceil(t.ttl),this._setStorageObject(t.storageType))}return n.prototype.defaults={storageType:"local",ttl:-1,prefix:"_cache_"},n.prototype._oStorage=!1,
n.prototype._jsonEncode=Object.toJSON||window.JSON&&(JSON.encode||JSON.stringify),n.prototype._jsonDecode=window.JSON&&(JSON.decode||JSON.parse)||function(e){
return String(e).evalJSON()},n.prototype._avail=!1,n.prototype._prefix="",n.prototype._ttl=null,n.prototype._checkAvailability=function(e){var n,t,o;o=e+"Storage";
try{return 0!==this._ttl&&"undefined"!=typeof window[o]&&null!==window[o]&&"undefined"!=typeof this._jsonEncode&&"undefined"!=typeof this._jsonDecode}catch(t){
return n=t,!1}},n.prototype._setStorageObject=function(e){var n,t,o;try{if(o=new Date,o=o.toString(),this._oStorage=window[e+"Storage"],this._oStorage.setItem(o,o),
this._oStorage.getItem(o)!==o)return this._avail=!1}catch(t){return n=t,this.gc(),this._avail=!1}},n.prototype.get=function(e){var n,t;if(!this._avail)return null;
if(e=this._prefix+e,n=this._oStorage.getItem(e),t=n?this._jsonDecode(n):void 0){if(-1===this._ttl)return t;if((new Date).getTime()<=t.__expires)return delete t.__expires,
t;this._oStorage.removeItem(e)}return null},n.prototype.set=function(e,n){var t,o;if(!this._avail)return null;if("object"!=typeof n)throw new Error("Object expected");
e=this._prefix+e;try{return this._ttl>0&&(n.__expires=(new Date).getTime()+1e3*this._ttl),this._oStorage.setItem(e,this._jsonEncode(n))}catch(o){return t=o,
this.gc()}},n.prototype.remove=function(e){return this._avail?(e=this._prefix+e,this._oStorage.removeItem(e)):null},n.prototype.gc=function(){var e,n,t,o;
if(!this._avail)return null;n=new RegExp(this._prefix),t=[];for(e in this._oStorage)n.test(e)&&(o=this._jsonDecode(this._oStorage.getItem(e)),null!=o&&(new Date).getTime()>o.__expires?t.push(this._oStorage.removeItem(e)):t.push(void 0));
return t},n}()}(window)}.call(this),Site.namespace("Site.App.Auth.Modules.Loader"),function(){function e(){return this}e.prototype.load=function(e){return $.ajax({
url:e,charset:"utf-8",dataType:"script",cache:!0})},e.prototype.customLoad=function(e){function n(){o.resolve()}function t(){for(var e;i[0]&&"loaded"==i[0].readyState;)e=i.shift(),
e.onreadystatechange=null,r.parentNode.insertBefore(e,r)}var o=$.Deferred(),a,i=[],r=document.scripts[0];return"async"in r?(a=document.createElement("script"),
a.charset="utf-8",a.onload=n,a.async=!1,a.src=e,document.head.appendChild(a)):r.readyState?(a=document.createElement("script"),a.charset="utf-8",i.push(a),
a.onreadystatechange=t,a.onload=n,a.src=e):document.write('<script src="'+e+'" charset="utf-8" defer></script>'),o.promise()},Site.App.Auth.Modules.Loader=e;
}(),$(function(){var e=new Storage({prefix:(REGRU.user||"")+"_chooseDomain_"}).get("settings");e&&"undefined"!=typeof e.bulk&&$("form").each(function(){
return $(this).attr("action").match(/\/(header_form|choose\/domain\/)$/)?$(this).find("[name=is_bulk_registration]").length?!0:void $("<input>",{type:"hidden",
name:"is_bulk_registration",value:+e.bulk}).appendTo(this):!0})}),function(e,window){function n(){Site.App.isAdaptivePage=!!(t&&window.innerWidth<Site.Config.desktopWidth);
}var t=document.querySelector("."+Site.Config.adaptiveClass);n(),e(function(){e(window).on("resize",n)})}(jQuery,window),function(e){var n={visible:{}},t={
ignore:[".ui-datepicker",".ui-datepicker-next",".ui-datepicker-next .ui-icon",".ui-datepicker-prev",".ui-datepicker-prev .ui-icon",".ui-datepicker-current",".message_box_block_bg",".message_box_to_hide",".message_box_to_hide *",".b-popup__user-message",".b-popup__user-message *",".b-live-tooltip",".b-dialog",".b-dialog *"],
dontIgnore:[]},o=0,a=function(t,o,a){var r;if(t.data("hideOnOuterClick")?(r=n[t.data("hideOnOuterClick")],r.settings=_.extend(r.settings,o)):(r=new s(t),
n[r.ID]=r,t.data("hideOnOuterClick",r.ID),r.settings=_.extend(r.settings,o),r.$ignore=e(r.settings.ignore.join(", ")).addClass("i-hooc__ignore_id_"+r.ID),
r.$dontIgnore=e(r.settings.dontIgnore.join(", ")).addClass("i-hooc__dont-ignore_id_"+r.ID)),a){i(r,a);var d=e(a.target);d.add(d.parents("a")).addClass("i-hooc__ignore_id_"+r.ID);
}return r},i=function(n,t){n._ancestors||null===n._ancestors||(e(t.target).parents(".i-hooc__popup").each(function(){"undefined"==typeof n._ancestors&&(n._ancestors={});
for(var t=e(this).attr("class").match(/i-hooc__popup_id_\d+/g),o=0,a=t.length;a>o;o++)t[o]!==n.ID&&($ancestor=e("."+t[o]),n._ancestors=_.extend(n._ancestors,$ancestor.hooc("get")._ancestors),
n._ancestors[1*t[o].replace(/[^\d]/g,"")]=o)}),"undefined"==typeof n._ancestors&&(n._ancestors=null))},r=function(e,t){var o,a,r,d={};for(var s in n.visible)if(r=n[s],
a=e,o=!0,r.$popup.hasClass("i-hooc__popup_visible_false"))delete n.visible[s];else{if(a.hasClass("i-hooc__popup_id_"+s)||a.closest(".i-hooc__popup_id_"+s).length)o=!1,
(a.hasClass("i-hooc__dont-ignore_id_"+s)||a.closest(".i-hooc__dont-ignore_id_"+s).length)&&(o=!0);else do{if(a.hasClass("i-hooc__ignore_id_"+s)||a.closest(".i-hooc__ignore_id_"+s).length){
o=!1;break}a=a.parent()}while(a.length);if(o&&(d[s]=s),t&&i(r,t),r.settings.keepAncestors&&r._ancestors)for(var c in d)c in r._ancestors&&delete d[c]}for(var c in d)n[c].hide(t);
},d=function(n){var o=n.handler;n.handler=function(n){if(n.target!==window&&n.target!==document){var a=!1,i=e(n.target);if("hooc"in n&&(a=!0),!a)for(var d=0,s=t.ignore.length;s>d;d++)if(i.is(t.ignore[d])){
a=!0;break}a||(n.hooc=!0,r(i,n))}return o.apply(this,arguments)}},s=function(n){this.ID=++o,this.settings={ifhide:function(){return!0},onhide:function(){},
onshow:function(){},ignore:t.ignore,dontIgnore:t.ignore,hide:function(){e(this).hide()},show:function(){e(this).show()},keepAncestors:!0},this.$popup=e(n).addClass("i-hooc__popup").addClass("i-hooc__popup_id_"+this.ID);
};s.prototype.hide=function(e){this.settings.ifhide(this.$popup)!==!1&&(this.settings.hide.apply(this.$popup),this.$popup.removeClass("i-hooc__popup_visible_true").addClass("i-hooc__popup_visible_false"),
this.settings.onhide.apply(this.$popup,[e]),delete n.visible[this.ID])},s.prototype.show=function(e){this.settings.show.apply(this.$popup),this.$popup.addClass("i-hooc__popup_visible_true").removeClass("i-hooc__popup_visible_false"),
this.settings.onshow.apply(this.$popup),n.visible[this.ID]=this},s.prototype.toggle=function(e){this.ID in n.visible?this.hide():this.show()},e.event.special.clickOriginal=e.event.special.click,
e.event.special.click={add:d},e.event.special.focusOriginal=e.event.special.focus,e.event.special.focus={add:d},e.event.special.touchstartOriginal=e.event.special.touchstart,
e.event.special.touchstart={add:d},e.event.special.touchendOriginal=e.event.special.touchend,e.event.special.touchend={add:d},e.fn.hideOnOuterClick=function(){
var n=null,o={},i=null,r="init",d=[],s,c,l;for(c=0;c<arguments.length;c++)"string"==typeof arguments[c]?"init"==r?r=arguments[c]:d=arguments[c].split(","):"function"==typeof arguments[c]?i=arguments[c]:"object"==typeof arguments[c]&&(arguments[c]instanceof Array?d=arguments[c]:"currentTarget"in arguments[c]?n=arguments[c]:o=arguments[c]);
if(n&&stopEvent(n),"function"==typeof i&&(o.onhide=i),d=_.map(d,function(e){return e.replace(/(^\s+|\s+$)/g,"")}),!(r.indexOf(".")>0)){if("get"==r){var f=this.eq(0);
return s=a(f,o,n)}return this.each(function(){switch(s=a(e(this),o,n),r){case"set":break;case"hide":s.hide();break;case"toggle":s.toggle();break;case"init":
case"show":default:s.show()}})}switch(r){case"ignore.add":for(var c=0,l=d.length;l>c;c++)t.ignore.push(d[c]);t.ignore=_.uniq(t.ignore);break;case"ignore.remove":
for(c=0,l=d.length;l>c;c++)for(var u=0,m=t.ignore.legnth;m>u;u++)if(d[c]===t.ignore[u]){_default.ignore[u]=null;break}t.ignore=_.compact(t.ignore)}},e.fn.hooc=e.fn.hideOnOuterClick,
e(function(){e(document).on("click touchstart touchend",function(e){})}),window._layers=n}(jQuery),$(function(){var e=800,n=27,t=13,o=700,a=$(window),i=function(e){
return"0 0 50px -"+Math.round(e.outerWidth()/2)+"px"},r=function(e){e&&e.not(".b-popup_responsive").each(function(){var e=$(this);e.css({margin:i(e)})});
},d=window.bPopupInit=function(n){var t="undefined"==typeof n?$(".b-popup"):n;t.each(function(){var n=$(this);$(this).hooc("set",{hide:function(){e--,n.hide();
},show:function(){var t=0,o={},r=n.hasClass("b-popup_responsive"),d;e++,!$(".b-menu").length||Site.App.isAdaptivePage||n.hasClass("b-popup_modal")||n.hasClass("b-popup_overlayed")||(t=$(".b-menu").outerHeight()+$(".b-menu").offset().top),
d=Math.max(t,a.scrollTop()+Math.max(0,(a.height()-n.outerHeight())/2)),o=r?{top:d,zIndex:e}:{left:"50%",top:d,margin:i(n),zIndex:e},n.show().css(o).find(".b-popup__fade").show();
}})})};d(),a.resize(_.throttle(r.bind(this,$(".b-popup.i-hooc__popup_visible_true")),o,{leading:!1})),$(document).on("click",".b-popup__trigger-open",function(e){
var n=$(this),t=n.attr("href"),o=$(/^#/.test(t)?t:n.attr("rel"));return o.hooc("toggle",e),!1}).on("click",".b-popup__fade",function(e){var n=$(e.target).closest(".b-popup");
n.hasClass("b-popup_modal")||n.hooc("hide")}).on("click",".b-popup__trigger-close",function(e){var n=$(e.target).closest(".b-popup");return n.hooc("hide",e),
!1}).on("keyup",function(e){var o=e.which,a,i,r;(o==n||o==t)&&(a=$(".b-popup.i-hooc__popup_visible_true"),a.length&&(a.each(function(){r?1*$(this).css("zIndex")>1*r.css("zIndex")&&(r=$(this)):r=$(this);
}),o==n?r.hooc("hide"):o==t&&"TEXTAREA"!==e.target.nodeName&&"INPUT"!==e.target.nodeName&&(i=$(".b-button_color_primary",r),1==i.length&&i[0].click())));
}),setTimeout(function(){$(".b-popup_open_auto").hooc("show")},100)}),function(){window.Site.App.Views.Dialog=function(){function e(e,n){this.message=e,
this.options=n,this.$view=$(this._generateContent()),$(".b-dialog__actions",this.$view).append(this._generateButtons()),$("body").append(this.$view),this._bindDefaultHadlers();
}return e.prototype._generateContent=function(){var e,n;return e=new Date,n=_.extend(this.options,{id:"dialog_"+e.getTime(),message:this.message,modal:!0
}),JST["b-dialog"](n)},e.prototype._generateButtons=function(){var e,n,t,o,a,i;for(a=this.options.buttons,i=[],t=0,o=a.length;o>t;t++)n=a[t],e=$(JST["b-button"](n)),
n.handler&&e.on("click",$.proxy(n.handler,this)),i.push(e);return i},e.prototype._bindDefaultHadlers=function(){return this.$view.find(".b-popup__trigger-close").one("click",$.proxy(function(e){
return this.options.keymap&&this.options.keymap.close?this.options.keymap.close.apply(this):this.close()},this)),this.$view.on("dialog:keyup",$.proxy(function(e,n){
return this.options.keymap&&this.options.keymap[n]?this.options.keymap[n].apply(this):void 0},this))},e.prototype.open=function(){var e,n;return n=parseInt(this.$view.outerWidth()/2,10),
e=this.$view,bPopupInit(e),setTimeout(function(){return e.hooc("show"),e.focus()},1),this},e.prototype.close=function(){return this.$view.hooc("hide"),
this.destroy()},e.prototype.destroy=function(){return this.$view.off().remove(),this},e}(),window.glamor_alert=function(e,n,t){var o,a;return o=_.extend({
ok:function(){return this.close()}},n),a=new window.Site.App.Views.Dialog(e,{title:t||(ru?"ВНИМАНИЕ":"Important"),keymap:{close:o.ok,esc:o.ok,enter:o.ok
},buttons:[{text:"OK",handler:o.ok}]}),a.open()},window.glamor_confirm=function(e,n,t){var o,a;return o=_.extend({ok:function(){return this.close()},cancel:function(){
return this.close()}},n),a=new window.Site.App.Views.Dialog(e,{title:(null!=t?t.title:void 0)||(ru?"ПОДТВЕРЖДЕНИЕ":"CONFIRMATION"),keymap:{close:o.cancel,
esc:o.cancel,enter:o.ok},buttons:[{text:(null!=t?t.okText:void 0)||"OK",handler:o.ok},{text:(null!=t?t.cancelText:void 0)||(ru?"Отмена":"Cancel"),color:"important",
handler:o.cancel}]}),a.open()},window.glamor_confirm_promise=function(e,n){var t,o;return o=$.Deferred(),t={ok:function(){return this.close(),o.resolve();
},cancel:function(){return this.close(),o.reject()}},glamor_confirm(e,t,n),o.promise()},$(function(){return $(document).on("keyup",function(e){var n,t,o;
if(o=e.which,t=void 0,(27===o||13===o)&&(n=$(".b-dialog:visible"),n.length)){if(n.each(function(){return t?1*$(this).css("zIndex")>1*t.css("zIndex")?t=$(this):void 0:t=$(this);
}),27===o)return t.trigger("dialog:keyup",["esc"]);if(13===o&&"TEXTAREA"!==e.target.nodeName&&"INPUT"!==e.target.nodeName)return t.trigger("dialog:keyup",["enter"]);
}})}),window.alert=window.glamor_alert}.call(this),function(e){var n=0,t;e.getScrollbarWidth=function(){if(!n)if(t){var o=e('<textarea cols="10" rows="2"></textarea>').css({
position:"absolute",top:-1e3,left:-1e3}).appendTo("body"),a=e('<textarea cols="10" rows="2" style="overflow: hidden;"></textarea>').css({position:"absolute",
top:-1e3,left:-1e3}).appendTo("body");n=o.width()-a.width(),o.add(a).remove()}else{var i=e("<div />").css({width:100,height:100,overflow:"auto",position:"absolute",
top:-1e3,left:-1e3}).prependTo("body").append("<div />").find("div").css({width:"100%",height:200});n=100-i.width(),i.parent().remove()}return n}}(jQuery),
function(e){function n(n,t){return n.data("value")===t?n:n.siblings().filter(function(){return e(this).data("value")===t})}function t(e){var n=e.data();
return n&&n.source?n.source:e.html()}var o=function(n){var o=this;return e.extend(this,n),this.$ddList=e(".b-dropdown__list-wrapper",o.$dd),this.$ddCurrent=e(".b-dropdown__current-text",o.$dd),
this.init=function(){var n=o.$dd,t=o.$select,a=o.ddListWidth;e("option",t).length>7&&(a+=e.getScrollbarWidth()),n.width(a),t.data("idropdown",o).before(n).addClass("b-dropdown_visibility_hidden"),
o.isHidden&&n.hide(),t.attr("disabled")&&n.addClass("b-dropdown_state_disabled"),n.width()<a&&o.$ddList.width(a),n.on("click.dropdown",function(e){return o.openDropdown.apply(this,[e]),
!1}),n.on("click.dropdown",".b-dropdown__list-item",function(n){return e(this).hasClass("b-dropdown__list-item_state_disabled")||o.selectItem.apply(this,[n]),
!1}),t.on("change.dropdown",function(e){t.attr("disabled")?n.addClass("b-dropdown_state_disabled"):n.removeClass("b-dropdown_state_disabled"),o.onChange.apply(this,[e]);
}),t.on("focus.dropdown",function(e){o.openDropdown.apply(n,[e])})},this.openDropdown=function(n){var t=e(this);return t.hasClass("b-dropdown_state_disabled")?!1:(o.$ddList.css({
top:t.outerHeight()}).hooc("toggle",function(){t.closest(".b-dropdown").css("zIndex",1)},n),void t.css("zIndex",o.$ddList.is(":visible")?"11":"1"))},this.onChange=function(n){
var a=e(":selected",e(this));o.$ddCurrent.html(t(a)),o.$ddList.hooc("hide",n),o.$dd.css("zIndex","1")},this.selectItem=function(n){o.$select.val(e(this).data("value")).change();
},this},a={add:function(n){var t=e(this).data("idropdown"),o=t.$select.get(0),a=t.$dd,i=e.extend(n.data,{value:n.value}),r=e('<li class="b-dropdown__list-item"></li>').html(n.text).data(i),d=document.createElement("option"),s=0===n.position?0:n.position||-1;
if(d.text=n.text,d.value=n.value,d.data=n.data,n.disabled&&(r.addClass("b-dropdown__list-item_state_disabled"),d.disabled="disabled"),0>s){e(".b-dropdown__list",a).children(".b-dropdown__list-item").eq(s).after(r);
try{o.add(d,o.options[null])}catch(c){o.add(d)}}else{e(".b-dropdown__list",a).children(".b-dropdown__list-item").eq(s).before(r);try{o.add(d,o.options[s]);
}catch(c){o.add(d)}}n.selected&&!n.disabled&&e(o).iDropdown("selected",{value:n.value})},change:function(o,a){var i=e(this).data("idropdown"),r=i.$select.get(0),d=r.options[o],s=e(d),c=i.$dd,l=n(e(".b-dropdown__list",c).children(".b-dropdown__list-item").eq(o),d.value),f;
a=e.extend({data:s.data(),text:t(s),value:d.value,disabled:d.disabled},a),f=e.extend(a.data||{},{value:a.value}),l.html(a.text).data(f),d.text=a.text,d.value=a.value,
d.data=a.data,a.disabled?(l.addClass("b-dropdown__list-item_state_disabled"),d.disabled="disabled"):(l.removeClass("b-dropdown__list-item_state_disabled"),
d.disabled=!1),a.selected&&!a.disabled&&e(r).iDropdown("selected",{position:o})},remove:function(t){var o=e(this).data("idropdown"),a=o.$select.get(0),i=a.options[t],r=o.$dd,d=n(e(".b-dropdown__list",r).children(".b-dropdown__list-item").eq(t),i.value);
d.remove(),a.remove(t),e(a).iDropdown("selected",{position:0})},selected:function(n){var t=e(this).data("idropdown"),o=t.$select.get(0);"undefined"!=typeof n.value?e(o).val(n.value).change():"undefined"!=typeof n.position&&e(o).val(o.options[n.position].value).change();
},rebuild:function(){var n=e(this).data("idropdown"),t=n.$select.get(0),o=n.$dd;o.remove(),e(this).removeData("idropdown").removeClass("b-dropdown_visibility_hidden"),
n.$select.iDropdown()},disable:function(){e(this).each(function(){var n=e(this).data("idropdown");n.$select.attr("disabled","disabled"),n.$dd.addClass("b-dropdown_state_disabled");
})},enable:function(){e(this).each(function(){var n=e(this).data("idropdown");n.$select.removeAttr("disabled"),n.$dd.removeClass("b-dropdown_state_disabled");
})}};e.fn.iDropdown=function(n){function i(n,t){var o=e('<div class="b-dropdown__test-wrapper"></div>'),a=[],i;for(i=0;t>i;i++)n[i].$dd=r(n[i]),o.append(n[i].$dd.clone());
for(e("body").append(o),a=e.makeArray(e(".b-dropdown",".b-dropdown__test-wrapper"));t--;)n[t].ddListWidth=parseInt(e(a[t]).find(".b-dropdown__list-wrapper").width(),10);
o.remove(),a.length=0}function r(n){var o=e('<div class="b-dropdown"></div>').addClass(n.extClass),a=e('<div class="b-dropdown__current"><span class="b-dropdown__current-button"></span><div class="b-dropdown__current-text"></div></div>'),i=e('<div class="b-dropdown__list-wrapper"><ul class="b-dropdown__list"></ul></div>'),r=n.$select.find("[selected]");
o.attr("data-name",n.$select.attr("name")),r.length||(r=n.$select.find("option:eq(0)")),n.$select.attr("disabled")&&o.addClass("b-dropdown_state_disabled"),
e("option",n.$select).each(function(){var n=e.extend(e(this).data(),{value:e(this).attr("value")}),o="b-dropdown__list-item";e(this).attr("disabled")&&(o+=" b-dropdown__list-item_state_disabled"),
e(this).attr("class")&&(o+=" "+e(this).attr("class")),e('<li class="'+o+'"></li>').html(t(e(this))).data(n).appendTo(e(".b-dropdown__list",i))});var d=t(r);
return e(".b-dropdown__current-text",a).html(d),o.append(a,i),o}function d(e){dd=new o(e),dd.init()}if(a[n]&&e(this).data("idropdown"))a[n].apply(this,[].slice.call(arguments,1));else if("object"==typeof n||!n){
var s=[],c;if(this.each(function(){e(this).is("select")&&e("option",e(this)).length&&s.push({$select:e(this),isHidden:"none"===e(this).css("display")?1:0,
ddListWidth:0,html:"",extClass:e(this).attr("class").replace("i-dropdown","")})}),c=s.length,i(s,c),50>c)for(;c--;)d(s[c]);else for(;c--;)!function(e){
setTimeout(function(){d(s[e])},0)}(c)}return this},e(function(){e(".i-dropdown").iDropdown()})}(jQuery),function(e){e.fn.faqBlock=function(){return this.each(function(){
e(this).find(".b-faq-block__toggle-addon").on("click",function(){var n=e(this).closest(".b-faq-block").find(".b-faq-block__addon");return n.length&&(n.toggleClass("b-faq-block__addon_state_opened"),
e(this).text(n.is(":visible")?"Скрыть":"Показать полностью")),!1})}),this}}(jQuery),$(function(){$(".b-faq-block").faqBlock()}),$(document).ready(function(){
var e=$("select.b-footer__currency"),n=$(".b-page__footer-down-content"),t=$(".b-footer"),o=$(".b-breadcrumbs"),a=window.location.protocol+"//"+window.location.host,i=window.location.hostname.substr(window.location.hostname.lastIndexOf(".")+1),r="";
"ie"===window.currentClient.browser&&$(window).on("resize",function(){t.outerHeight()!==parseInt(n.css("padding-bottom"))&&(n.css({paddingBottom:t.outerHeight()
}),t.css({marginTop:-1*t.outerHeight()}),o.css({marginTop:-1*(t.outerHeight()+o.outerHeight()/2)}))}).on("load",function(){$(this).resize()}),window.location.search.length||(a+=window.location.pathname),
a+=window.location.hash,e.length&&$.fn.iDropdown&&($("option",e).each(function(){var e=$(this).data("lang");e==lang?this.value=r=a:this.value=a.replace("."+i,"."+this.value);
}),e.iDropdown("rebuild").on("change",function(){this.value!==r&&(window.location=this.value)}))});var siteSearchCategoriesList=[{value:"all",title:ru?"Весь сайт":"All site"
},{value:"domains",title:ru?"Домены":"Domains"},{value:"billing",title:ru?"Финансовые вопросы":"Billing"},{value:"hosting",title:ru?"Хостинг":"Hosting"
},{value:"vps",title:"VPS"},{value:"newsandevents",title:ru?"Новости и мероприятия":"News and events"},{value:"moneywithus",title:ru?"Заработок с Reg.ru":"Earnings &amp; Reg.ru"
},{value:"api",title:"API"},{value:"other",title:ru?"Доп. услуги":"Additionals"}];Site.App.Models.SiteSearch=Backbone.Model.extend({defaults:{query:"",
category:""},initialize:function(){this.on("invalid",this.showError,this)},validate:function(e){return e.query?void 0:"не заполнено поле!"},showError:function(e,n){}
}),Site.App.Views.SiteSearchFooter=Backbone.View.extend({el:".b-footer-search",initialize:function(){this.render()},render:function(){var e=new Site.App.Collections.SiteSearchCategories(siteSearchCategoriesList);
this.siteSearchCategoriesFooterView=new Site.App.Views.SiteSearchCategoriesFooter({collection:e}),this.$(".b-footer-search__categories-wrapper").remove(),
this.$(".b-button").before(this.siteSearchCategoriesFooterView.render().el)},events:{"focusin .b-footer-search__input":"showCategories",submit:"updateQuery"
},showCategories:function(e){var n=this.$el;n.addClass("b-footer-search_state_open"),this.siteSearchCategoriesFooterView.$el.hooc(e,{hide:function(){n.removeClass("b-footer-search_state_open");
}})},updateQuery:function(e){var n=this.$(".b-footer-search__input").val(),t=this.$(".b-footer-search__categories input:checked").val();this.model.set({
query:n,category:t},{validate:!0}),this.submitForm(e)},submitForm:function(e){this.model.validationError&&e.preventDefault()}}),Site.App.Models.SiteSearchCategory=Backbone.Model.extend({}),
Site.App.Views.SiteSearchFooterCategory=Backbone.View.extend({tagName:"label",className:"b-footer-search__category-label",template:_.template('<input type="radio" name="categories" value="<%= value %>" class="b-footer-search__category-input"><%= title %>'),
initilize:function(){this.render()},render:function(){return this.$el.html(this.template(this.model.toJSON())),this}}),Site.App.Collections.SiteSearchCategories=Backbone.Collection.extend({
model:Site.App.Models.SiteSearchCategory}),Site.App.Views.SiteSearchCategoriesFooter=Backbone.View.extend({tagName:"span",className:"b-footer-search__categories-wrapper",
template:_.template('        <span class="b-footer-search__trigger">            <span class="b-footer-search__selected"></span>            <i class="b-triangle"></i>        </span>        <span class="b-footer-search__categories"></span>    '),
initilize:function(){this.render()},render:function(){return this.$el.html(this.template()),this.$categories=this.$(".b-footer-search__categories"),this.collection.each(function(e){
var n=new Site.App.Views.SiteSearchFooterCategory({model:e});this.$categories.append(n.render().el)},this),this.$categories.find("input[value=all]").attr("checked","checked").trigger("change"),
this},events:{"click .b-footer-search__trigger":"showCategoriesList","change .b-footer-search__category-input":"selectCategory"},showCategoriesList:function(e){
var n=$(e.currentTarget),t=n.position();return this.$categories.css({display:"block",left:t.left,top:t.top+n.height()-5}).hooc(e),!1},selectCategory:function(e){
var n=$(e.currentTarget);n.attr("checked")&&(this.$(".b-footer-search__selected").text(n.parent().text()),this.$categories.hooc("hide"))}}),$(function(){
var e=new Site.App.Models.SiteSearch,n=new Site.App.Views.SiteSearchFooter({model:e})}),$(function(){$(".b-header__menu-toggle").on("click",function(){
return $(".b-menu").toggleClass("b-menu_status_visible").removeClass("b-menu_submenu_opened"),$(".b-page").removeClass("b-page_submenu_opened"),!1}),$(document).on("click",function(e){
$(e.target).closest(".b-menu__width-wrapper").length||$(".b-menu").removeClass("b-menu_status_visible")})}),Site.App.Models.FormHeader=Backbone.Model.extend({
defaults:{query:"",action:"check"},initialize:function(){this.on("invalid",this.showError,this)},validate:function(e,n){return e.query||"whois"==e.action?"":"не заполнено поле!";
},showError:function(e,n){}}),Site.App.Views.FormHeader=Backbone.View.extend({initialize:function(){},events:{"click button[name = check]":"actionCheck",
"click button[name = whois]":"actionWhois"},actionCheck:function(e){this.model.set("action","check"),this.updateQuery().submitForm(e)},actionWhois:function(e){
this.model.set("action","whois"),this.$el.append('<input type="hidden" name="whois" value="1" />'),this.updateQuery().submitForm(e)},updateQuery:function(){
var e=this.$("input[name = query]").val();return this.model.set("query",e,{validate:!0}),this},submitForm:function(e){"whois"!=this.model.get("action")||this.model.get("query")||(e.preventDefault(),
document.location=REGRU.site_url_prefix_main+"/whois/"),"check"!=this.model.get("action")||this.model.get("query")||(e.preventDefault(),document.location=REGRU.site_url_prefix_main+"/domain/new/");
}}),$(function(){var e=new Site.App.Models.FormHeader,n=new Site.App.Views.FormHeader({el:".b-header__form .b-form-compact",model:e}),t=new Site.App.Views.FormHeader({
el:".b-menu__form .b-form-compact",model:e});$(".b-header__popup-trigger").each(function(){var e=$(this),n=e.data("popup"),t=$(n);t.hooc("set",{show:function(){
var e=$('.b-header__popup-trigger[data-popup="'+n+'"]:visible'),o=t.find(".b-form-compact__query");t.show().css({left:e.offset().left+e.outerWidth()-t.outerWidth(),
top:e.offset().top+e.outerHeight()+5}),e.hasClass("l-hidden_desktop")||o.focus().val("").val(o.val()),$(".b-menu").removeClass("b-menu_status_visible");
}})}).on("click",function(e){var n=$(this),t=$(n.data("popup"));return"a"===e.target.tagName.toLowerCase()?!0:(t.hooc(t.is(":visible")?"hide":"show",e),
!1)}),$(window).resize(_.throttle(function(){$(".b-header__popup.i-hooc__popup_visible_true").hooc("show"),$(".b-header__popup").toggleClass("b-header__popup_is_mobile",Site.App.isAdaptivePage);
},200,{leading:!1}))}),$(function(){$(".i-noindex-comment").each(function(){$(this).contents().filter(function(){return 8==this.nodeType}).each(function(){
$(this).replaceWith(this.nodeValue.replace(/--\|>/g,"-->").replace("<noindex>","<!--noindex-->").replace("</noindex>","<!--/noindex-->"))})})}),$(function(){
$(".b-input__wrapper").each(function(){var e=$("input",this),n=$(".b-input__clear",this);n.length&&(e.on("keyup change",function(){""!==$(this).val()?n.show():n.hide();
}),n.on("click",function(){return e.val("").change(),!1}),!e.val()&&n.hide())})}),window.jQuery&&function(e){"use strict";function n(e){return e>1048576?(e/1048576).toFixed(1)+"Mb":1024==e?"1Mb":512>e?e+" bytes":(e/1024).toFixed(1)+"Kb";
}function t(e){return(e.files&&e.files.length?e.files:null)||[{name:e.value,size:0,type:((e.value||"").match(/[^\.]+$/i)||[""])[0]}]}e.fn.MultiFile=function(o){
if(!this.length)return this;if("string"==typeof arguments[0]){if(this.length>1){var a=arguments;return this.each(function(){e.fn.MultiFile.apply(e(this),a);
})}return e.fn.MultiFile[arguments[0]].apply(this,e.makeArray(arguments).slice(1)||[])}"number"==typeof o&&(o={max:o}),o=e.extend({},e.fn.MultiFile.options,o||{}),
e("form").not("."+o.multifileName+"_intercepted").addClass(o.multifileName+"_intercepted"),e.fn.MultiFile.options.autoIntercept&&(e.fn.MultiFile.intercept(e.fn.MultiFile.options.autoIntercept),
e.fn.MultiFile.options.autoIntercept=null),this.not("."+o.multifileName+"_applied").addClass(o.multifileName+"_applied").each(function(){window.MultiFile=(window.MultiFile||0)+1;
var a=window.MultiFile,i={e:this,E:e(this),clone:e(this).clone()},r=e.extend({},e.fn.MultiFile.options,o||{},(e.metadata?i.E.metadata():e.meta?i.E.data():null)||{},{});
r.max>0||(r.max=i.E.attr("maxlength")),r.max>0||(r.max=(String(i.e.className.match(/\b(max|limit)\-([0-9]+)\b/gi)||[""]).match(/[0-9]+/gi)||[""])[0],r.max>0?r.max=String(r.max).match(/[0-9]+/gi)[0]:r.max=-1),
r.max=new Number(r.max),r.accept=r.accept||i.E.attr("accept")||"",r.accept||(r.accept=i.e.className.match(/\b(accept\-[\w\|]+)\b/gi)||"",r.accept=new String(r.accept).replace(/^(accept|ext)\-/i,"")),
r.maxsize=r.maxsize>0?r.maxsize:i.E.data("maxsize")||0,r.maxsize>0||(r.maxsize=(String(i.e.className.match(/\b(maxsize|maxload|size)\-([0-9]+)\b/gi)||[""]).match(/[0-9]+/gi)||[""])[0],
r.maxsize>0?r.maxsize=String(r.maxsize).match(/[0-9]+/gi)[0]:r.maxsize=-1),r.maxfile=r.maxfile>0?r.maxfile:i.E.data("maxfile")||0,r.maxfile>0||(r.maxfile=(String(i.e.className.match(/\b(maxfile|filemax)\-([0-9]+)\b/gi)||[""]).match(/[0-9]+/gi)||[""])[0],
r.maxfile>0?r.maxfile=String(r.maxfile).match(/[0-9]+/gi)[0]:r.maxfile=-1),r.maxfile>1&&(r.maxfile=1024*r.maxfile),r.maxsize>1&&(r.maxsize=1024*r.maxsize),
r.max>1&&i.E.attr("multiple","multiple").prop("multiple",!0),e.extend(i,r||{}),i.STRING=e.extend({},e.fn.MultiFile.options.STRING[o.lang],o.STRING[o.lang]),
e.extend(i,{n:0,slaves:[],files:[],instanceKey:String(a),generateID:function(e){return o.multifileName+"-"+i.instanceKey+(e>0?"_F"+String(e):"")},trigger:function(n,o,a,i){
var r,d=a[n]||a["on"+n];return d?(i=i||a.files||t(this),e.each(i,function(e,n){r=d.apply(a.wrapper,[o,n.name,a,n])}),r):void 0}}),String(i.accept).length>1&&(i.accept=i.accept.replace(/\W+/g,"|").replace(/^\W|\W$/g,""),
i.rxAccept=new RegExp("\\.("+(i.accept?i.accept:"")+")$","gi")),i.wrapID=o.multifileName+"__wrap-"+i.instanceKey,o.wrapper?i.E.closest(o.wrapper).attr("id",i.wrapID):i.E.wrap('<div class="'+o.multifileName+'__wrap" id="'+i.wrapID+'"></div>'),
i.wrapper=e("#"+i.wrapID),i.e.name=i.e.name||"file"+a+"[]",i.list||(e('<div class="'+o.multifileName+'__list" id="'+o.multifileName+"__list-"+i.instanceKey+'"></div>').insertBefore(i.wrapper),
i.list=e("#"+o.multifileName+"__list-"+i.instanceKey)),i.block=i.wrapper.closest("."+o.multifileName),i.block.length||(i.block=i.wrapper.prev("."+o.multifileName+"__list").andSelf().wrapAll('<div class="'+o.multifileName+'"></div>')),
i.addSlave=function(r,d){i.n++,r.MultiFile=i,r.id=r.name="",r.multiple=i.clone.context.multiple,r.id=i.generateID(d),r.name=String(i.namePattern.replace(/\$name/gi,e(i.clone).attr("name")).replace(/\$id/gi,e(i.clone).attr("id")).replace(/\$g/gi,a).replace(/\$i/gi,d));
var s;i.max>0&&i.files.length>i.max&&(r.disabled=!0,s=!0),i.current=r,r=e(r),r.val("").attr("value","")[0].value="",r.addClass(o.multifileName+"_applied"),
r.change(function(a,s,c){e(this).blur();var l=this,f=i.files||[],u=this.files||[{name:this.value,size:0,type:((this.value||"").match(/[^\.]+$/i)||[""])[0]
}],m=[],A=0,g=i.total_size||0,h=this.files&&e(this).attr("multiple"),w=[];e.each(u,function(e,n){m[m.length]=n}),i.trigger("FileSelect",this,i,m),e.each(u,function(o,a){
var r=a.name,d=a.size,s=function(e){return e.replace("$ext",String(r.match(/[^\.]+$/i)||"")).replace("$file",r.match(/[^\/\\]+$/gi)).replace("$size",n(d)+" > "+n(i.maxfile));
};i.accept&&r&&!r.match(i.rxAccept)&&(w[w.length]=s(i.STRING.denied),i.trigger("FileInvalid",this,i,[a])),e(i.wrapper).find("input[type=file]").not(l).each(function(){
e.each(t(this),function(e,n){if(n.name){var t=(n.name||"").replace(/^C:\\fakepath\\/gi,"");(r==t||r==t.substr(t.length-r.length))&&(w[w.length]=s(i.STRING.duplicate),
i.trigger("FileDuplicate",l,i,[n]))}})}),i.maxfile>0&&d>0&&d>i.maxfile&&(w[w.length]=s(i.STRING.toobig),i.trigger("FileTooBig",this,i,[a])),i.minfile>0&&d<i.minfile&&(w[w.length]=i.STRING.toolittle.replace("$size",n(d)+" < "+n(i.minfile)),
i.trigger("FileTooSmall",this,i,[a]));var c=i.trigger("FileValidate",this,i,[a]);c&&""!==c&&(w[w.length]=s(c)),A+=a.size}),g+=A,m.size=A,m.total=g,m.total_length=m.length+f.length,
i.max>0&&f.length+u.length>i.max&&(w[w.length]=i.STRING.toomany.replace("$max",i.max),i.trigger("FileTooMany",this,i,m)),i.min>0&&f.length+u.length<i.min&&(w[w.length]=i.STRING.toofew.replace("$min",i.min),
i.trigger("FileTooFew",this,i,m)),i.maxsize>0&&g>i.maxsize&&(w[w.length]=i.STRING.toomuch.replace("$size",n(g)+" > "+n(i.maxsize)),i.trigger("FileTooMuch",this,i,m)),
i.minsize>0&&g<i.minsize&&(w[w.length]=i.STRING.toolittle.replace("$size",n(g)+" < "+n(i.minsize)),i.trigger("FileTooLittle",this,i,m));var p=e(i.clone).clone();
return i.removeError(),w.length>0?(o.showErrors?i.showError(w[0]):"function"==e.type(i.error)&&i.error(w[0],i),i.n--,i.addSlave(p[0],d),r.parent().prepend(p),
r.remove(),!1):(i.total_size=g,u=f.concat(m),u.size=g,u.size_label=n(g),i.files=u,e(this).css({position:"absolute",top:"-3000px"}),r.after(p),i.addSlave(p[0],d+1),
i.addToList(this,d,m),"function"==typeof i.afterFileSelect&&i.afterFileSelect.apply(this,[this,m,i]),void 0)}),e(r).data("MultiFile-wrapper",i.wrapper),
e(i.wrapper).data("MultiFile",i),s&&e(r).attr("disabled","disabled").prop("disabled",!0)},i.addToList=function(a,r,d){i.trigger("FileAppend",a,i,d);var s=e("<span/>");
e.each(d,function(t,r){var d=String(r.name||""),c=i.STRING,l=c.label||c.file||c.name,f=c.title||c.tooltip||c.selected,u='<img class="'+o.multifileName+'__preview" style="'+i.previewCss+'"/>',m=e(('<span class="'+o.multifileName+'__list-label" title="'+f+'"><span class="'+o.multifileName+'__list-title">'+l+"</span>"+(i.preview||e(a).is(".with-preview")?u:"")+"</span>").replace(/\$(file|name)/gi,(d.match(/[^\/\\]+$/gi)||[d])[0]).replace(/\$(ext|extension|type)/gi,(d.match(/[^\.]+$/gi)||[""])[0]).replace(/\$(size)/gi,n(r.size||0)).replace(/\$(preview)/gi,u));
m.find("img."+o.multifileName+"__preview").each(function(){var e=this,n=new FileReader;n.readAsDataURL(r),n.onload=function(n){e.src=n.target.result}}),
s.append(m)});var c=e('<div class="'+o.multifileName+'__list-item"></div>'),l=e('<a class="'+o.multifileName+'__remove" href="#'+i.wrapID+'">'+i.STRING.remove+"</a>").click(function(){
var o=t(a);i.trigger("FileRemove",a,i,o),i.n--,i.current.disabled=!1,e(a).remove(),e(this).parent().remove(),e(i.current).css({position:"",top:""}),e(i.current).reset().val("").attr("value","")[0].value="";
var r=[],d=0;return e(i.wrapper).find("input[type=file]").each(function(){e.each(t(this),function(e,n){n.name&&(r[r.length]=n,d+=n.size)})}),i.files=r,
i.total_size=d,i.size_label=n(d),e(i.wrapper).data("MultiFile",i),i.trigger("afterFileRemove",a,i,o),"function"==typeof i.afterFileRemoveCallback&&i.afterFileRemoveCallback.apply(this,[a,o,i]),
i.trigger("FileChange",i.current,i,r),i.removeError(),!1});i.list.append(c.append(l," ",s)),i.trigger("afterFileAppend",a,i,d),i.trigger("afterFileAppendCallback",a,i,d),
i.trigger("FileChange",a,i,i.files)},i.MultiFile||i.addSlave(i.e,0),i.n++})},e.extend(e.fn.MultiFile,{data:function(){var n=e(this),t=n.data("MultiFile"),o=t?n:n.data("MultiFile-wrapper");
if(!o||!o.length)return!console.error("Could not find MultiFile control wrapper");var a=o.data("MultiFile");return a?a||{}:!console.error("Could not find MultiFile data in wrapper");
},reset:function(){var n=this.MultiFile("data");return n&&e(n.list).find("."+n.multifileName+"__remove").click(),e(this)},files:function(){var e=this.MultiFile("data");
return e?e.files||[]:!console.log("MultiFile plugin not initialized")},size:function(){var e=this.MultiFile("data");return e?e.total_size||0:!console.log("MultiFile plugin not initialized");
},count:function(){var e=this.MultiFile("data");return e?e.files?e.files.length||0:0:!console.log("MultiFile plugin not initialized")},disableEmpty:function(n){
n=("string"==typeof n?n:"")||"mfD";var t=[];return e("input:file").each(function(){if(e(this).data("MultiFile-wrapper")&&e(this).data("MultiFile-wrapper").data("MultiFile")){
var n=e(this).data("MultiFile-wrapper").data("MultiFile");""===this.value&&(t[t.length]=this)}}),window.clearTimeout(e.fn.MultiFile.reEnableTimeout),e.fn.MultiFile.reEnableTimeout=window.setTimeout(e.fn.MultiFile.reEnableEmpty,500),
e(t).each(function(){this.disabled=!0}).addClass(n)},reEnableEmpty:function(n){return n=("string"==typeof n?n:"")||"mfD",e("input:file."+n).removeClass(n).each(function(){
this.disabled=!1})},intercepted:{},intercept:function(n,t,o){var a,i;if(o=o||[],o.constructor.toString().indexOf("Array")<0&&(o=[o]),"function"==typeof n)return e.fn.MultiFile.disableEmpty(),
i=n.apply(t||window,o),setTimeout(function(){e.fn.MultiFile.reEnableEmpty()},1e3),i;n.constructor.toString().indexOf("Array")<0&&(n=[n]);for(var r=0;r<n.length;r++)a=n[r]+"",
a&&function(n){e.fn.MultiFile.intercepted[n]=e.fn[n]||function(){},e.fn[n]=function(){return e.fn.MultiFile.disableEmpty(),i=e.fn.MultiFile.intercepted[n].apply(this,arguments),
setTimeout(function(){e.fn.MultiFile.reEnableEmpty()},1e3),i}}(a)}}),e.fn.MultiFile.options={accept:"",max:-1,maxfile:-1,maxsize:-1,minfile:-1,minsize:-1,
namePattern:"$name",preview:!1,previewCss:"max-height:100px; max-width:100px;",multifileName:"MultiFile",wrapper:"",lang:"en",showErrors:!0,STRING:{en:{
remove:"x",denied:"You cannot select a $ext file.\nTry again...",file:"$file",selected:"File selected: $file",duplicate:"This file has already been selected:\n$file",
toomuch:"The files selected exceed the maximum size permited ($size)",toolittle:"The files do not reach the minimum size required ($size)",toomany:"Too many files selected (max: $max)",
toofew:"Too few files selected (min: $max)",toobig:"$file is too big (max $size)",toosmall:"$file is too small (min $size)"},ru:{remove:"x",denied:"Нельзя выбрать $ext файл.",
file:"$file",selected:"Файл выбран: $file",duplicate:"Этот файл уже выбран:\n$file",toomuch:"Общий размер файлов выше допустимого ($size)",toolittle:"Слишком маленький размер файлов ($size)",
toomany:"Максимальное кол-во файлов: $max",toofew:"Минимальное кол-во файлов: $max",toobig:"Превышен размер файла ($size)",toosmall:"Слишком маленький размер файла ($size)"
}},autoIntercept:["submit","ajaxSubmit","ajaxForm","validate","valid"],error:function(e){"undefined"!=typeof console&&console.log(e),alert(e)},showError:function(n){
var t=this;t.block.addClass(t.multifileName+"_status_error"),t.errors?t.errors.append(n):(t.errors=e('<div class="'+t.multifileName+'__error" />').appendTo(t.wrapper.parent()),
t.errors.html(n))},removeError:function(){var e=this;e.errors&&(e.errors.remove(),delete e.errors,e.block.removeClass(e.multifileName+"_status_error"));
},reset:function(){var e=this;return e.E.MultiFile("reset")}},e.fn.reset=e.fn.reset||function(){return this.each(function(){try{this.reset()}catch(e){}
})},e(function(){e("input[type=file].multi").MultiFile()})}(jQuery),function(e){var n=8,t={minfile:n,STRING:{en:{remove:""},ru:{remove:""}},multifileName:"b-input-file",
wrapper:".b-input-file__button-wrap",lang:lang||"ru",afterFileAppend:function(e,n,t){t.list.width(t.block.find(".b-button").outerWidth(!0)),1==t.max&&t.wrapper.addClass("b-input-file__button-wrap_display_none");
},afterFileRemove:function(e,n,t){1==t.max&&t.wrapper.removeClass("b-input-file__button-wrap_display_none")},afterFileRemoveCallback:function(){},afterFileAppendCallback:function(){}
};e.fn.bInputFile=function(){return this.each(function(){var n=e(this),o=e(".b-input-file__input",n),a=e.extend(n.data(),t);a.minsize=a.minsize||t.minfile,
o.MultiFile(a),n.data("MultiFile",o.MultiFile("data"))})},e(function(){e(".b-input-file").bInputFile(),e(document).on("mouseenter",".b-input-file__button-wrap",function(){
e(".b-button",this).addClass("b-button_state_hover")}).on("mouseleave",".b-input-file__button-wrap",function(){e(".b-button",this).removeClass("b-button_state_hover");
}),e(document).on("click",".b-input-file .b-button",function(){return!1})})}(jQuery),function(e){function n(e){return e.match(/(?:^|&)(expanders=[^&]+)/g);
}function t(e){return e.replace(/.*(?:^|&)(expanders=[^&]+).*/,"$1")}function o(e){return e.replace(/.*(?:^|&)expanders=([^&]+).*/,"$1")}function a(e){
return e.replace(/.*(^|&)(expanders=[^&]+).*/,"$1$2")}function i(n){n.removeClass("b-list-expander__item_state_collapse").addClass("b-list-expander__item_state_expand").next(".b-list-expander__item-content").show(),
e(".b-list-expander__item-title-icon",n).addClass("b-list-expander__item-title-icon_state_expand")}window.showExpanderBlock=function(e){var o=e.attr("id"),a,r,d,s;
i(e),o&&(a=window.location.hash.replace(/^#/,""),r=n(a)?t(a):"",r?(d=r.replace(/.*(?:\,|=)(\w*)$/,"$1"),s,s=d==o?r:r+","+o,window.location.hash=a.replace(r,s)):window.location.hash=""==a.replace(o,"")?"expanders="+o:a+"&expanders="+o);
},window.hideExpanderBlock=function(i){var r=i.attr("id"),d,s=[],c,l;i.removeClass("b-list-expander__item_state_expand").addClass("b-list-expander__item_state_collapse").next(".b-list-expander__item-content").hide(),
e(".b-list-expander__item-title-icon",i).removeClass("b-list-expander__item-title-icon_state_expand"),r&&(d=window.location.hash.replace(/^#/,""),c=n(d)?o(d).split(","):"",
c?(_.each(c,function(e){e!=r&&s.push(e)}),l=s.join(","),s.length>0?(l="expanders="+l,d==t(d)?window.location.hash=d.replace(a(d),l):window.location.hash=d.replace(a(d),l)):d=="expanders="+r?"pushState"in history?history.pushState("",document.title,window.location.pathname+window.location.search):window.location.hash="!":window.location.hash=d.replace(a(d),"")):window.location.hash=d.replace(r,""));
},e.fn.expanderList=function(){return this.removeClass("b-list-expander_js_no").each(function(){var t=e(".b-list-expander__item",e(this)),a=e(".b-list-expander__item-trigger"),r=e(this).hasClass("b-list-expander_type_accordion")?1:0,d=window.location.hash.replace(/^#/,""),s=n(d)?o(d).split(","):"",c;
t.off("click").on("click",function(){var n=e(this);n.hasClass("b-list-expander__item_state_disabled")||(n.hasClass("b-list-expander__item_state_collapse")?window.showExpanderBlock(n):window.hideExpanderBlock(n),
r&&t.not(n).each(function(){e(this).hasClass("b-list-expander__item_state_expand")&&window.hideExpanderBlock(e(this))}))}),a.click(function(){var n=e(e(this).attr("href"));
return n&&1==n.length&&(n.hasClass("b-list-expander__item_state_collapse")&&window.showExpanderBlock(n),e("html, body").stop().animate({scrollTop:n.offset().top
},1e3)),!1}),d.length&&(s.length>1?_.each(s,function(n){var t=e("#"+n);t.hasClass("b-list-expander__item_state_collapse")&&i(t)}):(t.each(function(){return!e(this).attr("id")||e(this).attr("id")!==d&&e(this).attr("id")!==s[0]?void 0:(c=e(this),
!1)}),c&&1==c.length&&(c.hasClass("b-list-expander__item_state_collapse")&&c.click(),e("html, body").stop().animate({scrollTop:c.offset().top},1e3))))}),
this}}(jQuery),$(function(){$(".b-list-expander").expanderList()}),function(){var e,n;null!=(null!=(e=window.Site)&&null!=(n=e.App)?n.Views:void 0)||window.Site.namespace("Site.App.Views"),
window.Site.App.Views.LiveTooltip=function(){function e(e){this._opt=$.extend(!0,{},this.defaults,e),m=r(),m.addClass("b-live-tooltip_visible_false").hide(),
$(this._opt.selector).each(function(){f(this)}),this._testSupportTouch(),this._bindMouseHandlers()}var n,t,o,a,i,r,d,s,c,l,f,u,m;return e.prototype.defaults={
$viewPort:$(window),selector:".tooltip",cancelSelector:".no-tooltip",eventNamespace:"liveTooltip",offset:15,showDelay:300,hideDelay:200,onShow:null,onHide:null,
ajax:{dataAttr:"",loader:"Please wait!",error:"Sorry, the contents could not be loaded"}},m=null,d=null,u=null,c=!1,s=!0,o=null,l=null,t=null,e.prototype.hide=function(){
return a(),c?d=setTimeout(function(e){return function(){return e._hideTooltip()}}(this),this._opt.hideDelay):this._hideTooltip(),this},e.prototype.show=function(e){
return a("hide"),this._opt.cancelSelector&&this._checkCancelSelector(e)?void this._hideTooltip():o&&$(o.currentTarget).is($(e.currentTarget))?void 0:(i(e.currentTarget)||f(e.currentTarget),
o=e,a("show"),u=setTimeout(function(e){return function(){return e._opt.ajax.dataAttr?e._showAjaxToolip():e._showToolip()}}(this),this._opt.showDelay),this);
},e.prototype.reflow=function(e){return l={x:e.pageX,y:e.pageY},this},e.prototype._showAjaxToolip=function(){var e,n;return n=$(o.currentTarget).attr(this._opt.ajax.dataAttr),
e=$(o.currentTarget),n?(t=!0,this._showToolip(this._opt.ajax.loader),t=$.ajax({type:"POST",url:n,success:function(n){return function(o){return e.data("title",o),
e.removeAttr(n._opt.ajax.dataAttr),t=null,n._showToolip(o,!0)}}(this),error:function(e){return function(n,o,a){return"abort"!==o?(t=null,e._showToolip(e._opt.ajax.error,!0)):void 0;
}}(this)})):this._showToolip()},e.prototype._showToolip=function(e,a){var r,d,l,f,u;if(o)return(l=e||i(o.currentTarget))?(s=!1,c=!0,r=$(o.currentTarget),
u=r.data("tooltip-width")||"",f=r.data("tooltip-extraclass")||"",a||m.fadeOut(0,function(){return m.removeClass("b-live-tooltip_visible_false")}),u&&m.width(u),
f&&m.addClass(f),m.html(l),this._opt.supportTouch&&n(),d=this._updateTooltipPosition(o),m.css({top:d.y,left:d.x,zIndex:999}),"function"!=typeof this._opt.onShow||t||this._opt.onShow.apply(o,[m]),
m.fadeIn(200)):void this.hide()},e.prototype._hideTooltip=function(){var e;return e=!t&&c,t&&"object"==typeof t&&(t.abort(),t=null),"function"==typeof this._opt.onHide&&e&&this._opt.onHide.apply(o,[m]),
s=!0,c=!1,o=null,m.fadeOut(50,function(){return m.css("width","").removeAttr("class").addClass("b-live-tooltip b-live-tooltip_visible_false").html("")});
},e.prototype._updateTooltipPosition=function(e){var n,t,o;o={},l||this.reflow(e),t={x:[this._opt.supportTouch?this._opt.$viewPort[0].innerWidth:this._opt.$viewPort.width(),this._opt.$viewPort.scrollLeft(),m.outerWidth()],
y:[this._opt.supportTouch?this._opt.$viewPort[0].innerHeight:this._opt.$viewPort.height(),this._opt.$viewPort.scrollTop(),m.outerHeight()]};for(n in t)t[n][0]+t[n][1]<t[n][2]+l[n]+this._opt.offset?o[n]=l[n]-t[n][2]-this._opt.offset:o[n]=l[n]+this._opt.offset,
o[n]<=t[n][1]&&(o[n]=t[n][1]+this._opt.offset/2);return o},e.prototype._checkCancelSelector=function(e){var n,t,o,a;return n=$(e.target),t=!1,n.is(this._opt.selector)?t=!1:n.is(this._opt.cancelSelector)?t=!0:"input"===e.target.tagName.toLowerCase()&&"click"===e.type?t=!1:(a=n.parentsUntil(this._opt.selector).length,
o=n.parentsUntil(this._opt.cancelSelector).length,t=a>o),t},e.prototype._testSupportTouch=function(){var e;return e="ontouchstart"in window||window.DocumentTouch&&document instanceof DocumentTouch,
e?$(window).on("touchstart.detectTouch",function(e){return function(){return $(window).off("touchstart.detectTouch"),e._opt.supportTouch=!0,e._opt.showDelay=0,
e._opt.hideDelay=0,e._bindTouchHandlers()}}(this)):void 0},e.prototype._unbindHandlers=function(){return m.off("."+this._opt.eventNamespace),$("body").off("."+this._opt.eventNamespace),
$(window).off("."+this._opt.eventNamespace)},e.prototype._bindMouseHandlers=function(){var e;return this._unbindHandlers(),m.on("mouseenter."+this._opt.namespace,function(e){
return a("hide")}),m.on("mouseleave."+this._opt.namespace,function(e){return function(n){return e.hide()}}(this)),e=["mouseover."+this._opt.namespace,"mouseleave."+this._opt.namespace,"mousemove."+this._opt.namespace],
$("body").on(e.join(" "),this._opt.selector,function(e){return function(n){return stopEvent(n),"mouseover"===n.type?e.show(n):"mouseleave"===n.type?e.hide(n):"mousemove"===n.type?e.reflow(n):void 0;
}}(this)),$(window).on("scroll."+this._opt.eventNamespace,function(e){return function(n){return c?e.hide(n):void 0}}(this)),this._opt.cancelSelector?$("body").on("mouseover."+this._opt.namespace,this._opt.cancelSelector,function(e){
return function(n){return stopEvent(n),e.hide(n)}}(this)):void 0},e.prototype._bindTouchHandlers=function(){return this._unbindHandlers(),$("body").css("cursor","pointer").on("click."+this.namespace,this._opt.selector,function(e){
return function(n){return e.show(n)}}(this)),m.on("touchstart."+this._opt.namespace,".b-live-tooltip__close",function(e){return function(n){return stopEvent(n),
e._hideTooltip()}}(this))},f=function(e){var n,t,o;return n=$(e),o=n.attr("title")&&!n.data("title"),t=n.data("title")&&n.data("title")!==n.attr("title"),
o||t?n.data("title",n.attr("title")).removeAttr("title"):void 0},i=function(e){return $(e).data("title")||""},r=function(){return $(".b-live-tooltip").length?$(".b-live-tooltip"):$('<div class="b-live-tooltip"></div>').hide().appendTo("body");
},n=function(){return $(".b-live-tooltip__close",m).length?void 0:m.addClass("b-live-tooltip_type_touch").append('<span class="b-live-tooltip__close b-icon b-icon_style_cross"></span>');
},a=function(e){return e&&"show"!==e||(clearTimeout(u),u=null),e&&"hide"!==e?void 0:(clearTimeout(d),d=null)},e}(),$.liveTooltip=function(e){return new window.Site.App.Views.LiveTooltip(e);
}}.call(this),$.fn.extend({zIndex:function(e){if(void 0!==e)return this.css("zIndex",e);if(this.length)for(var n=$(this[0]),t,o;n.length&&n[0]!==document;){
if(t=n.css("position"),("absolute"===t||"relative"===t||"fixed"===t)&&(o=parseInt(n.css("zIndex"),10),!isNaN(o)&&0!==o))return o;n=n.parent()}return 0}
}),$.fn.mailcheck&&$(function(){var e=ru?"Вы имели в виду ":"Did you mean ",n,t,o=["mail.ru","yandex.ru","gmail.com","bk.ru","rambler.ru","ya.ru","list.ru","inbox.ru","yahoo.com","hotmail.com","ukr.net","live.ru","163.com","gmail.ru","narod.ru","ngs.ru","pochta.ru","me.com","tut.by","i.ua","126.com","yandex.ua","nm.ru","pisem.net","yandex.com","mail.com","qip.ru","meta.ua","sibmail.com","inbox.lv","bigmir.net","spaces.ru","livingwealthyhealthy.com","land.ru","binoculars-rating.com","e1.ru","tom.com","hotbox.ru","googlemail.com","ro.ru","aol.com","reg.ru"],a=["co.uk","com","net","org","info","edu","gov","mil","ru","com.ua"];
$("body").on("blur change keyup mouseup","input[type=email]",function(i){var r=$(this),d;if(!r.attr("disabled")&&!r.attr("readonly"))return d=r.closest(".b-popup").length?r.closest(".b-popup"):r,
r.val().match(/[0-9a-z_]+@[0-9a-z_^.]+\.[a-z]{2,6}/)?void r.mailcheck({domains:o,topLevelDomains:a,suggested:function(o,a){n||(n=$('<span class="b-mailcheck-suggestion i-mailcheck-suggestion">'+e+'<a href="#" class="i-mailcheck-suggestion__link b-link"></a>?</span>').appendTo($(".b-page")),
t=$(".i-mailcheck-suggestion__link",n));var s=r.outerHeight(),c=r.offset().left,l=r.offset().top+s,f=r.val().split(",").pop().trim(),u={};if(r.attr({autocomplete:"off"
}),n.css({top:l+"px",left:c+"px"}).hooc("show",function(){r.attr({autocomplete:"on"})},i).zIndex(d.zIndex()+1),a.length)for(var m=0;m<a.length;m++)a[m].original==f&&(u=a[m]);else u=a;
var A=decodeURI(r.val()).replace(u.original,u.full);t.html(u.full).click(function(){return r.val(A),n.hooc("hide"),!1})},empty:function(e){n&&n.hooc("hide");
}}):void(n&&n.hooc("hide"))})}),$(function(){$(".b-menu__addition-trigger").on("click",function(){var e=$(this).attr("href"),n=document.location.pathname,t=new RegExp("^"+n+"#");
if(e.match(t)&&(e=e.replace(n,"")),e.match(/^#/)){var o=$(e);return $("html, body").animate({scrollTop:o.offset().top}),!1}})}),function(e){function n(n){
var t=e(this),o=null,a=[],i=null,r=null,d=e.extend({rowSelector:"> li",submenuSelector:"*",submenuDirection:"right",tolerance:75,enter:e.noop,exit:e.noop,
activate:e.noop,deactivate:e.noop,exitMenu:e.noop},n),s=3,c=300,l=function(e){a.push({x:e.pageX,y:e.pageY}),a.length>s&&a.shift()},f=function(){r&&clearTimeout(r),
d.exitMenu(this)&&(o&&d.deactivate(o),o=null)},u=function(){r&&clearTimeout(r),d.enter(this),h(this)},m=function(){d.exit(this)},A=function(){g(this)},g=function(e){
e!=o&&(o&&d.deactivate(o),d.activate(e),o=e)},h=function(e){var n=w();n?r=setTimeout(function(){h(e)},n):g(e)},w=function(){function n(e,n){return(n.y-e.y)/(n.x-e.x);
}if(!o||!e(o).is(d.submenuSelector))return 0;var r=t.offset(),s={x:r.left,y:r.top-d.tolerance},l={x:r.left+t.outerWidth(),y:s.y},f={x:r.left,y:r.top+t.outerHeight()+d.tolerance
},u={x:r.left+t.outerWidth(),y:f.y},m=a[a.length-1],A=a[0];if(!m)return 0;if(A||(A=m),A.x<r.left||A.x>u.x||A.y<r.top||A.y>u.y)return 0;if(i&&m.x==i.x&&m.y==i.y)return 0;
var g=l,h=u;"left"==d.submenuDirection?(g=f,h=s):"below"==d.submenuDirection?(g=u,h=f):"above"==d.submenuDirection&&(g=s,h=l);var w=n(m,g),p=n(m,h),v=n(A,g),S=n(A,h);
return v>w&&p>S?(i=m,c):(i=null,0)};t.mouseleave(f).find(d.rowSelector).mouseenter(u).mouseleave(m).click(A),e(document).mousemove(l)}e.fn.menuAim=function(e){
return this.each(function(){n.call(this,e)}),this}}(jQuery),$(function(){function e(e){var n=$(".b-submenu__link",e),t=n.closest(".b-submenu"),o=$(".b-submenu__list",t),a=$(".b-submenu__groups",t),i=n.next(".b-submenu__groups"),d=o.height();
if(!i.length)return!1;d=d>i.height()?d:i.height();var s=i.hasClass("b-submenu__groups_height_auto")?i.height():d;n.addClass("b-submenu__link_state_current"),
i.removeClass("b-submenu__groups_state_closed").addClass("b-submenu__groups_state_opened"),t.removeClass("b-submenu_state_collapsed").addClass("b-submenu_state_expanded"),
r.hasClass("b-submenu_state_closed")||(i.height(s),t.height(d))}function n(e){var n=$(".b-submenu__link",e),t=n.closest(".b-submenu"),o=$(".b-submenu__groups",t);
n.removeClass("b-submenu__link_state_current"),o.removeClass("b-submenu__groups_state_opened").addClass("b-submenu__groups_state_closed"),t.removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed").css({
height:"auto"})}function t(){var t=$(this).closest(".b-submenu__item"),o=t.closest(".b-submenu__list"),a=$(".b-submenu__link_state_current",o).closest(".b-submenu__item");
return $(".b-submenu__link",t).hasClass("b-submenu__link_state_current")?(n(t),!1):($(".b-submenu__link",o).removeClass("b-submenu__link_state_current"),
n(a),$(".b-submenu__groups",t).length?(e(t),!1):void 0)}var o=$(".b-menu"),a=$(".b-menu__wrapper",o),i=$(".b-menu__link_submenu_has",a),r=$(".b-submenu",a),d=$(".b-submenu__trigger"),s=$(".b-submenu__back"),c,l,f=a.width(),u=215;
i.on("click",function(e){var n=$(this),t=$(".b-submenu-"+n.data("submenu"));return t.length?(n.hasClass("b-menu__link_state_current")?(t.removeClass("b-submenu_state_opened").addClass("b-submenu_state_closed").removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed"),
o.removeClass("b-menu_submenu_opened"),$("body").removeClass("b-page_submenu_opened"),n.removeClass("b-menu__link_state_current")):(r.removeClass("b-submenu_state_opened").addClass("b-submenu_state_closed").removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed"),
i.removeClass("b-menu__link_state_current").parent(".b-menu__item").removeClass("b-menu__item_state_current"),t.removeClass("b-submenu_state_closed").addClass("b-submenu_state_opened").hooc(e,{
hide:function(){$(this).addClass("b-submenu_state_closed").removeClass("b-submenu_state_opened"),n.addClass("b-menu__link_state_current").parent(".b-menu__item").addClass("b-menu__item_state_current");
}}),o.addClass("b-menu_submenu_opened"),$("body").addClass("b-page_submenu_opened"),n.addClass("b-menu__link_state_current").parent(".b-menu__item").addClass("b-menu__item_state_current")),
!1):!1}),$(document).on("click",function(e){$(e.target).closest(".b-menu__width-wrapper").length||i.removeClass("b-menu__link_state_current").parent(".b-menu__item").removeClass("b-menu__item_state_current");
}),Modernizr.touch||Site.App.isAdaptivePage?$(".b-submenu__link",a).on("click",t):$(".b-submenu__list",a).menuAim({activate:e,deactivate:n}),d.on("click",function(e){
var n=$($(this).attr("href"));return n.length?(n.removeClass("b-submenu__groups_state_closed").addClass("b-submenu__groups_state_opened").addClass("b-submenu__groups_state_standalone").css({
height:"auto"}).hooc(e,{hide:function(){n.addClass("b-submenu__groups_state_closed").removeClass("b-submenu__groups_state_opened").removeClass("b-submenu__groups_state_standalone");
}}),!1):!1}),$(".b-submenu__groups-close").on("click",function(){var e=$(this).parent();return e.addClass("b-submenu__groups_state_closed").removeClass("b-submenu__groups_state_opened").removeClass("b-submenu__groups_state_standalone"),
!1}),$(".b-submenu__group-link").on("click",function(){var e=document.location.pathname,n=$(this).attr("href").replace(/#.*$/,"");e===n&&(r.removeClass("b-submenu_state_opened").addClass("b-submenu_state_closed").removeClass("b-submenu_state_expanded").addClass("b-submenu_state_collapsed"),
i.removeClass("b-menu__link_state_current"))}),s.on("click",function(){$(this).closest(".b-menu__item").children(".b-menu__link_state_current").click(),
n($(this).closest(".b-submenu__item"))})}),function(e){e.fn.bMessage=function(n,t,o,a){var i,r;return this.each(function(){var d=e(this);(o||n)&&(i={title:n,
type:t,content:o},a&&(i=e.extend(i,a)),r=JST["b-message"](i),d.html(r))})},e(function(){var n=new window.Storage({storageType:"session",prefix:"regru_"
});e(".b-message").bMessage().each(function(){var t=e(this).data("storage-key"),o;t&&(o=n.get(t)||{},o.closed?e(this).remove():e(this).show())}).find("a").each(function(){
var e=this.getAttribute("href")&&"#"!==this.getAttribute("href").slice(0,1);e&&this.setAttribute("target","_blank")}),e(document).on("click",".b-message__close",function(){
var t=e(this).closest(".b-message"),o=t.data("reload"),a,i;return t.hide(),t.data("storage-key")&&(a=t.data("storage-key"),i=n.get(a)||{},i.closed=1,n.set(a,i)),
o&&(window.location.href=o),!1})})}(jQuery),function(){$(function(){var e,n,t,o;return n="b-message-stripe_state_collapsed",t=new window.Storage({storageType:"session",
prefix:"regru_"}),e=function(e,n){var a;return a=t.get(n)||{},a.collapsed?o(e,!0):"undefined"!=typeof a.collapsed&&o(e,!1),a.closed?e.remove():e.hasClass("b-message-stripe_state_hidden")?void 0:e.slideDown("fast");
},o=function(e,t){var o;return o=$(".b-message-stripe__toggle",e),t?(o.removeClass("b-icon_style_fold").addClass("b-icon_style_unfold"),e.addClass(n)):(o.addClass("b-icon_style_fold").removeClass("b-icon_style_unfold"),
e.removeClass(n))},$(".b-message-stripe:not(.b-message-stripe_is_static)").each(function(){var a,i;return a=$(this),i=a.attr("id"),e(a,i),$(".b-message-stripe__toggle, .b-message-stripe__title",a).on("click",function(e){
var r,d;return e.preventDefault(),r=$(this),d=t.get(i)||{},a.hasClass(n)?(o(a,!1),d.collapsed=0):(o(a,!0),d.collapsed=1),t.set(i,d)}),$(".b-message-stripe__close",a).on("click",function(e){
var n;return e.preventDefault(),n=t.get(i)||{},a.slideUp("fast",function(){return $(this).remove()}),n.closed=1,t.set(i,n)})})})}.call(this),window.Detectizr=function(window,e,n,t){
function o(e,n){var t,a,i;if(arguments.length>2)for(t=1,a=arguments.length;a>t;t+=1)o(e,arguments[t]);else for(i in n)n.hasOwnProperty(i)&&(e[i]=n[i]);return e;
}function a(e){return w.browser.userAgent.indexOf(e)>-1}function i(e){return e.test(w.browser.userAgent)}function r(e){return e.exec(w.browser.userAgent);
}function d(e){return e.replace(/^\s+|\s+$/g,"")}function s(e){return null===e||e===t?"":String(e).replace(/((\s|\-|\.)+[a-z0-9])/g,function(e){return e.toUpperCase().replace(/(\s|\-|\.)/g,"");
})}function c(e,n){var t=n||"",o=1===e.nodeType&&(e.className?(" "+e.className+" ").replace(E," "):"");if(o){for(;o.indexOf(" "+t+" ")>=0;)o=o.replace(" "+t+" "," ");
e.className=n?d(o):""}}function l(e,n,t){e&&(e=s(e),n&&(n=s(n),f(e+n,!0),t&&f(e+n+"_"+t,!0)))}function f(e,n){e&&p&&(S.addAllFeaturesAsClass?p.addTest(e,n):(n="function"==typeof n?n():n,
n?p.addTest(e,!0):(delete p[e],c(N,e))))}function u(e,n){e.version=n;var t=n.split(".");t.length>0?(t=t.reverse(),e.major=t.pop(),t.length>0?(e.minor=t.pop(),
t.length>0?(t=t.reverse(),e.patch=t.join(".")):e.patch="0"):e.minor="0"):e.major="0"}function m(){window.clearTimeout(B),B=window.setTimeout(function(){
C=w.device.orientation,window.innerHeight>window.innerWidth?w.device.orientation="portrait":w.device.orientation="landscape",f(w.device.orientation,!0),
C!==w.device.orientation&&f(C,!1)},10)}function A(n){var t=e.plugins,o,a,i,r,d;for(r=t.length-1;r>=0;r--){for(o=t[r],a=o.name+o.description,i=0,d=n.length;d>=0;d--)-1!==a.indexOf(n[d])&&(i+=1);
if(i===n.length)return!0}return!1}function g(e){var n;for(n=e.length-1;n>=0;n--)try{new ActiveXObject(e[n])}catch(t){}return!1}function h(t){var d,c,h,E,N,B,C;
if(S=o({},S,t||{}),S.detectDevice){for(w.device={type:"",model:"",orientation:""},h=w.device,i(/googletv|smarttv|smart-tv|internet.tv|netcast|nettv|appletv|boxee|kylo|roku|dlnadoc|roku|pov_tv|hbbtv|ce\-html/)?(h.type=v[0],
h.model="smartTv"):i(/xbox|playstation.3|wii/)?(h.type=v[0],h.model="gameConsole"):i(/ip(a|ro)d/)?(h.type=v[1],h.model="ipad"):i(/tablet/)&&!i(/rx-34/)&&!i(/shield/)||i(/folio/)?(h.type=v[1],
h.model=String(r(/playbook/)||"")):i(/linux/)&&i(/android/)&&!i(/fennec|mobi|htc.magic|htcX06ht|nexus.one|sc-02b|fone.945/)?(h.type=v[1],h.model="android"):i(/kindle/)||i(/mac.os/)&&i(/silk/)?(h.type=v[1],
h.model="kindle"):i(/gt-p10|sc-01c|shw-m180s|sgh-t849|sch-i800|shw-m180l|sph-p100|sgh-i987|zt180|htc(.flyer|\_flyer)|sprint.atp51|viewpad7|pandigital(sprnova|nova)|ideos.s7|dell.streak.7|advent.vega|a101it|a70bht|mid7015|next2|nook/)||i(/mb511/)&&i(/rutem/)?(h.type=v[1],
h.model="android"):i(/bb10/)?(h.type=v[2],h.model="blackberry"):(h.model=r(/iphone|ipod|android|blackberry|opera mini|opera mobi|skyfire|maemo|windows phone|palm|iemobile|symbian|symbianos|fennec|j2me/),
null!==h.model?(h.type=v[2],h.model=String(h.model)):(h.model="",i(/bolt|fennec|iris|maemo|minimo|mobi|mowser|netfront|novarra|prism|rx-34|skyfire|tear|xv6875|xv6975|google.wireless.transcoder/)?h.type=v[2]:i(/opera/)&&i(/windows.nt.5/)&&i(/htc|xda|mini|vario|samsung\-gt\-i8000|samsung\-sgh\-i9/)?h.type=v[2]:i(/windows.(nt|xp|me|9)/)&&!i(/phone/)||i(/win(9|.9|nt)/)||i(/\(windows 8\)/)?h.type=v[3]:i(/macintosh|powerpc/)&&!i(/silk/)?(h.type=v[3],
h.model="mac"):i(/linux/)&&i(/x11/)?h.type=v[3]:i(/solaris|sunos|bsd/)?h.type=v[3]:i(/cros/)?h.type=v[3]:i(/bot|crawler|spider|yahoo|ia_archiver|covario-ids|findlinks|dataparksearch|larbin|mediapartners-google|ng-search|snappy|teoma|jeeves|tineye/)&&!i(/mobile/)?(h.type=v[3],
h.model="crawler"):h.type=v[2])),d=0,c=v.length;c>d;d+=1)f(v[d],h.type===v[d]);S.detectDeviceModel&&f(s(h.model),!0)}if(S.detectScreen&&(h.screen={},p&&p.mq&&(p.mq("only screen and (max-width: 240px)")?(h.screen.size="veryVerySmall",
f("veryVerySmallScreen",!0)):p.mq("only screen and (max-width: 320px)")?(h.screen.size="verySmall",f("verySmallScreen",!0)):p.mq("only screen and (max-width: 480px)")&&(h.screen.size="small",
f("smallScreen",!0)),(h.type===v[1]||h.type===v[2])&&p.mq("only screen and (-moz-min-device-pixel-ratio: 1.3), only screen and (-o-min-device-pixel-ratio: 2.6/2), only screen and (-webkit-min-device-pixel-ratio: 1.3), only screen  and (min-device-pixel-ratio: 1.3), only screen and (min-resolution: 1.3dppx)")&&(h.screen.resolution="high",
f("highresolution",!0))),h.type===v[1]||h.type===v[2]?(window.onresize=function(e){m(e)},m()):(h.orientation="landscape",f(h.orientation,!0))),S.detectOS&&(w.os={},
E=w.os,""!==h.model&&("ipad"===h.model||"iphone"===h.model||"ipod"===h.model?(E.name="ios",u(E,(i(/os\s([\d_]+)/)?RegExp.$1:"").replace(/_/g,"."))):"android"===h.model?(E.name="android",
u(E,i(/android\s([\d\.]+)/)?RegExp.$1:"")):"blackberry"===h.model?(E.name="blackberry",u(E,i(/version\/([^\s]+)/)?RegExp.$1:"")):"playbook"===h.model&&(E.name="blackberry",
u(E,i(/os ([^\s]+)/)?RegExp.$1.replace(";",""):""))),E.name||(a("win")||a("16bit")?(E.name="windows",a("windows nt 10")?u(E,"10"):a("windows nt 6.3")?u(E,"8.1"):a("windows nt 6.2")||i(/\(windows 8\)/)?u(E,"8"):a("windows nt 6.1")?u(E,"7"):a("windows nt 6.0")?u(E,"vista"):a("windows nt 5.2")||a("windows nt 5.1")||a("windows xp")?u(E,"xp"):a("windows nt 5.0")||a("windows 2000")?u(E,"2k"):a("winnt")||a("windows nt")?u(E,"nt"):a("win98")||a("windows 98")?u(E,"98"):(a("win95")||a("windows 95"))&&u(E,"95")):a("mac")||a("darwin")?(E.name="mac os",
a("68k")||a("68000")?u(E,"68k"):a("ppc")||a("powerpc")?u(E,"ppc"):a("os x")&&u(E,(i(/os\sx\s([\d_]+)/)?RegExp.$1:"os x").replace(/_/g,"."))):a("webtv")?E.name="webtv":a("x11")||a("inux")?E.name="linux":a("sunos")?E.name="sun":a("irix")?E.name="irix":a("freebsd")?E.name="freebsd":a("bsd")&&(E.name="bsd")),
E.name&&(f(E.name,!0),E.major&&(l(E.name,E.major),E.minor&&l(E.name,E.major,E.minor))),i(/\sx64|\sx86|\swin64|\swow64|\samd64/)?E.addressRegisterSize="64bit":E.addressRegisterSize="32bit",
f(E.addressRegisterSize,!0)),S.detectBrowser&&(N=w.browser,i(/opera|webtv/)||!i(/msie\s([\d\w\.]+)/)&&!a("trident")?a("firefox")?(N.engine="gecko",N.name="firefox",
u(N,i(/firefox\/([\d\w\.]+)/)?RegExp.$1:"")):a("gecko/")?N.engine="gecko":a("opera")?(N.name="opera",N.engine="presto",u(N,i(/version\/([\d\.]+)/)?RegExp.$1:i(/opera(\s|\/)([\d\.]+)/)?RegExp.$2:"")):a("konqueror")?N.name="konqueror":a("edge")?(N.engine="webkit",
N.name="edge",u(N,i(/edge\/([\d\.]+)/)?RegExp.$1:"")):a("chrome")?(N.engine="webkit",N.name="chrome",u(N,i(/chrome\/([\d\.]+)/)?RegExp.$1:"")):a("iron")?(N.engine="webkit",
N.name="iron"):a("crios")?(N.name="chrome",N.engine="webkit",u(N,i(/crios\/([\d\.]+)/)?RegExp.$1:"")):a("applewebkit/")?(N.name="safari",N.engine="webkit",
u(N,i(/version\/([\d\.]+)/)?RegExp.$1:"")):a("mozilla/")&&(N.engine="gecko"):(N.engine="trident",N.name="ie",!window.addEventListener&&n.documentMode&&7===n.documentMode?u(N,"8.compat"):i(/trident.*rv[ :](\d+)\./)?u(N,RegExp.$1):u(N,i(/trident\/4\.0/)?"8":RegExp.$1)),
N.name&&(f(N.name,!0),N.major&&(l(N.name,N.major),N.minor&&l(N.name,N.major,N.minor))),f(N.engine,!0),N.language=e.userLanguage||e.language,f(N.language,!0)),
S.detectPlugins){for(N.plugins=[],d=y.length-1;d>=0;d--)B=y[d],C=!1,window.ActiveXObject?C=g(B.progIds):e.plugins&&(C=A(B.substrs)),C&&(N.plugins.push(B.name),
f(B.name,!0));"function"==typeof e.javaEnabled&&e.javaEnabled()&&(N.plugins.push("java"),f("java",!0))}}var w={},p=window.Modernizr,v=["tv","tablet","mobile","desktop"],S={
addAllFeaturesAsClass:!1,detectDevice:!0,detectDeviceModel:!0,detectScreen:!0,detectOS:!0,detectBrowser:!0,detectPlugins:!0},y=[{name:"adobereader",substrs:["Adobe","Acrobat"],
progIds:["AcroPDF.PDF","PDF.PDFCtrl.5"]},{name:"flash",substrs:["Shockwave Flash"],progIds:["ShockwaveFlash.ShockwaveFlash.1"]},{name:"wmplayer",substrs:["Windows Media"],
progIds:["wmplayer.ocx"]},{name:"silverlight",substrs:["Silverlight"],progIds:["AgControl.AgControl"]},{name:"quicktime",substrs:["QuickTime"],progIds:["QuickTime.QuickTime"]
}],E=/[\t\r\n]/g,N=n.documentElement,B,C;return w.detect=function(e){return h(e)},w.init=function(){w!==t&&(w.browser={userAgent:(e.userAgent||e.vendor||window.opera||"").toLowerCase()
},w.detect())},w.init(),w}(this,this.navigator,this.document),browserDetect=function(){var e=navigator.userAgent,n={browser:Detectizr.browser.name,version:parseFloat(Detectizr.browser.version),
os:Detectizr.os.name,device:Detectizr.device.model,deviceType:Detectizr.device.type,accept:!0},t=[["chrome","2"],["firefox","10"],["ie","9"],["opera","12"],["safari","6"]];
if("windows"!==n.os||"phone"!==n.deviceType&&"tablet"!==n.deviceType||(n.os="windows_phone"),"mac os"===n.os&&(n.os="macos"),"desktop"===n.deviceType&&(n.deviceType="pc"),
n.browser&&n.version)for(var o=0;o<t.length;o++)n.browser==t[o][0]&&(n.accept=!1,n.version>=parseFloat(t[o][1])&&(n.accept=!0));return n},window.currentClient=browserDetect(),
"opera"===window.currentClient.browser&&/^12\./i.test(window.currentClient.version)&&(document.getElementsByTagName("html")[0].className+=" opera-old");
for(var arrayCookies=document.cookie.split("; "),notifyBrowserCookie=0,i=0;i<arrayCookies.length;i++)arrayCookies[i].indexOf("hide_notify_browser")>=0&&(notifyBrowserCookie=1);
(window.currentClient.accept||notifyBrowserCookie)&&window.jQuery||(document.getElementById("notify_browser").style.display="block"),$(function(){$("#notify_browser_close").click(function(){
return $("#notify_browser").slideUp(),$.cookie("hide_notify_browser",1,{expires:30}),!1})}),function(){window.getParameterByName=function(e){e=e.replace(/[\[]/,"\\[").replace(/[\]]/,"\\]");
var n=new RegExp("[\\?&]"+e+"=([^&#]*)"),t=n.exec(location.search);return null===t?"":decodeURIComponent(t[1].replace(/\+/g," "))},window.authorize_config={
auth:{class_login:window.regru_user?"auth-login ":"",tab_mode_title:"login"==REGRU.mode?" b-tabs__item-title_state_current":"",tab_mode:"login"==REGRU.mode?" b-tabs__item-content_state_current":""
},reg:{rand:Math.ceil(1e7*Math.random()),tab_mode_title:"register"==REGRU.mode?" b-tabs__item-title_state_current":"",tab_mode:"register"==REGRU.mode?" b-tabs__item-content_state_current":""
},providers:{yandex:{auth_url:"/user/oauth2/yandex"},google:{auth_url:"/user/oauth2/google"},vkontakte:{auth_url:"/user/oauth2/vkontakte"},facebook:{auth_url:"/user/oauth2/facebook"
},twitter:{auth_url:"/user/oauth/twitter"},livejournal:{name:"LiveJournal",ident:function(e){return e+".livejournal.com"},text:".livejournal.com",icon:"livejournal",
label:"openid"},mailru:{name:"Mail.ru",ident:function(e){return e.replace("@",".id.")},icon:"mailru",label:"mailru"},openid:{name:"OpenID",ident:function(e){
return e},icon:"openid",label:"openid"},loginza:{auth_url:"/user/openid_login?openid_ident=loginza.ru"},github:{auth_url:"/user/oauth2/github"},instagram:{
auth_url:"/user/oauth2/instagram"},odnoklassniki:{auth_url:"/user/oauth2/odnoklassniki"},foursquare:{auth_url:"/user/oauth2/foursquare"}},site_url:REGRU.site_url_prefix_main,
forgot_url:"/support/lichnyj-kabinet/vosstanovlenie-dostupa-v-lichnyj-kabinet/",mode:REGRU.mode,req:window.location.pathname,jelastic_email:getParameterByName("email"),
user_id:REGRU.user_id,from_order:REGRU.from_order,fails_count:0,auth_disabled:!1,recaptcha_shown:!1,MAX_FAILS_COUNT:10,RECAPTCHA_FROM_COUNT:5,MINUTES_PER_BLOCK:10,
ru:window.ru}}(),function(e){e.fn.popupDiscount=function(){var n,t,o,a,i,r,d,s,c,l,f,u,m,A,g,h=15;return this.each(function(){e(this).on("mouseenter mousemove",function(w){
return Site.App.isAdaptivePage?!1:(n=e(this).addClass("b-popup-discount__toggle_status_active"),t=e(".b-popup-discount",n),o=e(".b-popup-discount__visible-wrapper"),
a=n.offset(),i=t.outerWidth(),r=t.outerHeight(),d=w.pageY-a.top+h,s=w.pageX-a.left+h,o.length?(m=o.offset(),A=w.pageX-m.left,g=w.pageY-m.top,c=o.innerWidth()-20,
l=o.innerHeight(),A+i+h>c&&(f=A+i+h-c,s-=f),g+r+h>l&&(u=r+2*h,d-=u)):(c="CSS1Compat"!=document.compatMode||window.opera?document.body.clientWidth:document.documentElement.clientWidth,
w.pageX+i+h>c&&(f=w.pageX+i+h-c,s-=f)),void t.css({top:d,left:s}).show())}).on("mouseleave",function(){e(this).removeClass("b-popup-discount__toggle_status_active").find(".b-popup-discount").hide();
})}),this}}(jQuery),$(function(){Modernizr.touch||$(".b-popup-discount__toggle").popupDiscount()}),$(function(){Site.namespace("Site.App.Common"),Site.App.Common={
escapeRegexString:function(e){return e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&")}}}),function(e){"use strict";function n(n,o){this.element=n,
this.settings=e.extend({},i,o),this._defaults=i,this._name=t,this._states=this._generateStates(["block","listItem"]),this._selectors=this._generateSelectors(),
this.init()}var t="bSelect",o=e.getScrollbarWidth(),a=window.currentClient.deviceType,i={selectors:{block:"b-select",current:"b-select__current",title:"b-select__title",
text:"b-select__text",wrapper:"b-select__wrapper",list:"b-select__list",listItem:"b-select__list-item",select:"b-select__select",error:"b-select__error",
input:"b-select__manual-input"},state:{disabled:"_state_disabled",selected:"_state_selected",active:"_state_active",error:"_state_error",matched:"_state_matched"
},isManualInput:!1,onSelected:function(){}},r={open:function(e){this.$list.hooc("toogle",function(){this.$block.removeClass(this._states.block.active)}.bind(this),e),
this.$block.addClass(this._states.block.active),this.$block.data("size")&&!this.$list.data("height")&&(this._setListHeight(this.$block.data("size")),this.$list.data("height",this.$list.height()));
},close:function(e){this.$block.removeClass(this._states.block.active),this.$list.hooc("hide",e)},enable:function(){return this.$block.removeClass(this._states.block.disabled),
this.$select.removeAttr("disabled","disabled"),this},disable:function(){return this.$block.addClass(this._states.block.disabled),this.$select.attr("disabled","disabled"),
this},setDimensions:function(){this.$list.addClass(this.settings.selectors.list+"_switch_visibility").data("height",this.$list.height()),this.settings.listSize&&this._setListHeight(this.settings.listSize),
this.$block.data("autowidth")||this.setWrapperWidth(),this.$list.removeClass(this.settings.selectors.list+"_switch_visibility")},setWrapperWidth:function(){
var e=this.$list.width();return this.$list.data("height")>this.$list.height()&&(e+=o),this.$wrapper.width(e),this},setCurrent:function(e){this._setCurrentItem(e),
this.$select.val(e)},showError:function(n){this.$error.length?this.$error.html(n):this.$error=e('<div class="'+this.settings.selectors.error+'" />').html(n).appendTo(this.$block),
this.$block.addClass(this._states.block.error)},hideError:function(){this.$block.removeClass(this._states.block.error)},setOption:function(e,n){this.settings[e]&&"undefined"!=typeof n?this.settings[e]=n:console.error("Option not found or value is undefined");
}};e.extend(n.prototype,r,{init:function(){this.$block=e(this.element),this.$current=e(this._selectors.current,this.element),this.$list=e(this._selectors.list,this.element),
this.$items=e(this._selectors.listItem,this.element),this.$select=e(this._selectors.select,this.element),this.$wrapper=e(this._selectors.wrapper,this.element),
this.$error=e(this._selectors.error,this.element),this.$input=e(this._selectors.input,this.element),this.$selected=this.$items.filter('[data-value="'+this.$select.val()+'"]'),
this.settings.listSize=parseInt(this.$block.data("size")),this.setDimensions(),this.$input.length&&(this.settings.isManualInput=!0,this.$select.attr("disabled","disabled")),
"pc"!==a&&this.$block.addClass(this.settings.selectors.block+"_mode_native")},_setWrapperWidth:function(){var e=this.$list.width();return this.$list.data("height")>this.$list.height()&&(e+=o),
this.$wrapper.width(e),this},_setListHeight:function(n){var t=parseInt(n),o=0;this.$items.each(function(n){return o+=e(this).innerHeight(),n===t-1?!1:void 0;
}),this.$list.height(o)},_setCurrentItem:function(n){var t=this.$items.filter('[data-value="'+n+'"]'),o=t.data(),a=o.title||e(this._selectors.title,t).html(),i=o.text||e(this._selectors.text,t).html();
this.$items.removeClass(this._states.listItem.active),t.addClass(this._states.listItem.active),e(this._selectors.title,this.$current).html(a),e(this._selectors.text,this.$current).html(i),
this.$block.hasClass(this._states.block.selected)||this.$block.addClass(this._states.block.selected),this.$selected=t},_testWrapperWidth:function(){var e=this.$wrapper.width();
this.$wrapper.css({width:"auto"}),this.$wrapper.width()>e&&(e=this.$wrapper.width()),this.$wrapper.width(e)},_generateSelectors:function(){var e={},n;for(n in this.settings.selectors)e[n]="."+this.settings.selectors[n];
return e},_generateStates:function(e){var n={},t,o,a;for(o=0;o<e.length;o++){t=e[o];for(a in this.settings.state)n[t]=n[t]||{},n[t][a]=this.settings.selectors[t]+this.settings.state[a];
}return n},_showRelevantItems:function(){var n=this.$input.val(),t=new RegExp(Site.App.Common.escapeRegexString(n),"i"),o=0,a=this;return this.$items.removeClass(a._states.listItem.matched).each(function(){
e(this).data("title").match(t)&&e(this).addClass(a._states.listItem.matched)}),this.$input.removeAttr("disabled"),this.$select.attr("disabled","disabled"),
o=this.$items.hide().filter("."+a._states.listItem.matched).show().length,o?(this.open(),this._setListHeight(Math.min(o,this.settings.listSize))):(this.$list.height(0),
this.close()),this},events:{onSelectChange:function(e){this.setCurrent(this.$select.val()),this.close(e),"function"==typeof this.settings.onSelected&&this.settings.onSelected.apply(this,arguments);
},onListItemClick:function(n){n.hasClass(this._states.listItem.disabled)||(this.$select.val()!==n.data("value")?(this.settings.isManualInput&&(this.$input.attr("disabled","disabled").val(n.data("title")),
this.$select.removeAttr("disabled"),this._setListHeight(this.settings.listSize),this.close(),this.$items.show(),e.validator.defaults.unhighlight(this.$input,"glamor_error_border")),
this.$select.val(n.data("value")).trigger("change."+t)):this.close())},onCurrentClick:function(e){this.$block.hasClass(this._states.block.disabled)||(this.$block.hasClass(this._states.block.active)?this.close(e):(this.open(e),
this.hideError(),this.settings.isManualInput&&(this.$select.attr("disabled","disabled"),this.$input.removeAttr("disabled").focus())))},onInputKeyup:function(){
this._showRelevantItems()}}}),e.fn[t]=function(o){function a(n){var o={},a;for(a=0;a<n.length;a++)o[n[a]]="."+d.selectors[n[a]];e(document).on("click."+t,o.block,function(n){
var a=e(n.target).closest(o.block).data(t),i=e(n.target),r;a&&(i.closest(o.current).length&&a.events.onCurrentClick.apply(a,arguments),r=i.closest(o.listItem),
r.length&&a.events.onListItemClick.apply(a,[r]))}).on("change."+t,o.select,function(n){var a=e(n.target).closest(o.block).data(t);a&&a.events.onSelectChange.apply(a,arguments);
}).on("keyup."+t,o.input,function(n){var a=e(n.target).closest(o.block).data(t);a&&a.events.onInputKeyup.apply(a,arguments)})}var d=e.extend({},i,"string"==typeof o?"":o),s=Array.prototype.slice.call(arguments,1),c=this.each(function(){
var a=e.data(this,t),i;a?"string"==typeof o&&(i=r[o],i&&"function"==typeof i?i.apply(a,s):console.error("Unknown method: '"+i+"'")):e.data(this,t,new n(this,o));
});return e.data(document,t+"bindEvents")||(e.data(document,t+"bindEvents",!0),a(["block","select","current","listItem"])),c},e.fn[t+"Builder"]=function(){
var n=Math.round((new Date).getTime()+Math.random());return this.each(function(){var o,a={},i=[],r,d,s,c;for(s in this.attributes)r=this.attributes[s],
"undefined"!=typeof r.nodeValue&&(a[r.nodeName]=r.nodeValue);for(a.disabled=!!a.disabled,c=0;c<this.options.length;c++)d=this.options[c],i.push({attr:{
value:d.value,disabled:d.disabled,selected:d.selected},title:d.innerHTML,data:e(d).data()});o=e(JST["b-select"]({attr:a,options:i,"class":a["class"],select_size:a.size,
autowidth:a["data-autowidth"]})),e(this).after(o).remove(),o.attr("data-"+t+"Builder",n)}),e("[data-"+t+'Builder="'+n+'"]')},e(function(){e(".b-select:not(.b-select_init_builder)").bSelect(),
e(".b-select_init_builder").removeClass("b-select b-select_init_builder").bSelectBuilder().bSelect()})}(jQuery),function(e){e.fn.sliderImg=function(n){
return n=e.extend({beforeStart:null,afterEnd:null},n||{}),this.each(function(t){function o(t){n.beforeStart&&n.beforeStart.call(d,g[w].img,w),g[w].img.fadeOut(S),
w=isNaN(parseInt(t,10))?"prev"===t?w-1:w+1:t,w=a(w),g[w].img.height()&&e(".b-slider-img__list_height_dynamic",d).height(g[w].img.height()),g[w].img.fadeIn(S),
i(w),r(w),n.afterEnd&&n.afterEnd.call(d,g[w].img,w)}function a(e){return e>=0&&h>e?e:0>e?h-1:0}function i(e){c.text(g[e].num+" / "),l.text(h)}function r(e){
g[e].title?v?m.text(g[e].num+". "+g[e].title).show():m.text(g[e].title).show():m.hide()}var d=e(this),s=e(".b-slider-img__counter",d),c=e(".b-slider-img__counter-current",s),l=e(".b-slider-img__counter-total",s),f=e(".b-slider-img__switch_direct_next",d),u=e(".b-slider-img__switch_direct_prev",d),m=e(".b-slider-img__list-item-title",d),A=e(".b-slider-img__list",d).children(),g=[],h=A.length,w=0,p=d.hasClass("b-slider-img_fancybox_on")?1:0,v=d.hasClass("b-slider-img_numbered-titles_on")?1:0,S=200;
A.each(function(n){g.push({img:e(this),num:n+1,title:e(this).attr("title")})}),u.click(function(){return o("prev"),!1}),f.add(l).click(function(){return o("next"),
!1}),p?A.attr("rel","for_b-slider-img_"+t).fancybox({cyclic:!0}):A.click(function(){return h>1&&o("next"),!1}),1==h&&e(".b-slider-img__switcher",d).hide(),
o(w)})},e(function(){e(".i-slider-img").sliderImg()})}(jQuery),$(function(){$(".b-switcher").length&&$(".b-switcher").not(".b-switcher_js_no").each(function(){
var e=this;e.switchOn=function(){$(this).find(".b-switcher__checkbox").attr("checked","checked").end().find(".b-switcher__button").removeClass("b-switcher__button_action_on").addClass("b-switcher__button_action_off").attr("title",ru?"Выключить":"Switch off");
},e.switchOff=function(){$(this).find(".b-switcher__checkbox").removeAttr("checked").end().find(".b-switcher__button").removeClass("b-switcher__button_action_off").addClass("b-switcher__button_action_on").attr("title",ru?"Включить":"Switch on");
},$(e).add($("label[for="+$(".b-switcher__checkbox",$(e)).attr("id")+"]")).click(function(n){return $(".b-switcher__checkbox",$(e)).attr("checked")?e.switchOff():e.switchOn(),
!1}),$(".b-switcher__checkbox",$(e)).attr("checked")?e.switchOn():e.switchOff()}),$(".b-switcher__group-checkbox").length&&$(".b-switcher__group-checkbox").each(function(){
function e(e){var n=e.closest(".b-switcher__group-wrapper").find(".b-switcher__checkbox"),t=e.hasClass("b-switcher__group-checkbox")?e:e.closest(".b-switcher__group-wrapper").find(".b-switcher__group-checkbox");
n.length==n.filter(":checked").length?t.removeClass("b-switcher__group-checkbox_state_not-full").attr("checked","checked"):0==n.filter(":checked").length?t.removeClass("b-switcher__group-checkbox_state_not-full").removeAttr("checked"):t.addClass("b-switcher__group-checkbox_state_not-full").attr("checked","checked");
}var n=$(this),t=n.closest(".b-switcher__group-wrapper").find(".b-switcher");n.change(function(){var e=$(this).removeClass("b-switcher__group-checkbox_state_not-full");
e.attr("checked")?t.each(function(){var e=this;!function(e){setTimeout(function(){e.switchOn()},0)}(e)}):t.each(function(){var e=this;!function(e){setTimeout(function(){
e.switchOff()},0)}(e)})}),t.click(function(){e($(this))}),e($(this))})}),$(function(){$(".b-table__wrapper").each(function(){var e=$(this),n=$(".b-table__switch-type",e),t=$(".b-table",e),o,a,i,r;
n.length&&(o=window.REGRU?window.REGRU.user||"":"",a=new Storage({prefix:o+"_tableViewSettings_"}),i=a.get("type")||{},$(".b-list-buttons__item",n).on("click",function(e){
return $(this).hasClass("b-list-buttons__item_state_current")?!1:(r=$(this).attr("href").replace("#",""),"compact"==r?t.addClass("b-table_type_compact"):t.removeClass("b-table_type_compact"),
a.set("type",{value:r}),$(".b-list-buttons__item",n).removeClass("b-list-buttons__item_state_current"),$(this).addClass("b-list-buttons__item_state_current"),
$(this).closest(".b-popup-dropdown").hooc(e,"hide"),!1)}),$(".b-list-buttons__item[href=#"+i.value+"]",n).click())})}),function(e){function n(n,t,o,a){
var i,r,d,s,c,l,f,u,m;return n.hasClass("b-tabs__item-title_state_current")?!1:(m=e('.b-tabs__item-content[data-content-name="'+n.data("tab-name")+'"]',t),
t.find(".b-tabs__item-content, .b-tabs__item-title").removeClass("b-tabs__item-title_state_current b-tabs__item-content_state_current"),n.addClass("b-tabs__item-title_state_current"),
m.length||(m=n.next(".b-tabs__item-content")),m.addClass("b-tabs__item-content_state_current"),i=n.data("tab-name"),r=o?"&"+o:"",d=a?"&"+a:"",u=n.parent(),
i&&u.data("namesEnabled")&&(window.location.hash=i+r+d,u.data("active",i)),a&&(s=a.replace(/^expanders=([^&]+).*/,"$1").split(","),1==s.length&&(c=s[0],
f=e("#"+c,m),f.length&&(l=f.offset().top,f.hasClass("b-list-expander__item_state_collapse")&&f.click(),e("html, body").stop().animate({scrollTop:l},1e3)))),
!0)}e.fn.bTabs=function(){this.removeClass("b-tabs_js_no").each(function(){var t=e(this),o=e(".b-tabs__item-title",t),a=[],i=window.location.hash.replace(/^#/,""),r=_.compact(i.replace(/(^|&)[^&]+=[^&]+/gi,"$1").split("&"))[0],d=i.match(/(?:^|&)(tags=[^&]+)/g)?i.replace(/.*(?:^|&)(tags=[^&]+).*/,"$1"):"",s=i.match(/(?:^|&)(expanders=[^&]+)/g)?i.replace(/.*(?:^|&)(expanders=[^&]+).*/,"$1"):"",c;
if(o.each(function(){e(this).data("tab-name")&&a.push({$tab:e(this),name:e(this).data("tab-name")})}),o.on("click",function(o,a){var i=a&&a.tags?a.tags:"",r=a&&a.expanders?a.expanders:"";
return t.data("disabled")?!1:e(".b-tabs__item-title-link",this).length?(window.location.href=e(".b-tabs__item-title-link",this).attr("href"),!1):(t.data("namesEnabled","true"),
n(e(this),t,i,r),e(window).trigger("resize"),!1)}),i.length&&a.length)for(c=0;c<a.length;c++)if(r===a[c].name){a[c].$tab.trigger("click",{tags:d,expanders:s
});break}o.filter(".b-tabs__item-title_state_current").length||(n(o.eq(0),t),t.data("namesEnabled","true"))})},e(function(){e(".b-tabs").bTabs(),e(document).on("click",".b-tabs__tab-open",function(){
var n,t,o;return e(this).attr("href").match(/^\#/)?(n=e(this).attr("href").replace(/^[^#]*#/,""),t=e(".b-tabs__item-title[data-tab-name="+n+"]"),o=t.offset().top,
t.click(),e("html, body").animate({scrollTop:o},1e3),!1):!1})})}(jQuery),function(){$(function(){return $.liveTooltip({selector:".b-tooltip",cancelSelector:".no-tooltip"
}),$.liveTooltip({selector:".tooltip",cancelSelector:".no-tooltip"})})}.call(this),$(function(){"use strict";function e(){return/https?:\/\/(?:[^\/]*\.)*agava\.ru(?:\/|$)/.test(document.referrer);
}function n(){return/^\/(support|user)\//.test(window.location.pathname)}function t(){return!!$.cookie(a)}function o(e,n){$.cookie(e,1,{expires:n,path:"/",
domain:".reg.ru"})}var a="_agava",i=365;e()&&!t()&&(n()?o(a,i):$("#agava-popup").hooc("show",{onhide:function(){o(a,i)}}))}),$(function(){function e(e){
return/^(([1-9]|[1-9][0-9]|1[0-9]{2}|2([0-4][0-9]|5[0-5]))\.)(([0-9]|[1-9][0-9]|1[0-9]{2}|2([0-4][0-9]|5[0-5]))\.){2}([0-9]|[1-9][0-9]|1[0-9]{2}|2([0-4][0-9]|5[0-5]))$/i.test(e);
}function n(e){var n=$(e);return n.hasClass("i-dropdown")&&(n=n.parent().find("div.b-dropdown")),(n.hasClass("b-select__manual-input")||n.hasClass("b-select__select"))&&(n=n.closest(".b-select")),
n.hasClass("b-input-file__input")&&(n=n.MultiFile("data").block),n.is(":checkbox")&&(n=n.closest(".b-checkbox")),n}function o(e,n){var t=n.outerWidth(!0)+1;
if(n.data("bSelect"))return n.data("bSelect").showError(e.text()),!1;if(n.parent(".i-validate__field-wrapper").length){if(n.parent(".i-validate__field-wrapper").find(".i-validate__short-error").text()==e.text())return!1;
}else{n.parent().find(".i-validate__field-wrapper:empty").remove();try{var o=$('<span class="b-validate__field-wrapper i-validate__field-wrapper"></span>');
n.hasClass("b-input-file")||o.width(t),n.wrap(o)}catch(i){window.console&&console.log&&console.log(i.message)}}if(n.closest(".i-validate__field-wrapper").find(".i-validate__short-error, .i-validate__full-error").remove(),
e){if($(e).addClass("b-validate__short-error i-validate__short-error"),n.hasClass("b-input-file")){var r=n.MultiFile("data");n.removeClass("glamor_error_border"),
r.removeError(),r.showError(e.text())}else $(e).insertAfter(n);var s=n.parent(".i-validate__field-wrapper"),c=$(".i-validate__short-error",s);c.css({top:n.outerHeight()
}),d(s,c)&&(c.width(n.outerWidth()).addClass("b-validate__short-error_state_preview").append('<span class="b-validate__expand-error i-validate__expand-error"></span>').after('<span class="b-validate__full-error i-validate__full-error">'+e.text()+'<span class="b-validate__collapse-error i-validate__collapse-error"></span></span>'),
$(".i-validate__full-error",s).css({paddingTop:n.outerHeight()+10}),a(s,n))}}function a(e,n){var t=0,o=0;e.on("click",".i-validate__expand-error",function(){
i(e),n.focus()}),e.on("click",".i-validate__collapse-error",function(){r(e)}),n.on("click focus",function(){t=1,o=0,i(e),$(this).off("blur mouseout").on("blur",function(){
r(e),t=0})}).on("mouseover",function(){return t?!1:(o=1,i(e),void $(this).off("blur mouseout").on("mouseout",function(){r(e),o=0}))}),n.is(":focus")?i(e):r(e);
}function i(e){e.css("zIndex",100),$(".i-validate__full-error",e).show()}function r(e){e.css("zIndex",1),$(".i-validate__full-error",e).hide()}function d(e,n){
return n.width()>e.width()}var s="validate.errors.messages.",c=t(s+"form"),l={maxlength:$.validator.format(t(s+"maxlength","{0}")),range:$.validator.format(t(s+"range",{
from:"{0}",to:"{1}"})),max:$.validator.format(t(s+"max","{0}")),min:$.validator.format(t(s+"min","{0}")),rangelength:$.validator.format(t(s+"rangelength",{
from:"{0}",to:"{1}"}))};if(["required","remote","email","url","date","dateISO","number","digits","equalTo","accept","ascii","reqrus","onlyrus","creditcard","valid_ip","dname","real_ip","required_file"].forEach(function(e){
l[e]=t(s+e)}),$.extend(!0,$.validator.messages,l),$.fn.get_clear_value=function(e){var n=$(this).attr("placeholder");return e==n?"":e},$.fn.optional_ok=function(e){
var n=$(this).filter("[class $= required]");return!(e.length||n.length)},$.validator.addMethod("dname",function(e,n){var t=$(n);return t.optional_ok(e)?!0:t.hasClass("no_idn")&&/xn\-\-/i.test(e)?!1:t.hasClass("allow_multi")?t.hasClass("no_idn")?/^((\*\.){0,1}([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,13})$/i.test(e):/^((\*\.){0,1}([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,13})$/i.test(e):t.hasClass("no_idn")?/^(([A-Za-z0-9\-\_])+\.)+([A-Za-z0-9\-\_]{1,13})$/i.test(e):/^(([A-Za-zА-Яа-яЁё0-9\-\_])+\.)+([A-Za-zА-Яа-яЁё0-9\-\_]{1,13})$/i.test(e);
}),$.validator.addMethod("real_ip",function(n,t){return $(t).optional_ok(n)?!0:!/^10(\.[0-9]+){3}$/i.test(n)&&!/^172\.(1[6-9]|2[0-9]|3[01])(\.[0-9]+){2}$/i.test(n)&&!/^192\.168(\.[0-9]+){2}$/i.test(n)&&e(n);
}),$.validator.addMethod("valid_ip",function(n,t){var o=$(t),a=null;return o.optional_ok(n)?!0:o.hasClass("allow_ipv6")&&(a=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/i.test(n))?!0:e(n);
}),$.validator.methods.email=function(e,n){return this.optional(n)||/^[a-zA-Zа-яА-ЯёЁ0-9_.+-]+@[a-zA-Zа-яА-ЯёЁ0-9-]+\.[a-zA-Zа-яА-ЯёЁ0-9-.]+$/.test(e)},
$.validator.methods.required=function(e,n,t){var o=$(n);if(!this.depend(t,n))return"dependency-mismatch";if(o.attr("placeholder")&&o.attr("placeholder")===e)return!1;
if("select"===n.nodeName.toLowerCase()){var a=o.val();return a&&a.length>0}return this.checkable(n)?this.getLength(e,n)>0:$.trim(e).length>0},$.validator.addMethod("required_file",function(e,n){
var t=$(n);return t.hasClass("b-input-file__input")?t.MultiFile("data").files.length>0:!0}),$.validator.setDefaults({errorClass:"glamor_error_border",validClass:"glamor_border",
errorElement:"span",ignoreTitle:!0,errorPlacement:function(e,t){if(e){var a=n(t);o(e,a)}return!0},success:function(e){},submitHandler:function(e){$(e).unbind("submit").submit();
},highlight:function(e,t){var o=n(e);o.data("bSelect")&&(t="b-select_state_error"),o.addClass(t),$(".i-validate__header-error-wrapper",$(this.currentForm)).length&&!$(".i-validate__header-error",$(this.currentForm)).length&&$(".i-validate__header-error-wrapper",$(this.currentForm)).append('<span class="b-validate__header-error i-validate__header-error">'+c+"</span>");
},unhighlight:function(e,t,o){var a=n(e);a.data("bSelect")&&(t="b-select_state_error"),a.removeClass(t).nextAll(".i-validate__short-error, .i-validate__full-error").remove(),
!$("."+t,$(this.currentForm)).length&&$(".i-validate__header-error",$(this.currentForm)).length&&$(".i-validate__header-error",$(this.currentForm)).remove(),
a.hasClass("b-input-file")&&a.MultiFile("data").removeError(),a.data("bSelect")&&a.data("bSelect").hideError()}}),Site.ValidationErrors){var f=Site.ValidationErrors,u=f.length;
u&&$(".i-validate__header-error-wrapper").length&&!$(".i-validate__header-error").length&&$(".i-validate__header-error-wrapper").append('<span class="b-validate__header-error i-validate__header-error">'+c+"</span>");
for(var m=0;u>m;m++)$(f[m].id).addClass("glamor_error_border"),o($("<span>"+f[m].text+"</span>"),$(f[m].id))}$(".i-validate_init_default").each(function(){
$(this).validate()})}),Site.namespace("Site.App.Auth.Modules.Recaptcha"),function(window,e){function n(){function n(){$.when(s).then(function(){u=grecaptcha.render(m,A);
})}function t(){$.when(s).then(function(){grecaptcha.reset(u)})}function o(){var e=new Site.App.Auth.Modules.Loader,n=!1;setTimeout(function(){1!=n&&s.reject("load fail");
},d),e.load("https://www.google.com/recaptcha/api.js?hl="+lang+"&render=explicit&onload=captchaMainResolveCallback").done(function(e,t){"success"==t&&(n=!0);
})}function a(){f=!0,s.resolve()}function i(){var n=window.captchaMainResolveCallback,t,o,i;if(n&&n.resolveCallbacksList){for(t=n.resolveCallbacksList,
o=t.length,i=0;o>i;i++)t[i]();try{delete window.captchaMainResolveCallback}catch(r){window.captchaMainResolveCallback=e}}a()}function r(){window.captchaMainResolveCallback?window.captchaMainResolveCallback.resolveCallbacksList.push(a):(i.resolveCallbacksList=[],
window.captchaMainResolveCallback=i)}var d=6e3,s=$.Deferred(),c=null,l=!1,f=!1,u=null,m=null,A={sitekey:Site.Config.Recaptcha.Key,displayClassName:"b-recaptcha_display_block",
callback:function(){}};return this.state=s.promise(),this.load=function(){return this.isLoaded()||o(),this},this.options=function(e){return A=$.extend(A,e),
this},this.renderTo=function(e){return m=e,c=$("#"+m),this.show(),null===u?n():t(),this},this.show=function(){return c.addClass(A.displayClassName),l=!0,
this},this.hide=function(){return c.removeClass(A.displayClassName),l=!1,this},this.isShown=function(){return l},this.isLoaded=function(){return f},this.restore=function(){
return u=null,this},r(),this}Site.App.Auth.Modules.Recaptcha=n}(this),Site.namespace("Site.App.Auth.Modules.AuthorizeFormLoader"),function(){function e(){}
var n=new Site.App.Auth.Modules.Loader,t,o;e.prototype.authorizeScriptLoad=function(e){var o=$.Deferred();return e?o.resolve():(t=n.load(Site.Config.JS.Auth),
$.when.apply(null,[t]).then(function(e){o.resolve()}).fail(function(e){o.reject()})),o.promise()},Site.App.Auth.Modules.AuthorizeFormLoader=e}(),Site.namespace("Site.App.Auth.Modules.AuthorizeFormHelper"),
function(){var e=window.Raven?window.Raven.captureMessage:function(){};Site.App.Auth.Modules.AuthorizeFormHelper={setActiveTab:function(e){this.clearFormErrors(),
e&&e.length||(e="login"),"register"===e?$(".b-tabs__item-title",".b-tabs-auth").eq(0).click().next().find(".b-registration-form__field-email").focus():"login"===e&&$(".b-tabs__item-title",".b-tabs-auth").eq(1).click().next().find(".b-authorize-form__field-login").focus();
var n=new Storage({prefix:"ecommerce_"});n.get("addProduct")&&Site.Analytics.Ecommerce.send("addProduct","checkout",{step:2},1)},setSmsSession:function(e){
$(".b-authorize-sms__session-id").html(e.sms_session_id),$(".b-authorize-sms__field-session-id").val(e.sms_session_id)},setSmsSessionLoader:function(e){
$(".b-authorize-sms__session-id").html(e),$(".b-authorize-sms__field-session-id").val("")},refreshAfterLogin:function(e,n){$(".b-authorize__popup").hasClass("no-reload")||(n&&n.redirect?window.location.href=n.redirect:window.location.reload(!0)),
$(".b-authorize__popup").removeClass("no-reload")},beforeFormSubmit:function(){$(".i-auth-sms__resend-button").attr("disabled","disabled")},disableBtn:function(e){
$(e).prop({disabled:!0})},enableBtn:function(e){$(e).prop({disabled:!1})},hasSession:function(){return 1==$.cookie("is_authorized")},isAuthRoute:function(e,n){
if(/^(?:javascript\:|mailto\:)/.test(n))return!1;if(/^#.*?/.test(n))return!1;for(var t=auth_paths.length-1;-1!=t;t--){var o=auth_paths[t],a=new RegExp(o+"($|\\?)","gi"),i=a.exec(e);
if(null!==i)return!0}return!1},checkCookieLoginStateAndMutateDOM:function(e){var n=1==$.cookie("ever_login")?"login":"register",t=$(".b-authorize__popup");
this.setActiveTab(n),e?t.addClass("no-reload"):t.removeClass("no-reload")},locationToHrefByEl:function(e){var n=e.get(0).href;if(REGRU.is_production){var t=/^http\:(.+)/.exec(n);
null!==t&&(n="https:"+t[1])}window.location.href=n},formPropertiesMutateAndSubmit:function(e){if(e.addClass("no-auth"),REGRU.is_production){var n=e.get(0).action,t=/^http\:(.+)/.exec(n);
null!==t&&(n="https:"+t[1],e.attr("action",n))}if(e.attr("onsubmit")){var o=$('<input type="submit" style="display:none" />');e.append(o),o.trigger("click");
}else setTimeout(function(){e.submit()},15)},clearFormErrors:function(){return $(".b-authorize-form__errors,.b-registration-form__errors,.b-authorize-social__bind-errors,.b-authorize-social__registration-errors").empty();
},renderFormErrors:function(e){$(".b-authorize-form__errors,.b-registration-form__errors,.b-authorize-social__bind-errors,.b-authorize-social__registration-errors").append(e);
},translateCancelAuthToEl:function(e){$("body").one("cancel.auth",function(){e.trigger("cancel.auth")})},authCaptchaSuccessfulSubmit:function(){authorize_config.auth_disabled||$(".b-authorize-form__submit-btn").prop({
disabled:!1})},isAuthForm:function(){return $(".b-authorize-form").length},isSmsForm:function(){return $(".b-authorize-sms").length},isSocialForm:function(){
return $(".b-authorize-social").length},getRedirectUrlForRegistered:function(){var e="/user/";return Site.App.Auth.RedirectToProfile?e:(Site.Config.Flags.inWizard||Site.Config.Flags.inPayment,
null)},createValidateError:function(e){return $('<div class="b-authorize-form__error-item">'+e+"</div>")},errorTextMapper:function(e){return Site.App.Auth.Modules.AuthorizeFormHelper.createValidateError(e.text);
},placeholderFallback:function(e){Modernizr.input.placeholder||"undefined"==typeof $.fn.placeholder||e.placeholder()},createStaticForm:function(){var e=$(".b-authorize__popup");
Site.App.Auth.Modules.AuthorizeFormHelper.sentryLog(),Site.App.Auth.Modules.AuthorizeForm.getInstance().setActiveForm(REGRU.mode),$(".b-content__floated-wrapper").append(e),
e.addClass("b-authorize__popup_type_static").show(),Site.App.Auth.Modules.AuthorizeFormHelper.placeholderFallback(e)},externalParamsAfterRender:function(e){
return function(){e&&e.login&&($(".b-authorize-form__field-login").val(e.login),Site.App.Auth.Modules.AuthorizeFormHelper.setActiveTab("login"))}},sentryLog:function(){
/\/user\/authorize/.test(window.location.href)||e.call(window.Raven||window,"Log inline auth",{level:"info",tags:{authPopup:"inline"}})},getRandom:function(e){
return Math.floor(Math.random()*(e?e:10001))},getNoCache:function(){return"?nocache="+this.getRandom()},clearCookie:function(){$.cookie("auth_need_recaptcha",null,{
path:"/",expires:-1}),$.cookie("auth_ban_timeout",null,{path:"/",expires:-1})},serializeForm:function(e){var n=$(e).serializeArray(),t=_.object(_.pluck(n,"name"),_.pluck(n,"value"));
return t},sendErrorToGA:function(e){Site&&Site.Analytics.IsEnabled.google&&ga&&ga("send","event","form-errors","www.reg.ru",e.code)},showError:function(){
alert(t("common.SERVER_ERROR"))},showOrHideCaptcha:function(){var e=Site.App.Auth.Modules.RegistrationForm.getInstance();$.ajax({url:"/user/check_registration_captcha_limits",
type:"POST"}).done(function(n){+n.need_captcha?e.showRecaptcha():e.registrationCaptchaSuccessfullSubmit()})}}}(),Site.namespace("Site.App.Auth.Managers.AuthorizeFormManager"),
function(){function e(){this.init()}Site.App.Auth.RedirectToProfile=!1;var n=Site.App.Auth.Modules.AuthorizeFormHelper,t=null,o=null;e.prototype.init=function(){
this.loader=new Site.App.Auth.Modules.AuthorizeFormLoader,this.initHandlers()},e.prototype.loadAuthorizeForm=function(){var e=$.Deferred(),n=this.formIsLoaded();
return n?e.resolve():this.loader.authorizeScriptLoad(n).then(this.initAuthorizeForm.bind(this)).then(function(){e.resolve()}).fail(function(){e.reject();
}),e.then(function(){return this.formIsLoaded()&&t.init(),!0}.bind(this)),e.promise()},e.prototype.initAuthorizeForm=function(){return t=Site.App.Auth.Modules.AuthorizeForm.getInstance(),
o=Site.App.Auth.Modules.AuthorizeSocial.getInstance(),!0},e.prototype.formIsLoaded=function(){return t&&o},e.prototype.initHandlers=function(){var e=this;
$(".i-auth__open-registr-tab").on("click",this.handleClickOpenPopup.bind(this,"register")),$(".i-auth__open-login-tab").on("click",this.handleClickOpenPopup.bind(this,"login")),
$(".i-auth-show").on("click",function(){return e.showAuthForm(),!1}),$("body").on("click","a:not(.no-auth,.i-post-link)",function(n){e.anchorClick(this,n);
}),$("body").on("submit","form:not(.no-auth)",function(n){e.formSubmit(this,n)}),$(".b-authorize__popup .b-popup__trigger-close").on("click",this.clearPopupForm),
this.prefetchAuthorizeScript()},e.prototype.prefetchAuthorizeScript=function(){Site.Config.JS.Auth&&Site.Config.JS.Auth.length&&$("<link>").attr("rel","prefetch").attr("href",Site.Config.JS.Auth).appendTo("head");
},e.prototype.clearPopupForm=function(){Site.App.Auth.RedirectToProfile=!1,$(".b-authorize__content-wrapper").html("")},e.prototype.showAuthPopup=function(e){
var n=$.Deferred();return REGRU.mode=e,"on"==$("#block_popup").data("status")?n.reject().promise():(this.loadAuthorizeForm().then(function(){return t.showForm(),
!0}).then(function(){n.resolve()}),n.promise())},e.prototype.showAuthForm=function(){this.loadAuthorizeForm().then(function(){t.showAuthForm()})},e.prototype.anchorClick=function(e,o){
var a=$(e),i=!n.hasSession()&&(n.isAuthRoute(e.href,a.attr("href"))||a.hasClass("need-auth"));return this.loadAuthorizeForm().then(function(){t.anchorClick(e,o);
}),i?(o.preventDefault(),!1):void 0},e.prototype.formSubmit=function(e,o){var a=$(e),i=e.action;return this.loadAuthorizeForm().then(function(){t.formSubmit(e,o);
}),i&&""!==i||(i=window.location.href),n.isAuthRoute(i,a.attr("action"))||a.hasClass("need-auth")?(o.preventDefault(),!1):void 0},e.prototype.authorized=function(e){
var n=$.Deferred();return this.loadAuthorizeForm().then(function(){var o=t;o.authorized().then(o.conditionShowForm.bind(o,e)).then(function(){n.resolve();
})}),n.promise()},e.prototype.handleClickOpenPopup=function(e,n){return Site.App.Auth.RedirectToProfile=!0,this.showAuthPopup(e),!1},Site.App.Auth.Managers.AuthorizeFormManager=new e;
}(),function(e){e.fn.extend({complexify:function(n,t){function o(e,n){for(var t=e.length-1;t>=0;t--)if(n[0]<=e.charCodeAt(t)&&e.charCodeAt(t)<=n[1])return n[1]-n[0]+1;
return 0}function a(t){if("strict"===n.banmode){for(var o=0;o<n.bannedPasswords.length;o++)if(-1!==n.bannedPasswords[o].indexOf(t))return!0;return!1}return e.inArray(t,n.bannedPasswords)>-1?!0:!1;
}function i(){var i=e(this).val(),r=0,s=!1,c=0;if(a(i))r=1;else for(var l=d.length-1;l>=0;l--)r+=o(i,d[l]);r=Math.log(Math.pow(r,i.length))*(1/n.strengthScaleFactor),
r=r/n.maxComplexity*100,r=r>100?100:r,r>30&&60>=r?c=1:r>60&&80>=r?c=2:r>80&&(c=3),t.call(this,{Status:r>n.minComplexity&&i.length>=n.minimumChars,Grade:{
Complexity:r,Level:c},Trigger:{Length:i.length<n.minimumChars,Complexity:r<n.minComplexity}})}var r=r||[],d=[[48,57],[65,90],[97,122],[33,47],[58,64],[91,96],[123,126],[128,255],[256,383],[384,591],[592,687],[688,767],[768,879],[880,1023],[1024,1279],[1328,1423],[1424,1535],[1536,1791],[1792,1871],[1920,1983],[2304,2431],[2432,2559],[2560,2687],[2688,2815],[2816,2943],[2944,3071],[3072,3199],[3200,3327],[3328,3455],[3456,3583],[3584,3711],[3712,3839],[3840,4095],[4096,4255],[4256,4351],[4352,4607],[4608,4991],[5024,5119],[5120,5759],[5760,5791],[5792,5887],[6016,6143],[6144,6319],[7680,7935],[7936,8191],[8192,8303],[8304,8351],[8352,8399],[8400,8447],[8448,8527],[8528,8591],[8592,8703],[8704,8959],[8960,9215],[9216,9279],[9280,9311],[9312,9471],[9472,9599],[9600,9631],[9632,9727],[9728,9983],[9984,10175],[10240,10495],[11904,12031],[12032,12255],[12272,12287],[12288,12351],[12352,12447],[12448,12543],[12544,12591],[12592,12687],[12688,12703],[12704,12735],[12800,13055],[13056,13311],[13312,19893],[19968,40959],[40960,42127],[42128,42191],[44032,55203],[55296,56191],[56192,56319],[56320,57343],[57344,63743],[63744,64255],[64256,64335],[64336,65023],[65056,65071],[65072,65103],[65104,65135],[65136,65278],[65279,65279],[65280,65519],[65520,65533]],s={
minComplexity:20,maxComplexity:150,minimumChars:8,strengthScaleFactor:1,bannedPasswords:r,banmode:"strict"};return e.isFunction(n)&&!t&&(t=n,n={}),n=e.extend(s,n),
this.each(function(){e(this).bind("keyup focus",i)})}})}(jQuery);var PassMeter=function(){var e=function(e,n,o){this.elem=e,this.form=n,this.$elem=$(e),
this.$form=$(n),this.$body=$("body"),this.password_check_status=!0,this.$unmet="",this.popup_template=JST.passmeter(),this.$popup=$(this.popup_template),
this.hideClass="pass-meter-unmet-len_visibility_hidden",this.ru=o.ru,this.password_min_length=o.password_min_length||6,this.password_scale_factor=o.password_scale_factor||.8,
this.password_min_level=o.password_min_level||20,this.password_max_level=o.password_max_level||150,this.status_callback=o.status_callback||function(){},
this.$popup.appendTo(this.$form),this.submit_handler=function(e){return e.preventDefault(),!1},this.real_submit=o.on_real_submit||this.submit_handler,this.fake_submit=o.on_fake_submit||this.submit_handler,
this.popover_level_desc=[t("passmeter.weak"),t("passmeter.average"),t("passmeter.strong"),t("passmeter.very_strong")],this.popover_unmet_length=[t("passmeter.minimum_of"),this.password_min_length,t("passmeter.characters_at_least"),this.password_min_level].join(" ")+t("passmeter.in_complexity"),
this.popover_title=t("passmeter.password_strength"),this.popover_complexity=t("passmeter.complexity")};return e.prototype={constructor:e,attach_checkup:function(){
return this.$popup.find(".b-passmeter__title").html(this.popover_title),this.$unmet=this.$popup.find(".pass-meter-unmet-len").html(this.popover_unmet_length),
this.$elem.complexify({strengthScaleFactor:this.password_scale_factor,minimumChars:this.password_min_length,minComplexity:this.password_min_level,maxComplexity:this.password_max_level
},_.bind(this.check_cb,this)),this.grant_submit(this.password_check_status),this},check_cb:function(e){return this.password_check_status=e.Status,this.$popup.find(".pass-meter-status").text(this.popover_level_desc[e.Grade.Level]+" ("+this.popover_complexity+" "+Math.round(e.Grade.Complexity)+"%)"),
e.Trigger.Length||e.Trigger.Complexity?this.$unmet.removeClass(this.hideClass):this.$unmet.addClass(this.hideClass),this.$popup.find(".pass-meter-bar").css({
width:e.Grade.Complexity+"%"}).removeClass().addClass("pass-meter-bar pass-meter-lvl"+e.Grade.Level),this.grant_submit(e.Status),this},grant_submit:function(e){
return e?this.$form.find(".button-green-forward[type=submit]").removeAttr("disabled"):this.$form.find(".button-green-forward[type=submit]").attr("disabled","disabled"),
this.status_callback(e),this.$form.off("submit").on("submit",e?this.real_submit:this.fake_submit),this},set_real_submit:function(e){return this.real_submit=e,
this},refresh:function(){return this.$elem.trigger("keyup"),this}},e}();Site.namespace("Site.App.Validator.Inline"),function(){function e(e,n,t){var o=e,a=".b-validate-inline",i="b-validate-inline_status_ok",r="b-validate-inline_status_error",d=n.html().length;
t.removeClass("glamor_error_border"),d?t.closest(o).find(a).addClass(r).removeClass(i):t.closest(o).find(a).removeClass(r).addClass(i)}function n(e,n){
var t=$(e+" .b-validate-inline");t.length||$(e).append($("<div>",{"class":"b-validate-inline"}).addClass(n))}Site.App.Validator.Inline={create:function(t,o,a,i){
var r=$(t);n(o,i),r.validate({ignore:[],rules:a,onsubmit:!1,onkeyup:function(){r.valid()},errorPlacement:function(n,t){e(o,n,t)},invalidHandler:function(e){
return e.preventDefault(),e.stopPropagation(),!1}})}}}();var emailRegexp=/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,loginRegexp=/^[a-zA-Z0-9_.-]+$/;
jQuery.validator.addMethod("reg_valid_email",function(e,n){return emailRegexp.test(e)},t("authorize.auth.uncorrect_email")),jQuery.validator.addMethod("auth_valid_email_login",function(e,n){
return emailRegexp.test(e)||loginRegexp.test(e)},t("authorize.auth.uncorrect_email_or_login")),jQuery.validator.addMethod("auth_valid_login",function(e,n){
return loginRegexp.test(e)},t("authorize.auth.uncorrect_login")),jQuery.validator.addMethod("password_length",function(e,n){return 6<=e.length&&e.length<=32;
},t("authorize.auth.uncorrect_login")),Site.namespace("Site.App.Validator.Rules"),Site.App.Validator.Rules={password:{password:{required:!0,password_length:!0
}},authorizeForm:{login:{required:!0,auth_valid_email_login:!0},password:{required:!0}},forgotPasswordForm:{email:{required:!0,auth_valid_email_login:!0
}},registrationForm:{email:{required:!0,reg_valid_email:!0}}},$(function(){function e(){Site.App.Validator.Inline.create(".b-user-password__form",".b-user-password__wrap-new-pwd",Site.App.Validator.Rules.password);
}function n(){var e=0-Math.round($(".b-passmeter").outerHeight()/2);$(".b-passmeter").css("margin-top",e)}var t=new PassMeter("#change-password-new","#newpass",{
ru:ru,on_real_submit:function(){},status_callback:function(e){var t=$("#newpass button[type=submit]");e?t.removeAttr("disabled"):t.attr("disabled","disabled"),
n()}});t.attach_checkup().refresh(),e(),$(".b-passmeter_type_popover").addClass("b-user-password__popover")}),Site.namespace("Site.App.Views.WelcomePopup"),
function(){function e(){}function n(){var e=JST["b-loading"]({wrapped:!0,bgColor:"invert"});$(".b-welcome-popup__window").prepend(e)}var t=null;e.getInstance=function(){
return t||(t=new e),t},e.prototype.init=function(e){this.options=e,this.$popup=$('<div class="b-welcome-popup">'),$("body").append(this.$popup)},e.prototype.initHandlers=function(){
this.$popup.on("click",".b-welcome-popup__btn",this.hide.bind(this))},e.prototype.show=function(){this.$popup.html(JST["b-welcome-popup"](this.options)),
this.initHandlers()},e.prototype.hide=function(){this.$popup.find(".b-popup").remove()},e.prototype.handleClickContinueBtn=function(){"/"==document.location.pathname?(n(),
document.location.href="/user"):this.hide()},Site.App.Views.WelcomePopup={getInstance:e.getInstance}}(),Site.namespace("Site.App.BugReporter.Manager"),
function(){function e(e){var n=e.startContainer,t=e.endContainer,o=e.commonAncestorContainer;if(0===e.endOffset){for(;!t.previousSibling&&t.parentNode!==o;)t=t.parentNode;
t=t.previousSibling}else 3===t.nodeType?e.endOffset<t.nodeValue.length&&t.splitText(e.endOffset):e.endOffset>0&&(t=t.childNodes.item(e.endOffset-1));return 3===n.nodeType?e.startOffset===n.nodeValue.length||e.startOffset>0&&(n=n.splitText(e.startOffset),
t===n.previousSibling&&(t=n)):n=e.startOffset<n.childNodes.length?n.childNodes.item(e.startOffset):n.nextSibling,{startContainer:n,endContainer:t}}function n(){
this.init()}var t=null,o=null;n.getInstance=function(){return t||(t=new n),t},n.prototype.init=function(){this.loader=new Site.App.Auth.Modules.Loader,
this.initHandlers(),this.prefetchBugReporterScript()},n.prototype.loadBugReporterAsync=function(){var e=this,n=$.Deferred();return this.isReporterLoaded()?n.resolve():this.loader.customLoad(Site.Config.JS.BugReporter).then(function(){
e.initBugReporter(),n.resolve()}).fail(function(){n.reject()}),n.then(function(){o.init(e.getSelectionText(),e.getSelectionContext())}),n.promise()},n.prototype.initBugReporter=function(){
return o=Site.App.BugReporter.Core.getInstance(),!0},n.prototype.isReporterLoaded=function(){return!!o},n.prototype.initHandlers=function(){var e=this;$("body").on("keyup",function(n){
return n.ctrlKey&&13===n.keyCode?e.keyHandler(n):void 0}).on("keydown",function(n){return n.metaKey&&13===n.keyCode?e.keyHandler(n):void 0})},n.prototype.keyHandler=function(e){
return null===e.target.className.match("ctrl-enter-submit")&&this.openPopup(),!1},n.prototype.getSelectionText=function(){var e="";return window.getSelection?e=window.getSelection().toString():document.selection&&"Control"!==document.selection.type&&(e=document.selection.createRange().text),
e},n.prototype.getSelectionContext=function(){var n,t,o,a,i,r=!1,d=200,s;if(window.getSelection){if(n=window.getSelection(),!n.anchorNode)return"";o=n.anchorNode.compareDocumentPosition(n.focusNode);
var c=n.anchorOffset;(!o&&n.anchorOffset>n.focusOffset||o===Node.DOCUMENT_POSITION_PRECEDING)&&(r=!0,c=n.focusOffset);var l=document.createRange();return r?(a=n.focusOffset>=d?n.focusOffset-d:0,
l.setStart(n.focusNode,a),n.anchorNode.length?(i=n.anchorNode.length-n.anchorOffset>=d?n.anchorOffset+d:n.anchorNode.length,l.setEnd(n.anchorNode,i)):(s=e(n.getRangeAt(0)),
l.setEnd(s.endContainer,s.endContainer.length),s.endContainer.parentNode.normalize())):(a=n.anchorOffset>=d?n.anchorOffset-d:0,l.setStart(n.anchorNode,a),
n.focusNode.length?(i=n.focusNode.length-n.focusOffset>=d?n.focusOffset+d:n.focusNode.length,l.setEnd(n.focusNode,i)):(s=e(n.getRangeAt(0)),l.setEnd(s.endContainer,s.endContainer.length),
s.endContainer.parentNode.normalize())),{text:l.toString(),start:c-l.startOffset}}return document.selection&&"Control"!==document.selection.type?(t=document.selection.createRange(),
t.moveStart("character",-d),t.moveEnd("character",d),{text:t.text,start:d}):void 0},n.prototype.prefetchBugReporterScript=function(){Site.Config.JS.BugReporter&&Site.Config.JS.BugReporter.length&&$("<link>",{
rel:"prefetch",href:Site.Config.JS.BugReporter}).appendTo("head")},n.prototype.openPopup=function(){this.loadBugReporterAsync().then(function(){o.showReporter();
})},Site.App.BugReporter.Manager={getInstance:n.getInstance},Site.App.BugReporter.Manager.getInstance()}(),Site.namespace("Site.App.Tips.Manager"),$(function(){
function e(){this.init()}var n=null,t=null,o=null;e.getInstance=function(){return n||(n=new e),n},e.prototype.init=function(){var e=new window.Storage({
prefix:""});this.loader=new Site.App.Auth.Modules.Loader,$.cookie("_agava")&&this.saveAgavaFlagInLocalStorage(),this.tipWizardsObject=e.get("tipWizards")||{
userFlags:{},viewed:[]},this.checkProperTipWizards()},e.prototype.saveAgavaFlagInLocalStorage=function(){var e=new window.Storage({prefix:""}),n=e.get("tipWizards")||{
userFlags:{ag:"agava"},viewed:[]};n.userFlags=n.userFlags||{},n.userFlags.ag="agava",e.set("tipWizards",n)},e.prototype.loadTipsAsync=function(){var e=this,n=$.Deferred();
return this.areTipsLoaded()?n.resolve():this.loader.load(Site.Config.JS.Tips).then(function(){e.initTips(),n.resolve()}).fail(function(){n.reject()}),n.then(function(){
t.init(e.getProperTipWizards())}),n.promise()},e.prototype.initTips=function(){return t=Site.App.Tips.Core.getInstance(),!0},e.prototype.areTipsLoaded=function(){
return!!t},e.prototype.checkProperTipWizards=function(){this.getProperTipWizards().length&&this.loadTipsAsync()},e.prototype.getProperTipWizards=function(){
var e=Site.TipWizards,n,t,a=window.location.hash.replace(/^#/,"");return null!==o?o:(o=[],a.match(/^intro=\d+/)?o.push(a.replace(/^intro=(\d+)\D*/,"$1")):!REGRU.is_production&&e.length?e.forEach(function(e){
o.push(e.id)}):e.length&&(n=e.filter(this.filterFlaggedTipWizards,this),t=n.filter(this.filterUnviewedTipWizards,this),t.forEach(function(e){o.push(e.id);
})),o)},e.prototype.filterFlaggedTipWizards=function(e){var n=this.getTipWizardsTypes();return e.type&&-1!==n.indexOf(e.type)},e.prototype.filterUnviewedTipWizards=function(e){
return e.id&&-1===this.tipWizardsObject.viewed.indexOf(e.id)},e.prototype.getTipWizardsTypes=function(){var e=this,n=[];return Object.keys(e.tipWizardsObject.userFlags).forEach(function(t){
n.push(e.tipWizardsObject.userFlags[t])}),n},Site.App.Tips.Manager={getInstance:e.getInstance},Site.App.Tips.Manager.getInstance()}),Site.namespace("Site.App.Auth.Modules.ResponseValidator"),
function(){function e(e){this.validateSource(e),this.exceptionCases(e),this.index=n(e)}function n(e){for(var n={},t=e.messages||e.errors||[],o=t.length,a=0;o>a;a++)n[t[a].code]=t[a];
return n}e.prototype.validateSource=function(e){e.constructor===Object?this.source=e:this.source={success:0}},e.prototype.isSuccessful=function(){return!!this.source.success;
},e.prototype.isFailure=function(){return!this.source.success},e.prototype.isCaptchaRequired=function(){return+this.source.need_captcha},e.prototype.errorMap=function(e){
for(var n=[],t=this.source.errors||[],o=t.length,a=0;o>a;a++)n.push(e(t[a]));return n},e.prototype.map=function(e,n){for(var t=[],o=this.source.messages||[],a=o.length,i=0;a>i;i++)n&&n!=o[i].type||t.push(e(o[i]));
return t},e.prototype.reduce=function(){return this.source.messages.reduce(arguments)},e.prototype.hasErrorCode=function(e){return e in this.index},e.prototype.hasMessageCode=function(e){
return e in this.index},e.prototype.getErrorByCode=function(e){return this.index[e]||null},e.prototype.getMessageByCode=function(e){return this.index[e]||null;
},e.prototype.getSource=function(){return this.source},e.prototype.get=function(e){return this.source[e]||null},e.prototype.exceptionCases=function(){if("success"in this.source||(this.source.success=1),
this.result_code&&"ok"==this.result_code&&(this.source.success=1),this.source.error_code&&this.source.error_code.length){this.source.success=0;var e={code:this.source.error_code,
text:this.source.error_text};this.source.errors&&this.source.errors.length?this.source.errors.push(e):this.source.errors=[e]}},Site.App.Auth.Modules.ResponseValidator={
create:function(n){return new e(n)}}}(),Site.namespace("Site.App.Views.ConfirmationEmail"),function(){function e(){}function n(e){return $.ajax({type:e.type||"POST",
url:e.url,data:e.data||{}})}function t(e){$(".b-confirmation-email__message-item").empty().bMessage(e.text,"done","",{no_indent:1}),$(".b-confirmation-email__message-item .b-message").removeClass("l-margin_bottom-normal");
}function o(e){$(".b-confirmation-email__errors").empty().append(e)}function a(e,n){return"error"==n.type&&e.push($('<div class="b-confirmation-email__error-item">'+n.text+"</div>")),
e}function i(){var e=JST["b-loading"]({wrapped:!0,bgColor:"invert"});$(".b-confirmation-email__window").prepend(e)}function r(){$(".b-loading").remove();
}var d=null,s=Site.App.Auth.Modules.ResponseValidator;e.getInstance=function(){return d||(d=new e),d},e.prototype.init=function(){var e=$(".b-confirmation-email");
return e.length?this.$popup=e:(this.$popup=$('<div class="b-confirmation-email">'),$("body").append(this.$popup)),this.initHandlers(),this.show()},e.prototype.initHandlers=function(){
this.$popup.off("click").on("click",".b-confirmation-email__confirm-btn",this.handleClickConfirmBtn.bind(this))},e.prototype.handleClickConfirmBtn=function(){
var e=this;i(),n({url:"/user/resend_confirmation_letter"}).done(this.confirmationRequestDone.bind(this)).fail(function(n){e.defer.reject(n)})},e.prototype.confirmationRequestDone=function(e){
var n=s.create(e),i=null;n.isSuccessful()?(i=n.getMessageByCode("EMAIL_CONFIRMAION_TOKEN_WAS_SENT"),i&&t(i),this.defer.resolve()):o(n.reduce(a,[])),r();
},e.prototype.show=function(){return this.defer=$.Deferred(),this.$popup.html(JST["b-confirmation-email"]()),this.defer.promise()},e.prototype.hide=function(){
this.$popup.find(".b-popup").remove()},Site.App.Views.ConfirmationEmail={getInstance:e.getInstance}}();var inherit=function(){var e=function(){};return function(n,t){
e.prototype=t.prototype,n.prototype=new e,n.uber=t.prototype,n.prototype.constructor=n}}();Site.namespace("Site.App.CpaPartners.Main"),function(){Site.App.CpaPartners.Main={
pixelString:"",urlCheckMethods:[],preparePixelsMethods:[],renderAllPixels:function(){var e,n;Site.App.CpaPartners.Main.pixelString&&(e='<div class="b-cpa-partners">',
n="</div>",$("body").prepend(e+Site.App.CpaPartners.Main.pixelString+n))},checkAllCpaCookieAndSave:function(){Site.App.CpaPartners.Main.urlCheckMethods.forEach(function(e){
e()})},preparePixelsForRender:function(e){Site.Config.Flags.transactionCommitted&&Site.App.CpaPartners.Main.preparePixelsMethods.forEach(function(n){n(e);
})}}}(),Site.namespace("Site.App.CpaPartners.Common"),function(){function e(){this.urlParameter="",this.cookieName="",this.utmSourceName=""}function n(){
return _.chain(location.search.slice(1).split("&")).map(function(e){return e?e.split("="):void 0}).compact().object().value()}e.prototype.setCookie=function(e,n){
var t=30;$.cookie(e,n,{expires:t,path:"/"})},e.prototype.getCookie=function(e){return $.cookie(e)},e.prototype.getUrlParamByName=function(e){var t=n();return t[e]||null;
},e.prototype.checkCookieAndSave=function(){var e=this.getUrlParamByName(this.urlParameter),n=this.getUrlParamByName("utm_source");e&&n==this.utmSourceName&&this.setCookie(this.cookieName,e);
},e.prototype.addForRender=function(e){Site.App.CpaPartners.Main.pixelString+=e},Site.App.CpaPartners.Common=e}(),Site.namespace("Site.App.CpaPartners.Actionpay"),
function(){function e(){this.urlParameter="actionpay",this.cookieName="actionpay",this.utmSourceName="actionpay"}var n=10942,t=null,o;inherit(e,Site.App.CpaPartners.Common),
e.prototype.prepareForRender=function(e){var t=this.getCookie(this.cookieName);t&&this.addForRender('<img src="https://apypx.com/ok/'+n+".png?actionpay="+t+"&apid="+e.bill_id+"&price="+e.payment+'" height="1" width="1" />');
},Site.App.CpaPartners.Actionpay={getInstance:function(){return t||(t=new e),t}},o=Site.App.CpaPartners.Actionpay.getInstance(),Site.App.CpaPartners.Main.urlCheckMethods.push(o.checkCookieAndSave.bind(o)),
Site.App.CpaPartners.Main.preparePixelsMethods.push(function(e){e.availability.actionpay&&o.prepareForRender.call(o,e)})}(),Site.namespace("Site.App.CpaPartners.Advertise"),
function(){function e(){this.urlParameter="uid",this.cookieName="cpa_uid",this.utmSourceName="advertise"}var n="8e2313f72a0e426b",t=null,o;inherit(e,Site.App.CpaPartners.Common),
e.prototype.prepareForRender=function(e){var t=this.getCookie(this.cookieName);t&&this.addForRender('<img src="https://datatracking.ru/tracking/'+n+"/img/?uid="+t+"&order_id="+e.bill_id+"&client_id="+e.user_id+"&amount="+e.payment+'" width="1" height="1" alt="" />');
},Site.App.CpaPartners.Advertise={getInstance:function(){return t||(t=new e),t}},o=Site.App.CpaPartners.Advertise.getInstance(),Site.App.CpaPartners.Main.urlCheckMethods.push(o.checkCookieAndSave.bind(o)),
Site.App.CpaPartners.Main.preparePixelsMethods.push(function(e){e.availability.advertise&&o.prepareForRender.call(o,e)})}(),Site.namespace("Site.Analytics.EventHandlers"),
$(function(){$(document).on("submit",".i-analytics",function(){var e=$(this),n=Object.keys(Site.Analytics.EventHandlers),t=[];return n.forEach(function(n){
e.hasClass("i-analytics_event_"+n)&&t.push(Site.Analytics.EventHandlers[n](e))}),$.when.apply(null,t).always(function(){e.removeClass("i-analytics").submit();
}),!1}).on("click",".i-analytics",function(){var e=$(this),n=Object.keys(Site.Analytics.EventHandlers),t=[],o="_blank"===e.attr("target"),a=e.attr("href"),i,r="submit"===e.attr("type");
if(!e.attr("disabled")&&!e.is("form"))return r&&(i=e.closest("form"),r=!!i.length),n.forEach(function(n){e.hasClass("i-analytics_event_"+n)&&Site.Analytics.EventHandlers[n]&&t.push(Site.Analytics.EventHandlers[n](e));
}),$.when.apply(null,t).always(function(){o||(r?i.submit():a&&(document.location=a))}),o})}),Site.Analytics.EventHandlers.google=function(e){var n=$.Deferred(),t={
hitCallback:function(){n.resolve()}};if(!Site.Analytics.IsEnabled.google)return n.reject().promise();var o=e.data("category")||e.data("utm_source"),a=e.data("action")||e.data("utm_medium"),i=e.data("label")||e.data("utm_campaign"),r=e.data("value");
return e.data("utm_term")&&(i="undefined"!=typeof i?i+":"+e.data("utm_term"):e.data("utm_term")),o&&a&&i?("undefined"!=typeof r?ga("send","event",o,a,i,r,t):ga("send","event",o,a,i,t),
n.promise()):n.reject().promise()},Site.Analytics.EventHandlers.ecommerce=function(e){var n=$.Deferred();if(!Site.Analytics.IsEnabled.ecommerce)return n.reject().promise();
var t=e.data("ecommerce-id"),o=Site.Analytics.Ecommerce.addProduct[t];return o?(ga("ec:addProduct",o),ga("ec:setAction","click",{list:o.list}),ga("send","event","eec","click","Choose",{
hitCallback:function(){var e=new Storage({prefix:"ecommerce_"});e.remove("addProduct"),n.resolve()}})):n.reject(),n.promise()},Site.Analytics.EventHandlers.seldon=function(e){
var n=$.Deferred();return Site.Config.Seldon.IsEnabled?(ga("send","event","seldon","click",window.location.href,{hitCallback:function(){n.resolve()}}),
n.promise()):n.reject().promise()},function(){window.confirmDialog=function(e,n){if(n.__confirmDialog)return!1;if(e.hasClass("i-data-confirm")||e.data("confirm-message")){
var t=(e.data("confirm-message")||"").replace(/\\n/g,"\n");return n.__confirmDialog=!0,confirm(t)}return!0},window.confirmDialogPromise=function(e,n){var o=$.Deferred(),a=(e.data("confirm-message")||"").replace(/\\n/g,"\n");
return n.__confirmDialog?(o.reject(),o.promise()):(e.hasClass("i-data-confirm")||e.data("confirm-message")?(n.__confirmDialog=!0,glamor_confirm(a,{ok:function(){
o.resolve(),this.close()},cancel:function(){o.reject(),this.close()}},t("common.attention"))):o.resolve(),o.promise())},$("form.i-data-confirm").on("submit",function(e){
return confirmDialog($(this),e)?!0:!1}),$('[type="submit"].i-data-confirm').on("click",function(e){return confirmDialog($(this),e)?!0:(e.preventDefault(),
!1)})}(),function(e){e(function(){e("body").on("click",".i-post-link",function(n){var t=e(this),o=t.attr("href");return stopEvent(n),confirmDialogPromise(t,n).done(function(){
e('<form method="post" action="'+o+'"><input type="hidden" name="_csrf" value="'+e('meta[name="_csrf"]').attr("content")+'" /></form>').appendTo("body").submit();
}),!1})})}(jQuery),function(e){function n(){var a=t.call(window.Raven||window,(new window.Site.App.Auth.Modules.Loader).load),i=o+"/srs/js/builder.js",r=5e3;
e.ajax({url:o+"/client/?area=getPostfix",dataType:"jsonp"}).done(function(e){return a(i+e.postfix)}).fail(function(){setTimeout(n,r)})}var t=window.Raven?window.Raven.wrap:function(e){
return e},o=window.REGRU.chat_url.replace(/\/$/,"");return o?void e(document).ready(function(){window.pm.bind("open_iframe",function(){throw new Error("listeners not ready");
}),window.pm.bind("start_minichat",function(){window.Site.Analytics.IsEnabled.google&&ga("send","event","webchat","open","chat",{nonInteraction:1})}),window.pm.bind("send_minichat",function(){
window.Site.Analytics.IsEnabled.google&&ga("send","event","webchat","send")}),n()}):!1}(jQuery),$(function(){"1"==$.cookie("transition_needs_saving")&&setTimeout(function(){
var e=window.currentClient;$.ajax({url:"/misc/referral_transition",data:{os:e.os,device:e.deviceType,language:navigator.language.replace(/-.+/,"").toUpperCase(),
browser:e.browser}})},2e3)}),$(function(){!function(){0!==$(".google-src-text").length&&$(".button-18, .button-20, .button-24, .button-40").each(function(){
var e=$(this).text();$(this).html('<b title="'+e+'">'+e+"</b>")})}(),$("a[rel~=disabled]").live("click",function(){return!1}),$("#docs_download li div").hide(),
$(".docs_ltitle").click(function(){var e=$(this).parent().children("div");"active"===e.attr("class")?e.removeClass("active").hide():e.addClass("active").show();
}),"undefined"!=typeof $(".tooltip").Tooltip&&$(".tooltip").Tooltip({show_delay:250,hide_delay:500,fade:200,top:5,left:5}),$(".extPopUp").click(function(){
return extPopUpIE($(this).attr("href")),!1}),$(".document_links .expanded").removeClass("expanded").addClass("collapsed"),$(".document_links h4").click(function(){
var e=$($(this).parents("td"));e.is(".collapsed")?e.removeClass("collapsed").addClass("expanded"):e.removeClass("expanded").addClass("collapsed")}),$(".document_links h4 a").click(function(){
return $(this).parents("h4").click(),!1})}),$.fn.clearTypeFix=$.browser.msie?function(){return this.each(function(){"undefined"!=this.style.filter&&this.style.removeAttribute&&this.style.removeAttribute("filter");
})}:$.noop,$.fn.delay||($.fn.delay=function(e,n){return e=jQuery.fx?jQuery.fx.speeds[e]||e:e,n=n||"fx",this.queue(n,function(){var t=this;setTimeout(function(){
jQuery.dequeue(t,n)},e)})}),$(function(){var e="4em",n="абвгдеёжзийклмнопрстуфхцчшщъыьэяю";$("body").append('<div id="__fonttable_tester__"></div>');var t=$("#__fonttable_tester__");
t.css({position:"absolute",top:0,left:"-9999em",visibility:"hidden",whiteSpace:"nowrap",fontSize:e,lineHeight:e,letterSpacing:"normal",fontWeight:"normal",
fontStyle:"normal",height:e}),t.text(n);var o=t.width()/n.length/t.height();t.remove(),o>=.15&&$("body").addClass("widefont")}),$(document).ready(function(){
var e=$("select#autorenew_flag:selected").attr("value");$("select#autorenew_flag").parent().addClass(1==e?"switch-on":"switch-off").click(function(){var e=$(this);
e.hasClass("switch-off")?($("option",e).removeAttr("selected").filter("[value = 1]").attr("selected","selected"),e.removeClass("switch-off").addClass("switch-on")):($("option",e).removeAttr("selected").filter("[value = 0]").attr("selected","selected"),
e.removeClass("switch-on").addClass("switch-off"))})}),$(function(){$("a[rel*=blank]").attr("target","_blank"),$(window).on("hashchange",function(){$("link[type*=icon]").detach().appendTo("head");
}).trigger("hashchange")}),$(function(){$(".ctrl-enter-submit").bind("keypress",function(e){!e.ctrlKey||10!=e.keyCode&&13!=e.keyCode||$(this).closest("form").submit();
}),$(".enter-submit").bind("keypress",function(e){(10==e.keyCode||13==e.keyCode)&&$(this).closest("form").submit()})}),$(document).ready(function(){$(".old-messages__select-all :checkbox").on("change",function(){
var e=$(this).data("id");$(".old-messages__checkbox :checkbox",e).prop("checked",this.checked).change()})}),$(function(){$("a.remove_bid_offer_from_seller").click(function(){
var e=$(this),n=e.data("dname"),t=e.data("message_id");return e.attr("disabled")?!1:($(".b-please-wait").html(ru?"Подождите, пожалуйста.<br />Идёт отправка данных...":"Please wait.<br />Sending data...").show(),
$.ajax({url:"/shopcart/remove_lot_offering_bid",type:"GET",data:{shopcart_id:"shop",domain_name:n,message_id:t},cache:!1}).done(function(n){$(".b-please-wait").hide(),
e.attr({title:"Предложение отклонено",disabled:"disabled"}).html("Предложение отклонено"),$(".to_cart_bid_offer_from_seller").attr({href:"#",disabled:"disabled"
})}).fail(function(e){$(".b-please-wait").hide(),alert("Произошла внутренняя ошибка! Попробуйте повторить позже.")}),!1)}),$("a#message_box_title_skip_all_messages").click(function(){
return $.ajax({url:"/user/skip_all_messages",type:"GET",cache:!1}).done(function(e){$(".b-popup__user-message.i-hooc__popup_visible_true").hooc("hide");
}).fail(function(e){alert("Произошла внутренняя ошибка! Попробуйте повторить попозже.")}),!1})}),window.l10n.load({fallback:{},locales:{ru:{"common.SERVER_ERROR":"Во&nbsp;время соединения с&nbsp;сервером произошел сбой. Пожалуйста, повторите попытку позднее.",
"common.attention":"Внимание!","common.confirm_email_for_support":"Для&nbsp;обращения в&nbsp;техническую поддержку вам необходимо подтвердить основной email аккаунта. Ссылку для&nbsp;подтверждения вы&nbsp;можете найти в&nbsp;вашей почте, либо отправить ее снова.",
"common.continue":"Продолжить","common.email_confirmed":"Основной email аккаунта подтверждён","common.email_not_confirmed":"Email-адрес не&nbsp;подтвержден",
"common.send_link_to_email":"Отправить ссылку подтверждения на&nbsp;email","common.sent_mail_for_you":"Письмо с&nbsp;автоматически сгенерированным паролем и&nbsp;другой<br>важной информацией уже отправлено на&nbsp;ваш электронный адрес:",
"common.thank_you":"Спасибо, что выбрали REG.RU.","common.welcome":"Добро пожаловать!"}}}),window.l10n.load({fallback:{},locales:{en:{"common.SERVER_ERROR":"An error has occured at&nbsp;connecting to&nbsp;the server. Please, try again later.",
"common.attention":"Warning!","common.confirm_email_for_support":"To&nbsp;contact technical support you are required to&nbsp;confirm main email address of&nbsp;the account. You can find the link for&nbsp;confirmation in&nbsp;your mail or to&nbsp;send it again.",
"common.continue":"Next","common.email_confirmed":"Email address has been confirmed","common.email_not_confirmed":"Email address has not been confirmed",
"common.send_link_to_email":"Send the link for&nbsp;confirmation by&nbsp;email","common.sent_mail_for_you":"Letter with&nbsp;automatically generated password and other important information has already been sent to&nbsp;your email address:",
"common.thank_you":"Thank you for&nbsp;choosing REG.RU.","common.welcome":"Welcome!"}}}),window.l10n.load({fallback:{},locales:{ru:{"dict.Attach_file":"Прикрепить файл",
"dict.Attention":"Внимание!","dict.Download":"Скачать","dict.Free":"Бесплатно","dict.Send":"Отправить","dict.Thanks":"Спасибо","dict.per_month":"<strong>#{value}</strong> р./мес.",
"dict.price_amount":"<strong>#{value}</strong> р."}}}),window.l10n.load({fallback:{},locales:{en:{"dict.Attach_file":"Attach file","dict.Attention":"Attention!",
"dict.Download":"Download","dict.Free":"Free","dict.Send":"Send","dict.Thanks":"Thank you","dict.per_month":"<strong>$#{value}</strong>&nbsp;/mo","dict.price_amount":"<strong>$#{value}</strong>"
}}}),window.l10n.load({fallback:{},locales:{en:{"passmeter.weak":"weak","passmeter.average":"average","passmeter.strong":"strong","passmeter.very_strong":"very strong",
"passmeter.minimum_of":"Minimum of","passmeter.characters_at_least":"characters in&nbsp;length and at&nbsp;least","passmeter.in_complexity":"% in complexity.",
"passmeter.password_strength":"Password strength","passmeter.complexity":"complexity"}}}),window.l10n.load({fallback:{},locales:{ru:{"passmeter.weak":"слабая",
"passmeter.average":"средняя","passmeter.strong":"высокая","passmeter.very_strong":"очень высокая","passmeter.minimum_of":"Минимальная длина пароля &mdash;",
"passmeter.characters_at_least":"символов со&nbsp;сложностью не&nbsp;менее","passmeter.in_complexity":"%.","passmeter.password_strength":"Надёжность пароля",
"passmeter.complexity":"сложность"}}}),window.l10n.load({fallback:{},locales:{en:{"validate.errors.messages.accept":"Please, check this value","validate.errors.messages.ascii":"Please, type the field in&nbsp;latin",
"validate.errors.messages.creditcard":"Please, type correct credit card number","validate.errors.messages.date":"Please pass correct data","validate.errors.messages.dateISO":"Please pass correct ISO data",
"validate.errors.messages.digits":"This field required a digits","validate.errors.messages.dname":"Domain name is incorrectly specified","validate.errors.messages.email":"Please pass correct e-mail",
"validate.errors.messages.equalTo":"Please, type the same value again","validate.errors.messages.form":"There are errors or missing fields in&nbsp;the form",
"validate.errors.messages.max":"Please enter a number less than #{count}","validate.errors.messages.maxlength":"Please enter no more than #{count} characters",
"validate.errors.messages.min":"Please, enter a number more than #{count}","validate.errors.messages.minlength":"Please enter no less than #{count} characters",
"validate.errors.messages.number":"Please pass correct number","validate.errors.messages.onlyrus":"Please, type the field only in&nbsp;cyrillic","validate.errors.messages.phone":"Please pass correct phone number",
"validate.errors.messages.range":"Please, enter a number between #{from} and #{to}","validate.errors.messages.rangelength":"Please enter no more than #{from} and no less than #{to} characters",
"validate.errors.messages.real_ip":"White IP-address is incorrectly specified","validate.errors.messages.remote":"Please correct this value","validate.errors.messages.reqrus":"Please, type the field in&nbsp;cyrillic",
"validate.errors.messages.required":"Required field missing","validate.errors.messages.required_file":"Please attach at&nbsp;least 1 file","validate.errors.messages.url":"Please pass correct URL",
"validate.errors.messages.valid_ip":"IP-address is incorrectly specified"}}}),window.l10n.load({fallback:{},locales:{ru:{"validate.errors.messages.accept":"Пожалуйста, проверьте значение поля",
"validate.errors.messages.ascii":"Пожалуйста, введите поле по-английски","validate.errors.messages.creditcard":"Пожалуйста, введите правильный номер кредитной карты",
"validate.errors.messages.date":"Пожалуйста, введите правильную дату","validate.errors.messages.dateISO":"Пожалуйста, введите правильную дату (ISO)","validate.errors.messages.digits":"В&nbsp;этом поле допустимы только цифры",
"validate.errors.messages.dname":"Неправильно указано имя домена","validate.errors.messages.email":"Пожалуйста, введите правильный e-mail адрес","validate.errors.messages.equalTo":"Пожалуйста, введите то же значение снова",
"validate.errors.messages.form":"Анкета заполнена с&nbsp;ошибками","validate.errors.messages.max":"Пожалуйста, введите число, не&nbsp;превышающее #{count}",
"validate.errors.messages.max_count":"Максимально допустимое количество доменов #{count}","validate.errors.messages.maxlength":"Пожалуйста, введите не&nbsp;более #{count} символов",
"validate.errors.messages.min":"Пожалуйста, введите число, превышающее #{count}","validate.errors.messages.minlength":"Пожалуйста, введите не&nbsp;менее #{count} символов",
"validate.errors.messages.multiple_dnames":"Неправильно указаны следующие доменные имена: #{dnames}","validate.errors.messages.number":"Пожалуйста, введите правильное число",
"validate.errors.messages.onlyrus":"Пожалуйста, введите только русские буквы","validate.errors.messages.phone":"Пожалуйста, введите правильный номер телефона",
"validate.errors.messages.range":"Пожалуйста, введите число от #{from} до #{to}","validate.errors.messages.rangelength":"Пожалуйста, введите слово длиной от #{from} до #{to} символов",
"validate.errors.messages.real_ip":"Неправильно указан белый IP-адрес","validate.errors.messages.remote":"Пожалуйста, исправьте значение","validate.errors.messages.reqrus":"Пожалуйста, введите поле по-русски",
"validate.errors.messages.required":"Не&nbsp;заполнено обязательное поле","validate.errors.messages.required_file":"Прикрепите хотя бы 1 файл","validate.errors.messages.url":"Пожалуйста, введите правильный URL",
"validate.errors.messages.valid_ip":"Неправильно указан IP-адрес"}}}),this.JST=this.JST||{},this.JST.passmeter=function n(e){var n=[],t={},o,a=e||{};return n.push('<div class="b-passmeter b-passmeter_type_popover b-passmeter_pos_right"><div class="b-passmeter__title"></div><div class="b-passmeter__arrow"></div><div class="pass-meter-message"><div class="pass-meter-gauge"><div class="pass-meter-bar"></div></div><div class="pass-meter-status"></div><div class="pass-meter-unmet-len pass-meter-unmet-len_visibility_hidden"></div></div></div>'),
n.join("")},Site.namespace("Site.App.Auth.Modules.ResponseValidator"),function(){function e(e){this.validateSource(e),this.exceptionCases(e),this.index=n(e);
}function n(e){for(var n={},t=e.messages||e.errors||[],o=t.length,a=0;o>a;a++)n[t[a].code]=t[a];return n}e.prototype.validateSource=function(e){e.constructor===Object?this.source=e:this.source={
success:0}},e.prototype.isSuccessful=function(){return!!this.source.success},e.prototype.isFailure=function(){return!this.source.success},e.prototype.isCaptchaRequired=function(){
return+this.source.need_captcha},e.prototype.errorMap=function(e){for(var n=[],t=this.source.errors||[],o=t.length,a=0;o>a;a++)n.push(e(t[a]));return n;
},e.prototype.map=function(e,n){for(var t=[],o=this.source.messages||[],a=o.length,i=0;a>i;i++)n&&n!=o[i].type||t.push(e(o[i]));return t},e.prototype.reduce=function(){
return this.source.messages.reduce(arguments)},e.prototype.hasErrorCode=function(e){return e in this.index},e.prototype.hasMessageCode=function(e){return e in this.index;
},e.prototype.getErrorByCode=function(e){return this.index[e]||null},e.prototype.getMessageByCode=function(e){return this.index[e]||null},e.prototype.getSource=function(){
return this.source},e.prototype.get=function(e){return this.source[e]||null},e.prototype.exceptionCases=function(){if("success"in this.source||(this.source.success=1),
this.result_code&&"ok"==this.result_code&&(this.source.success=1),this.source.error_code&&this.source.error_code.length){this.source.success=0;var e={code:this.source.error_code,
text:this.source.error_text};this.source.errors&&this.source.errors.length?this.source.errors.push(e):this.source.errors=[e]}},Site.App.Auth.Modules.ResponseValidator={
create:function(n){return new e(n)}}}(),Site.namespace("Site.App.Auth.Modules.AuthorizeSmsConfirmation"),function(){function e(e){this.options=e,$(document).ready(this.init.bind(this)),
this.initHandlers()}var n=Site.App.Auth.Modules.AuthorizeFormHelper,t=Site.App.Auth.Modules.ResponseValidator;e.prototype.init=function(){this.showSmsSession(this.options.sms_session_id_parameter);
var e=this.options.must_wait_parameter;this.resendSmsStatus(1e3*e,0)},e.prototype.initHandlers=function(){var e=this;$(".i-sms_confirm__form").die("submit").live("submit",function(){
return e.smsConfirmation(),!1}),$(".i-sms__resend-button").on("click",function(){$("#sms_popup [name=sms_session_id]").val(""),$("#resend_sms_flag").val("1"),
$(".i-sms_confirm__form").submit(),e.resendSmsStatus()}),$(".back_n_close").live("click",function(){return window.location.href=e.options.cancel_url,!1;
})},e.prototype.resendSmsStatus=function(e,n){var t=e||1e3*this.options.sms_confirmation_resend_time;n?$(".i-sms__resend-button").removeAttr("disabled"):($(".i-sms__resend-button").attr("disabled","disabled"),
setTimeout(function(){$(".i-sms__resend-button").removeAttr("disabled")},t))},e.prototype.smsConfirmation=function(){$("#sms_popup_errors").html(""),$(".b-please-wait").show();
for(var e={ajax:1},n=$("form.i-sms_confirm__form input"),t=0;t<n.length;t++)"checkbox"==$(n[t]).attr("type")?e[n[t].name]=$(n[t]).attr("checked")?"on":"off":e[n[t].name]=n[t].value;
var o=this.options.form_submit_url;"1"==$("#resend_sms_flag").val()&&(o=this.options.sms_send_url||this.options.form_submit_url),$("#resend_sms_flag").val("0"),
this.confirmationRequest(o,e)},e.prototype.confirmationRequest=function(e,t){$.ajax({url:REGRU.site_url_prefix_main+e,type:"POST",data:t,success:this.successConfirmationRequest.bind(this),
error:function(){$(".b-please-wait").hide(),n.showError()},dataType:"jsonp"})},e.prototype.successConfirmationRequest=function(e){var n=t.create(e);n.isFailure()?(this.addErrorText(e.error_text),
n.hasErrorCode("SMS_SEND_BLOCKED")&&setTimeout(function(){window.location.href="/user/authorize?redirect_after_login=/user/welcomepage"},1e4)):e.result_code?e.redirect_url&&setTimeout(function(){
window.location.href=e.redirect_url},2e3):e.redirect_url?window.location.href=e.redirect_url:(this.showSmsSession(e.sms_session_id),this.resendSmsStatus(1e3*e.must_wait,e.errors)),
$(".b-please-wait").hide()},e.prototype.addMessage=function(e){$("#sms_popup_messages").html('<div class="grey_border_block">\n                <p class="green">'+e+"</p>\n            </div>");
},e.prototype.addErrorText=function(e){var n=ru?"Внимание!":"Attention!";$("#sms_popup_errors").html('<div class="grey_border_block">\n                <div class="alert_box">\n                    <strong>'+n+'</strong>\n                        <p class="red">'+e+"</p>\n                </div>\n            </div>");
},e.prototype.showSmsSession=function(e){$("#sms_session_content").remove(),e&&($("#sms_confirm_content").append('<strong id="sms_session_content">(Сессия:'+e+")</strong>"),
$("#sms_popup [name=sms_session_id]").val(e))},Site.App.Auth.Modules.AuthorizeSmsConfirmation=e}(),this.JST=this.JST||{},this.JST["b-button"]=function o(e){
var n=[],t={},o,a=e||{};t.getClass=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},e.className?n.push(" "+jade.escape(null==(o=e.className)?"":o)):e.attr&&e.attr.className&&n.push(" "+jade.escape(null==(o=e.attr.className)?"":o));
},t.getAttrs=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},function(){var t=e;if("number"==typeof t.length)for(var a=0,i=t.length;i>a;a++){
var r=t[a];"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}else{var i=0;for(var a in t){i++;var r=t[a];
"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}}}.call(this)};var i="",r="span",d=a.icon_single?a.icon_single:a.icon_left,s=a.color?a.color:"primary",c=a.size?a.size:"normal";
return a.is_price?n.push('<self class="narrow">= 1</self>'):i=a.text,a.attr&&("button"==a.attr.type||"submit"==a.attr.type?r="button":a.attr.href?r="a":a.attr.tag&&(r=a.attr.tag)),
a.disabled&&"button"==r&&n.push("<self class=\"attr disabled\">= 'disabled'</self>"),n.push("<"+jade.escape(null==(o=r)?"":o)+' class="b-button b-button_color_'+jade.escape(null==(o=s)?"":o)+" b-button_size_"+jade.escape(null==(o=c)?"":o)),
a.icon_single&&n.push(" b-button_icon-mode_single b-button_icon_"+jade.escape(null==(o=a.icon_single)?"":o)),a.text_overflow&&n.push(" b-button_transition_off"),
a.height_auto&&n.push(" b-button_height_auto"),a.font_base&&n.push(" b-button_font_base"),a.radius_none&&n.push(" b-button_radius_none"),(a.hover_off||a.disabled)&&n.push(" b-button_hover_off"),
a.block&&n.push(" b-button_style_block"),a.narrow&&n.push(" b-button_style_narrow"),a.wide&&n.push(" b-button_style_wide"),a.disabled&&"button"!=r&&n.push(" b-button_state_disabled"),
t.getClass(a),n.push('"'),a.attr&&t.getAttrs(a.attr),n.push(">"),d&&"corner-down"==d?n.push('<i class="b-triangle b-triangle_down b-button__icon-left"></i>'):d&&n.push("<i"+jade.cls(["b-button__icon-left b-font-regicons b-font-regicons_char_"+d],[!0])+"></i>"),
a.icon_left_svg&&n.push("<i"+jade.cls(["b-icon b-icon_button_"+a.icon_left_svg+" b-button__icon-left"],[!0])+"></i>"),a.text_overflow?n.push("<span"+jade.attr("data-title",a.text,!0,!1)+' class="b-button__text-overflow">'+(null==(o=i)?"":o)+"</span>"):n.push(null==(o=i)?"":o),
a.notifier&&n.push('<span class="b-button__notifier-placeholder"><span'+jade.cls(["b-button__notifier-absolute-wrapper"+(a.notifier_align?" b-button__notifier-absolute-wrapper_align_"+a.notifier_align:"")],[!0])+">"+(null==(o=a.notifier)?"":o)+"</span></span>"),
a.icon_right&&"corner-down"==a.icon_right?n.push('<i class="b-triangle b-triangle_down b-button__icon-right"></i>'):a.icon_right&&"corner-right"==a.icon_right?n.push('<i class="b-triangle b-triangle_right b-button__icon-right"></i>'):a.icon_right&&n.push("<i"+jade.cls(["b-button__icon-right b-font-regicons b-font-regicons_char_"+a.icon_right],[!0])+"></i>"),
a.html_block&&n.push(null==(o=a.html_block)?"":o),n.push("</"+jade.escape(null==(o=r)?"":o)+">"),n.join("")},this.JST=this.JST||{},this.JST["b-message"]=function a(e){
var n=[],t={},o,a=e||{};t.getClass=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},e.className?n.push(" "+jade.escape(null==(o=e.className)?"":o)):e.attr&&e.attr.className&&n.push(" "+jade.escape(null==(o=e.attr.className)?"":o));
},t.getAttrs=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},function(){var t=e;if("number"==typeof t.length)for(var a=0,i=t.length;i>a;a++){
var r=t[a];"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}else{var i=0;for(var a in t){i++;var r=t[a];
"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}}}.call(this)};var i=a.type?a.type:"error";if(n.push('<div class="b-message b-message_type_'+jade.escape(null==(o=i)?"":o)),
!a.no_indent,n.push(" l-margin_bottom-normal"),t.getClass(a),n.push('"'),a.attr,t.getAttrs(a.attr),n.push(">"),a.hide_close||n.push('<span class="b-message__close b-icon b-icon_style_cross-invert"></span>'),
a.title){var r=" b-title_size_"+(a.content?"medium-compact":"normal");a.content||(r+=" b-title_margin_none"),n.push("<strong"+jade.cls(["b-title b-title_color_invert "+r],[!0])+">"+(null==(o=a.title)?"":o)+"</strong>");
}return a.content&&n.push('<div class="b-message__content">'+(null==(o=a.content)?"":o)+"</div>"),n.push("</div>"),n.join("")},this.JST=this.JST||{},this.JST["b-popup"]=function r(e){
var n=[],t={},o,a=e||{};return t.getClass=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},e.className?n.push(" "+jade.escape(null==(o=e.className)?"":o)):e.attr&&e.attr.className&&n.push(" "+jade.escape(null==(o=e.attr.className)?"":o));
},t.getAttrs=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},function(){var t=e;if("number"==typeof t.length)for(var a=0,i=t.length;i>a;a++){
var r=t[a];"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}else{var i=0;for(var a in t){i++;var r=t[a];
"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}}}.call(this)},n.join("")},this.JST=this.JST||{},
this.JST["b-loading"]=function d(e){var n=[],t={},o,a=e||{},i=a.wrapped?" b-loading_type_wrapped":"",r=a.bgColor?" b-loading_bg_"+a.bgColor:"",d=a.hidden?" b-loading_display_none":"",s="b-loading"+i+r+d+(a["class"]?" "+a["class"]:""),c=a.size?" b-loading__circle-wrapper_size_"+a.size:"";
return n.push("<div"+jade.cls([s],[!0])+"><div"+jade.cls(["b-loading__circle-wrapper"+c],[!0])+'><div class="b-loading__circle b-loading__circle_delayed"></div><div class="b-loading__circle"></div>'),
a.text&&n.push('<div class="b-loading__text">'+(null==(o=a.text)?"":o)+"</div>"),n.push("</div></div>"),n.join("")},this.JST=this.JST||{},this.JST["b-dialog"]=function s(e){
var n=[],t={},o,a=e||{};t.getClass=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},e.className?n.push(" "+jade.escape(null==(o=e.className)?"":o)):e.attr&&e.attr.className&&n.push(" "+jade.escape(null==(o=e.attr.className)?"":o));
},t.getAttrs=o=function(e){var t=this&&this.block,a=this&&this.attributes||{};e=e||{},function(){var t=e;if("number"==typeof t.length)for(var a=0,i=t.length;i>a;a++){
var r=t[a];"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}else{var i=0;for(var a in t){i++;var r=t[a];
"className"!=a&&"tag"!=a&&n.push(" "+jade.escape(null==(o=a)?"":o)+'="'+jade.escape(null==(o=r)?"":o)+'"')}}}.call(this)},t.bPopup=o=function(e){var a=this&&this.block,i=this&&this.attributes||{};
if(n.push('<div class="b-popup'),t.getClass(e),e.nojs||n.push(" b-popup_js_on"),e.overlay&&n.push(" b-popup_overlayed"),e.modal&&n.push(" b-popup_modal"),
e.responsive&&n.push(" b-popup_responsive"),n.push('"'),e.attr&&t.getAttrs(e.attr),n.push(">"),(e.overlay||e.modal)&&n.push('<div class="b-popup__fade"></div><div class="b-popup__box">'),
e.hide_top_close||n.push('<span class="b-popup__close b-popup__trigger-close b-icon b-icon_style_cross"></span>'),e.popup_title&&n.push('<strong class="b-popup__title">'+jade.escape(null==(o=e.popup_title)?"":o)+"</strong>"),
a&&a&&a(),e.show_bottom_close){n.push('<div class="b-popup__close-indent">');var r={color:e.show_bottom_close.color?e.show_bottom_close.color:"primary",
wide:1};r.attr={className:"b-button_style_wide b-popup__trigger-close"},r.text=e.show_bottom_close.text||"OK",r.size=e.show_bottom_close.block_size||"normal",
n.push((null==(o=JST["b-button"](r))?"":o)+"</div>")}(e.overlay||e.modal)&&n.push("</div>"),n.push("</div>")};var i={popup_title:a.title,responsive:1};return i.attr={
id:a.id,className:"b-dialog",tabindex:0},i.modal=a.modal,t.bPopup.call({block:function(){n.push('<div class="b-text">'+(null==(o=a.message)?"":o)+"</div>");
var e=a.buttons_align||"right";n.push("<div"+jade.cls(["b-dialog__actions l-align_"+e],[!0])+"></div>")}},i),n.join("")},this.JST=this.JST||{},this.JST["b-welcome-popup"]=function c(e){
var n=[],o={},a,i=e||{};return o.getClass=a=function(e){var t=this&&this.block,o=this&&this.attributes||{};e=e||{},e.className?n.push(" "+jade.escape(null==(a=e.className)?"":a)):e.attr&&e.attr.className&&n.push(" "+jade.escape(null==(a=e.attr.className)?"":a));
},o.getAttrs=a=function(e){var t=this&&this.block,o=this&&this.attributes||{};e=e||{},function(){var t=e;if("number"==typeof t.length)for(var o=0,i=t.length;i>o;o++){
var r=t[o];"className"!=o&&"tag"!=o&&n.push(" "+jade.escape(null==(a=o)?"":a)+'="'+jade.escape(null==(a=r)?"":a)+'"')}else{var i=0;for(var o in t){i++;var r=t[o];
"className"!=o&&"tag"!=o&&n.push(" "+jade.escape(null==(a=o)?"":a)+'="'+jade.escape(null==(a=r)?"":a)+'"')}}}.call(this)},o.bPopup=a=function(e){var t=this&&this.block,i=this&&this.attributes||{};
if(n.push('<div class="b-popup'),o.getClass(e),e.nojs||n.push(" b-popup_js_on"),e.overlay&&n.push(" b-popup_overlayed"),e.modal&&n.push(" b-popup_modal"),
e.responsive&&n.push(" b-popup_responsive"),n.push('"'),e.attr&&o.getAttrs(e.attr),n.push(">"),(e.overlay||e.modal)&&n.push('<div class="b-popup__fade"></div><div class="b-popup__box">'),
e.hide_top_close||n.push('<span class="b-popup__close b-popup__trigger-close b-icon b-icon_style_cross"></span>'),e.popup_title&&n.push('<strong class="b-popup__title">'+jade.escape(null==(a=e.popup_title)?"":a)+"</strong>"),
t&&t&&t(),e.show_bottom_close){n.push('<div class="b-popup__close-indent">');var r={color:e.show_bottom_close.color?e.show_bottom_close.color:"primary",
wide:1};r.attr={className:"b-button_style_wide b-popup__trigger-close"},r.text=e.show_bottom_close.text||"OK",r.size=e.show_bottom_close.block_size||"normal",
n.push((null==(a=JST["b-button"](r))?"":a)+"</div>")}(e.overlay||e.modal)&&n.push("</div>"),n.push("</div>")},o.bPopup.call({block:function(){n.push('<div class="b-welcome-popup_icon_hello"></div><div class="b-welcome-popup__content"><div class="b-welcome-popup__title b-title b-title_size_big">'+(null==(a=t("common.welcome"))?"":a)+'</div><div class="b-welcome-popup__text"><span class="b-text">'+(null==(a=t("common.thank_you"))?"":a)+'</span><span class="b-text">'+(null==(a=t("common.sent_mail_for_you"))?"":a)+"<br/><strong>"+(null==(a=i.email)?"":a)+"</strong></span></div>"+(null==(a=JST["b-button"]({
attr:{className:"b-welcome-popup__btn"},size:"medium",text:t("common.continue")}))?"":a)+"</div>")}},{attr:{className:"b-welcome-popup__window"},overlay:"1"
}),n.join("")},this.JST=this.JST||{},this.JST["b-confirmation-email"]=function l(e){var n=[],o={},a,i=e||{};return o.getClass=a=function(e){var t=this&&this.block,o=this&&this.attributes||{};
e=e||{},e.className?n.push(" "+jade.escape(null==(a=e.className)?"":a)):e.attr&&e.attr.className&&n.push(" "+jade.escape(null==(a=e.attr.className)?"":a));
},o.getAttrs=a=function(e){var t=this&&this.block,o=this&&this.attributes||{};e=e||{},function(){var t=e;if("number"==typeof t.length)for(var o=0,i=t.length;i>o;o++){
var r=t[o];"className"!=o&&"tag"!=o&&n.push(" "+jade.escape(null==(a=o)?"":a)+'="'+jade.escape(null==(a=r)?"":a)+'"')}else{var i=0;for(var o in t){i++;var r=t[o];
"className"!=o&&"tag"!=o&&n.push(" "+jade.escape(null==(a=o)?"":a)+'="'+jade.escape(null==(a=r)?"":a)+'"')}}}.call(this)},o.bPopup=a=function(e){var t=this&&this.block,i=this&&this.attributes||{};
if(n.push('<div class="b-popup'),o.getClass(e),e.nojs||n.push(" b-popup_js_on"),e.overlay&&n.push(" b-popup_overlayed"),e.modal&&n.push(" b-popup_modal"),
e.responsive&&n.push(" b-popup_responsive"),n.push('"'),e.attr&&o.getAttrs(e.attr),n.push(">"),(e.overlay||e.modal)&&n.push('<div class="b-popup__fade"></div><div class="b-popup__box">'),
e.hide_top_close||n.push('<span class="b-popup__close b-popup__trigger-close b-icon b-icon_style_cross"></span>'),e.popup_title&&n.push('<strong class="b-popup__title">'+jade.escape(null==(a=e.popup_title)?"":a)+"</strong>"),
t&&t&&t(),e.show_bottom_close){n.push('<div class="b-popup__close-indent">');var r={color:e.show_bottom_close.color?e.show_bottom_close.color:"primary",
wide:1};r.attr={className:"b-button_style_wide b-popup__trigger-close"},r.text=e.show_bottom_close.text||"OK",r.size=e.show_bottom_close.block_size||"normal",
n.push((null==(a=JST["b-button"](r))?"":a)+"</div>")}(e.overlay||e.modal)&&n.push("</div>"),n.push("</div>")},o.bPopup.call({block:function(){n.push('<div class="b-confirmation-email__message-item"></div><div class="b-icon_user-reminder_email b-confirmation-email__icon"></div><div class="b-confirmation-email__content"><div class="b-confirmation-email__title b-title b-title_size_big">'+(null==(a=t("common.email_not_confirmed"))?"":a)+'</div><div class="b-confirmation-email__errors"></div><div class="b-confirmation-email__text"><span class="b-text">'+(null==(a=t("common.confirm_email_for_support"))?"":a)+"</span><br/></div>"+(null==(a=JST["b-button"]({
attr:{className:"b-confirmation-email__confirm-btn l-margin_bottom-small"},size:"medium",text:t("common.send_link_to_email")}))?"":a)+"</div>")}},{attr:{
className:"b-confirmation-email__window"},overlay:"1"}),n.join("")},this.JST=this.JST||{},this.JST["b-discount-flag"]=function f(e){var n=[],t={},o,a=e||{};
return block="b-discount-flag",n.push("<span"+jade.cls([block,a.add_class,a.css_style?""+block+"_style_css":"",a.flag_size?""+block+"_size_"+a.flag_size:""],[!0,!0,!0,!0])+"><span"+jade.cls([""+block+"__content"],[!0])+">"),
a.percent?n.push("-"+jade.escape(null==(o=a.percent)?"":o)+"%"):n.push(jade.escape(null==(o=a.content)?"":o)),n.push("</span></span>"),n.join("")},this.JST["b-select"]=function u(e){
function n(){return styles=r.styles||{},str="",function(){var e=styles;if("number"==typeof e.length)for(var n=0,t=e.length;t>n;n++){var o=e[n];str+=" "+block+"_"+n.replace("_","-")+"_"+o;
}else{var t=0;for(var n in e){t++;var o=e[n];str+=" "+block+"_"+n.replace("_","-")+"_"+o}}}.call(this),str}function t(e,n){var t="";for(var o in e)t+=" "+n+"_"+o.replace(/\_/g,"-")+"_"+e[o];
return t}var o=[],a={},i,r=e||{};return block="b-select",a.formatOption=i=function(e){var n=this&&this.block,t=this&&this.attributes||{};o.push('<div class="b-select__title">'+(null==(i=e.title||e.attr.value)?"":i)),
e.discount&&o.push(null==(i=JST["b-discount-flag"]({css_style:1,flag_size:"small",percent:e.discount}))?"":i),e.icon&&o.push("<span"+jade.cls([e.icon],[!0])+"></span>"),
o.push('</div><div class="b-select__text">'+(null==(i=e.text||e.data.text)?"":i)),e.price&&(o.push('<div class="b-select__price">'+(null==(i=e.price)?"":i)),
e.price_old&&o.push('<span class="b-select__price-old">'+(null==(i=e.price_old)?"":i)+"</span>"),o.push("</div>")),o.push("</div>")},a.formatManualInput=i=function(e){
var n=this&&this.block,t=this&&this.attributes||{};o.push('<input type="text"'+jade.attr("name",r.attr.name,!0,!1)+jade.attr("placeholder",e.placeholder,!0,!1)+' autocomplete="off"'+jade.cls(["b-select__manual-input b-input",r.isRequired?" required":""],[!0,!0])+"/>");
},r.selected=r.options[0],r.attr=r.attr||{},r.current=r.current||{},r.current.data=r.current.data||{},r.current.styles=r.current.styles||{},r.list=r.list||{},
r.label=r.label||{},function(){var e=r.options;if("number"==typeof e.length)for(var n=0,t=e.length;t>n;n++){var o=e[n];o.data=o.data||{},o.attr=o.attr||{},
o.discount&&(discount_flag=JST["b-discount-flag"]({css_style:1,flag_size:"medium"==r.current.styles.font_size?"":"small",content:o.discount+"%"}),o.data.title=(o.data.title||o.title||o.attr.value)+discount_flag),
o.attr.selected&&(r.selected=o),data={"data-value":o.attr.value},function(){var e=o.data;if("number"==typeof e.length)for(var n=0,t=e.length;t>n;n++){var a=e[n];
data["data-"+n]=a}else{var t=0;for(var n in e){t++;var a=e[n];data["data-"+n]=a}}}.call(this),r.options[n].data=data}else{var t=0;for(var n in e){t++;var o=e[n];
o.data=o.data||{},o.attr=o.attr||{},o.discount&&(discount_flag=JST["b-discount-flag"]({css_style:1,flag_size:"medium"==r.current.styles.font_size?"":"small",
content:o.discount+"%"}),o.data.title=(o.data.title||o.title||o.attr.value)+discount_flag),o.attr.selected&&(r.selected=o),data={"data-value":o.attr.value
},function(){var e=o.data;if("number"==typeof e.length)for(var n=0,t=e.length;t>n;n++){var a=e[n];data["data-"+n]=a}else{var t=0;for(var n in e){t++;var a=e[n];
data["data-"+n]=a}}}.call(this),r.options[n].data=data}}}.call(this),o.push("<div"+jade.attr("data-size",r.select_size,!0,!1)+jade.attr("data-autowidth",r.autowidth,!0,!1)+jade.cls([""+block+t(r.styles,block),r.attr.disabled?""+block+"_state_disabled":"",r.attr["class"]],[!0,!0,!0])+">"),
r.label&&r.label.title&&o.push("<label"+jade.cls([""+block+"__label",r.label["class"]],[!0,!0])+">"+(null==(i=r.label.title)?"":i)+"</label>"),o.push("<div"+jade.cls([""+block+"__wrapper"],[!0])+"><div"+jade.cls([""+block+"__current"+t(r.current.styles,""+block+"__current"),r.current["class"]],[!0,!0])+">"),
r.manualInput?a.formatManualInput(r.manualInput):a.formatOption(r.current.title?r.current:r.selected),o.push("</div><div"+jade.cls([""+block+"__list"],[!0])+">"),
function(){var e=r.options;if("number"==typeof e.length)for(var n=0,t=e.length;t>n;n++){var d=e[n];o.push("<div"+jade.attrs(jade.merge([{"class":(i=[!0,!0,!0],
jade.joinClasses([""+block+"__list-item",d.attr.selected?""+block+"__list-item_state_active":"",d.attr.disabled?""+block+"__list-item_state_disabled":""].map(jade.joinClasses).map(function(e,n){
return i[n]?jade.escape(e):e})))},d.data]),!1)+">"),a.formatOption(d),o.push("</div>")}else{var t=0;for(var n in e){t++;var d=e[n];o.push("<div"+jade.attrs(jade.merge([{
"class":(i=[!0,!0,!0],jade.joinClasses([""+block+"__list-item",d.attr.selected?""+block+"__list-item_state_active":"",d.attr.disabled?""+block+"__list-item_state_disabled":""].map(jade.joinClasses).map(function(e,n){
return i[n]?jade.escape(e):e})))},d.data]),!1)+">"),a.formatOption(d),o.push("</div>")}}}.call(this),o.push("</div>"),delete r.attr["class"],delete r.attr.size,
o.push("<select"+jade.attrs(jade.merge([{"class":(i=[!0],jade.joinClasses([""+block+"__select"+(r.isRequired?" required":"")].map(jade.joinClasses).map(function(e,n){
return i[n]?jade.escape(e):e})))},r.attr]),!1)+">"),function(){var e=r.options;if("number"==typeof e.length)for(var n=0,t=e.length;t>n;n++){var a=e[n];o.push("<option"+jade.attr("value",a.attr.value,!0,!1)+jade.attr("selected",a.attr.selected||!1,!0,!1)+jade.attr("disabled",a.attr.disabled||!1,!0,!1)+">"+(null==(i=a.title||a.attr.value)?"":i)+"</option>");
}else{var t=0;for(var n in e){t++;var a=e[n];o.push("<option"+jade.attr("value",a.attr.value,!0,!1)+jade.attr("selected",a.attr.selected||!1,!0,!1)+jade.attr("disabled",a.attr.disabled||!1,!0,!1)+">"+(null==(i=a.title||a.attr.value)?"":i)+"</option>");
}}}.call(this),o.push("</select></div>"),r.error&&o.push("<div"+jade.cls([""+block+"__error"],[!0])+">"+(null==(i=r.error)?"":i)+"</div>"),o.push("</div>"),
o.join("")};