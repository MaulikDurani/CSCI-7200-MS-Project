require(['foundation/main'], function (main) {
  require([
    'jquery/nyt',
    'underscore/nyt',
    'foundation/models/user-data',
    'foundation/views/base-view',
    'shared/sharetools/instances/cross-platform-save'
    ],
    function ($, _, userData, BaseView, ReadingList) {
        var ReadLaterModuleView = BaseView.extend({

          events: {
            'click button': 'handleButtonClick',
            'click .user-action-text a': 'handleUserActionLinkClick'
          },

          articleSaved: null,

          articleUrl: null,

          savedUserActionText: 'This story has been added to your <a href="/saved">Reading List</a>.',

          unsavedUserActionText: 'Save this story to read later on any device.',

          variant: null,

          initialize: function () {
            this.$el = $('#read-later-module');
            this.setupImpressionTracking = _.once(this._setupImpressionTracking);
            this.articleUrl = this.$el.data('save-url');
            this.readingTimeString = this.$el.data('reading-time');
            this.savedItemsCollection = ReadingList;
          },

          handleUserReady: function () {
            var $hpCollection, collectionLinks;
            var hasAbra = window.NYTD && window.NYTD.Abra;

            if (hasAbra) {
              window.NYTD.Abra.reportExposure('www-readlater-test-1');
              this.variant = window.NYTD.Abra('www-readlater-test-1');
            } else {
              this.variant = 'control';
            }

            if (!this.articleUrl) {
              // mis-configured module without a url; can't render anything
              return;
            }

            // search closest collection for articleUrl
            //   return if it's not found
            $hpCollection = this.$el.closest('.collection');
            collectionLinks = $hpCollection.find('a').map(function (i,anchor) {
              return anchor.getAttribute('href');
            });

            if (!_.contains(collectionLinks, this.articleUrl)) {
              return;
            }

            if (this.variant !== 'variant2') {
              return;
            }

            this.configureModule();
          },

          configureModule: function () {
            if (userData.isLoggedIn()) {
              this.subscribe('nyt:xps-article-status', this.articleStatusUpdated); // subscribe to a broadcast message, not one triggered on the collection

              this.savedItemsCollection.getArticlesStatus(this.articleUrl);
            } else {
              this.$el.removeClass('disabled');
              this.setupImpressionTracking();
            }
          },

          articleStatusUpdated: function (articleSaved, articleUrl) {
            if (this.articleUrl !== articleUrl) {
              return;
            }

            this.articleSaved = articleSaved;
            this.setupImpressionTracking();
            this.render();
          },

          handleUserActionLinkClick: function (ev) {
            var href;
            var $el = $(ev.currentTarget);

            href = this.trackingAppendParams($el.attr('href'), {
              'action': 'click',
              'pgtype': 'Homepage',
              'clickSource': 'story-heading',
              'module': 'b-lede-package-region',
              'version': 'long-form-save-test',
              'region': 'top-news'
            });

            $el.attr('href', href);
          },

          handleButtonClick: function (e) {
            var eventName;

            if (userData.isLoggedIn()) {
              this.$el.find('.button').prop('disabled', true);
              if (this.articleSaved) {
                eventName = 'remove-article';
              } else {
                eventName = 'save-article';
              }
              this.recordTrackingInteraction(eventName, this.articleUrl);
              this.toggleSaveState();
            } else {
              e.stopPropagation();
              this.recordTrackingInteraction('save-to-login', this.articleUrl);
              this.broadcast('nyt:loginmodal-open', {modalTitle: 'Log in to Save', moduleName: 'Save'});
            }
          },

          toggleSaveState: function () {
            if (this.articleSaved) {
              this.savedItemsCollection.removeSavedArticle(this.articleUrl);
            } else {
              this.savedItemsCollection.save(this.articleUrl);
            }
          },

          render: function () {
            if (this.articleSaved) {
              this.$el.find('.button').addClass('saved').removeClass('unsaved').prop('disabled', false);
              this.$el.find('.user-action-text').html(this.savedUserActionText);
              this.$el.find('.button .label').text('Saved');
            } else {
              this.$el.find('.button').addClass('unsaved').removeClass('saved').prop('disabled', false);
              this.$el.find('.user-action-text').html(this.unsavedUserActionText);
              this.$el.find('.button .label').text('Save');
            }

            this.$el.removeClass('disabled');

            return this;
          },

          _setupImpressionTracking: function () {
            if (this.pageManager.isComponentVisible(this.$el)) {
              this.recordTrackingImpression();
            } else {
              this.subscribe('nyt:page-scroll', this.handleScroll);
            }
          },

          handleScroll: function () {
            if (this.pageManager.isComponentVisible(this.$el)) {
              this.recordTrackingImpression();
              this.stopSubscribing('nyt:page-scroll');
            }
          },

          recordTrackingImpression: function () {
            this.trackingTriggerImpression('Impression', {
              'module': 'long-form-save-test',
              'pgtype': 'Homepage',
              'action': 'impression',
              'version': this.variant,
              'proxyEventType': 'impression',
              'timestamp': new Date().getTime()
            });
          },

          recordTrackingInteraction: function (eventName, url) {
            this.trackingTrigger(eventName, {
              'module': 'long-form-save-test',
              'pgtype': 'Homepage',
              'eventName': eventName,
              'action': 'click',
              'version': url,
              'proxyEventType': 'click',
              'timestamp': new Date().getTime()
            });
          }
        });

        new ReadLaterModuleView();
    });
});