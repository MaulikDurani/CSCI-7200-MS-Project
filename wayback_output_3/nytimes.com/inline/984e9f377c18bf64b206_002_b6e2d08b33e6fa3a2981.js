var isLatamNoHb = (function() {
  var validCountries = ['MX', 'BR', 'AR', 'CL'];
  var country = testCookie('nyt-geo');
  var isLatam = validCountries.indexOf(country) > -1 ? true : false;

  if (isLatam) {
    if (window.NYTD.Abra('DFP_latam') === '0_control') {
      window.NYTD.Abra.reportExposure('DFP_latam');
    }
    if (
      window.NYTD.Abra('DFP_latam') === '1_no_header_bidders' ||
      window.NYTD.Abra('DFP_latam') === '2_no_prog' ||
      window.NYTD.Abra('DFP_latam') === '3_house_only'
    ) {
      window.NYTD.Abra.reportExposure('DFP_latam');
      return true;
    }
  }
  return false;
})();