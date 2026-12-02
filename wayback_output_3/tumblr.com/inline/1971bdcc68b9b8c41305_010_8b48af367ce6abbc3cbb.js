document.addEventListener('DOMContentLoaded', function () {
        new Tumblr.SearchPopover({
            'el': '.l-header',
            'base_blog_search_url': '/search/',
            'blog_search_label': 'More results for \x22%1$s\x22'        });
    });