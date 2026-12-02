require(['uitk'], function () {
              uitk.subscribe('corewizard.wizardInitialized', function () {
                  corewizard.memberpricingconf = corewizard.memberpricingconf || {};
                  corewizard.memberpricingconf.wizardinitialized = true;
                  uitk.publish('corewizard.memberpricing.initialized');
              });
          });

          require(['dctk/dctk'], function () {
              $LAB
.script("//a.travel-assets.com/bundles/expweb/loyalty/experimentRecorder-185f9105dde3652702ab4fcef8ce9824-min.js").script("//a.travel-assets.com/bundles/expweb/loyalty/recordpwpbanner-0e2da7b5a99e13256d9187bc00795cf0-min.js").script("//a.travel-assets.com/bundles/expweb/storefront/templates-8e6cde1310b67bced57e3be860950f65-min.js").script("//a.travel-assets.com/bundles/expweb/loyalty/memberpricingwizardmessage-72aeeced3da6f4adc5cd690c1b3267d5-min.js")                .wait(function() {
                    if (typeof window.require === "function") {
                        require(["loyalty.record.pwpbanner"], function (experiment) {
                            experiment.recordIfApplicable();
                        });
                        require(["loyalty.record.corewizard.memberpricing"], function (experiment) {
                            experiment.init();
                        });
                        require(["loyalty.record.memberpricing.banner"], function (experiment) {
                            experiment.init();
                        });
                    }
                });
          });