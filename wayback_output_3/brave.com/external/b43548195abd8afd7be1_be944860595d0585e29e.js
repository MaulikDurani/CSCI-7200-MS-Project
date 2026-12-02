/**
 * Note: this script is not processed by Babel.
 * For IE compat purposes, do not use const, let, or other > ES5 features
 */
var scriptTag = document.querySelector("[src*='analysis.js']");
var _paq = _paq || [];
_paq.push(["disableAlwaysUseSendBeacon"]);
_paq.push(["disableCookies"]);
_paq.push(["setDomains", ["*.brave.com"]]);
_paq.push(["setSecureCookie", true]);
_paq.push(["setDoNotTrack", true]);
if (scriptTag.dataset.isBlogPost === "true") {
    var url = new URL(location.href);
    url.pathname = "/blog" + url.pathname;
    _paq.push(["setCustomUrl", url.toString()]);
}
if (navigator.brave && navigator.brave.isBrave) {
    var brave_ua = navigator.userAgent.replace("Chrome", "Chrome(Brave)");
    _paq.push(["appendToTrackingUrl", "ua=" + brave_ua]);
}
if (scriptTag.dataset["is-404"] === "true") {
    _paq.push(['setDocumentTitle',  '404/URL = ' +  encodeURIComponent(document.location.pathname+document.location.search) + '/From = ' + encodeURIComponent(document.referrer)]);
}
_paq.push(["trackPageView"]);
_paq.push(["enableLinkTracking"]);
(function () {
    var matomoId = parseInt(scriptTag.dataset.matomoId);
    var u = "https://analytics.brave.com/";
    _paq.push(["setTrackerUrl", u + "piwik.php"]);
    _paq.push(["setSiteId", matomoId]);
    var d = document, g = d.createElement("script"), s = d.getElementsByTagName("script")[0];
    g.type = "text/javascript";
    g.async = true; g.defer = true; g.src = u + "matomo.js";
    s.parentNode.insertBefore(g, s);
})();

