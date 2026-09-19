$LAB.queueScript("/minify/rewards-coupon-msg-min-2157947947.js?v=release-2017-01-r2-5018-1733355-1")
.queueWait(function()
    {
		window.LOYALTY.couponmessage.init(false);
        window.LOYALTY.couponmsgmap = {"eligiblecouponmsg":"<b><span class=\"name\"> </span>, you have enough Expedia+ points for a <span class=\"eligible-coupon-value\"> </span> hotel coupon! </b>",
            							"couponavailable":"<b><span class=\"name\"> </span>, you have a <span class=\"coupon-value\"> </span> coupon to spend </b> thanks to Expedia+!"};
		window.LOYALTY.couponmessage.setCouponMessage();
	});