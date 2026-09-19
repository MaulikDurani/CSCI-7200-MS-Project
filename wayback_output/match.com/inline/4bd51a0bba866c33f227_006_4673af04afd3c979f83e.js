var loggedIn ='/cpx/_components/loggedIn/';
    $jq.ajax({
        type:'get',
        url: loggedIn, 
        cache: false
    })
    .done(function (data) {
        var result = JSON.parse(data.split(':|:')[0]);
        //console.log('loggedInData', result)
        if(result.loggedIn == true){
            window.location.href = "/mymatch/index";
        }
    });