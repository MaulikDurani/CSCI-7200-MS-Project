var isLeagueHubPage = LHB.hasOwnProperty('params') && LHB.params.leagueId ? true : false;
        if (isLeagueHubPage) {
            $('[data-lp-reg], [data-lp-signin-nav], [data-lp-reg-promo]').unbind('click.abtest').bind('click.abtest', function () {
                trackEvent('League Hub', { page: window.location.pathname, action: 'Get Started'});
            });
        }