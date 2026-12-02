require(['foundation/main'], function (main) {
  require([
    'underscore/nyt',
    'jquery/nyt',
    'foundation/views/base-view'
    ],
    function (_, $, BaseView) {
    var SignatureJournalism = BaseView.extend({

        events: {
            'click article a': 'handleArticleLinkClick'
        },

        articles: [],

        initialize: function () {
            const view = this;

            this.$el = $('.nythpSignatureJournalism');
            this.setupImpressionTracking = _.once(this._setupImpressionTracking);
            $.ajax(
                {
                    url: 'https://rec.api.nytimes.com/svc/recommendations/v4/block/signature-journalism.json?hydration=1&limit=8',
                    xhrFields: {
                        withCredentials: true
                    }
                })
                .done(function(data) {
                    var homeStories = $('.story').map(function() {
                      return $(this).data('story-id');
                    });
                    var dedupeCandidates = data.assets.filter(function(a) {
                      return homeStories.get().indexOf(a.asset.id) == -1;
                    });
                    view.setupImpressionTracking();
                    _.each(dedupeCandidates, function(item) {
                        var url = item.asset.data.url;
                        view.articles.push(url);
                    });
                    // iterate over the existing articles
                    view.$el.find('article').each(function (index) {
                        // replace with articles from rec service
            var template = function(asset) {
                                var headline = asset.data.headline;
                                var summary = asset.data.summary;
                                if (asset.data.promo_headline.length) {
                                  headline = asset.data.promo_headline;
                                }
                                if (asset.data.promo_summary.length) {
                                  summary = asset.data.promo_summary;
                                }
                                var thumb = asset.data.promotional_media.image.image_crops.thumbStandard.url ? ('<div class="thumb"><a href=' + asset.data.url + '><img src="' + asset.data.promotional_media.image.image_crops.thumbStandard.url + '" alt=""></a></div>') : '';
                            return '<article class="story theme-summary" id="topnews-' + asset.id + '" data-story-id="'
                                    + asset.id + '" data-collection-renderstyle="HpSumSmallMediaHigh"><h2 class="story-heading"><a href="' + asset.data.url + '">' + headline + '</a></h2>' + thumb + '<p class="byline">' + asset.data.byline + '</p><p class="summary">' + summary + '</p></article>'
                        };                        $(this).replaceWith(template(dedupeCandidates[index].asset));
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
                'module': 'signature-journalism',
                'region': 'second-column-region',
                'contentCollection': 'signature-journalism',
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
                'module': 'signature-journalism',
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

    new SignatureJournalism();
  });
});