document.addEventListener("alpine:init", () => {
  Alpine.store("navIsScrolled", false);

  Alpine.data("nav", () => ({
    open: false,
    dropdown: null,
    scrollThreshold: 40,

    init() {
      this.checkScroll();
    },

    checkScroll() {
      Alpine.store("navIsScrolled", window.scrollY > this.scrollThreshold);
    },

    toggleDropdown(dropdown) {
      if (dropdown === this.dropdown) {
        this.dropdown = null;
      } else {
        this.dropdown = dropdown;
      }
    },
  }));

  Alpine.data("hubspotForm", (id, cbBeforeSubmit, cbSubmitted) => ({
    id: id,
    cbBeforeSubmit: cbBeforeSubmit,
    cbSubmitted: cbSubmitted,

    init() {
      let htmlId = "hubspot-form-" + Math.floor(Math.random() * 10000000);
      let $el = this.$el;

      $el.id = htmlId;

      let formArgs = {
        region: "na1",
        portalId: 2776164,
        formId: this.id,
        css: "",
        target: "#" + htmlId,
        onFormReady($form) {
          let $langInput = $form[0].querySelector('[name="site_language"]');
          if ($langInput) {
            $langInput.value = forterFormInfo.language;

            $langInput.dispatchEvent(new Event("input", { bubbles: true }));
          }

          let $rrInput = $form[0].querySelector('[name="requested_resource"]');
          if ($rrInput) {
            $rrInput.value = forterFormInfo.requestedResource;

            $rrInput.dispatchEvent(new Event("input", { bubbles: true }));
          }

          $form[0]
            .querySelectorAll(
              'fieldset > .hs-form-field[style*="display:none"]',
            )
            .forEach(($el) => {
              $el.parentElement.classList.add("hidden");
            });

          document.querySelector('style[id^="hs-form-style"]').remove();
          $el.classList.remove("opacity-0");

          let $gdprConsent = $form[0].querySelector(".legal-consent-container");
          let $submitButton = $form[0].querySelector(".hs-submit");

          if ($gdprConsent && $submitButton) {
            $submitButton.after($gdprConsent);
          }
        },
      };

      if (this.cbBeforeSubmit) {
        let fnName = this.cbBeforeSubmit;
        formArgs.onBeforeFormSubmit = function ($form) {
          window[fnName]($form);
        };
      }

      if (this.cbSubmitted) {
        let fnName = this.cbSubmitted;
        formArgs.onFormSubmitted = function ($form) {
          window[fnName]($form);
        };
      }

      hbspt.forms.create(formArgs);
    },
  }));

  Alpine.data("accordion", () => ({
    open: null,

    toggle(i) {
      if (this.open === i) {
        this.open = null;
      } else {
        this.open = i;
      }
    },

    isOpen(i) {
      return this.open === i;
    },
  }));

  Alpine.data("lazyWistia", (id) => ({
    loaded: false,

    markup: `<iframe
			class="layer"
			src="//fast.wistia.net/embed/iframe/${id}?autoplay=1&controlsVisibleOnLoad=false"
			allowtransparency="true"
			frameborder="0"
			scrolling="no"
			class="wistia_embed"
			name="wistia_embed"
			allowfullscreen
			mozallowfullscreen
			webkitallowfullscreen
			oallowfullscreen
			msallowfullscreen
		></iframe>
		<script src="//fast.wistia.net/assets/external/E-v1.js" async></script>`,
  }));

  Alpine.data("tabSystem", (unTabOnMobile = false, unTabWidth = "md") => ({
    selectedId: null,
    unTabOnMobile,
    unTabWidth,
    windowWidth: window.innerWidth,

    breakpoints: {
      md: 768,
      lg: 992,
      xl: 1200,
    },

    init() {
      this.$nextTick(() => {
        this.select("tab-1");
        window.addEventListener("resize", () => {
          this.windowWidth = window.innerWidth;
        });
      });
    },

    select(id) {
      this.selectedId = id;
    },

    isSelected(id) {
      if (
        this.unTabOnMobile &&
        this.breakpoints[this.unTabWidth] &&
        this.windowWidth < this.breakpoints[this.unTabWidth]
      ) {
        return true;
      }

      return this.selectedId === id;
    },
  }));

  Alpine.data("particles", (animation, fullPage = false) => ({
    width: 0,
    webglAnim: null,
    currentScene: null,

    init() {
      window.addEventListener(
        "resize",
        Alpine.debounce(
          Alpine.throttle(() => {
            this.setWidth();
            this.resize();
          }),
        ),
      );

      this.setWidth();

      if (animation === "home") {
        this.webglAnim = new WebGLAnimation(
          `/wp-content/themes/blank/js/particles-animation/${animation}/assets`,
          (window.innerWidth / window.innerHeight) * 0.8,
        );
      } else {
        this.webglAnim = new WebGLAnimation(
          this.currentScene,
          `/wp-content/themes/blank/js/particles-animation/${animation}/assets`,
        );
      }

      this.$refs.particlesWrapper.appendChild(this.webglAnim.canvas);

      this.resize();

      if (fullPage) {
        this.webglAnim.canvas.style.cssText = `top:0;left:0;margin:0;padding:0;width:100%;height:100%;position:absolute;`;
      } else {
        this.webglAnim.canvas.style.cssText = `top:50%;transform:translateY(-50%);left:0;margin:0;padding:0;width:100%;height:100vh;min-height:100%;position:absolute;`;
      }
    },

    setWidth() {
      if (fullPage) {
        this.width = window.innerWidth - this.$root.clientWidth;
      }
    },

    resize() {
      this.webglAnim.resize(window.innerWidth, window.innerHeight);

      if (animation === "home") {
        return;
      }

      let sizing = this.$refs.particlesWrapper.dataset.particlesSizing;

      if (!sizing) {
        return;
      }

      sizing = JSON.parse(sizing);

      let x = 0;
      let y = 0;
      let scaleX = 1;
      let scaleY = 1;

      sizing.forEach((size) => {
        if (
          size.scene.split("|").includes(this.currentScene) &&
          window.matchMedia(size.media).matches
        ) {
          if (size.settings.hasOwnProperty("scale")) {
            scaleX = scaleY = Function("return " + size.settings.scale)();
          }

          if (size.settings.hasOwnProperty("x")) {
            x = Function("return " + size.settings.x)();
          }

          if (size.settings.hasOwnProperty("y")) {
            y = Function("return " + size.settings.y)();
          }
        }
      });

      this.webglAnim.container.x = x;
      this.webglAnim.container.y = y;
      this.webglAnim.container.scaleX = scaleX;
      this.webglAnim.container.scaleY = scaleY;
    },

    setScene(scene, speed) {
      const interval = setInterval(() => {
        if (this.webglAnim) {
          if (speed && this.webglAnim.hasOwnProperty("transitionSpeed")) {
            this.webglAnim.transitionSpeed = speed;
          }

          this.currentScene = scene;
          this.webglAnim.setScene(scene);
          this.resize(scene);
          clearInterval(interval);
        }
      }, 250);
    },
  }));
});
