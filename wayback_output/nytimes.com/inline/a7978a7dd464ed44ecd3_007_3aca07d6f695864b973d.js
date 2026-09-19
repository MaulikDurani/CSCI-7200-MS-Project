require(['foundation/main'], function () {
    require([
    	'jquery/nyt',
    	'foundation/helpers/utils',
    	'foundation/views/page-manager'
    ], function ($, utils, pageManager) {
        $(document).ready(function () {
            var param = {
            	'contentCollection': 'smarter-living'
            };
            $('.nythpSmarterLiving a').each(function () {
                var href = $(this).attr('href');
                href = utils.appendQueryParams(href, param);
            	$(this).attr('href', href);
            });
        });
    });
});