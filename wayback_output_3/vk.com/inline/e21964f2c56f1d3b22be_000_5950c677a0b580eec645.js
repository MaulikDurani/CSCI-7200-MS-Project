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
      var alert = '<div class="OldBrowser__container" style="width:960px;">  VK sisteminde h&#305;zl&#305; ve hatas&#305;z &#231;al&#305;&#351;&#305;lmas&#305; i&#231;in <a href="/badbrowser.php?source=old_browser_alert" target="_blank">bu veb*taray&#305;c&#305;lerin</a> birisini kurun.  <span class="OldBrowser__close" onclick="hideOldBrowser();"></span></div>';
      alertCont = document.createElement('div');
      alertCont.className = 'OldBrowser';
      alertCont.id = 'old_browser_wrap';
      alertCont.innerHTML = alert;
      document.body.appendChild(alertCont);
      trackOldBrowserEvent('showAlert');
    } else if (!('Promise' in window && 'finally' in Promise.prototype)) {
      trackOldBrowserEvent('noFinally');
    }
  } catch(e) {}
}
checkOldBrowser();
})();
var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('4') || 4,
  id: 0,
  intnat: '1' ? true : false,
  host: 'vk.com',
  loginDomain: 'https://login.vk.com/',
  lang: 82,
  loaderNavSection: '',
  rtl: parseInt('') || 0,
  version: 14234376,
  stDomains: 0,
  stDomain: '',
  stExcludedMasks: ["loader_nav","lang"],
  zero: false,
  contlen: 12318,
  loginscheme: 'https',
  ip_h: 'c649f22315f2768e96',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1581830548,
  tz: 10800,
  pd: 0,
  css_dir: '',
  vcost: 7,
  time: [2020, 2, 16, 8, 22, 28],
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

  pe: {"search_attempt_stats":1,"search_position_stats":1,"article_poll":1,"vk_apps_svg_qr":1,"upload.send_upload_stat":1,"push_notifier":1,"audio_search_new_catalog":1,"audio_recommendations_new_catalog":1,"story_reactions_web":1,"notify_new_events_box":1,"web_ajax_json_object":1,"mini_apps_web_add_to_favorites":1,"cookie_secure_default_true":1,"mvk_skeleton_animation":1,"mvk_new_info_snackbar":1,"market_with_products_of_groups":1,"widgets_xdm_same_origin":1,"stickers_money_transfer_suggestions":1,"gifts_stickers_preview_tooltips":1,"performance_box_opening":1,"chrome_global_media_controls":1,"easy_market_promote_new_payment":1},
  countryISO: 'US',
};;vk.rv="23129";;if (!window.constants) { window.constants = {Groups: {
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
  'cmodules/web/common_web.js' : {v: '115'},
  'common.css':{v:77275319891},'base.css':{v:1},'fonts_utf.css':{v:1},'fonts_cnt.css':{v:6906461068}
  ,'cmodules/bundles/audioplayer.82e9334364bc436294e9.js':{v:'a486adfe5cbc864bfd35'},'cmodules/bundles/common.5e4d1a8c6a9f89924e26.js':{v:'1063fbe95b6e4a73c3e3'},'cmodules/web/common_web.461df297c081df34980c.js':{v:'44d14cb771b28aff1d1bf657c966e497'},'lang82_0.js': {v: 26363842},'index.css':{v:26421012089},'cmodules/web/index.2dfd77f8d27c543c26c7.js':{v:'05243ef333f025db60ee4e481dd47d1f'},'cmodules/web/index.js':{v:34},'login.css':{v:34695318047},'ui_controls.css':{v:23624132863},'ui_controls.js':{v:847549402},'cmodules/web/time_spent.10cb2e76ce9c3da97b28.js':{v:'8391bb65d560db0e5115'},'cmodules/web/time_spent.js':{v:2},'cmodules/web/page_layout.c24813bab9859633659b.js':{v:'2ac4f93f50318b94d97f'},'cmodules/web/page_layout.js':{v:1},'cmodules/bundles/6f8e323c10c73c1d3201e061de48a706.3a587b6a7b84fae81003.js':{v:'99c22e8228dd19ecbae7'},'cmodules/web/ui_common.63e77cc0588a65f4963b.js':{v:'adad1034733877c82492a7832b73fd14'},'ui_common.js':{v:6},'ui_common.css':{v:21938866008},'cmodules/web/likes.641ad33059d5abc81fe3.js':{v:'646c0c29843d2b7f36bca33af97c8e51'},'cmodules/web/likes.js':{v:1},'cmodules/web/grip.2087c2f9439be42e0de4.js':{v:'7c05e6cf5924f34f4439dac108e36e8d'},'cmodules/web/grip.js':{v:1}
}
var abp;