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
    if (!('noModule' in HTMLScriptElement.prototype)) {
      exposeGlobals();
      var alert = '<div class="OldBrowser__container" style="width:960px;">  For speed and stability when using VK, install <a href="/badbrowser.php?source=old_browser_alert" target="_blank">one of these browsers</a>.  <span class="OldBrowser__close" onclick="hideOldBrowser();"></span></div>';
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
  al: parseInt('3') || 4,
  id: 0,
  intnat: '1' ? true : false,
  host: 'vk.com',
  loginDomain: 'https://login.vk.com/',
  lang: 3,
  statsMeta: {"platform":"web2","st":false,"time":1587007872,"hash":"zZ1FpZrWDQbm8GnFzevolJWbMpdmImqXhKR0V0aEtaH"},
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 6627226,
  stDomains: 0,
  stDomain: '',
  wsTransport: 'https://stats.vk-portal.net',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 12470,
  loginscheme: 'https',
  ip_h: 'c649f22315f2768e96',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1587007872,
  tz: 10800,
  pd: 0,
  css_dir: '',
  vcost: 7,
  time: [2020, 4, 16, 6, 31, 12],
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
  push_hash: '773350a7cb558daad3',

  audioInlinePlayerTpl: "<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>",

  tnsPixelType: 'unauth',
  tnsPixelSocdem: '13',

  pe: {"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"audio_search_new_catalog":1,"search_al_show_more":1,"story_reactions_web":1,"notify_new_events_box":1,"web_ajax_json_object":1,"mini_apps_web_add_to_favorites":1,"cookie_secure_default_true":1,"mvk_new_info_snackbar":1,"market_with_products_of_groups":1,"apps_promo_share_story":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"web2_story_box_enabled":1,"gifts_stickers_preview_tooltips":1,"performance_box_opening":1,"easy_market_promote_new_payment":1,"navigation_timespent":1,"mvk_mediascope_counter":1,"market_item_recommendations_view_log":1,"market_item_others_view_log":1,"web_stats_transport_story_view":1},
  countryISO: 'US',
};;vk.rv="24020";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '164'},
  'common.css':{v:74176267532},'base.css':{v:1},'fonts_utf.css':{v:1},'fonts_cnt.css':{v:6906461068}
  ,'cmodules/bundles/audioplayer.b5576db90d42d083aa58.js':{v:'866e699073c47322c95f'},'cmodules/bundles/common.2434ec0434e5c1c8e088.js':{v:'371a06859f6094685468'},'cmodules/web/common_web.488f3edbf171d7e30507.js':{v:'38e96b36a37a274435b1f93db6490c3f'},'lang3_0.js': {v: 26450131},'index.css':{v:26432437966},'cmodules/web/index.cb6d05ded33b1c674cab.js':{v:'15a1dd6456ddeb7bb7100c9db5542349'},'cmodules/web/index.js':{v:34},'login.css':{v:34144517589},'ui_controls.css':{v:20064489553},'ui_controls.js':{v:3874811298},'cmodules/web/jobs_devtools_notification.f763b2dbc42558219fc1.js':{v:'f61645435e883a1e8b9e02e5ca31eba2'},'cmodules/web/jobs_devtools_notification.js':{v:1},'cmodules/web/page_layout.2fb352546712faa9cc33.js':{v:'81d4bf3ed748249c34f1'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/40078178da81a2a294c33d2feddcc76c.bc8473a712e22f821a5d.js':{v:'93299476685236438c18'},'cmodules/bundles/2bddcf8eba73bbb0902e1b2f9d33962b.398943f516a729749eb0.js':{v:'a346646ed8db83f74021'},'cmodules/web/ui_common.b0d491ec432ca32ab4a8.js':{v:'0771fdac7fffeb1b796afc15e84b8d78'},'ui_common.js':{v:6},'ui_common.css':{v:17681280406},'cmodules/bundles/f8a3b0b69a90b5305d627c89f0bd674e.0ddcf139530f9eca6bfb.js':{v:'55d06b92f78d1803b139'},'cmodules/web/likes.87babd4e4130bbeba2b2.js':{v:'c556455d5a20b80ee783f7665f8f94e1'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.5ff3e25002a6a954ae34.js':{v:'9ae2d08c49a8a319be229fcb44cb2394'},'cmodules/web/grip.js':{v:1}
}
var abp;