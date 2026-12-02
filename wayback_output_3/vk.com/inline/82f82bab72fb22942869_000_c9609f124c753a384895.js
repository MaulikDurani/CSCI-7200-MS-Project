var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('3') || 4,
  id: 0,
  intnat: '1' ? true : false,
  host: 'vk.com',
  loginDomain: 'https://login.vk.com/',
  lang: 6,
  statsMeta: {"platform":"web2","st":false,"time":1592263388,"hash":"qynobkmMtnKqkquNqEPsxIybdN0lRSnzMSkWTNXSfa8"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 10875633,
  stDomains: 0,
  stDomain: '',
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 13241,
  loginscheme: 'https',
  ip_h: '5f8b4556bd6d69c9ca',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1592263388,
  tz: 10800,
  pd: 0,
  css_dir: '',
  vcost: 7,
  time: [2020, 6, 16, 2, 23, 8],
  sampleUser: -1, spentLastSendTS: new Date().getTime(),
  a11y: 0,
  statusExportHash: '',
  audioAdsConfig: {"_":"_"},
  longViewTestGroup: "every_view",
  cma: 1,
  lpConfig: {
    enabled: 0,
    key: '',
    ts: 0,
    url: '',
    lpstat: 0
  },

  pr_tpl: "<div class=\"pr %cls%\" id=\"%id%\"><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><\/div>",
  push_hash: '8f025b90ef4d3a349d',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  pe: {"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"story_reactions_web":1,"notify_new_events_box":1,"web_ajax_json_object":1,"mini_apps_web_add_to_favorites":1,"mini_apps_web_add_to_menu":1,"cookie_secure_default_true":1,"mvk_new_info_snackbar":1,"apps_promo_share_story":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"bridge_mobile_story_box_enabled":1,"gifts_stickers_preview_tooltips":1,"easy_market_promote_new_payment":1,"navigation_timespent":1,"mvk_mediascope_counter":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1,"registration_item_stat":1,"mvk_lazy_static_reload":1,"notifications_view_new":1,"add_from_field_to_docs_box":1,"ads_market_autopromotion_bookmarks_stats":1,"web_stats_stage_url":1,"network_audio_fragment_stalled":1,"mini_apps_web_call_api_form_data":1,"goodbrowser_version_stats":1},
  countryISO: 'DE',
};;vk.rv="24875";;if (!window.constants) { window.constants = {Groups: {
  GROUPS_ADMIN_LEVEL_USER: 0,
  GROUPS_ADMIN_LEVEL_MODERATOR: 1,
  GROUPS_ADMIN_LEVEL_EDITOR: 2,
  GROUPS_ADMIN_LEVEL_ADMINISTRATOR: 3,
  GROUPS_ADMIN_LEVEL_HOST: 4,
  GROUPS_ADMIN_LEVEL_EVENT_CREATOR: 5,
  GROUPS_ADMIN_LEVEL_CREATOR: 6,
  GROUPS_ADMIN_PSEUDO_LEVEL_ADVERTISER: 100
}}; };

window.locDomain = vk.host.match(/[a-zA-Z]+\.[a-zA-Z]+\.?$/)[0];
var _ua = navigator.userAgent.toLowerCase();
if (/opera/i.test(_ua) || !/msie 6/i.test(_ua) || document.domain != locDomain) document.domain = locDomain;
var ___htest = (location.toString().match(/#(.*)/) || {})[1] || '', ___to;
___htest = ___htest.split('#').pop();
if (vk.al != 1 && ___htest.length && ___htest.substr(0, 1) == vk.navPrefix) {
  if (vk.al != 3 || vk.navPrefix != '!') {
    ___to = ___htest.replace(/^(\/|!)/, '');
    if (___to.match(/^([^\?]*\.php|login|mobile|away)([^a-z0-9\.]|$)/)) ___to = '';
    location.replace(location.protocol + '//' + location.host + '/' + ___to);
  }
}

var StaticFiles = {
  'cmodules/web/common_web.js' : {v: '184'},
  'common.css':{v:59820918081},'base.css':{v:118748516256},'fonts_utf.css':{v:1},'fonts_cnt.css':{v:7802460376}
  ,'cmodules/bundles/audioplayer.70038dcd1ba47e0ac30d.js':{v:'1f17233e3323ba5d5fba'},'cmodules/bundles/common.5ec83a9f51f0103416fb.js':{v:'50a5e6eba8838297efe3'},'cmodules/web/common_web.5b8f726c60d436509a6a.js':{v:'33ec62a4c554b3f5a0707d1cba70af98'},'lang6_0.js': {v: 26537723},'index.css':{v:23006730575},'cmodules/web/index.f66cefd0a947574a14ed.js':{v:'3fe0fe8b40b35b162e8cd416c69f9667'},'cmodules/web/index.js':{v:34},'login.css':{v:26706176337},'ui_controls.css':{v:22328735541},'ui_controls.js':{v:3874811298},'cmodules/web/language.144349196a8d11ac6357.js':{v:'708df496bfedd03028986033d06b077a'},'cmodules/web/language.js':{v:2},'cookies_policy.css':{v:1},'cmodules/web/css_types.2f898a97085e04ad7d57.js':{v:'9e15c15e5a194587f329'},'cmodules/web/css_types.js':{v:1},'cmodules/web/jobs_devtools_notification.0a3a3eb1ef7c96dfc732.js':{v:'8a340c9d71dc54b64090080188feb15b'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.69d435fe784ab143f1b4.js':{v:'1dd01f86253485887fd6'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/4060411aa2c063eade7896c7daf24353.683b455b9c4740441adc.js':{v:'7519bffa059a40960aa5'},'cmodules/bundles/2bddcf8eba73bbb0902e1b2f9d33962b.7a534ccb21b729cb117f.js':{v:'eb2a1f6a7c004fd13ab4'},'cmodules/web/ui_common.69e6442fdfdb5e43d5ca.js':{v:'3647f18033e2ef84eea0ca661def1dee'},'ui_common.js':{v:6},'ui_common.css':{v:20510841813},'cmodules/bundles/f8a3b0b69a90b5305d627c89f0bd674e.cc97c09146e8da462da2.js':{v:'6f0dd750aa9444efd2fd'},'cmodules/web/likes.6dfcd09df276b474745b.js':{v:'9db703c7c6ebca40a2457456f016f964'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.efd2a4822cfcf9f54cda.js':{v:'7a2596c911d75655d59ff96bd39e6c7d'},'cmodules/web/grip.js':{v:1}
}
var abp;