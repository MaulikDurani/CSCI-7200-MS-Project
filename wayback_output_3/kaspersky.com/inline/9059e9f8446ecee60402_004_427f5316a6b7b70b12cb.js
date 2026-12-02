(function () {
        var isContactPage = window.location.href.indexOf("/contact") > -1;

        if (!isContactPage) return;
        document.write('<script src="//maps.googleapis.com/maps/api/js?key=AIzaSyAlE5csEf7aBVKLISsJ2purdmcI1SjbzKQ"><\/script>');
    })();