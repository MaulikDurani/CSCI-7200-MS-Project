const isCachedHtmlSiteExperienceReplacement = overrideSiteExperience !== '{{__INJECTED_SITE_EXPERIENCE__}}';
    const isCachedHtmlApproximateLocationReplacement = overrideApproximateLocation !== '{{__INJECTED_APPROXIMATE_LOCATION__}}';

    const rootState = window.__remixContext?.state?.loaderData?.root;
    const currentSiteExperience = rootState?.siteExperience;
    const currentApproximateLocation = rootState?.approximateLocation;

    if (isCachedHtmlSiteExperienceReplacement && !!rootState) {
      window.__remixContext.state.loaderData.root.siteExperience = overrideSiteExperience;
    }

    if (isCachedHtmlApproximateLocationReplacement && !!rootState) {
      window.__remixContext.state.loaderData.root.approximateLocation = overrideApproximateLocation;
    }

    const waitForNewRelic = () => {
      return new Promise((resolve) => {
        const checkForNewRelic = () => {
          if (window.newrelic) {
            resolve(window.newrelic);
          } else {
            requestAnimationFrame(checkForNewRelic);
          }
        };

        checkForNewRelic();
      });
    };

    waitForNewRelic().then((newrelic) => {
      if (newrelic && (isCachedHtmlSiteExperienceReplacement || isCachedHtmlApproximateLocationReplacement)) {
        const siteExperienceCacheReplacementObject = {
          cachedSiteExperience: currentSiteExperience,
          cachedApproximateLocation: currentApproximateLocation,
          newSiteExperience: overrideSiteExperience,
          newApproximateLocation: overrideApproximateLocation,
        }

        if (window.ENV !== 'production') {
          console.debug('Replaced cached html site experience and approximate location', siteExperienceCacheReplacementObject);
        }

        newrelic.addPageAction('siteExperienceCacheReplacement', siteExperienceCacheReplacementObject);
      }
    });