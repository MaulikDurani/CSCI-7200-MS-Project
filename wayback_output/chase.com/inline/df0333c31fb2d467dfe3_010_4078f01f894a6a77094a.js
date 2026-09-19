require(["main"], function (){
    
        require(["amd/dynamic-page-creation"], function (DynamicPage) {
          
          var adPageId = "homepage_exploreproducts",
          
              adSlotIds = ["icon1","icon2","icon3","icon4","icon5","icon6","icon7","icon8","icon9"],
              
              module = "header";
              
              DynamicPage.renderAds(adPageId, adSlotIds, module);
                
        });
           
     });