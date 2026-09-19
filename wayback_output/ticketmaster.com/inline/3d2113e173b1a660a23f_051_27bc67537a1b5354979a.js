function check_for_range2(form){
 if (form.rdc_select.options[form.rdc_select.selectedIndex].value == "range") {
    if(document.browse['area'].value.indexOf(checkUni("Enter City or Zip Code"))!=-1){
       document.browse['area'].value="";
       }
  // logic for calculating current date + 7 days
  rday = cday + 7;
  rmonth = cmonth;
  ryear = cyear;

  days_in_month = dim(rmonth, ryear);

  if ((rday) > days_in_month) {
   rday = rday - days_in_month;
   if (rmonth + 1 > 12) {
    ryear += 1;
    rmonth = 1;
   }
   else rmonth += 1;
  }

  rcat = form.category.options[form.category.selectedIndex].value;
  rarea = escape(form.area.value);
  // loads range page with todays date and date + 7
  if(document.browse.teVal){
  document.location = "/exchange/buy/browse?category=" + rcat + "&area=" + rarea + "&rdc_syear=" + cyear + "&rdc_smonth=" + cmonth + "&rdc_sday=" + cday + "&rdc_eyear=" + ryear + "&rdc_emonth=" + rmonth + "&rdc_eday=" + rday + "&type=range";
     }else{
  document.location = "/browse?category=" + rcat + "&tm_link=tm_home_browse&area=" + rarea + "&rdc_syear=" + cyear + "&rdc_smonth=" + cmonth + "&rdc_sday=" + cday + "&rdc_eyear=" + ryear + "&rdc_emonth=" + rmonth + "&rdc_eday=" + rday + "&type=range";
   }
 }
} // check for range