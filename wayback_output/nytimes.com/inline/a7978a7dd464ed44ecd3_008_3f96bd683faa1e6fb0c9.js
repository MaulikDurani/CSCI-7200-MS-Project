require(['foundation/main'], function(main) {
  require(['jquery/nyt', 'underscore/nyt', 'foundation/models/user-data', 'foundation/tracking/tracking-mixin', 'foundation/views/page-manager'],
    function ($, _, userData, trackingMixin, pageManager) {
        var signupPromo = {
       
            taglines: {
                'promo1': 'Journalism that matters.<span style="white-space: nowrap"> More essential than ever.<span>',
                'promo2': 'Independent journalism. <span style="white-space: nowrap">More essential than ever.</span>',
                'promo3': 'Real reporting. Real news.',
                'promo4': 'Independent. Trusted. Real.',
                'promo5': 'Real journalism. <span style="white-space: nowrap">Like nowhere else.</span>'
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

                this.link = 'http://www.nytimes.com/DesktopHome';

                if (this.pageManager.flag('signupFavor')) {
                    this.switchText();
                }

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
console.log("abra "+ typeof window.NYTD.Abra('www-signup-favor-test'));

                if (window.NYTD.Abra('www-signup-favor-test') == 5) {
                  return;
                }

                // if user is not already subscribed, show the element              
                if (userData &&
                    !userData.isHomeDeliverySubscriber() &&
                    !userData.isWebSubscriber() && 
                    !userData.isMobileSubscriber() &&
                    !userData.isTabletSubscriber()) {
                    this.switchText();
                    this.$el.removeClass('hidden');
                    if (this.$el.closest('.column').hasClass('ab-column')){
                        this.$el.addClass('top-border'); 
                    } else if (this.$el.closest('.column').hasClass('b-column')) {
                        this.$el.addClass('bottom-border'); 
                    }
                    if (!$('html').hasClass('geo-country-US')) {
                        this.link = 'http://www.nytimes.com/DesktopHomeINYT';
                        $(".subscribe-link").attr("href", "http://www.nytimes.com/DesktopHomeINYT")
                    }
                    this.trackImpression();
                }

            },

            switchText: function () {
                var hasAbra = false;

                hasAbra = window.NYTD && window.NYTD.Abra && window.NYTD.Abra('www-signup-favor-test');
                // check if this is part of an AB test
                if (hasAbra) {
                    switch (window.NYTD.Abra('www-signup-favor-test')) {
                        case '0':
                            this.$el.find('.tagline').html(this.taglines['promo1']);
                            this.version = 'promo1';
                            break;
                        case '1':
                            this.$el.find('.tagline').html(this.taglines['promo2']);
                            this.version = 'promo2';
                            break;
                        case '2':
                            this.$el.find('.tagline').html(this.taglines['promo3']);
                            this.version = 'promo3';
                            break;
                        case '3':
                            this.$el.find('.tagline').html(this.taglines['promo4']);
                            this.version = 'promo4';
                            break;
                        case '4':
                            this.$el.find('.tagline').html(this.taglines['promo5']);
                            this.version = 'promo5';
                            break;
                        // case 5 is BAU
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
        signupPromo.initialize();


    });
});