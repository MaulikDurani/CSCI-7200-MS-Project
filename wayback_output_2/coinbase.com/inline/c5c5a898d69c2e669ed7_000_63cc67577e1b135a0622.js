const assets = ['https://assets.coinbase.com/assets/webpack-runtime-91e5c397784ce4a39d50.js','https://assets.coinbase.com/assets/polyfill-db0e8e28ea75daa2320a.chunk.js','https://assets.coinbase.com/assets/react-f324e12f1e9686fa11bc.chunk.js','https://assets.coinbase.com/assets/vendors~main-f65bca318cd99874c3e4.chunk.js','https://assets.coinbase.com/assets/main-7a075db14a8f5a8bd667.chunk.js']
              const p = performance;
              const doc = document;
              p.mark('launch_sequence_start');
              const endMark = (n) => {
                p.mark(n+'_end');
                p.measure(n, n+'_start', n+'_end');
              };
              const loadAssets = () => {
                assets.forEach((asset, i) => {
                  const script = doc.createElement('script');
                  script.src = asset;
                  doc.head.appendChild(script);
                });
                endMark('liftoff');
              }
              const getCookie = (name) => {
                const value = "; " + document.cookie;
                const parts = value.split("; " + name + "=");
                if (parts.length == 2) return parts.pop().split(";").shift();
              };
              const trackExposure = () => {
                const el = document.getElementById('debug-experiment-group');
                if (el) {
                  const group = el.dataset.experimentGroup;
                  const url = el.dataset.exposureUrl;
                  const id = getCookie('coinbase_device_id');

                  const testName = el.dataset.experimentLogName;
                  if (group && window.fetch) {
                    fetch(url + '/track-exposures', {
                      method: 'POST',
                      mode: 'no-cors',
                      headers: {
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify([{
                        test_name: testName,
                        group_name: group,
                        subject_id: id,
                        subject_type: 'device',
                        exposed_at: Date.now(),
                        platform: 'web',
                      }]),
                    });
                  }
                }
              }
              doc.addEventListener('readystatechange', listener = () => {
                if (doc.readyState === 'interactive') {
                  endMark('launch_sequence');
                  doc.removeEventListener('readystatechange', listener);
                  p.mark('liftoff_start');
                  setTimeout(() => {
                    loadAssets();
                  });
                  try {
                    trackExposure();
                  } catch (e) {}
                }
              });