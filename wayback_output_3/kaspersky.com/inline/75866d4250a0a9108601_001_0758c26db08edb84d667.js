var IPCountry = 'RU', pageSettings = "/content//content/en-global/images/homepage/bg-hero-header-business.jpg, /content/en-global/images/homepage/bg-hero-header-home.jpg, /content/en-global/homepage/meta.json,/resources/template/html/pages/homepage/index.html, /resources/template/html/modules/_shared/components/homepage-banner/templates/homepage-banner.html, /resources/template/html/modules/_shared/components/promo-section/templates/promo-section.html, /resources/template/html/modules/_shared/components/renew-and-about/templates/renew-and-about.html, /resources/template/js/TweenLite.min.js, /resources/template/js/CSSPlugin.min.js, /resources/template/html/modules/_shared/components/notification-bar-geo/templates/notification-bar-geo.html, /resources/template/html/modules/_shared/components/site-bar/templates/site-bar.html, /resources/template/html/modules/_shared/components/malware-stats/templates/malware-stats.html, /resources/template/html/modules/_shared/components/site-footer/templates/site-footer.html, /resources/template/html/modules/_shared/components/hmc/templates/hmc-homepage.html, /resources/template/html/modules/_shared/components/news-letter-opt-in/templates/news-letter-opt-in.html, /resources/template/html/modules/_shared/components/trustpilot-reviews/templates/trustpilot-reviews.html", pageTemplate = "/resources/template/index.html",
    pageScript = "/resources/template/js/app/launch.min.js", IEhack = {response: "Please, update your browser."}, customFlag = false, error404 = false,
    content = {}, templates = {};
	if(!window.kaspersky) window.kaspersky = {};
	window.kaspersky.trackPageViewOnLoad = 0;

if (pageTemplate.match(/custom/)) {
    customFlag = true
}
if (pageSettings.match(/error404/)) {
    error404 = true;
}

function isCrawler() {
    return /bot|slurp|crawler|spider/i.test(navigator.userAgent);
}

var req = new XMLHttpRequest(),
    link;
