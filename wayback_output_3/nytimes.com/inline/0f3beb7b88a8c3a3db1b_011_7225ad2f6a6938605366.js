require(['foundation/main'], function (main) {
  require([
    'underscore/nyt',
    'jquery/nyt',
    'foundation/views/base-view'
    ],
    function (_, $, BaseView) {
    var SmarterLiving = BaseView.extend({

        template: _.template('<article class="story theme-summary" id="topnews-<%= id %>"' +
            ' data-story-id="<%= id %>" data-collection-renderstyle="HpSumSmallMediaHigh"><h2 class="story-heading">' +
            '<a href="<%= data.url %>"><%= data.promo_headline %></a></h2><div class="thumb"><a href="<%= data.url %>">' +
            '<img src="<%= data.promotional_media.image.image_crops.thumbStandard.url %>" alt=""></a></div></article>'),

        events: {
            'click article a': 'handleArticleLinkClick'
        },

        articles: [],

        initialize: function () {
            const view = this;

            if (!this.pageManager.flag('smarterLivingRec')) {
                return;
            }

            this.$el = $('.nythpSmarterLiving');
            this.setupImpressionTracking = _.once(this._setupImpressionTracking);
            $.ajax(
                {
                    url: 'https://rec.api.nytimes.com/svc/recommendations/v4/block/home-living.json?hydration=1&limit=2',
                    xhrFields: {
                        withCredentials: true
                    }
                })
                .done(function(data) {
                    view.setupImpressionTracking();
                    _.each(data.assets, function(item) {
                        view.articles.push(item.asset.data.url);
                        // Fallback to headline if no promo_headline
                        item.asset.data.promo_headline = item.asset.data.promo_headline || item.asset.data.headline
                    });
                    // iterate over the existing articles
                    view.$el.find('article').each(function (index) {
                        // replace with articles from rec service
$(this).replaceWith(view.template(data.assets[index].asset));
                    });
                })
                .always(function() {
                    // unhide articles
                    view.$el.css('display', 'block');
                });
        },

        _setupImpressionTracking: function () {
            if (this.pageManager.isComponentVisible(this.$el)) {
                this.recordTrackingImpression();
            } else {
                this.subscribe('nyt:page-scroll', this.handleScroll);
            }
        },

        handleArticleLinkClick: function (ev) {
            const view = this;
            const $el = $(ev.currentTarget);
            var href = this.trackingAppendParams($el.attr('href'), {
                'action': 'click',
                'pgtype': 'Homepage',
                'clickSource': 'story-heading',
                'module': 'smarter-living',
                'region': 'second-column-region',
                'contentCollection': 'smarter-living',
                'mData': $.param({
                    articles: view.articles
                }),
            });

            $el.attr('href', href);
        },

        handleScroll: function () {
            if (this.pageManager.isComponentVisible(this.$el)) {
                this.recordTrackingImpression();
                this.stopSubscribing('nyt:page-scroll');
            }
        },

        recordTrackingImpression: function () {
            const view = this;
            this.trackingTriggerImpression('Impression', {
                'module': 'smarter-living',
                'pgtype': 'Homepage',
                'region': 'second-column-region',
                'action': 'impression',
                'proxyEventType': 'impression',
                'timestamp': new Date().getTime(),
                'mData': {
                    articles: view.articles
                },
            });
        },

    });

    new SmarterLiving();
  });
});