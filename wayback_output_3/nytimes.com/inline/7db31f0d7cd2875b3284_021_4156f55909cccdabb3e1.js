require(['foundation/main'], function() {
  require(['homepage/main', 'https://int.nyt.com/apps/portals/assets/portal/app-9b87a282ac058d3b7861a4ccac6194ea.js'
], function() {
    require(['portal/app'], function(Portal) {

      var opts = {
        env: 'production_published',
        matchHeight: {
          match: '.span-ab-layout.layout > .ab-column',
          container: '.c-column.column',
          maxHeight: 2000
        }
      }

      if (window.location.search.indexOf('portal_variant=watchingNoScroll') !== -1) {
        opts.variation = 'simple';
        opts.poll = false;
        opts.limit = 20;
      }

      var watching = Portal.create('#nytint-hp-watching', opts);
    });
  });
});