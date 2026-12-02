var corewizard = window['corewizard'] || {};

var packageLabel = "<span class='desktop-only'>Package Deals</span><span class='tablet-only'>Flight + Hotel</span>";
// This is the abacus experiment for US
var ab7384 = "3";
// TODO Remove this global when AWS test for expweb 7679 is finished
var ab7679 = "0";
// End TODO
// Abacus ID to enable rotating promos content from PaCE
var ab8993 = "1";
var siteId = "1";
var locale = "en_US";

var carsTimeOptions=[{"value":"1200AM","label":"12:00AM"},{"value":"1230AM","label":"12:30AM"},{"value":"100AM","label":"1:00AM"},{"value":"130AM","label":"1:30AM"},{"value":"200AM","label":"2:00AM"},{"value":"230AM","label":"2:30AM"},{"value":"300AM","label":"3:00AM"},{"value":"330AM","label":"3:30AM"},{"value":"400AM","label":"4:00AM"},{"value":"430AM","label":"4:30AM"},{"value":"500AM","label":"5:00AM"},{"value":"530AM","label":"5:30AM"},{"value":"600AM","label":"6:00AM"},{"value":"630AM","label":"6:30AM"},{"value":"700AM","label":"7:00AM"},{"value":"730AM","label":"7:30AM"},{"value":"800AM","label":"8:00AM"},{"value":"830AM","label":"8:30AM"},{"value":"900AM","label":"9:00AM"},{"value":"930AM","label":"9:30AM"},{"value":"1000AM","label":"10:00AM"},{"value":"1030AM","label":"10:30AM"},{"value":"1100AM","label":"11:00AM"},{"value":"1130AM","label":"11:30AM"},{"value":"1200PM","label":"12:00PM"},{"value":"1230PM","label":"12:30PM"},{"value":"100PM","label":"1:00PM"},{"value":"130PM","label":"1:30PM"},{"value":"200PM","label":"2:00PM"},{"value":"230PM","label":"2:30PM"},{"value":"300PM","label":"3:00PM"},{"value":"330PM","label":"3:30PM"},{"value":"400PM","label":"4:00PM"},{"value":"430PM","label":"4:30PM"},{"value":"500PM","label":"5:00PM"},{"value":"530PM","label":"5:30PM"},{"value":"600PM","label":"6:00PM"},{"value":"630PM","label":"6:30PM"},{"value":"700PM","label":"7:00PM"},{"value":"730PM","label":"7:30PM"},{"value":"800PM","label":"8:00PM"},{"value":"830PM","label":"8:30PM"},{"value":"900PM","label":"9:00PM"},{"value":"930PM","label":"9:30PM"},{"value":"1000PM","label":"10:00PM"},{"value":"1030PM","label":"10:30PM"},{"value":"1100PM","label":"11:00PM"},{"value":"1130PM","label":"11:30PM"}];
if (siteId === "1" && locale === "en_US"){
    if (ab7384 == 1){
        packageLabel = "Package Deals";
    }
    else if (ab7384 == 2) {
        packageLabel = "Bundle and Save";
    }
    else if (ab7384 == 3) {
        packageLabel = "Bundle Deals";
    }
}

// This is the abacus experiment for AU
var ab7682 = "0";
if (siteId === "25"){
    if (ab7682 == 1){
        packageLabel = "Holiday Deals";
    }
    else if (ab7682 == 2) {
        packageLabel = "Packages";
    }
    else if (ab7682 == 3) {
        packageLabel = "Package Deals";
    }
}

// This is the abacus experiment for UK
var ab7683 = "0";
if (siteId === "3"){
    if (ab7683 == 1){
        packageLabel = "Package Holidays";
    }
    else if (ab7683 == 2) {
        packageLabel = "Holiday Deals";
    }
    else if (ab7683 == 3) {
        packageLabel = "Package Deals";
    }
}

// This is the abacus experiment for CA
var ab7684 = "0";
if (siteId === "4" && locale === "en_CA"){
    if (ab7684 == 1){
        packageLabel = "Package Deals";
    }
    else if (ab7684 == 2) {
        packageLabel = "Bundle and Save";
    }
    else if (ab7684 == 3) {
        packageLabel = "Bundle Deals";
    }
}

corewizard.tabLoc = {
  flight:"Flights",
  hotel:"Hotels",
  flightPLabel: "Flight",
  hotelPLabel: "Hotel",
  carPLabel: "Car",
  onlyLabel: "Only",
  flightOnlyLabel: "Flight Only",
  hotelOnlyLabel: "Hotel Only",
  carOnlyLabel: "Car Only",
  hotelsWithValPropLabel:"Hotels <span class='tab-msg' id='hotel-tab-value-prop'>Over 271,000 worldwide</span>",
  car:"Cars",
  "package": packageLabel,
  flightHotel:'Flight + Hotel',
  flightCar:'Flight + Car',
  flightHotelCar:'Flight + Hotel + Car',
  hotelCar:'Hotel + Car',
  trainHotel:'Eurostar + Hotel',
  cruise:"Cruises",
  activity:"Things to Do",
  opensearch: "Search Anything",
  trainBusFerry:"Train/Bus/Ferry",
  flightPlusHotelOnly:"Flight + Hotel",
  threePP:"Pre-packaged Vacations",
  searchPackages:"Search Vacation Packages",
  searchFlightHotel:"Search Flight + Hotel",
  docuTitlePackages:"Vacation Packages: Find Cheap Trips, Deals & Vacations | Expedia",
  docuTitleHotels:"Hotels: Find Cheap Hotel Deals, Discounts, & Reservations | Expedia",
  docuTitleCars:"Car Rental: Cheap Rental Cars & Rent a Car Deals | Expedia",
  docuTitleFlights:"Cheap Flights: Find Cheap Tickets, Flights & Airfare | Expedia",
  docuTitleHome:"Expedia Travel: Vacations, Cheap Flights, Airline Tickets & Airfares",
  docuTitleActivities:"Activities & Attractions: Discount Tickets for Theme Parks & Getaways| Expedia",
  docuTitleCruises:"Cruises: Find Cheap Cruise Deals & Last Minute Cruises | Expedia",
  searchHotels:"Search Hotels",
  searchFlights:"Search Flights",
  searchPackages:"Search Vacation Packages",
  searchCars:"Search Cars",
  searchCruises:"Search Cruises",
  ryokan:"Ryokan",
  searchThings:"Search Things to Do"
}