require(['foundation/main'], function(main) {
    require(['jquery/nyt', 'underscore/nyt', 'foundation/models/user-data', 'foundation/tracking/tracking-mixin', 'foundation/views/page-manager', 'foundation/hosts'],
    function ($, _, userData, trackingMixin, pageManager, hosts) {
      var signupPromo = {
       
        taglines: {
          'promo1': '<span style="white-space: nowrap">Journalism that matters.</span><br /><span style="white-space: nowrap"> More essential than ever.</span>',
          'promo2': '<span style="white-space: nowrap">Independent journalism.</span><br /><span style="white-space: nowrap">More essential than ever.</span>',
          'promo3': 'Real reporting. Real news.',
          'promo4': 'Independent. Trusted. Real.',
          'promo5': 'Real journalism. <span style="white-space: nowrap">Like nowhere else.</span>',
          'promo6': 'Truth is hard to find.<br /><span style="white-space: nowrap; font-size: 1.25rem;">But easier with 1,000+ journalists looking.</span>'
        },

        /**
         * Initialization called when instantiating the view
         *
         * @method initialize
         **/
        initialize: function () {
          this.$el = $('#signup-favor');
          $(document).on('click', "#g-graphic.sub-promo-click", function(e){                    
            if (e) {
                e.preventDefault();
            }
            signupPromo.handleClick();
          });

          this.version = 'promo1';

          userData.ready(function() {
            signupPromo.handleUserReady();
          });

          this.link = 'https://www.nytimes.com/DesktopHome';

        },


        trackImpression: function() {
            
          setTimeout(function() {
            signupPromo.tracking.trackingTriggerRaw(
              signupPromo.version,
              {
                module: 'election-sub-desktop-home',
                action: 'impression'
              },
              'impression'
           );
          }, 1000);
            
        },



        handleUserReady: function () {

          var view = this;
          console.log("abra "+ window.NYTD.Abra('www-signup-favor-test-v4'));

          if (window.NYTD.Abra('www-signup-favor-test-v4') == 'control') {
            return;
          }

                    
          if (userData) {

            if (!userData.isHomeDeliverySubscriber() &&
              !userData.isWebSubscriber() && 
              !userData.isMobileSubscriber() &&
              !userData.isTabletSubscriber()) {
              if (!$('html').hasClass('geo-country-US')) {
                  this.link = 'https://www.nytimes.com/DesktopHomeINYT';
                  this.$el.find(".subscribe-link").attr("href", "http://www.nytimes.com/DesktopHomeINYT")
              }
              this.switchText();
            } else {
              this.$el.find('.tagline').html('<span class="no-break support">Support the mission of The Times.</span>');
              this.$el.find('.subscribe').html('Sponsor a student subscription today.');
              this.version = 'studentSponsor';
              this.link = 'https://www.nytimes.com/NativeSponsor';
              this.$el.find('.subscribe-link').attr('href', 'https://www.nytimes.com/NativeSponsor');
            }

            // if user is not already subscribed, show the element    
            this.$el.removeClass('hidden');
            this.trackImpression();
            if (this.$el.closest('.column').hasClass('ab-column')){
              this.$el.addClass('top-border'); 
            } else if (this.$el.closest('.column').hasClass('b-column')) {
              this.$el.addClass('top-border').addClass('bottom-border');
            }

          }

        },
            
        switchText: function () {
          var hasAbra = false;

          hasAbra = window.NYTD && window.NYTD.Abra && window.NYTD.Abra('www-signup-favor-test-v4');
          // check if this is part of an AB test
          if (hasAbra) {
            switch (window.NYTD.Abra('www-signup-favor-test-v4')) {                      
              case '1':
                this.$el.find('.tagline').html(this.taglines['promo1']);
                this.version = 'promo1';
                break;
              case '2':
                this.$el.find('.tagline').html(this.taglines['promo2']);
                this.version = 'promo2';
                break;
              case '3':
                this.$el.find('.tagline').html(this.taglines['promo3']);
                this.version = 'promo3';
                break;
              case '4':
                this.$el.find('.tagline').html(this.taglines['promo4']);
                this.version = 'promo4';
                break;
              case '5':
                this.$el.find('.tagline').html(this.taglines['promo5']);
                this.version = 'promo5';
                break;
              case '6':
                this.$el.find('.tagline').html(this.taglines['promo6']);
                this.version = 'promo6';
                break;
            }
          }
        },

        handleClick: function (e) {

          if (e) {
            e.preventDefault();
          }

          this.tracking.trackingTriggerRaw(
            this.version,
            {
                module: 'election-sub-desktop-home',
                action: 'click',
                eventName: 'sign-up'
            },
            'interaction'
          );

          setTimeout(function() {
            window.location.href = signupPromo.link;
          }, 300);
                  
        },
      };

    signupPromo.tracking = trackingMixin;
    signupPromo.pageManager = pageManager;
    signupPromo.hosts = hosts;
    signupPromo.initialize();
  });
});