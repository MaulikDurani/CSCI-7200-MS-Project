(function () {

    let download = document.querySelector('.et_pb_button_one')

    let isPlatform = function (userAgent) {
        return window.navigator.userAgent.match && window.navigator.userAgent.match(userAgent)
    }

    let platforms = [
        { 
            name: 'Linux x64, Ubuntu', 
            userAgent: '(Linux|X11|Ubuntu)', 
            url: 'https://brave-browser.readthedocs.io/en/latest/installing-brave.html#linux' 
        },
        { 
            name: 'Android 4.1', 
            userAgent: '(Android | Chrome/[.0-9]* Mobile)', 
            url: 'https://play.google.com/store/apps/details?id=com.brave.browser&hl=en?mt=8' 
        },
        { 
            name: 'iOS 8', 
            userAgent: '(iPhone|iPad|iPod)', 
            url: '//geo.itunes.apple.com/us/app/brave-web-browser/id1052879175?mt=8' 
        },
        { 
            name: 'macOS 10.9', 
            userAgent: '(Macintosh)', 
            url: 'https://laptop-updates.brave.com/latest/osx' 
        },
        { 
            name: 'Windows 7', 
            userAgent: '(?!.*Win64.*)Windows', 
            url: 'https://laptop-updates.brave.com/latest/winia32' 
        },
        { 
            name: 'Windows 7 x64', 
            userAgent: '(WOW64|Win64)', 
            url: 'https://laptop-updates.brave.com/latest/winx64' 
        }
    ]

    platforms.forEach(pair => {
        if (isPlatform(pair.userAgent))
            download.href = pair.url
    });

}())