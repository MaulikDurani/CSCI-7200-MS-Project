var kbv = kbv || {};

kbv.BAZAAR_VOICE_CONTROL = "bazaar_voice_control";
kbv.BAZAAR_VOICE_CONTROL_TYPE = "control_type";
kbv.PRODUCT_ID = "product_id";
kbv.CONTROL_TYPE_RATING_IMAGE = "image";
kbv.CONTROL_TYPE_NO_OF_REVIEWS = "review_number";
kbv.CONTROL_TYPE_RATING = "product_rating";

var productIds = [];
var bazaarVoiceControls = [];

kbv.updateBazaarVoiceData = function () {
    $('[' + kbv.BAZAAR_VOICE_CONTROL + ']').each(function (index) {
        bazaarVoiceControls.push($(this));
        var productId = $(this).attr(kbv.PRODUCT_ID);
		productId = productId.replace("tcm:","");
        if (!kbv.IsProductCalled(productId)) {
            productIds.push(productId);
        }
    });
    kbv.getDataFromBazaarVoice();
	
	$(".bazaarvoice a").each(function(){
		var href = $(this).attr("href");
		href = href.replace("tcm:","");
		$(this).attr('href', href );
	});
	
};

kbv.getDataFromBazaarVoice = function () {
    $.each(productIds, function (index, value) {
        $BV.ui("rr", "show_summary", {
            productId: value,
            onEvent: function (data) {
                $.each(bazaarVoiceControls, function (index, control) {
                    var productId = $(control).attr(kbv.PRODUCT_ID);
					productId = productId.replace("tcm:","");
                    if (productId == data.productId) {
                        kbv.updateBazaarVoiceControl(control, data);
                    }
                });
            }
        });
    });
};

kbv.updateBazaarVoiceControl = function (control, data) {
    var controlType = $(control).attr(kbv.BAZAAR_VOICE_CONTROL_TYPE);
    if (controlType === kbv.CONTROL_TYPE_RATING_IMAGE) { kbv.updateRatingImage($(control), data); }
    if (controlType === kbv.CONTROL_TYPE_NO_OF_REVIEWS) { kbv.updateNoOfReviews($(control), data); }
    if (controlType === kbv.CONTROL_TYPE_RATING) { kbv.updateProductRating($(control), data); }
};

kbv.IsProductCalled = function (productId) {
    var found = false;
    $.each(productIds, function (index, value) {
        if (value == productId) found = true;
    });
    return found;
};

kbv.updateRatingImage = function (control, data) {
    var avgRating = data.attributes.avgRating.toFixed(1).toString();
    var splitNumbers = avgRating.split('.');
    var imageURL = "http://kaspersky.ugc.bazaarvoice.com/8811-en_eu/" + splitNumbers[0] + "_" + splitNumbers[1] + "/5/rating.png"
    control.attr('src', imageURL);
};

kbv.updateNoOfReviews = function (control, data) {
    control.html(kbv.formatNumberComma(data.attributes.numReviews));
};
kbv.updateProductRating = function (control, data) {
    control.html(kbv.formatNumberComma(data.attributes.avgRating.toFixed(1)));
};

kbv.formatNumberComma = function (num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

$(document).ready(function () {
    kbv.updateBazaarVoiceData();
});
