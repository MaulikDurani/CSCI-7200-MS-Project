
            var isLoggedIn = (document.cookie.indexOf('logged_in=1') !== -1);
            window.parent.postMessage('tumblelogInit;' + isLoggedIn, '*');
        