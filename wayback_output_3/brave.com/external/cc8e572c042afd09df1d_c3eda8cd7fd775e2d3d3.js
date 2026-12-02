"use strict";if(!Array.prototype.includes){Array.prototype.includes=function(search,start){"use strict";if(search instanceof RegExp){throw TypeError("first argument must not be a RegExp");}
if(start===undefined){start=0;}
return this.indexOf(search,start)!==-1;};}
if(!Array.from){Array.from=function arrayFrom(data){return Array.prototype.slice.call(data);};}
function forEach(list,cb){for(var i=0;i<list.length;i++){cb(list[i],i);}}
function find(list,cb){for(var i=0;i<list.length;i++){if(cb(list[i])){return list[i];}}
return null;}
if(!Object.values){var reduce=Function.bind.call(Function.call,Array.prototype.reduce);var isEnumerable=Function.bind.call(Function.call,Object.prototype.propertyIsEnumerable);var concat=Function.bind.call(Function.call,Array.prototype.concat);var keys=function keys(target){return Object.getOwnPropertyNames(target);};Object.values=function values(O){return reduce(keys(O),function(v,k){return concat(v,typeof k==="string"&&isEnumerable(O,k)?[O[k]]:[]);},[]);};}