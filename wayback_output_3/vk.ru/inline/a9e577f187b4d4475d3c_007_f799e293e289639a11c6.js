;try{/*colorSchemeSync*/
(function () {
  'use strict';

  // eslint-disable-next-line no-restricted-syntax
  function colorSchemeSync({ colorSchemeMode, colorSchemesMap }) {
      if (!window.CSS?.supports?.('color', 'var(--custom-property)')) {
          return;
      }
      const isDark = colorSchemeMode === 'dark' || colorSchemeMode === 'auto' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      const themeColor = isDark ? '#222222' : '#ffffff';
      const colorSchemeName = isDark ? 'space_gray' : 'bright_light';
      const colorScheme = isDark ? 'dark' : 'light';
      const scheme = colorSchemesMap?.[colorSchemeName] || colorSchemeName;
      document.body.setAttribute('scheme', scheme);
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', themeColor);
      document.querySelector('meta[name=color-scheme]')?.setAttribute('content', colorScheme);
  }

  return colorSchemeSync;

})()({"colorSchemeMode":"auto","colorSchemesMap":{"bright_light":"vkcom_light","space_gray":"vkcom_dark"},"isForcedColorSchemeMode":false});} catch (e) {e.__inline_tag = "colorSchemeSync.js"; e.name = `[colorSchemeSync.js] ${e.name}`; throw e;};