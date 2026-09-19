$LAB
.queueScript("/minify/homepage-modules.siteid_1.langid-10330v2-min-2376667359.js?v=release-2016-12-r2-4941-1722035-1")
    .queueWait(function(){
        Typeahead.init(new corewizard.config(typeaheadConfig));
        corewizard.core.initCal();
      feefo.getRatings();



        startLocalFavouritesModule();

        corewizard.core.reloadWizard();
        $('#search-button').removeClass('visuallyhidden');
        urgency.init(corewizard.core.model);
        topdest.init();

							recentlyViewed.init();


        $('#new-homepage-search-wizard').on(uitk.clickEvent, 'button[type=submit]', function(e) {
            e.preventDefault();

            function applyStateChangeToField(state, $field) {
              var values = getWizardActionValues($field);
              var properties = $field.attr('data-wizard-action');
              _.each(values, function(value, i) {
                var re = new RegExp('\\$value' + (i + 1), 'g');
                properties = properties.replace(re, value);
              });
              state.set(JSON.parse(properties));
            }
            function getWizardActionValues($field) {
              if ($field.attr('type') == 'checkbox') {
                return [$field.is(':checked').toString()];
              }
              else if ($field.val()) {
                return $field.val().split(':');
              }
              else {
                return [''];
              }
            }

            function isExperimentEnabled(id) {
              return typeof corewizard.masterconfig !== 'undefined'
                && typeof corewizard.masterconfig.abacus !== 'undefined'
                && typeof corewizard.masterconfig.abacus[id] !== 'undefined'
                && corewizard.masterconfig.abacus[id] !== '0';
            }

            if (isExperimentEnabled('8802') && corewizard.core.model.get('tab') == "opensearch") {
              	corewizard.core.$wizardFormWrapper.find('input')
                  .each(function(index, element) {
                    applyStateChangeToField(corewizard.core.state,$(element));
                  });
            }

            corewizard.core.submit();
        });

        $(function() {
            corewizard.applyCarouselOmniture();
        });
    })
    $LAB
.queueScript("/minify/tealeaf-bundle-min-1240331815.js?v=release-2016-12-r2-4941-1722035-1")

.queueScript("/minify/exp.core.channeltracking.exp-min-2008806645.js?v=release-2016-12-r2-4941-1722035-1")