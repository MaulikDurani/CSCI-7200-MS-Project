(function ( a ) {
    var b = a.createElement("script");
    b.async = 1;
    b.src = "//antifraud.acstat.com/?r=" + Math.random();
    a=a.getElementsByTagName("script")[0];
    a.parentNode.insertBefore(b,a)
})(document);