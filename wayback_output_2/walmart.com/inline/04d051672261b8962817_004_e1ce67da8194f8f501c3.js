window._entryCallbacks = [];
          window._entry = function (callback) {
            window._entryCallbacks.push(callback);
          };
          window._wpEntryCallbacks = [];
          window._wpEntry = function (callback) {
            window._wpEntryCallbacks.push(callback);
          };