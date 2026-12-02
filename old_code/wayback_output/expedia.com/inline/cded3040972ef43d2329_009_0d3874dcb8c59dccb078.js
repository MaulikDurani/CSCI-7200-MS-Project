$LAB.queueScript("/minify/rewards-coupon-msg-min-4185058312.js?v=release-2016-01-r2-1255-1508849-1")
.queueWait(function()
    {
		window.LOYALTY.couponmessage.init(false);
        window.LOYALTY.couponmsgmap = {"eligiblecouponmsg":"<b><span class=\"name\"> </span>, you have enough Expedia+ points for a <span class=\"eligible-coupon-value\"> </span> hotel coupon! </b>",
            							"couponavailable":"<b><span class=\"name\"> </span>, you have a <span class=\"coupon-value\"> </span> coupon to spend </b> thanks to Expedia+!",
            							"insufficientpntsmsg":"Because you're an Expedia+ member, you get member-only pricing. Save while you earn points for rewards travel. "};
		window.LOYALTY.couponmessage.setCouponMessage();
	});