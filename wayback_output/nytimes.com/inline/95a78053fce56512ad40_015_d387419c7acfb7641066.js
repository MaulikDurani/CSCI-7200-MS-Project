(function() {
    // Check for template type: standard, minimal, or blank
    var templateType   = "template-" + ("" || "standard");
    // Check for icon style options
    var templateStyle  = "template-option-" + ("" || "black-icons");
    // Check for dark mode flag
    var isDarkMode     = "".match(/y|yes|true/) !== null;
    var darkMode       = (isDarkMode) ? " " + "template-mode-dark" : "";
    // Check for feature style flag
    var isFeatureStyle = "".toLowerCase().match(/feature|featured|feat/) !== null;
    var featureStyle   = (isFeatureStyle) ? "template-style-feature" : "template-style-standard";
    // Set classes on body element
    var tBody          = document.body.classList.add(...[templateType.trim(), templateStyle.trim(),
      darkMode.trim(), featureStyle.trim()].filter(d => !!d));
  })();