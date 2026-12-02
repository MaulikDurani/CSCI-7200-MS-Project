/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};

/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {

/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId])
/******/ 			return installedModules[moduleId].exports;

/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			exports: {},
/******/ 			id: moduleId,
/******/ 			loaded: false
/******/ 		};

/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);

/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;

/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}


/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;

/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;

/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";

/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(0);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	__webpack_require__(5);

	$(document).ready(function () {
	  $('#homepage .homepage-caret').on('click', function () {
	    $.scrollTo($('.snapchatFooter').offset().top, 400);
	    return false;
	  });

	  $('a.tribeca').on('click', function () {
	    if (typeof ga !== 'undefined') {
	      ga('send', 'event', 'Homepage Link', 'click', 'Tribeca Film Festival');
	    }
	  });
	});

/***/ },
/* 1 */,
/* 2 */,
/* 3 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
		value: true
	});

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	var Navigator = function Navigator() {
		_classCallCheck(this, Navigator);

		// Device
		this.mobile = /iPhone|iPod|iPad|Android|BlackBerry/.test(navigator.userAgent);
		this.apple = /iPhone|iPod|iPad/.test(navigator.userAgent);
		this.google = /Android/.test(navigator.userAgent);

		// Browser
		this.chrome = navigator.userAgent.indexOf('Chrome') > -1;
		this.explorer = navigator.userAgent.indexOf('MSIE') > -1;
		this.firefox = navigator.userAgent.indexOf('Firefox') > -1;
		this.safari = navigator.userAgent.indexOf("Safari") > -1;
		this.opera = navigator.userAgent.toLowerCase().indexOf("op") > -1;
		if (this.chrome && this.safari) this.safari = false;
		if (this.chrome && this.opera) this.chrome = false;
	};

	exports.Navigator = Navigator;
	exports['default'] = new Navigator();

/***/ },
/* 4 */,
/* 5 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	var _get = function get(_x, _x2, _x3) { var _again = true; _function: while (_again) { var object = _x, property = _x2, receiver = _x3; _again = false; if (object === null) object = Function.prototype; var desc = Object.getOwnPropertyDescriptor(object, property); if (desc === undefined) { var parent = Object.getPrototypeOf(object); if (parent === null) { return undefined; } else { _x = parent; _x2 = property; _x3 = receiver; _again = true; desc = parent = undefined; continue _function; } } else if ('value' in desc) { return desc.value; } else { var getter = desc.get; if (getter === undefined) { return undefined; } return getter.call(receiver); } } };

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	function _inherits(subClass, superClass) { if (typeof superClass !== 'function' && superClass !== null) { throw new TypeError('Super expression must either be null or a function, not ' + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

	var _globalClassesViewJsx = __webpack_require__(6);

	var _globalClassesAppstoreJsx = __webpack_require__(7);

	var _globalClassesAppstoreJsx2 = _interopRequireDefault(_globalClassesAppstoreJsx);

	var GlobalFooter = (function (_BaseView) {
		_inherits(GlobalFooter, _BaseView);

		function GlobalFooter() {
			_classCallCheck(this, GlobalFooter);

			_get(Object.getPrototypeOf(GlobalFooter.prototype), 'constructor', this).apply(this, arguments);
		}

		_createClass(GlobalFooter, [{
			key: 'init',
			value: function init() {

				// App Store
				this.AppStore = new _globalClassesAppstoreJsx2['default']({
					actions: this.$('[data-vendor]'),
					source: 'Footer'
				});
			}
		}]);

		return GlobalFooter;
	})(_globalClassesViewJsx.BaseView);

	$(document).ready(function () {
		new GlobalFooter({
			el: '#sc-global-footer'
		});
	});

/***/ },
/* 6 */
/***/ function(module, exports) {

	'use strict';

	Object.defineProperty(exports, '__esModule', {
		value: true
	});

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	var BaseView = (function () {
		_createClass(BaseView, [{
			key: '$',
			value: function $(selector) {
				return this.$el.find(selector);
			}
		}, {
			key: '_setElement',
			value: function _setElement(element) {
				element = element || $('body');
				this.$el = element instanceof $ ? element : $(element);
				this.el = this.$el[0];
			}
		}, {
			key: 'init',
			value: function init() {}
		}]);

		function BaseView(options) {
			_classCallCheck(this, BaseView);

			options = options || {};
			this._setElement(options.el);
			this.init(options);
		}

		return BaseView;
	})();

	exports.BaseView = BaseView;

/***/ },
/* 7 */
/***/ function(module, exports, __webpack_require__) {

	'use strict';
	Object.defineProperty(exports, '__esModule', {
		value: true
	});

	var _createClass = (function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ('value' in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; })();

	function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { 'default': obj }; }

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError('Cannot call a class as a function'); } }

	var _globalConstantsJsx = __webpack_require__(8);

	var _globalClassesNavigatorJsx = __webpack_require__(3);

	var _globalClassesNavigatorJsx2 = _interopRequireDefault(_globalClassesNavigatorJsx);

	var AppStore = (function () {
		function AppStore(options) {
			_classCallCheck(this, AppStore);

			// Setup
			options = options || {};
			this.$actions = options.actions;
			this.source = options.source || 'N/A';

			// This maybe would be called from outside
			this.init();
		}

		_createClass(AppStore, [{
			key: 'init',
			value: function init() {

				// Store Links
				this.appleURL = _globalConstantsJsx.APP_URLS.apple;
				this.googleURL = _globalConstantsJsx.APP_URLS.google;

				// Bind download links
				this.$actions.on('click', this.click.bind(this));
			}
		}, {
			key: 'click',
			value: function click(event) {
				// Get Vendor Title
				var autoVendor = _globalClassesNavigatorJsx2['default'].apple ? 'apple' : 'google',
				    linkVendor = $(event.currentTarget).data('vendor'),
				    vendor = linkVendor || autoVendor;
				this.navAppStore(vendor);
				return false;
			}
		}, {
			key: 'navAppStore',
			value: function navAppStore(vendor) {

				// Send to Google Analytics
				ga('send', 'event', 'AppStoreButton', vendor, this.source);

				// Redirect Page
				document.location = this[vendor + 'URL'];

				return false;
			}
		}]);

		return AppStore;
	})();

	exports['default'] = AppStore;
	module.exports = exports['default'];

/***/ },
/* 8 */
/***/ function(module, exports) {

	'use strict';
	module.exports = {
		/**
	  * ELEMENTS
	  */
		ELEMENTS: {
			header: '#sc-global-header',
			footer: '#sc-global-footer'
		},
		APP_URLS: {
			apple: "https://itunes.apple.com/us/app/snapchat/id447188370?mt=8",
			google: "https://play.google.com/store/apps/details?id=com.snapchat.android&hl=en"
		}

	};

/***/ }
/******/ ]);