document.addEventListener("DOMContentLoaded", function () {
    var download_buttons = [
        [
            "div.website-referral a[href^='https://laptop-updates.brave.com']",
            ["trackEvent", "Referral Downloads", "Website", location.pathname],
        ],
        [
            "div.youtube-referral a[href^='https://laptop-updates.brave.com']",
            ["trackEvent", "Referral Downloads", "YouTube", location.pathname],
        ],
        [
            "div.twitch-referral a[href^='https://laptop-updates.brave.com']",
            ["trackEvent", "Referral Downloads", "Twitch", location.pathname],
        ],
        [
            ".download-dev [href*='Brave-Browser-Dev.dmg']",
            ["trackEvent", "Brave Core", "Download Button", "macOS (Dev)"],
        ],
        [
            ".download-dev [href*='BraveBrowserDevSetup.exe']",
            ["trackEvent", "Brave Core", "Download Button", "Win64 (Dev)"],
        ],
        [
            ".download-dev [href*='BraveBrowserDevSetup32.exe']",
            ["trackEvent", "Brave Core", "Download Button", "Win32 (Dev)"],
        ],
        [
            ".download-dev [href*='installing-brave.html#linux']",
            [
                "trackEvent",
                "Brave Core",
                "Download Button",
                "Linux Instructions (Dev)",
            ],
        ],
        [
            ".download-beta [href*='Brave-Browser-Beta.dmg']",
            ["trackEvent", "Brave Core", "Download Button", "macOS (Beta)"],
        ],
        [
            ".download-beta [href*='BraveBrowserBetaSetup.exe']",
            ["trackEvent", "Brave Core", "Download Button", "Win64 (Beta)"],
        ],
        [
            ".download-beta [href*='BraveBrowserBetaSetup32.exe']",
            ["trackEvent", "Brave Core", "Download Button", "Win32 (Beta)"],
        ],
        [
            ".download-beta [href*='installing-brave.html#linux']",
            [
                "trackEvent",
                "Brave Core",
                "Download Button",
                "Linux Instructions (Beta)",
            ],
        ],
        [
            ".download-nightly [href*='/latest/osx/nightly']",
            ["trackEvent", "Brave Core", "Download Button", "macOS (Beta)"],
        ],
        [
            ".download-nightly [href*='/latest/winx64/nightly']",
            ["trackEvent", "Brave Core", "Download Button", "Win64 (Beta)"],
        ],
        [
            ".download-nightly [href*='/latest/winia32/nightly']",
            ["trackEvent", "Brave Core", "Download Button", "Win32 (Beta)"],
        ],
        [
            ".download-nightly [href*='installing-brave.html#linux']",
            [
                "trackEvent",
                "Brave Core",
                "Download Button",
                "Linux Instructions (Beta)",
            ],
        ],
        [
            ".is-desktop .site-nav .nav-item__download",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Sticky Navigation (Desktop)",
            ],
        ],
        [
            ".is-mobile .site-nav .nav-item__download",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Sticky Navigation (Mobile)",
            ],
        ],
        [
            "body.home-page .desktop-download-button a",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "New Home Download (Desktop)",
            ],
        ],
        [
            "body.home-page .mobile-download-button a",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "New Home Download (Mobile)",
            ],
        ],
        [
            "body.home-page .brave-the-web-button a",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Brave the Web Download",
            ],
        ],
        [
            "#footer-section a[href$='/download/']",
            ["trackEvent", "Research", "Download Button", "Footer Link"],
        ],
        [
            "#btnDownload",
            [
                "trackEvent",
                "Brave Ads Trial",
                "Download Button",
                "Windows (Release)",
            ],
        ],
        [
            "#btnDownload2",
            [
                "trackEvent",
                "Brave Ads Trial",
                "Download Button",
                "macOS (Release)",
            ],
        ],
        [
            "#download-page .download-macOS.desktop",
            ["trackEvent", "Brave Core", "Download Button", "macOS (Release)"],
        ],
        [
            "#download-page .download-win32.desktop",
            ["trackEvent", "Brave Core", "Download Button", "Win32 (Release)"],
        ],
        [
            "#download-page .download-win64.desktop",
            ["trackEvent", "Brave Core", "Download Button", "Win64 (Release)"],
        ],
        [
            "#download-page .download-DUM.desktop",
            ["trackEvent", "Brave Core", "Download Button", "Linux (Release)"],
        ],
        [
            "#tips-download-header",
            [
                "trackEvent",
                "Rewards tips",
                "Download Button Header",
                "Nightly Tips Download",
            ],
        ],
        [
            "#tips-download-footer",
            [
                "trackEvent",
                "Rewards tips",
                "Download Button Footer",
                "Nightly Tips Download",
            ],
        ],
        [
            "#tips-creators-header",
            [
                "trackEvent",
                "Rewards tips",
                "Creators Button",
                "Tips Become a Creator",
            ],
        ],
        [
            "#tips-creators-footer",
            [
                "trackEvent",
                "Rewards tips",
                "Creators Button",
                "Tips Become a Creator",
            ],
        ],
        [
            "#tips-creators-tweet a[href='https://creators.brave.com/']",
            [
                "trackEvent",
                "Rewards tips",
                "Creators Link",
                "Tips Creator Tweet Widget",
            ],
        ],
        [
            "#tips-creators-twitch a[href='https://creators.brave.com/']",
            [
                "trackEvent",
                "Rewards tips",
                "Creators Link",
                "Tips Creator Twitch Widget",
            ],
        ],
        [
            "#tips-creators-youtube a[href='https://creators.brave.com/']",
            [
                "trackEvent",
                "Rewards tips",
                "Creators Link",
                "Tips Creator YouTube Widget",
            ],
        ],
        [
            "#home-download-button-hero",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Hero Download Button",
            ],
        ],
        [
            "#wallet-download-button-hero",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Wallet Hero Download Button",
            ],
        ],
        [
            "#wallet-download-button-lower",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Wallet Lower Download Button",
            ],
        ],
        [
            "#rewards-page-download-button-hero",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Rewards Page Hero Download Button",
            ],
        ],
        [
            "#rewards-page-download-button-lower",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Rewards Page Lower Download Button",
            ],
        ],
        [
            "#news-page-download-button-hero",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Brave News Page Hero Download Button",
            ],
        ],
        [
            "#top-nav-download-button-desktop",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Top Nav Download Button",
            ],
        ],
        [
            "#top-nav-download-button-mobile",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Top Nav Download Button",
            ],
        ],
        [
            "#top-nav-try-search-button",
            [
                "trackEvent",
                "Research",
                "Try Search",
                "Top Nav Search Button",
            ],
        ],
        [
            "#home-download-button-lower",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Lower Hero Download Button",
            ],
        ],
        [
            "#talk-download-button-hero",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Brave Talk Hero Download Button",
            ],
        ],
        [
            "#talk-download-button-lower",
            [
                "trackEvent",
                "Research",
                "Download Button",
                "Brave Talk Lower Download Button",
            ],
        ],
        [
            "#ms-store-download-badge",
            [
                "trackEvent",
                "Research",
                "MS Store Download Badge",
                "Microsoft store download badge",
            ],
        ],
        [
            "#persistent-download-button",
            [
                "trackEvent",
                "Research",
                "Persistent Download Button",
                "Persistent Download Button",
            ],
        ],
    ];

    var tracked_buttons = [];

    forEach(download_buttons, function (config) {
        var button = document.querySelector(config[0]);
        if (!button) return;
        if (tracked_buttons.indexOf(button) > -1) {
            return;
        }
        tracked_buttons.push(button);
        button.addEventListener("click", function () {
            if (!!button.disabled) return;
            _paq.push(config[1]);
        });
    });
});
