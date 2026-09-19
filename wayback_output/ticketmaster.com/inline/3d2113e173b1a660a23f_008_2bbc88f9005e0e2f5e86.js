var tm_omn_account="tm-USprod,tm-combinedUSprod";
var isReviews = "";
var omn_domain_owner = "TM_US:";
var tm_omni_temp = $H();
var modules_avail_per_page = $A();
var market_id = GetCookie('MARKET_ID') ? GetCookie('MARKET_ID') : '41';
tm_omni_temp.set('is_s_doPlugins_fired', false);
tm_omni_temp.set('omnVID','');
tm_omni_temp.set('omnAID','');
tm_omni_temp.set('omnEID','');
tm_omni_temp.set('omnMID','TM_US: ' + market_id);


var omniCustomClick = Class.create({
  initialize: function(initialData) {
    this.data = Object.extend({}, initialData);
  },

  handleClick: function(event) {
    $H(this.data).each(function(d){
        tm_omn[d.key] = d.value;
      });
       switch(newPage){
         case true:
                 tm_omn.t();
                 tm_omn.getPreviousValue(tm_omn.pageName,'gpv','');
         break;
         case false:
           tm_omn.tl(true,'o',clickLink);
         break;
      }
        if(tm_omni_temp.get('location_path')){
           if(newWindow == true){
               window.open(tm_omni_temp.get('location_path'),'_blank');
           }else{
               self.location.replace(tm_omni_temp.get('location_path'));
           }
            tm_omni_temp.unset('location_path');
            return false;
        }
        return true;
  },
  module_link: function(clickmod,inclusiveLink,tracking_vars, disable_eVar13){
         this.data = Object.extend({},{
                    linkTrackVars: 'events,eVar13,prop14,eVar14',
                  linkTrackEvents: 'event13',
                           events: 'event13',
                           prop14: 'TM_US: ' + clickmod,
                           eVar14: 'TM_US: ' + clickmod,
                           eVar13: 'TM_US: ' + clickmod
                  },
                 clickLink = clickmod,
                   newPage = false
                  );
      if (disable_eVar13) {
        this.data.linkTrackVars  = 'events,prop14,eVar14';
        delete this.data['eVar13'];
      }
      if(inclusiveLink){
         this.data.prop14 = "";
         this.data.linkTrackVars = this.data.linkTrackVars.gsub(/,prop14,eVar14/,"");
       }

      tracking_vars = tracking_vars || {};
      for ( var tv in tracking_vars ) {
          this.data[tv] = tracking_vars[tv];
          this.data.linkTrackVars += ',' + tv;
      }

      this.handleClick();
     },
    navigation_link2: function( clicklink, options ){
        options = Object.extend( {
            np: false,
            newWin: false,
            tracking_vars: {}
        }, options );

        this.data = Object.extend({},{
            linkTrackVars: 'prop14,eVar14',
            linkTrackEvents: 'event27',
            prop14: 'TM_US: ' + clicklink,
            eVar14: 'TM_US: ' + clicklink
        },
            clickLink = clicklink,
            newPage = options.np,
            newWindow  = options.newWin
        );

        for ( var tv in options.tracking_vars ) {
            this.data[tv] = options.tracking_vars[tv];
            this.data.linkTrackVars += ',' + tv;
        }

        tm_omni_temp.set('location_path',options.nav_url);
        this.handleClick();
    },
  navigation_link: function(clicklink,np,nav_url,newWin){
         if(!np){np= false;}
         if(newWin != false){newWin = true;}
         this.data = Object.extend({},{
                   linkTrackVars: 'prop14,eVar14',
                   linkTrackEvents: 'event27',
                          prop14: 'TM_US: ' + clicklink,
                          eVar14: 'TM_US: ' + clicklink
                  },
                 clickLink = clicklink,
                   newPage = np,
                newWindow  = newWin
                  );
      tm_omni_temp.set('location_path',nav_url);
      this.handleClick();
     },
 trackomni_favoriteshare: function(lTV,lTE,clicklink){
         count = 0;
         $A(lTV).each(function(d){
            tm_omn[d] = (d=='products' ? ';' : '' ) + lTE[count];
            count++
         });
         this.data = Object.extend({},{
                   linkTrackVars: 'prop14,eVar14,' + lTV.join(','),
                 linkTrackEvents: lTE.join(','),
                          prop14: 'TM_US: ' + clicklink,
                          eVar14: 'TM_US: ' + clicklink
                  },
                 clickLink = clicklink,
                   newPage = false
                  );

        if(!tm_omni_temp.get('shareclickSet')){
           this.handleClick();
           tm_omni_temp.set('shareclickSet','1');
           setTimeout("tm_omni_temp.unset('shareclickSet')",1500);
         }

 },
    track_page_load: function(tracking_vars){
        tracking_vars = tracking_vars || {};
        for ( var tv in tracking_vars ) {
            tm_omn[tv] =  'TM_US: ' + tracking_vars[tv];
            tm_omn.linkTrackVars += ',' + tv;
        }
        tm_omn.t();
    }
});
var omniTracking = new omniCustomClick();


TMDebug = {
    gen_tlog: function() {
        return function(){};
    }
};