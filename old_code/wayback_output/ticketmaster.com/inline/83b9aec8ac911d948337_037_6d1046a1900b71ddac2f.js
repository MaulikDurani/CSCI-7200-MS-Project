<div id="spotlight_wrapper">
        <div id="spotlight-button-anchor">
            <% var spotlightsCount = spotlights.length; %>
            <ul id="list-spotlight">
                <% for(var index = 0; index < spotlightsCount; index++) { %>
                    <% var spotlight = spotlights[index]; %>
                    <li class="spotlightentry" id="spotlightentry_<%- index + 1 %>" data-url="<%- spotlight.ctClickUrl %>" data-storyid="<%- spotlight.id %>" data-slot="<%- index %>" style="cursor:pointer; background-image:url(<%- spotlight.ctImage %>);<% if (index === 0) { %>z-index: 5;<% } %> background-color: '#000'">
                        <span class="shade-module" style="<%- spotlightsCount === 1 ? 'bottom: 0;' : '' %>" id="shade-module<%- index %>">
                            <span class="shade-overflow">
                                <b></b>
                                <span class="shade-text" id="shade-text<%- index %>">
                                    <span>
                                        <a class="titlehref" alt="<%- spotlight.ctSpotlightTitle %>" href="<%- spotlight.ctClickUrl %>"><%- spotlight.ctSpotlightTitle %></a>            
                                    </span>
                                    <!-- spotlight description -->
                                    <a class="shade-description" alt="<%- spotlight.ctSpotlightBody %>" href="<%- spotlight.ctClickUrl %>">
                                     <%- spotlight.ctSpotlightBody %>
                                    </a>
                                </span>
                                <a class="shade-button" alt="<%- spotlight.ctSpotlightCTA %>" href="<%- spotlight.ctClickUrl %>"><%- spotlight.ctSpotlightCTA %></a>
                           </span>
                        </span>
                    </li>
                <% } %>
            </ul>
            <% if ( spotlightsCount > 1) { %>
                <!-- button fragment -->
                <a class="off-screen" href="javascript://" id="rs-pause" role="button" title="pause">pause</a>
                <ul id="spotlight-buttons">
                    <% for(var index = 0; index < spotlightsCount; index++) { %>
                        <% var spotlight = spotlights[index]; %>
                        <li  id="spot_btn_<%- index + 1 %>" class="<%- index === 0 ? 'selected' : '' %>">
                            <a href="javascript://" id="rs-btn<%- index %>" data-action="select-slide" data-slide-index="<%- index + 1 %>" alt="find tickets">
                                <span><%- spotlight.ctSpotlightTitle %></span>
                            </a>
                        </li>
                    <% } %>
                        <li id="spot_prev" style="margin-left:18px">
                            <a href="javascript://" id="rs-prev" data-action="prev" alt="previous">previous</a>
                        </li>
                        <li id="spot_next">
                            <a href="javascript://" id="rs-next" data-action="next" alt="next">next</a>
                        </li>
                </ul>
            <% } %>
        </div>
    </div>