(function () {
        var banner = document.querySelector(".announcement-banner");
        localStorage.removeItem("walletMobileBannerHidden");
        var flagName = "walletForIosBannerHidden";
        var bannerHidden = localStorage.getItem(flagName);
        if (bannerHidden === "true") {
            banner.style.display = "none";
        }

        document.querySelector(".announcement-banner__close").addEventListener("click", function () {
            hideBanner();
        });

        document.querySelector(".announcement-banner__link").addEventListener("click", function (e) {
            hideBanner();
        });

        function hideBanner () {
            banner.style.display = "none";
            localStorage.setItem(flagName, true);
        }
    })()