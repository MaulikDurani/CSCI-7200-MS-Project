(function reportToABRA() {
  if (!'//et.nytimes.com') return;
  var data = 'subject=ab-alloc&test=HOME_video_promo_media&variant=1_variant&url=' + encodeURIComponent(window.location.href) + '&instant=1&skipAugment=true\n';
  // send our ab-alloc events to EventTracker:
  var x = new XMLHttpRequest();
  x.withCredentials = true; // send cookies
  x.open('POST', '//et.nytimes.com');
  x.send(data);
}())