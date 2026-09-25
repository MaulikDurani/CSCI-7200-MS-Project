(function () {
            var wmlData = window._Dyn.create("#tb-djs-wml-base");
            var _WML = (window._WML = window._WML || {});
            var MIDAS = (_WML.MIDAS_CONFIG = _WML.MIDAS_CONFIG || {});

            _WML.API_HOST = "/api";
            _WML.HOST_NAME = "www.walmart.com";
            _WML.TYPEAHEAD_HOST = "http://www.walmart.com/search/autocomplete/v1/";
            _WML.ASSET_MODE = "EXTERNAL";
            _WML.PATH_BASE = "";
            _WML.VERSION = "0065c1130807f044125ebc4d8673956a82b3198d";
            _WML.ENVIRONMENT = "production";
            _WML.ENVIRONMENT_NAME = "prod";
            _WML.perfMetric = { ttfb: _perfStartTime };
            _WML.IS_THIRDPARTY = false;

            _WML.VOLTAGE_KEY_URL = wmlData.get("voltageKeyUrl");
            _WML.LOGMON_TOP_TX_ID = wmlData.get("logmonToptxId");
            _WML.analyticsPCTX = wmlData.get("analyticsPCTX");
            _WML.pageTitle = "Walmart.com: Save money. Live better.";
            _WML.CURRENT_CART_ENABLED = wmlData.get("currentCartEnabled");
            _WML.isMobileWeb = wmlData.get("isMobileWeb");
            _WML.isMobileApp = wmlData.get("isMobileApp");
            _WML.isIos = wmlData.get("isIos");
            _WML.DEVICE = wmlData.get("device");
            _WML.TENANT = wmlData.get("tenant");
            _WML.LOCALE = wmlData.get("locale");
            _WML.SHIPPING_PASS_ENABLED = wmlData.get("shippingPassEnabled");
            _WML.IS_RESPONSIVE = wmlData.get("pageIsResponsive");
            _WML.USE_SHIP_METHOD_DEFAULT_RULE = wmlData.get("useShipMethodDefaultRule");
            _WML.HIDE_PAC_CC_BANNER = wmlData.get("hidePacCCBanner");
            _WML.SHOW_CC_BANNER_HOLIDAY_AMOUNT = wmlData.get("showCCBannerHolidayAmount");
            _WML.SHOW_PERCENTAGE_CC_BANNER = wmlData.get("showPercentageCCBanner");
            _WML.MIDAS_CONTEXT = wmlData.get("adContextJSON");
            _WML.HOLIDAY_NAMES = wmlData.get("holidayNames");
            _WML.ATH_CONFIG = wmlData.get("athConfig");
            _WML.ELEVATE_FREE_PICKUP = wmlData.get("elevateFreePickup");

            MIDAS.IS_WPA_SERVICE_ENABLED = wmlData.get("wpaEnabled");
            _WML.IS_HOLIDAY_EMAIL_SIGNUP = wmlData.get("isHolidayEmailSignup");
            _WML.IS_ANIVIA_LOGGING_ENABLED = wmlData.get("isAniviaLoggingEnabled");

            MIDAS.IS_WPA_SERVICE_CALLED = wmlData.get("wpaCalled");

            window.TLT = wmlData.get("tlt");
          }());