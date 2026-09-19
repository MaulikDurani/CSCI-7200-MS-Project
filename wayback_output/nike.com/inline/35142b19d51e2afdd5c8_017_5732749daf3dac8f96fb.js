var loaded = [];
   window.__NUM_ENTRIES__ = 2;
   window.oesl = function(event) {
    if(event.type === "load") loaded.push(event.target.src);
    if(loaded.length === window.__NUM_ENTRIES__) {
      window.handOver(window.__HANDOVER_STATE__ || {});
    }
   }