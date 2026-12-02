;try{/*colorScheme*/
(function () {
  'use strict';

  // eslint-disable-next-line no-restricted-syntax
  function colorScheme({ colorSchemeMode, isForcedColorSchemeMode, colorSchemesMap }) {
      if (window.colorScheme) {
          let resultColorSchemeMode = colorSchemeMode;
          try {
              if (isForcedColorSchemeMode) {
                  resultColorSchemeMode = colorSchemeMode;
                  window.colorScheme.isModeSavingAllowed = false;
              }
          } catch (e) {}
          window.colorScheme.init({
              mode: resultColorSchemeMode,
              schemesMap: colorSchemesMap
          });
      }
  }

  return colorScheme;

})()({"colorSchemeMode":"auto","colorSchemesMap":{"bright_light":"vkcom_light","space_gray":"vkcom_dark"},"isForcedColorSchemeMode":false});} catch (e) {e.__inline_tag = "colorScheme.js"; e.name = `[colorScheme.js] ${e.name}`; throw e;};