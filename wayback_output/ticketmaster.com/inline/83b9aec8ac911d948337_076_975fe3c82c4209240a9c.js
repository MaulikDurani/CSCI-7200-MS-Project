var omni_recognized;
var cookie_id = GetCookie("MID");
if ( cookie_id == null || cookie_id.length == 0 ) {
    omni_recognized = "unrecognized";
}
else {
    omni_recognized = "recognized";
}

tm_omn.campaign = calcCampaign();
tm_omn.pageName = "TM_US: Home"; /* Page Name */


tm_omn.products = tm_omni_temp.get('omnEID') != '' ? ';' + tm_omni_temp.get('omnEID') : '';
    
        
    


tm_omn.events="";
tm_omn.event74 = "";
tm_omn.event75 = "";
tm_omn.channel = "TM_US: Home"; /* Page Type */
tm_omn.server = "";  /*  Server */
tm_omn.pageType = ""; /*  Pages Not Found */
tm_omn.prop1 = "TM_US: Home";  /* Sub Page Type  */
tm_omn.prop2 = "TM_US: Home";  /* Level 1 */
tm_omn.prop3 = "TM_US: Home";  /* Level 2 */
tm_omn.prop4 = "";  /* Previous Page Name      */
tm_omn.prop5 = "";  /* Internal Search Term    */
tm_omn.prop6 = "";  /* Total # of Search Results Returned */
tm_omn.prop7 = "";  /* Search Refinements      */

/* Ticket Insurance Selection: Primary | Resale */
tm_omn.prop8 = "";  /* Ticket Insurance        */
tm_omn.prop9 = "localized_" + omni_recognized;  /* Navigation State        */
tm_omn.prop10 = "";  /* Flash Version   */
tm_omn.prop11 = "";  /* Set Location Value      */

/* Ticket Insurance Is Offered: Primary (static/dynamic) | Resale */  tm_omn.prop12 = tm_omni_temp.get('prop12') ? tm_omni_temp.get('prop12') : '';  /* Modules Available       */
tm_omn.prop13 = GetCookie('MID') ? "Recognized" : "Unrecognized";  /* Logged in status        */
tm_omn.prop14 = new $H( location.search.toQueryParams() ).get('tm_link'); /* Navigation Link */
tm_omn.prop15 = "en-us";  /* Language        */
tm_omn.prop16 = "TM_US: Home";  /* Page Name - Detailed  */
tm_omn.prop17 = "TM_US";  /* which domain  */ 

/* These props are for Google reCaptcha, Solve Captcha and for Resale listings*/tm_omn.prop18 = "";
tm_omn.prop19 = "";
tm_omn.prop21 = "";

tm_omn.prop27 = GetCookie("BID") ? GetCookie("BID") : "";
tm_omn.prop28 = GetCookie("SID") ? GetCookie("SID") : "";
tm_omn.prop33 = "D=g";
tm_omn.prop44 = "";
tm_omn.prop46 = "";
tm_omn.prop65 = "";
tm_omn.eVar2 = "TM_US: Home";  /* Level 1 */
tm_omn.eVar3 = "TM_US: Home";  /* Level 2 */   
tm_omn.eVar7 = ""; /* Internal Search Term    */
tm_omn.eVar8 = tm_omni_temp.get('omnMID');  /* Entry Market    */
tm_omn.eVar9 = tm_omn.prop9;
tm_omn.eVar10 = tm_omni_temp.get('omnMID');  /* Merchandising Market    */  tm_omn.eVar12 = "";  /* Modules Available       */tm_omn.eVar13 = "";  /* Module clicked  */
tm_omn.eVar14 = "";  /* Navigation Link */
tm_omn.eVar15 = calc15();  /* Merchandising Link      */
tm_omn.eVar16 = tm_omni_temp.get('omnVID');  /* Venue ID */
tm_omn.eVar17 = tm_omni_temp.get('omnAID');  /* Artist ID  */
tm_omn.eVar18 = "";  /* Day of Week     */
tm_omn.eVar19 = "";  /* Time of Day     */
tm_omn.eVar20 = "";  /* Payment Methods */
tm_omn.eVar21 = "none";  /* Brand   */
tm_omn.eVar22 = "en-us";  /* Language */ 
tm_omn.eVar23 = "";  /* EDP Type        */
tm_omn.eVar24 = "";  /* Checkout Type   */
tm_omn.eVar25 = "";  /* Promotion ID    */
tm_omn.eVar26 = "";  /* Visit Number    */
tm_omn.eVar27 = "";  /* Visit Referral Domain   */
tm_omn.eVar28 = "";  /* Original Referral Domain        */
tm_omn.eVar29 = "";  /* Entry Page Name */
tm_omn.eVar31 = "";  /* Delivery Methods */       
tm_omn.eVar32 = "";  /* BV rating       */
tm_omn.eVar33 = "";  /* Ticket Type     */
tm_omn.eVar34 = "";  /* Inventory Request Type */ 
tm_omn.eVar35 = "";  /* NTF Distribution        */
tm_omn.eVar36 = "";  /* Resale Posting ID or Order ID (same as Purchase ID) */
tm_omn.eVar37 = GetCookie("MID") ? GetCookie("MID") : "";  /* CustomerID      */
tm_omn.eVar38 = "TM_US";
tm_omn.eVar40 = "";
tm_omn.eVar43 = calc43();
if ( Discrete.id ) {
    tm_omn.eVar49 = Discrete.id;
}


