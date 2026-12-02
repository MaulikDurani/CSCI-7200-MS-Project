document.addEventListener('DOMContentLoaded', function () {

    var download_buttons = [
		[
			"div.website-referral a[href^='https://laptop-updates.brave.com']",
			['trackEvent', 'Referral Downloads', 'Website', location.pathname]
		],
		[
			"div.youtube-referral a[href^='https://laptop-updates.brave.com']",
			['trackEvent', 'Referral Downloads', 'YouTube', location.pathname]
		],
		[
			"div.twitch-referral a[href^='https://laptop-updates.brave.com']",
			['trackEvent', 'Referral Downloads', 'Twitch', location.pathname]
		],
        [
            ".download-dev [href*='Brave-Browser-Dev.dmg']",
            ['trackEvent', 'Brave Core', 'Download Button', 'macOS (Dev)']
        ],
        [
            ".download-dev [href*='BraveBrowserDevSetup.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win64 (Dev)']
        ],
        [
            ".download-dev [href*='BraveBrowserDevSetup32.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win32 (Dev)']
        ],
        [
            ".download-dev [href*='installing-brave.html#linux']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Linux Instructions (Dev)']
        ],
		[
            ".download-beta [href*='Brave-Browser-Beta.dmg']",
            ['trackEvent', 'Brave Core', 'Download Button', 'macOS (Beta)']
        ],
        [
            ".download-beta [href*='BraveBrowserBetaSetup.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win64 (Beta)']
        ],
        [
            ".download-beta [href*='BraveBrowserBetaSetup32.exe']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win32 (Beta)']
        ],
        [
            ".download-beta [href*='installing-brave.html#linux']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Linux Instructions (Beta)']
        ],
		[
            ".download-nightly [href*='/latest/osx/nightly']",
            ['trackEvent', 'Brave Core', 'Download Button', 'macOS (Beta)']
        ],
        [
            ".download-nightly [href*='/latest/winx64/nightly']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win64 (Beta)']
        ],
        [
            ".download-nightly [href*='/latest/winia32/nightly']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Win32 (Beta)']
        ],
        [
            ".download-nightly [href*='installing-brave.html#linux']",
            ['trackEvent', 'Brave Core', 'Download Button', 'Linux Instructions (Beta)']
        ],
        [
            '#et_mobile_nav_menu a[href$="/download/"]',
            ['trackEvent', 'Research', 'Download Button', 'Sticky Navigation (Mobile)']
        ],
        [
            '#top-menu-nav a[href$="/download/"]',
            ['trackEvent', 'Research', 'Download Button', 'Sticky Navigation (Desktop)']
        ],
        [
            'body.home .desktop-download-button a',
            ['trackEvent', 'Research', 'Download Button', 'New Home Download (Desktop)']
        ],
        [
            'body.home .mobile-download-button a',
            ['trackEvent', 'Research', 'Download Button', 'New Home Download (Mobile)']
        ],
        [
            'body.home .brave-the-web-button a',
            ['trackEvent', 'Research', 'Download Button', 'Brave the Web Download']
        ],
        [
            '#menu-footer a[href$="/download/"]',
            ['trackEvent', 'Research', 'Download Button', 'Footer Link']
        ],
        [
            '#btnDownload',
            ['trackEvent', 'Brave Ads Trial', 'Download Button', 'Windows (Release)']
        ],
        [
            '#btnDownload2',
            ['trackEvent', 'Brave Ads Trial', 'Download Button', 'macOS (Release)']
        ],
		[
			'#download-page .download-macOS.desktop',
			['trackEvent', 'Brave Core', 'Download Button', 'macOS (Release)']
		],
		[
			'#download-page .download-win32.desktop',
			['trackEvent', 'Brave Core', 'Download Button', 'Win32 (Release)']
		],
		[
			'#download-page .download-win64.desktop',
			['trackEvent', 'Brave Core', 'Download Button', 'Win64 (Release)']
		],
		[
			'#download-page .download-DUM.desktop',
			['trackEvent', 'Brave Core', 'Download Button', 'Linux (Release)']
		],
		[   '#tips-download-header',
		    ['trackEvent', 'Rewards tips', 'Download Button Header', 'Nightly Tips Download']
        ],
        [   '#tips-download-footer',
            ['trackEvent', 'Rewards tips', 'Download Button Footer', 'Nightly Tips Download']
        ],
        [   '#tips-creators-header',
            ['trackEvent', 'Rewards tips', 'Creators Button', 'Tips Become a Creator']
        ],
        [   '#tips-creators-footer',
            ['trackEvent', 'Rewards tips', 'Creators Button', 'Tips Become a Creator']
        ],
        [   '#tips-creators-tweet-widget',
            ['trackEvent', 'Rewards tips', 'Creators Link', 'Tips Creator Tweet Widget']
        ],
        [   '#tips-creators-twitch-widget',
            ['trackEvent', 'Rewards tips', 'Creators Link', 'Tips Creator Twitch Widget']
        ],
        [   '#tips-creators-youtube-widget',
            ['trackEvent', 'Rewards tips', 'Creators Link', 'Tips Creator YouTube Widget']
        ],
		[   "body.page-id-22509 a.show.desktop[href^='https://laptop-updates.brave.com/']",
            ['trackEvent', 'Research', 'Download Button', 'Hero Download Button (Page 22509)']
        ],
		[
			"body.page-id-22509 #button-download2 .show",
			['trackEvent', 'Research', 'Download Button', 'Lower Hero Download Button (Page 22509)']
		],
        [   "body.page-id-7172 a[href^='https://laptop-updates.brave.com/']",
            ['trackEvent', 'Research', 'Download Button', 'Hero Download Button (Page 7172)']
		]
    ];
	
	let tracked_buttons = []

    download_buttons.forEach(function (config) {
        var button = document.querySelector(config[0])
        if (!button) return;
		if (tracked_buttons.indexOf(button) > -1) {
			console.log('Redundant selector. ' + config[1][3] + ' already found.')
			return;
		}
		tracked_buttons.push(button)
		console.log('Found selector: ' + config[0] + ', a.k.a. ' + config[1][3])
		console.log(button)
        button.addEventListener('click', function () {
            if (!!button.disabled) return;
            console.log('Processing selector: ' + config[0])
            _paq.push(config[1]);
        });
    })
})