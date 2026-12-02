var punycode=new function a(){function a(a){return 10>a-48?a-22:26>a-65?a-65:26>a-97?a-97:h}function b(a,b){return a+22+75*(26>a)-((0!=b)<<5)}function c(a,b,c){
var d;for(a=c?Math.floor(a/i):a>>1,a+=Math.floor(a/b),d=0;a>(h-j)*k>>1;d+=h)a=Math.floor(a/(h-j));return Math.floor(d+(h-j+1)*a/(a+l))}function d(a,b){
return a-=(26>a-97)<<5,a+((!b&&26>a-65)<<5)}this.utf16={decode:function(a){for(var b=[],c=0,d=a.length,e,f;d>c;){if(e=a.charCodeAt(c++),55296===(63488&e)){
if(f=a.charCodeAt(c++),55296!==(64512&e)||56320!==(64512&f))throw new RangeError("UTF-16(decode): Illegal UTF-16 sequence");e=((1023&e)<<10)+(1023&f)+65536;
}b.push(e)}return b},encode:function(a){for(var b=[],c=0,d=a.length,e;d>c;){if(e=a[c++],55296===(63488&e))throw new RangeError("UTF-16(encode): Illegal UTF-16 value");
e>65535&&(e-=65536,b.push(String.fromCharCode(e>>>10&1023|55296)),e=56320|1023&e),b.push(String.fromCharCode(e))}return b.join("")}};var e=128,f=72,g="-",h=36,i=700,j=1,k=26,l=38,m=2147483647;
this.decode=function(b,d){var i=[],l=[],n=b.length,o,p,q,r,s,t,u,v,w,x,y,z,A;for(o=e,q=0,r=f,s=b.lastIndexOf(g),0>s&&(s=0),t=0;s>t;++t){if(d&&(l[i.length]=b.charCodeAt(t)-65<26),
b.charCodeAt(t)>=128)throw new RangeError("Illegal input >= 0x80");i.push(b.charCodeAt(t))}for(u=s>0?s+1:0;n>u;){for(v=q,w=1,x=h;;x+=h){if(u>=n)throw RangeError("punycode_bad_input(1)");
if(y=a(b.charCodeAt(u++)),y>=h)throw RangeError("punycode_bad_input(2)");if(y>Math.floor((m-q)/w))throw RangeError("punycode_overflow(1)");if(q+=y*w,z=r>=x?j:x>=r+k?k:x-r,
z>y)break;if(w>Math.floor(m/(h-z)))throw RangeError("punycode_overflow(2)");w*=h-z}if(p=i.length+1,r=c(q-v,p,0===v),Math.floor(q/p)>m-o)throw RangeError("punycode_overflow(3)");
o+=Math.floor(q/p),q%=p,d&&l.splice(q,0,b.charCodeAt(u-1)-65<26),i.splice(q,0,o),q++}if(d)for(q=0,A=i.length;A>q;q++)l[q]&&(i[q]=String.fromCharCode(i[q]).toUpperCase().charCodeAt(0));
return this.utf16.encode(i)},this.encode=function(a,i){var l,n,o,p,q,r,s,t,u,v,w,x;i&&(x=this.utf16.decode(a)),a=this.utf16.decode(a.toLowerCase());var y=a.length;
if(i)for(r=0;y>r;r++)x[r]=a[r]!=x[r];var z=[];for(l=e,n=0,q=f,r=0;y>r;++r)a[r]<128&&z.push(String.fromCharCode(x?d(a[r],x[r]):a[r]));for(o=p=z.length,p>0&&z.push(g);y>o;){
for(s=m,r=0;y>r;++r)w=a[r],w>=l&&s>w&&(s=w);if(s-l>Math.floor((m-n)/(o+1)))throw RangeError("punycode_overflow (1)");for(n+=(s-l)*(o+1),l=s,r=0;y>r;++r){
if(w=a[r],l>w&&++n>m)return Error("punycode_overflow(2)");if(w==l){for(t=n,u=h;v=q>=u?j:u>=q+k?k:u-q,!(v>t);u+=h)z.push(String.fromCharCode(b(v+(t-v)%(h-v),0))),
t=Math.floor((t-v)/(h-v));z.push(String.fromCharCode(b(t,i&&x[r]?1:0))),q=c(n,o+1,o==p),n=0,++o}}++n,++l}return z.join("")},this.ToASCII=function(a){for(var b=a.split("."),c=[],d=0;d<b.length;++d){
var e=b[d];c.push(e.match(/[^A-Za-z0-9-]/)?"xn--"+punycode.encode(e):e)}return c.join(".")},this.ToUnicode=function(a){for(var b=a.split("."),c=[],d=0;d<b.length;++d){
var e=b[d];c.push(e.match(/^xn--/)?punycode.decode(e.slice(4)):e)}return c.join(".")}};(function(){var a=function(a,b){return function(){return a.apply(b,arguments);
}};!function(window){"use strict";return window.Storage=function(){function b(b){this.gc=a(this.gc,this),this.remove=a(this.remove,this),this.set=a(this.set,this),
this.get=a(this.get,this),this._setStorageObject=a(this._setStorageObject,this),this._checkAvailability=a(this._checkAvailability,this);var c;c=Object.assign({},this.defaults,b),
this._avail=this._checkAvailability(c.storageType),this._avail&&(this._prefix=c.prefix,this._ttl=Math.ceil(c.ttl),this._setStorageObject(c.storageType));
}return b.prototype.defaults={storageType:"local",ttl:-1,prefix:"_cache_"},b.prototype._oStorage=!1,b.prototype._jsonEncode=Object.toJSON||window.JSON&&(JSON.encode||JSON.stringify),
b.prototype._jsonDecode=window.JSON&&(JSON.decode||JSON.parse)||function(a){return String(a).evalJSON()},b.prototype._avail=!1,b.prototype._prefix="",b.prototype._ttl=null,
b.prototype._checkAvailability=function(a){var b,c,d;d=a+"Storage";try{return 0!==this._ttl&&"undefined"!=typeof window[d]&&null!==window[d]&&"undefined"!=typeof this._jsonEncode&&"undefined"!=typeof this._jsonDecode;
}catch(c){return b=c,!1}},b.prototype._setStorageObject=function(a){var b,c,d;try{if(d=new Date,d=d.toString(),this._oStorage=window[a+"Storage"],this._oStorage.setItem(d,d),
this._oStorage.getItem(d)!==d)return this._avail=!1}catch(c){return b=c,this.gc(),this._avail=!1}},b.prototype.get=function(a){var b,c;if(!this._avail)return null;
if(a=this._prefix+a,b=this._oStorage.getItem(a),c=b?this._jsonDecode(b):void 0){if(-1===this._ttl)return c;if((new Date).getTime()<=c.__expires)return delete c.__expires,
c;this._oStorage.removeItem(a)}return null},b.prototype.set=function(a,b){var c,d;if(!this._avail)return null;if("object"!=typeof b)throw new Error("Object expected");
a=this._prefix+a;try{return this._ttl>0&&(b.__expires=(new Date).getTime()+1e3*this._ttl),this._oStorage.setItem(a,this._jsonEncode(b))}catch(d){return c=d,
this.gc()}},b.prototype.remove=function(a){return this._avail?(a=this._prefix+a,this._oStorage.removeItem(a)):null},b.prototype.gc=function(){var a,b,c,d;
if(!this._avail)return null;b=new RegExp(this._prefix),c=[];for(a in this._oStorage)b.test(a)&&(d=this._jsonDecode(this._oStorage.getItem(a)),null!=d&&(new Date).getTime()>d.__expires?c.push(this._oStorage.removeItem(a)):c.push(void 0));
return c},b}()}(window)}).call(this),function(){"use strict";if(Object.assign&&Object.preventExtensions){var a=function(){var a=Object.preventExtensions({
1:2});try{Object.assign(a,"xy")}catch(b){return"y"===a[1]}}();a&&delete Object.assign}if(!Object.assign){var b=Object.keys,c=Object.defineProperty,d=function(a){
return"undefined"!=typeof a&&null!==a},e="function"==typeof Symbol&&"symbol"==typeof Symbol(),f=Object.prototype.propertyIsEnumerable,g=function(a){return function b(c){
return f.call(a,c)}},h=function i(a,c){if(!d(a))throw new TypeError("target must be an object");var f=Object(a),h,i,j,k;for(h=1;h<arguments.length;++h)for(i=Object(arguments[h]),
k=b(i),e&&Object.getOwnPropertySymbols&&k.push.apply(k,Object.getOwnPropertySymbols(i).filter(g(i))),j=0;j<k.length;++j)f[k[j]]=i[k[j]];return f};c(Object,"assign",{
value:h,configurable:!0,enumerable:!1,writable:!0})}}(),function(){window.Site=window.Site||{},Site.namespace=function(a){var b=a.split("."),c=b.length-1,d=window,e;
for(arguments.length>1&&console.warn("Внимание! Формат Site.namespace(path, value); не актуален.\nИспользуйте Site.namespace(path); для объявления неймспейса!"),
e=0;c>=e;e++)d[b[e]]||(d[b[e]]={}),d=d[b[e]]}}(),Site.Analytics.Ecommerce={addImpression:{},addProduct:{},clearStorage:function(){var a=new Storage({prefix:"ecommerce_"
});a.remove("addImpression"),a.remove("addProduct")},send:function(a,b,c,d){var e=b||"detail",f;if("addImpression"==a||"all"==a)for(f in this.addImpression)ga("ec:addImpression",this.addImpression[f]);
if("addProduct"==a||"all"==a)for(f in this.addProduct)ga("ec:addProduct",this.addProduct[f]);c?ga("ec:setAction",e,c):ga("ec:setAction",e),d&&ga("send","event","eec",e,c),
this.clearStorage()},process:function(a,b){var c=this._format(a.data),d=c.id+"_"+b;return a.addImpression&&!this.addImpression[d]&&(this.addImpression[d]=c),
a.addProduct&&!this.addProduct[d]&&(this.addProduct[d]=c),d},_format:function(a){var b,c,d;return a?(b=a.subtype.replace(/\-/g,""),a.dname&&(a.dname=a.dname.replace(/\./g,""),
a.tld.match(/[а-яё]/i)&&(a.dname=punycode.ToASCII(a.dname))),c="P"+a.id+"-"+a.position,(a.servtype||"prepay"!==a.servtype)&&(c=a.servtype,b&&(c=c+"-"+b),
"domain"==a.servtype&&(c=c+"-"+a.dname)),d={id:c,category:a.servtype,brand:Site.User.IsReseller?"partner":"regru"},a.position&&(d.position=a.position),
a.name&&(d.name=a.name),a.subtype&&(d.variant=a.subtype),"domain"==a.servtype?d.variant=a.tld:"srv_ssl_certificate"==a.servtype&&(d.variant=a.extparams.provider),
a.price&&(d.price=a.price),a.quantity&&(d.quantity=a.quantity),a.list&&(d.list=a.list),a.coupon&&(d.coupon=a.coupon),d):void 0}},Site.namespace("Site.App.CpaPartners.APRT"),
function(){function a(){window.APRT_DATA={pageType:0}}var b="reg";a.prototype.exec=function(){!function(a,c){try{var d="getElementsByTagName",e="readyState";
if("interactive"!==c[e]&&"complete"!==c[e]){var f=arguments.callee;return setTimeout(function(){f(a,c)},100)}var g=c.createElement("script");g.type="text/javascript",
g.async=g.defer=!0,g.src="//aprtx.com/code/"+b+"/";var h=c[d]("body")[0]||c[d]("head")[0];h&&h.appendChild(g)}catch(i){a.console&&a.console.log(i)}}(window,document);
},a.prototype.sendAprt=function(a){window.APRT_SEND(a)},a.prototype.setData=function(a){Object.assign(window.APRT_DATA,a)},a.prototype.getData=function(){
return window.APRT_DATA};var c=null;Site.App.CpaPartners.APRT={getInstance:function(){return c||(c=new a),c}}}();