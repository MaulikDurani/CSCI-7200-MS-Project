var recentlyViewed = recentlyViewed || {};
    recentlyViewed.config = {
      "RVPackageDiscountMessageEnabled":true,
      "recHBookedF":true,
      "recSF":true,
      "mediumDateFormat":"MMM dd",
      "shortDateFormat":"MM/dd/yyyy",
      "numberSeparator":",",
      "fullDateFormat":"ddd MMM dd",
      "useAverageDailyHotelPrice":true,
      "recVH":true,
      "totalRateSiteIds": ["3", "6", "7", "8", "9", "11", "20", "25", "29", "63", "64", "65", "66", "67", "72", "73", "70125", "70129", "70150", "70151", "70205", "70403", "70406", "70420", "70463", "70465", "70472", "70473", "10122006", "401410005"],
      "getTotalRateOrPerNightMessage": function(loc) {
        return recentlyViewed.config.totalRateSiteIds.indexOf(siteid) > -1 ? loc.totalRate : loc.perNight;
      },
      "getLegalMsg" : function(loc) {
        return recentlyViewed.config.totalRateSiteIds.indexOf(siteid) > -1 ? loc.totalRateLegalMessage : loc.perNightLegalMessage;
      }
    };