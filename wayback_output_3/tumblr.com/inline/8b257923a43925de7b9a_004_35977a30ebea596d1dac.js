(function($) {
                $(document).ready(function() {
                    $('.post-content pre code').each(function(i, block) {
                        hljs.highlightBlock(block);
                    });
                });
            })(window.jQuery);