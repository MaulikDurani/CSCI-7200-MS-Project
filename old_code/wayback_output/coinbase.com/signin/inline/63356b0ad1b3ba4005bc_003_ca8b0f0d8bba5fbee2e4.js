$(".visible_active").on('click',function() {
    if ($(".password").attr('type') === 'password') {
        $(".password").attr('type', 'text');
    } else {
        $(".password").attr('type', 'password');
    }
    $(this).toggleClass("visible_inactive");
});