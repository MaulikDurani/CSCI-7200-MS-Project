var isOperaMini = (navigator.userAgent.indexOf('Opera Mini') > -1);
      if (isOperaMini) {
        var root = document.documentElement;
        root.className += " opera-mini";
      }
      if(!core){ var core = {}; }
      core.globalPrepend = 'body';