let stylesLoaded = false, scriptLoaded = false;
function triggerInterval() {
  if (stylesLoaded && scriptLoaded) {
    setInterval(function() {
      if (window && location && /registration|login/.test(location.href)) {
        if (
          window.wsGenerator
          && window.wsGenerator.settings
          && Object.keys(window.wsGenerator.settings).length
        ) {
          window.wsGenerator.closeWidget();
        }
      }
    }, 100)
  }
}
window.addEventListener('load', () => {
  const style = document.createElement('link');
  style.setAttribute('rel', 'stylesheet');
  style.setAttribute('href', 'https://cdn.envybox.io/widget/cbk.css');
  style.addEventListener('load', () => {
    stylesLoaded = true;
    triggerInterval();
  });
  document.head.appendChild(style);

  const script = document.createElement('script');
  script.setAttribute('src', 'https://cdn.envybox.io/widget/cbk.js?wcb_code=05493a5d61fa380535b3ceae64504936');
  script.addEventListener('load', () => {
    scriptLoaded = true;
    triggerInterval();
  });
  document.head.appendChild(script);
});