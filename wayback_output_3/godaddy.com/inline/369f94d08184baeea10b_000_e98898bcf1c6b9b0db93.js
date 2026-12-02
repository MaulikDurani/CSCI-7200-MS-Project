var _v = navigator && navigator.userAgent && navigator.userAgent.match(/(MSIE (\d+))|(Trident.+rv:(\d+))/);
if(_v && _v.length==5) {
  var _sv = _v[2] || _v[4];
  _v = parseInt(_sv, 10);
  if(_v <= 11) {
    location.href = 'https://www.godaddy.com/upgrade-your-browser';
  }
}