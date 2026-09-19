if (typeof _gaq == 'undefined')
        {
            var _gaq = _gaq || [];
            _gaq.push(['_setAccount', 'UA-35711341-1']);
            _gaq.push(['_setDomainName', '.expedia.com']);
            _gaq.push(['_addIgnoredRef', 'expedia.com']);
                _gaq.push(['_set', 'title', 'Homepage']);
            
            _gaq.push(['_trackPageview']);
            (function() {
                var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
                ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
                var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
            })();
            }