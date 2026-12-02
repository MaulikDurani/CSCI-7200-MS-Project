if (window.archive_analytics) {
  window.archive_analytics.send_pageview_on_load(window.archive_analytics);
  window.archive_analytics.process_url_events(window.location);
  var vs = window.archive_analytics.get_data_packets();
  for (var i in vs) {
    vs[i]['cache_bust']=Math.random();
    vs[i]['server_ms']=28;
    vs[i]['server_name']="www10.us.archive.org";
      }

  if (document.querySelectorAll('.more_search').length) {
    window.archive_analytics.send_scroll_fetch_base_event();
  }
}