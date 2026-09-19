if (typeof $LAB === 'object' && typeof $LAB.queueScript === 'function') {
        $LAB.queueScript('/static/default/default/scripts/external/opinionlab/oo_engine.js?v=1');
    }
    else {
        var head= document.getElementsByTagName('head')[0];
        var script= document.createElement('script');
        script.type= 'text/javascript';
        script.src= '/static/default/default/scripts/external/opinionlab/oo_engine.js?v=1';
        head.appendChild(script);
    }