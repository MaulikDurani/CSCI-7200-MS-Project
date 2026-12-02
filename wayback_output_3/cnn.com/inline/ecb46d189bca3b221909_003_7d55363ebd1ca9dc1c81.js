(function(){
      function preloadScript(srcipt) {
        try {
          const preload = document.createElement('link');
          preload.href = srcipt.src;
          preload.rel = "preload";
          preload.as="script"
          preload.type="application/x-javascript"
          document.head.appendChild(preload);
        } catch(e) {
          console.error('ExternalScripts: error preloading script', e);
        }
      };
    preloadScript({ src: (function(){
  try {
    return window.env.ADOBE_LAUNCH_BUSINESS_ENABLED_SECTIONS.includes(window.CNN.contentModel.section) ? window.env.ADOBE_LAUNCH_SRC_BUSINESS : window.env.ADOBE_LAUNCH_SRC;

  } catch (e) {
    console.error('external-scripts: error generating tag-manager preload', e);
  }
})() });
preloadScript({ src: (function(){
  try {
    let src; if (window.CNN.contentModel.section === 'business') {
  src = window.CNN.contentModel.edition ? window.env.ADFUEL_BUSINESS_EDITION_SRC : window.env.ADFUEL_BUSINESS_SRC;
} else {
  src = window.CNN.contentModel.edition ? window.env.ADFUEL_CNN_EDITION_SRC : window.env.ADFUEL_CNN_SRC;
} return `${src}.min.js`;

  } catch (e) {
    console.error('external-scripts: error generating adfuel preload', e);
  }
})() });
preloadScript({ src: (function(){
  try {
    let src; if (window.CNN.contentModel.section === 'business') {
  src = window.CNN.contentModel.edition ? window.env.ADFUEL_BUSINESS_EDITION_SRC : window.env.ADFUEL_BUSINESS_SRC;
} else {
  src = window.CNN.contentModel.edition ? window.env.ADFUEL_CNN_EDITION_SRC : window.env.ADFUEL_CNN_SRC;
} return `${src}-body.min.js`

  } catch (e) {
    console.error('external-scripts: error generating adfuel preload', e);
  }
})() });
    }())