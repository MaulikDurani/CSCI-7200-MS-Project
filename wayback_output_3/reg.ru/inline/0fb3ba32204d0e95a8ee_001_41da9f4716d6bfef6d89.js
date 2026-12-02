window.sentryDebug = [];

function trackScriptLoad( name, isError ) {
    const connection = window.navigator.connection;

    if ( !window.sentryDebug ) {
        window.sentryDebug = [];
    }

    window.sentryDebug.push( {
        src            : name,
        time           : new Date(),
        loaded         : isError ? false : true,
        online         : window.navigator.onLine,
        connectionType : connection ? connection.effectiveType : null,
    } );
}