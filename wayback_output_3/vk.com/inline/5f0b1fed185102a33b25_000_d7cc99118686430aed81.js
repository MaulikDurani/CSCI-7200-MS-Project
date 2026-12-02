var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('4') || 4,
  id: 0,
  intnat: '' ? true : false,
  host: 'vk.com',
  lang: 0,
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 15355741,
  stDomains: 0,
  stDomain: '',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 11651,
  loginscheme: 'https',
  ip_h: '6a27b63eaf5be3847f',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1565916863,
  tz: 10800,
  pd: 0,
  css_dir: '',
  vcost: 7,
  time: [2019, 8, 16, 3, 54, 23],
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

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  tnsPixelType: 'unauth',
  tnsPixelSocdem: '13',

  pe: {"search_attempt_stats":1,"search_position_stats":1,"article_podcasts":1,"article_embeds":1,"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"show_done_box_new":1,"push_notifier":1,"timezone_new_method":1,"notify_new_events_box":1}
};;vk.rv="20519";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '73'},
  'common.css' : {v: 65450703817},'fonts_cnt.css' : {v: 2660709036},'fonts_utf.css' : {v: 0}
  ,'cmodules/bundles/audioplayer.ece50c148b84facc5f19.js':{v:'c606cbbd339cfece4a3c'},'cmodules/bundles/common.6ca908ab5bb31cdc8160.js':{v:'7bade18861d73dfe6c5c'},'cmodules/web/common_web.96278bc861e8931a01b0.js':{v:'fb6b7e0aca73814dde0858aaba1abc9c'},'lang0_0.js': {v: 26098614},'index.css':{v:23805278257},'index.js':{v:3114494457},'login.css':{v:29241256895},'ui_controls.css':{v:22196472861},'ui_controls.js':{v:1243070952},'time_spent.js':{v:732637085},'cmodules/web/page_layout.71b539819288d4415c06.js':{v:'1d06e75a794df5e63c5f'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/8ee9eeac204373e7d7ccc72623374ade.bcc8787fb298076f6d8c.js':{v:'c9f8154d7dfaa0c88e57'},'cmodules/web/ui_common.65ccf9c7ce765324edc1.js':{v:'4dc4a7cf8c447e84f4a7df5a35bb58da'},'ui_common.js':{v:6},'ui_common.css':{v:21103273423},'cmodules/web/likes.aeefe6d19a1e8fca36d6.js':{v:'1824b717285ff61891b793b1c56d6e4b'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.116532d6a9b97e2be8dc.js':{v:'585e7b88b48d4a00f34b49b70ac48e30'},'cmodules/web/grip.js':{v:1}
}
var abp;