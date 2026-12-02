(function browserDeprecation(n) {
    
  var _r=false;
  var _u=n&&n.userAgent;
  var _iv=_u&&_u.match(/(MSIE (\d+))|(Trident.+rv:(\d+))/);
  if(_iv&&_iv.length==5) {
    var _siv=_iv[2]||_iv[4];
    _iv=parseInt(_siv,10);
    if(_iv<=undefined) {
      _r=true;
    }
  }
  var _ev=!_r&&_u&&_u.match(/Edge\/(\d+)/);
  if(_ev&&_ev.length==2) {
    var _sev=_ev[1];
    _ev=parseInt(_sev,10);
    if(_ev<=undefined) {
      _r=true;
    }
  }
  if(_r) location.href='undefined';
  
  })(navigator);