customFlag ? link = pageTemplate.replace(/\/resources\/template/, "") : link = pageTemplate;
req.open("GET", link);
req.onreadystatechange = function()                    {
    if (this.readyState == 4 && this.status == 200) {
        IEhack.response = this.response || this.responseText;
        if (customFlag) {
            loadCustomHtml();
            return;
        }

        loadVendorAndLaunch();
        loadCss();

    }

    function loadCustomHtml() {
        document.open("text/html", "replace");
        document.write(IEhack.response);
        document.close();
        var baseTag = document.createElement("base");
        baseTag.href = "/";
        if (document.getElementsByTagName("base").length == 0) document.getElementsByTagName("head")[0].appendChild(baseTag);
    }
};
if(customFlag) {
    req.send();
} else {

        loadVendorAndLaunch();
        loadCss();
}

    function loadCss() {
        var cssFile = document.createElement("link");
        cssFile.href = "/resources/template/css/main.min.css";
        cssFile.type = "text/css";
        cssFile.rel = "stylesheet";
        document.getElementsByTagName("head")[0].appendChild(cssFile);

    }

    function loadSurveyCode() {
      if (typeof attachOwInviteHtml === "function" && typeof owOnload === "function") {
          attachOwInviteHtml();
          owOnload();
     }
    }

    function loadVendorAndLaunch() {
        var vendorSrc = "/resources/template/js/app/vendor.min.js",
        launchSrc = "/resources/template/js/app/launch.min.js",
        pagePrefetch = pageSettings.replace(/^\/content\//,"");

        // List below left for testng on local env and cloudfront
        // pagePrefetch+="/content/en-za/homepage/meta.json,/resources/template/html/pages/homepage/index.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/homepage-banner/templates/homepage-banner.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/promo-section/templates/promo-section.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/renew-and-about/templates/renew-and-about.html,";
        // pagePrefetch+="https://cdnjs.cloudflare.com/ajax/libs/gsap/1.20.3/TweenLite.min.js,";
        // pagePrefetch+="https://cdnjs.cloudflare.com/ajax/libs/gsap/1.20.3/plugins/CSSPlugin.min.js,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/notification-bar-geo/templates/notification-bar-geo.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/site-bar/templates/site-bar.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/malware-stats/templates/malware-stats.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/site-footer/templates/site-footer.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/hmc/templates/hmc-homepage.html,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/news-letter-opt-in/templates/news-letter-opt-in.html,";
        // pagePrefetch+="/content/en-za/images/homepage/bg-hero-header-business.jpg,";
        // pagePrefetch+="/content/en-za/images/homepage/bg-hero-header-home.jpg,";
        // pagePrefetch+="/resources/template/html/modules/_shared/components/trustpilot-reviews/templates/trustpilot-reviews.html";


        [vendorSrc, launchSrc].concat(pagePrefetch.split(",")).forEach(function(src) {
            if(typeof src === 'string')src = src.trim();
            if(src.match(/.js$/)) {
                var script = document.createElement('script');
                script.src = src;
                script.async = false;
                if(src.match(/cdnjs/)) script.async = true;
                document.head.appendChild(script);
            }

            if(src === '/resources/template/js/app/launch.min.js' && !isCrawler()) {
                script.onload =function()  {
					if(document.body) {
                            var uiview = document.createElement("ui-view");
                            document.body.appendChild(uiview);
							loadAngularBootStrap();
							loadSurveyCode();
					} else {
					   var arr = [], i = 0;
						var bodyTime = function () {
							var x = setTimeout(function () {
								if(document.body) {
									for(i=0; i< arr.length; i++) {
									   clearTimeout(arr[i]);
									}
									var uiview = document.createElement("ui-view");
									document.body.appendChild(uiview);
									loadAngularBootStrap();
									loadSurveyCode();
								} else {
									bodyTime()
								}
							},50);
							arr.push(x);
						};
						bodyTime();
					}
				}
            }
            if(src.indexOf('json') !== -1 || src.indexOf('html') !== -1) {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", src);
                xhr.onreadystatechange = function() {
                    if (this.readyState == 4 && this.status == 200) {
                        if(src.indexOf('json') !== -1) window.content[encodeURIComponent(src)] = JSON.parse(xhr.response || xhr.responseText);
                        if(src.indexOf('html') !== -1) window.templates[encodeURIComponent(src)] = xhr.response || xhr.responseText;
                    }
                }
                xhr.send();
            }
            if(src.match(/.jpg$/)) {
                var img = new Image();
                img.src = src;

            }
        });
    }

    function loadAngularBootStrap() {
        if (document.documentMode === 9) {
            var angularCheck = setInterval(function() {
                if (typeof angular === 'object') {
                    angular.bootstrap(document, ["kappGlobal"]);
					// Loading GTM here after CSS
					loadGTM();
                    clearInterval(angularCheck);
                }
            }, 50);
        } else {
            angular.bootstrap(document, ["kappGlobal"]);
			// Loading GTM here after CSS
			loadGTM();
        }
    }

    function loadOmniture() {
        var omniture = document.createElement("script");
        omniture.src = "https://media.kaspersky.com/tracking/omniture/s_code_single_suite.js";
        omniture.async = true;
        document.getElementsByTagName("body")[0].appendChild(omniture);
    }

    function loadGTM() {
      (function(w, d, s, l, i) {
          w[l] = w[l] || [];
          w[l].push({
              'gtm.start': new Date().getTime(), event: 'gtm.js'
          });
          var f = d.getElementsByTagName(s)[0],
              j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
          j.async = true;
          j.src = '//www.googletagmanager.com/gtm.js?id=' + i + dl;
          j.onload = function() {
            loadOmniture();
          };
          f.parentNode.insertBefore(j, f);
      })(window, document, 'script', 'dataLayer', 'GTM-WZ7LJ3');
      // Loading Omniture after GTM
    }