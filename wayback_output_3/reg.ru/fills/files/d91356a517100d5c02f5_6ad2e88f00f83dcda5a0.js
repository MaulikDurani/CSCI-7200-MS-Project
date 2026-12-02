var punycode=new function e(){function e(e){return 10>e-48?e-22:26>e-65?e-65:26>e-97?e-97:d}function n(e,n){return e+22+75*(26>e)-((0!=n)<<5)}function t(e,n,t){
var o;for(e=t?Math.floor(e/s):e>>1,e+=Math.floor(e/n),o=0;e>(d-c)*l>>1;o+=d)e=Math.floor(e/(d-c));return Math.floor(o+(d-c+1)*e/(e+f))}function o(e,n){
return e-=(26>e-97)<<5,e+((!n&&26>e-65)<<5)}this.utf16={decode:function(e){for(var n=[],t=0,o=e.length,a,i;o>t;){if(a=e.charCodeAt(t++),55296===(63488&a)){
if(i=e.charCodeAt(t++),55296!==(64512&a)||56320!==(64512&i))throw new RangeError("UTF-16(decode): Illegal UTF-16 sequence");a=((1023&a)<<10)+(1023&i)+65536;
}n.push(a)}return n},encode:function(e){for(var n=[],t=0,o=e.length,a;o>t;){if(a=e[t++],55296===(63488&a))throw new RangeError("UTF-16(encode): Illegal UTF-16 value");
a>65535&&(a-=65536,n.push(String.fromCharCode(a>>>10&1023|55296)),a=56320|1023&a),n.push(String.fromCharCode(a))}return n.join("")}};var a=128,i=72,r="-",d=36,s=700,c=1,l=26,f=38,u=2147483647;
this.decode=function(n,o){var s=[],f=[],m=n.length,A,g,h,w,p,v,S,y,E,N,B,C,I;for(A=a,h=0,w=i,p=n.lastIndexOf(r),0>p&&(p=0),v=0;p>v;++v){if(o&&(f[s.length]=n.charCodeAt(v)-65<26),
n.charCodeAt(v)>=128)throw new RangeError("Illegal input >= 0x80");s.push(n.charCodeAt(v))}for(S=p>0?p+1:0;m>S;){for(y=h,E=1,N=d;;N+=d){if(S>=m)throw RangeError("punycode_bad_input(1)");
if(B=e(n.charCodeAt(S++)),B>=d)throw RangeError("punycode_bad_input(2)");if(B>Math.floor((u-h)/E))throw RangeError("punycode_overflow(1)");if(h+=B*E,C=w>=N?c:N>=w+l?l:N-w,
C>B)break;if(E>Math.floor(u/(d-C)))throw RangeError("punycode_overflow(2)");E*=d-C}if(g=s.length+1,w=t(h-y,g,0===y),Math.floor(h/g)>u-A)throw RangeError("punycode_overflow(3)");
A+=Math.floor(h/g),h%=g,o&&f.splice(h,0,n.charCodeAt(S-1)-65<26),s.splice(h,0,A),h++}if(o)for(h=0,I=s.length;I>h;h++)f[h]&&(s[h]=String.fromCharCode(s[h]).toUpperCase().charCodeAt(0));
return this.utf16.encode(s)},this.encode=function(e,s){var f,m,A,g,h,w,p,v,S,y,E,N;s&&(N=this.utf16.decode(e)),e=this.utf16.decode(e.toLowerCase());var B=e.length;
if(s)for(w=0;B>w;w++)N[w]=e[w]!=N[w];var C=[];for(f=a,m=0,h=i,w=0;B>w;++w)e[w]<128&&C.push(String.fromCharCode(N?o(e[w],N[w]):e[w]));for(A=g=C.length,g>0&&C.push(r);B>A;){
for(p=u,w=0;B>w;++w)E=e[w],E>=f&&p>E&&(p=E);if(p-f>Math.floor((u-m)/(A+1)))throw RangeError("punycode_overflow (1)");for(m+=(p-f)*(A+1),f=p,w=0;B>w;++w){
if(E=e[w],f>E&&++m>u)return Error("punycode_overflow(2)");if(E==f){for(v=m,S=d;y=h>=S?c:S>=h+l?l:S-h,!(y>v);S+=d)C.push(String.fromCharCode(n(y+(v-y)%(d-y),0))),
v=Math.floor((v-y)/(d-y));C.push(String.fromCharCode(n(v,s&&N[w]?1:0))),h=t(m,A+1,A==g),m=0,++A}}++m,++f}return C.join("")},this.ToASCII=function(e){for(var n=e.split("."),t=[],o=0;o<n.length;++o){
var a=n[o];t.push(a.match(/[^A-Za-z0-9-]/)?"xn--"+punycode.encode(a):a)}return t.join(".")},this.ToUnicode=function(e){for(var n=e.split("."),t=[],o=0;o<n.length;++o){
var a=n[o];t.push(a.match(/^xn--/)?punycode.decode(a.slice(4)):a)}return t.join(".")}};(function(){var e=function(e,n){return function(){return e.apply(n,arguments);
}};!function(window){"use strict";return window.Storage=function(){function n(n){this.gc=e(this.gc,this),this.remove=e(this.remove,this),this.set=e(this.set,this),
this.get=e(this.get,this),this._setStorageObject=e(this._setStorageObject,this),this._checkAvailability=e(this._checkAvailability,this);var t;t=Object.assign({},this.defaults,n),
this._avail=this._checkAvailability(t.storageType),this._avail&&(this._prefix=t.prefix,this._ttl=Math.ceil(t.ttl),this._setStorageObject(t.storageType));
}return n.prototype.defaults={storageType:"local",ttl:-1,prefix:"_cache_"},n.prototype._oStorage=!1,n.prototype._jsonEncode=Object.toJSON||window.JSON&&(JSON.encode||JSON.stringify),
n.prototype._jsonDecode=window.JSON&&(JSON.decode||JSON.parse)||function(e){return String(e).evalJSON()},n.prototype._avail=!1,n.prototype._prefix="",n.prototype._ttl=null,
n.prototype._checkAvailability=function(e){var n,t,o;o=e+"Storage";try{return 0!==this._ttl&&"undefined"!=typeof window[o]&&null!==window[o]&&"undefined"!=typeof this._jsonEncode&&"undefined"!=typeof this._jsonDecode;
}catch(t){return n=t,!1}},n.prototype._setStorageObject=function(e){var n,t,o;try{if(o=new Date,o=o.toString(),this._oStorage=window[e+"Storage"],this._oStorage.setItem(o,o),
this._oStorage.getItem(o)!==o)return this._avail=!1}catch(t){return n=t,this.gc(),this._avail=!1}},n.prototype.get=function(e){var n,t;if(!this._avail)return null;
if(e=this._prefix+e,n=this._oStorage.getItem(e),t=n?this._jsonDecode(n):void 0){if(-1===this._ttl)return t;if((new Date).getTime()<=t.__expires)return delete t.__expires,
t;this._oStorage.removeItem(e)}return null},n.prototype.set=function(e,n){var t,o;if(!this._avail)return null;if("object"!=typeof n)throw new Error("Object expected");
e=this._prefix+e;try{return this._ttl>0&&(n.__expires=(new Date).getTime()+1e3*this._ttl),this._oStorage.setItem(e,this._jsonEncode(n))}catch(o){return t=o,
this.gc()}},n.prototype.remove=function(e){return this._avail?(e=this._prefix+e,this._oStorage.removeItem(e)):null},n.prototype.gc=function(){var e,n,t,o;
if(!this._avail)return null;n=new RegExp(this._prefix),t=[];for(e in this._oStorage)n.test(e)&&(o=this._jsonDecode(this._oStorage.getItem(e)),null!=o&&(new Date).getTime()>o.__expires?t.push(this._oStorage.removeItem(e)):t.push(void 0));
return t},n}()}(window)}).call(this),function(){"use strict";if(Object.assign&&Object.preventExtensions){var e=function(){var e=Object.preventExtensions({
1:2});try{Object.assign(e,"xy")}catch(n){return"y"===e[1]}}();e&&delete Object.assign}if(!Object.assign){var n=Object.keys,t=Object.defineProperty,o=function(e){
return"undefined"!=typeof e&&null!==e},a="function"==typeof Symbol&&"symbol"==typeof Symbol(),i=Object.prototype.propertyIsEnumerable,r=function(e){return function n(t){
return i.call(e,t)}},d=function s(e,t){if(!o(e))throw new TypeError("target must be an object");var i=Object(e),d,s,c,l;for(d=1;d<arguments.length;++d)for(s=Object(arguments[d]),
l=n(s),a&&Object.getOwnPropertySymbols&&l.push.apply(l,Object.getOwnPropertySymbols(s).filter(r(s))),c=0;c<l.length;++c)i[l[c]]=s[l[c]];return i};t(Object,"assign",{
value:d,configurable:!0,enumerable:!1,writable:!0})}}(),function(){window.Site=window.Site||{},Site.namespace=function(e){var n=e.split("."),t=n.length-1,o=window,a;
for(arguments.length>1&&console.warn("Внимание! Формат Site.namespace(path, value); не актуален.\nИспользуйте Site.namespace(path); для объявления неймспейса!"),
a=0;t>=a;a++)o[n[a]]||(o[n[a]]={}),o=o[n[a]]}}(),Site.Analytics.Ecommerce={addImpression:{},addProduct:{},clearStorage:function(){var e=new Storage({prefix:"ecommerce_"
});e.remove("addImpression"),e.remove("addProduct")},send:function(e,n,t,o){var a=n||"detail",i;if("addImpression"==e||"all"==e)for(i in this.addImpression)ga("ec:addImpression",this.addImpression[i]);
if("addProduct"==e||"all"==e)for(i in this.addProduct)ga("ec:addProduct",this.addProduct[i]);t?ga("ec:setAction",a,t):ga("ec:setAction",a),o&&ga("send","event","eec",a,t),
this.clearStorage()},process:function(e,n){var t=this._format(e.data),o=t.id+"_"+n;return e.addImpression&&!this.addImpression[o]&&(this.addImpression[o]=t),
e.addProduct&&!this.addProduct[o]&&(this.addProduct[o]=t),o},_format:function(e){var n,t,o;return e?(n=e.subtype.replace(/\-/g,""),e.dname&&(e.dname=e.dname.replace(/\./g,""),
e.tld.match(/[а-яё]/i)&&(e.dname=punycode.ToASCII(e.dname))),t="P"+e.id+"-"+e.position,(e.servtype||"prepay"!==e.servtype)&&(t=e.servtype,n&&(t=t+"-"+n),
"domain"==e.servtype&&(t=t+"-"+e.dname)),o={id:t,category:e.servtype,brand:Site.User.IsReseller?"partner":"regru"},e.position&&(o.position=e.position),
e.name&&(o.name=e.name),e.subtype&&(o.variant=e.subtype),"domain"==e.servtype?o.variant=e.tld:"srv_ssl_certificate"==e.servtype&&(o.variant=e.extparams.provider),
e.price&&(o.price=e.price),e.quantity&&(o.quantity=e.quantity),e.list&&(o.list=e.list),e.coupon&&(o.coupon=e.coupon),o):void 0}},Site.namespace("Site.App.CpaPartners.APRT"),
function(){function e(){window.APRT_DATA={pageType:0}}var n="reg";e.prototype.exec=function(){!function(e,t){try{var o="getElementsByTagName",a="readyState";
if("interactive"!==t[a]&&"complete"!==t[a]){var i=arguments.callee;return setTimeout(function(){i(e,t)},100)}var r=t.createElement("script");r.type="text/javascript",
r.async=r.defer=!0,r.src="//aprtx.com/code/"+n+"/";var d=t[o]("body")[0]||t[o]("head")[0];d&&d.appendChild(r)}catch(s){e.console&&e.console.log(s)}}(window,document);
},e.prototype.sendAprt=function(e){window.APRT_SEND=window.APRT_SEND||function(){},window.APRT_SEND(e)},e.prototype.setData=function(e){window.APRT_DATA=window.APRT_DATA||{},
Object.assign(window.APRT_DATA,e)},e.prototype.getData=function(){return window.APRT_DATA};var t=null;Site.App.CpaPartners.APRT={getInstance:function(){
return t||(t=new e),t}}}();