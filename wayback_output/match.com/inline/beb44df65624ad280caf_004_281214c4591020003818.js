//don't assume that dataLayer is available
        window.dataLayer = window.dataLayer || []; 
        //add any dataLayer key/value pairs to the below object
        var gtmUpdate = {
            'isCCPA': false
        }
        dataLayer.push(gtmUpdate);