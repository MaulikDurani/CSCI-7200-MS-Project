window._wml.seoTags = (function removeURIEncoding(obj) {
  if (!obj) {
    return obj;
  }
  var decoded = {};
  for (var source in obj) {
    if (obj.hasOwnProperty(source)) {
      var data = obj[source];
      if (typeof data === "string") {
        data = decodeURIComponent(data);
      }
      if (typeof data === "object") {
        data = removeURIEncoding(data);
      }
      decoded[source] = data;
    }
  }
  return decoded;
})({"presets":{"og:type":"Website","og:image":"http%3A%2F%2Fi5.walmartimages.com%2Fdfw%2F63fd9f59-49ff%2Fk2-_52fee322-2e60-452a-bccc-1e847f452a13.v1.png","og:site_name":"Walmart.com","fb:app_id":"105223049547814","twitter:card":"summary_large_image","twitter:image":"http%3A%2F%2Fi5.walmartimages.com%2Fdfw%2F63fd9f59-49ff%2Fk2-_52fee322-2e60-452a-bccc-1e847f452a13.v1.png","twitter:site":"%40walmart"},"defaults":{"canonical":"https%3A%2F%2Fwww.walmart.com%2F","description":"Shop%20Walmart.com%20for%20Every%20Day%20Low%20Prices.%20Free%20Shipping%20on%20Orders%20%2435%2B%20or%20Pickup%20In-Store%20and%20get%20a%20Pickup%20Discount.%20Open%20a%20Walmart%20Credit%20Card%20to%20Save%20Even%20More!","keywords":"Walmart%2CWalmart.com%2COnline%20Shopping%2CGifts%2CToys%2CHome%2CJewelry%2CTVs%2CHD%20TVs%2CSmart%20TVs%2CElectronics%2CBaby%20Products%2CVideo%20Games%2CComputers%2CLaptops%2CCell%20Phones%2CGames%2CApparel%2CClothing%2CFashion%2CAccessories%2CShoes%2CWatches%2CSports%20%26%20Outdoors%2C%20Sporting%20Goods%2COffice%20Products%2CHealth%2CVitamins%2CPersonal%20Care%2CBeauty%20Products%2CGarden%2CBed%2CBath%2CFurniture%2CTools%2CHardware%2C%20Vacuums%2COutdoor%20Living%2CAutomotive%20Parts%2CPet%20Food%2CPet%20Supplies%2Ciphone","title":"Walmart.com%20%7C%20Save%20Money.%20Live%20Better."}});