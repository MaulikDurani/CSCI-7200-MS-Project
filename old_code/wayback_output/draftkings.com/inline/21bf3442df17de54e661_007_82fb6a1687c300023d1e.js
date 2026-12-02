$(function() {
        var pixelLazy = $("img.lazy");
        if (typeof pixelLazy.lazyload === 'function') {
            pixelLazy.lazyload({ skip_invisible: false, event: "dk-lazy-pixels" });
            setTimeout(function() { pixelLazy.trigger("dk-lazy-pixels"); }, 100);
        }
    });