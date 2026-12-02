for ( var i in { submit: true, change: true, focusin: true } ) {
  eventName = "on" + i;
  if ( ! ( eventName in window ) ) {
    window[eventName] = false;
  }
}