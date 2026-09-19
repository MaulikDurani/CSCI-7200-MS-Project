if(location.hostname.indexOf('sportsbook') >= 0){              
              const script1 = document.createElement("script");
              script1.defer = true;
              const script2 = document.createElement("script");
              script2.defer = true;
              
              if (location.hostname.indexOf('test') >= 0 || location.hostname.indexOf('localhost') >= 0) {
                script1.src = 'https://api.draftkingstest.com/eventstreams/v1/sdk/webeventtracker.js';
                script2.src = 'https://api.draftkingstest.com/eventstreams/v1/sdk/webeventtrackershim.js';
                
                document.head.appendChild(script1);
                document.head.appendChild(script2);

              } else if((location.hostname.indexOf('preprod') >= 0)){
                script1.src = 'https://api.draftkingspreprod.com/eventstreams/v1/sdk/webeventtracker.js';
                script2.src = 'https://api.draftkingspreprod.com/eventstreams/v1/sdk/webeventtrackershim.js';
              
                document.head.appendChild(script1);
                document.head.appendChild(script2);
              } else{
                script1.src = 'https://api.draftkings.com/eventstreams/v1/sdk/webeventtracker.js';
                script2.src = 'https://api.draftkings.com/eventstreams/v1/sdk/webeventtrackershim.js';
              
                document.head.appendChild(script1);
                document.head.appendChild(script2);
              }
            }