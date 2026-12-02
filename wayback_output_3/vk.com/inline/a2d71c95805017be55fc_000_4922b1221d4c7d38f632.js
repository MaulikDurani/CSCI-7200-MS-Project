var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('3') || 4,
  id: 0,
  intnat: '' ? true : false,
  host: 'vk.com',
  lang: 0,
  rtl: parseInt('') || 0,
  version: 802003156858,
  stDomains: 0,
  zero: false,
  contlen: 12261,
  loginscheme: 'https',
  ip_h: '0374001fc9f4526c98',
  vc_h: '98ecfe406a290df56f9d669dfd957e25',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('13') || 13,
  ts: 1476609245,
  tz: 10800,
  pd: 0,
  pads: 1,
  css_dir: '',
  vcost: 7,
  time: [2016, 10, 16, 12, 14, 5],
  sampleUser: -1, spentLastSendTS: new Date().getTime(),
  a11y: 0,

  pr_tpl: "<div class=\"pr %cls%\" id=\"%id%\"><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><div class=\"pr_bt\"><\/div><\/div>",

  audioParams: {"addHash":"","deleteHash":"","audioInlinePlayerTpl":"<div class=\"audio_inline_player _audio_inline_player no_select\">\n  <div class=\"audio_inline_player_right\">\n    <div class=\"audio_inline_player_volume\"><\/div>\n  <\/div>\n  <div class=\"audio_inline_player_left\">\n    <div class=\"audio_inline_player_progress\"><\/div>\n  <\/div>\n<\/div>"}
};

window.locDomain = vk.host.match(/[a-zA-Z]+\.[a-zA-Z]+\.?$/)[0];
var _ua = navigator.userAgent.toLowerCase();
if (/opera/i.test(_ua) || !/msie 6/i.test(_ua) || document.domain != locDomain) document.domain = locDomain;
var ___htest = (location.toString().match(/#(.*)/) || {})[1] || '', ___to;
if (vk.al != 1 && ___htest.length && ___htest.substr(0, 1) == vk.navPrefix) {
  if (vk.al != 3 || vk.navPrefix != '!') {
    ___to = ___htest.replace(/^(\/|!)/, '');
    if (___to.match(/^([^\?]*\.php|login|mobile)([^a-z0-9\.]|$)/)) ___to = '';
    location.replace(location.protocol + '//' + location.host + '/' + ___to);
  }
}

var StaticFiles = {
  'common.js' : {v: 1136},
  'fonts_cnt.css' : {v: 2696088870},
'common.css': {v: 3843198751}
  ,'lang0_0.js':{v:6749},'index.css':{v:1709741551},'index.js':{v:752775373},'login.css':{v:1643917202},'ui_controls.css':{v:673147432},'ui_controls.js':{v:3165552795},'ui_common.js':{v:2676309583},'ui_common.css':{v:582606628},'audioplayer.js':{v:833255081}
}
var abp;