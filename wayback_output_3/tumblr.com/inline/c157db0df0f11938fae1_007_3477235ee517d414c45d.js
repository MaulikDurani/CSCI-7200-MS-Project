<%
        var query = results['query'],
            type = results['type'],
            result_titles = {
                'tag' : 'Search',
                'blog' : 'Blogs'            },
            items = results['items'];
    %><div class="<%= type %> search_results_section"><h3 class="search_subheading"><%= result_titles[type] %></h3><% _.each(items, function(item) { %><%
                    var template = _.template(results['item_template']);
                    var item_data = {}; item_data[type] = item;
                    var item_markup = template(item_data);
                %><%= item_markup %><% }); %></div></div>