var vk = {
  ads_rotate_interval: 120000,
  al: parseInt('2') || 4,
  id: 0,
  intnat: '' ? true : false,
  host: 'vk.com',
  lang: 0,
  rtl: parseInt('') || 0,
  version: 19086,
  stDomains: 0,
  zero: false,
  contlen: 8584,
  loginscheme: 'https',
  ip_h: '508d00cc9ae90755a8',
  vc_h: '2aeef08f47aacc2ce06ea9590e20576c',
  navPrefix: '/',
  dt: parseInt('0') || 0,
  fs: parseInt('11') || 11,
  ts: 1455606761,
  tz: 10800,
  pd: 0,
  pads: 1,
  vcost: 7,
  time: [2016, 2, 16, 10, 12, 41],
  sampleUser: -1, spentLastSendTS: new Date().getTime()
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
  'common.js' : {v: 1129},
  'common.css': {v: 511},
  'ie6.css'   : {v: 26},
  'ie7.css'   : {v: 18}
  ,'lang0_0.js':{v:6693},'index.css':{v:27},'index.js':{v:33},'uncommon.css':{v:93}
}