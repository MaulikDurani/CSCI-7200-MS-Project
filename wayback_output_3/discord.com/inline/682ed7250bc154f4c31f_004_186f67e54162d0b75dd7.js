const domainList = [
        "discord.com",
        "ptb.discord.com",
        "canary.discord.com",
        "staging.discord.co",
      ];
      let hostname = window.location.hostname;
      let domain = domainList.includes(hostname) ? hostname : "discord.com";

      function initDownloadButton() {
        let userAgent = window.navigator.userAgent,
          platform = window.navigator.platform,
          macosPlatforms = ["Macintosh", "MacIntel", "MacPPC", "Mac68K"],
          windowsPlatforms = ["Win32", "Win64", "Windows", "WinCE"],
          iosPlatforms = ["iPhone", "iPad", "iPod"],
          buttonAttributes = null;

        if (iosPlatforms.indexOf(platform) !== -1) {
          buttonAttributes = {
            text: "Download on the App Store",
            href: "https://itunes.apple.com/us/app/discord-chat-for-games/id985746746",
          };
        } else if (macosPlatforms.indexOf(platform) !== -1) {
          buttonAttributes = {
            text: "Download for Mac",
            href: "https://" + domain + "/api/download?platform=osx",
          };
        } else if (windowsPlatforms.indexOf(platform) !== -1) {
          buttonAttributes = {
            text: "Download for Windows",
            href: "https://" + domain + "/api/download?platform=win",
          };
        } else if (/Android/.test(userAgent)) {
          buttonAttributes = {
            text: "Download on Google Play",
            href: "https://play.google.com/store/apps/details?id=com.discord",
          };
        } else if (!os && /Linux/.test(platform)) {
          buttonAttributes = {
            text: "Download for Linux",
            href: "https://" + domain + "/api/download?platform=linux",
          };
        }

        let downloadEl =
          document.querySelectorAll < HTMLAnchorElement > ".download-button";
        if (downloadEl) {
          downloadEl.forEach(function (el) {
            el.innerText = buttonAttributes.text;
            el.href = buttonAttributes.href;
          });
        }

        let downloadSidebarEl = document.querySelectorAll(".download-sidebar");
        if (downloadSidebarEl) {
          downloadSidebarEl.forEach(function (el) {
            el.href = buttonAttributes.href;
          });
        }
      }

      function initLogInOrOpenDiscordButton() {
        let loginButtonText, loginRoute, signUpButtonText, signupRoute;
        let loginIsOpenDiscordButton = true;

        const loginLink = "https://" + domain + "/login";
        const signupLink = "https://" + domain + "/register";
        const openLink = "https://" + domain + "/channels/@me";

        if (window.localStorage.getItem("token") != null) {
          loginButtonText = "Open Discord";
          loginRoute = openLink;
          loginIsOpenDiscordButton = true;

          signUpButtonText = "Open Discord";
          signupRoute = openLink;
        } else {
          loginIsOpenDiscordButton = false;
          loginButtonText = "Login";
          signUpButtonText = "Sign up";
          loginRoute = loginLink;
          signupRoute = signupLink;
        }

        let loginEl = document.querySelectorAll(".login-button-js");
        let footerEl = document.querySelectorAll(
          ".footer-open-discord-button-js"
        );

        if (footerEl && footerEl.length > 0) {
          footerEl.forEach(function (el) {
            if (window.innerWidth <= 768) {
              el.innerText = "Download";
            } else {
              el.innerText = signUpButtonText;
            }
            el.href = signupRoute;
          });
        }

        if (loginEl && loginEl.length > 0) {
          loginEl.forEach(function (el) {
            if (!loginIsOpenDiscordButton) {
              el.classList.add("hide-on-mobile");
            }
            el.innerText = loginButtonText;
            el.href = loginRoute;
            if (loginIsOpenDiscordButton) {
              el.dataset.trackNav = "navbar-open-button";
            }
          });
        }
      }

      function initSignUpOrOpenButtons() {
        const signupLink = "https://" + domain + "/register";
        const openLink = "https://" + domain + "/channels/@me";
        const isLoggedIn = window.localStorage.getItem("token") != null;
        const buttonEl = document.querySelectorAll(".open-or-signup-js");

        if (buttonEl && buttonEl.length > 0) {
          buttonEl.forEach(function (el) {
            if (isLoggedIn) {
              el.innerText = "Open Discord";
              el.href = openLink;
            } else {
              el.innerText = "Sign up";
              el.href = signupLink;
            }
          });
        }
      }

      initSignUpOrOpenButtons();
      initLogInOrOpenDiscordButton();
      initDownloadButton();