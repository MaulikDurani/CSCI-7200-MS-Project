;try{/*challenge*/
(function () {
  'use strict';

  // eslint-disable-next-line no-restricted-syntax
  function challenge({ isEnabled }) {
      if (!isEnabled) {
          return;
      }
      let isRedirectRequested = false;
      function redirect(target) {
          if (!isRedirectRequested) {
              isRedirectRequested = true;
              window.location.href = target;
          }
      }
      function getRedirectTarget(parameter) {
          return `${parameter}=${encodeURIComponent(window.location.href)}`;
      }
      const observer = new PerformanceObserver((list)=>{
          for (const entry of list.getEntries()){
              if (entry.serverTiming) {
                  for (const serverEntry of entry.serverTiming){
                      if (serverEntry.name !== 'challenge') {
                          return;
                      }
                      const { origin } = new URL(entry.name);
                      redirect(origin + serverEntry.description + '?' + getRedirectTarget('back'));
                  }
              }
          }
      });
      observer.observe({
          entryTypes: [
              'navigation',
              'resource'
          ]
      });
  }

  return challenge;

})()({"isEnabled":false});} catch (e) {e.__inline_tag = "challenge.js"; e.name = `[challenge.js] ${e.name}`; throw e;};