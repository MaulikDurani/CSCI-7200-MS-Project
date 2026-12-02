function fixBlogPaginationLinks(){
    // remove "?et_blog" from end of url as it breaks the link
    let blogLinks = document.querySelectorAll('.et_pb_blog_grid .pagination a');
    //console.log('blogLink: '+blogLinks);
    for (let i = 0; i < blogLinks.length; i++) {
        var url = blogLinks[i].getAttribute("href");
        //console.log('blog pagination url: '+url);        
        if (url.indexOf("?et_blog") != -1 && url.indexOf("?et_blog=") == -1) {
            url = url.replace("?et_blog", "");
            blogLinks[i].setAttribute("href", url);
            //console.log('blog pagination url updated: '+url);
        }
    }
}
(function () {
    const blog = document.querySelector('.et_pb_blog_grid');
    if (blog) {
        blog.addEventListener("click", function() {
        //console.log('clicked blog');
        fixBlogPaginationLinks();
    }, false);
    }
}())