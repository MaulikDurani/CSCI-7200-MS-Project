<li class="scratchpad-item flight-detail">
        <a href="{{deepLinkUrl}}" class="item-link" data-onclick="">
            <div class="item-data">
                {{#each legs}}
                <h4 class="item-title {{#if @index}}item-group-gap{{/if}}">{{departureAirportCode}} to {{arrivalAirportCode}}</h4>
                <p class="item-date">
                    <span class="departure-date">{{departureDate}}</span><!--
                --><span class="time-range">{{departureTime}} - {{arrivalTime}}</span>
                    {{#if numberOfDays}}<span class="number-of-days">+{{numberOfDays}}</span>{{/if}}
                </p>
                {{/each}}
                <div class="item-price-urgency"><strong class="price">{{formattedPricePerPerson}}</strong><p class="item-nested">{{lastSeen}}</p></div>
                <span class="item-img-icon">
                    {{#each legs}}
                    <span class="icon {{#if @index}}item-group-gap{{/if}}">

<figure class="image aspect-ratio1-1 airline-image" data-media-type="image" data-lazy="true" data-src="//images.trvl-media.com/media/content/expus/graphics/static_content/fusion/v0.1b/images/airlines/vector/s/{{#if airlineImageFileName}}{{airlineImageFileName}}{{else}}multiple_airlines_logo{{/if}}_sq.svg" data-alt="{{#if airlineImageFileName}}{{airlineName}} logo{{else}}Multiple Airlines logo{{/if}}" data-aspect-ratio="1-1" data-svgfallback="//images.trvl-media.com/media/content/expus/graphics/static_content/fusion/v0.1b/images/airlines/s/{{airlineImageFileName}}_sq.jpg" data-class="tile-media"><noscript><img src="//images.trvl-media.com/media/content/expus/graphics/static_content/fusion/v0.1b/images/airlines/vector/s/{{#if airlineImageFileName}}{{airlineImageFileName}}{{else}}multiple_airlines_logo{{/if}}_sq.svg" alt="{{#if airlineImageFileName}}{{airlineName}} logo{{else}}Multiple Airlines logo{{/if}}" class="tile-media"/></noscript></figure>
                    </span>
                    {{/each}}
                </span>
            </div>
        </a>
    </li>