;try{/*spaReady*/
(function () {
  'use strict';

  function htmlDecode(input) {
      const doc = new DOMParser().parseFromString(input, 'text/html');
      return doc.documentElement.textContent;
  }
  function addBodyAttributes(attrsObj) {
      for(const key in attrsObj){
          if (attrsObj.hasOwnProperty(key)) {
              const value = htmlDecode(attrsObj[key]);
              if (document.body.hasAttribute(key) && key === 'class') {
                  document.body.setAttribute(key, document.body.getAttribute(key) + ' ' + value);
              } else {
                  document.body.setAttribute(key, value);
              }
          }
      }
  }
  function moveTemplateElementToHead(templateId) {
      const prevElement = document.getElementById(templateId);
      if (!prevElement || prevElement.tagName !== 'TEMPLATE') {
          console.warn('Previous element is not <template>');
          return;
      }
      document.head.appendChild(prevElement.content);
      document.currentScript.remove();
      prevElement.remove();
  }
  function initFlushController() {
      window.FlushController = {
          moveTemplateElementToHead,
          addBodyAttributes
      };
      document.addEventListener('DOMContentLoaded', ()=>{
          delete window.FlushController;
      });
  }
  // eslint-disable-next-line no-restricted-syntax
  function spaReady() {
      initFlushController();
      function createReadySignal(event) {
          const state = {
              isReady: false,
              onReadyCallbacks: []
          };
          window[`on${event[0].toUpperCase()}${event.slice(1)}`] = (callback)=>{
              state.onReadyCallbacks.push(callback);
              if (state.isReady) {
                  callback();
              }
          };
          window[event] = ()=>{
              if (!state.isReady) {
                  state.isReady = true;
                  window.dispatchEvent(new CustomEvent(event));
              }
              for (let callback of state.onReadyCallbacks){
                  callback();
              }
          };
      }
      createReadySignal('spaReady');
      createReadySignal('layoutReady');
      createReadySignal('loaderNavReady');
  }

  return spaReady;

})()({});} catch (e) {e.__inline_tag = "spaReady.js"; e.name = `[spaReady.js] ${e.name}`; throw e;};