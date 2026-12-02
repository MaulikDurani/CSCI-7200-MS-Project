setInterval(function() {  
          if (window && location && /registration|login/.test(location.href)) {
            if (
                window.wsGenerator 
                && window.wsGenerator.settings 
                && Object.keys(window.wsGenerator.settings).length
                )
            window.wsGenerator.closeWidget();
          }
        }
        , 100)