var uxel = ux.eldorado || {};
uxel.fns = [];
uxel.ready = function ready(fn) { uxel.fns.push(fn); };
uxel.data = {
  app: 'sales',
  ssoApp: 'www',
  market: 'en-us',
  uiTheme: 'brand2.0',
  languageName: 'English',
  countryName: 'United States',
  appAlias: 'salesvs',
  version: '1.5.100',
  currency: 'USD',
  split: 'brand2.0',
  plId: '1',
  context: {
    isrslr: false,
    isgd: true,
    issppl: false,
    isspgd: false
  },
  tokens: {
    loginApp: '%7B%7Bpc%3Aloginapp%7D%7D',
    loginPath: '%7B%7Bpc%3Acurrentpage%7D%7D'
  },
  impression: 'uxp.eld.int.salesheader.salesvs.impression',
  shopperId: '',
  env: 'prodPhx',
  manifest: 'salesheader',
  urlArgs: '?pc=urlargs',
  formats: {
    sfullname: '%7Bf%7D%20%7Bl%7D',
    smenu: '%7Bf%7D'
  },
  thirdParty: {},
  inappHelpSupported: 'false',
  utilityChatSupported: 'false'
};
uxel.texts = {
  inappHelpTitle: 'Help'
};
uxel.urls = { };
ux.eldorado = uxel;