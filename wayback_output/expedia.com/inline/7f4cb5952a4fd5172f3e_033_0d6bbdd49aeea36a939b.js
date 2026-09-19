window.alertMenuRequestIds = {
    TUID: -1,
    SITEID: 1,
    GUID: "150ba927-271d-4ba2-bf19-445dfc304f2a",
    EXPID: -1,
    LOCALE: "en_US",
    LANGID: 1033,
    brxInlineInstallExp: 0
   };
  window.alertMenuDisplayStrings = {
    /* ================ Start Scratchpad/Nudge BETA TEST price change alerts =*/
    SPHC: "<div class='greeting-icon'><img src='//a.travel-assets.com/expmedia/default/images/new-header/sp-news-alert-bell.png' alt='news' class='news-icon'></div><div class='greeting-message'>Items in your Scratchpad have changed price!</div><div class='greeting-submessage'>{0} hotels dropped in price</div><div class='greeting-submessage'>{0} hotels went up in price</div><button type='button' class='btn-action btn-primary'>See what\'s changed</button>",
    SPHCONEUP: "<div class='greeting-icon'><img src='//a.travel-assets.com/expmedia/default/images/new-header/sp-news-alert-bell.png' alt='news' class='news-icon'></div><div class='greeting-message'>Items in your Scratchpad have changed price!</div><div class='greeting-submessage'>{0} hotels dropped in price</div><div class='greeting-submessage'>{0} hotel went up in price</div><button type='button' class='btn-action btn-primary'>See what\'s changed</button>",
    SPHCONEDOWN: "<div class='greeting-icon'><img src='//a.travel-assets.com/expmedia/default/images/new-header/sp-news-alert-bell.png' alt='news' class='news-icon'></div><div class='greeting-message'>Items in your Scratchpad have changed price!</div><div class='greeting-submessage'>{0} hotel has dropped in price</div><div class='greeting-submessage'>{0} hotels went up in price</div><button type='button' class='btn-action btn-primary'>See what\'s changed</button>",
    SPHCBOTHONE: "<div class='greeting-icon'><img src='//a.travel-assets.com/expmedia/default/images/new-header/sp-news-alert-bell.png' alt='news' class='news-icon'></div><div class='greeting-message'>Items in your Scratchpad have changed price!</div><div class='greeting-submessage'>{0} hotel has dropped in price</div><div class='greeting-submessage'>{0} hotel went up in price</div><button type='button' class='btn-action btn-primary'>See what\'s changed</button>",
    /* ================ End Scratchpad/Nudge BETA TEST price change alerts ===*/
    /* ================ Start Scratchpad/Nudge price change alerts ===========*/
    SPHCONEUPONLYV2: "<div class='alert-icon up'><img src='/static/default/default/images/scratchpad/alerts-up-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! 1 price increased. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCUPONLYV2: "<div class='alert-icon up'><img src='/static/default/default/images/scratchpad/alerts-up-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! {0} prices increased. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCONEDOWNONLYV2: "<div class='alert-icon down'><img src='/static/default/default/images/scratchpad/alerts-down-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! 1 price dropped. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCDOWNONLYV2: "<div class='alert-icon down'><img src='/static/default/default/images/scratchpad/alerts-down-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! {0} prices dropped. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCBOTHONEV2: "<div class='alert-icon up-and-down'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! 1 price dropped, 1 price increased. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCONEUPV2: "<div class='alert-icon up-and-down'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! {0} prices dropped, {1} price increased. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCONEDOWNV2: "<div class='alert-icon up-and-down'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! {0} price dropped, {1} prices increased. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    SPHCV2: "<div class='alert-icon up-and-down'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div><div class='alert-body'><div class='alert-message'>Items you viewed have changed! {0} prices dropped, {1} prices increased. <a href='/scratchpad?rfrr=Header.Notif.SPNews' data-action='spDetailedNews'>See details in your Scratchpad</a></div></div>",
    /* ================ End Scratchpad/Nudge price change alerts =============*/
    /* ================ Start Scratchpad default alerts  =====================*/
    spSignIn: "<div class='alert-body centered'><div class='alert-message'>Welcome!<br><a href='/user/login?&ckoflag=0' data-action='spSignIn'>Sign in to see your notifications.</a></div></div>",
    spNudgeEnroll: "<div class='alert-icon'><img src='//a.travel-assets.com/expmedia/default/images/scratchpad/alerts-mail-72.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Get price and availability changes for hotels you view. Your Scratchpad can watch for updates 24/7. <a class='spAccessibleButtonLink' href='javascript:void(0)' data-action='spNudgeEnroll' data-trigger-delete='false'>Track Changes</a></div></div>",
    spBasicNews: "<div class='alert-icon updown'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div><div class='alert-body'><div class='alert-message'><b>Something\'s changed!</b> Your Scratchpad found an update for at least one hotel you\'ve viewed. <a href='/scratchpad?rfrr=Header.Notif.SP' data-action='spBasicNews'>See what\'s changed</a></div></div>",
    /* ================ End Scratchpad default alerts  =======================*/
    /* ================ Start Itin alerts  ===================================*/
    itinBouncedEmail: "<div class='alert-icon'><img src='/static/default/default/images/scratchpad/alerts-yellowalert-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>We weren\'t able to deliver your purchase confirmation email. <a href='/trips'>View your itinerary online or resend</a></div></div>",
    /* ================ End Itin alerts  =====================================*/
    /* ================ Start Rewards alerts  ================================*/
    HOTELCOUPONAVAILABILITYV1: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You have a {0} coupon available. Use it on your next hotel booking and save! <a href='/Hotels?rfrr=Header.Notif.Rewards.ShopHotels'>Shop hotels</a></div></div>",
    HOTELCOUPONAVAILABILITYV2: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You have a {0} coupon available. Use it on your next hotel booking and save! <a href='/Hotels?rfrr=Header.Notif.Rewards.ShopHotels' target='_blank'>Shop hotels</a></div></div>",
    VIPCOUPONAVAILABILITYV1: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You have a {0} +VIP Access coupon available. Use it on your next hotel booking and save! <a href='/rewards/vipaccess?rfrr=Header.Notif.Rewards.ShopVIPHotels'>Shop +VIP Access hotels</a></div></div>",
    VIPCOUPONAVAILABILITYV2: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You have a {0} +VIP Access coupon available. Use it on your next hotel booking and save! <a href='/rewards/vipaccess?rfrr=Header.Notif.Rewards.ShopVIPHotels' target='_blank'>Shop +VIP Access hotels</a></div></div>",
    REWARDSPOINTEXPIRATIONV1: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-warning.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Don\'t lose your {0} Expedia+ points! Redeem for a {1} coupon before they expire on {2}. <a href='/rewards/redeem?rfrr=Header.Notif.Rewards.RedeemNow' target='_blank'>Redeem now</a></div></div>",
    REWARDSPOINTEXPIRATIONV2: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-warning.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Your Expedia+ points are expiring soon. Redeem now and get your rewards. <a href='/rewards/redeem?rfrr=Header.Notif.Rewards.RedeemNow' target='_blank'>Redeem now</a></div></div>",
    HOTELCOUPONEXPIRATIONV1: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-warning.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Your {0} coupon expires on {1}!<br>Book now to make sure you get your rewards. <a href='/Hotels?rfrr=Header.Notif.Rewards.ShopHotelsExpiring'>Shop hotels</a></div></div>",
    HOTELCOUPONEXPIRATIONV2: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-warning.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You have a coupon that's expiring soon. Check your account for more details. <a href='/user/account?selc=coupons&rfrr=Header.Notif.Rewards.VisitAcct'>Visit your account</a></div></div>",
    PWPELIGIBILITYHOTELV1: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Get {0} toward your next hotel stay - you have {1} Expedia+ points to redeem. <a href='/rewards/redeem?rfrr=Header.Notif.Rewards.PwP.Points'>Learn More</a></div></div>",
    FLIGHTMIPACTIVITYELIGIBIITY: "<div class='alert-icon mip-lx'><img src='/static/default/default/images/crossSell/activity_bell.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Exclusive offer: Your flight booking just unlocked up to 20% off activities! <br><a href='/Activities' data-action='flightMIPActivity'>See Things to Do</a></div></div>",
    FLIGHTMIPGTELIGIBIITY: "<div class='alert-icon'><img src='/static/default/default/images/crossSell/busBellImage.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Exclusive offer: Your flight booking just unlocked up to 20% off ground transportation! <br><a href='/lx/groundTransfers' data-action='flightMIPGT'>See Transportation</a></div></div>",
    PWPELIGIBILITYHOTELV2: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You\'ve earned {0} Expedia+ points, good for {1} toward your next hotel stay. <a href='/rewards/redeem?rfrr=Header.Notif.Rewards.PwP.CashValue'>Learn More</a></div></div>",
        REWARDSBLUEWELCOME: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-blue-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Welcome to Expedia+! You\'re<br>now eligible for member benefits. <a href='/rewards/blue?rfrr=Header.Notif.Rewards.Welcome.Blue'>See<br>your new benefits</a></div></div>",
        REWARDSSILVERWELCOME: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-silver-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Welcome to Expedia+! You\'re<br>now eligible for member benefits. <a href='/rewards/silver?rfrr=Header.Notif.Rewards.Welcome.Silver'>See<br>your new benefits</a></div></div>",
        REWARDSGOLDWELCOME: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-gold-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Welcome to Expedia+! You\'re<br>now eligible for member benefits. <a href='/rewards/gold?rfrr=Header.Notif.Rewards.Welcome.Gold'>See<br>your new benefits</a></div></div>",
            REWARDSSILVERNEWS: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-silver-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Congratulations, you\'ve reached<br>+silver status and elite benefits. <a href='/rewards/silver?rfrr=Header.Notif.Rewards.Upgrade.Silver'>See<br>your new benefits</a></div></div>",
            REWARDSGOLDNEWS: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-gold-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Congratulations, you\'ve reached<br>+gold status and our best member<br>benefits. <a href='/rewards/gold?rfrr=Header.Notif.Rewards.Upgrade.Gold'>See your new benefits</a></div></div>",


    CITIBAGGAGEFEEBENEFITV1: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/citi/citi-voyager-card-notificaiton_2x.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Your luggage could fly for free! Get the Expedia+ Citi credit card for $100/year toward baggage fees and more. <a href='/rewards/credit_card?citiCode=3UY&rfrr=Header.Notif.Rewards.CitiBaggage.Benefit'>Apply now</a></div></div>",
    CITIBAGGAGEFEEBENEFITV2: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/citi/citi-voyager-card-notificaiton_2x.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>With the Expedia+ Voyager Card from Citi, enjoy an Annual Air Travel Fee benefit, up to $100 in statement credits, for travel incidentals. <a href='/rewards/credit_card?citiCode=3UY&rfrr=Header.Notif.Rewards.CitiBaggage.Benefit#bottom_fee'>Learn more</a></div></div>",

    ONEAWAYSILVER: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-silver-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You\'re 1 night away from elite +silver<br>benefits &mdash; exclusive amenities and<br>more. <a href='/rewards/silver?rfrr=Header.Notif.Rewards.OneAway.Silver' target='_blank'>See all the perks <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    ONEAWAYGOLD: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/rewards-notification-gold-pluses.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>You\'re 1 night away from elite +gold<br>benefits &mdash; free room upgrades and<br>more. <a href='/rewards/gold?rfrr=Header.Notif.Rewards.OneAway.Gold' target='_blank'>See all the perks <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSNIGHTSAWAYSILVER: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/silver-word_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re {0} nights away from becoming a +{1} member! <a href='/rewards/silver?rfrr=Header.Notif.Rewards.NightsAway.Silver' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSNIGHTSAWAYGOLD: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/gold-word_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re {0} nights away from becoming a +{1} member! <a href='/rewards/gold?rfrr=Header.Notif.Rewards.NightsAway.Gold' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSONENIGHTAWAYSILVER: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/silver-word_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re 1 night away from becoming a +{0} member! <a href='/rewards/silver?rfrr=Header.Notif.Rewards.NightsAway.Silver' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSONENIGHTAWAYGOLD: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/gold-word_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re 1 night away from becoming a +{0} member! <a href='/rewards/gold?rfrr=Header.Notif.Rewards.NightsAway.Gold' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSNIGHTSAWAYBENEFITSSILVER: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/silver-amenities-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re {0} nights away from becoming a +silver member and getting free amenities at +VIP Access hotels! <a href='/rewards/silver?rfrr=Header.Notif.Rewards.NightsAway.Silver' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSNIGHTSAWAYBENEFITSGOLD: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/gold-amenities_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re {0} nights away from becoming a +gold member and getting complimentary upgrades at +VIP Access hotels! <a href='/rewards/gold?rfrr=Header.Notif.Rewards.NightsAway.Gold' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSONENIGHTAWAYBENEFITSSILVER: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/silver-amenities-2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re 1 night away from becoming a +silver member and getting free amenities at +VIP Access hotels! <a href='/rewards/silver?rfrr=Header.Notif.Rewards.NightsAway.Silver' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
    REWARDSONENIGHTAWAYBENEFITSGOLD: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/expus/graphics/other/rewards/icons/gold-amenities_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You\'re 1 night away from becoming a +gold member and getting complimentary upgrades at +VIP Access hotels! <a href='/rewards/gold?rfrr=Header.Notif.Rewards.NightsAway.Gold' target='_blank'>Learn More <span class='icon icon-popup' aria-hidden='true'></span><span class='alt'>Opens in a new window</span></a></div></div>",
        /* ================ End Rewards alerts  ==================================*/
    /* ================ Start Member deals messaging  ===================================*/

    MEMBERDEALSELIGIBLENEWS: "<div class='alert-icon'><img src='//a.travel-assets.com/expmedia/default/images/scratchpad/alerts-mail-72.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Get price and availability changes for hotels you view. Your Scratchpad can watch for updates 24/7. <a class='spAccessibleButtonLink' href='javascript:void(0)' data-action='spNudgeEnroll' data-trigger-delete='false'>Track Changes</a></div></div> <hr> <div class='alert-icon'><img src='//images.trvl-media.com/media/content/expuk/Images/deals/destinations/w456/Rewards/lock-for-notification_1x.png' alt=''></div><div class='alert-body'><div class='alert-message'>You’re now eligible for Member Pricing! Unlock an extra 10% or more off select hotels. <a href='/user/createaccount?rfrr=GRO.Bell.Message.Test'>Create your free account</a></div></div>",
  /* ================ End Member deals messaging   =====================================*/
    /* ================ Start Extension alerts  =====================*/
      /*    id:  extension-install-launch    */
    CHROMEEXTENSIONNEWS: "<div class='alert-icon'><img src='//images.trvl-media.com/media/content/shared/graphics/icons/chrome-web-store_icon_2x.png' alt=''></div><div class='alert-body'><div class='alert-message'>The official Expedia Member Only Deals extension is here! Stay connected and get your 10% off with member pricing. <a id='extension-install-launch' href='javascript:void(0)' data-action='addChromeExtension' data-trigger-delete='true'>Add to Chrome</a></div></div>",
    /* ================ End Extension alerts  =======================*/
    /* ================ Start TAAP alerts ====================================*/
    TAAPWELCOMEMESSAGE: "<div class='taap-news-wrapper'><div class='taap-logo-white-icon taap-welcome-logo'><span class='taap-center-helper'></span><img class='taap-logo' src='/static/default/default/images/marketing/taap/Taap-logo-white_40.png' alt=''></div><div class='alert-body taap-body'><div class='alert-message'>Welcome to Expedia Travel Agent Affiliate Program. You\'re eligible to earn commission on your purchases! <a href='/TAAP-LearnMore?rfrr=Header.Notif.TAAPWelcome'>Learn more about our incentives.</a></div></div></div>",
    TAAPGBVREMAININGNEWSSILVER: "<div class='taap-news-wrapper'><div class='taap-logo-white-icon'><span class='taap-center-helper'></span><img class='taap-logo' src='/static/default/default/images/marketing/taap/Taap-logo-white_40.png' alt=''></div><div class='alert-body taap-body'><div class='alert-message'>You\'re <b>{0}</b> away from reaching the Silver level - higher commission on hotels, car rentals and activities. <a href='/TAAP/IncentivePlan?rfrr=Header.Notif.TAAPGBVNextTier'>See our incentive plans</a></div></div></div>",
    TAAPGBVREMAININGNEWSGOLD: "<div class='taap-news-wrapper'><div class='taap-logo-white-icon'><span class='taap-center-helper'></span><img class='taap-logo' src='/static/default/default/images/marketing/taap/Taap-logo-white_40.png' alt=''></div><div class='alert-body taap-body'><div class='alert-message'>You\'re <b>{0}</b> away from reaching the Gold level - higher commission on hotels, car rentals and activities. <a href='/TAAP/IncentivePlan?rfrr=Header.Notif.TAAPGBVNextTier'>See our incentive plans</a></div></div></div>",
    TAAPGBVREMAININGNEWSPLATINUM: "<div class='taap-news-wrapper'><div class='taap-logo-white-icon'><span class='taap-center-helper'></span><img class='taap-logo' src='/static/default/default/images/marketing/taap/Taap-logo-white_40.png' alt=''></div><div class='alert-body taap-body'><div class='alert-message'>You\'re <b>{0}</b> away from reaching the Platinum level - higher commission on hotels, car rentals and activities. <a href='/TAAP/IncentivePlan?rfrr=Header.Notif.TAAPGBVNextTier'>See our incentive plans</a></div></div></div>",
    /* ================ End TAAP alerts ====================================*/


    /* =========== Hotel Money Saver News ========== */
    HOTELMONEYSAVERNEWSPRICEINCREASE:"<div class='alert-icon'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>Congratulations! You saved {0} by booking your hotel ahead! <a href='scratchpad?rfrr=Header.Notif.SPNews' target='_blank'>See details in your Scratchpad</a></div></div>",
    HOTELMONEYSAVERNEWSPRICEDECREASE:"<div class='alert-icon'><img src='/static/default/default/images/scratchpad/alerts-up-down.png' alt=''></div></div><div class='alert-body'><div class='alert-message'>It looks like we found a better deal for you! You can save {0} by canceling and re-booking your current hotel reservation! <a href='scratchpad?rfrr=Header.Notif.SPNews' target='_blank'>See details in your Scratchpad</a></div></div>",

    /* =========== HOTMIP News ========== */
    REWARDSHOTMIPNEWSV1:"<div class='alert-icon'><span class='icon icon-hotelsalt' aria-hidden='true' style='color:green'></span></div><div class='alert-body'><div class='alert-message'>Because you booked a flight, you qualify for up to 54% off select hotels. <a href='/{0}' data-track='Header.Notif.Hotmip.SeeHotels'>See hotels</a></div></div>",
    REWARDSHOTMIPNEWSV2:"<div class='alert-icon'><span class='icon icon-hotelsalt' aria-hidden='true' style='color:green'></span></div><div class='alert-body'><div class='alert-message'>Because you booked a flight, you qualify for up to 54% off select hotels. <a href='/user/login?loyaltyRewardsEnrollSignin=true&uurl=qscr%3Dredr%26rurl%3D%2F{0}' data-track='Header.Notif.Hotmip.Join'>Join Now and Get This Deal</a></div></div>",
    /* =========== HOTMIP News ========== */

    /* =========== Booking reconfirm ========== */
    RECONFIRMEMAILNEWSV1:"<div class='alert-icon'><span class='icon !NOTIFICATION_ICON_PLACEHOLDER!' aria-hidden='true'></span></div><div class='alert-body'><div class='alert-message'>Your booking is complete! Make sure you have the details in your inbox. <a id\=\'header-reconfirm-email-link\' data-toggle\=\'modal\'>Resend the confirmation email</a></div></div>",
    RECONFIRMEMAILNEWSV2:"<div class='alert-icon'><span class='icon !NOTIFICATION_ICON_PLACEHOLDER!' aria-hidden='true'></span></div><div class='alert-body'><div class='alert-message'>Your booking is complete! Your itinerary will always contain the latest details. <a href\=\'/trips\'>Visit My Trips to check for updates</a></div></div>"
  };

  window.alertMenuClickHandlers = {
    flightMIPGT: function(){
        if (window.AlertsMenu) {
            AlertsMenu.sendeVar28('Header.Notif.LX.Flight.GT');
        }
    },

    flightMIPActivity: function(){
        if (window.AlertsMenu) {
            AlertsMenu.sendeVar28('Header.Notif.LX.Flight.Activity');
        }
    },

    spSignIn: function(e, alertItemRef) {
        if (window.AlertsMenu) {
            AlertsMenu.sendeVar28('Header.Notif.SP.SignIn');
        }
    },
    spNudgeEnroll: function(e, alertItemRef) {
        e.preventDefault();
        e.stopPropagation();

        var $target = $(e.target).closest('.alert-item');

        $target
            .find('.close-button')
            .remove();

        $target
            .find('.alert-message')
            .html('We\'ll send Scratchpad updates to you by email. Watch your inbox!');

        if (Scratchpad.state.loggedInUser) {
            uitk.utils.liveAnnounce('We\'ll send Scratchpad updates to you by email. Watch your inbox!');
        }

        if (window.uitk
        && window.uitk.utils
        && window.uitk.utils.focusElement) {
            uitk.utils.focusElement($target);
        }

        if (window.AlertsMenu) AlertsMenu.sendeVar28('Header.Notif.SP.OptIn');
        if (window.Scratchpad) Scratchpad.enrollInNudge();
    },
    spBasicNews: function(e, alertItemRef) {
        if (window.AlertsMenu) {
            AlertsMenu.sendeVar28('Header.Notif.SP.News');
        }
    },
    spDetailedNews: function(e, alertItemRef) {
        if (window.AlertsMenu) {
            AlertsMenu.sendeVar28('Header.Notif.SP.LiveAlerts');
        }
    }
  };

   /*===========Accessible Strings============*/
  window.accessibleBadgeMessage = "You have 1 notification";
  window.accessibleBadgeMessagePlural = "You have {0} notifications";
  window.accessibleNotifClose = "Close";