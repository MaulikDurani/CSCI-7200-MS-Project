require(['foundation/main'], function (main) {
  require([
    'jquery/nyt',
    'underscore/nyt',
    'foundation/models/user-data',
    'foundation/views/base-view',
    'shared/sharetools/instances/cross-platform-save'
    ],
    function ($, _, userData, BaseView, xps) {
        var MyStoriesView = BaseView.extend({

            totalSavedItems: null,

            events: {
              'click a': 'handleLinkClick'
            },

            initialize: function () {
                this.$el = $('#my-stories');

                this.collection = xps;
            },

            handleUserReady: function () {
              var variant;
              var hasAbra = window.NYTD && window.NYTD.Abra && window.NYTD.Abra('www-readinglist-test-1');
              variant = hasAbra && window.NYTD.Abra('www-readinglist-test-1') === 'variant';
/*                variant = true; */

              if (userData.isLoggedIn() && variant) {
                this.subscribe(this.collection, 'nyt:xps-articles-loaded', this.articlesLoaded);

                this.loadArticles();
              }
            },

            loadArticles: function () {
              this.collection.getSavedArticles();
            },

            articlesLoaded: function () {
              this.totalSavedItems = this.collection.totalCount;

              if (this.totalSavedItems > 0) {
                this.populateStoryList();
              } else {
                this.renderOnboarding();
              }

              this.trackingTriggerImpression('readinglist-impression', {
                'module': 'readinglist',
                'pgtype': 'Homepage',
                'region': 'c-column-middle-span-region',
                'action': 'impression',
                'version': this.totalSavedItems.toString(),
                'proxyEventType': 'impression',
                'timestamp': new Date().getTime()
              });
              this.$el.removeClass('disabled');
            },

            populateStoryList: function () {
              var i, article, headline, href, imgSrc, addedAt, $li;
              var renderableStories = this.collection.select(function (item) { return item.get('Data'); });
              var storiesToRender = renderableStories.length >= 3 ? 3 : renderableStories.length;

              this.$el.find('.footer .trending-link').addClass('hidden');
              this.$el.find('.story-count a').html(this.totalSavedItems);
              this.$el.find('.stories-container').append('<ol class="stories"></ol>');
              for (i = 0; i < storiesToRender; i++) {
                article = renderableStories[i];
                if (!article) {
                  continue;
                }

                headline = article.get('Data').Headline;
                href = article.get('URL');
                imgSrc = article.get('Data').ImageCrops['ThumbLarge'];
                addedAt = new Date(article.get('CreatedDate'));

                $li = $('<li class="story-container"></li>');
                $li.append('<article class="story"><div class="story-body"><h3 class="headline"><a href="'+href+'">'+headline+'</a></h3><div class="freshness">'+this.formattedAddedAtString(addedAt)+'</div></div></article>');
                if (imgSrc.length > 0) {
                  $li.find('article').append('<figure class="thumbnail"><img src="'+imgSrc+'"></figure>');
                }
                this.$el.find('ol').append($li);
              }
            },

            renderOnboarding: function () {
              this.$el.find('.footer .reading-list-link').addClass('hidden');
              this.$el.find('.stories-container').append('<div class="onboarding-message">Your Reading List is empty.</div>');
              this.$el.find('.story-count a').html(this.totalSavedItems);
            },

            handleLinkClick: function (ev) {
              var href;
              var $el = $(ev.currentTarget);

              href = this.trackingAppendParams($el.attr('href'), {
                'action': 'click',
                'pgtype': 'Homepage',
                'module': 'readinglist',
                'version': 'readinglist',
                'region': 'c-column-middle-span-region'
              });

              $el.attr('href', href);
            },

            formattedAddedAtString: function (date) {
              var addedAtString = 'Added ';
              var today = new Date();

              if (date.getDate() == today.getDate() && date.getMonth() == today.getMonth() && date.getFullYear() == today.getFullYear()) {
                addedAtString += 'today';
              } else {
                addedAtString += this.dateHelper.getMonthShortName(date.getMonth())+' '+date.getDate()+', '+date.getFullYear();
              }

              return addedAtString;
            }

        });

        new MyStoriesView();
    });
});