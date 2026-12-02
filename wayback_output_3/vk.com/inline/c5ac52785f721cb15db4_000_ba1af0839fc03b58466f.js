var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('3') || 4,
  id: 0,
  intnat: '1' ? true : false,
  host: 'vk.com',
  lang: 3,
  rtl: parseInt('') || 0,
  version: 3014994,
  stDomains: 0,
  stDomain: '',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 11836,
  loginscheme: 'https',
  ip_h: 'f1bc9488e80ee21dc3',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1560644043,
  tz: 10800,
  pd: 0,
  css_dir: '',
  vcost: 7,
  time: [2019, 6, 16, 3, 14, 3],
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

  pe: {"search_attempt_stats":1,"search_position_stats":1,"article_podcasts":1,"article_embeds":1,"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1}
};;vk.rv="19686";;if (!window.constants) { window.constants = {Groups: {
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
    if (___to.match(/^([^\?]*\.php|login|mobile)([^a-z0-9\.]|$)/)) ___to = '';
    location.replace(location.protocol + '//' + location.host + '/' + ___to);
  }
}

var StaticFiles = {
  'cmodules/web/common_web.js' : {v: '57'},
  'common.css' : {v: 61290193170},'fonts_cnt.css' : {v: 2660709036}
  ,'cmodules/bundles/audioplayer.8c06878462545cf60647.js':{v:'4b8f04c2a1477e3af69c'},'cmodules/bundles/common.5786d70b7b25d846fddf.js':{v:'9c3b530fab2b032fe822'},'cmodules/web/common_web.0ef19d8ed7929da5b932.js':{v:'75f370f9eb801d7f7259cbfa0f2f16d4'},'lang3_0.js': {v: 26010734},'index.css':{v:22362560447},'index.js':{v:3114494457},'login.css':{v:27471060606},'ui_controls.css':{v:20753755051},'ui_controls.js':{v:4261928241},'time_spent.js':{v:732637085},'cmodules/web/page_layout.548601cd231e2a16afa9.js':{v:'aeffda50a869bf8e3511'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/e99d9ec427a95a8c4756f1f34e6c7fd7.2e34d91c4ddbe8a21da8.js':{v:'32d8458a28c775178c09'},'cmodules/web/ui_common.aa84634c7d60a62cf69c.js':{v:'2ee7c4d1223c69a2f21ef70d435719be'},'ui_common.js':{v:6},'ui_common.css':{v:19660555613},'cmodules/web/likes.d40cba67cb0322c892cb.js':{v:'d0f563886e0eddfcc3e8ef5d46dce07d'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.58200de46000b4ce2e16.js':{v:'87d6f3413afa9bbff7ef357a1ae6aec3'},'cmodules/web/grip.js':{v:1}
}
var abp;