tm_omn.eVar50 = GetCookie("MID_MD5") ? GetCookie("MID_MD5") : "";  /* CustomerID MD5     */
tm_omn.eVar52 = calc52();
tm_omn.eVar53 = tm_omn.prop27;
tm_omn.eVar54 = tm_omn.prop28;
tm_omn.eVar59 = "D=g";tm_omn.pageType = "";
tm_omn.purchaseID  = "";  /* Purchase ID     */
tm_omn.state = "";  /* User Billing State */     
tm_omn.zip = "";  /* User Billing ZIP       */ 
tm_omn.currencyCode = "";  /* Currency Code */  

if(tm_omn.prop14){
   tm_omn.prop14 = "TM_US: " + tm_omn.prop14;
   }
if(tm_omni_temp.get('recentViewCarousel')){
  if(tm_omn.prop12){
     tm_omn.prop12 = tm_omn.prop12 + "," + tm_omni_temp.get('recentViewCarousel');
   }else{
     tm_omn.prop12 = tm_omni_temp.get('recentViewCarousel');
    }
}


     if(!location.href.include('html.ng/site')){
         tm_omn.t()
     }
function initshare(){
    new PeriodicalExecuter(function(pe) {
         if( $('at_hover') ) {
            var shareDivs = $$('div[onclick*=addthis_sendto]');
                shareDivs = shareDivs.uniq();
             shareDivs.each( function(d){
                var attr =  d.readAttribute('onclick');
                  if(!attr.include('more')){
                    d.observe('click',function(){
                       omniTracking.trackomni_favoriteshare([],[],'Share Event',d);
                       attr;
                     });
                  }
               });
         pe.stop();
         }
     }, 1);

}
function wt_stringscrape(passedValue, entryOutcome ){
var stringedData;
 try{
    passedValue = passedValue.stripScripts().stripTags().escapeHTML();
    passedValue = passedValue.empty() ? "null" : passedValue;
    passedValue = unescape(passedValue);

    if(entryOutcome){
       tm_omn.prop11 = "Success: " + passedValue;
     }else{
       tm_omn.prop11 = "Error: " + passedValue;
          }

            //if prop14 has value scode populates event. override it.
                tm_omn.prop14 = "";
            var changeLocationClick = new omniCustomClick({
                    linkTrackVars: 'prop11',
                     prop11: tm_omn.prop11
                  },
                 clickLink = 'Change Location',
                   newPage = false
                );
            changeLocationClick.handleClick(changeLocationClick)
    }catch(err){
          
    }
}

            function omniTrack( tag ) {
                tm_omni_temp.set('override_prop4', tm_omn.pageName);
                tm_omni_temp.set('pagetype','search') ;
                new PeriodicalExecuter(function(pe) {
                    if(tm_omni_temp.get('filterComplete') || tag.include('Pagination') || tag.include('other_matches')) {
                       if(tm_omni_temp.get('search_results_total') == tm_omni_temp.get('totalDocs_pageload')){
                             if(tag.include('_Pagination')){
                                 $w('pageName prop16').each( function(cl){
                                    tm_omn[cl] = tm_omn[cl].gsub(/: (Filter|Pagination)/,"") + ": Pagination";
                                 });
                              }else{
                                   if(tag.include('_filter')){
                                       $w('pageName prop16').each( function(cl){
                                           tm_omn[cl] = tm_omn[cl].gsub(/: (Filter|Pagination)/,'');
                                           tm_omn[cl] = tm_omn[cl] + ": Filter";
                                        });
                                   }else{
                                       $w('pageName prop16').each( function(cl){
                                           tm_omn[cl] = tm_omn[cl].gsub(/: (Filter|Pagination)/,'');
                                        });
                                   }
                              }
                        }else{
                             var filt_pag = "";
                             $w('pageName prop16').each( function(cl){
                                tm_omn[cl] = tm_omn[cl].gsub(/: (Filter|Pagination)/,"");
                                  if(tag.include('_Pagination')){
                                    filt_pag = ": Pagination";
                                  }
                                tm_omn[cl] = tm_omn[cl] + ": Filter" + filt_pag;
                             });
                        }                      
                             $w('prop14 prop7 eVar14').each( function(cs){
                                tm_omn[cs] = "TM_US: " + tag;
                             });
                            tm_omn.prop5 = "";
                            tm_omn.eVar7 = "";
                            tm_omn.prop4 = tm_omni_temp.get('override_prop4');
                            tm_omn.t();
                            pe.stop();
                            tm_omni_temp.set('firstFilter', '1')
                            tm_omni_temp.unset('filterComplete');
                      }
                   }, .25);
                 }


