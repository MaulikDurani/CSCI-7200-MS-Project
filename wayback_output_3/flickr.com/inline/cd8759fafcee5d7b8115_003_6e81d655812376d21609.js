Weglot.initialize({
        api_key: 'wg_0a57b843dd2eb8584ade033db89f74c87'
    });
  
  Weglot.on("languageChanged", function(newLang, prevLang) {
  const html = document.querySelector('html')
  html.setAttribute('lang', newLang)
})