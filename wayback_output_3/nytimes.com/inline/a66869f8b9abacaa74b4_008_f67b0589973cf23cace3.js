(function() {
    var NYTG_ASSETS = "http://graphics8.nytimes.com/newsgraphics/2015/02/18/oscars-hp/4b92b3b3fbf92d32599e37d506a6cac7838fbd13/";
    require(['foundation/main'], function() {
    require(['jquery/nyt'], function($) {

        var currentData = null;
        var lastGuid = null;
        var $el = $('#oscars-photo-container');
        var $currentTwoUp = null;
        var $prevTwoUp = null;

        var updateData = function() {

            var req = $.ajax({
                url: 'http://int.nyt.com/data/redcarpetpromo/grammys2016.json'
            });


            return req.then(function(response) {
                var newData = response.contents['oscars_2015:red_carpet:latest_photos'][0];
                if (currentData == null || newData.updated_at > currentData.updated_at) {
                    newData.latest_items = newData.latest_items.filter(function(entry){
                        // We only use vertical photos, so filter out any that don't have one.
                        if (!entry.image) return false;
                        if (!entry.image.crops.master495) return false;
                        if (entry.image.crops.master495.width > entry.image.crops.master495.height) return false;
                        return true;
                    });
                    currentData = newData
                }
            })
        };

        var getNextEntries = function() {
            var data = null;

            // If we don't find the last one, just default back to zero.
            var nextIndex = 0;
            if (lastGuid != null) {
                for (var x=0;x<currentData.latest_items.length ;x++) {
                    if (currentData.latest_items[x].guid != lastGuid) continue;
                    nextIndex = x + 1;
                    break;

                }
            }
            data = [currentData.latest_items[nextIndex]];
            if (nextIndex < currentData.latest_items.length - 2) {
                data.push(currentData.latest_items[nextIndex + 1])
            } else {
                data.push(currentData.latest_items[0])
            }
            lastGuid = data[1].guid;
            return data;
        }

        var renderNext = function() {
            try {
                //IE9 needs this. NO idea why.
                //console.log('drawing')
            } catch (ex) {

            }
            var data = getNextEntries();
            var $newTwoUp = $('<div class="photos"/>')
            var $imgs = $.map(data,function(i, idx){
                var $i = $('<img/>');
                $i.addClass('photo-' + idx)
                $i.attr('src',i.image.crops.master495.url);
                return $i;
            });
            

            var $credit = $('<div class="photocredit"></div>');
            var creditText = "Photographs by " + data[0].image.credit;
            if (data[0].image.credit != data[1].image.credit) {
                creditText += "; " + data[1].image.credit;
            }

            $credit.html(creditText);

            var $caption = $('<div class="caption"/>');
            if (data[0].image.headline === data[1].image.headline ){
              $caption.html(data[0].image.headline);
            }else {
            $caption.html(data[0].image.headline + '; ' + data[1].image.headline);
          }
           $newTwoUp.append($imgs, $credit, $caption);

  //          $newTwoUp.append($imgs, $credit);
            $el.append($newTwoUp);

            if (!$currentTwoUp) {
                // We don't have an existing one, so just inject it. THEN
                // create the next one and set the timer to display it.
                $currentTwoUp = $newTwoUp;
                return renderNext();
            }

            $newTwoUp.addClass('next');
            setTimeout(function() {

                if ($prevTwoUp) {
                    $prevTwoUp.remove()
                }

                $newTwoUp.removeClass('next');
                $currentTwoUp.addClass('prev');
                $prevTwoUp = $currentTwoUp;
                $currentTwoUp = $newTwoUp;
                renderNext();
            },8000);

        }

        updateData()
        .then(renderNext)
        setInterval(updateData,10000)
    
    })
    })
})()