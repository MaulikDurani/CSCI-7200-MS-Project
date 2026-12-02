<%
        var title = '';
        var result_class = '';

        // If tag.is_query, we manufactured this tag in the client
        // It's the current search term in the search field
        // and that term did not return an exact match from the typeahead results
        // so we're prepending it to the result set on the fly
        if (tag.is_query) {
            title = '<u>' + tag.tag + '</u>';
        } else {
            // Some tags don't match the substring and tag.hilite_tag doesn't get set
            // This ifalls back to the plain escaped tag.
            title = tag.hilite_tag || tag.escaped_tag;
        }

        if(!tag.featured && !tag.unread_count) result_class += ' no_count';
        if(tag.thumb) result_class += ' has_thumb';
        if(tag.is_query) result_class += ' is_query';
        if(tag.is_featured) result_class += ' is_featured';

        tag.url = tag.url.replace('/tagged/', '/search/');

        // Skip results that don't have a title
        // because they look broken
        if (!title.length) return;
    %><div class="popover_menu_item"><div class="result <%= result_class %>"><a class="result_link search_typeahead" href="<%= tag.url %>" id="result_link_<%- tag.tag.replace(' ','-').toLowerCase() %>" tabindex="1" data-tag-result="<%- tag.tag %>"><span class="result_content"><div class="result-left"><span class="result_title"><div class="title-text"><%= title %></div></span></div><div class="result-right"><% if(tag.thumb) {%><span class="result_thumb thumb" style="background-image:url(<%= tag.thumb %>)"></span><% } %><% if(tag.unread_count) { %><small class="result_type count"><span <% if(tag.unread_count === 1) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>1 new post</span><span <% if(tag.unread_count === 2) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>2 new posts</span><span <% if(tag.unread_count === 3) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>3 new posts</span><span <% if(tag.unread_count === 4) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>4 new posts</span><span <% if(tag.unread_count === 5) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>5 new posts</span><span <% if(tag.unread_count === 6) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>6 new posts</span><span <% if(tag.unread_count === 7) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>7 new posts</span><span <% if(tag.unread_count === 8) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>8 new posts</span><span <% if(tag.unread_count === 9) { %> style="display: block;" <% } else { %> style="display: none" <% } %>>9 new posts</span><span <% if(tag.unread_count >= 10 || tag.unread_count === '10+' || tag.unread_count === '+10') { %> style="display: block;" <% } else { %> style="display: none" <% } %>>10 new posts</span></small><% } %></div></span></a></div></div>