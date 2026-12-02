$LAB.queueScript("/minify/rewards-coupon-msg-min-2157947947.js?v=release-2016-12-r2-4941-1722035-1")
.queueWait(function()
    {
		window.LOYALTY.couponmessage.init(false);
        window.LOYALTY.couponmsgmap = {"eligiblecouponmsg":"<b><span class=\"name\"> </span>, you have enough Expedia+ points for a <span class=\"eligible-coupon-value\"> </span> hotel coupon! </b>",
            							"couponavailable":"<b><span class=\"name\"> </span>, you have a <span class=\"coupon-value\"> </span> coupon to spend </b> thanks to Expedia+!"};
		window.LOYALTY.couponmessage.setCouponMessage();
	});