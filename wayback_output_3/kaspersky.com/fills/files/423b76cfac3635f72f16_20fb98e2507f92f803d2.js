var ml_host = location.hostname.replace(/^www|usa|latam/i, '');

if (location.hostname.indexOf('store.') != -1) {
		ml_host = location.hostname.replace(/^store/i, '');
}

if (location.hostname.indexOf('boutique.') != -1) {
		ml_host = location.hostname.replace(/^boutique/i, '');
}

if (location.hostname.indexOf('shop.usa.kaspersky.com') != -1) {
		ml_host = '.kaspersky.com';
}

window.ML_getCookie = function (ckname) {
	 var name_eq = ckname + '=';
	 var all_cookies = document.cookie.split(';');
	 for(var i = 0; i < all_cookies.length; i++) {
		 var ml_cookie = all_cookies[i];
		 while (ml_cookie.charAt(0) == ' ') ml_cookie = ml_cookie.substring(1, ml_cookie.length);
		 if (ml_cookie.indexOf(name_eq) == 0) return ml_cookie.substring(name_eq.length,ml_cookie.length);
	 }
	 return "";
 }

window.ML_setCookie = function (ckname, ckvalue, exdays) {
 var d = new Date();
 d.setTime(d.getTime() + (exdays*24*60*60*1000));
 var expires = "expires="+ d.toUTCString();
 document.cookie = ckname + "=" + ckvalue + ";domain="+ml_host+";" + expires + ";path=/";
}

function ML_getUrlParameter(name) {
	 name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
	 var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
	 var results = regex.exec(location.search);
	 return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
};




/* Liveperson Standard Snippet
 * Update Location: S3/marketlinc-kaspersky-cdn-content/public/js
 */

var ml_scoring_count = 0;
var ML_scoring_fn = setInterval(function(){
	if(typeof(window.scoring) == "object" || ml_scoring_count > 8 ){
	 clearInterval(ML_scoring_fn);
	 setTimeout(function(){
		 try {
			 window.lpTag=window.lpTag||{},'undefined'==typeof window.lpTag._tagCount?(window.lpTag={wl:lpTag.wl||null,scp:lpTag.scp||null,site:'45693676'||'',section:lpTag.section||'',tagletSection:lpTag.tagletSection||null,autoStart:lpTag.autoStart!==!1,ovr:lpTag.ovr||{},_v:'1.10.0',_tagCount:1,protocol:'https:',events:{bind:function(t,e,i){lpTag.defer(function(){lpTag.events.bind(t,e,i)},0)},trigger:function(t,e,i){lpTag.defer(function(){lpTag.events.trigger(t,e,i)},1)}},defer:function(t,e){0===e?(this._defB=this._defB||[],this._defB.push(t)):1===e?(this._defT=this._defT||[],this._defT.push(t)):(this._defL=this._defL||[],this._defL.push(t))},load:function(t,e,i){var n=this;setTimeout(function(){n._load(t,e,i)},0)},_load:function(t,e,i){var n=t;t||(n=this.protocol+'//'+(this.ovr&&this.ovr.domain?this.ovr.domain:'lptag.liveperson.net')+'/tag/tag.js?site='+this.site);var o=document.createElement('script');o.setAttribute('charset',e?e:'UTF-8'),i&&o.setAttribute('id',i),o.setAttribute('src',n),document.getElementsByTagName('head').item(0).appendChild(o)},init:function(){this._timing=this._timing||{},this._timing.start=(new Date).getTime();var t=this;window.attachEvent?window.attachEvent('onload',function(){t._domReady('domReady')}):(window.addEventListener('DOMContentLoaded',function(){t._domReady('contReady')},!1),window.addEventListener('load',function(){t._domReady('domReady')},!1)),'undefined'===typeof window._lptStop&&this.load()},start:function(){this.autoStart=!0},_domReady:function(t){this.isDom||(this.isDom=!0,this.events.trigger('LPT','DOM_READY',{t:t})),this._timing[t]=(new Date).getTime()},vars:lpTag.vars||[],dbs:lpTag.dbs||[],ctn:lpTag.ctn||[],sdes:lpTag.sdes||[],hooks:lpTag.hooks||[],identities:lpTag.identities||[],ev:lpTag.ev||[]},lpTag.init()):window.lpTag._tagCount+=1;

		 } catch (e) {
			// Do nothing;
		 }
	 },3000);
	}
	ml_scoring_count++;
},1000)


/*
 * CALLBACK FOR LP VERSION DATE: Mar 30, 2021 VERSION NO: 35
 * Account ID: 45693676
 * Dec 22: Snippet Load sequencing updated.
 * Feb 05: Added dim51, 52 to track LiftAI Score, LiftAI VID.
 * Mar 28: Updated order tracking for Nexway cart
 * Mar 30: Added additional check to note if lpTag is available while initializing sdes object.
 * Apr 01: Added "Lift AI Score" event to be tracked on all pages.
 * May 11: Added campaign name details to be tracked in GA.PROSERV-4992
 * May 23: Control vs Test Experiment
 * May 31: Control vs Test Experiment changes rollback.
 * Oct 28: Language code defaulted to "en" if the lang code does not exist in URL
 */


	/**
	 * [ml_host is the host name]
	 */
