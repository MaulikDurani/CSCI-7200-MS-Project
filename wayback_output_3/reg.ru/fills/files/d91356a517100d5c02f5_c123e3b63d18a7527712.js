window.Modernizr=function(window,a,b){function c(a){q.cssText=a}function d(a,b){return c(u.join(a+";")+(b||""))}function e(a,b){return typeof a===b}function f(a,b){
return!!~(""+a).indexOf(b)}function g(a,c){for(var d in a){var e=a[d];if(!f(e,"-")&&q[e]!==b)return"pfx"!=c||e}return!1}function h(a,c,d){for(var f in a){
var g=c[a[f]];if(g!==b)return d===!1?a[f]:e(g,"function")?g.bind(d||c):g}return!1}function i(a,b,c){var d=a.charAt(0).toUpperCase()+a.slice(1),f=(a+" "+w.join(d+" ")+d).split(" ");
return e(b,"string")||e(b,"undefined")?g(f,b):(f=(a+" "+x.join(d+" ")+d).split(" "),h(f,b,c))}function j(){l.input=function(b){for(var c=0,d=b.length;c<d;c++)A[b[c]]=!!(b[c]in r);
return A.list&&(A.list=!(!a.createElement("datalist")||!window.HTMLDataListElement)),A}("autocomplete autofocus list placeholder max min multiple pattern required step".split(" ")),
l.inputtypes=function(c){for(var d=0,e,f,g,h=c.length;d<h;d++)r.setAttribute("type",f=c[d]),e="text"!==r.type,e&&(r.value=s,r.style.cssText="position:absolute;visibility:hidden;",
/^range$/.test(f)&&r.style.WebkitAppearance!==b?(n.appendChild(r),g=a.defaultView,e=g.getComputedStyle&&"textfield"!==g.getComputedStyle(r,null).WebkitAppearance&&0!==r.offsetHeight,
n.removeChild(r)):/^(search|tel)$/.test(f)||(e=/^(url|email)$/.test(f)?r.checkValidity&&r.checkValidity()===!1:r.value!=s)),z[c[d]]=!!e;return z}("search tel url email datetime date month week time datetime-local number range color".split(" "));
}var k="2.8.2",l={},m=!0,n=a.documentElement,o="modernizr",p=a.createElement(o),q=p.style,r=a.createElement("input"),s=":)",t={}.toString,u=" -webkit- -moz- -o- -ms- ".split(" "),v="Webkit Moz O ms",w=v.split(" "),x=v.toLowerCase().split(" "),y={},z={},A={},B=[],C=B.slice,D,E=function(b,c,d,e){
var f,g,h,i,j=a.createElement("div"),k=a.body,l=k||a.createElement("body");if(parseInt(d,10))for(;d--;)h=a.createElement("div"),h.id=e?e[d]:o+(d+1),j.appendChild(h);
return f=["&#173;",'<style id="s',o,'">',b,"</style>"].join(""),j.id=o,(k?j:l).innerHTML+=f,l.appendChild(j),k||(l.style.background="",l.style.overflow="hidden",
i=n.style.overflow,n.style.overflow="hidden",n.appendChild(l)),g=c(j,b),k?j.parentNode.removeChild(j):(l.parentNode.removeChild(l),n.style.overflow=i),
!!g},F=function(a){var b=window.matchMedia||window.msMatchMedia;if(b)return b(a)&&b(a).matches||!1;var c;return E("@media "+a+" { #"+o+" { position: absolute; } }",function(a){
c="absolute"==(window.getComputedStyle?getComputedStyle(a,null):a.currentStyle).position}),c},G={}.hasOwnProperty,H;H=e(G,"undefined")||e(G.call,"undefined")?function(a,b){
return b in a&&e(a.constructor.prototype[b],"undefined")}:function(a,b){return G.call(a,b)},Function.prototype.bind||(Function.prototype.bind=function J(a){
var b=this;if("function"!=typeof b)throw new TypeError;var c=C.call(arguments,1),d=function(){if(this instanceof d){var e=function(){};e.prototype=b.prototype;
var f=new e,g=b.apply(f,c.concat(C.call(arguments)));return Object(g)===g?g:f}return b.apply(a,c.concat(C.call(arguments)))};return d}),y.touch=function(){
var b;return"ontouchstart"in window||window.DocumentTouch&&a instanceof DocumentTouch?b=!0:E(["@media (",u.join("touch-enabled),("),o,")","{#modernizr{top:9px;position:absolute}}"].join(""),function(a){
b=9===a.offsetTop}),b},y.rgba=function(){return c("background-color:rgba(150,255,150,.5)"),f(q.backgroundColor,"rgba")},y.borderradius=function(){return i("borderRadius");
},y.boxshadow=function(){return i("boxShadow")},y.textshadow=function(){return""===a.createElement("div").style.textShadow},y.cssanimations=function(){
return i("animationName")},y.cssgradients=function(){var a="background-image:",b="gradient(linear,left top,right bottom,from(#9f9),to(white));",d="linear-gradient(left top,#9f9, white);";
return c((a+"-webkit- ".split(" ").join(b+a)+u.join(d+a)).slice(0,-a.length)),f(q.backgroundImage,"gradient")},y.csstransforms=function(){return!!i("transform");
},y.csstransforms3d=function(){var a=!!i("perspective");return a&&"webkitPerspective"in n.style&&E("@media (transform-3d),(-webkit-transform-3d){#modernizr{left:9px;position:absolute;height:3px;}}",function(b,c){
a=9===b.offsetLeft&&3===b.offsetHeight}),a},y.csstransitions=function(){return i("transition")};for(var I in y)H(y,I)&&(D=I.toLowerCase(),l[D]=y[I](),B.push((l[D]?"":"no-")+D));
return l.input||j(),l.addTest=function(a,c){if("object"==typeof a)for(var d in a)H(a,d)&&l.addTest(d,a[d]);else{if(a=a.toLowerCase(),l[a]!==b)return l;c="function"==typeof c?c():c,
"undefined"!=typeof m&&m&&(n.className+=" "+(c?"":"no-")+a),l[a]=c}return l},c(""),p=r=null,l._version=k,l._prefixes=u,l._domPrefixes=x,l._cssomPrefixes=w,
l.mq=F,l.testProp=function(a){return g([a])},l.testAllProps=i,l.testStyles=E,n.className=n.className.replace(/(^|\s)no-js(\s|$)/,"$1$2")+(m?" js "+B.join(" "):""),
l}(this,this.document),Modernizr.addTest("boxsizing",function(){return Modernizr.testAllProps("boxSizing")&&(void 0===document.documentMode||document.documentMode>7);
}),Modernizr.addTest("display-table",function(){var a=window.document,b=a.documentElement,c=a.createElement("div"),d=a.createElement("div"),e=a.createElement("div"),f;
return c.style.cssText="display: table",d.style.cssText=e.style.cssText="display: table-cell; padding: 10px",c.appendChild(d),c.appendChild(e),b.insertBefore(c,b.firstChild),
f=d.offsetLeft<e.offsetLeft,b.removeChild(c),f}),Modernizr.addTest("tablerelative",function(){var a="",b,c=!1,d=document.body||function(){return c=!0,document.documentElement.appendChild(document.createElement("body"));
}();a+='<table id="td-rel-test" style="position: absolute; top: 0px; left: 0px; border: 0px none; margin: 0px; background: red;" cellspacing="0" cellpadding="0">',
a+='<tr><td style="position: relative; height: 40px; width: 20px; border: 0px none; margin: 0px; padding: 0px">',a+='<div style="height: 0px; width: 20px; position: absolute; left: 0px; bottom: 0px; border: 0px none; margin: 0px; padding: 0px;"></div></td></tr>',
a+="<tr><td><br /></td></tr></table>",d.innerHTML+=a;var e=document.getElementById("td-rel-test");return b=40===e.getElementsByTagName("div")[0].offsetTop,
c&&document.documentElement.removeChild(d),b}),Modernizr.addTest("bgpositionshorthand",function(){var a=document.createElement("a"),b=a.style,c="right 10px bottom 10px";
return b.cssText="background-position: "+c+";",b.backgroundPosition===c}),Modernizr.addTest("svg",function(){return!!document.createElementNS&&!!document.createElementNS("http://www.w3.org/2000/svg","svg").createSVGRect&&!/Opera/.test(navigator.userAgent);
}),document.addEventListener("DOMContentLoaded",function(){Modernizr.addTest("charRouble",function(){var a,b=document.createElement("div"),c=document.createElement("div"),d=document.createElement("span"),e=document.createElement("span");
return b.className="b-text",c.className="b-text",document.body.appendChild(b),document.body.appendChild(c),d.innerHTML="&#x124ab;",e.innerHTML="&#8381;",
b.appendChild(d),c.appendChild(e),a="offsetWidth"in d&&d.offsetWidth!==e.offsetWidth,b.parentNode.removeChild(b),c.parentNode.removeChild(c),a})},!1),"undefined"==typeof Site&&(Site={
Config:{JS:{ShimsRoot:"/js/",Placeholder:"/js/placeholder.js"}}}),function(){var a=-621987552e5,b="-000001";Function.prototype.bind&&2==[1,2].splice(0).length&&1==[].unshift(0)&&Array.isArray&&Array.prototype.forEach&&Array.prototype.map&&Array.prototype.filter&&Array.prototype.every&&Array.prototype.some&&Array.prototype.reduce&&Array.prototype.reduceRight&&Array.prototype.indexOf&&[0,1].indexOf(1,2)==-1&&Array.prototype.lastIndexOf&&[0,1].lastIndexOf(0,-3)==-1&&Object.keys&&Date.parse&&Date.now&&Number.prototype.toFixed&&"0.000"===8e-5.toFixed(3)&&"0"!==.9.toFixed(0)&&"1.25"===1.255.toFixed(2)&&"1000000000000000128"===(0xde0b6b3a7640080).toFixed(0)&&(!"".substr||"b"==="0b".substr(-1))||document.write('<script src="'+Site.Config.JS.ShimsRoot+'es5-shim.js"></script>');
}();