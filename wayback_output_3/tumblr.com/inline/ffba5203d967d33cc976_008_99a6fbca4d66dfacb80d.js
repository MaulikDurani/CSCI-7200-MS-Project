<%
        var title = (blog.title && blog.title.length) ? blog.hilite_title : blog.hilite_name;
        var result_class = '';

        if(blog.avatar_url) result_class += ' has_thumb';
        if(blog.is_followed) result_class += ' is_followed';
    %><div class="popover_menu_item"><div class="result <%= result_class %>"><a class="result_link" href="http://<%= blog.tumblr_url %>" id="result_link_<%= blog.name %>" tabindex="1" data-tumblelog-name="<%- blog.name %>" data-peepr='{"tumblelog":"<%- blog.name %>"}'><span class="hide_overflow"><span class="result_title"><%= title %></span><% if(blog.avatar_url) {%><% if (blog.show_pixelation) { %><canvas class="thumb avatar pixelated-avatar needs-drawing hide" data-image-url="<%- blog.avatar_url %>" width="37" height="37"></canvas><% } else { %><span class="result_thumb thumb" style="background-image:url(<%- blog.avatar_url %>)"></span><% } %><% } %><% if(blog.url) { %><small class="result_sub_title"><%= blog.hilite_url %></small><% } %></span></a></div></div>