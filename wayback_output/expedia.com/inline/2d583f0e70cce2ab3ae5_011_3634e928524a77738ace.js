require(['uitk'], function () {
                    uitk.subscribe('corewizard.wizardInitialized', function () {
                        corewizard.memberpricingconf = corewizard.memberpricingconf || {};
                        corewizard.memberpricingconf.wizardinitialized = true;
                        uitk.publish('corewizard.memberpricing.initialized');
                    });
                });

                require(['dctk/dctk'], function () {
                    $LAB
.script("//a.travel-assets.com/bundles/expweb/loyalty/experimentRecorder-3d2788c1b39e9f80548c8cb00ebea3d2-min.js").script("//a.travel-assets.com/bundles/expweb/loyalty/recordpwpbanner-2bbc95ec3b00e344f1c05a098b47787c-min.js").script("//a.travel-assets.com/bundles/expweb/storefront/templates-96b2248ad37c78d28f1e7767ffffe07e-min.js").script("//a.travel-assets.com/bundles/expweb/loyalty/memberpricingwizardmessage-383a81655b1f6e164acc30f6af2f7804-min.js")                            .wait(function() {
                                require(["loyalty.record.pwpbanner"], function (experiment) {
                                    experiment.recordIfApplicable();
                                });
                                require(["loyalty.record.corewizard.memberpricing"], function (experiment) {
                                    experiment.init();
                                });
                                require(["loyalty.record.memberpricing.banner"], function (experiment) {
                                    experiment.init();
                                });
                            });
                });