if (window.NYTD.Abra('vi-ads-et') || (window.NYTD.Abra('DFP_prioritize_defer') !== null && window.NYTD.Abra('MKT_Redbird_US') === 'Outside_Redbird')) {
    window.addEventListener('beforeunload', function(e) {
  function measureExit() {
    try {
      var time;
      if (performance) {
        performance.mark('exit-event');
        performance.measure('visit-time', 'responseStart', 'exit-event');
        time = performance.getEntriesByName('visit-time')[0].duration;
      }
      return time;
    } catch (err) {
      // move on
    }
  };

  var etUrl = 'https://et.nytimes.com/';
  var data = 'url=' + window.location.href +
    '&referrer=' + document.referrer +
    '&subject=module-interactions' +
    '&moduleData=%7B%22module%22%3A%22nyt-vi-exit-pixel%22%2C%22eventName%22%3A%22Impression%22%2C%22action%22%3A%22Impression%22%2C%22mData%22%3A%22' + measureExit() + '%22%7D' +
    '&page_view_id=' + window.NYTD.PageViewId.current +
    '&sourceApp=nyt-vi&instant=1' +
    '&_=' + Date.now();
  if ('sendBeacon' in navigator) {
    navigator.sendBeacon(etUrl, data);
  }
});
  }