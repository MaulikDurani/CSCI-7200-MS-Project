(function () {
        var banner = document.querySelector(".announcement-banner");
        var bannerHidden = localStorage.getItem("bannerHidden");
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
            localStorage.setItem("bannerHidden", true);
        }
    })()