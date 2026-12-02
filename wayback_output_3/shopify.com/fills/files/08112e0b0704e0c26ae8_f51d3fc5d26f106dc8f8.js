window.addEventListener("load", (event) => {
                window.parent.postMessage({
                  key: '_epik_localstore',
                  value: window.localStorage.getItem('_epik_localstore')
                }, "*")
              }, false);