try{
function ml_callback(){
	var ml_try_load = 0;
	var ml_interval = setInterval(function() {
		ml_try_load++;

		if( ( (typeof(window.lpTag) != "undefined") && (document.cookie.indexOf("LPVID") != -1) && (typeof(window.scoring) == "object")) || (ml_try_load>8)) {

				clearInterval(ml_interval);

					var ml__url =  window.location.href
					ml__url = ml__url.toLowerCase();

					var ml_ga_accountId = "";
					if((ml__url.indexOf("usa.kaspersky.com") != -1) || (ml__url.indexOf("store.kaspersky.com") != -1)){
						ml_ga_accountId = "UA-63997723-24";
					} else if ((ml__url.indexOf("kaspersky.ca") != -1) || (ml__url.indexOf("store.kaspersky.ca") != -1)){
						ml_ga_accountId = "UA-63997723-26";
					}

					if("ga" in window){
						var mlGATracker = ga.create(ml_ga_accountId, 'auto', 'mlGATracker', {
												    transport: 'beacon'
												  });
					}

			/*
			 * Get Google Visitor ID
			 * using function same as Middleware
			 */

					function ML_getClientId() {
						 try {
								 var tracker = ga.getAll()[0];
						 } catch (e) {

						 }
						 if (tracker !== undefined) {
								 return tracker.get('clientId');
						 } else {
								 try {
										 var name = "_ga";
										 var matches = document.cookie.match(new RegExp(
												 "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
										 ));
										 var cidLong = matches ? decodeURIComponent(matches[1]) : undefined;
										 var tmp = cidLong.split('.');
										 var cid = tmp[2] + '.' + tmp[3];
										 if (cid !== null | cid !== undefined | cid !== "") {
												 return cid;
										 } else {
												 console.log("ERROR! Can't get clientId.")
										 }
								 } catch (e) {

								 }
						 }
					}


					/*
					 * General Variables
					 * @date: Sep 23, 2019
					 */

					var ml_eg = (ML_getCookie("ml_eg") != "")?ML_getCookie("ml_eg"):"Direct";
					var ml_count = (ML_getCookie("ml_count") != "")?ML_getCookie("ml_count"):0;
					// var ml_acc = (ML_getCookie("ml_acc") != "")?ML_getCookie("ml_acc"):0;
					var ml_language = (ML_getCookie("ml_language") != "")?ML_getCookie("ml_language"):"invalid";
					var ml_url = document.location.href;

					/*
					 * MarketLinc Visitor ID Tracking in to Google Analytics & Adobe analytics
					 */
					var ML_lp_vid = '';

					ML_lp_vid = ML_getCookie('LPVID');

					var ML_vs_vid = '';
					ML_vs_vid = ML_getCookie('vs_vid');

					/* Setting old lae_vid cookie with new Visitor ID
					 * @date: Dec 09, 2019.
					 */

					ML_setCookie("lae_vid", ML_lp_vid, 3600);

					/*Sending data to Google Analytics  & Adobe analytics*/
							try {
								if (mlGATracker){
										mlGATracker.set('dimension39', ML_lp_vid+'|'+ML_vs_vid);
										mlGATracker.set('dimension52', ML_vs_vid);
										mlGATracker.set('dimension51', ML_getCookie("vs_conv_ai"));

										mlGATracker.send('event','Lift AI Score',ML_getCookie("vs_conv_ai"),{
												nonInteraction: true
										});
									}

								/* Adobe analytics function */
								trackMarketLincVisitor(ML_lp_vid+'|'+ML_vs_vid);
							} catch (e) {

							}



					/*
					 * Checking "Accept" persistent cookie exists.
					 */
				        var ML_ga_mlacc = 0;
					    if(ML_getCookie('ml_acc_p') != "")
					        ML_ga_mlacc = parseInt(ML_getCookie('ml_acc_p'));

					    if(ML_ga_mlacc > 0){
					    	try{
						    	trackMarketLincGroup("MarketLinc Live");
					        	if (mlGATracker) {
					                mlGATracker.set('dimension38', 'MarketLinc Live');
													mlGATracker.set('dimension51', ML_getCookie("vs_conv_ai"));
					                mlGATracker.send('event','MarketLinc Live',{
					                    nonInteraction: true
					                });
					            }
				            }catch(e){
				            	// Do nothing.
				            }
				    	} else if(ML_getCookie('ml_eg') == "IMPRESSION-OFFERED"){
				    		try{
						    	trackMarketLincGroup("MarketLinc Chat Test");
					        	if (mlGATracker) {
					                mlGATracker.set('dimension38', 'MarketLinc Chat Test');
													mlGATracker.set('dimension51', ML_getCookie("vs_conv_ai"));
					                mlGATracker.send('event','MarketLinc Chat Test',{
					                    nonInteraction: true
					                });
					            }
				            }catch(e){
				            	// Do nothing.
				            }
				    	}
					/*
					 * Language Code
					 */
					if(ml_url.indexOf('/fr/') != -1){

						ml_language = "fr";
						ML_setCookie("ml_language","fr");
					}
					else if(ml_url.indexOf("LANG=fr") != -1){

						ml_language = "fr";
						ML_setCookie("ml_language","fr");

					} else if((location.hostname.indexOf("usa.kaspersky.com") != -1) ||(ml_url.indexOf("Locale=en_US") != -1)){
						ml_language = "en";
						ML_setCookie("ml_language","en");
					} else if(((location.hostname.indexOf("kaspersky.ca") != -1)&&(ml_url.indexOf("LANG=en") != -1))){
						ml_language = "en";
						ML_setCookie("ml_language","en");
					} else if((location.hostname.indexOf("usa.kaspersky.com") != -1) ||(location.hostname.indexOf("kaspersky.ca") != -1)){
						ml_language = "en";
						ML_setCookie("ml_language","en");
					}

					//  Defaulting ml_language to "en" based Oct 27 conversation with Lise and Kris.
					//  @date: Oct 28, 2021

					// else if(((location.hostname.indexOf("kaspersky.ca") != -1) && (ml_url.indexOf("/fr") == -1))){
					//
					// 	ml_language = navigator.language || navigator.userlanguage
					// 	if(ml_language.indexOf('-') != -1){
					// 		ml_language = ml_language.split('-')[0]
					// 		ML_setCookie("ml_language",ml_language);
					// 	}
					// 	if(ml_language.indexOf('en') != -1){
					// 		ml_language = "en";
					// 		ML_setCookie("ml_language","en");
					// 	}
					// }
					//
					// if(ml_language == 'invalid'){
					// 	ml_language = navigator.language || navigator.userlanguage
					// 	if(ml_language.indexOf('-') != -1){
					// 		ml_language = ml_language.split('-')[0]
					// 		ML_setCookie("ml_language",ml_language);
					//
					// 	}
					// }

					/* LP TAG INITIALIZATION
					 *
					 */
					 if(window.lpTag)
						window.lpTag.sdes = window.lpTag.sdes||[];

							/*
					 * Marketing Source Information
					 *
					 */
					var ml_cmp_medium = "";
					if(ml__url.indexOf("utm_medium") != -1){
						ml_cmp_medium = ML_getUrlParameter("utm_medium");
					}

					lpTag.sdes.push(
					   {
					        "type": "mrktInfo",  //MANDATORY
					            "info": {
					            // "channel": "1",  //ORIGINATING CHANNEL ENUM:
					            //  // 0-Direct, 1-Search, 2-Social, 3-Email, 4-Referral, 5-Paid Search, 6-Display
					            // "affiliate": "Yahoo",  //AFFILIATE NAME
					            "campaignId": ml_cmp_medium //EXTERNAL ORIGINATING CAMPAIGN @string
					        }
					   }
					);

					if(((ml_url.indexOf("/lp") != -1) || (ml_url.indexOf("/acq") != -1)) ||(ML_getCookie("ml_paidsearch") != ""))
					{
						lpTag.sdes.push(
						   {
						        "type": "mrktInfo",  //MANDATORY
						            "info": {
						            "channel": "5",  //ORIGINATING CHANNEL ENUM:
						            //  // 0-Direct, 1-Search, 2-Social, 3-Email, 4-Referral, 5-Paid Search, 6-Display
						            // "affiliate": "Yahoo",  //AFFILIATE NAME
						            // "campaignId": "paid search" //EXTERNAL ORIGINATING CAMPAIGN @string
						        }
						   }
						);

						ML_setCookie("ml_paidsearch", 1);
					}



					/*
					 * Store Number Identification
					 * @date: Oct 03, 2019.
					 * @type: String;
					 */
					var ml_storeNumber = "";
					if((location.hostname.indexOf("usa.kaspersky.com") != -1) || (location.hostname.indexOf("store.kaspersky.com") != -1)){
						ml_storeNumber = "usa.kaspersky";
					}else if((location.hostname.indexOf("kaspersky.ca") != -1) || (location.hostname.indexOf("store.kaspersky.ca") != -1)){
						ml_storeNumber = "kaspersky.ca";
					}

					/*
					 * ml_cstatus stores starting value of range specified in vs_conv_ai cookie
					 * @date: Jan 13, 2019
					 *
					 */

						/*
						 * Generates Random number between 1-100 and stores it in a session cookie
						 * @date: Sep 21, 2019.
						 * @notes: currently, ml_random is used for IMPRESSION/CONTROL split
						 */

						if(document.cookie.indexOf("_ml_random") == -1){
							var _ml_random = Math.floor((Math.random() * 100) + 1);
							ML_setCookie("_ml_random",_ml_random,30);
						}
						else {
							var _ml_random = parseInt(ML_getCookie("_ml_random"));
						}

						if(((ml_url.indexOf("/lp") != -1) || (ml_url.indexOf("/acq") != -1)) ||(ML_getCookie("ml_paidsearch") != "")){
							// setTimeout(function(){
								var ml_cstatus =  (ML_getCookie("vs_conv_ai")=="")?"undefined":ML_getCookie("vs_conv_ai");
								// lpTag.sdes = lpTag.sdes||[];
								lpTag.sdes.push(
								   {

								        "type": "personal",  //MANDATORY
								        "personal": {
									        "firstname": "",  // FIRST NAME
									        "lastname": "",  // SURNAME
								        },
								      "type": "ctmrinfo",  //MANDATORY
								        "info": {
								           // "cstatus": "cancelled",  //CUSTOMER LIFECYCLE STATUS. FROM PRE-DEFINED LIST
								           "cstatus": ml_cstatus, // Sending vs_conv_ai cookie value to Customer Status.
								           "ctype": ml_language,  //CUSTOMER TYPE OR TIER. FROM PRE-DEFINED LIST
								           "balance": _ml_random, // Sending ml_random value
								   //         "companyBranch":decodeURIComponent(ML_getCookie("LPVID")),
											// "role":decodeURIComponent(ML_getCookie("LPSID-45693676")),
										"storeNumber": ml_storeNumber
								        }
								   }
								);

								/*
								 * Pushing Random Number value in to "price range" variable of "Viewed Product - Visitor Behaviour"
								 * @date: Sep 21, 2019
								 * @type: Integer;
								 * @summary: Price Range variable will store ml_random variable value which is read from ml_random cookie (exp after 30 days)
								 */

								lpTag.sdes.push(
								   {
								        "type": "prodView",  //MANDATORY
								        // "currency": "USD",
								        "products": [{  //ARRAY OF PRODUCTS
								            "product": {
							                   "price": _ml_random  //SINGLE PRODUCT PRICE ==> PRICE Range stores ml_random value to split imp/ctrl
								            }
								        }]
								   }
								);
							// },8000);

						} else if(((location.hostname.indexOf("kaspersky.ca") != -1)) || ((_ml_random <= 50) && ((location.hostname.indexOf("usa.kaspersky.com") != -1) ||(location.hostname.indexOf("store.kaspersky.com") != -1)))) {
							// setTimeout(function(){
								var ml_cstatus =  (ML_getCookie("vs_conv_ai")=="")?"undefined":ML_getCookie("vs_conv_ai");
								// lpTag.sdes = lpTag.sdes||[];
								lpTag.sdes.push(
								   {

								        "type": "personal",  //MANDATORY
								        "personal": {
									        "firstname": "",  // FIRST NAMEz
									        "lastname": "",  // SURNAME
								        },
								      "type": "ctmrinfo",  //MANDATORY
								        "info": {
								           // "cstatus": "cancelled",  //CUSTOMER LIFECYCLE STATUS. FROM PRE-DEFINED LIST
								           "cstatus": ml_cstatus, // Sending vs_conv_ai cookie value to Customer Status.
								           "ctype": ml_language,  //CUSTOMER TYPE OR TIER. FROM PRE-DEFINED LIST
								           "balance": _ml_random, // Sending ml_random value
								   //         "companyBranch":decodeURIComponent(ML_getCookie("LPVID")),
											// "role":decodeURIComponent(ML_getCookie("LPSID-45693676")),
										"storeNumber": ml_storeNumber
								        }
								   }
								);

								/*
								 * Pushing Random Number value in to "price range" variable of "Viewed Product - Visitor Behaviour"
								 * @date: Sep 21, 2019
								 * @type: Integer;
								 * @summary: Price Range variable will store ml_random variable value which is read from ml_random cookie (exp after 30 days)
								 */

								lpTag.sdes.push(
								   {
								        "type": "prodView",  //MANDATORY
								        // "currency": "USD",
								        "products": [{  //ARRAY OF PRODUCTS
								            "product": {
							                   "price": _ml_random  //SINGLE PRODUCT PRICE ==> PRICE Range stores ml_random value to split imp/ctrl
								            }
								        }]
								   }
								);
							// },8000);

						} else if((_ml_random > 50) &&((location.hostname.indexOf("usa.kaspersky.com") != -1) ||(location.hostname.indexOf("store.kaspersky.com") != -1))) {
							// setTimeout(function(){
								var ml_cstatus =  (ML_getCookie("vs_conv_ai")=="")?"undefined":ML_getCookie("vs_conv_ai");

								// lpTag.sdes = lpTag.sdes||[];
								lpTag.sdes.push(
								   {

								        "type": "personal",  //MANDATORY
								        "personal": {
									        "firstname": "",  // FIRST NAME
									        "lastname": "",  // SURNAME
								        },
								      "type": "ctmrinfo",  //MANDATORY
								        "info": {
								           // "cstatus": "cancelled",  //CUSTOMER LIFECYCLE STATUS. FROM PRE-DEFINED LIST
								           "cstatus": ml_cstatus, // Sending vs_conv_ai cookie value to Customer Status.
								           "ctype": ml_language,  //CUSTOMER TYPE OR TIER. FROM PRE-DEFINED LIST
								           "balance": _ml_random, // Sending ml_random value
								   //         "companyBranch":decodeURIComponent(ML_getCookie("LPVID")),
											// "role":decodeURIComponent(ML_getCookie("LPSID-45693676")),
										"storeNumber": ml_storeNumber
								        }
								   }
								);

								/*
								 * Pushing Random Number value in to "price range" variable of "Viewed Product - Visitor Behaviour"
								 * @date: Sep 21, 2019
								 * @type: Integer;
								 * @summary: Price Range variable will store ml_random variable value which is read from ml_random cookie (exp after 30 days)
								 */

								lpTag.sdes.push(
								   {
								        "type": "prodView",  //MANDATORY
								        // "currency": "USD",
								        "products": [{  //ARRAY OF PRODUCTS
								            "product": {
							                   "price": _ml_random  //SINGLE PRODUCT PRICE ==> PRICE Range stores ml_random value to split imp/ctrl
								            }
								        }]
								   }
								);
							// },8000);
						}


					/*
					 * Setting ML_Testing value if URL contains ml=test
					 *
					 */

					if((ml__url.indexOf("ml=test") != -1) || (ML_getCookie("ml_test") != "")){
						lpTag.sdes = lpTag.sdes||[];
						lpTag.sdes.push(
						  {
						       "type": "error",  //MANDATORY
						       "error": {
						          "message": "ML_Testing",  // THE ERROR MESSAGE
						          "code": ""  // THE ERROR CODE
						       }
						  }
						);
						ML_setCookie("ml_test","true");
					}

					/*
							Campaign ID.
					 */
					var ml_cmp_name = {

						1898717230 :	'Kaspersky - CA - VS High Intent',
						1898741930 :	'Kaspersky - CA - VS Low Intent',
						1898745330 :	'Kaspersky - US - VS High Intent',
						1898748730 :	'Kaspersky - US - VS Mid Intent',
						1941565030 :	'Kaspersky - US - VS Undefined',
						1963664330 :	'Kaspersky - US - PS-VS Undefined',
						1963690030 :	'Kaspersky - US - PS-VS High Intent',
						1963704730 :	'Kaspersky - US - PS-VS Mid Intent',
						1963708230 :	'Kaspersky - US - PS-VS Low Intent',
						2105683530 :	'Kaspersky - CAFR - VS High Intent',
						2105779330 :	'Kaspersky - CAFR - VS Low Intent',
						3302713530 :	'Kaspersky - US Home - VS High Intent',
						3302735030 :	'Kaspersky - US Home- VS Mid Intent',
						3302763330 :	'Kaspersky - US Home- VS Low Intent',
						3344760430 :	'Kaspersky - US - VS High Intent - Test',
						3344765930 :	'Kaspersky - US - VS Mid Intent - Test',
						3344821130 :	'Kaspersky - US - VS High Intent - Ctrl',
						3344843630 :	'Kaspersky - US - VS Mid Intent - Ctrl',
						3344856030 :	'Kaspersky - US - VS Undefined-Test',
						3344857930 :	'Kaspersky - US - VS Undefined-Ctrl',
						3344861030 :	'Kaspersky - US Home - VS High Intent-Test',
						3344863530 :	'Kaspersky - US Home - VS High Intent-Ctrl',
						3344873330 :	'Kaspersky - US Home- VS Mid Intent-Test',
						3344875630 :	'Kaspersky - US Home- VS Mid Intent-Ctrl',
						3344884530 :	'Kaspersky - US Home- VS Low Intent-Test',
						3344886730 :	'Kaspersky - US Home- VS Low Intent-Ctrl',
						3344889930 :	'Kaspersky - US - PS-VS High Intent-Test',
						3344892530 :	'Kaspersky - US - PS-VS Mid Intent-Test',
						3344895030 :	'Kaspersky - US - PS-VS Low Intent-Test',
						3344897630 :	'Kaspersky - US - PS-VS Undefined-Test',
						3344946430 :	'Kaspersky - US - PS-VS High Intent-Ctrl',
						3344949930 :	'Kaspersky - US - PS-VS Mid Intent-Ctrl',
						3344953930 :	'Kaspersky - US - PS-VS Low Intent-Ctrl',
						3344957330 :	'Kaspersky - US - PS-VS Undefined-Ctrl'

					}


					/*
					 * LP TAG API
					 * IMPRESSION-OFFERED
					 */

					window.ml_event_data = "";
					window.ml_event_info = "";
					window.ml_data_eng_name = "";

					 lpTag.events.bind({
						eventName : "OFFER_IMPRESSION",
						appName : "LP_OFFERS",
						func: function processThis(data, eventInfo){
							ml_event_data =  data;
							ml_event_info = eventInfo;

					  		ml_data_eng_name = data.engagementName;

							if(ml_data_eng_name.toLowerCase().indexOf("ctrl") != -1){
								ML_setCookie("ml_eg_new","CONTROL-NOT-OFFERED - May",30);
								lpTag.sdes = lpTag.sdes||[];
								lpTag.sdes.push(
								  {
								       "type": "error",  //MANDATORY
								       "error": {
								          // "message": "",  // THE ERROR MESSAGE
								          "code": "CONTROL"  // THE ERROR CODE
								       }
								  }
								);

								ML_setCookie('ml_cmp_name',ml_cmp_name[ml_event_data.campaignId]);
								if (mlGATracker) {
													mlGATracker.set('dimension38', 'MarketLinc Control');
													mlGATracker.set('dimension51', ML_getCookie("vs_conv_ai"));
													mlGATracker.send('event','MarketLinc Control', ml_cmp_name[ml_event_data.campaignId],{
															nonInteraction: true
													});
											}
								trackMarketLincGroup("MarketLinc Control");

							} else{
								ml_count++;
								// ML_setCookie("ml_eg","IMPRESSION-OFFERED",30);
								ML_setCookie("ml_eg_new","IMPRESSION-OFFERED - May",30);
								ML_setCookie("ml_istatus","IMPRESSION-OFFERED - May");
								ML_setCookie('ml_cmp_name',ml_cmp_name[ml_event_data.campaignId]);
								ML_setCookie("ml_count",ml_count);
								lpTag.sdes = lpTag.sdes||[];
								lpTag.sdes.push(
								  {
								       "type": "error",  //MANDATORY
								       "error": {
								          // "message": "",  // THE ERROR MESSAGE
								          "code": "IMPRESSION"  // THE ERROR CODE
								       }
								  }
								);

								if(typeof(ML_ga_mlacc) != 'undefined'){
									if(ML_ga_mlacc < 1){
										if (mlGATracker) {
							                mlGATracker.set('dimension38', 'MarketLinc Chat Test');
															mlGATracker.set('dimension51', ML_getCookie("vs_conv_ai"));
							                mlGATracker.send('event','MarketLinc Chat Test',ml_cmp_name[ml_event_data.campaignId],{
							                    nonInteraction: true
							                });
							            }
										trackMarketLincGroup("MarketLinc Chat Test");
									}
								}

								scoring.tracking.pageEvents({
									'event' : 'MarketLinc INVITATION-OFFERED',
									'lp_vid'    : ML_getCookie('LPVID'),
									'lp_eid'    : ml_event_data.engagementId,
									'lp_enm'    : ml_event_data.engagementName,
									'ga_cl_id'  : ML_getClientId(),
									'ml_random': ML_getCookie('_ml_random')
								})

							}

						 },
						//context: callbackFunctionExecutionContext,
						//async: true, //default is false,
						triggerOnce : false //default is false
					});
				/*
				 * INVITATION - ACCEPTED
				 */

				lpTag.events.bind({
					eventName : "OFFER_CLICK",
					appName : "LP_OFFERS",
					func: function processThis(data, eventInfo){
					 ML_setCookie("ml_eg","IMPRESSION-OFFERED",30);
					 ML_setCookie("ml_istatus","IMPRESSION-OFFERED");
					 ML_setCookie("ml_acc_p",1,30);

				        try{
				        	if (mlGATracker) {
				                mlGATracker.set('dimension38', 'MarketLinc Live');
												mlGATracker.set('dimension51', ML_getCookie("vs_conv_ai"));
				                mlGATracker.send('event','MarketLinc Live',ml_cmp_name[ml_event_data.campaignId],{
				                    nonInteraction: true
				                });
				            }
			            	trackMarketLincGroup("MarketLinc Live");

										scoring.tracking.pageEvents({
											'event' : 'MarketLinc INVITATION-ACCEPTED',
											'lp_vid'    : ML_getCookie('LPVID'),
											'lp_eid'    : data.engagementId,
											'lp_enm'    : data.engagementName,
											'ga_cl_id'  : ML_getClientId(),
											'ml_random': ML_getCookie('_ml_random')
										})

			            }catch(e){
			            	// Do nothing.
			            }

					},
					//context: callbackFunctionExecutionContext,
					//async: true, //default is false,
					triggerOnce : false //default is false
				});
				/*
				 *  INVITATION - DECLINED EVENT
				 */

				lpTag.events.bind({
					eventName : "OFFER_DECLINED",
					appName : "LP_OFFERS",
					func: function processThis(data, eventInfo){

				        ML_setCookie("ml_eg","IMPRESSION-OFFERED",30);
								scoring.tracking.pageEvents({
									'event' : 'MarketLinc INVITATION-DECLINED',
									'lp_vid'    : ML_getCookie('LPVID'),
									'lp_eid'    : data.engagementId,
									'lp_enm'    : data.engagementName,
									'ga_cl_id'  : ML_getClientId(),
									'ml_random': ML_getCookie('_ml_random')
								});
					 },
					//context: callbackFunctionExecutionContext,
					//async: true, //default is false,
					triggerOnce : false //default is false
				});


				lpTag.events.bind({
				eventName : "state",
				appName : "lpUnifiedWindow",
				func: function processThis(data){
					if(data.state=="waiting"){
						setTimeout(function(){
							try{
									ml_a = document.getElementById("lp_line_bubble_0")
									if(ml_a == null)
										ml_a = "";
								if(ml_data_eng_name.toLowerCase().indexOf("bot") != -1 && ml_a.length < 1){
										if(document.getElementsByClassName("lpview_form_textarea").length != 0){
											var x = document.getElementsByClassName("lpview_form_textarea");
											x[0].value = ".";
											var y = document.getElementsByClassName("lpc_composer__send-button")
											y[0].disabled = false;
											y[0].click();
											document.getElementById("lp_line_bubble_0").style.display = "none";
											document.getElementById("lp_line_0").style.display = "none";
										}
									}
								else if(((ml_data_eng_name.toLowerCase().indexOf("bot") != -1) || (ml_data_eng_name == "")) && ((ml_a.innerText === ".") || (ml_a.innerText.indexOf(":. Read") != -1)) ){
										document.getElementById("lp_line_0").style.display = "none";
										document.getElementById("lp_line_bubble_0").style.display = "none";
								}
							} catch(e){
								//DO NOTHING.
							}
						},3000)
					} else if(data.state=="interactive"){
						setTimeout(function(){
							ml_a = document.getElementById("lp_line_bubble_0");
							if(((ml_data_eng_name.toLowerCase().indexOf("bot") != -1) || (ml_data_eng_name == "")) && ((ml_a.innerText === ".") || (ml_a.innerText.indexOf(":. Read") != -1))){
								document.getElementById("lp_line_0").style.display = "none";
								document.getElementById("lp_line_bubble_0").style.display = "none";
							}
						},2000);

					} else if(data.state == "ended"){
						scoring.tracking.pageEvents({
							'event' : 'MarketLinc CHAT-ENDED',
							'lp_vid'    : ML_getCookie('LPVID'),
							'ga_cl_id'  : ML_getClientId(),
							'ml_random': ML_getCookie('_ml_random')
						});
					}
				},

					triggerOnce: false
				});




			/*
			 * Conversion Tracking
			 *
			 */

			var ml_order_total ='';
			var ml_dl='';
			var ml_order_id='';
			var ml_order_currency='';
			var ml_ec = {};
			var ml_ec_ca = {};


			if((typeof(window.dataLayer) != "undefined") && (typeof(dataLayer['0']["ecommerce"]) != 'undefined')){


			    ml_ec.e_pr = [], ml_ec.e_prr = [], ml_ec.e_qt = [], ml_ec.e_pc = [], ml_ec.e_sk = [];
			    		ml_ec = {
							"ml_products":[]
						};


			    var ML_KSP_Cart_Purchase = {};
			    var ML_KSP_Cart_Obj = {};
			    var ML_KSP_Cart_Action = {};
			    var ml_taxes;
			    var ml_payment_method;

					if((ml_url.indexOf('ThankYouPage') != -1) || (ml_url.indexOf('/order/complete/') != -1)){

				        if(typeof(dataLayer["0"]["ecommerce"]["purchase"]) != 'undefined'){
				            if(typeof(dataLayer["0"]["ecommerce"]["purchase"]["actionField"]) != 'undefined'){
				                      ML_KSP_Cart_Purchase = dataLayer["0"]["ecommerce"]["purchase"]["actionField"];
				                      ML_KSP_Cart_Obj = dataLayer['0']["ecommerce"]["purchase"]["products"];
				                 }
				            }
					    if(typeof(ML_KSP_Cart_Obj) != 'undefined'){

					    	for (i = 0; i < ML_KSP_Cart_Obj.length; i++) {

				            	ml_ec.ml_products.push({
				            		"product": {
					        			  "name": ML_KSP_Cart_Obj[i].name,  //PRODUCT NAME
					                      "category": ML_KSP_Cart_Obj[i].business,  //PRODUCT CATEGORY NAME
					                      "sku": ML_KSP_Cart_Obj[i].id,  //PRODUCT SKU OR UNIQUE IDENTIFIER
					                      "price": ML_KSP_Cart_Obj[i].price //SINGLE PRODUCT PRICE
				            		},
				            		"quantity": ML_KSP_Cart_Obj[i].quantity
				            	})
				        	}
				        }

				        if(window.lpTag){
							lpTag.sdes = lpTag.sdes||[];
							lpTag.sdes.push(
							   {
							        "type": "purchase",
							        "total": ML_KSP_Cart_Purchase.revenue,  //TOTAL VALUE OF THE TRANSACTION AFTER DISCOUNT
							        "currency": "USD",  //CURRENCY CODE
							        "orderId": ML_KSP_Cart_Purchase.id,  //UNIQUE ORDER ID OR RECEIPT ID
							        "cart":{
							            "products": ml_ec.ml_products
							        }
							   });
						}
						scoring.tracking.pageEvents({
							'event' : 'EC_PURCHASE_SUCCEEDED',
							'lp_vid'	: ML_getCookie('LPVID'),
							'ga_cl_id'  : ML_getClientId(),
							'e_ti'	: ML_KSP_Cart_Purchase.id,
							'e_tr'	: ML_KSP_Cart_Purchase.revenue,
							'e_cr'	: "USD"
						});
					}
			}


			if((ml_url.indexOf('/order/finish.php') != -1) && ((ml_url.indexOf('store.kaspersky.ca') != -1) || (ml_url.indexOf('store.kaspersky.fr') != -1)))

			{

				if((typeof(window.myOrder) != 'undefined') && (window.myOrder != '') && (window.myOrder != null))
				{
				    ml_ec_ca.e_pr = [], ml_ec_ca.e_prr = [], ml_ec_ca.e_qt = [], ml_ec_ca.e_pc = [], ml_ec_ca.e_sk = [];
				    ml_ec = {
								"ml_products":[]
							};


				    var ML_KASP_CA_OrderDetails = {};
				    var ml_discount;

				    ML_KASP_CA_OrderDetails = window.myOrder;

				    if(typeof(ML_KASP_CA_OrderDetails) != 'undefined'){

				        for(var i=0; i< ML_KASP_CA_OrderDetails.productsNumber; i++)
				            {

				            	ml_ec.ml_products.push({
					            		"product": {
						        			  "name": ML_KASP_CA_OrderDetails.productsNames[i],  //PRODUCT NAME
						                      "category": "",  //PRODUCT CATEGORY NAME
						                      "sku": ML_KASP_CA_OrderDetails.productsIds[i],  //PRODUCT SKU OR UNIQUE IDENTIFIER
						                      "price": ML_KASP_CA_OrderDetails.productsPricesUSD[i] //SINGLE PRODUCT PRICE
					            		},
					            		"quantity": ML_KASP_CA_OrderDetails.productsQuantities[i]
					            	})
				            }

				                if(ML_KASP_CA_OrderDetails.totalPrice != '' && ML_KASP_CA_OrderDetails.totalPriceUSD != null)
				                ml_order_total = ML_KASP_CA_OrderDetails.totalPriceUSD;

				               if(ML_KASP_CA_OrderDetails.currency != '' && ML_KASP_CA_OrderDetails.currency != null)
				                ml_order_currency = ML_KASP_CA_OrderDetails.currency;

				                if(ML_KASP_CA_OrderDetails.refNo != '' && ML_KASP_CA_OrderDetails.refNo != null)
				                ml_order_id = ML_KASP_CA_OrderDetails.refNo;

		           if(window.lpTag){
								lpTag.sdes = lpTag.sdes||[];
								lpTag.sdes.push(
								   {
								        "type": "purchase",
								        "total": ml_order_total,  //TOTAL VALUE OF THE TRANSACTION AFTER DISCOUNT
								        "currency": "USD",  //CURRENCY CODE
								        "orderId": ml_order_id,  //UNIQUE ORDER ID OR RECEIPT ID
								        "cart":{
								            "products": ml_ec.ml_products
								        }
								   });
							}

							 scoring.tracking.pageEvents({
								 'event' : 'EC_PURCHASE_SUCCEEDED',
								 'lp_vid'	: ML_getCookie('LPVID'),
								 'ga_cl_id'  : ML_getClientId(),
								 'e_ti'	: ml_order_id,
								 'e_tr'	: ml_order_total,
								 'e_cr'	: "USD"
							 });
				    }
					}
			 } // IF- order/finish.php ENDS
// NEXWAY Cart Tracking Starts
			 if((ml__url.indexOf('shop.usa.kaspersky') != -1)&&(ml__url.indexOf('confirmation') != -1)){
				 ml_ec_ca.e_pr = [], ml_ec_ca.e_prr = [], ml_ec_ca.e_qt = [], ml_ec_ca.e_pc = [], ml_ec_ca.e_sk = [];
				 ml_ec = {
						 "ml_products":[]
					 };
/*				 for(i=0; i< dataLayer.length; i++){
		    	 if(typeof(dataLayer[i].event) != "undefined"){
			        if(dataLayer[i].event.indexOf('purchase') != -1){
			          ML_KSP_Cart_Obj = dataLayer[i]["ecommerce"]["purchase"]["products"];
			          ML_KSP_Cart_Purchase = dataLayer[i]["ecommerce"]["purchase"]["actionField"];
		            break;
			        }
				    }
					}
				*/

				if(typeof(window.kaspersky) != 'undefined'){
					if(kaspersky.events == 'purchase'){

						for (i = 0; i < kaspersky.products.length; i++) {
								ml_ec.ml_products.push({
									"product": {
										"name": kaspersky.products[i].itemName,  //PRODUCT NAME
													"category": kaspersky.products[i].business,  //PRODUCT CATEGORY NAME
													"sku": kaspersky.products[i].sku,  //PRODUCT SKU OR UNIQUE IDENTIFIER
													"price": kaspersky.products[i].price //SINGLE PRODUCT PRICE
									},
									"quantity": kaspersky.products[i].quantity
								})
							}


					if(window.lpTag){
						lpTag.sdes = lpTag.sdes||[];
						lpTag.sdes.push({
										"type": "purchase",
										"total": kaspersky.revenue,  //TOTAL VALUE OF THE TRANSACTION AFTER DISCOUNT
										"currency": "USD",  //CURRENCY CODE
										"orderId": kaspersky.orderId,  //UNIQUE ORDER ID OR RECEIPT ID
										"cart":{
												"products": ml_ec.ml_products
										}
							 });
					 }

					 scoring.tracking.pageEvents({
						 'event' : 'EC_PURCHASE_SUCCEEDED',
						 'lp_vid'	: ML_getCookie('LPVID'),
						 'ga_cl_id'  : ML_getClientId(),
						 'e_ti'	: kaspersky.orderId,
						 'e_tr'	: kaspersky.revenue,
						 'e_cr'	: "USD"
					 });
				 }
			 }

		 }


 // NEXWAY Cart Tracking Ends

			/*
			 * Tracking LPVID and GA visitor ID in to Mongo
			 */
				 var ml_scoring_count = 0;
				 var ML_scoring_fn = setInterval(function(){
					 if(typeof(window.scoring) == "object" || ml_scoring_count > 8 ){
						 clearInterval(ML_scoring_fn);
						 try {
							 setTimeout(function(){
												 scoring.tracking.pageEvents({
													 'lp_vid' : ML_getCookie('LPVID'),
													 'ga_cl_id'  : ML_getClientId()
												 });

							 },3000)

						 } catch (e) {
								 //DO nothing
						 }
					 }
					 ml_scoring_count++;
				 },1000)

		} // Line: 76 Main if block
	},1000);

}
} catch(e){
	// console.log("Error is:"+e);
}

window.onload = ml_callback();
