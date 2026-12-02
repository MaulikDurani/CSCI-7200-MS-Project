// Get cookie value by name
function getCookie(name) {
  var value = '; ' + document.cookie;
  var parts = value.split('; ' + name + '=');
  return (parts.length === 2) ? parts.pop().split(';').shift() : null;
};

$(document).ready(() => {
  var country = getCookie('country');
  if (country) {
    var html = document.documentElement;
    html.setAttribute('data-country', country.toLowerCase());


    $('.whatis-container').click(function() {
      ga('send', 'event', 'takeover', 'link click', 'whatis bubble', 'whatis.snapchat.com')
    })
  }
});
