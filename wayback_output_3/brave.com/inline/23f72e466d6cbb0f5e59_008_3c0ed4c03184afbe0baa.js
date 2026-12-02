(function () {
    let exceptions = [
        /^\/dowjones-(barrons|marketwatch)\/?$/,
        /^\/download-(nightly|dev|beta)\/?$/,
		/^\/tips\/?$/,
        /^\/djmg\/?$/,
        /^\/sliver\/?$/
    ]
    let isException = function (exception) {
        return exception.test(location.pathname)
    }
    let matches = function (element, selector) {
        if (element.matches) {
            return element.matches(selector)
        } else if (element.msMatchesSelector) {
            return element.msMatchesSelector(selector)
        }
        return false
    }
    if (/^\/[a-z]{3}\d{3}\/?$/.test(location.pathname)) {
        let refCode = location.pathname.substr(1).toUpperCase()
        localStorage.setItem('ref', refCode)
        localStorage.setItem('refDate', Date.now())
    } else if (!exceptions.some(isException)) {
        let refCode = localStorage.getItem('ref')
        let refDate = localStorage.getItem('refDate')
        if (refDate && (( Date.now() - refDate ) / 86400000 <= 7 )) {
            let links = document.querySelectorAll("[href^='https://laptop-updates.brave.com']")
            for (let i = 0; i < links.length; i++) {
                if (matches(links[i], '.code-buttons a')) {
                    return;
                }
                links[i].href = 'https://laptop-updates.brave.com/download/' + refCode
            }
        } else {
            localStorage.removeItem('ref')
            localStorage.removeItem('refDate')
        }
    }
}())