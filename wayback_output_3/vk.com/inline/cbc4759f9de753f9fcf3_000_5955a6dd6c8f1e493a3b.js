(function() {
var alertCont;
function trackOldBrowserEvent(event) {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', '/badbrowser_stat.php?act=track&event=' + event);
  xhr.send();
}
function exposeGlobals() {
  window.hideOldBrowser = function() {
    alertCont.remove();
    var date = new Date();
    date.setTime(date.getTime() + (7 * 24 * 60 * 60 * 1000));
    var expiresDate = date.toGMTString();
    var domain = window.locDomain;
    document.cookie = 'remixoldbshown=1; expires=' + expiresDate + '; path=/' + (domain ? '; domain=.' + domain : '') + ';secure';
    trackOldBrowserEvent('hideAlert');
  }
}
function checkOldBrowser() {
  if(!document.body) {
    setTimeout(checkOldBrowser, 100);
    return;
  }
  try {
    if (!('CSS' in window && CSS.supports('display', 'flex')) || typeof Symbol === 'undefined') {
      exposeGlobals();
      var alert = '<div class="OldBrowser__container" style="width:960px;">  Встановіть <a href="/badbrowser.php?source=old_browser_alert" target="_blank">один з цих браузерів</a>, щоб робота VK була швидкою і стабільною.  <span class="OldBrowser__close" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      trackOldBrowserEvent('showAlert');
    }
  } catch(e) {}
}
checkOldBrowser();
})();
var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('4') || 4,
  id: 0,
  intnat: '' ? true : false,
  host: 'vk.com',
  lang: 1,
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 9588602,
  stDomains: 0,
  stDomain: '',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 11601,
  loginscheme: 'https',
  ip_h: '6a27b63eaf5be3847f',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1571183829,
  tz: 10800,
  pd: 0,
  css_dir: '',
  vcost: 7,
  time: [2019, 10, 16, 2, 57, 9],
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

  pe: {"search_attempt_stats":1,"search_position_stats":1,"article_podcasts":1,"article_embeds":1,"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"audio_artist_new_catalog":1,"story_reactions_web":1,"notify_new_events_box":1,"web_ajax_json_object":1,"mini_apps_web_add_to_favorites":1,"mvk_skeleton_animation":1,"mvk_new_info_snackbar":1}
};;vk.rv="21434";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '82'},
  'common.css' : {v: 77836769204},'fonts_cnt.css' : {v: 2660709036},'fonts_utf.css' : {v: 0}
  ,'cmodules/bundles/audioplayer.90c0beb0e615e5163000.js':{v:'cb251f2e2bbf7fe2ce9b'},'cmodules/bundles/common.37f5b7529a9990419848.js':{v:'32367ebc04521383700e'},'cmodules/web/common_web.167cdbafc710489bdc2d.js':{v:'ed3e8f4d8832d2046a497c7f4f94be12'},'lang1_0.js': {v: 26186397},'index.css':{v:22384517120},'cmodules/web/index.98a529c202242f79783e.js':{v:'85786f0aebffcdc651160dca58bb56fa'},'cmodules/web/index.js':{v:34},'login.css':{v:34418894359},'ui_controls.css':{v:23428687881},'ui_controls.js':{v:606078431},'cmodules/web/time_spent.884bb942dcc3275c0f29.js':{v:'a71b5c2d6d495fa2d2a6'},'cmodules/web/time_spent.js':{v:2},'cmodules/web/page_layout.2282033a687c7ee646b6.js':{v:'84b228768e0c9057b35a'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/a0695912ff27d00306b79cb1d9e5a7be.a75708dc5fcad49bd7a7.js':{v:'09b309cbeee75c2ab421'},'cmodules/bundles/cd736fe34acb680ee846b48dbacd00f8.f6ecb4e51f7a8cbc5af7.js':{v:'a7da2fd9801db4b847b1'},'cmodules/web/ui_common.5b8bebc26eb67eb1af7e.js':{v:'9901506e86ef7d857c87add0c367e3b8'},'ui_common.js':{v:6},'ui_common.css':{v:20697220219},'cmodules/web/likes.dde881e1bce4d3d4f026.js':{v:'e3548937b3c51e03daca0973a56e4e25'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.d60ef0999c9cc79bf2a0.js':{v:'e7496bee9523147cca186e1b514a2c1c'},'cmodules/web/grip.js':{v:1}
}
var abp;