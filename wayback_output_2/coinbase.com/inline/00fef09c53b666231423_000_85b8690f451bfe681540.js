// This explicity blacklists custom html and img tags from being rendered via GTM js to help  
            // prevent possible javascript injection attacks via html and img. Any changes to this list  
            // requires security reviews from appsec. You can request a review via go/appsec.  
            dataLayer = [{
              'gtm.blacklist': ['html', 'img']
            }];

            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-M3HVLBC');