if (window.archive_analytics) {
  var vs = window.archive_analytics.get_data_packets();
  for (var i in vs) {
    vs[i]['cache_bust']=Math.random();
    vs[i]['server_ms']=27;
    vs[i]['server_name']="www24.us.archive.org";
    vs[i]['service']='ao_2';
    vs[i]['ui3']=1455580442;
              }
  if(window.flights){
    window.flights.init();
  }
  if ($(".more_search").size()>0) {
    window.archive_analytics.send_scroll_fetch_base_event();
  }
}