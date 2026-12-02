(function reportToABRA() {
  var data = 'subject=ab-alloc&test=HOME_media_emphasis&variant=0_control&url=' + encodeURIComponent(window.location.href) + '&instant=1&skipAugment=true\n';
  // send our ab-alloc events to EventTracker:
  var x = new XMLHttpRequest();
  x.withCredentials = true; // send cookies
  x.open('POST', '//et.nytimes.com');
  x.send(data);
}())