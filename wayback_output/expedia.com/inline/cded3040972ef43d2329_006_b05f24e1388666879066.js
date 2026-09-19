$LAB
.queueScript("/minify/homepage-modules.siteid_1.langid-1033true0v2-min-3960452902.js?v=release-2016-01-r2-1255-1508849-1")
    .queueWait(function(){
        Typeahead.init(new corewizard.config(typeaheadConfig));
        corewizard.core.initCal();
      feefo.getRatings();


        if (recentlyViewed.config) recentlyViewed.init();
        startLocalFavouritesModule();

        corewizard.core.reloadWizard();
        $('#search-button').removeClass('visuallyhidden');
        urgency.init(corewizard.core.model);
        topdest.init();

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

            if (isExperimentEnabled('8802')
            	 && corewizard.core.model.get('tab') == "opensearch") {
              	corewizard.core.$wizardFormWrapper.find('input').each(function(index, element) {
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
.queueScript("/minify/tealeaf-bundle-min-1608561615.js?v=release-2016-01-r2-1255-1508849-1")

.queueScript("/minify/exp.core.channeltracking.exp-min-511167340.js?v=release-2016-01-r2-1255-1508849-1")
    $LAB
.queueScript("/minify/exitwindowConnector-min-398019400.js?v=release-2016-01-r2-1255-1508849-1")