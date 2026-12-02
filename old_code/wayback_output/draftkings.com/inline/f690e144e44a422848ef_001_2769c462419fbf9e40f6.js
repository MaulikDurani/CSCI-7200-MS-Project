var is_ssl = ("https:" == document.location.protocol);
    var asset_host = is_ssl ? "https://ajax.googleapis.com/ajax/libs/jquery/1.7.2/jquery.min.js" : "http://ajax.googleapis.com/ajax/libs/jquery/1.7.2/jquery.min.js";
    document.write(unescape("%3Cscript src='" + asset_host + "' type='text/javascript'%3E%3C/script%3E"));
    var asset_host = is_ssl ? "https://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js" : "http://ajax.googleapis.com/ajax/libs/jqueryui/1.10.2/jquery-ui.min.js";
    document.write(unescape("%3Cscript src='" + asset_host + "' type='text/javascript'%3E%3C/script%3E"));