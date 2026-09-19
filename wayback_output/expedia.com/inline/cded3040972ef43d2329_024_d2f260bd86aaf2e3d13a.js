<li class="scratchpad-item">
        <a href="{{deepLinkUrl}}" class="item-link" data-onclick="">
            <div class="item-data">
                <span class="item-img-icon"><span class="icon icon-hotelsalt" aria-hidden="true"></span></span>
                <h4 class="item-title">{{localizer "hotels" destination }}</h4>
                <p class="item-date">{{localizer "fromToHyphen" checkInDate checkOutDate}}</p>
                {{#if amount}}
                <div class="item-price-urgency"><strong class="price">{{price}}</strong><p class="item-package-meesage">{{localizer "hotelSearchAvgPerNight"}}</p> <p class="item-nested">{{localizer "asOfDate" lastSeenDate}}</p></div>
                {{else}}
                <div class="item-price-urgency"><strong class="price"></strong><p class="item-nested">See price</p></div>
                {{/if}}
                <p class="item-watches item-nested">{{#if viewCount}}<span>{{localizer "othersSearching" viewCount}}</span>{{/if}}&nbsp;</p>
            </div>
        </a>
    </li>