(function () {
'use strict';

function foo () { console.log('~~foo'); }

function bar () { console.log('~~bar'); }

var testmodule = { foo, bar };

// rollup looks for libraries matching names in node_modules

//
// basic module testing
//
testmodule.foo();
testmodule.bar();

}());
//# sourceMappingURL=build.js.map
