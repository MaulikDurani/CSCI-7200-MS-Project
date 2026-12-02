php = {
        hasAdminbar: false,
        json: ([{"name":"theme_header","params":{"stickyHeight":41.6666666667}}] != null) ? [{"name":"theme_header","params":{"stickyHeight":41.6666666667}}] : "",
        styles:  ' #custom-menu-59935be942da4 a {}#custom-menu-59935be942da4 a:hover { }'
      };
      
    var styleTag = document.createElement("style"),
      head = document.getElementsByTagName("head")[0];

    styleTag.type = "text/css";
    styleTag.innerHTML = php.styles;
    head.appendChild(styleTag);