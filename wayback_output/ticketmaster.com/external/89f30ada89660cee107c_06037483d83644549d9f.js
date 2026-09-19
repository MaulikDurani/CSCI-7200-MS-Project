
// Copyright 2012 Google Inc. All rights reserved.
(function(w,g){w[g]=w[g]||{};w[g].e=function(s){return eval(s);};})(window,'google_tag_manager');(function(){

var data = {
"resource": {
  "version":"1025",
  
  "macros":[{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){return\"undefined\"!==typeof digitalData\u0026\u0026\"undefined\"!==typeof digitalData.transaction\u0026\u0026\"undefined\"!==typeof digitalData.transaction.transactionID\u0026\u00261\u003CdigitalData.transaction.transactionID.toString().length?\"yes\":\"no\"})();"]
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.attributes.venueID"
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){var a=\"47 24 91 107 141 1557 5289 9044 16388 16389 16505 16983 17012 17019 17020 17077 17098 19437 32771 32905 41109 41238 41355 41724 42031 50144 50721 57570 65585 65587 65791 66234 73790 73794 73807 74096 74614 74684 74687 82551 90210 90322 90381 99029 99288 107452 114697 114723 114982 115031 115636 115784 115798 172129 172548 180338 180339 180463 180996 188737 204807 205185 221834 221902 222653 229424 229425 229428 229776 229877 229953 237641 237676 246097 246812 256395 260395 279150 338855 369736 368675 369588 368934 415465 475416 475902 476096 476142\".split(\" \");\nreturn-1!==a.indexOf(",["escape",["macro",1],8,16],".toString())?\"yes\":\"no\"})();"]
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){return\"bundles.ticketmaster.com,promo.livenation.com,m.ticketmaster.com.mx,www.ticketmaster.com.mx,harrypotter.ticketmaster.com,embed.ticketmaster.com,innovation.ticketmaster.com,beta.ticketmaster.com,jobs.ticketmaster.com,summerconcertcash.livenationpromos.com,kickofftosummer.hvnlnna.com,identity.ticketmaster.com,theclassic.com,vipnation.com,www.livenationexperiences.com,www.livenationpremiumseats.com,www.livenationpremiumtickets.com,ticketmaster.com,ntr.ticketmaster.com,roktdemo.ticketmaster.com,www.ticketmaster.com.mx,m.ticketsnow.com,m.ticketexchangebyticketmaster.com,www.ticketsnow.com,www.ticketexchangebyticketmaster.com,ticketsnow.ticketmaster.com,insider.ticketmaster.com,www1.ticketmaster.com,www1.ticketmaster.ca,concerts1.livenation.com,www.livenation.com,m.ticketmaster.com,m.ticketmaster.ca,m.concerts.livenation.com,concerts.livenation.com,www.ticketmaster.ca,www.ticketmaster.com,houseofblues.com,help.ticketmaster.com,ncw.livenation.com,tmwr.ticketmaster.com,business.ticketmaster.com,queue.ticketmaster.com,deals.ticketmaster.com,tradedesk.ticketmaster.com,promo.ticketmaster.com,blog.ticketmaster.com,tradedeskpos.ticketmaster.com,lawnpass.livenation.com,help.livenation.com,fan-wallet.ticketmaster.com,lnlp.livenation.com,livenationforbrands.com,madonna.livenation.com,identity.ticketexchangebyticketmaster.com,identity.ticketsnow.com,identity.livenation.com,shop.ticketstoday.com,www.michaelrapino.com\"})();"]
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){var a=[\"256395\",\"415465\",\"434115\",\"434165\"];return-1!==a.indexOf(",["escape",["macro",1],8,16],".toString())?\"yes\":\"no\"})();"]
    },{
      "function":"__u",
      "vtp_component":"QUERY",
      "vtp_queryKey":"f_shellview",
      "vtp_enableMultiQueryKeys":false,
      "vtp_enableIgnoreEmptyQueryParam":false
    },{
      "function":"__k",
      "vtp_decodeCookie":false,
      "vtp_name":"f_shellview"
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){return\"true\"==",["escape",["macro",5],8,16],"||\"true\"==",["escape",["macro",6],8,16],"?!0:!1})();"]
    },{
      "function":"__k",
      "vtp_decodeCookie":true,
      "vtp_name":"id-token"
    },{
      "function":"__k",
      "vtp_decodeCookie":true,
      "vtp_name":"tm-id"
    },{
      "function":"__jsm",
      "convert_undefined_to":"no",
      "convert_true_to":"yes",
      "convert_false_to":"no",
      "vtp_javascript":["template","(function(){function c(){var a=",["escape",["macro",8],8,16],";if(a)return a=a.split(\".\"),a=JSON.parse(atob(a[1])),a.do_not_sell}function d(){var a=",["escape",["macro",9],8,16],";if(a)return a=JSON.parse(a),a.doNotSell}try{var b=localStorage.getItem(\"CCPADoNotSell.dev\")}catch(a){}if(b)return b;b=c();return\"boolean\"===typeof b?b:d()})();"]
    },{
      "function":"__k",
      "vtp_decodeCookie":false,
      "vtp_name":"id-token"
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){!function b(g,e,h){function d(a,f){if(!e[a]){if(!g[a]){var k=\"function\"==typeof require\u0026\u0026require;if(!f\u0026\u0026k)return k(a,!0);if(c)return c(a,!0);f=Error(\"Cannot find module '\"+a+\"'\");throw f.code=\"MODULE_NOT_FOUND\",f;}f=e[a]={exports:{}};g[a][0].call(f.exports,function(b){var c=g[a][1][b];return d(c?c:b)},f,f.exports,b,g,e,h)}return e[a].exports}for(var c=\"function\"==typeof require\u0026\u0026require,a=0;a\u003Ch.length;a++)d(h[a]);return d}({1:[function(g,e,h){function b(a){this.message=a}function d(a){a=\nString(a).replace(\/=+$\/,\"\");if(1==a.length%4)throw new b(\"'atob' failed: The string to be decoded is not correctly encoded.\");for(var d,f,e=0,g=0,h=\"\";f=a.charAt(g++);~f\u0026\u0026(d=e%4?64*d+f:f,e++%4)?h+=String.fromCharCode(255\u0026d\u003E\u003E(-2*e\u00266)):0)f=c.indexOf(f);return h}var c=\"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+\/\\x3d\";b.prototype=Error();b.prototype.name=\"InvalidCharacterError\";e.exports=\"undefined\"!=typeof window\u0026\u0026window.atob\u0026\u0026window.atob.bind(window)||d},{}],2:[function(g,e,h){function b(b){return decodeURIComponent(d(b).replace(\/(.)\/g,\nfunction(a,b){a=b.charCodeAt(0).toString(16).toUpperCase();return 2\u003Ea.length\u0026\u0026(a=\"0\"+a),\"%\"+a}))}var d=g(\".\/atob\");e.exports=function(c){c=c.replace(\/-\/g,\"+\").replace(\/_\/g,\"\/\");switch(c.length%4){case 0:break;case 2:c+=\"\\x3d\\x3d\";break;case 3:c+=\"\\x3d\";break;default:throw\"Illegal base64url string!\";}try{return b(c)}catch(a){return d(c)}}},{\".\/atob\":1}],3:[function(g,e,h){function b(b){this.message=b}var d=g(\".\/base64_url_decode\");b.prototype=Error();b.prototype.name=\"InvalidTokenError\";e.exports=\nfunction(c,a){if(\"string\"!=typeof c)throw new b(\"Invalid token specified\");a=a||{};a=!0===a.header?0:1;try{return JSON.parse(d(c.split(\".\")[a]))}catch(k){throw new b(\"Invalid token specified: \"+k.message);}};e.exports.InvalidTokenError=b},{\".\/base64_url_decode\":2}],4:[function(g,e,h){(function(b){var d=g(\".\/lib\/index\");\"function\"==typeof b.window.define\u0026\u0026b.window.define.amd?b.window.define(\"jwt_decode\",function(){return d}):b.window\u0026\u0026(b.window.jwt_decode=d)}).call(this,\"undefined\"!=typeof global?\nglobal:\"undefined\"!=typeof self?self:\"undefined\"!=typeof window?window:{})},{\".\/lib\/index\":3}]},{},[4]);if(jwt_decode)return jwt_decode(",["escape",["macro",11],8,16],").hmac_user_id})();"]
    },{
      "function":"__v",
      "vtp_dataLayerVersion":2,
      "vtp_setDefaultValue":true,
      "vtp_defaultValue":"no",
      "vtp_name":"is_Marketing_Eligible"
    },{
      "function":"__e"
    },{
      "function":"__u",
      "vtp_component":"PATH",
      "vtp_enableMultiQueryKeys":false,
      "vtp_enableIgnoreEmptyQueryParam":false
    },{
      "function":"__u",
      "vtp_component":"HOST",
      "vtp_enableMultiQueryKeys":false,
      "vtp_enableIgnoreEmptyQueryParam":false
    },{
      "function":"__smm",
      "vtp_setDefaultValue":true,
      "vtp_input":["macro",16],
      "vtp_defaultValue":"no",
      "vtp_map":["list",["map","key","www.ticketmaster.com","value","yes"],["map","key","m.ticketmaster.com","value","yes"],["map","key","www.ticketmaster.ca","value","yes"],["map","key","m.ticketmaster.ca","value","yes"],["map","key","www1.ticketmaster.com","value","yes"],["map","key","insider.ticketmaster.com","value","yes"],["map","key","promo.ticketmaster.com","value","yes"],["map","key","www.ticketmaster.com.googleweblight.com","value","yes"],["map","key","ntr.ticketmaster.com","value","yes"],["map","key","ticketmaster.com","value","yes"],["map","key","m.ticketmaster.com.googleweblight.com","value","yes"],["map","key","m.ticketmaster.ca.googleweblight.com","value","yes"],["map","key","insider.ticketmaster.com.googleweblight.com","value","yes"],["map","key","www1.ticketmaster.com.googleweblight.com","value","yes"],["map","key","premium.vcdelivery.com","value","yes"],["map","key","promo.ticketmaster.ca","value","yes"],["map","key","in.ticketmaster.com","value","yes"],["map","key","sweeps.ticketmaster.com","value","yes"],["map","key","ticketsforlife.ticketmaster.com","value","yes"],["map","key","lnpromo.ticketmaster.com","value","yes"],["map","key","cyberweek.hvnln.com","value","yes"],["map","key","www1.ticketmaster.ca","value","yes"],["map","key","identity.ticketmaster.com","value","yes"],["map","key","beta.ticketmaster.com","value","yes"],["map","key","jobs.ticketmaster.com","value","yes"],["map","key","my.ticketmaster.com","value","yes"],["map","key","my.ticketmaster.ca","value","yes"],["map","key","innovation.ticketmaster.com","value","yes"],["map","key","embed.ticketmaster.com","value","yes"],["map","key","harrypotter.ticketmaster.com","value","yes"],["map","key","help.ticketmaster.com","value","yes"],["map","key","tmwr.ticketmaster.com","value","yes"],["map","key","verifiedfan.ticketmaster.com","value","yes"],["map","key","tf.ticketmaster.com","value","yes"],["map","key","checkout.ticketmaster.com","value","yes"],["map","key","am.ticketmaster.com","value","yes"],["map","key","oss.ticketmaster.com","value","yes"],["map","key","www.houseofblues.com","value","yes"],["map","key","houseofblues.com","value","yes"],["map","key","m.ticketweb.com","value","yes"],["map","key","www.ticketweb.com","value","yes"],["map","key","www.ticketweb.ca","value","yes"],["map","key","www.ticketweb.uk","value","yes"],["map","key","www.ticketweb.ie","value","yes"],["map","key","www.ticketweb.com.au","value","yes"],["map","key","www.ticketweb.co.nz","value","yes"],["map","key","www.ticketweb.co.uk","value","yes"],["map","key","superbowl.nflonlocation.com","value","yes"],["map","key","www.ticketmaster.com.mx","value","yes"],["map","key","m.ticketmaster.com.mx","value","yes"],["map","key","concerts.livenation.com","value","yes"],["map","key","m.concerts.livenation.com","value","yes"],["map","key","www.livenation.com","value","yes"],["map","key","www.livenation.com.googleweblight.com","value","yes"],["map","key","m.concerts.livenation.com.googleweblight.com","value","yes"],["map","key","www.livenationpremiumseats.com","value","yes"],["map","key","concerts1.livenation.com","value","yes"],["map","key","lntv.com","value","yes"],["map","key","www.livenationpremiumtickets.com","value","yes"],["map","key","www.livenationexperiences.com","value","yes"],["map","key","theclassic.com","value","yes"],["map","key","www.vipnation.com","value","yes"],["map","key","summer4pack.hvnlnna.com","value","yes"],["map","key","valpak4pack.hvnlnna.com","value","yes"],["map","key","www.lneats.com","value","yes"],["map","key","summerconcertcash.livenationpromos.com","value","yes"],["map","key","settlement.livenation.com","value","yes"],["map","key","my.livenation.com","value","yes"],["map","key","specialevents.livenation.com","value","yes"],["map","key","promo.livenation.com","value","yes"],["map","key","ncw.livenation.com","value","yes"],["map","key","www.ticketexchangebyticketmaster.com","value","yes"],["map","key","m.ticketexchangebyticketmaster.com","value","yes"],["map","key","www.ticketsnow.com","value","yes"],["map","key","ticketsnow.ticketmaster.com","value","yes"],["map","key","m.ticketsnow.com","value","yes"],["map","key","www1.ticketsnow.com","value","yes"],["map","key","www1.ticketexchangebyticketmaster.com","value","yes"],["map","key","cc.ticketsnow.com","value","yes"],["map","key","www.ritzraleigh.com","value","yes"],["map","key","www.thefillmorephilly.com","value","yes"],["map","key","venue.thetheatreatwestbury.com","value","yes"],["map","key","www.oldnationalcentre.com","value","yes"],["map","key","www.oakdale.com","value","yes"],["map","key","venue.thetowerphilly.com","value","yes"],["map","key","www.mercuryballroom.com","value","yes"],["map","key","www.theaztectheatre.com","value","yes"],["map","key","venue.tlaphilly.com","value","yes"],["map","key","www.comericatheatre.com","value","yes"],["map","key","www.fillmoresilverspring.com","value","yes"],["map","key","www.reventionmusiccenter.com","value","yes"],["map","key","www.fillmoremb.com","value","yes"],["map","key","www.bogarts.com","value","yes"],["map","key","www.wiltern.com","value","yes"],["map","key","www.louisvillepalace.com","value","yes"],["map","key","www.punchlinesac.com","value","yes"],["map","key","www.saintandrewsdetroit.com","value","yes"],["map","key","www.standrewsdetroit.com","value","yes"],["map","key","www.punchlinecomedyclub.com","value","yes"],["map","key","www.thewellmonttheater.com","value","yes"],["map","key","www.cobbscomedyclub.com","value","yes"],["map","key","www.fillmorecharlottenc.com","value","yes"],["map","key","www.lnphilly.com","value","yes"],["map","key","www.riversidelive.com","value","yes"],["map","key","www.punchlinephilly.com","value","yes"],["map","key","venue.irvingplaza.com","value","yes"],["map","key","venue.riversidepac.com","value","yes"],["map","key","venue.riversiderma.com","value","yes"],["map","key","venue.thegramercytheatre.com","value","yes"],["map","key","www.clubbahia.com","value","yes"],["map","key","www.cobbscomedy.com","value","yes"],["map","key","www.lnnewyork.com","value","yes"],["map","key","www.tabernacleatl.com","value","yes"],["map","key","www.thefillmoredetroit.com","value","yes"],["map","key","www.warnertheatredc.com","value","yes"],["map","key","lawntourage.livenation.com","value","yes"],["map","key","queue.ticketmaster.com","value","yes"],["map","key","bundles.ticketmaster.com","value","yes"],["map","key","business.ticketmaster.com","value","yes"],["map","key","deals.ticketmaster.com","value","yes"],["map","key","tradedesk.ticketmaster.com","value","yes"],["map","key","blog.ticketmaster.com","value","yes"],["map","key","tradedeskpos.ticketmaster.com","value","yes"],["map","key","lawnpass.livenation.com","value","yes"],["map","key","help.livenation.com","value","yes"],["map","key","www.ticketmasterofficialfan.com","value","yes"],["map","key","fan-wallet.ticketmaster.com","value","yes"],["map","key","lnlp.livenation.com","value","yes"],["map","key","livenationforbrands.com","value","yes"],["map","key","madonna.livenation.com","value","yes"],["map","key","identity.ticketsnow.com","value","yes"],["map","key","identity.livenation.com","value","yes"],["map","key","identity.ticketexchangebyticketmaster.com","value","yes"],["map","key","one.ticketmaster.com","value","yes"],["map","key","concertcalendar.livenation.com","value","yes"],["map","key","identity.ticketmaster.ca","value","yes"],["map","key","identity.ticketmaster.com.mx","value","yes"],["map","key","tso.tmverifiedfan.com","value","yes"],["map","key","tinder.livenation.com","value","yes"],["map","key","auth.ticketmaster.com","value","yes"],["map","key","web.livenation.com","value","yes"],["map","key","belascocalendar.livenation.com","value","yes"],["map","key","www.michaelrapino.com","value","yes"]]
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){return-1\u003C",["escape",["macro",16],8,16],".indexOf(\"shop.ticketstoday.com\")?\"yes\":",["escape",["macro",17],8,16],"})();"]
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.attributes.clientID"
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.attributes.eventID"
    },{
      "function":"__e"
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.platform"
    },{
      "function":"__smm",
      "vtp_setDefaultValue":false,
      "vtp_input":["macro",16],
      "vtp_map":["list",["map","key","concerts.livenation.com","value","tmol"],["map","key","www.ticketmaster.ca","value","ccp-discovery"],["map","key","www.ticketmaster.com","value","ccp-discovery"],["map","key","www.ticketmaster.com.mx","value","tmol"],["map","key","m.concerts.livenation.com","value","mdot"],["map","key","m.ticketmaster.ca","value","mdot"],["map","key","m.ticketmaster.com","value","mdot"],["map","key","m.ticketmaster.com.mx","value","mdot"],["map","key","concerts1.livenation.com","value","ccp-edp"],["map","key","www1.ticketmaster.ca","value","ccp-edp"],["map","key","www1.ticketmaster.com","value","ccp-edp"],["map","key","embed.ticketmaster.com","value","uco-widget"],["map","key","am.ticketmaster.com","value","iomedia"],["map","key","oss.ticketmaster.com","value","classic"],["map","key","www1.ticketmaster.com.mx","value","ccp-edp"],["map","key","my.ticketmaster.com","value","sp3"],["map","key","my.ticketmaster.ca","value","sp3"],["map","key","harrypotter.ticketmaster.com","value","vf-hp"],["map","key","verifiedfan.livenation.com","value","vf"],["map","key","verifiedfan.ticketmaster.com","value","vf"],["map","key","www.universe.com","value","enterprise"],["map","key","ncw-staging.livenation.com","value","haven"],["map","key","ncw.livenation.com","value","haven"],["map","key","my.livenation.com","value","sp3"],["map","key","checkout.ticketmaster.com","value","ccp-co2"],["map","key","web.livenation.com","value","ln-react"]]
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){var a=",["escape",["macro",22],8,16],";if(\"undefined\"!==typeof a\u0026\u00260\u003Ca.length){if(\"tmol\"===a\u0026\u0026\"\/promo\/\"===",["escape",["macro",15],8,16],".substr(0,7))return\"promo\";if(\"checkout-2.0\"===a)return\"ccp-co2\";if(\"checkout-widget\"===a)return\"uco-widget\";if(\"verified_fan\"===a)return\"vf\";if(\/livenation\/i.test(",["escape",["macro",16],8,16],")\u0026\u0026\"concerts\"!==",["escape",["macro",16],8,16],".slice(0,8)\u0026\u0026\"my.livenation.com\"!==",["escape",["macro",16],8,16],"\u0026\u0026\"web.livenation.com\"!==",["escape",["macro",16],8,16],")return\"lne-ror\";if(!1===\/iomedia\/i.test(a))return a}a=\n",["escape",["macro",23],8,16],";if(0\u003Ca.length){if(-1!==[\"ccp-discovery\",\"tmol\"].indexOf(a)){if(\"\/promo\/\"===",["escape",["macro",15],8,16],".substr(0,7))return\"promo\";if(-1!==[\"www.ticketmaster.com\",\"www.ticketmaster.ca\",\"concerts.livenation.com\"].indexOf(",["escape",["macro",16],8,16],")\u0026\u0026\"\/event\/\"===",["escape",["macro",15],8,16],".substr(0,7))return\"ccp-edp\";if(-1!==[\"www.ticketmaster.com\",\"www.ticketmaster.ca\",\"concerts.livenation.com\"].indexOf(",["escape",["macro",16],8,16],")\u0026\u0026\/\\\/checkout\\\/order\/.test(",["escape",["macro",15],8,16],"))return\"ccp-rco\"}return a}return\"\"})();"]
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.environment"
    },{
      "function":"__smm",
      "vtp_setDefaultValue":false,
      "vtp_input":["macro",16],
      "vtp_map":["list",["map","key","am.ticketmaster.com","value","accountmanager"],["map","key","oss.ticketmaster.com","value","accountmanager"],["map","key","concerts.livenation.com","value","livenation"],["map","key","concerts1.livenation.com","value","livenation"],["map","key","embed.ticketmaster.com","value","ticketmaster"],["map","key","m.concerts.livenation.com","value","livenation"],["map","key","m.ticketmaster.ca","value","ticketmaster"],["map","key","m.ticketmaster.com","value","ticketmaster"],["map","key","m.ticketmaster.com.mx","value","ticketmaster"],["map","key","www.ticketmaster.ca","value","ticketmaster"],["map","key","www.ticketmaster.com","value","ticketmaster"],["map","key","www.ticketmaster.com.mx","value","ticketmaster"],["map","key","www1.ticketmaster.ca","value","ticketmaster"],["map","key","www1.ticketmaster.com","value","ticketmaster"],["map","key","www.livenation.com","value","livenation"],["map","key","www.ticketweb.com","value","ticketweb"],["map","key","www1.ticketmaster.com.mx","value","ticketmaster"],["map","key","my.ticketmaster.com","value","ticketmaster"],["map","key","ncw-staging.livenation.com","value","livenation"],["map","key","ncw.livenation.com","value","livenation"],["map","key","my.ticketmaster.ca","value","ticketmaster"],["map","key","harrypotter.ticketmaster.com","value","harrypotter"],["map","key","verifiedfan.ticketmaster.com","value","verifiedfan"],["map","key","verifiedfan.livenation.com","value","verifiedfan"],["map","key","my.livenation.com","value","livenation"],["map","key","checkout.ticketmaster.com","value","ticketmaster"],["map","key","web.livenation.com","value","livenation"]]
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.promoterID"
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.attributes.artistID"
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.pageName"
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){var a=",["escape",["macro",26],8,16],";if(\"livenation\"===a)return\"yes\";if(\"accountmanager\"===a){a=\"lnatl2 lnind2 lndal1 lnatl4 lnatl1 lnny1 lnny2 lnny3 lnatl3 lnbos1 lnbos2 lnbuf1 lnva3 lnva1 lnbuf3 lnbuf5 lnchr1 lnchr2 lnind1 Inla1 lnla2 lnnas1 lnnca1 lnnca2 lnnca3 lnphi1 lnphi2 lnaz1 lnaz2 lnsea1 lnsea2 lnsfl1 lnsfl2 lnchi1 lnchi3 lnclv1 lnclv2 lnstl1 lnbuf2 lnchi2 lnchr3 lnla3 lndal2\".split(\" \");var b=",["escape",["macro",19],8,16],"||\"0\";return-1!==a.indexOf(b)?\"yes\":\"no\"}if(\"ticketmaster\"===a){a={promoters:[320,\n420,422,494,653,679,712,845,850,859,1031,1055,1056,1648,2605,2905,2990,3481,4100],artists:[2172,5054,43666,131073,234478,702631,703749,703831,708795,708988,710152,710396,710632,710683,712214,712504,714748,714837,715308,715598,718655,722009,722998,723578,725987,730842,732992,734070,734383,734390,734396,734408,734487,734527,734569,734598,734608,734623,734632,734667,734740,734742,734746,734793,734811,734897,734898,734907,734917,734946,734977,734978,734980,735018,735087,735101,735109,735115,735190,735218,\n735257,735323,735341,735353,735389,735392,735415,735455,735559,735560,735585,735647,735661,735744,735755,735762,735800,735854,735877,735895,735972,735996,736119,736143,736149,736179,736195,736200,736216,736262,736365,736451,736461,741166,741472,741473,742491,742673,743714,746531,749433,749781,749997,752624,752634,753206,753460,755069,755193,759806,761750,762365,762555,762799,762874,763468,763913,763942,765319,765320,765321,766591,766592,766597,766722,766825,766948,767544,767870,767989,768011,768353,\n769101,770494,771449,771811,772402,772490,772848,774790,775700,776005,776050,776549,777416,777945,779049,779154,780731,780809,780815,781009,781016,781254,783654,783767,784761,790708,795402,800032,806203,806431,806787,807068,807171,807246,807314,807319,807329,807344,807367,821096,824144,826874,829195,833199,833240,833634,837666,838792,840047,841686,842079,845182,847164,847840,847841,848102,852827,853470,853603,854398,855716,857529,860071,862453,868871,876505,876743,880497,882809,885590,894191,902971,\n903674,906179,910417,925802,946978,947268,948174,949573,956252,960074,961160,965905,978402,984829,985347,986126,999006,999128,1004082,1013826,1013849,1015041,1016048,1020866,1020885,1021077,1025459,1032338,1034781,1039337,1044173,1052712,1057637,1062351,1077425,1097212,1105603,1108947,1111980,1143816,1149434,1149538,1153598,1159376,1166577,1170515,1173672,1180715,1187237,1208788,1210218,1216463,1221074,1224909,1249444,1256402,1261643,1265325,1298715,1319371,1342835,1357495,1362337,1369961,1372503,\n1387405,1413109,1419273,1423692,1427880,1429693,1432250,1435919,1437284,1440490,1443362,1466801,1472438,1472479,1474871,1475084,1480415,1480454,1480777,1482431,1483792,1484046,1484184,1489509,1493963,1495843,1498863,1503424,1517572,1519545,1537598,1540614,1540771,1541267,1553249,1574508,1580115,1592857,1604590,1605625,1610530,1625901,1634349,1635973,1645840,1646704,1667113,1667788,1667791,1668663,1670057,1683550,1683951,1684909,1688071,1695375,1697014,1707739,1717126,1722288,1726690,1736464,1741337,\n1741923,1744238,1747243,1749992,1750234,1751131,1758408,1765575,1771762,1778118,1780311,1781208,1788754,1810116,1828177,1833710,1835444,1836474,1837947,1852697,1858419,1862329,1878819,1881653,1882944,1883447,1889203,1892401,1896592,1897334,1901820,1905206,1907948,1931608,1931608,1932449,1934069,1948208,1954835,1958261,1964694,1971779,1971833,2001978,2011722,2014223,2017524,2018741,2025699,2028144,2028626,2035776,2059438,2061750,2063785,2067789,2082077,2084435,2089473,2100926,2104015,2107730,2114869,\n2119390,2123805,2124221,2125455,2138711,2139405,2142970,2144574,2150235,2150342,2164934,2167357,2168627,2170075,2182670,2192927,2201487,2203495,2209007,2216065,2219489,2223707,2228727,2235177,2236953,2257710,2273582,2273656,2281371,2288122,2297125,2307347,2311249,2318142,2335543,2340623,2341504,2346896,2350705,2353693,2354306,2356624,2362959,2364911,2366444,2381166,2383472,2397913,2399170,2400469,2417848,2424089,2434835,2442996,2443171,2453211,2453577,2457423,2469129,2473072,2473181,2477137,2498214,\n2502535,2512931,2513588,2536685,2550584,2555961,2570747,2577495,2605131,2609552,2617734,2620362,2620930,2622269,2625223,2689929,14967,168807,732704,732860,734094,734969,736416,741794,758656,759223,778926,778926,881322,935501,949523,952651,1417095,1523835,1648284,1708941,1907949,1940309,2130098,2183338,2344782,1508961,735018,2555869,734564,735415,735890,1626333,1638913,1756359,2205762,2005375,1842824,2216761,776246,2409990,1006215,1796587,2499507,2665613,732965,2075742,775998,763330,776816,2171743,\n2110227,1351797,973009,735836,859324,2282847,1983898,1126196,736178,1183983,2084435,1648929,1378853,829195,1583504,2371302,2431236,736448,1959793,2520453,1913602],venues:[34,47,97,107,141,8213,8310,8370,9044,16388,16389,16465,16839,16983,17012,24680,32771,32837,32905,33036,40964,41099,41109,41355,41695,41724,42031,49672,57500,65585,65587,65791,73734,73757,73787,73790,73794,73807,74096,74210,82205,82551,90210,90322,98584,99029,106510,106578,107257,107452,107598,114696,368675,368715,368716,114766,368934,\n115031,369357,115412,369588,122913,123493,131073,132006,139274,139674,172099,172129,172548,180232,180338,180463,180996,188737,204806,204807,2216065,221834,2272132,229391,229414,229424,229425,229428,229503,229776,229877,237641,237642,237654,237676,237726,245771,246097,246150,2620930,262182,279150,279598,475902,476096],events:\"1100536FF356C0F5 0F00530E95071B72 0000564FE44A6CAA 0400564F97E717CD 0400565976BF1048 0000565CE03B7599 0B00564FEB3D3A72 0B00565CF4BD3C47 0F005661C2864585 06005661D19C9552 06005675BEE97C83 1C005674F72082F1 0C00567CAB5C2753 0D00567BDE7ECC73 0D00564E2082EEA2 1C00566C117F93F8 220056643CF7D840 0D00557D9C3088B6 0C005683BE934D4C 0C00568BC25B4628 02005684E904C02F 1C00568BBB4C65BF 0200569EA4826E98 1C0056A1DA8E6A36\".split(\" \"),\npages:[\"TM_US: Promotion: yyxw4w: Valentine's Day 2 for 1 Ticket Offers\",\"TM_US: Promotion: 6ef78e: \",\"TM_US: Promotion: p5nasq: Ariana Grande: New Tour Announcement!\",\"TM_US: Promotion: 6oshot: The Alchemy Tour\"]};b=",["escape",["macro",27],8,16],"||\"0\";var c=",["escape",["macro",28],8,16],"||\"0\",d=",["escape",["macro",1],8,16],"||\"0\",e=",["escape",["macro",20],8,16],"||\"0\",f=",["escape",["macro",29],8,16],"||\"0\";return-1!==a.promoters.indexOf(parseInt(b))||-1!==a.artists.indexOf(parseInt(c))||-1!==a.venues.indexOf(parseInt(d))||-1!==a.events.indexOf(e)||\n-1!==a.pages.indexOf(f)?\"yes\":\"no\"}return\"no\"})();"]
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){return\"yes\"===",["escape",["macro",4],8,16],"||\"yes\"===",["escape",["macro",2],8,16],"?\"yes\":\"no\"})();"]
    },{
      "function":"__smm",
      "vtp_setDefaultValue":true,
      "vtp_input":["macro",24],
      "vtp_defaultValue":"no",
      "vtp_map":["list",["map","key","vf","value","yes"],["map","key","uco-widget","value","yes"],["map","key","ccp-discovery","value","yes"],["map","key","vf-hp","value","yes"],["map","key","ccp-co2","value","yes"],["map","key","lawntourage","value","yes"],["map","key","juno","value","yes"],["map","key","enterprise","value","yes"],["map","key","fan","value","yes"],["map","key","ccp-edp","value","yes"],["map","key","sp3","value","yes"],["map","key","ln-react","value","yes"]]
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.publisher"
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){if(-1!==[\"verifiedfan.ticketmaster.com\",\"verifiedfan.livenation.com\"].indexOf(",["escape",["macro",16],8,16],"))return\"verifiedfan\";var a=",["escape",["macro",33],8,16],";if(\"undefined\"!==typeof a\u0026\u00260\u003Ca.length\u0026\u0026\"Account Manager\"!==a\u0026\u0026\"my.livenation.com\"!==",["escape",["macro",16],8,16],")return a;a=",["escape",["macro",26],8,16],";return\"undefined\"!==typeof a\u0026\u00260\u003Ca.length?a:\"\"})();"]
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.publisherDivision"
    },{
      "function":"__smm",
      "vtp_setDefaultValue":false,
      "vtp_input":["macro",16],
      "vtp_map":["list",["map","key","www.ticketmaster.ca","value","ca"],["map","key","www.ticketmaster.com","value","us"],["map","key","www.ticketmaster.com.mx","value","mx"],["map","key","m.ticketmaster.ca","value","ca"],["map","key","m.ticketmaster.com","value","us"],["map","key","m.ticketmaster.com.mx","value","mx"],["map","key","www1.ticketmaster.ca","value","ca"],["map","key","www1.ticketmaster.com","value","us"],["map","key","www1.ticketmaster.com.mx","value","mx"],["map","key","ncw-staging.livenation.com","value","us"],["map","key","ncw.livenation.com","value","us"],["map","key","my.ticketmaster.com","value","us"],["map","key","my.ticketmaster.ca","value","ca"],["map","key","checkout.ticketmaster.com","value","us"],["map","key","web.livenation.com","value","us"]]
    },{
      "function":"__j",
      "vtp_name":"digitalData.pageInstanceID"
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){var a=",["escape",["macro",35],8,16],";if(\"undefined\"!==typeof a\u0026\u00262===a.length)return a.toLowerCase();a=",["escape",["macro",36],8,16],";if(\"undefined\"!==typeof a\u0026\u0026\"undefined\"!==a\u0026\u00262===a.length||\/microsite\/.test(",["escape",["macro",29],8,16],"))return a;a=",["escape",["macro",29],8,16],".split(\":\")[0]||",["escape",["macro",37],8,16],".split(\":\")[0]||\"\";if(-1!==a.indexOf(\"_\")){if(\"livenation\"===",["escape",["macro",34],8,16],")return\"us\";switch(a){case \"TM_Mob\":return\"us\";case \"TMCA_Mob\":return\"ca\";case \"TMMX_Mob\":return\"mx\";default:return a.split(\"_\")[1].toLowerCase()}}return\"\"})();"]
    },{
      "function":"__jsm",
      "vtp_javascript":["template","(function(){return[",["escape",["macro",38],8,16],",",["escape",["macro",34],8,16],",",["escape",["macro",24],8,16],"].join(\".\")})();"]
    },{
      "function":"__u",
      "vtp_component":"URL",
      "vtp_enableMultiQueryKeys":false,
      "vtp_enableIgnoreEmptyQueryParam":false
    },{
      "function":"__remm",
      "vtp_setDefaultValue":true,
      "vtp_input":["macro",39],
      "vtp_fullMatch":false,
      "vtp_replaceAfterMatch":false,
      "vtp_defaultValue":"none",
      "vtp_ignoreCase":true,
      "vtp_map":["list",["map","key","us\\.universe\\.","value","none"],["map","key","ca\\.universe\\.","value","none"],["map","key","\\.universe\\.","value","evidon"],["map","key","ie\\.accountmanager\\.nam","value","evidon"]]
    },{
      "function":"__cid"
    },{
      "function":"__k",
      "convert_null_to":"no",
      "convert_undefined_to":"no",
      "vtp_decodeCookie":false,
      "vtp_name":"evidonConsentGiven"
    },{
      "function":"__ctv"
    },{
      "function":"__k",
      "vtp_decodeCookie":false,
      "vtp_name":"TKM_USR"
    },{
      "function":"__k",
      "vtp_decodeCookie":false,
      "vtp_name":"tm-hmacid"
    },{
      "function":"__hid"
    },{
      "function":"__j",
      "vtp_name":"digitalData.page.pageInfo.pageNameDetailed"
    },{
      "function":"__f",
      "vtp_component":"URL"
    }],
  "tags":[{
      "function":"__html",
      "priority":999,
      "metadata":["map"],
      "once_per_load":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003Ewindow.amplitude\u0026\u0026amplitude.getInstance().setOptOut(!0);\n(function(d){function f(a,c,b){var e=document,k=\"script\";b=e.getElementsByTagName(k)[0];b||(b=e.head);e=e.createElement(k);e.async=!0;e.id=a;e.src=c;b.parentNode.insertBefore(e,b)}function g(){var a=window.location.hostname.split(\".\");if(2===a.length)c=a[0];else if(2\u003Ca.length){var b=a[a.length-2];c=\"com\"===b||\"co\"===b?a[a.length-3]:b}return c}window.evidon={};window.evidon.id=d;var h=\"\/\/c.evidon.com\/\",c=g(),b=h+\"sitenotice\/\";f(\"evidon-notice\",b+\"evidon-sitenotice-tag.js\",!1);f(\"evidon-location\",h+\n\"geo\/country.js\",!0);f(\"evidon-themes\",b+d+\"\/snthemes.js\",!0);c\u0026\u0026f(\"evidon-settings\",b+d+\"\/\"+c+\"\/settings.js\",!0);window.evidon.priorConsentCallback=function(){window.amplitude\u0026\u0026amplitude.getInstance().setOptOut(!1);if(-1===document.cookie.indexOf(\"evidonConsentGiven\")){var a=",["escape",["macro",16],8,16],".split(\".\");a=a.slice(4\u003Ea.length?-2:-3).join(\".\").replace(\"www\");document.cookie=\"evidonConsentGiven\\x3dyes; expires\\x3dTue, 01 Jan 2030 06:00:00 GMT; path\\x3d\/; domain\\x3d.\"+a+\"; secure\";dataLayer.push({is_Marketing_Eligible:\"yes\",\nevent:\"evidonDelayedConsent\"})}};window.evidon.closeCallback=function(){};window.evidon.consentWithdrawnCallback=function(){google_tag_manager[",["escape",["macro",42],8,16],"].dataLayer.set(\"is_Marketing_Eligible\",\"no\");document.cookie=\"evidonConsentGiven\\x3d ; expires \\x3d Thu, 01 Jan 1970 00:00:00 GMT\"};window.evidon.consentDeclinedCallback=function(){google_tag_manager[",["escape",["macro",42],8,16],"].dataLayer.set(\"is_Marketing_Eligible\",\"no\");document.cookie=\"evidonConsentGiven\\x3d ; expires \\x3d Thu, 01 Jan 1970 00:00:00 GMT\"}})(1824);\n(function(){function d(){if(!window.frames.__cmpLocator)if(document.body){var c=document.body,b=document.createElement(\"iframe\");b.style.cssText=\"display:none\";b.name=\"__cmpLocator\";c.appendChild(b)}else setTimeout(d,5)}function f(){var c=arguments;__cmp.a=__cmp.a||[];if(c.length)if(\"ping\"===c[0])c[2]({gdprAppliesGlobally:h,cmpLoaded:!1},!0);else __cmp.a.push([].slice.apply(c));else return __cmp.a}function g(c){var b=\"string\"===typeof c.data,a=c.data;if(\"object\"!==typeof a)try{a=JSON.parse(a)}catch(l){return}if(a.__cmpCall){var d=\na.__cmpCall;window.__cmp(d.command,d.parameter,function(a,e){var f={__cmpReturn:{returnValue:a,success:e,callId:d.callId}};c.source.postMessage(b?JSON.stringify(f):f,\"*\")})}}var h=!1;d();\"function\"!==typeof __cmp\u0026\u0026(window.__cmp=f,__cmp.msgHandler=g,window.addEventListener?window.addEventListener(\"message\",g,!1):window.attachEvent(\"onmessage\",g))})();\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":138
    },{
      "function":"__html",
      "priority":999,
      "metadata":["map"],
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003Eif(\"none\"===",["escape",["macro",41],8,16],"||\"evidon\"===",["escape",["macro",41],8,16],"\u0026\u0026\"yes\"===",["escape",["macro",43],8,16],")google_tag_manager[",["escape",["macro",42],8,16],"].dataLayer.set(\"is_Marketing_Eligible\",\"yes\"),dataLayer.push({is_Marketing_Eligible:\"yes\"});\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":141
    },{
      "function":"__html",
      "priority":6,
      "metadata":["map"],
      "once_per_event":true,
      "vtp_html":"\u003Cscript type=\"text\/gtmscript\"\u003Efunction setCookieFunc(f,g,b,a,h,c){if(\"string\"==typeof f\u0026\u0026\"string\"==typeof g){var e=new Date,d=isNaN(parseInt(b))?0:b,k=6E4*d;d=\"\";e.setTime(e.getTime()+k);b=b?\"; expires\\x3d\"+e.toGMTString():\"\";a=a?a:\"\";c=c?c:\"Lax\";\"true\"==h\u0026\u0026\"\"!=a\u0026\u0026(a=a.split(\".\").reverse(),d=4==a.length?\";domain\\x3d.\"+a[2]+\".\"+a[1]+\".\"+a[0]:\";domain\\x3d.\"+a[1]+\".\"+a[0]);document.cookie=f+\"\\x3d\"+g+d+\";path\\x3d\/\"+b+\";SameSite\\x3d\"+c+\";secure\"}};\u003C\/script\u003E\n",
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":149
    },{
      "function":"__html",
      "priority":5,
      "metadata":["map"],
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003Eif(setCookieFunc)if(",["escape",["macro",45],8,16],")\"undefined\"==typeof ",["escape",["macro",12],8,16],"\u0026\u0026\"undefined\"==typeof ",["escape",["macro",46],8,16],"?setCookieFunc(\"TKM_USR\",\"\",-1,",["escape",["macro",16],8,16],",\"true\"):setCookieFunc\u0026\u0026setCookieFunc(\"TKM_USR\",",["escape",["macro",45],8,16],",525600,",["escape",["macro",16],8,16],",\"true\");else{var hmacValue;\"undefined\"!=typeof ",["escape",["macro",12],8,16],"?hmacValue=",["escape",["macro",12],8,16],":\"undefined\"!=typeof ",["escape",["macro",46],8,16],"\u0026\u0026(hmacValue=",["escape",["macro",46],8,16],");if(\"undefined\"!=typeof hmacValue){var cookieVal=\n{ids:{hmacId:hmacValue}};setCookieFunc(\"TKM_USR\",encodeURIComponent(JSON.stringify(cookieVal)),525600,",["escape",["macro",16],8,16],",\"true\")}};\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":151
    },{
      "function":"__html",
      "priority":3,
      "metadata":["map"],
      "once_per_event":true,
      "vtp_html":"\u003Cscript type=\"text\/gtmscript\"\u003E(function(){function h(a){function b(a){a.forEach(function(a){return c(a)})}var d=a.decorated||[],c=a.elementHandler,n=d.push;d.length\u0026\u0026b(d);d.push=function(){var a=Array.prototype.slice.call(arguments);b(a);return n.apply(this,a)};return d}function p(a){var b=window.gtmCCV\u0026\u0026window.gtmCCV.find(function(b){return b.gtmContainerId===a});return b\u0026\u0026b.gtmVersionId}function q(a){var b=a.gtmContainerId,d=\"undefined\"!==typeof a.gtmVersionId?String(a.gtmVersionId):\"UNKNOWN\",c=[];f.forEach(function(a){a.gtmContainerId===\nb?k(Object.assign({},a,{gtmVersionId:d})):c.push(a)});f=c;window.unversionedFiredTags=f}function r(a,b){var d=b\u0026\u0026b.tags||[],c=l();(c=c\u0026\u0026c.ids\u0026\u0026c.ids.hmacId)\u0026\u0026d.forEach(function(b){var c=p(a);b={gtmContainerId:a,gtmTagId:\"undefined\"!==typeof b.id?String(b.id):\"UNKNOWN\"};\"undefined\"!==typeof c?(b.gtmVersionId=String(c),k(b)):f.push(b)})}function t(a){e[a].length\u003Eu?(m(a),g[a]\u0026\u0026clearTimeout(g.userId)):g[a]||(g[a]=setTimeout(function(){m(a)},v))}function m(a){var b={domain:w,clientTimestamp:(new Date).getTime(),\nmemberId:a,gtm:e[a]};window.TmPixel.push({event:x,data:b});delete e[a];delete g[a]}function y(a){var b=r;if(\"function\"===typeof a.eventCallback){var d=b,c=a.eventCallback;b=function(){d.apply(this,arguments);c.apply(this,arguments)}}a.eventCallback=b}function l(){a:{var a=z+\"\\x3d\";var b=decodeURIComponent(document.cookie);b=b.split(\";\");for(var d=0;d\u003Cb.length;d++){for(var c=b[d];\" \"===c.charAt(0);)c=c.substring(1);if(0===c.indexOf(a)){a=c.substring(a.length,c.length);break a}}a=\"\"}return a?JSON.parse(decodeURIComponent(a)):\nnull}function k(a){var b=l();b\u0026\u0026b.ids\u0026\u0026b.ids.hmacId\u0026\u0026(b=b.ids.hmacId,e[b]=e[b]||[],e[b].push(a),t(b))}var x=\"gtm_disclosure\",w=\"web\",z=\"TKM_USR\",u=10,v=1E3,f=[],e={},g={};window.TmPixel=window.TmPixel||[];window.unversionedFiredTags=f;window.gtmCCV=h({decorated:window.gtmCCV,elementHandler:q});window.dataLayer=h({decorated:window.dataLayer,elementHandler:y})})();\u003C\/script\u003E\n",
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":144
    },{
      "function":"__html",
      "priority":3,
      "metadata":["map"],
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003Evar gtmCCV=window.gtmCCV||(window.gtmCCV=[]);gtmCCV.push({gtmContainerId:",["escape",["macro",42],8,16],",gtmVersionId:",["escape",["macro",44],8,16],"});\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":148
    },{
      "function":"__gclidw",
      "once_per_load":true,
      "vtp_enableCrossDomain":true,
      "vtp_acceptIncoming":true,
      "vtp_linkerDomains":["macro",3],
      "vtp_enableCookieOverrides":false,
      "vtp_formDecoration":false,
      "vtp_urlPosition":"query",
      "vtp_enableCrossDomainFeature":true,
      "vtp_enableCookieUpdateFeature":false,
      "tag_id":129
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-NVS498M","nickname","Analytics Platform"]],
      "vtp_boundaries":["list",["zb","_eq",["macro",18],"yes",false,false],["zb","_eq",["macro",7],"false",false,false],["zb","_re",["macro",19],"^3arena$|^ulster$|^munster$|^mrsc1$|^Genesis$|^irishfa$",true,true],["zb","_re",["macro",20],"200056FAF58D9CC1| 20005705C046A91F",true,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":false,
      "tag_id":152
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-5G7M522","nickname","Blue Digital Agency"],["map","publicId","GTM-TS7HHW9","nickname","Data Sciences"],["map","publicId","GTM-PRR2SQ5","nickname","Fan Acquisition \u0026 Engagement"],["map","publicId","GTM-NCQFXFL","nickname","Client Marketing Services"],["map","publicId","GTM-P6Z3MCZ","nickname","Distributed Commerce - DCOMM"],["map","publicId","GTM-WBSWHSR","nickname","LNE Sponsorship"],["map","publicId","GTM-N49MH3G","nickname","Fan Experience Organization"]],
      "vtp_boundaries":["list",["zb","_re",["macro",21],"(us|ca)\\.ticketmaster",false,true],["zb","_eq",["macro",24],"uco-widget",true,false],["zb","_re",["macro",20],"200056FAF58D9CC1| 20005705C046A91F",true,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","aev"],["map","typeId","c"],["map","typeId","cid"],["map","typeId","ctv"],["map","typeId","d"],["map","typeId","dbg"],["map","typeId","e"],["map","typeId","ev"],["map","typeId","f"],["map","typeId","gas"],["map","typeId","j"],["map","typeId","k"],["map","typeId","oid"],["map","typeId","op"],["map","typeId","r"],["map","typeId","smm"],["map","typeId","u"],["map","typeId","uv"],["map","typeId","v"],["map","typeId","awct"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","gan"],["map","typeId","opt_beta"],["map","typeId","sp"],["map","typeId","ua"],["map","typeId","ua_beta"],["map","typeId","hl"],["map","typeId","html"],["map","typeId","img"],["map","typeId","remm"],["map","typeId","jsm"],["map","typeId","cl"],["map","typeId","evl"],["map","typeId","lcl"],["map","typeId","baut"],["map","typeId","twitter_website_tag"],["map","typeId","qcm"],["map","typeId","csm"],["map","typeId","tg"]],
      "tag_id":153
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-TS7HHW9","nickname","Data Sciences"],["map","publicId","GTM-NCQFXFL","nickname","Client Marketing Services"],["map","publicId","GTM-PRR2SQ5","nickname","Fan Acquisition \u0026 Engagement"],["map","publicId","GTM-5G7M522","nickname","Blue Digital Agency"]],
      "vtp_boundaries":["list",["zb","_eq",["macro",13],"yes",false,false],["zb","_cn",["macro",21],".accountmanager.",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","aev"],["map","typeId","c"],["map","typeId","cid"],["map","typeId","ctv"],["map","typeId","d"],["map","typeId","dbg"],["map","typeId","e"],["map","typeId","ev"],["map","typeId","f"],["map","typeId","gas"],["map","typeId","j"],["map","typeId","k"],["map","typeId","oid"],["map","typeId","op"],["map","typeId","r"],["map","typeId","smm"],["map","typeId","u"],["map","typeId","uv"],["map","typeId","v"],["map","typeId","gan"],["map","typeId","opt_beta"],["map","typeId","ua_beta"],["map","typeId","hl"],["map","typeId","jsm"],["map","typeId","html"],["map","typeId","img"],["map","typeId","baut"],["map","typeId","awct"],["map","typeId","sp"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","twitter_website_tag"],["map","typeId","tg"]],
      "tag_id":154
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-PBGSVPK","nickname","LNE North America Concerts"]],
      "vtp_boundaries":["list",["zb","_eq",["macro",30],"yes",false,false],["zb","_re",["macro",20],"200056FAF58D9CC1| 20005705C046A91F",true,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","aev"],["map","typeId","c"],["map","typeId","cid"],["map","typeId","ctv"],["map","typeId","d"],["map","typeId","dbg"],["map","typeId","e"],["map","typeId","ev"],["map","typeId","f"],["map","typeId","gas"],["map","typeId","j"],["map","typeId","k"],["map","typeId","oid"],["map","typeId","op"],["map","typeId","r"],["map","typeId","smm"],["map","typeId","u"],["map","typeId","uv"],["map","typeId","v"],["map","typeId","awct"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","gan"],["map","typeId","opt_beta"],["map","typeId","sp"],["map","typeId","ua"],["map","typeId","ua_beta"],["map","typeId","hl"],["map","typeId","remm"],["map","typeId","img"],["map","typeId","twitter_website_tag"],["map","typeId","html"],["map","typeId","jsm"],["map","typeId","qca"],["map","typeId","qcm"],["map","typeId","tg"]],
      "tag_id":155
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-PPBQD9P","nickname","House of Blues Entertainment"]],
      "vtp_boundaries":["list",["zb","_eq",["macro",31],"yes",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","aev"],["map","typeId","c"],["map","typeId","cid"],["map","typeId","ctv"],["map","typeId","d"],["map","typeId","dbg"],["map","typeId","e"],["map","typeId","ev"],["map","typeId","f"],["map","typeId","gas"],["map","typeId","j"],["map","typeId","k"],["map","typeId","oid"],["map","typeId","op"],["map","typeId","r"],["map","typeId","smm"],["map","typeId","u"],["map","typeId","uv"],["map","typeId","v"],["map","typeId","awct"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","ga"],["map","typeId","gan"],["map","typeId","gcs"],["map","typeId","opt"],["map","typeId","opt_beta"],["map","typeId","sp"],["map","typeId","ts"],["map","typeId","ua"],["map","typeId","ua_beta"],["map","typeId","hl"],["map","typeId","jsm"],["map","typeId","html"],["map","typeId","img"],["map","typeId","tg"]],
      "tag_id":156
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-PVH4TJ7","nickname","TicketWeb"],["map","publicId","GTM-P6Z3MCZ","nickname","Distributed Commerce - DCOMM"],["map","publicId","GTM-WBSWHSR","nickname","LNE Sponsorship"],["map","publicId","GTM-5G7M522","nickname","Blue Digital Agency"]],
      "vtp_boundaries":["list",["zb","_cn",["macro",21],"ticketweb",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","awct"],["map","typeId","flc"],["map","typeId","sp"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","ac360"],["map","typeId","cl"],["map","typeId","hl"],["map","typeId","html"],["map","typeId","baut"],["map","typeId","twitter_website_tag"],["map","typeId","qca"],["map","typeId","qcm"],["map","typeId","img"],["map","typeId","jsm"],["map","typeId","tg"]],
      "tag_id":157
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-TS7HHW9","nickname","Data Sciences"],["map","publicId","GTM-5G7M522","nickname","Blue Digital Agency"],["map","publicId","GTM-P6Z3MCZ","nickname","Distributed Commerce - DCOMM"],["map","publicId","GTM-NCQFXFL","nickname","Client Marketing Services"],["map","publicId","GTM-WBSWHSR","nickname","LNE Sponsorship"],["map","publicId","GTM-PRR2SQ5","nickname","Fan Acquisition \u0026 Engagement"],["map","publicId","GTM-N49MH3G","nickname","FXO - Fan Experience Org"]],
      "vtp_boundaries":["list",["zb","_re",["macro",21],"us.livenation.(ccp-edp|ccp-rco|tmol|sp3)",false,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","awct"],["map","typeId","gcs"],["map","typeId","ac360"],["map","typeId","flc"],["map","typeId","sp"],["map","typeId","fls"],["map","typeId","ts"],["map","typeId","ua"],["map","typeId","adm"],["map","typeId","opt"],["map","typeId","gclidw"],["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","html"],["map","typeId","baut"],["map","typeId","twitter_website_tag"],["map","typeId","sdl"],["map","typeId","cl"],["map","typeId","hl"],["map","typeId","jsm"],["map","typeId","img"],["map","typeId","qcm"],["map","typeId","crto"],["map","typeId","cegg"],["map","typeId","tg"]],
      "tag_id":158
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-KQDZR2R","nickname","TicketsNow"],["map","publicId","GTM-P6Z3MCZ","nickname","Distributed Commerce"],["map","publicId","GTM-PRR2SQ5","nickname","Fan Acquisition and Engagement"],["map","publicId","GTM-WBSWHSR","nickname","LN Sponsorship"],["map","publicId","GTM-TS7HHW9","nickname","Data Sciences"]],
      "vtp_boundaries":["list",["zb","_cn",["macro",21],"ticketsnow",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","hl"],["map","typeId","sdl"],["map","typeId","fsl"],["map","typeId","cl"],["map","typeId","tl"],["map","typeId","jel"],["map","typeId","ytl"],["map","typeId","lcl"],["map","typeId","evl"],["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","awct"],["map","typeId","sp"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","jsm"],["map","typeId","img"],["map","typeId","baut"],["map","typeId","html"],["map","typeId","qcm"],["map","typeId","qca"],["map","typeId","csm"]],
      "tag_id":159
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-WBSWHSR","nickname","LNE Sponsorship"],["map","publicId","GTM-PRR2SQ5","nickname","Fan Acquisition \u0026 Engagement"],["map","publicId","GTM-P6Z3MCZ","nickname","Distributed Commerce - DCOMM"],["map","publicId","GTM-PBGSVPK","nickname","LNE North American Concerts"],["map","publicId","GTM-N49MH3G","nickname","FXO"],["map","publicId","GTM-TS7HHW9","nickname","Data Science"]],
      "vtp_boundaries":["list",["zb","_re",["macro",21],"(us|ca).livenation",false,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","awct"],["map","typeId","flc"],["map","typeId","sp"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","jsm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","csm"],["map","typeId","cegg"],["map","typeId","crto"],["map","typeId","qca"],["map","typeId","qcm"],["map","typeId","tc"],["map","typeId","tdc"],["map","typeId","twitter_website_tag"],["map","typeId","img"],["map","typeId","hl"],["map","typeId","html"],["map","typeId","baut"],["map","typeId","tg"]],
      "tag_id":160
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-NCQFXFL","nickname","Client Marketing Services"],["map","publicId","GTM-PRR2SQ5","nickname","Fan Acquisition and Engagement"],["map","publicId","GTM-WBSWHSR","nickname","LNE Sponsorship"],["map","publicId","GTM-PBGSVPK","nickname","LNE North American Concerts"],["map","publicId","GTM-TS7HHW9","nickname","Data Sciences"]],
      "vtp_boundaries":["list",["zb","_cn",["macro",21],"verifiedfan",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","html"],["map","typeId","img"],["map","typeId","awct"],["map","typeId","sp"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","hl"],["map","typeId","jsm"],["map","typeId","cl"],["map","typeId","tg"]],
      "tag_id":161
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-NCQFXFL","nickname","Client Marketing Services"],["map","publicId","GTM-5G7M522","nickname","Blue Digital Agency"]],
      "vtp_boundaries":["list",["zb","_cn",["macro",21],"ticketmaster.uco-widget",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","sp"],["map","typeId","awct"],["map","typeId","flc"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","jsm"],["map","typeId","hl"],["map","typeId","html"],["map","typeId","img"],["map","typeId","twitter_website_tag"],["map","typeId","baut"]],
      "tag_id":162
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-NCQFXFL","nickname","Client Marketing Services"],["map","publicId","GTM-5G7M522","nickname","Blue Digital"],["map","publicId","GTM-TS7HHW9","nickname","Data Sciences"]],
      "vtp_boundaries":["list",["zb","_cn",["macro",21],"us.harrypotter.vf-hp",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","awct"],["map","typeId","sp"],["map","typeId","fls"],["map","typeId","flc"],["map","typeId","ua"],["map","typeId","hl"],["map","typeId","jsm"],["map","typeId","html"],["map","typeId","baut"],["map","typeId","twitter_website_tag"],["map","typeId","img"],["map","typeId","tg"]],
      "tag_id":163
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-KV8DNB","nickname",""]],
      "vtp_boundaries":["list",["zb","_re",["macro",25],"^Dev",false,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":false,
      "tag_id":164
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-TVC32JN","nickname","Universe"],["map","publicId","GTM-5G7M522","nickname","Blue Digital Agency"]],
      "vtp_boundaries":["list",["zb","_eq",["macro",25],"production",false,false],["zb","_eq",["macro",13],"yes",false,false],["zb","_cn",["macro",21],".universe.",false,false],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":true,
      "vtp_whitelistedTypes":["list",["map","typeId","awct"],["map","typeId","awcc"],["map","typeId","flc"],["map","typeId","sp"],["map","typeId","fls"],["map","typeId","ua"],["map","typeId","ga"],["map","typeId","vis"],["map","typeId","ctv"],["map","typeId","remm"],["map","typeId","smm"],["map","typeId","c"],["map","typeId","d"],["map","typeId","e"],["map","typeId","f"],["map","typeId","j"],["map","typeId","k"],["map","typeId","r"],["map","typeId","u"],["map","typeId","v"],["map","typeId","uv"],["map","typeId","dbg"],["map","typeId","ev"],["map","typeId","cid"],["map","typeId","aev"],["map","typeId","gas"],["map","typeId","img"],["map","typeId","html"],["map","typeId","twitter_website_tag"],["map","typeId","ac360"],["map","typeId","jsm"],["map","typeId","cl"],["map","typeId","hl"],["map","typeId","tg"]],
      "tag_id":165
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list"],
      "vtp_boundaries":["list",["zb","_eq",["macro",18],"yes",false,false],["zb","_eq",["macro",7],"false",false,false],["zb","_re",["macro",19],"^3arena$|^ulster$|^munster$|^mrsc1$|^Genesis$|^irishfa$",true,true],["zb","_re",["macro",20],"200056FAF58D9CC1| 20005705C046A91F",true,true],["zb","_eq",["macro",10],"no",false,false]],
      "vtp_enableTypeRestrictions":false,
      "tag_id":166
    },{
      "function":"__zone",
      "once_per_event":true,
      "vtp_childContainers":["list",["map","publicId","GTM-WXWB34P","nickname","CCPA Overrides"]],
      "vtp_boundaries":["list"],
      "vtp_enableTypeRestrictions":false,
      "tag_id":167
    },{
      "function":"__html",
      "metadata":["map"],
      "setup_tags":["list",["tag",28,1]],
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003EdataLayer.push({event:[\"page_postload\",",["escape",["macro",39],8,16],"].join(\".\")});\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":130
    },{
      "function":"__html",
      "metadata":["map"],
      "setup_tags":["list",["tag",28,1]],
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003EdataLayer.push({event:[\"page_preload\",",["escape",["macro",39],8,16],"].join(\".\")});\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":131
    },{
      "function":"__html",
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003EdataLayer.push({event:[\"transaction\",",["escape",["macro",39],8,16],"].join(\".\")});\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":132
    },{
      "function":"__html",
      "metadata":["map"],
      "setup_tags":["list",["tag",28,1]],
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003EdataLayer.push({event:[\"homepage\",",["escape",["macro",39],8,16],"].join(\".\")});\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":133
    },{
      "function":"__html",
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003Egoogle_tag_manager[",["escape",["macro",42],8,16],"].dataLayer.set(\"is_Marketing_Eligible\",\"yes\");\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":139
    },{
      "function":"__html",
      "once_per_event":true,
      "vtp_html":["template","\u003Cscript type=\"text\/gtmscript\"\u003Evar csmGTM=google_tag_manager[",["escape",["macro",42],8,16],"];if(\"yes\"===",["escape",["macro",13],8,16],")csmGTM.onHtmlSuccess(",["escape",["macro",47],8,16],");else csmGTM.onHtmlFailure(",["escape",["macro",47],8,16],");\u003C\/script\u003E"],
      "vtp_supportDocumentWrite":false,
      "vtp_enableIframeMode":false,
      "vtp_enableEditJsMacroBehavior":false,
      "tag_id":140
    }],
  "predicates":[{
      "function":"_eq",
      "arg0":["macro",13],
      "arg1":"yes"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"gtm.dom"
    },{
      "function":"_eq",
      "arg0":["macro",15],
      "arg1":"\/"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"evidonDelayedConsent"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"gtm.js"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"us.ticketmaster"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"ca.ticketmaster"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"\\.accountmanager\\.classic"
    },{
      "function":"_eq",
      "arg0":["macro",25],
      "arg1":"production"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"\\.accountmanager\\.nam"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"livenation"
    },{
      "function":"_eq",
      "arg0":["macro",30],
      "arg1":"yes"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"(us|ca).ticketmaster"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"accountmanager"
    },{
      "function":"_eq",
      "arg0":["macro",2],
      "arg1":"yes"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"(us|ca).(ticketmaster|livenation)"
    },{
      "function":"_eq",
      "arg0":["macro",4],
      "arg1":"yes"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"us.ticketweb"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"ticketweb"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"ticketsnow"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"verifiedfan"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"ticketmaster.uco-widget"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"us.harrypotter.vf-hp"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"\\.universe\\."
    },{
      "function":"_eq",
      "arg0":["macro",32],
      "arg1":"no"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"gtm.load"
    },{
      "function":"_ew",
      "arg0":["macro",16],
      "arg1":".ticketsnow.com"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"tmr-checkout"
    },{
      "function":"_eq",
      "arg0":["macro",16],
      "arg1":"www.ticketexchangebyticketmaster.com"
    },{
      "function":"_eq",
      "arg0":["macro",32],
      "arg1":"yes"
    },{
      "function":"_re",
      "arg0":["macro",24],
      "arg1":"ccp-discovery|ln-react",
      "ignore_case":true
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"[vV]irtual[pP]age[vV]iew"
    },{
      "function":"_eq",
      "arg0":["macro",34],
      "arg1":"accountmanager"
    },{
      "function":"_eq",
      "arg0":["macro",24],
      "arg1":"nam"
    },{
      "function":"_eq",
      "arg0":["macro",24],
      "arg1":"ccp-discovery"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"virtualPageView"
    },{
      "function":"_eq",
      "arg0":["macro",16],
      "arg1":"web.livenation.com"
    },{
      "function":"_eq",
      "arg0":["macro",24],
      "arg1":"ln-react"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"virtual[pP]age[vV]iew"
    },{
      "function":"_eq",
      "arg0":["macro",23],
      "arg1":"uco-widget"
    },{
      "function":"_eq",
      "arg0":["macro",0],
      "arg1":"yes"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"uco_conf"
    },{
      "function":"_eq",
      "arg0":["macro",34],
      "arg1":"ticketmaster"
    },{
      "function":"_cn",
      "arg0":["macro",29],
      "arg1":"Checkout"
    },{
      "function":"_cn",
      "arg0":["macro",29],
      "arg1":"Confirmation"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"page_postload"
    },{
      "function":"_cn",
      "arg0":["macro",29],
      "arg1":"Buy"
    },{
      "function":"_eq",
      "arg0":["macro",34],
      "arg1":"livenation"
    },{
      "function":"_eq",
      "arg0":["macro",34],
      "arg1":"ticketweb"
    },{
      "function":"_eq",
      "arg0":["macro",24],
      "arg1":"ccp-co2"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"spa_conf"
    },{
      "function":"_eq",
      "arg0":["macro",34],
      "arg1":"ticketsnow"
    },{
      "function":"_cn",
      "arg0":["macro",40],
      "arg1":"orderid="
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"GTMConfirmationID"
    },{
      "function":"_cn",
      "arg0":["macro",29],
      "arg1":":Survey"
    },{
      "function":"_ew",
      "arg0":["macro",29],
      "arg1":": Order Confirmation"
    },{
      "function":"_eq",
      "arg0":["macro",34],
      "arg1":"universe"
    },{
      "function":"_re",
      "arg0":["macro",16],
      "arg1":"www.ticketmaster.(ca|com)"
    },{
      "function":"_re",
      "arg0":["macro",14],
      "arg1":"page_view"
    },{
      "function":"_eq",
      "arg0":["macro",24],
      "arg1":"fan"
    },{
      "function":"_eq",
      "arg0":["macro",41],
      "arg1":"evidon"
    },{
      "function":"_eq",
      "arg0":["macro",14],
      "arg1":"evidonConsentGiven"
    },{
      "function":"_re",
      "arg0":["macro",16],
      "arg1":"www\\.ticketexchangebyticketmaster\\.com|www\\.ticketsnow\\.com",
      "ignore_case":true
    }],
  "rules":[
    [["if",0,1],["add",6]],
    [["if",3],["unless",2],["add",6,23,24]],
    [["if",2,3],["add",6,26]],
    [["if",4],["add",7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,4,5,2]],
    [["if",5],["add",8]],
    [["if",6],["add",8]],
    [["if",7],["add",9]],
    [["if",8,9],["add",9]],
    [["if",10],["add",10,13,15]],
    [["if",11,12],["add",10]],
    [["if",11,13],["add",10]],
    [["if",14,15],["add",11]],
    [["if",16,17],["add",11]],
    [["if",18],["add",12]],
    [["if",19],["add",14]],
    [["if",20],["add",16]],
    [["if",21],["add",17]],
    [["if",22],["add",18]],
    [["if",23],["add",20]],
    [["if",24,25],["unless",2],["add",23]],
    [["if",26,27],["add",23]],
    [["if",27,28],["add",23]],
    [["if",29,31],["unless",30],["add",23,24,1]],
    [["if",31,32,33],["add",23,24]],
    [["if",34,35],["unless",2],["add",23,24,1]],
    [["if",36,37,38],["unless",2],["add",23,24,1]],
    [["if",1,24],["unless",2],["add",24]],
    [["if",39,40,41],["add",25]],
    [["if",40,42,43,44,45],["add",25]],
    [["if",32,40,44,45,46],["add",25]],
    [["if",40,43,44,45,47],["add",25]],
    [["if",40,44,45,48],["add",25]],
    [["if",0,40,49,50],["add",25]],
    [["if",40,51,52,53],["add",25]],
    [["if",40,45,48,54],["add",25]],
    [["if",40,45,55,56],["add",25]],
    [["if",2,24,25],["add",26]],
    [["if",2,34,57,58],["add",26,1]],
    [["if",2,25,56,59],["add",26,0,1]],
    [["if",2,36,37,38],["add",26,1]],
    [["if",1,24,60],["add",0]],
    [["if",29,35,60],["add",0]],
    [["if",61],["add",27]],
    [["if",4,24],["add",1]],
    [["if",4,62],["add",3]]]
},
"runtime":[]



};
/*

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/
var aa,ba="function"==typeof Object.create?Object.create:function(a){var b=function(){};b.prototype=a;return new b},ca;if("function"==typeof Object.setPrototypeOf)ca=Object.setPrototypeOf;else{var da;a:{var ea={Oe:!0},fa={};try{fa.__proto__=ea;da=fa.Oe;break a}catch(a){}da=!1}ca=da?function(a,b){a.__proto__=b;if(a.__proto__!==b)throw new TypeError(a+" is not extensible");return a}:null}var ia=ca,ka=this||self,la=/^[\w+/_-]+[=]{0,2}$/,ma=null;var pa=function(){},qa=function(a){return"function"==typeof a},f=function(a){return"string"==typeof a},ra=function(a){return"number"==typeof a&&!isNaN(a)},ua=function(a){return"[object Array]"==Object.prototype.toString.call(Object(a))},r=function(a,b){if(Array.prototype.indexOf){var c=a.indexOf(b);return"number"==typeof c?c:-1}for(var d=0;d<a.length;d++)if(a[d]===b)return d;return-1},va=function(a,b){if(a&&ua(a))for(var c=0;c<a.length;c++)if(a[c]&&b(a[c]))return a[c]},wa=function(a,b){if(!ra(a)||
!ra(b)||a>b)a=0,b=2147483647;return Math.floor(Math.random()*(b-a+1)+a)},ya=function(a,b){for(var c=new xa,d=0;d<a.length;d++)c.set(a[d],!0);for(var e=0;e<b.length;e++)if(c.get(b[e]))return!0;return!1},za=function(a,b){for(var c in a)Object.prototype.hasOwnProperty.call(a,c)&&b(c,a[c])},Aa=function(a){return Math.round(Number(a))||0},Ca=function(a){return"false"==String(a).toLowerCase()?!1:!!a},Da=function(a){var b=[];if(ua(a))for(var c=0;c<a.length;c++)b.push(String(a[c]));return b},Ea=function(a){return a?
a.replace(/^\s+|\s+$/g,""):""},Fa=function(){return(new Date).getTime()},xa=function(){this.prefix="gtm.";this.values={}};xa.prototype.set=function(a,b){this.values[this.prefix+a]=b};xa.prototype.get=function(a){return this.values[this.prefix+a]};
var Ga=function(a,b,c){return a&&a.hasOwnProperty(b)?a[b]:c},Ha=function(a){var b=!1;return function(){if(!b)try{a()}catch(c){}b=!0}},Ia=function(a,b){for(var c in b)b.hasOwnProperty(c)&&(a[c]=b[c])},Ja=function(a){for(var b in a)if(a.hasOwnProperty(b))return!0;return!1},Ka=function(a,b){for(var c=[],d=0;d<a.length;d++)c.push(a[d]),c.push.apply(c,b[a[d]]||[]);return c},La=function(a,b){for(var c={},d=c,e=a.split("."),g=0;g<e.length-1;g++)d=d[e[g]]={};d[e[e.length-1]]=b;return c};/*
 jQuery v1.9.1 (c) 2005, 2012 jQuery Foundation, Inc. jquery.org/license. */
var Ma=/\[object (Boolean|Number|String|Function|Array|Date|RegExp)\]/,Na=function(a){if(null==a)return String(a);var b=Ma.exec(Object.prototype.toString.call(Object(a)));return b?b[1].toLowerCase():"object"},Oa=function(a,b){return Object.prototype.hasOwnProperty.call(Object(a),b)},Pa=function(a){if(!a||"object"!=Na(a)||a.nodeType||a==a.window)return!1;try{if(a.constructor&&!Oa(a,"constructor")&&!Oa(a.constructor.prototype,"isPrototypeOf"))return!1}catch(c){return!1}for(var b in a);return void 0===
b||Oa(a,b)},C=function(a,b){var c=b||("array"==Na(a)?[]:{}),d;for(d in a)if(Oa(a,d)){var e=a[d];"array"==Na(e)?("array"!=Na(c[d])&&(c[d]=[]),c[d]=C(e,c[d])):Pa(e)?(Pa(c[d])||(c[d]={}),c[d]=C(e,c[d])):c[d]=e}return c};
var Qa=[],Ra={"\x00":"&#0;",'"':"&quot;","&":"&amp;","'":"&#39;","<":"&lt;",">":"&gt;","\t":"&#9;","\n":"&#10;","\x0B":"&#11;","\f":"&#12;","\r":"&#13;"," ":"&#32;","-":"&#45;","/":"&#47;","=":"&#61;","`":"&#96;","\u0085":"&#133;","\u00a0":"&#160;","\u2028":"&#8232;","\u2029":"&#8233;"},Sa=function(a){return Ra[a]},Ta=/[\x00\x22\x26\x27\x3c\x3e]/g;var Xa=/[\x00\x08-\x0d\x22\x26\x27\/\x3c-\x3e\\\x85\u2028\u2029]/g,Ya={"\x00":"\\x00","\b":"\\x08","\t":"\\t","\n":"\\n","\x0B":"\\x0b",
"\f":"\\f","\r":"\\r",'"':"\\x22","&":"\\x26","'":"\\x27","/":"\\/","<":"\\x3c","=":"\\x3d",">":"\\x3e","\\":"\\\\","\u0085":"\\x85","\u2028":"\\u2028","\u2029":"\\u2029",$:"\\x24","(":"\\x28",")":"\\x29","*":"\\x2a","+":"\\x2b",",":"\\x2c","-":"\\x2d",".":"\\x2e",":":"\\x3a","?":"\\x3f","[":"\\x5b","]":"\\x5d","^":"\\x5e","{":"\\x7b","|":"\\x7c","}":"\\x7d"},bb=function(a){return Ya[a]};
Qa[8]=function(a){if(null==a)return" null ";switch(typeof a){case "boolean":case "number":return" "+a+" ";default:return"'"+String(String(a)).replace(Xa,bb)+"'"}};var kb=/[\x00- \x22\x27-\x29\x3c\x3e\\\x7b\x7d\x7f\x85\xa0\u2028\u2029\uff01\uff03\uff04\uff06-\uff0c\uff0f\uff1a\uff1b\uff1d\uff1f\uff20\uff3b\uff3d]/g,lb={"\x00":"%00","\u0001":"%01","\u0002":"%02","\u0003":"%03","\u0004":"%04","\u0005":"%05","\u0006":"%06","\u0007":"%07","\b":"%08","\t":"%09","\n":"%0A","\x0B":"%0B","\f":"%0C","\r":"%0D","\u000e":"%0E","\u000f":"%0F","\u0010":"%10",
"\u0011":"%11","\u0012":"%12","\u0013":"%13","\u0014":"%14","\u0015":"%15","\u0016":"%16","\u0017":"%17","\u0018":"%18","\u0019":"%19","\u001a":"%1A","\u001b":"%1B","\u001c":"%1C","\u001d":"%1D","\u001e":"%1E","\u001f":"%1F"," ":"%20",'"':"%22","'":"%27","(":"%28",")":"%29","<":"%3C",">":"%3E","\\":"%5C","{":"%7B","}":"%7D","\u007f":"%7F","\u0085":"%C2%85","\u00a0":"%C2%A0","\u2028":"%E2%80%A8","\u2029":"%E2%80%A9","\uff01":"%EF%BC%81","\uff03":"%EF%BC%83","\uff04":"%EF%BC%84","\uff06":"%EF%BC%86",
"\uff07":"%EF%BC%87","\uff08":"%EF%BC%88","\uff09":"%EF%BC%89","\uff0a":"%EF%BC%8A","\uff0b":"%EF%BC%8B","\uff0c":"%EF%BC%8C","\uff0f":"%EF%BC%8F","\uff1a":"%EF%BC%9A","\uff1b":"%EF%BC%9B","\uff1d":"%EF%BC%9D","\uff1f":"%EF%BC%9F","\uff20":"%EF%BC%A0","\uff3b":"%EF%BC%BB","\uff3d":"%EF%BC%BD"},mb=function(a){return lb[a]};Qa[16]=function(a){return a};var ob;
var pb=[],qb=[],rb=[],sb=[],tb=[],vb={},wb,xb,yb,zb=function(a,b){var c={};c["function"]="__"+a;for(var d in b)b.hasOwnProperty(d)&&(c["vtp_"+d]=b[d]);return c},Ab=function(a,b){var c=a["function"];if(!c)throw Error("Error: No function name given for function call.");var d=vb[c],e={},g;for(g in a)a.hasOwnProperty(g)&&0===g.indexOf("vtp_")&&(e[void 0!==d?g:g.substr(4)]=a[g]);return void 0!==d?d(e):ob(c,e,b)},Cb=function(a,b,c){c=c||[];var d={},e;for(e in a)a.hasOwnProperty(e)&&(d[e]=Bb(a[e],b,c));
return d},Db=function(a){var b=a["function"];if(!b)throw"Error: No function name given for function call.";var c=vb[b];return c?c.priorityOverride||0:0},Bb=function(a,b,c){if(ua(a)){var d;switch(a[0]){case "function_id":return a[1];case "list":d=[];for(var e=1;e<a.length;e++)d.push(Bb(a[e],b,c));return d;case "macro":var g=a[1];if(c[g])return;var h=pb[g];if(!h||b.Dc(h))return;c[g]=!0;try{var k=Cb(h,b,c);k.vtp_gtmEventId=b.id;d=Ab(k,b);yb&&(d=yb.qf(d,k))}catch(y){b.de&&b.de(y,Number(g)),d=!1}c[g]=
!1;return d;case "map":d={};for(var l=1;l<a.length;l+=2)d[Bb(a[l],b,c)]=Bb(a[l+1],b,c);return d;case "template":d=[];for(var m=!1,n=1;n<a.length;n++){var q=Bb(a[n],b,c);xb&&(m=m||q===xb.pb);d.push(q)}return xb&&m?xb.tf(d):d.join("");case "escape":d=Bb(a[1],b,c);if(xb&&ua(a[1])&&"macro"===a[1][0]&&xb.ag(a))return xb.Ag(d);d=String(d);for(var u=2;u<a.length;u++)Qa[a[u]]&&(d=Qa[a[u]](d));return d;case "tag":var p=a[1];if(!sb[p])throw Error("Unable to resolve tag reference "+p+".");return d={Zd:a[2],
index:p};case "zb":var t={arg0:a[2],arg1:a[3],ignore_case:a[5]};t["function"]=a[1];var v=Fb(t,b,c),w=!!a[4];return w||2!==v?w!==(1===v):null;default:throw Error("Attempting to expand unknown Value type: "+a[0]+".");}}return a},Fb=function(a,b,c){try{return wb(Cb(a,b,c))}catch(d){JSON.stringify(a)}return 2};var Gb=function(){var a=function(b){return{toString:function(){return b}}};return{md:a("convert_case_to"),nd:a("convert_false_to"),od:a("convert_null_to"),pd:a("convert_true_to"),qd:a("convert_undefined_to"),ih:a("debug_mode_metadata"),oa:a("function"),Ee:a("instance_name"),Ge:a("live_only"),He:a("malware_disabled"),Ie:a("metadata"),oh:a("original_vendor_template_id"),Je:a("once_per_event"),Ad:a("once_per_load"),Fd:a("setup_tags"),Hd:a("tag_id"),Id:a("teardown_tags")}}();var Hb=null,Kb=function(a){function b(q){for(var u=0;u<q.length;u++)d[q[u]]=!0}var c=[],d=[];Hb=Ib(a);for(var e=0;e<qb.length;e++){var g=qb[e],h=Jb(g);if(h){for(var k=g.add||[],l=0;l<k.length;l++)c[k[l]]=!0;b(g.block||[])}else null===h&&b(g.block||[])}for(var m=[],n=0;n<sb.length;n++)c[n]&&!d[n]&&(m[n]=!0);return m},Jb=function(a){for(var b=a["if"]||[],c=0;c<b.length;c++){var d=Hb(b[c]);if(0===d)return!1;if(2===d)return null}for(var e=a.unless||[],g=0;g<e.length;g++){var h=Hb(e[g]);if(2===h)return null;
if(1===h)return!1}return!0},Ib=function(a){var b=[];return function(c){void 0===b[c]&&(b[c]=Fb(rb[c],a));return b[c]}};/*
 Copyright (c) 2014 Derek Brans, MIT license https://github.com/krux/postscribe/blob/master/LICENSE. Portions derived from simplehtmlparser, which is licensed under the Apache License, Version 2.0 */
var D=window,F=document,Zb=navigator,$b=F.currentScript&&F.currentScript.src,ac=function(a,b){var c=D[a];D[a]=void 0===c?b:c;return D[a]},bc=function(a,b){b&&(a.addEventListener?a.onload=b:a.onreadystatechange=function(){a.readyState in{loaded:1,complete:1}&&(a.onreadystatechange=null,b())})},cc=function(a,b,c){var d=F.createElement("script");d.type="text/javascript";d.async=!0;d.src=a;bc(d,b);c&&(d.onerror=c);var e;if(null===ma)b:{var g=ka.document,h=g.querySelector&&g.querySelector("script[nonce]");
if(h){var k=h.nonce||h.getAttribute("nonce");if(k&&la.test(k)){ma=k;break b}}ma=""}e=ma;e&&d.setAttribute("nonce",e);var l=F.getElementsByTagName("script")[0]||F.body||F.head;l.parentNode.insertBefore(d,l);return d},dc=function(){if($b){var a=$b.toLowerCase();if(0===a.indexOf("https://"))return 2;if(0===a.indexOf("http://"))return 3}return 1},ec=function(a,b){var c=F.createElement("iframe");c.height="0";c.width="0";c.style.display="none";c.style.visibility="hidden";var d=F.body&&F.body.lastChild||
F.body||F.head;d.parentNode.insertBefore(c,d);bc(c,b);void 0!==a&&(c.src=a);return c},fc=function(a,b,c){var d=new Image(1,1);d.onload=function(){d.onload=null;b&&b()};d.onerror=function(){d.onerror=null;c&&c()};d.src=a;return d},gc=function(a,b,c,d){a.addEventListener?a.addEventListener(b,c,!!d):a.attachEvent&&a.attachEvent("on"+b,c)},hc=function(a,b,c){a.removeEventListener?a.removeEventListener(b,c,!1):a.detachEvent&&a.detachEvent("on"+b,c)},G=function(a){D.setTimeout(a,0)},ic=function(a,b){return a&&
b&&a.attributes&&a.attributes[b]?a.attributes[b].value:null},jc=function(a){var b=a.innerText||a.textContent||"";b&&" "!=b&&(b=b.replace(/^[\s\xa0]+|[\s\xa0]+$/g,""));b&&(b=b.replace(/(\xa0+|\s{2,}|\n|\r\t)/g," "));return b},kc=function(a){var b=F.createElement("div");b.innerHTML="A<div>"+a+"</div>";b=b.lastChild;for(var c=[];b.firstChild;)c.push(b.removeChild(b.firstChild));return c},lc=function(a,b,c){c=c||100;for(var d={},e=0;e<b.length;e++)d[b[e]]=!0;for(var g=a,h=0;g&&h<=c;h++){if(d[String(g.tagName).toLowerCase()])return g;
g=g.parentElement}return null},mc=function(a,b){var c=a[b];c&&"string"===typeof c.animVal&&(c=c.animVal);return c};var oc=function(a){return nc?F.querySelectorAll(a):null},pc=function(a,b){if(!nc)return null;if(Element.prototype.closest)try{return a.closest(b)}catch(e){return null}var c=Element.prototype.matches||Element.prototype.webkitMatchesSelector||Element.prototype.mozMatchesSelector||Element.prototype.msMatchesSelector||Element.prototype.oMatchesSelector,d=a;if(!F.documentElement.contains(d))return null;do{try{if(c.call(d,b))return d}catch(e){break}d=d.parentElement||d.parentNode}while(null!==d&&1===d.nodeType);
return null},qc=!1;if(F.querySelectorAll)try{var rc=F.querySelectorAll(":root");rc&&1==rc.length&&rc[0]==F.documentElement&&(qc=!0)}catch(a){}var nc=qc;var H={na:"_ee",fc:"event_callback",Pa:"event_timeout",D:"gtag.config",T:"allow_ad_personalization_signals",gc:"restricted_data_processing",W:"cookie_expires",Oa:"cookie_update",xa:"session_duration",ba:"user_properties"};var Ic=/[A-Z]+/,Jc=/\s/,Kc=function(a){if(f(a)&&(a=Ea(a),!Jc.test(a))){var b=a.indexOf("-");if(!(0>b)){var c=a.substring(0,b);if(Ic.test(c)){for(var d=a.substring(b+1).split("/"),e=0;e<d.length;e++)if(!d[e])return;return{id:a,prefix:c,containerId:c+"-"+d[0],m:d}}}}},Mc=function(a){for(var b={},c=0;c<a.length;++c){var d=Kc(a[c]);d&&(b[d.id]=d)}Lc(b);var e=[];za(b,function(g,h){e.push(h)});return e};
function Lc(a){var b=[],c;for(c in a)if(a.hasOwnProperty(c)){var d=a[c];"AW"===d.prefix&&d.m[1]&&b.push(d.containerId)}for(var e=0;e<b.length;++e)delete a[b[e]]};var Nc={},Oc=null,Pc=Math.random();Nc.s="GTM-K4QMLG";Nc.tb="181";var Qc={__cl:!0,__ecl:!0,__ehl:!0,__evl:!0,__fal:!0,__fil:!0,__fsl:!0,__hl:!0,__jel:!0,__lcl:!0,__sdl:!0,__tl:!0,__ytl:!0,__paused:!0,__tg:!0},Rc="www.googletagmanager.com/gtm.js";var Sc=Rc,Tc=null,Uc=null,Vc=null,Wc="//www.googletagmanager.com/a?id="+Nc.s+"&cv=1025",Xc={},Yc={},Zc=function(){var a=Oc.sequence||0;Oc.sequence=a+1;return a};var $c={},I=function(a,b){$c[a]=$c[a]||[];$c[a][b]=!0},ad=function(a){for(var b=[],c=$c[a]||[],d=0;d<c.length;d++)c[d]&&(b[Math.floor(d/6)]^=1<<d%6);for(var e=0;e<b.length;e++)b[e]="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".charAt(b[e]||0);return b.join("")};
var cd=function(){return"&tc="+sb.filter(function(a){return a}).length},fd=function(){dd||(dd=D.setTimeout(ed,500))},ed=function(){dd&&(D.clearTimeout(dd),dd=void 0);void 0===gd||hd[gd]&&!id&&!jd||(kd[gd]||ld.cg()||0>=md--?(I("GTM",1),kd[gd]=!0):(ld.Jg(),fc(nd()),hd[gd]=!0,od=pd=jd=id=""))},nd=function(){var a=gd;if(void 0===a)return"";var b=ad("GTM"),c=ad("TAGGING");return[qd,hd[a]?"":"&es=1",rd[a],b?"&u="+b:"",c?"&ut="+c:"",cd(),id,jd,pd,od,"&z=0"].join("")},sd=function(){return[Wc,"&v=3&t=t","&pid="+
wa(),"&rv="+Nc.tb].join("")},td="0.005000">Math.random(),qd=sd(),ud=function(){qd=sd()},hd={},id="",jd="",od="",pd="",gd=void 0,rd={},kd={},dd=void 0,ld=function(a,b){var c=0,d=0;return{cg:function(){if(c<a)return!1;Fa()-d>=b&&(c=0);return c>=a},Jg:function(){Fa()-d>=b&&(c=0);c++;d=Fa()}}}(2,1E3),md=1E3,vd=function(a,b){if(td&&!kd[a]&&gd!==a){ed();gd=a;od=id="";var c;c=0===b.indexOf("gtm.")?encodeURIComponent(b):"*";rd[a]="&e="+c+"&eid="+a;fd()}},wd=function(a,b,c){if(td&&!kd[a]&&
b){a!==gd&&(ed(),gd=a);var d,e=String(b[Gb.oa]||"").replace(/_/g,"");0===e.indexOf("cvt")&&(e="cvt");d=e;var g=c+d;id=id?id+"."+g:"&tr="+g;fd();2022<=nd().length&&ed()}},xd=function(a,b,c){if(td&&!kd[a]){a!==gd&&(ed(),gd=a);var d=c+b;jd=jd?jd+
"."+d:"&epr="+d;fd();2022<=nd().length&&ed()}};var yd={},zd=new xa,Ad={},Bd={},Ed={name:"dataLayer",set:function(a,b){C(La(a,b),Ad);Cd()},get:function(a){return Dd(a,2)},reset:function(){zd=new xa;Ad={};Cd()}},Dd=function(a,b){if(2!=b){var c=zd.get(a);if(td){var d=Fd(a);c!==d&&I("GTM",5)}return c}return Fd(a)},Fd=function(a,b,c){var d=a.split("."),e=!1,g=void 0;return e?g:Hd(d)},Hd=function(a){for(var b=Ad,c=0;c<a.length;c++){if(null===b)return!1;if(void 0===b)break;b=b[a[c]]}return b};
var Jd=function(a,b){Bd.hasOwnProperty(a)||(zd.set(a,b),C(La(a,b),Ad),Cd())},Cd=function(a){za(Bd,function(b,c){zd.set(b,c);C(La(b,void 0),Ad);C(La(b,c),Ad);a&&delete Bd[b]})},Kd=function(a,b,c){yd[a]=yd[a]||{};var d=1!==c?Fd(b):zd.get(b);"array"===Na(d)||"object"===Na(d)?yd[a][b]=C(d):yd[a][b]=d},Ld=function(a,b){if(yd[a])return yd[a][b]};var Md=function(){var a=!1;return a};var Q=function(a,b,c,d){return(2===Nd()||d||"http:"!=D.location.protocol?a:b)+c},Nd=function(){var a=dc(),b;if(1===a)a:{var c=Sc;c=c.toLowerCase();for(var d="https://"+c,e="http://"+c,g=1,h=F.getElementsByTagName("script"),k=0;k<h.length&&100>k;k++){var l=h[k].src;if(l){l=l.toLowerCase();if(0===l.indexOf(e)){b=3;break a}1===g&&0===l.indexOf(d)&&(g=2)}}b=g}else b=a;return b};var be=new RegExp(/^(.*\.)?(google|youtube|blogger|withgoogle)(\.com?)?(\.[a-z]{2})?\.?$/),ce={cl:["ecl"],customPixels:["nonGooglePixels"],ecl:["cl"],ehl:["hl"],hl:["ehl"],html:["customScripts","customPixels","nonGooglePixels","nonGoogleScripts","nonGoogleIframes"],customScripts:["html","customPixels","nonGooglePixels","nonGoogleScripts","nonGoogleIframes"],nonGooglePixels:[],nonGoogleScripts:["nonGooglePixels"],nonGoogleIframes:["nonGooglePixels"]},de={cl:["ecl"],customPixels:["customScripts","html"],
ecl:["cl"],ehl:["hl"],hl:["ehl"],html:["customScripts"],customScripts:["html"],nonGooglePixels:["customPixels","customScripts","html","nonGoogleScripts","nonGoogleIframes"],nonGoogleScripts:["customScripts","html"],nonGoogleIframes:["customScripts","html","nonGoogleScripts"]},ee="google customPixels customScripts html nonGooglePixels nonGoogleScripts nonGoogleIframes".split(" ");
var ge=function(a){Yc.pntr=Yc.pntr||["nonGoogleScripts"];Yc.snppx=Yc.snppx||["nonGoogleScripts"];Yc.qpx=Yc.qpx||["nonGooglePixels"];var b=Dd("gtm.whitelist");b&&I("GTM",9);
var c=b&&Ka(Da(b),ce),d=Dd("gtm.blacklist");d||(d=Dd("tagTypeBlacklist"))&&I("GTM",3);d?I("GTM",8):d=[];fe()&&(d=Da(d),d.push("nonGooglePixels","nonGoogleScripts","sandboxedScripts"));0<=r(Da(d),"google")&&I("GTM",2);var e=d&&Ka(Da(d),de),g={};return function(h){var k=h&&h[Gb.oa];if(!k||"string"!=typeof k)return!0;k=k.replace(/^_*/,"");if(void 0!==g[k])return g[k];
var l=Yc[k]||[],m=a(k,l);if(b){var n;if(n=m)a:{if(0>r(c,k))if(l&&0<l.length)for(var q=0;q<l.length;q++){if(0>r(c,l[q])){I("GTM",11);n=!1;break a}}else{n=!1;break a}n=!0}m=n}var u=!1;if(d){var p=0<=r(e,k);if(p)u=p;else{var t=ya(e,l||[]);t&&I("GTM",10);u=t}}var v=!m||u;v||!(0<=r(l,"sandboxedScripts"))||c&&-1!==r(c,"sandboxedScripts")||(v=ya(e,ee));return g[k]=v}},fe=function(){return be.test(D.location&&D.location.hostname)};var he={qf:function(a,b){b[Gb.md]&&"string"===typeof a&&(a=1==b[Gb.md]?a.toLowerCase():a.toUpperCase());b.hasOwnProperty(Gb.od)&&null===a&&(a=b[Gb.od]);b.hasOwnProperty(Gb.qd)&&void 0===a&&(a=b[Gb.qd]);b.hasOwnProperty(Gb.pd)&&!0===a&&(a=b[Gb.pd]);b.hasOwnProperty(Gb.nd)&&!1===a&&(a=b[Gb.nd]);return a}};var ie={active:!0,isWhitelisted:function(){return!0}},je=function(a){var b=Oc.zones;!b&&a&&(b=Oc.zones=a());return b};var ke=function(){};var le=!1,me=0,ne=[];function oe(a){if(!le){var b=F.createEventObject,c="complete"==F.readyState,d="interactive"==F.readyState;if(!a||"readystatechange"!=a.type||c||!b&&d){le=!0;for(var e=0;e<ne.length;e++)G(ne[e])}ne.push=function(){for(var g=0;g<arguments.length;g++)G(arguments[g]);return 0}}}function pe(){if(!le&&140>me){me++;try{F.documentElement.doScroll("left"),oe()}catch(a){D.setTimeout(pe,50)}}}var qe=function(a){le?a():ne.push(a)};var re={},se={},te=function(a,b,c,d){if(!se[a]||Qc[b]||"__zone"===b)return-1;var e={};Pa(d)&&(e=C(d,e));e.id=c;e.status="timeout";return se[a].tags.push(e)-1},ue=function(a,b,c,d){if(se[a]){var e=se[a].tags[b];e&&(e.status=c,e.executionTime=d)}};function ve(a){for(var b=re[a]||[],c=0;c<b.length;c++)b[c]();re[a]={push:function(d){d(Nc.s,se[a])}}}
var ye=function(a,b,c){se[a]={tags:[]};qa(b)&&we(a,b);c&&D.setTimeout(function(){return ve(a)},Number(c));return xe(a)},we=function(a,b){re[a]=re[a]||[];re[a].push(Ha(function(){return G(function(){b(Nc.s,se[a])})}))};function xe(a){var b=0,c=0,d=!1;return{add:function(){c++;return Ha(function(){b++;d&&b>=c&&ve(a)})},Ze:function(){d=!0;b>=c&&ve(a)}}};var ze=function(){function a(d){return!ra(d)||0>d?0:d}if(!Oc._li&&D.performance&&D.performance.timing){var b=D.performance.timing.navigationStart,c=ra(Ed.get("gtm.start"))?Ed.get("gtm.start"):0;Oc._li={cst:a(c-b),cbt:a(Uc-b)}}};var De=!1,Ee=function(){return D.GoogleAnalyticsObject&&D[D.GoogleAnalyticsObject]},Fe=!1;
var Je=function(){},Ie=function(){return D.GoogleAnalyticsObject||"ga"};var Le=/^(?:(?:https?|mailto|ftp):|[^:/?#]*(?:[/?#]|$))/i;var Me=/:[0-9]+$/,Ne=function(a,b,c){for(var d=a.split("&"),e=0;e<d.length;e++){var g=d[e].split("=");if(decodeURIComponent(g[0]).replace(/\+/g," ")===b){var h=g.slice(1).join("=");return c?h:decodeURIComponent(h).replace(/\+/g," ")}}},Qe=function(a,b,c,d,e){b&&(b=String(b).toLowerCase());if("protocol"===b||"port"===b)a.protocol=Oe(a.protocol)||Oe(D.location.protocol);"port"===b?a.port=String(Number(a.hostname?a.port:D.location.port)||("http"==a.protocol?80:"https"==a.protocol?443:"")):"host"===b&&
(a.hostname=(a.hostname||D.location.hostname).replace(Me,"").toLowerCase());var g=b,h,k=Oe(a.protocol);g&&(g=String(g).toLowerCase());switch(g){case "url_no_fragment":h=Pe(a);break;case "protocol":h=k;break;case "host":h=a.hostname.replace(Me,"").toLowerCase();if(c){var l=/^www\d*\./.exec(h);l&&l[0]&&(h=h.substr(l[0].length))}break;case "port":h=String(Number(a.port)||("http"==k?80:"https"==k?443:""));break;case "path":a.pathname||a.hostname||I("TAGGING",1);h="/"==a.pathname.substr(0,1)?a.pathname:
"/"+a.pathname;var m=h.split("/");0<=r(d||[],m[m.length-1])&&(m[m.length-1]="");h=m.join("/");break;case "query":h=a.search.replace("?","");e&&(h=Ne(h,e,void 0));break;case "extension":var n=a.pathname.split(".");h=1<n.length?n[n.length-1]:"";h=h.split("/")[0];break;case "fragment":h=a.hash.replace("#","");break;default:h=a&&a.href}return h},Oe=function(a){return a?a.replace(":","").toLowerCase():""},Pe=function(a){var b="";if(a&&a.href){var c=a.href.indexOf("#");b=0>c?a.href:a.href.substr(0,c)}return b},
Re=function(a){var b=F.createElement("a");a&&(b.href=a);var c=b.pathname;"/"!==c[0]&&(a||I("TAGGING",1),c="/"+c);var d=b.hostname.replace(Me,"");return{href:b.href,protocol:b.protocol,host:b.host,hostname:d,pathname:c,search:b.search,hash:b.hash,port:b.port}};function We(a,b,c,d){var e=sb[a],g=Xe(a,b,c,d);if(!g)return null;var h=Bb(e[Gb.Fd],c,[]);if(h&&h.length){var k=h[0];g=We(k.index,{B:g,w:1===k.Zd?b.terminate:g,terminate:b.terminate},c,d)}return g}
function Xe(a,b,c,d){function e(){if(g[Gb.He])k();else{var w=Cb(g,c,[]),y=te(c.id,String(g[Gb.oa]),Number(g[Gb.Hd]),w[Gb.Ie]),x=!1;w.vtp_gtmOnSuccess=function(){if(!x){x=!0;var A=Fa()-B;wd(c.id,sb[a],"5");ue(c.id,y,"success",A);h()}};w.vtp_gtmOnFailure=function(){if(!x){x=!0;var A=Fa()-B;wd(c.id,sb[a],"6");ue(c.id,y,"failure",A);k()}};w.vtp_gtmTagId=g.tag_id;
w.vtp_gtmEventId=c.id;wd(c.id,g,"1");var z=function(){var A=Fa()-B;wd(c.id,g,"7");ue(c.id,y,"exception",A);x||(x=!0,k())};var B=Fa();try{Ab(w,c)}catch(A){z(A)}}}var g=sb[a],h=b.B,k=b.w,l=b.terminate;if(c.Dc(g))return null;var m=Bb(g[Gb.Id],c,[]);if(m&&m.length){var n=m[0],q=We(n.index,{B:h,w:k,terminate:l},c,d);if(!q)return null;h=q;k=2===n.Zd?l:q}if(g[Gb.Ad]||g[Gb.Je]){var u=g[Gb.Ad]?tb:c.Sg,p=h,t=k;if(!u[a]){e=Ha(e);var v=Ye(a,u,e);h=v.B;k=v.w}return function(){u[a](p,t)}}return e}
function Ye(a,b,c){var d=[],e=[];b[a]=Ze(d,e,c);return{B:function(){b[a]=$e;for(var g=0;g<d.length;g++)d[g]()},w:function(){b[a]=af;for(var g=0;g<e.length;g++)e[g]()}}}function Ze(a,b,c){return function(d,e){a.push(d);b.push(e);c()}}function $e(a){a()}function af(a,b){b()};var df=function(a,b){for(var c=[],d=0;d<sb.length;d++)if(a.hb[d]){var e=sb[d];var g=b.add();try{var h=We(d,{B:g,w:g,terminate:g},a,d);h?c.push({qe:d,ke:Db(e),Bf:h}):(bf(d,a),g())}catch(l){g()}}b.Ze();c.sort(cf);for(var k=0;k<c.length;k++)c[k].Bf();return 0<c.length};function cf(a,b){var c,d=b.ke,e=a.ke;c=d>e?1:d<e?-1:0;var g;if(0!==c)g=c;else{var h=a.qe,k=b.qe;g=h>k?1:h<k?-1:0}return g}
function bf(a,b){if(!td)return;var c=function(d){var e=b.Dc(sb[d])?"3":"4",g=Bb(sb[d][Gb.Fd],b,[]);g&&g.length&&c(g[0].index);wd(b.id,sb[d],e);var h=Bb(sb[d][Gb.Id],b,[]);h&&h.length&&c(h[0].index)};c(a);}
var ef=!1,ff=function(a,b,c,d,e){if("gtm.js"==b){if(ef)return!1;ef=!0}vd(a,b);var g=ye(a,d,e);Kd(a,"event",1);Kd(a,"ecommerce",1);Kd(a,"gtm");var h={id:a,name:b,Dc:ge(c),hb:[],Sg:[],de:function(){I("GTM",6)}};h.hb=Kb(h);var k=df(h,g);
if(!k)return k;for(var l=0;l<h.hb.length;l++)if(h.hb[l]){var m=sb[l];if(m&&!Qc[String(m[Gb.oa])])return!0}return!1};var hf=/^https?:\/\/www\.googletagmanager\.com/;function jf(){var a;return a}function lf(a,b){}
function kf(a){0!==a.indexOf("http://")&&0!==a.indexOf("https://")&&(a="https://"+a);"/"===a[a.length-1]&&(a=a.substring(0,a.length-1));return a}function mf(){var a=!1;return a};var nf=function(){this.eventModel={};this.targetConfig={};this.containerConfig={};this.h={};this.globalConfig={};this.B=function(){};this.w=function(){}},of=function(a){var b=new nf;b.eventModel=a;return b},pf=function(a,b){a.targetConfig=b;return a},qf=function(a,b){a.containerConfig=b;return a},rf=function(a,b){a.h=b;return a},sf=function(a,b){a.globalConfig=b;return a},tf=function(a,b){a.B=b;return a},uf=function(a,b){a.w=b;return a};
nf.prototype.getWithConfig=function(a){if(void 0!==this.eventModel[a])return this.eventModel[a];if(void 0!==this.targetConfig[a])return this.targetConfig[a];if(void 0!==this.containerConfig[a])return this.containerConfig[a];if(void 0!==this.h[a])return this.h[a];if(void 0!==this.globalConfig[a])return this.globalConfig[a]};
var vf=function(a){function b(e){za(e,function(g){c[g]=null})}var c={};b(a.eventModel);b(a.targetConfig);b(a.containerConfig);b(a.globalConfig);var d=[];za(c,function(e){d.push(e)});return d};var wf={},xf=["G"];wf.se="";var yf=wf.se.split(",");function zf(){var a=Oc;return a.gcq=a.gcq||new Af}
var Bf=function(a,b,c){zf().register(a,b,c)},Cf=function(a,b,c,d){zf().push("event",[b,a],c,d)},Df=function(a,b){zf().push("config",[a],b)},Ef={},Ff=function(){this.status=1;this.containerConfig={};this.targetConfig={};this.i={};this.o=null;this.h=!1},Gf=function(a,b,c,d,e){this.type=a;this.o=b;this.M=c||"";this.h=d;this.i=e},Af=function(){this.i={};this.o={};this.h=[]},Hf=function(a,b){var c=Kc(b);return a.i[c.containerId]=a.i[c.containerId]||new Ff},If=function(a,b,c,d){if(d.M){var e=Hf(a,d.M),
g=e.o;if(g){var h=C(c),k=C(e.targetConfig[d.M]),l=C(e.containerConfig),m=C(e.i),n=C(a.o),q=Dd("gtm.uniqueEventId"),u=Kc(d.M).prefix,p=uf(tf(sf(rf(qf(pf(of(h),k),l),m),n),function(){xd(q,u,"2");}),function(){xd(q,u,"3");});try{xd(q,u,"1");3===g.length?g(b,d.o,p):4===g.length&&g(d.M,b,d.o,
p)}catch(t){xd(q,u,"4");}}}};
Af.prototype.register=function(a,b,c){if(3!==Hf(this,a).status){Hf(this,a).o=b;Hf(this,a).status=3;c&&(Hf(this,a).i=c);var d=Kc(a),e=Ef[d.containerId];if(void 0!==e){var g=Oc[d.containerId].bootstrap,h=d.prefix.toUpperCase();Oc[d.containerId]._spx&&(h=h.toLowerCase());var k=Dd("gtm.uniqueEventId"),l=h,m=Fa()-g;if(td&&!kd[k]){k!==gd&&(ed(),gd=k);var n=l+"."+Math.floor(g-e)+"."+Math.floor(m);pd=pd?pd+","+n:"&cl="+n}delete Ef[d.containerId]}this.flush()}};
Af.prototype.push=function(a,b,c,d){var e=Math.floor(Fa()/1E3);if(c){var g=Kc(c),h;if(h=g){var k;if(k=1===Hf(this,c).status)a:{var l=g.prefix;k=!0}h=k}if(h&&(Hf(this,c).status=2,this.push("require",[],g.containerId),Ef[g.containerId]=Fa(),!Md())){var m=encodeURIComponent(g.containerId),n=("http:"!=D.location.protocol?"https:":"http:")+
"//www.googletagmanager.com";cc(n+"/gtag/js?id="+m+"&l=dataLayer&cx=c")}}this.h.push(new Gf(a,e,c,b,d));d||this.flush()};
Af.prototype.flush=function(a){for(var b=this;this.h.length;){var c=this.h[0];if(c.i)c.i=!1,this.h.push(c);else switch(c.type){case "require":if(3!==Hf(this,c.M).status&&!a)return;break;case "set":za(c.h[0],function(l,m){C(La(l,m),b.o)});break;case "config":var d=c.h[0],e=!!d[H.Fb];delete d[H.Fb];var g=Hf(this,c.M),h=Kc(c.M),k=h.containerId===h.id;e||(k?g.containerConfig={}:g.targetConfig[c.M]={});g.h&&e||If(this,H.D,d,c);g.h=!0;delete d[H.na];k?C(d,g.containerConfig):C(d,g.targetConfig[c.M]);break;
case "event":If(this,c.h[1],c.h[0],c)}this.h.shift()}};var Jf=function(a,b,c){for(var d=[],e=String(b||document.cookie).split(";"),g=0;g<e.length;g++){var h=e[g].split("="),k=h[0].replace(/^\s*|\s*$/g,"");if(k&&k==a){var l=h.slice(1).join("=").replace(/^\s*|\s*$/g,"");l&&c&&(l=decodeURIComponent(l));d.push(l)}}return d},Mf=function(a,b,c,d){var e=Kf(a,d);if(1===e.length)return e[0].id;if(0!==e.length){e=Lf(e,function(g){return g.Hb},b);if(1===e.length)return e[0].id;e=Lf(e,function(g){return g.ib},c);return e[0]?e[0].id:void 0}};
function Nf(a,b,c){var d=document.cookie;document.cookie=a;var e=document.cookie;return d!=e||void 0!=c&&0<=Jf(b,e).indexOf(c)}
var Rf=function(a,b,c,d,e,g){d=d||"auto";var h={path:c||"/"};e&&(h.expires=e);"none"!==d&&(h.domain=d);var k;a:{var l=b,m;if(void 0==l)m=a+"=deleted; expires="+(new Date(0)).toUTCString();else{g&&(l=encodeURIComponent(l));var n=l;n&&1200<n.length&&(n=n.substring(0,1200));l=n;m=a+"="+l}var q=void 0,u=void 0,p;for(p in h)if(h.hasOwnProperty(p)){var t=h[p];if(null!=t)switch(p){case "secure":t&&(m+="; secure");break;case "domain":q=t;break;default:"path"==p&&(u=t),"expires"==p&&t instanceof Date&&(t=
t.toUTCString()),m+="; "+p+"="+t}}if("auto"===q){for(var v=Of(),w=0;w<v.length;++w){var y="none"!=v[w]?v[w]:void 0;if(!Pf(y,u)&&Nf(m+(y?"; domain="+y:""),a,l)){k=!0;break a}}k=!1}else q&&"none"!=q&&(m+="; domain="+q),k=!Pf(q,u)&&Nf(m,a,l)}return k};function Lf(a,b,c){for(var d=[],e=[],g,h=0;h<a.length;h++){var k=a[h],l=b(k);l===c?d.push(k):void 0===g||l<g?(e=[k],g=l):l===g&&e.push(k)}return 0<d.length?d:e}
function Kf(a,b){for(var c=[],d=Jf(a),e=0;e<d.length;e++){var g=d[e].split("."),h=g.shift();if(!b||-1!==b.indexOf(h)){var k=g.shift();k&&(k=k.split("-"),c.push({id:g.join("."),Hb:1*k[0]||1,ib:1*k[1]||1}))}}return c}
var Sf=/^(www\.)?google(\.com?)?(\.[a-z]{2})?$/,Tf=/(^|\.)doubleclick\.net$/i,Pf=function(a,b){return Tf.test(document.location.hostname)||"/"===b&&Sf.test(a)},Of=function(){var a=[],b=document.location.hostname.split(".");if(4===b.length){var c=b[b.length-1];if(parseInt(c,10).toString()===c)return["none"]}for(var d=b.length-2;0<=d;d--)a.push(b.slice(d).join("."));var e=document.location.hostname;Tf.test(e)||Sf.test(e)||a.push("none");return a};var Uf="".split(/,/),Vf=!1;var Wf=null,Xf={},Yf={},Zf;function $f(a,b){var c={event:a};b&&(c.eventModel=C(b),b[H.fc]&&(c.eventCallback=b[H.fc]),b[H.Pa]&&(c.eventTimeout=b[H.Pa]));return c}
var fg={config:function(a){},
event:function(a){var b=a[1];if(f(b)&&!(3<a.length)){var c;if(2<a.length){if(!Pa(a[2])&&void 0!=a[2])return;c=a[2]}var d=$f(b,c);return d}},js:function(a){if(2==a.length&&a[1].getTime)return{event:"gtm.js","gtm.start":a[1].getTime()}},policy:function(a){3===a.length&&(void 0).xh().h(a[1],a[2])},set:function(a){var b;2==a.length&&
Pa(a[1])?b=C(a[1]):3==a.length&&f(a[1])&&(b={},Pa(a[2])||ua(a[2])?b[a[1]]=C(a[2]):b[a[1]]=a[2]);if(b){b._clear=!0;return b}}},gg={policy:!0};var hg=function(a,b){var c=a.hide;if(c&&void 0!==c[b]&&c.end){c[b]=!1;var d=!0,e;for(e in c)if(c.hasOwnProperty(e)&&!0===c[e]){d=!1;break}d&&(c.end(),c.end=null)}},jg=function(a){var b=ig(),c=b&&b.hide;c&&c.end&&(c[a]=!0)};var wg=function(a){if(vg(a))return a;this.h=a};wg.prototype.Jf=function(){return this.h};var vg=function(a){return!a||"object"!==Na(a)||Pa(a)?!1:"getUntrustedUpdateValue"in a};wg.prototype.getUntrustedUpdateValue=wg.prototype.Jf;var xg=!1,yg=[];function zg(){if(!xg){xg=!0;for(var a=0;a<yg.length;a++)G(yg[a])}}var Ag=function(a){xg?G(a):yg.push(a)};var Bg=[],Cg=!1,Dg=function(a){return D["dataLayer"].push(a)},Eg=function(a){var b=Oc["dataLayer"],c=b?b.subscribers:1,d=0;return function(){++d===c&&a()}};
function Fg(a){var b=a._clear;za(a,function(g,h){"_clear"!==g&&(b&&Jd(g,void 0),Jd(g,h))});Tc||(Tc=a["gtm.start"]);var c=a.event;if(!c)return!1;var d=a["gtm.uniqueEventId"];d||(d=Zc(),a["gtm.uniqueEventId"]=d,Jd("gtm.uniqueEventId",d));Vc=c;var e=Gg(a);Vc=
null;switch(c){case "gtm.init":I("GTM",19),e&&I("GTM",20)}return e}function Gg(a){var b=a.event,c=a["gtm.uniqueEventId"],d,e=Oc.zones;d=e?e.checkState(Nc.s,c):ie;return d.active?ff(c,b,d.isWhitelisted,a.eventCallback,a.eventTimeout)?!0:!1:!1}
function Hg(){for(var a=!1;!Cg&&0<Bg.length;){Cg=!0;delete Ad.eventModel;Cd();var b=Bg.shift();if(null!=b){var c=vg(b);if(c){var d=b;b=vg(d)?d.getUntrustedUpdateValue():void 0;for(var e=["gtm.whitelist","gtm.blacklist","tagTypeBlacklist"],g=0;g<e.length;g++){var h=e[g],k=Dd(h,1);if(ua(k)||Pa(k))k=C(k);Bd[h]=k}}try{if(qa(b))try{b.call(Ed)}catch(v){}else if(ua(b)){var l=b;if(f(l[0])){var m=
l[0].split("."),n=m.pop(),q=l.slice(1),u=Dd(m.join("."),2);if(void 0!==u&&null!==u)try{u[n].apply(u,q)}catch(v){}}}else{var p=b;if(p&&("[object Arguments]"==Object.prototype.toString.call(p)||Object.prototype.hasOwnProperty.call(p,"callee"))){a:{if(b.length&&f(b[0])){var t=fg[b[0]];if(t&&(!c||!gg[b[0]])){b=t(b);break a}}b=void 0}if(!b){Cg=!1;continue}}a=Fg(b)||a}}finally{c&&Cd(!0)}}Cg=!1}
return!a}function Ig(){var a=Hg();try{hg(D["dataLayer"],Nc.s)}catch(b){}return a}
var Kg=function(){var a=ac("dataLayer",[]),b=ac("google_tag_manager",{});b=b["dataLayer"]=b["dataLayer"]||{};qe(function(){b.gtmDom||(b.gtmDom=!0,a.push({event:"gtm.dom"}))});Ag(function(){b.gtmLoad||(b.gtmLoad=!0,a.push({event:"gtm.load"}))});b.subscribers=(b.subscribers||0)+1;var c=a.push;a.push=function(){var d;if(0<Oc.SANDBOXED_JS_SEMAPHORE){d=[];for(var e=0;e<arguments.length;e++)d[e]=new wg(arguments[e])}else d=[].slice.call(arguments,0);var g=c.apply(a,d);Bg.push.apply(Bg,d);if(300<
this.length)for(I("GTM",4);300<this.length;)this.shift();var h="boolean"!==typeof g||g;return Hg()&&h};Bg.push.apply(Bg,a.slice(0));Jg()&&G(Ig)},Jg=function(){var a=!0;return a};var Lg={};Lg.pb=new String("undefined");
var Mg=function(a){this.h=function(b){for(var c=[],d=0;d<a.length;d++)c.push(a[d]===Lg.pb?b:a[d]);return c.join("")}};Mg.prototype.toString=function(){return this.h("undefined")};Mg.prototype.valueOf=Mg.prototype.toString;Lg.Me=Mg;Lg.nc={};Lg.tf=function(a){return new Mg(a)};var Ng={};Lg.Kg=function(a,b){var c=Zc();Ng[c]=[a,b];return c};Lg.Wd=function(a){var b=a?0:1;return function(c){var d=Ng[c];if(d&&"function"===typeof d[b])d[b]();Ng[c]=void 0}};Lg.ag=function(a){for(var b=!1,c=!1,d=2;d<a.length;d++)b=
b||8===a[d],c=c||16===a[d];return b&&c};Lg.Ag=function(a){if(a===Lg.pb)return a;var b=Zc();Lg.nc[b]=a;return'google_tag_manager["'+Nc.s+'"].macro('+b+")"};Lg.ng=function(a,b,c){a instanceof Lg.Me&&(a=a.h(Lg.Kg(b,c)),b=pa);return{Bc:a,B:b}};var Og=function(a,b,c){function d(g,h){var k=g[h];return k}var e={event:b,"gtm.element":a,"gtm.elementClasses":d(a,"className"),"gtm.elementId":a["for"]||ic(a,"id")||"","gtm.elementTarget":a.formTarget||d(a,"target")||""};c&&(e["gtm.triggers"]=c.join(","));e["gtm.elementUrl"]=(a.attributes&&a.attributes.formaction?a.formAction:"")||a.action||d(a,"href")||a.src||a.code||a.codebase||
"";return e},Pg=function(a){Oc.hasOwnProperty("autoEventsSettings")||(Oc.autoEventsSettings={});var b=Oc.autoEventsSettings;b.hasOwnProperty(a)||(b[a]={});return b[a]},Qg=function(a,b,c){Pg(a)[b]=c},Rg=function(a,b,c,d){var e=Pg(a),g=Ga(e,b,d);e[b]=c(g)},Sg=function(a,b,c){var d=Pg(a);return Ga(d,b,c)};var Tg=function(){for(var a=Zb.userAgent+(F.cookie||"")+(F.referrer||""),b=a.length,c=D.history.length;0<c;)a+=c--^b++;var d=1,e,g,h;if(a)for(d=0,g=a.length-1;0<=g;g--)h=a.charCodeAt(g),d=(d<<6&268435455)+h+(h<<14),e=d&266338304,d=0!=e?d^e>>21:d;return[Math.round(2147483647*Math.random())^d&2147483647,Math.round(Fa()/1E3)].join(".")},Wg=function(a,b,c,d){var e=Ug(b);return Mf(a,e,Vg(c),d)},Xg=function(a,b,c,d){var e=""+Ug(c),g=Vg(d);1<g&&(e+="-"+g);return[b,e,a].join(".")},Ug=function(a){if(!a)return 1;
a=0===a.indexOf(".")?a.substr(1):a;return a.split(".").length},Vg=function(a){if(!a||"/"===a)return 1;"/"!==a[0]&&(a="/"+a);"/"!==a[a.length-1]&&(a+="/");return a.split("/").length-1};var Yg=["1"],Zg={},ch=function(a,b,c,d){var e=$g(a);Zg[e]||ah(e,b,c)||(bh(e,Tg(),b,c,d),ah(e,b,c))};function bh(a,b,c,d,e){var g=Xg(b,"1",d,c);Rf(a,g,c,d,0==e?void 0:new Date(Fa()+1E3*(void 0==e?7776E3:e)))}function ah(a,b,c){var d=Wg(a,b,c,Yg);d&&(Zg[a]=d);return d}function $g(a){return(a||"_gcl")+"_au"};var dh=function(){for(var a=[],b=F.cookie.split(";"),c=/^\s*_gac_(UA-\d+-\d+)=\s*(.+?)\s*$/,d=0;d<b.length;d++){var e=b[d].match(c);e&&a.push({$c:e[1],value:e[2]})}var g={};if(!a||!a.length)return g;for(var h=0;h<a.length;h++){var k=a[h].value.split(".");"1"==k[0]&&3==k.length&&k[1]&&(g[a[h].$c]||(g[a[h].$c]=[]),g[a[h].$c].push({timestamp:k[1],Gf:k[2]}))}return g};function eh(){for(var a=fh,b={},c=0;c<a.length;++c)b[a[c]]=c;return b}function gh(){var a="ABCDEFGHIJKLMNOPQRSTUVWXYZ";a+=a.toLowerCase()+"0123456789-_";return a+"."}var fh,hh;function ih(a){fh=fh||gh();hh=hh||eh();for(var b=[],c=0;c<a.length;c+=3){var d=c+1<a.length,e=c+2<a.length,g=a.charCodeAt(c),h=d?a.charCodeAt(c+1):0,k=e?a.charCodeAt(c+2):0,l=g>>2,m=(g&3)<<4|h>>4,n=(h&15)<<2|k>>6,q=k&63;e||(q=64,d||(n=64));b.push(fh[l],fh[m],fh[n],fh[q])}return b.join("")}
function jh(a){function b(l){for(;d<a.length;){var m=a.charAt(d++),n=hh[m];if(null!=n)return n;if(!/^[\s\xa0]*$/.test(m))throw Error("Unknown base64 encoding at char: "+m);}return l}fh=fh||gh();hh=hh||eh();for(var c="",d=0;;){var e=b(-1),g=b(0),h=b(64),k=b(64);if(64===k&&-1===e)return c;c+=String.fromCharCode(e<<2|g>>4);64!=h&&(c+=String.fromCharCode(g<<4&240|h>>2),64!=k&&(c+=String.fromCharCode(h<<6&192|k)))}};var kh;function lh(a,b){if(!a||b===F.location.hostname)return!1;for(var c=0;c<a.length;c++)if(a[c]instanceof RegExp){if(a[c].test(b))return!0}else if(0<=b.indexOf(a[c]))return!0;return!1}
var ph=function(){var a=mh,b=nh,c=oh(),d=function(h){a(h.target||h.srcElement||{})},e=function(h){b(h.target||h.srcElement||{})};if(!c.init){gc(F,"mousedown",d);gc(F,"keyup",d);gc(F,"submit",e);var g=HTMLFormElement.prototype.submit;HTMLFormElement.prototype.submit=function(){b(this);g.call(this)};c.init=!0}},oh=function(){var a=ac("google_tag_data",{}),b=a.gl;b&&b.decorators||(b={decorators:[]},a.gl=b);return b};var qh=/(.*?)\*(.*?)\*(.*)/,rh=/^https?:\/\/([^\/]*?)\.?cdn\.ampproject\.org\/?(.*)/,sh=/^(?:www\.|m\.|amp\.)+/,th=/([^?#]+)(\?[^#]*)?(#.*)?/,uh=/(.*?)(^|&)_gl=([^&]*)&?(.*)/,wh=function(a){var b=[],c;for(c in a)if(a.hasOwnProperty(c)){var d=a[c];void 0!==d&&d===d&&null!==d&&"[object Object]"!==d.toString()&&(b.push(c),b.push(ih(String(d))))}var e=b.join("*");return["1",vh(e),e].join("*")},vh=function(a,b){var c=[window.navigator.userAgent,(new Date).getTimezoneOffset(),window.navigator.userLanguage||
window.navigator.language,Math.floor((new Date).getTime()/60/1E3)-(void 0===b?0:b),a].join("*"),d;if(!(d=kh)){for(var e=Array(256),g=0;256>g;g++){for(var h=g,k=0;8>k;k++)h=h&1?h>>>1^3988292384:h>>>1;e[g]=h}d=e}kh=d;for(var l=4294967295,m=0;m<c.length;m++)l=l>>>8^kh[(l^c.charCodeAt(m))&255];return((l^-1)>>>0).toString(36)},yh=function(){return function(a){var b=Re(D.location.href),c=b.search.replace("?",""),d=Ne(c,"_gl",!0)||"";a.query=xh(d)||{};var e=Qe(b,"fragment").match(uh);a.fragment=xh(e&&e[3]||
"")||{}}},zh=function(){var a=yh(),b=oh();b.data||(b.data={query:{},fragment:{}},a(b.data));var c={},d=b.data;d&&(Ia(c,d.query),Ia(c,d.fragment));return c},xh=function(a){var b;b=void 0===b?3:b;try{if(a){var c;a:{for(var d=a,e=0;3>e;++e){var g=qh.exec(d);if(g){c=g;break a}d=decodeURIComponent(d)}c=void 0}var h=c;if(h&&"1"===h[1]){var k=h[3],l;a:{for(var m=h[2],n=0;n<b;++n)if(m===vh(k,n)){l=!0;break a}l=!1}if(l){for(var q={},u=k?k.split("*"):[],p=0;p<u.length;p+=2)q[u[p]]=jh(u[p+1]);return q}}}}catch(t){}};
function Ah(a,b,c){function d(m){var n=m,q=uh.exec(n),u=n;if(q){var p=q[2],t=q[4];u=q[1];t&&(u=u+p+t)}m=u;var v=m.charAt(m.length-1);m&&"&"!==v&&(m+="&");return m+l}c=void 0===c?!1:c;var e=th.exec(b);if(!e)return"";var g=e[1],h=e[2]||"",k=e[3]||"",l="_gl="+a;c?k="#"+d(k.substring(1)):h="?"+d(h.substring(1));return""+g+h+k}
function Bh(a,b,c){for(var d={},e={},g=oh().decorators,h=0;h<g.length;++h){var k=g[h];(!c||k.forms)&&lh(k.domains,b)&&(k.fragment?Ia(e,k.callback()):Ia(d,k.callback()))}if(Ja(d)){var l=wh(d);if(c){if(a&&a.action){var m=(a.method||"").toLowerCase();if("get"===m){for(var n=a.childNodes||[],q=!1,u=0;u<n.length;u++){var p=n[u];if("_gl"===p.name){p.setAttribute("value",l);q=!0;break}}if(!q){var t=F.createElement("input");t.setAttribute("type","hidden");t.setAttribute("name","_gl");t.setAttribute("value",
l);a.appendChild(t)}}else if("post"===m){var v=Ah(l,a.action);Le.test(v)&&(a.action=v)}}}else Ch(l,a,!1)}if(!c&&Ja(e)){var w=wh(e);Ch(w,a,!0)}}function Ch(a,b,c){if(b.href){var d=Ah(a,b.href,void 0===c?!1:c);Le.test(d)&&(b.href=d)}}
var mh=function(a){try{var b;a:{for(var c=a,d=100;c&&0<d;){if(c.href&&c.nodeName.match(/^a(?:rea)?$/i)){b=c;break a}c=c.parentNode;d--}b=null}var e=b;if(e){var g=e.protocol;"http:"!==g&&"https:"!==g||Bh(e,e.hostname,!1)}}catch(h){}},nh=function(a){try{if(a.action){var b=Qe(Re(a.action),"host");Bh(a,b,!0)}}catch(c){}},Dh=function(a,b,c,d){ph();var e={callback:a,domains:b,fragment:"fragment"===c,forms:!!d};oh().decorators.push(e)},Eh=function(){var a=F.location.hostname,b=rh.exec(F.referrer);if(!b)return!1;
var c=b[2],d=b[1],e="";if(c){var g=c.split("/"),h=g[1];e="s"===h?decodeURIComponent(g[2]):decodeURIComponent(h)}else if(d){if(0===d.indexOf("xn--"))return!1;e=d.replace(/-/g,".").replace(/\.\./g,"-")}var k=a.replace(sh,""),l=e.replace(sh,""),m;if(!(m=k===l)){var n="."+l;m=k.substring(k.length-n.length,k.length)===n}return m},Fh=function(a,b){return!1===a?!1:a||b||Eh()};var Gh={};var Hh=/^\w+$/,Ih=/^[\w-]+$/,Jh=/^~?[\w-]+$/,Kh={aw:"_aw",dc:"_dc",gf:"_gf",ha:"_ha",gp:"_gp"};function Lh(a){return a&&"string"==typeof a&&a.match(Hh)?a:"_gcl"}var Nh=function(){var a=Re(D.location.href),b=Qe(a,"query",!1,void 0,"gclid"),c=Qe(a,"query",!1,void 0,"gclsrc"),d=Qe(a,"query",!1,void 0,"dclid");if(!b||!c){var e=a.hash.replace("#","");b=b||Ne(e,"gclid",void 0);c=c||Ne(e,"gclsrc",void 0)}return Mh(b,c,d)};
function Mh(a,b,c){var d={},e=function(g,h){d[h]||(d[h]=[]);d[h].push(g)};if(void 0!==a&&a.match(Ih))switch(b){case void 0:e(a,"aw");break;case "aw.ds":e(a,"aw");e(a,"dc");break;case "ds":e(a,"dc");break;case "3p.ds":(void 0==Gh.gtm_3pds?0:Gh.gtm_3pds)&&e(a,"dc");break;case "gf":e(a,"gf");break;case "ha":e(a,"ha");break;case "gp":e(a,"gp")}c&&e(c,"dc");return d}var Ph=function(a){var b=Nh();Oh(b,a)};
function Oh(a,b,c){function d(q,u){var p=Qh(q,e);p&&Rf(p,u,h,g,l,!0)}b=b||{};var e=Lh(b.prefix),g=b.domain||"auto",h=b.path||"/",k=void 0==b.Ja?7776E3:b.Ja;c=c||Fa();var l=0==k?void 0:new Date(c+1E3*k),m=Math.round(c/1E3),n=function(q){return["GCL",m,q].join(".")};a.aw&&(!0===b.Ih?d("aw",n("~"+a.aw[0])):d("aw",n(a.aw[0])));a.dc&&d("dc",n(a.dc[0]));a.gf&&d("gf",n(a.gf[0]));a.ha&&d("ha",n(a.ha[0]));a.gp&&d("gp",n(a.gp[0]))}
var Sh=function(a,b,c,d,e){for(var g=zh(),h=Lh(b),k=0;k<a.length;++k){var l=a[k];if(void 0!==Kh[l]){var m=Qh(l,h),n=g[m];if(n){var q=Math.min(Rh(n),Fa()),u;b:{for(var p=q,t=Jf(m,F.cookie),v=0;v<t.length;++v)if(Rh(t[v])>p){u=!0;break b}u=!1}u||Rf(m,n,c,d,0==e?void 0:new Date(q+1E3*(null==e?7776E3:e)),!0)}}}var w={prefix:b,path:c,domain:d};Oh(Mh(g.gclid,g.gclsrc),w)},Qh=function(a,b){var c=Kh[a];if(void 0!==c)return b+c},Rh=function(a){var b=a.split(".");return 3!==b.length||"GCL"!==b[0]?0:1E3*(Number(b[1])||
0)};function Th(a){var b=a.split(".");if(3==b.length&&"GCL"==b[0]&&b[1])return b[2]}
var Uh=function(a,b,c,d,e){if(ua(b)){var g=Lh(e);Dh(function(){for(var h={},k=0;k<a.length;++k){var l=Qh(a[k],g);if(l){var m=Jf(l,F.cookie);m.length&&(h[l]=m.sort()[m.length-1])}}return h},b,c,d)}},Vh=function(a){return a.filter(function(b){return Jh.test(b)})},Wh=function(a,b){for(var c=Lh(b&&b.prefix),d={},e=0;e<a.length;e++)Kh[a[e]]&&(d[a[e]]=Kh[a[e]]);za(d,function(g,h){var k=Jf(c+h,F.cookie);if(k.length){var l=k[0],m=Rh(l),n={};n[g]=[Th(l)];Oh(n,b,m)}})};var Xh=/^\d+\.fls\.doubleclick\.net$/;function Yh(a){var b=Re(D.location.href),c=Qe(b,"host",!1);if(c&&c.match(Xh)){var d=Qe(b,"path").split(a+"=");if(1<d.length)return d[1].split(";")[0].split("?")[0]}}
function Zh(a,b){if("aw"==a||"dc"==a){var c=Yh("gcl"+a);if(c)return c.split(".")}var d=Lh(b);if("_gcl"==d){var e;e=Nh()[a]||[];if(0<e.length)return e}var g=Qh(a,d),h;if(g){var k=[];if(F.cookie){var l=Jf(g,F.cookie);if(l&&0!=l.length){for(var m=0;m<l.length;m++){var n=Th(l[m]);n&&-1===r(k,n)&&k.push(n)}h=Vh(k)}else h=k}else h=k}else h=[];return h}
var $h=function(){var a=Yh("gac");if(a)return decodeURIComponent(a);var b=dh(),c=[];za(b,function(d,e){for(var g=[],h=0;h<e.length;h++)g.push(e[h].Gf);g=Vh(g);g.length&&c.push(d+":"+g.join(","))});return c.join(";")},ai=function(a,b,c,d,e){ch(b,c,d,e);var g=Zg[$g(b)],h=Nh().dc||[],k=!1;if(g&&0<h.length){var l=Oc.joined_au=Oc.joined_au||{},m=b||"_gcl";if(!l[m])for(var n=0;n<h.length;n++){var q="https://adservice.google.com/ddm/regclk",u=q=q+"?gclid="+h[n]+"&auiddc="+g;Zb.sendBeacon&&Zb.sendBeacon(u)||fc(u);k=l[m]=
!0}}null==a&&(a=k);if(a&&g){var p=$g(b),t=Zg[p];t&&bh(p,t,c,d,e)}};var bi;if(3===Nc.tb.length)bi="g";else{var ci="G";bi=ci}
var di={"":"n",UA:"u",AW:"a",DC:"d",G:"e",GF:"f",HA:"h",GTM:bi,OPT:"o"},ei=function(a){var b=Nc.s.split("-"),c=b[0].toUpperCase(),d=di[c]||"i",e=a&&"GTM"===c?b[1]:"OPT"===c?b[1]:"",g;if(3===Nc.tb.length){var h=void 0;g="2"+(h||"w")}else g=
"";return g+d+Nc.tb+e};var ji=["input","select","textarea"],ki=["button","hidden","image","reset","submit"],li=function(a){var b=a.tagName.toLowerCase();return!va(ji,function(c){return c===b})||"input"===b&&va(ki,function(c){return c===a.type.toLowerCase()})?!1:!0},mi=function(a){return a.form?a.form.tagName?a.form:F.getElementById(a.form):lc(a,["form"],100)},ni=function(a,b,c){if(!a.elements)return 0;for(var d=b.getAttribute(c),e=0,g=1;e<a.elements.length;e++){var h=a.elements[e];if(li(h)){if(h.getAttribute(c)===d)return g;
g++}}return 0};var qi=!!D.MutationObserver,ri=void 0,si=function(a){if(!ri){var b=function(){var c=F.body;if(c)if(qi)(new MutationObserver(function(){for(var e=0;e<ri.length;e++)G(ri[e])})).observe(c,{childList:!0,subtree:!0});else{var d=!1;gc(c,"DOMNodeInserted",function(){d||(d=!0,G(function(){d=!1;for(var e=0;e<ri.length;e++)G(ri[e])}))})}};ri=[];F.body?b():G(b)}ri.push(a)};var Oi=D.clearTimeout,Pi=D.setTimeout,R=function(a,b,c){if(Md()){b&&G(b)}else return cc(a,b,c)},Qi=function(){return D.location.href},Ri=function(a){return Qe(Re(a),"fragment")},Si=function(a){return Pe(Re(a))},W=function(a,b){return Dd(a,b||2)},Ti=function(a,b,c){var d;b?(a.eventCallback=b,c&&(a.eventTimeout=c),d=Dg(a)):d=Dg(a);return d},Ui=function(a,b){D[a]=b},X=function(a,b,c){b&&(void 0===D[a]||c&&!D[a])&&(D[a]=
b);return D[a]},Vi=function(a,b,c){return Jf(a,b,void 0===c?!0:!!c)},Wi=function(a,b){if(Md()){b&&G(b)}else ec(a,b)},Xi=function(a){return!!Sg(a,"init",!1)},Yi=function(a){Qg(a,"init",!0)},Zi=function(a,b){var c=(void 0===b?0:b)?"www.googletagmanager.com/gtag/js":Sc;c+="?id="+encodeURIComponent(a)+"&l=dataLayer";R(Q("https://","http://",c))},$i=function(a,b){var c=a[b];return c};var aj=Lg.ng;var bj;var yj=new xa;function zj(a,b){function c(h){var k=Re(h),l=Qe(k,"protocol"),m=Qe(k,"host",!0),n=Qe(k,"port"),q=Qe(k,"path").toLowerCase().replace(/\/$/,"");if(void 0===l||"http"==l&&"80"==n||"https"==l&&"443"==n)l="web",n="default";return[l,m,n,q]}for(var d=c(String(a)),e=c(String(b)),g=0;g<d.length;g++)if(d[g]!==e[g])return!1;return!0}
function Aj(a){return Bj(a)?1:0}
function Bj(a){var b=a.arg0,c=a.arg1;if(a.any_of&&ua(c)){for(var d=0;d<c.length;d++)if(Aj({"function":a["function"],arg0:b,arg1:c[d]}))return!0;return!1}switch(a["function"]){case "_cn":return 0<=String(b).indexOf(String(c));case "_css":var e;a:{if(b){var g=["matches","webkitMatchesSelector","mozMatchesSelector","msMatchesSelector","oMatchesSelector"];try{for(var h=0;h<g.length;h++)if(b[g[h]]){e=b[g[h]](c);break a}}catch(v){}}e=!1}return e;case "_ew":var k,l;k=String(b);l=String(c);var m=k.length-
l.length;return 0<=m&&k.indexOf(l,m)==m;case "_eq":return String(b)==String(c);case "_ge":return Number(b)>=Number(c);case "_gt":return Number(b)>Number(c);case "_lc":var n;n=String(b).split(",");return 0<=r(n,String(c));case "_le":return Number(b)<=Number(c);case "_lt":return Number(b)<Number(c);case "_re":var q;var u=a.ignore_case?"i":void 0;try{var p=String(c)+u,t=yj.get(p);t||(t=new RegExp(c,u),yj.set(p,t));q=t.test(b)}catch(v){q=!1}return q;case "_sw":return 0==String(b).indexOf(String(c));case "_um":return zj(b,
c)}return!1};var Cj=function(a,b){var c=function(){};c.prototype=a.prototype;var d=new c;a.apply(d,Array.prototype.slice.call(arguments,1));return d};var Dj={},Ej=encodeURI,Y=encodeURIComponent,Fj=fc;var Gj=function(a,b){if(!a)return!1;var c=Qe(Re(a),"host");if(!c)return!1;for(var d=0;b&&d<b.length;d++){var e=b[d]&&b[d].toLowerCase();if(e){var g=c.length-e.length;0<g&&"."!=e.charAt(0)&&(g--,e="."+e);if(0<=g&&c.indexOf(e,g)==g)return!0}}return!1};
var Hj=function(a,b,c){for(var d={},e=!1,g=0;a&&g<a.length;g++)a[g]&&a[g].hasOwnProperty(b)&&a[g].hasOwnProperty(c)&&(d[a[g][b]]=a[g][c],e=!0);return e?d:null};Dj.bg=function(){var a=!1;return a};var Uk=function(){var a=D.gaGlobal=D.gaGlobal||{};a.hid=a.hid||wa();return a.hid};var el=window,fl=document,gl=function(a){var b=el._gaUserPrefs;if(b&&b.ioo&&b.ioo()||a&&!0===el["ga-disable-"+a])return!0;try{var c=el.external;if(c&&c._gaUserPrefs&&"oo"==c._gaUserPrefs)return!0}catch(g){}for(var d=Jf("AMP_TOKEN",fl.cookie,!0),e=0;e<d.length;e++)if("$OPT_OUT"==d[e])return!0;return fl.getElementById("__gaOptOutExtension")?!0:!1};var jl=function(a){za(a,function(c){"_"===c.charAt(0)&&delete a[c]});var b=a[H.ba]||{};za(b,function(c){"_"===c.charAt(0)&&delete b[c]})};var nl=function(a,b,c){Cf(b,c,a)},ol=function(a,b,c){Cf(b,c,a,!0)},ql=function(a,b){};
function pl(a,b){}var Z={a:{}};
Z.a.ctv=["google"],function(){(function(a){Z.__ctv=a;Z.__ctv.b="ctv";Z.__ctv.g=!0;Z.__ctv.priorityOverride=0})(function(){return"1025"})}();

Z.a.jsm=["customScripts"],function(){(function(a){Z.__jsm=a;Z.__jsm.b="jsm";Z.__jsm.g=!0;Z.__jsm.priorityOverride=0})(function(a){if(void 0!==a.vtp_javascript){var b=a.vtp_javascript;try{var c=X("google_tag_manager");return c&&c.e&&c.e(b)}catch(d){}}})}();

Z.a.e=["google"],function(){(function(a){Z.__e=a;Z.__e.b="e";Z.__e.g=!0;Z.__e.priorityOverride=0})(function(a){return String(Ld(a.vtp_gtmEventId,"event"))})}();
Z.a.f=["google"],function(){(function(a){Z.__f=a;Z.__f.b="f";Z.__f.g=!0;Z.__f.priorityOverride=0})(function(a){var b=W("gtm.referrer",1)||F.referrer;return b?a.vtp_component&&"URL"!=a.vtp_component?Qe(Re(String(b)),a.vtp_component,a.vtp_stripWww,a.vtp_defaultPages,a.vtp_queryKey):Si(String(b)):String(b)})}();
Z.a.j=["google"],function(){(function(a){Z.__j=a;Z.__j.b="j";Z.__j.g=!0;Z.__j.priorityOverride=0})(function(a){for(var b=String(a.vtp_name).split("."),c=X(b.shift()),d=0;d<b.length;d++)c=c&&c[b[d]];return c})}();Z.a.k=["google"],function(){(function(a){Z.__k=a;Z.__k.b="k";Z.__k.g=!0;Z.__k.priorityOverride=0})(function(a){return Vi(a.vtp_name,W("gtm.cookie",1),!!a.vtp_decodeCookie)[0]})}();

Z.a.u=["google"],function(){var a=function(b){return{toString:function(){return b}}};(function(b){Z.__u=b;Z.__u.b="u";Z.__u.g=!0;Z.__u.priorityOverride=0})(function(b){var c;b.vtp_customUrlSource?c=b.vtp_customUrlSource:c=W("gtm.url",1);c=c||Qi();var d=b[a("vtp_component")];if(!d||"URL"==d)return Si(String(c));var e=Re(String(c)),g;if("QUERY"===d)a:{var h=b[a("vtp_multiQueryKeys").toString()],k=b[a("vtp_queryKey").toString()]||"",l=b[a("vtp_ignoreEmptyQueryParam").toString()],m;h?ua(k)?m=k:m=String(k).replace(/\s+/g,
"").split(","):m=[String(k)];for(var n=0;n<m.length;n++){var q=Qe(e,"QUERY",void 0,void 0,m[n]);if(void 0!=q&&(!l||""!==q)){g=q;break a}}g=void 0}else g=Qe(e,d,"HOST"==d?b[a("vtp_stripWww")]:void 0,"PATH"==d?b[a("vtp_defaultPages")]:void 0,void 0);return g})}();
Z.a.v=["google"],function(){(function(a){Z.__v=a;Z.__v.b="v";Z.__v.g=!0;Z.__v.priorityOverride=0})(function(a){var b=a.vtp_name;if(!b||!b.replace)return!1;var c=W(b.replace(/\\\./g,"."),a.vtp_dataLayerVersion||1);return void 0!==c?c:a.vtp_defaultValue})}();



Z.a.cid=["google"],function(){(function(a){Z.__cid=a;Z.__cid.b="cid";Z.__cid.g=!0;Z.__cid.priorityOverride=0})(function(){return Nc.s})}();

Z.a.gclidw=["google"],function(){var a=["aw","dc","gf","ha","gp"];(function(b){Z.__gclidw=b;Z.__gclidw.b="gclidw";Z.__gclidw.g=!0;Z.__gclidw.priorityOverride=100})(function(b){G(b.vtp_gtmOnSuccess);var c,d,e;b.vtp_enableCookieOverrides&&(e=b.vtp_cookiePrefix,c=b.vtp_path,d=b.vtp_domain);var g=null;b.vtp_enableCookieUpdateFeature&&(g=!0,void 0!==b.vtp_cookieUpdate&&(g=!!b.vtp_cookieUpdate));var h=e,k=c,l=d;if(b.vtp_enableCrossDomainFeature&&(!b.vtp_enableCrossDomain||!1!==b.vtp_acceptIncoming)&&(b.vtp_enableCrossDomain||
Eh())){Sh(a,h,k,l,void 0);}var m={prefix:e,path:c,domain:d,Ja:void 0};Ph(m);Wh(["aw","dc"],m);ai(g,e,c,d);var n=e;if(b.vtp_enableCrossDomainFeature&&b.vtp_enableCrossDomain&&b.vtp_linkerDomains){var q=b.vtp_linkerDomains.toString().replace(/\s+/g,"").split(","),u=b.vtp_urlPosition,p=!!b.vtp_formDecoration;Uh(a,q,u,p,n);}})}();


Z.a.remm=["google"],function(){(function(a){Z.__remm=a;Z.__remm.b="remm";Z.__remm.g=!0;Z.__remm.priorityOverride=0})(function(a){for(var b=a.vtp_input,c=a.vtp_map||[],d=a.vtp_fullMatch,e=a.vtp_ignoreCase?"gi":"g",g=0;g<c.length;g++){var h=c[g].key||"";d&&(h="^"+h+"$");var k=new RegExp(h,e);if(k.test(b)){var l=c[g].value;a.vtp_replaceAfterMatch&&(l=String(b).replace(k,l));return l}}return a.vtp_defaultValue})}();
Z.a.smm=["google"],function(){(function(a){Z.__smm=a;Z.__smm.b="smm";Z.__smm.g=!0;Z.__smm.priorityOverride=0})(function(a){var b=a.vtp_input,c=Hj(a.vtp_map,"key","value")||{};return c.hasOwnProperty(b)?c[b]:a.vtp_defaultValue})}();



Z.a.hid=["google"],function(){(function(a){Z.__hid=a;Z.__hid.b="hid";Z.__hid.g=!0;Z.__hid.priorityOverride=0})(function(){return Lg.pb})}();
Z.a.zone=[],function(){function a(q){for(var u=q.vtp_boundaries||[],p=0;p<u.length;p++)if(!u[p])return!1;return!0}function b(q){var u=Nc.s,p=u+":"+q.vtp_gtmTagId,t=W("gtm.uniqueEventId")||0,v=je(function(){return new h}),w=a(q),y=q.vtp_enableTypeRestrictions?q.vtp_whitelistedTypes.map(function(J){return J.typeId}):null;y=y&&Ka(y,g);if(v.registerZone(p,t,w,y))for(var x=q.vtp_childContainers.map(function(J){return J.publicId}),z=0;z<x.length;z++){var B=String(x[z]);if(v.registerChild(B,u,p)){var A=
0!==B.indexOf("GTM-");if(A){var E=function(J,M){Ti(arguments)};E("js",new Date);m?(E("config",B),l||Zi(B,A)):Df({},B)}else Zi(B,A)}}}var c={active:!1,isWhitelisted:function(){return!1}},d={active:!0,isWhitelisted:function(){return!0}},e={zone:!0,cn:!0,css:!0,ew:!0,eq:!0,ge:!0,gt:!0,lc:!0,le:!0,lt:!0,re:!0,sw:!0,um:!0},g={cl:["ecl"],ecl:["cl"],ehl:["hl"],hl:["ehl"]},h=function(){this.h={};this.i={}};h.prototype.checkState=function(q,u){var p=this.h[q];if(!p)return d;var t=this.checkState(p.ie,u);if(!t.active)return c;
for(var v=[],w=0;w<p.jd.length;w++){var y=this.i[p.jd[w]];y.gb(u)&&v.push(y)}return v.length?{active:!0,isWhitelisted:function(x,z){z=z||[];if(!t.isWhitelisted(x,z))return!1;for(var B=0;B<v.length;++B)if(v[B].isWhitelisted(x,z))return!0;return!1}}:c};h.prototype.unregisterChild=function(q){delete this.h[q]};h.prototype.registerZone=function(q,u,p,t){var v=this.i[q];if(v)return v.o(u,p),!1;if(!p)return!1;this.i[q]=new k(u,t);return!0};h.prototype.registerChild=function(q,u,p){var t=this.h[q];if(!t&&
Oc[q]||t&&t.ie!==u)return!1;if(t)return t.jd.push(p),!1;this.h[q]={ie:u,jd:[p]};return!0};var k=function(q,u){this.h=[{eventId:q,gb:!0}];this.i=null;if(u){this.i={};for(var p=0;p<u.length;p++)this.i[u[p]]=!0}};k.prototype.o=function(q,u){var p=this.h[this.h.length-1];q<=p.eventId||p.gb!=u&&this.h.push({eventId:q,gb:u})};k.prototype.gb=function(q){if(!this.h||0==this.h.length)return!1;for(var u=this.h.length-1;0<=u;u--)if(this.h[u].eventId<=q)return this.h[u].gb;return!1};k.prototype.isWhitelisted=
function(q,u){u=u||[];if(!this.i||e[q]||this.i[q])return!0;for(var p=0;p<u.length;++p)if(this.i[u[p]])return!0;return!1};var l=!1;var m=!0;var n=function(q){b(q);G(q.vtp_gtmOnSuccess)};Z.__zone=n;Z.__zone.b="zone";Z.__zone.g=!0;Z.__zone.priorityOverride=0}();
Z.a.html=["customScripts"],function(){function a(d,e,g,h){return function(){try{if(0<e.length){var k=e.shift(),l=a(d,e,g,h);if("SCRIPT"==String(k.nodeName).toUpperCase()&&"text/gtmscript"==k.type){var m=F.createElement("script");m.async=!1;m.type="text/javascript";m.id=k.id;m.text=k.text||k.textContent||k.innerHTML||"";k.charset&&(m.charset=k.charset);var n=k.getAttribute("data-gtmsrc");n&&(m.src=n,bc(m,l));d.insertBefore(m,null);n||l()}else if(k.innerHTML&&0<=k.innerHTML.toLowerCase().indexOf("<script")){for(var q=
[];k.firstChild;)q.push(k.removeChild(k.firstChild));d.insertBefore(k,null);a(k,q,l,h)()}else d.insertBefore(k,null),l()}else g()}catch(u){G(h)}}}var c=function(d){if(F.body){var e=
d.vtp_gtmOnFailure,g=aj(d.vtp_html,d.vtp_gtmOnSuccess,e),h=g.Bc,k=g.B;if(d.vtp_useIframe){}else d.vtp_supportDocumentWrite?b(h,k,e):a(F.body,kc(h),k,e)()}else Pi(function(){c(d)},
200)};Z.__html=c;Z.__html.b="html";Z.__html.g=!0;Z.__html.priorityOverride=0}();








var hm={};hm.macro=function(a){if(Lg.nc.hasOwnProperty(a))return Lg.nc[a]},hm.onHtmlSuccess=Lg.Wd(!0),hm.onHtmlFailure=Lg.Wd(!1);hm.dataLayer=Ed;hm.callback=function(a){Xc.hasOwnProperty(a)&&qa(Xc[a])&&Xc[a]();delete Xc[a]};function im(){Oc[Nc.s]=hm;Ia(Yc,Z.a);xb=xb||Lg;yb=he}
function jm(){Gh.gtm_3pds=!0;Oc=D.google_tag_manager=D.google_tag_manager||{};if(Oc[Nc.s]){var a=Oc.zones;a&&a.unregisterChild(Nc.s)}else{for(var b=data.resource||{},c=b.macros||[],d=0;d<c.length;d++)pb.push(c[d]);for(var e=b.tags||[],g=0;g<e.length;g++)sb.push(e[g]);for(var h=b.predicates||[],k=0;k<
h.length;k++)rb.push(h[k]);for(var l=b.rules||[],m=0;m<l.length;m++){for(var n=l[m],q={},u=0;u<n.length;u++)q[n[u][0]]=Array.prototype.slice.call(n[u],1);qb.push(q)}vb=Z;wb=Aj;im();Kg();le=!1;me=0;if("interactive"==F.readyState&&!F.createEventObject||"complete"==F.readyState)oe();else{gc(F,"DOMContentLoaded",oe);gc(F,"readystatechange",oe);if(F.createEventObject&&F.documentElement.doScroll){var p=!0;try{p=!D.frameElement}catch(y){}p&&pe()}gc(D,"load",oe)}xg=!1;"complete"===F.readyState?zg():gc(D,
"load",zg);a:{if(!td)break a;D.setInterval(ud,864E5);}
Uc=(new Date).getTime();
}}jm();

})()
