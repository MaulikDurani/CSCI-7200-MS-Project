(function( $ ) {

    var $prefix = 'answer';

    window.toggleFaq = function($all, $this, $callback, $index, $class, isEvent){
        if(location.hash.replace('#','') == $prefix + $index) {
            
            $all.removeClass($class + '-selected');
            $this.addClass($class + '-selected');
            history.pushState(null, null, '#' + $prefix + $index);

            $('html, body').animate({scrollTop: $this.position().top - 50}, 'fast');
            
            if ($callback && typeof($callback) == 'function') {
                $callback($this);
            }
        }
    }


    $.fn.faq = function($callback, $class, $wrapper){
        $class = $class ? $class : 'b-services__question';
        $wrapper = $wrapper ? $wrapper : 'b-services__answer';

        var $all = $(this);
        $(this).each(function($index){
            
            $index++;

            var $this = $(this);
            $this
            .on('click', function(){
                $this.toggleClass($class + '-selected');
                if($this.hasClass($class + '-selected')){
                    history.pushState(null, null, '#' + $prefix + $index);
                }
                if($callback && typeof($callback) == 'function' && $this.hasClass($class + '-selected')){
                    $callback($this);
                }
            });

            $(window).on('hashchange', function(){
                window.toggleFaq($all, $this, $callback, $index, $class, true);
            });

            window.toggleFaq($all, $this, $callback, $index, $class, false);
        });
        return this;
    };
})(jQuery);