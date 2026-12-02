
  var msgToParent = {"status":"LOADED","msg":"Welcome"};
  msgBack(msgToParent);

  function msgBack(msg){
    if (window.parent === window) {
      return;
    }
    if ("undefined" === msg){
      return;
    }
    window.parent.postMessage(msg, '*' /* REPLACE BY TOP LEVEL DOMAIN! */);  
  }

  window.addEventListener('message', (event) => {
    try{
      if (event.data){
        let payload = {};

        if (event.data.pageId){
            payload.pageId = event.data.pageId;
        } else {
          payload.pageId = 0;
        }
        if (event.data){
          payload.returnUrl = event.data.returnUrl;
        }
        if (event.data.displayName){
            var nameSplit = event.data.displayName.split(' ');
            payload.fname = nameSplit[0];
            payload.lname = nameSplit[1];
        }
        if (event.data.csrf){
            payload.csrf = event.data.csrf;
        }
        if (event.data.idToken){
            payload.id_token = event.data.idToken;
            payload.id_email = event.data.id;
        }        
        if (payload.id_token || payload.csrf){
          payload.isAjax = true;
          $.ajax({
              type: 'POST',
              url: '/signin/id',
              data: payload
          }).done(function(data) {
              if(data) {
                try{
                  msgBack(data);
                } catch (err){
                  console.log(err);
                }
              }
          }).fail(function(data) {
              let errMsg = {};
              errMsg.status = 'ERR';
              errMsg.error = 'Ajax call error';
              errMsg.msg = 'Oops! Something went wrong';

              msgBack(errMsg);
              console.log(data);
          });
        }
      } else {
          document.getElementById("id_token").value = "???";
      }
    } catch (err){
        window.parent.postMessage(err, '*' /* REPLACE BY TOP LEVEL DOMAIN! */);
    }
  });
