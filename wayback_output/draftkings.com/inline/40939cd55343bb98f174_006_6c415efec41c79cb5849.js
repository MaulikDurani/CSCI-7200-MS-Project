var vs = {
        overridenMobileDevice: false,
        pusherKey: '3f6baac53b2747c2588c',
        pusherWsHost: 'ws-draftkings.pusher.com',
        pusherHttpHost: 'sockjs-draftkings.pusher.com',
        channelSuffix: '',
        
        abacusChannelPrefix: "",
        pusherEnabled: true,
        pusherClientLogging: false,
        pusherInitialDelay: 200,
        pusherToppsChannelEnable: true,
        loadTimeoutMs: 3000,
        recaptchaSiteKey: '6Lfq3A0TAAAAAHdhp5VB82yKBp-gmi6R-fRvwHZN',
        enableCaptcha: 'True' === 'True',
        userName: '',
        userKey: '',
        userId: null,
		useGoogleAdManagerAds: 'True' === 'True',
		googleAdManagerNetworkId: '21717748068',
        iv: false,
        scoreserver: false,
        tmxProfilingEnabled: true,
        tmxServer: 'https://tmximg.draftkings.com/',
        cacheBuster: 1746,
        cookieDomain: '.draftkings.com',
        restrictedStates: [{"StateAbbreviation":"AZ","StateId":4,"IsRestricted":false,"IsPayPalRestricted":true,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":true,"IsoRegionCode":"US-AZ","CountryId":1,"Name":"Arizona","IsInTerms":true},{"StateAbbreviation":"DE","StateId":10,"IsRestricted":false,"IsPayPalRestricted":false,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":false,"IsoRegionCode":"US-DE","CountryId":1,"Name":"Delaware","IsInTerms":true},{"StateAbbreviation":"HI","StateId":15,"IsRestricted":false,"IsPayPalRestricted":true,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":true,"IsoRegionCode":"US-HI","CountryId":1,"Name":"Hawaii","IsInTerms":true},{"StateAbbreviation":"ID","StateId":16,"IsRestricted":false,"IsPayPalRestricted":false,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":false,"IsoRegionCode":"US-ID","CountryId":1,"Name":"Idaho","IsInTerms":true},{"StateAbbreviation":"LA","StateId":22,"IsRestricted":false,"IsPayPalRestricted":true,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":true,"IsoRegionCode":"US-LA","CountryId":1,"Name":"Louisiana","IsInTerms":true},{"StateAbbreviation":"MT","StateId":30,"IsRestricted":false,"IsPayPalRestricted":true,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":true,"IsoRegionCode":"US-MT","CountryId":1,"Name":"Montana","IsInTerms":true},{"StateAbbreviation":"NV","StateId":32,"IsRestricted":false,"IsPayPalRestricted":true,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":true,"IsoRegionCode":"US-NV","CountryId":1,"Name":"Nevada","IsInTerms":true},{"StateAbbreviation":"WA","StateId":53,"IsRestricted":false,"IsPayPalRestricted":true,"IsCreditCardRestricted":false,"IsRegistrationRestricted":false,"IsAddressRestricted":true,"IsoRegionCode":"US-WA","CountryId":1,"Name":"Washington","IsInTerms":true}],
        locale: {"US":true,"UK":false,"LocaleId":1,"AmericanFootballName":"Football","SoccerName":"Soccer","SoccerAbbreviation":"SOC","GolfName":"PGA","CurrencySymbol":"$","MaxDepositBonus":600,"UserLanguage":"en-US"},
        geoComplyMaxRetries: 350,
        geoComplyClientMaxRetries: 10,
        userVerifiedDeposit: false,
        isUserIdentityVerified: true,
        forceUserToVerify: true,
        forceUserToVerifyOnDeposit: true,
        forceUserToVerifyOnEntry: true,
        forceUserToVerifyOnWithdraw: true,
        spinodalJSHost: 'https://d9sojbwwxq62r.cloudfront.net/dkjs',
        playerImageBaseUrl: 'https://dkn.gs/playerimages/',
        usSiteUrl: 'www.draftkings.com',
        ukSiteUrl: 'www.draftkings.co.uk',
        geoComplySuppressLoad: false,
        locationCaptureSuppressLoad: false,
        geoTokenMinRefreshMs: 3000,
        geoComplyTimeoutMs: 15000,
        geolocationLowAccuracyTimeout: 5000,
        geolocationHighAccuracyTimeout: 5000,
        geolocationHighAccuracyEnabled: false,
        useUpdatedGameSetFilters: false,
        showFacebookLogin: true,
        formatSportDisplayName: function(sport) {
            // maps the sport.cs enum descriptions to their display names
            var sportDisplayNames = {
                        
                             "NFL" : "NFL",
                        
                        
                             "MLB" : "MLB",
                        
                        
                             "NHL" : "NHL",
                        
                        
                             "NBA" : "NBA",
                        
                        
                             "CFB" : "CFB",
                        
                        
                             "CBB" : "CBB",
                        
                        
                             "PGA" : "GOLF",
                        
                        
                             "SOCC" : "SOC",
                        
                        
                             "MMA" : "MMA",
                        
                        
                             "NAS" : "NAS",
                        
                        
                             "LOL" : "LOL",
                        
                        
                             "SOC" : "SOC",
                        
                        
                             "GOLF" : "GOLF",
                        
                        
                             "CFL" : "CFL",
                        
                        
                             "EL" : "EL",
                        
                        
                             "TEN" : "TEN",
                        
                        
                             "AFL" : "AFL",
                        
                        
                             "XFL" : "XFL",
                        

            };

            return sportDisplayNames[sport.toUpperCase()];
        },
        
		isMobile: false,
        useUserKeyAsBrazeExternalId: true,
        brazeAppIdentifier: '28eefbae-1976-4817-bed3-fdc2de3d28dc'
    };

    
    window.mvcVars = window.mvcVars || {};
    window.mvcVars.meta = window.mvcVars.meta || {};
    window.mvcVars.meta.controller = 'Home';
    window.mvcVars.meta.action = 'Index';
    

    window.mvcVars.avatarUrl = 'UserProfile';
    window.mvcVars.emp = false;

    window.mvcVars.killswitches = window.mvcVars.killswitches || {};
    window.mvcVars.killswitches.useDKVerification = true;
    if (window.location && window.location.host && window.location.host.indexOf('.co.uk') != -1) {
        window.mvcVars.siteUrl = 'www.draftkings.co.uk';
        window.mvcVars.apiHost = 'api.draftkings.co.uk';
        window.mvcVars.secureApiHost = 'secure.draftkings.co.uk';
    }
    else {
        window.mvcVars.siteUrl = 'www.draftkings.com';
        window.mvcVars.apiHost = 'api.draftkings.com';
        window.mvcVars.secureApiHost = 'secure.draftkings.com';
    }
    
    window.mvcVars.siteRegionConfig = {"code":"us","showCookieOverlay":false,"allowPromoCode":true,"reverseDOBInput":false,"showTermsOfAgreement":true,"checkTermsOfAgreement":false,"showEmailRegistration":false,"checkEmailRegistration":true,"termsUrl":"{DRAFTKINGS_HOST}/terms-of-use","privacyPolicyUrl":"{DRAFTKINGS_HOST}/help/privacy/us","showMyContestsTopAd":true,"showMyContestsBottomAd":true,"showOnlyDepositUserLimits":false,"displayAccountTimeoutSection":false,"displayBlockedStatesDisclaimerCopy":true,"zenDeskFaqIds":[204100047,204098668,204098648,204098708,204100147,204100167,204186068,204100207,204098788,204100127,115001726648],"footerSports":[{"name":"Fantasy Football","url":"{DRAFTKINGS_HOST}/fantasy-football"},{"name":"Fantasy Basketball","url":"{DRAFTKINGS_HOST}/fantasy-basketball"},{"name":"Fantasy Baseball","url":"{DRAFTKINGS_HOST}/fantasy-baseball"},{"name":"Fantasy Golf","url":"{DRAFTKINGS_HOST}/fantasy-golf"},{"name":"Fantasy Hockey","url":"{DRAFTKINGS_HOST}/fantasy-hockey"},{"name":"Fantasy NASCAR","url":"{DRAFTKINGS_HOST}/fantasy-nascar"},{"name":"Fantasy MMA","url":"{DRAFTKINGS_HOST}/mma"},{"name":"Fantasy Soccer","url":"{DRAFTKINGS_HOST}/dkfc"},{"name":"Fantasy College Football","url":"{DRAFTKINGS_HOST}/cfb-how-to-play"},{"name":"Fantasy College Basketball","url":"{DRAFTKINGS_HOST}/fantasy-college-basketball"},{"name":"Fantasy League of Legends","url":"{DRAFTKINGS_HOST}/fantasy-league-of-legends"},{"name":"Fantasy EuroLeague Basketball","url":"{DRAFTKINGS_HOST}/euroleague-how-to-play"},{"name":"Fantasy Tennis","url":"{DRAFTKINGS_HOST}/fantasy-tennis"}],"aboutUrl":"{DRAFTKINGS_HOST}/about","contactUsUrl":"{DRAFTKINGS_HOST}/help/contact-us","accountSecurityUrl":"{DRAFTKINGS_HOST}/account-security/US","legalityUrl":"{DRAFTKINGS_HOST}/where-is-draftkings-legal","careersUrl":"http://careers.draftkings.com","mobileAppsUrl":"{DRAFTKINGS_HOST}/mobileapps","affiliatesUrl":"{DRAFTKINGS_HOST}/affiliates","referAFriendUrl":"{DRAFTKINGS_HOST}/refer-a-friend","responsibleGamingUrl":"{DRAFTKINGS_HOST}/responsible-gaming","responsibleMessage":"Responsible Gaming","averageResultsUrl":"{DRAFTKINGS_HOST}/average-results","playbookUrl":"https://playbook.draftkings.com","sportsbookUrl":"https://sportsbook.draftkings.com/featured","casinoUrl":"https://sportsbook.draftkings.com/lp/casino","dkNationUrl":"https://dknation.draftkings.com","draftkingsVsFanduelUrl":"{DRAFTKINGS_HOST}/draftkings-vs-fanduel","cookiePolicyUrl":"","draftkingsFCUrl":"","legalMessageId":"","showVisaIcon":true,"showAmexIcon":true,"showMastercardIcon":true,"showDiscoverIcon":true,"showPayPalIcon":true,"showNmiIcon":false,"showGamblingCommissionIcon":false,"showProblemGamblingIcon":false,"showAgeRestrictionBadgeIcon":false,"showMaltaLicenseIcon":false,"showLiverpoolIcon":false,"showArsenalIcon":false,"showGamCareIcon":false,"showGamblingTherapyIcon":false,"showGamstopIcon":false,"showSponsorLogos":false,"responsibilityMessageId":"","useBigFooterIcons":false,"facebookUrl":"http://www.facebook.com/DraftKings","twitterUrl":"http://www.twitter.com/DraftKings","instagramUrl":"https://www.instagram.com/draftkings/","youtubeUrl":"https://www.youtube.com/channel/UCMJAKnrVv1sRzlq_vqige3Q","flagIconCode":"us","sportDisplayNames":[{"key":"1","name":"NFL"},{"key":"2","name":"MLB"},{"key":"3","name":"NHL"},{"key":"4","name":"NBA"},{"key":"5","name":"CFB"},{"key":"6","name":"CBB"},{"key":"7","name":"GOLF"},{"key":"8","name":"SOC"},{"key":"9","name":"MMA"},{"key":"10","name":"NAS"},{"key":"11","name":"LOL"},{"key":"12","name":"SOC"},{"key":"13","name":"GOLF"},{"key":"14","name":"CFL"},{"key":"15","name":"EL"},{"key":"16","name":"TEN"}],"howToPlayUrl":"{DRAFTKINGS_HOST}/how-to-play","hour24Format":false,"dayMonthFormat":false,"defaultTimezone":"America/New_York","storeUrl":"{DRAFTKINGS_HOST}/store","showContactUsPhoneNumber":false,"adsEnabled":true,"showMobileAppUpsell":true,"rafModalEnabled":false,"rafEmailInviteEnabled":true,"adZones":[{"zone":"GameCenterTopAd","enabled":true},{"zone":"GameCenterBottomAd","enabled":false},{"zone":"GameCenterSideAd","enabled":true},{"zone":"GameCenterHeadToHeadAd","enabled":false},{"zone":"MyContestsTopAd","enabled":true},{"zone":"MyContestsBottomAd","enabled":true}],"bankTransferDepositText":"","dkShopUrl":"https://shop.draftkings.com?utm_source=DK%20website&utm_medium=Site%20Link&utm_campaign=My%20Account_Desktop","dkShopTicketUrl":"https://www.shopdraftkings.com/collections/contest-tickets","dkCompanyNameTitleId":"draftkings","dkCompanyNameSubTextId":"locationDefault","footerAddresses":["US","UK","MT"],"responsibleXMessageId":"responsibleGaming","showEntryIdOnContestEntry":false,"allowQuickDeposit":true,"fairPlayCommitmentUrl":"{DRAFTKINGS_HOST}/fairplay-2018","VERSION":"2003.1.1-1"};
    window.mvcVars.quickDepositDraftEnabled = false;
    window.mvcVars.quickDepositHeaderEnabled = false;
    window.mvcVars.preRegMultiAccountExperiment = 'MultiStageRegWithName';
    window.mvcVars.showNewContestDetailsModal = false;
    window.mvcVars.showNewH2HDetailsModal = false;
    window.mvcVars.useNewSocialProduct = false;