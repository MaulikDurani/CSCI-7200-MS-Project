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
var e=b[d];c.push(e.match(/^xn--/)?punycode.decode(e.slice(4)):e)}return c.join(".")}};Site.Analytics.Ecommerce.print=function(a,b){if("addImpression"==a||!a)for(var c in Site.Analytics.Ecommerce.addImpression)ga("ec:addImpression",Site.Analytics.Ecommerce.addImpression[c]);
if("addProduct"==a||!a)for(var c in Site.Analytics.Ecommerce.addProduct)ga("ec:addProduct",Site.Analytics.Ecommerce.addProduct[c]);ga("ec:setAction",b||"detail");
},Site.Analytics.Ecommerce.process=function(a,b){var c=Site.Analytics.Ecommerce.convertJSON(a.data),d=c.id+"_"+b;return a.addImpression&&!Site.Analytics.Ecommerce.addImpression[d]&&(Site.Analytics.Ecommerce.addImpression[d]=c),
a.addProduct&&!Site.Analytics.Ecommerce.addProduct[d]&&(Site.Analytics.Ecommerce.addProduct[d]=c),d},Site.Analytics.Ecommerce.convertJSON=function(a){if(a){
var b=a.subtype.replace(/\-/g,"");if(a.dname){var c=a.dname.replace(/\./g,"");a.tld.match(/[а-яё]/i)&&(c=punycode.ToASCII(c))}var d="P"+a.id+"-"+a.position;
(a.servtype||"prepay"!==a.servtype)&&(d=a.servtype,b&&(d=d+"-"+b),"domain"==a.servtype&&(d=d+"-"+c));var e={id:d,category:a.servtype,brand:Site.User.IsReseller?"partner":"regru",
position:a.position};return a.name&&(e.name=a.name),a.subtype&&(e.variant=a.subtype),"domain"==a.servtype?e.variant=a.tld:"srv_ssl_certificate"==a.servtype&&(e.variant=a.extparams.provider),
a.price&&(e.price=a.price),a.quantity&&(e.quantity=a.quantity),a.list&&(e.list=a.list),a.coupon&&(e.coupon=a.coupon),e}};