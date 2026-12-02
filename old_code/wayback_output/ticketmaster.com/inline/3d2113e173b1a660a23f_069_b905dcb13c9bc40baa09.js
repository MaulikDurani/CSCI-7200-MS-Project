window.onload = function() {
    if (TM.Ads && typeof TM.Ads.iframeAssets != "undefined" && TM.Ads.iframeAssets.length > 0){
       jQuery.each(TM.Ads.iframeAssets, function(i,k){
           if( jQuery( k.name ).length > 0 && k.src ){
              if ((this.name) == "#edp_leaderboard"){
                  this.src = appendTransID(this.src, true);
              }
              ( function(o){
                   setTimeout( function() { 
                       jQuery( o.name ).attr("src", o.src ) 
                   } , 200 );
               }(k) )
           }
       })
    }
}