;try{/*linkPreloadFallback*/
(function () {
  'use strict';

  // eslint-disable-next-line no-restricted-syntax
  function linkPreloadFallback() {
      function isPreloadSupported() {
          return Boolean(document.createElement('link').relList?.supports?.('preload'));
      }
      if (!isPreloadSupported()) {
          document.querySelectorAll('link[rel="preload"]').forEach((link)=>{
              link.onload = '';
              link.rel = 'stylesheet';
          });
      }
  }

  return linkPreloadFallback;

})()({});} catch (e) {e.__inline_tag = "linkPreloadFallback.js"; e.name = `[linkPreloadFallback.js] ${e.name}`; throw e;};