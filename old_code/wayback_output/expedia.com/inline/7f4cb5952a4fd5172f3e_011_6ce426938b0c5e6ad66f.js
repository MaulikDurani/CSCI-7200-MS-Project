require(['dctk/dctk'], function () {
                    $LAB
.script("//a.travel-assets.com/bundles/expweb/loyalty/experimentRecorder-3d2788c1b39e9f80548c8cb00ebea3d2-min.js").script("//a.travel-assets.com/bundles/expweb/loyalty/recordpwpbanner-2bbc95ec3b00e344f1c05a098b47787c-min.js")                            .wait(function() {
                                require(["loyalty.record.pwpbanner"], function (experiment) {
                                    experiment.recordIfApplicable();
                                });
                            });
                });