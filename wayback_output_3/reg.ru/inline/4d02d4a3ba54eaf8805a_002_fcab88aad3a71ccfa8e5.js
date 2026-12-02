window.sentryDebug = [];

function trackScriptLoad(name, isError) {
    if ( !window.sentryDebug ) {
        window.sentryDebug = [];
    }

    window.sentryDebug.push({
        src: name,
        time: new Date(),
        loaded: isError ? false : true
    });
}