function calcCampaign(queryParams) {
  if(typeof queryParams === 'object' && queryParams !== null) {
		var q_p = queryParams;
	} 
	else {
		var q_p = location.search.toQueryParams();
    }

    if( q_p.SREF || q_p.fb_ref ) {
        var campaignsDoNotCut = [
            "P_HomePageModule_main",
            "P_MusicPageModule_main",
            "P_FamilyPageModule_main",
            "P_ArtsPageModule_main",
            "P_SportsPageModule_main",
            "P_SpecialsPageModule_main",
            "P_ArtistPageModule_main",
            "P_PurchasePageModule_main",
            "P_EventPageModule_main",
            "P_VenuePageModule_main"
        ];
        var doNotCutCampaign = Boolean(q_p.SREF && campaignsDoNotCut.indexOf(q_p.SREF) != -1);
        if(!doNotCutCampaign) {
            for(key in q_p) {
                q_p[key] = q_p[key].split("_")[0];
            }
        }

        var map = {
            "FBShare"                 : "SLfbk-001",
            "FBShareBuy"              : "SLfbk-002",
            "FBLike"                  : "SLfbk-003",
            "FBLikeURL"               : "SLfbk-004",
            "FBUnknown"               : "SLfbk-005",
            "FBKSharePurchISMnfss"    : "SLfbk-013",
            "FBKShareBuyPurchISMnfss" : "SLfbk-014",
            "FBKSharePurchISMftss"    : "SLfbk-015",
            "FBKShareBuyPurchISMftss" : "SLfbk-016",
            "FBKSharePurchISMftns"    : "SLfbk-017",
            "FBKShareBuyPurchISMftns" : "SLfbk-018",
            "FBKSharePurchISMnfns"    : "SLfbk-019",
            "FBKShareBuyPurchISMnfns" : "SLfbk-020",
            "FBKShareEdpISMnfss"      : "SLfbk-021",
            "FBKShareBuyEdpISMnfss"   : "SLfbk-022",
            "FBKShareEdpISMftss"      : "SLfbk-023",
            "FBKShareBuyEdpISMftss"   : "SLfbk-024",
            "FBKShareEdpISMftns"      : "SLfbk-025",
            "FBKShareBuyEdpISMftns"   : "SLfbk-026",
            "FBKShareEdpISMnfns"      : "SLfbk-027",
            "FBKShareBuyEdpISMnfns"   : "SLfbk-028",
            "FBKShareEdpSTagISMss"    : "SLfbk-029",
            "FBKShareBuyEdpSTagISMss" : "SLfbk-030",
            "FBKShareEdpSTagISMns"    : "SLfbk-031",
            "FBKShareBuyEdpSTagISMns" : "SLfbk-032",
            "FBKShareEdpFTagISMss"    : "SLfbk-033",
            "FBKShareBuyEdpFTagISMss" : "SLfbk-034",
            "FBKShareEdpFTagISMns"    : "SLfbk-035",
            "FBKShareBuyEdpFTagISMns" : "SLfbk-036",
            "FBKInviteTagNotify"      : "SLfbk-037",
            "FBKInviteEDP"            : "SLfbk-038",
            "FBKInviteHome"           : "SLfbk-039",
            "FBKInviteMusic"          : "SLfbk-040",
            "FBKInviteSports"         : "SLfbk-041",
            "FBKInviteFamily"         : "SLfbk-042",
            "FBKInviteArts"           : "SLfbk-043",
            "FBKInviteMisc"           : "SLfbk-044",
            "FBKInviteArtist"         : "SLfbk-045",
            "FBKInviteConfirmation"   : "SLfbk-046",
            "FBKLikeArtist"           : "SLfbk-047",
            "FBKLikeEvent"            : "SLfbk-048",
            "FBKLikeVenue"            : "SLfbk-049",
            "FBKLikeURLArtist"        : "SLfbk-050",
            "FBKLikeURLVenue"         : "SLfbk-051",
            "FBKLikeURLEvent"         : "SLfbk-052",
            "FBKShareArtist"          : "SLfbk-053",
            "FBKShareBuyArtist"       : "SLfbk-054",
            "FBKShareConfirmation"    : "SLfbk-055",
            "FBKShareBuyConfirmation" : "SLfbk-056",
            "TWArtist"                : "SLfbk-060",
            "TWVenue"                 : "SLfbk-061",
            "TWEvent"                 : "SLfbk-062",
            "TWConfirmation"          : "SLfbk-063",
            "FBKShare"                : "SLfbk-007",
            "FBKShareBuy"             : "SLfbk-008",
            "FBKLike"                 : "SLfbk-009",
            "FBKLikeURL"              : "SLfbk-010",
            "FBKInvite"               : "SLfbk-005",
            "FBKLikeArtist"           : "SLfbk-047",
            "FBKLikeEvent"            : "SLfbk-048",
            "FBKLikeVenue"            : "SLfbk-049",
            "FBiFBShare"              : "SLfbk-011",
            "FBiFBShareBuy"           : "SLfbk-012",
            "FBKInviteEspeciales"     : "SLfbk-044",
            "TWArtistKeyword"         : "SLfbk-064",
            "TWVenueKeyword"          : "SLfbk-065",
            "TWEventKeyword"          : "SLfbk-066",
            "TWConfirmationKeyword"   : "SLfbk-067",
            "FBLikeArtistTMm"         : "SLfbk-068",
            "FBLikeURLArtistTMm"      : "SLfbk-069",
            "FBKLikeEventTMm"         : "SLfbk-070",
            "FBKLikeURLEventTMm"      : "SLfbk-071",
            "FBLikeArtist8BTMef"      : "SLfbk-072",
            "FBLikeURLArtist8BTMef"   : "SLfbk-073",
            "FBLikeArtist8BTMpe"      : "SLfbk-074",
            "FBLikeURLArtist8BTMpe"   : "SLfbk-075",
            "FBLikeArtist8BTM"        : "SLfbk-076",
            "FBLikeURLArtist8BTM"     : "SLfbk-077",
            "FBKLikeEvent8BTM"        : "SLfbk-078",
            "FBKLikeURLEvent8BTM"     : "SLfbk-079",
            "FBKLikeEvent8BTMef"      : "SLfbk-080",
            "FBKLikeURLEvent8BTMef"   : "SLfbk-081",
            "FBKShareRSVP8BTMef"      : "SLfbk-082",
            "FBKShareBuyRSVP8BTMef"   : "SLfbk-083",
            "FBKShareRSVP8BTMedp"     : "SLfbk-084",
            "FBKShareBuyRSVP8BTMedp"  : "SLfbk-085",
            "FBKShareRSVP8BTMedp2"    : "SLfbk-086",
            "FBKShareBuyRSVP8BTMedp2" : "SLfbk-087",
            "FBKShareRSVP8BTMcp"      : "SLfbk-088",
            "FBKShareBuyRSVP8BTMcp"   : "SLfbk-089",
            "FBKShareRSVP8BTMc"       : "SLfbk-090",
            "FBKShareBuyRSVP8BTMc"    : "SLfbk-091",
            "FBKShareWANT8BTMedp"     : "SLfbk-092",
            "FBKShareBuyWANT8BTMedp"  : "SLfbk-093",
            "FBKShareJUST8BTMc"       : "SLfbk-094",
            "FBKShareBuyJUST8BTMc"    : "SLfbk-095",
            "TWVenueArtist"           : "SLfbk-110",
            "FBKLikeVenueArtist"      : "SLfbk-109"
        };
        if( map[q_p.SREF] || map[q_p.fb_ref] ) {
            return map[q_p.SREF] || map[q_p.fb_ref];
        }
        else {
            return q_p.SREF || q_p.fb_ref;
        }
    }
}

