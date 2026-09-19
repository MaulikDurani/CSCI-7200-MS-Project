var recentlyViewed = recentlyViewed || {};
    recentlyViewed.config = recentlyViewed.config || {};
    recentlyViewed.config.pricePerNightOrTotalRate = 'PN';
    recentlyViewed.config.RVPackageDiscountMessageEnabled = true;
    recentlyViewed.config.recHBookedF = true;
    recentlyViewed.config.shortDateFormat = 'MM/dd/yyyy';
    recentlyViewed.config.mediumDateFormat = 'MMM dd';
    recentlyViewed.config.fullDateFormat = 'ddd MMM dd';
    recentlyViewed.config.useAverageDailyHotelPrice = true;
    recentlyViewed.config.numberSeparator = ',';
    recentlyViewed.config.recVH = true;
    recentlyViewed.config.recSF = true;
    // These 2 stcs calls throw an error of unable to find that config for some reason -- need to investigate this
    //recentlyViewed.config = {"pricePerNightOrTotalRate":"PN","RVPackageDiscountMessageEnabled":true,"recHBookedF":true,"recSF":true,"mediumDateFormat":"MMM dd","shortDateFormat":"MM/dd/yyyy","numberSeparator":",","fullDateFormat":"ddd MMM dd","useAverageDailyHotelPrice":true,"recVH":true};
    recentlyViewed.lbi = {"destinationAirport":"","adultCount":0,"childCount":0};
    recentlyViewed.config.currencySymbol = '$';
    recentlyViewed.config.isUseNewFlexCard = false;
     recentlyViewed.config.isUseNewFlexCard = true;

    recentlyViewed.config.text = {};
    recentlyViewed.config.text.numberOfDays = '[x] days';
    recentlyViewed.config.text.numberOfNights = '[x] nights';
    recentlyViewed.config.text.singleDay = '1 day';
    recentlyViewed.config.text.singleNight = '1 night';

    recentlyViewed.config.text.freeCancellation = 'Free cancellation';
    recentlyViewed.config.text.roomsLeft = '[x] rooms left';
    recentlyViewed.config.text.singleRoomLeft = '1 room left';
    recentlyViewed.config.text.perNight = 'per night';
    recentlyViewed.config.text.totalRate = 'total rate';
    recentlyViewed.config.text.perPerson = 'per person';

    recentlyViewed.config.text.othersViewing = '[x] others viewing this hotel now';
    recentlyViewed.config.text.othersViewingSingular = '1 other viewing this hotel now';
    recentlyViewed.config.text.othersBooking = '[x] bookings in the last 48 hours';
    recentlyViewed.config.text.othersBookingSingular = '1 booking in the last 48 hours';

    recentlyViewed.config.text.rsfTitle = 'Flights from [A] to [B]';
    recentlyViewed.config.text.roundtrip = 'Roundtrip';
    recentlyViewed.config.text.oneway = 'One way';
    recentlyViewed.config.text.multidest = 'Multiple destinations';
    recentlyViewed.config.text.to = '[A] to [B]';

    recentlyViewed.config.text.seePrice = 'See price';
    recentlyViewed.config.text.seeFullSearch = 'See full search';
    recentlyViewed.config.text.packageDealVolumeMessage = 'Over 540 deals';