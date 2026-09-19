if (!window.LI) { window.LI = {}; }
 LI.RUM = LI.RUM || {};

 (function(RUM, win) {

 var doc = win.document;

 RUM.flags = RUM.flags || {};
 RUM.flags['host-flag'] = "control";
 RUM.flags['pop_beacons_frequency'] = "n10-ap0-va0-tx0-sg0-db0-hk0-sp0-ln0-ch0-sy0-mu0-mi0";
 RUM.flags['rs_timings_individual'] = "n5000";
 RUM.flags['rs_timings_individual_detail'] = "enabled";

 RUM.urls = RUM.urls || {};
 RUM.urls['rum-track'] = "\/lite\/rum-track?csrfToken=ajax%3A1231079299489523757";
 RUM.urls['boomerang-bw-img'] = "https:\/\/static.licdn.com\/scds\/common\/u\/lib\/boomerang\/0.9.edge.4ab208445a\/img\/";

 RUM.base_urls = RUM.base_urls || {};
 RUM.base_urls['permanent_content'] = "https:\/\/static.licdn.com\/scds\/common\/u\/";
 RUM.base_urls['versioned_content'] = "https:\/\/static.licdn.com\/scds\/concat\/common\/";
 RUM.base_urls['media_proxy'] = "https:\/\/media.licdn.com\/media-proxy\/";

 RUM.serverStartTime = 1.481828533196E12;

 RUM.enabled = true;

 function getRumScript() {
 var node = doc.body || doc.head || doc.getElementsByTagName('head')[0],
 script = doc.createElement('script');
 script.src = 
 ["https://static.licdn.com/scds/concat/common/js?h=ed29nkjpsa16bhrjq4na16owq-1mucgfycc664m7vmhpjgqse65-1l5rurej3h44qodo5rn0cdvyn-8om6v2ckrxsbnwf40t9ta8a7e-8jlhg6lqacthgadello7fgxzm-28w7d5j2k2jtil9ncckolke4m-9jzlwicvu376y9q4vjq77y5ks-1m0whdrwis44c1hoa9mrwhlt4-1uvutm1mpyov7rqhtcf8fksby-aac54ic1fmca5xz1yvc5t9nfe-1hn40w0bomeivihj9lopp4hp2-c0121povror81d0xao0yez4gy"]
 [0];
 node.appendChild(script);
 }

 if (win.addEventListener) {
 win.addEventListener('load', getRumScript);
 }
 else {
 win.attachEvent('onload', getRumScript);
 }

 }(LI.RUM, window));