function calc43() {
    var q_p = location.search.toQueryParams();
    if( q_p.SFBState ) {
        switch( q_p.SFBState ) {
            case "Connected" :
                return 'Connected';
            break;
            case "Not-Connected" :
                return 'Not Connected';
            break;
            case "Unknown" :
                return 'Unknown';
            break;
        }
    }
}

function calc52() {
    var c_v = GetCookie("GEO_OMN");
    if ( c_v == null || c_v.length == 0 ) {
        return 'Geotargeting Not Enabled';
    }
    else {
        switch( c_v ) {
          case "ba":
            return 'No Call Made Browse Area Cookie';
          case "ua":
            return 'No Call Made User Area Cookie';
          case "in":
            return 'In Area';
          case "out":
            return 'Out of Area';
          case "unk":
            return 'Unidentifiable';
          case "aol":
            return 'AOL';
          case "corp":
            return 'Corporation';
          case "anon":
            return 'Anonymous';
          case "sat":
            return 'Satellite';
          case "seo":
            return 'SEO Crawler';
          default:
            return 'Geotargeting No Data';
        }
    }
}

function calc15() {
    var q_p = location.search.toQueryParams();
    if( q_p.tm_link ) {
      var queryParams = $H( location.search.toQueryParams() );
      var isFromHappeningSoon = queryParams.get('hsoon');

      if(isFromHappeningSoon) {
        return "TM_US: " + queryParams.get('tm_link');
      }
        return validateTmLink( $H( location.search.toQueryParams() ).get('tm_link') );
    }
    else if(q_p.mch_link){
        return retrieveMchLnk( $H( location.search.toQueryParams() ).get('mch_link') );
    }
    else if( q_p.SREF ) {
        var to_return = 'TM_US: ' + 'FBConn_click_';
        var set_events = false;
        if( q_p.SREF.include("P_HomePageModule_main") ) {
            to_return += 'home1';
            set_events = true;
        }
        if( q_p.SREF.include("P_MusicPageModule_main") ) {
            to_return += 'music1';
            set_events = true;
        }
        if( q_p.SREF.include("P_FamilyPageModule_main") ) {
            to_return += 'family1';
            set_events = true;
        }
        if( q_p.SREF.include("P_ArtsPageModule_main") ) {
            to_return += 'arts1';
            set_events = true;
        }
        if( q_p.SREF.include("P_SportsPageModule_main") ) {
            to_return += 'sports1';
            set_events = true;
        }
        if( q_p.SREF.include("P_SpecialsPageModule_main") ) {
            to_return += 'specials1';
            set_events = true;
        }
        if( q_p.SREF.include("P_ArtistPageModule_main") ) {
            to_return += 'artist1';
            set_events = true;
        }
        if( q_p.SREF.include("P_PurchasePageModule_main") ) {
            to_return += 'purchase1';
            set_events = true;
        }
        if( q_p.SREF.include("P_EventPageModule_main") ) {
            to_return += 'event1';
            set_events = true;
        }
        if( q_p.SREF.include("P_VenuePageModule_main") ) {
            to_return += 'venue1';
            set_events = true;
        }
        if( set_events ) {
            tm_omn.linkTrackVars = 'events,eVar15';
            tm_omn.linkTrackEvents = 'event14';
            tm_omn.events = 'event14';
            return to_return;
        }
    }
}

