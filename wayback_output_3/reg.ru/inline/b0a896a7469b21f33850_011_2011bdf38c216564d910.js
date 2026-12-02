window.addEventListener( 'load', function() {
var script = document.createElement('script');
script.async = true;
script.src = "//static.criteo.net/js/ld/ld.js"
document.body.appendChild(script);
window.criteo_q = window.criteo_q || [];
window.criteo_q.push(
    { event: "setAccount", account: 43761 },
    { event: "setEmail", email: "" },
    { event: "setSiteType", type: "d" },
    {
        event: "viewHome",
    
    
    }
);
});