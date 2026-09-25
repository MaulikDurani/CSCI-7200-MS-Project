(function checkLoadingBackground() {
            let count = 0;
            let interval = setInterval(function () {
                count++;
                const elm = document.getElementsByClassName("herolayer__image").length;

                if (elm > 0 || count > 30) {
                    document.getElementById("public-logon-content").style.display = "block";
                    document.getElementById("public-logon-top-container").style.opacity = 1;

                    clearInterval(interval);
                }

            }, 100)
        })()