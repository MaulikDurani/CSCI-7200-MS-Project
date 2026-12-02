require('sfAbTest', function(sfAbTest){
        sfAbTest.get(13136, true, function(test){
            if(test.value === 1){
              $('.car-rental-hint-text').data('hint-order', 'random');
            } else if (test.value ===2) {
              $('.car-rental-hint-text').data('hint-order', 'fixed');
            }
        });
    });