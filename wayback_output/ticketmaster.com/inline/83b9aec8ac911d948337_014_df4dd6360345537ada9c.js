var promise_wallpaperAdvertisement_checked = undefined;
var resolve_wallpaperAdvertisementSettled = undefined;
var get_wallpaperAdvertisementSettled = undefined;

(function () {
    var deferred_wallpaperAdvertisement_checked = jQuery.Deferred();
    promise_wallpaperAdvertisement_checked = deferred_wallpaperAdvertisement_checked.promise();

    var _wallpaperAdvertisementSettled = undefined;

    get_wallpaperAdvertisementSettled = function () {
        return _wallpaperAdvertisementSettled;
    };

    resolve_wallpaperAdvertisementSettled = function (value) {
        if (typeof value !== 'undefined' && typeof _wallpaperAdvertisementSettled === 'undefined') {
            _wallpaperAdvertisementSettled = value;
            deferred_wallpaperAdvertisement_checked.resolve(_wallpaperAdvertisementSettled);
            return value;
        } else {
            return undefined;
        }
    };
})();

jQuery( function () {
    var checkWallpaperAdvertisement = function () {
        var contentWrap = jQuery('#contentWrap');
        return Boolean(contentWrap[0] && ( !(/defaultImage\.gif|mosaic-body\.png/i).test( contentWrap.css('background-image') ) && contentWrap.css('background-image') !== 'none' ));
    };

    if (checkWallpaperAdvertisement()) {
        resolve_wallpaperAdvertisementSettled(true);
    } else {
        setTimeout( 
            function () {
                resolve_wallpaperAdvertisementSettled( checkWallpaperAdvertisement() );
            },
            typeof __RECOMMENDATIONS === 'undefined' ? 1000 : __RECOMMENDATIONS.SETTINGS.WALLPAPER_ADVERTISEMENT_TIMEOUT
        );
    }
} );