function retrieveMchLnk(mchLinkVal){
          tm_omn.linkTrackVars = 'events,eVar15';
          tm_omn.linkTrackEvents = 'event14';
          tm_omn.events=tm_omn.apl(tm_omn.events,'event14',',',2);
          mchLinkVal = 'TM_US: ' + mchLinkVal;
          return mchLinkVal;
          tm_omn.eVar15 = tm_omn.getValOnce(tm_omn.eVar15,'s_evar15',0);
}

function validateTmLink(val){
// added tm_artist_rc and tm_artist_rv as a fix for artist page recommendation bug
// this should either be remove or replace artist_rc and artist_rv after we confirm
// artist should have prefix or not
var arrLinkTest = [
                     /^(tm_)(home|homeA|music|sports|arts|family|specials|toros)_(ts|c|d|event|g|h|j|k|lv|n|artist)(\d+)$/i,
                     /^(artist_rc_)(\w+)$/i,
                     /^(artist_rv_)(\w+)$/i,
                     /^(tm_artist_rc_)(\w+)$/i,
                     /^(tm_artist_rv_)(\w+)$/i,
                     /^(edp_artist_)(\w+)$/i,
                     /^(mytm_recommend_image|mytm_recommend_name)(\d+)$/i,
                     /^(tm_)(home|homeA|music|sports|arts|family|specials|toros|artist|conf|mytm|search|browse|venue|conf|mycart)(_rc_)(findtix|image|name|moredates|rating|venue)\d+$/i,
                     /^(tm_)(home|homeA|music|sports|arts|family|specials|toros|artist|conf|mytm|search|browse|venue|conf|mycart)(_rv(\d|\d_viewed\d)?_?)((findtix|image|name|moredates|rating|venue|search|browse)(\d+)?)?$/i,
                     /^(\w*)(_rv_|_rc_|_recommend_)(rating|viewed)\d+/i,
                     /^(tm_)(home|browse|section|search|artist|venue|mytm)(_rv_)(\w*)/i,
                     /(_rv_)(image|name)\d+$/i,
                     /^(tm_)(home|homeA|music|sports|arts|family|specials|toros)(\w*)_(r|f)(\d+)$/i,
                     /^(mytm_favEvent_local\w*)|(mycart_favEvent_local\w*)|(mytm_favEvent_else_Name)$/i,
                     /^(tm_homeA_popular)(\d+)$/i,
                     /^(tm_\w*)(_b_1000)(\d+_\d+)$/i
                            ]

   for(i=0;i<arrLinkTest.length; i++){
       if(arrLinkTest[i].test(val)){
          tm_omn.linkTrackVars = 'events,eVar15';
          tm_omn.linkTrackEvents = 'event14';
          tm_omn.events=tm_omn.apl(tm_omn.events,'event14',',',2);
          val = 'TM_US: ' + val;
          return val;
          tm_omn.eVar15 = 'TM_US: ' + tm_omn.getValOnce(tm_omn.eVar15,'s_evar15',0);
          break;
        }
   }
}

function dcsMultiTrack(){
try{
  var dcs_to_omni = $A(arguments).last();
      omniTracking.navigation_link(dcs_to_omni, false);
   }catch(err){}
}


function sell_flow_confirmation() {}