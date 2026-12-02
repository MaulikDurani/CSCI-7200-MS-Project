document.documentElement.setAttribute(
        "data-theme",
        document.documentElement.getAttribute("data-theme-override") ||
          (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"))