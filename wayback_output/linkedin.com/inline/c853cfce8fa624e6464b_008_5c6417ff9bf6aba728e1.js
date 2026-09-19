(function(_e, _r) {
 var isNielsenDisabled = true;
 var providers = {
 'COMSCORE': {
 'treatment': 'control'
 }
 };
 if (!isNielsenDisabled) {
 providers['NIELSEN'] = {
 'treatment': 'control'
 };
 }

 var fireComscore = function() {
 var comScore = window.COMSCORE;
 if (comScore) {
 comScore.beacon({ c1: 2, c2: 6402952, c3: '', c4: '', c5: '', c6: '', c15: '' });
 }
 };

 var uc = window.encodeURIComponent, timeStamp = (new Date()).getTime();
 var fireExternalTracking = function(et) {
 if (typeof et.trackPageChromeInit === 'function') {
 et.trackPageChromeInit(providers);
 } else {
 // Default treatment if not read from LIX.
 et.setTreatment('enabled_1.0');
 et.trackWithComScoreForChromeInit();
 if (!isNielsenDisabled) {
 var img = new Image(1, 1);
 img.onerror = img.onload = function () {
 img.onerror = img.onload = null;
 };
 img.src = [
 "//secure-gl.imrworldwide.com/cgi-bin/m?ci=au-linkedin&cc=1&si=",
 uc(window.location.href),
 "&rp=", uc(document.referrer), "&ts=compact&rnd=", timeStamp
 ].join('');
 }
 }
 };
 var track = function() {
 var et;
 if (_e) {
 fireExternalTracking(_e);
 } else if (_r && typeof _r.ensure === 'function') {
 try {
 _r.ensure(['externalTracking'], function (require) {
 try {
 et = require('externalTracking');
 fireExternalTracking(et);
 } catch (e) {
 fireComscore();
 }
 });
 } catch (e) {
 fireComscore();
 }
 } else if (_r && _r._is_li) {
 try {
 et = require('externalTracking');
 fireExternalTracking(et);
 } catch (e) {
 fireComscore();
 }
 } else {
 fireComscore();
 }
 };
 window.addEventListener('load', track);
 }(window.externalTracking, window.require));