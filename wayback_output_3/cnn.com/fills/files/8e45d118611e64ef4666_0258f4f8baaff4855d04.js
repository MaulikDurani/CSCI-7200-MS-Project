
        dataLayer = [{
            widgetName: "_CNN News and Buzz_ 2019.01.08 - issue edit 2",
            widgetId: "5cf68e49c047f00001948398",
            variationName: "_CNN News and Buzz_ 2019.01.08 - issue edit 2",
            variationId: "5bbcee9cc41b5300018c719d",
            widgetTemplate: "cnn-rightrail-bins",
            widgetConfigurationObject: {
'feed_variation_bin_1': '5b98157c15b4440001fbf660',
'feed_title_clickout_1': 'false',
'feed_title_clickout_arrow_1': 'false',
'feed_display_partner_titles_1': 'true',
            }
        }];

        var pushData = function (el) {
            var feedId = el.dataset.feedid;
            var feedItemtitle = el.dataset.feedtitle;
            var feedItemNum = el.dataset.feeditem;
            var feedImagePath = el.dataset.feedimagepath;
            var feedItemLink = el.dataset.feeditemlink;
            var feedUrl = el.dataset.feedlink;
            var feedItemDescription = el.dataset.feeditemdesc;
            var data = JSON.parse(document.getElementById('feed-' + feedId).innerText);
            // clickable image element should have data-imageclicked attribute
            var feedImageClicked = typeof el.dataset.imageclicked !== 'undefined';
            var feedNumber = el.dataset.feednumber ? JSON.parse(el.dataset.feednumber) + 1 : '';
            var feedLinkOrHeaderLink = feedItemNum ? "link" + feedItemNum : "headerlink" + feedNumber;

            data.event = feedImageClicked ? 'Feed Image Clicked' : 'Feed Item Clicked';
            data.feedItemDisplayTitle = feedItemtitle ? feedItemtitle.trim() : '';
            data.feedItemNum = feedItemNum;
            data.feedImagePath = feedImagePath ? encodeURIComponent(feedImagePath) : '';
			data.feedItemLink = feedItemLink ? encodeURIComponent(feedItemLink): '';
			data.feedUrl = feedUrl ? encodeURIComponent(feedUrl) : '';
            data.feedItemDescription = feedItemDescription ? feedItemDescription.trim() : '';
            data.linkclickdata = "feed" + feedId + feedLinkOrHeaderLink;
            data.feedNumber = feedNumber;
            dataLayer.push(data);
        }

        function closest(el, cls) {
            if (el.classList.contains(cls)) {
                return el;
            }
            while ((el = el.parentElement) && !el.classList.contains(cls));
            return el;
        }

        document.addEventListener('click', function (event) {
            var elm = closest(event.target, "feed-link");
            if (elm != null) {
                pushData(elm);
            }
        });

        // Google Tag Manager
        (function (w, d, s, l, i) {
            w[l] = w[l] || []; w[l].push({
                'gtm.start':
                    new Date().getTime(), event: 'gtm.js'
            }); var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                    'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', 'GTM-NX4SMZL');
        // End Google Tag Manager

        