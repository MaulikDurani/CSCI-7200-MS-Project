(function() {
if ( typeof omniture == 'undefined' ) {
var omniture = {};
}
var promoArray = [];
omniture['banners'] = 0;

function unique(array){
return $.grep(array, function(el, index)
{ return index == $.inArray(el, array); }

);
}

$('a[href*="bid="]').each(function ()
{ promoArray.push($(this).attr('href').split("bid=")[1]); window.omniture.banners = unique(promoArray).join(":"); }

);
})();