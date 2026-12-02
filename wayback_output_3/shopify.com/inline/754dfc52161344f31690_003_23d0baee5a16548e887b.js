analytics.ready(function() {
      analytics.track('monorail://marketing_page_event/2.0', {
        user_token: analytics.trekkie.defaultAttributes.uniqToken,
        session_token: analytics.trekkie.defaultAttributes.visitToken,
        pageview_id: analytics.trekkie.defaultAttributes.microSessionId,
        page_url: window.location.href,
        project: 'brochure2',
        event_category: 'brochureExperiment',
      });
    });