var userAgent = window.navigator.userAgent || window.navigator.vendor || window.opera;
    var  inAndroid = userAgent.indexOf('nyt_android') !== -1;
    var  iniOS = userAgent.indexOf('nytios') !== -1;
    if (inAndroid || iniOS) document.documentElement.classList.add('NYTApp');