
            // Utils
            function generateUUID() {
                var cryptoLib = window.crypto || window.msCrypto; // 1 in 2^^122 chance of collision with this algorithm
                return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, function (c) {
                    return (c ^ cryptoLib.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16);
                });
            }

            function setCookie(cookieName, cookieValue, expDays) {
                var domain = window.location.hostname.split('.').slice(-2).join('.');
                console.log ("[PTK] setting", cookieName, "to", cookieValue, "on domain", domain)
                var expires = new Date(Date.now() + expDays * 24 * 60 * 60 * 1000).toUTCString();
                console.log("[PTK] expires", expires);
                document.cookie = cookieName + "=" + cookieValue + "; expires=" + expires + "; domain=" + domain + "; path=/; SameSite=None; Secure";                
            }

            function getCookie(cookieName) {
                var match = document.cookie.match(new RegExp('(^| )' + cookieName + '=([^;]+)'));
                if (match) {
                    return match[2];
                } else {
                    return 0;
                } 
            }
        