function setCookie(name, value, options) {
    options = options || {};

    var expires = options.expires;

    if (typeof expires == "number" && expires) {
      var d = new Date();
      d.setTime(d.getTime() + expires * 1000);
      expires = options.expires = d;
    }
    if (expires && expires.toUTCString) {
      options.expires = expires.toUTCString();
    }

    //value = encodeURIComponent(value);

    var updatedCookie = name + "=" + value;

    for (var propName in options) {
      updatedCookie += "; " + propName;
      var propValue = options[propName];
      if (propValue !== true) {
        updatedCookie += "=" + propValue;
      }
    }

    document.cookie = updatedCookie;
  }

  function getCookie(name) {
    var matches = document.cookie.match(new RegExp(
      "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));

    return matches ? matches[1] : undefined;
    //return matches ? decodeURIComponent(matches[1]) : undefined;
  }

  function deleteCookie(name) {
    setCookie(name, "", {
      expires: -1
    })
  }

  document.addEventListener("DOMContentLoaded", function () {
    var urlParam = function (name) {
      var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
      if (results == null) {
        return null;
      }
      else {
        return results[1] || 0;
      }
    }

    /*Проверяем есть ли utm-метка*/
    var utm_source = urlParam('utm_source');
    var utm_medium = urlParam('utm_medium');
    if (utm_source) {
      if (utm_medium != "self" && utm_source != "trg_wlc") {
        var source = utm_source;
        var trackId = getTrackId();
        var landingUrl = getLandingUrl();

        setNewCookie(source, trackId, landingUrl);
        setDimensions(source, trackId, landingUrl);
      }
    } else {
      /*Ищем в куках параметры*/
      var source = getCookie('nic_source');
      var trackId = getCookie('nic_trackid');
      var landingUrl = getCookie('nic_landingurl');

      if (source && trackId && landingUrl) {
        setDimensions(source, trackId, landingUrl);
      } else {
        clearDimensions("", "", "");
      }
    }

    function setNewCookie(sorurce, trackId, landingUrl) {
      deleteCookie('nic_source');
      deleteCookie('nic_trackid');
      deleteCookie('nic_landingurl');

      setCookie('nic_source', sorurce, {expires: 3600 * 24 * 30, path: "/", domain: ".nic.ru"});
      setCookie('nic_trackid', trackId, {expires: 3600 * 24 * 30, path: "/", domain: ".nic.ru"});
      setCookie('nic_landingurl', landingUrl, {expires: 3600 * 24 * 30, path: "/", domain: ".nic.ru"});
    }

    function setDimensions(sorurce, trackId, landingUrl) {
      ga('set', 'dimension6', sorurce);
      ga('set', 'dimension7', trackId);
      ga('set', 'dimension8', landingUrl);
      ga('send', 'event', 'user', 'view page from source', '', {nonInteraction: true});
    }

    function clearDimensions(sorurce, trackId, landingUrl) {
      ga('set', 'dimension6', sorurce);
      ga('set', 'dimension7', trackId);
      ga('set', 'dimension8', landingUrl);
      ga('send', 'event', 'user', 'view page without source', '', {nonInteraction: true});
    }

    function getTrackId() {
      var uid = getCookie('uid');
      var timestamp = new Date().getTime();

      return uid + timestamp;
    }

    function getLandingUrl() {
      return location.href;
    }

  });