//<![CDATA[

// <!--
// This code below extracts the contents of the
// location.search and conveniently seperates
// the name and value into a usable form.
// Don't alter this code.
//  -->
function replace(str, from, to) {
    var i = str.indexOf(from);
    if (!from || !str || i == -1) return str;
    var newstr = str.substring(0, i) + to;
    if (i+from.length < str.length)
        newstr += replace(str.substring(
        i+from.length,str.length),from,to);
    return newstr;
}
function getQry(nm)
{
    if (!location.search) return '';
    var i, j, qry;
    qry = location.search.substring(1);
    i = qry.indexOf(nm)+nm.length+1;
    if (i == nm.length) return '';
    j = qry.indexOf('&',i);
    if (j+1) qry = qry.substring(i,j);
    else     qry = qry.substring(i);
    return unescape(replace(qry, '+', ' '));
}

function substitute(str, from, to) {
    var i = str.indexOf(from);
    if (!from || !str || i == -1) return str;
    var newstr = str.substring(0, i);
    if (i+from.length < str.length)
        newstr += replace(str.substring(
        i+from.length,str.length),from);
    return newstr;

}
function convert(nm)
{
    if (!location.search) return '';
    var i, j, qry;
    qry = location.search.substring(1);
    i = qry.indexOf(nm)+nm.length+1;
    if (i == nm.length) return '';
    j = qry.indexOf('&',i);
    if (j+1) qry = qry.substring(i,j);
    else     qry = qry.substring(i);
    return unescape(substitute(qry, '+'));
}


function gener_seatven(x,y){
var newx;
var cssval=aolcsscheck();
  if (getQry('style') || cssval) {
    newVal=(cssval) ? cssval : getQry('style');
    newx = x + "?style=" +  newVal;
  }
  else {
    newx = x;
  }
     windowabandon = window.open(newx,y,'width=800,height=600,toolbar=0,location=0,directories=0,status=0,scrollbars=1,menubar=0,resizable=1');
}
function aolcsscheck(){
  var aolcss = new Array ('aolboxoffice','aolsvcboxoffice','aolsvcsportsbox','aolsvcmusicbox','africanaboxoffice','nsboxoffice');
  for(y=0;y < aolcss.length;y++){
      if(document.URL.indexOf('brand='+aolcss[y])!=-1){return aolcss[y];}
      }
  return false;
}

function grabUrl() {
   var ticketPath = "https://s1.ticketm.net/tm/en-us/img/sys/exchange/"
   TMObject(mName).SetVariable("serverUrl", ticketPath);

   var tmPath = "http://www.ticketmaster.com/"
   TMObject(mName).SetVariable("tmUrl", tmPath);

}

function starRatingDisplay(rating) {
    var star_rating = (rating - parseInt(rating)).toFixed(1);    var offset;
    switch (star_rating) {
        case "0.1":       
             if(parseInt(rating) == 0 || parseInt(rating) == 1){
                 offset = 0;
             }  
             else{
                 offset = 1 - parseInt(rating); 
             }      
             break
        case "0.2": case "0.3":
             offset = 7;           
             break
        case "0.4": case "0.5": case "0.6":
             offset = 8;       
             break
        case "0.7": case "0.8":
             offset = 9;
             break
        case "0.9":
             if(parseInt(rating) == 0 ){
                 offset = 15;
             }
             else if(parseInt(rating) == 4 ){
                 offset = 14;
             }    
             else{
                 offset = 15 - parseInt(rating);
             }                  
             break
        default: 
             if(parseInt(rating) == 1 ){
                 offset = 0;
             }
             else if(parseInt(rating) == 5 ){
                 offset = -1;
             }         
             else{
                 offset = 1 - parseInt(rating);
             }
             break
     }
    var final_display_percent = ( parseInt(rating) * 15 +  offset ) + "px";
    return final_display_percent;
 }

//////////////////////////////////////////////////////////////////////////
// Change Location JS for Top Nav and Browse Box
//////////////////////////////////////////////////////////////////////////
    var reg_ex = new RegExp("&eacute;","g");
    var replaceItem = '\u00E9';

var location_text = 'Enter City or Zip Code';
location_text = location_text.replace(reg_ex,replaceItem);

var page_context_uri = "ohnB7sZildj5SjHUJ7AO7C0oPB0fVlhMqLzPuhml5N5XoMitR9A7CObgzpQdwi25spxY67jrwjM";


            var tree = new CookieTree( '_E' );
            tree.remove( 'did' );
            tree.remove( 'mode' );
            tree.remove( 'pp' );
            tree.remove( 'pw' );
            tree.remove( 'cdv' );
            tree.remove( 'wad' );
            tree.remove( 'sl' );
            tree.remove( 'landing' );                tree.remove( 'ttid' );
                tree.remove( 'ot' );
//]]>