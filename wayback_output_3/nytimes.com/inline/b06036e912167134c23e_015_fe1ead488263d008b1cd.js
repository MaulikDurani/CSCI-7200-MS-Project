/** #storylines */
  function getDistance(aprime,bprime){var a=aprime.toLowerCase().trim();var b=bprime.toLowerCase().trim();if(a.length===0)return b.length;if(b.length===0)return a.length;var matrix=[];for(var i=0;i<=b.length;i+=1){matrix[i]=[i]}
  for(var j=0;j<=a.length;j+=1){matrix[0][j]=j}
  for(var _i=1;_i<=b.length;_i+=1){for(var _j=1;_j<=a.length;_j+=1){if(b.charAt(_i-1)===a.charAt(_j-1)){matrix[_i][_j]=matrix[_i-1][_j-1]}else{matrix[_i][_j]=Math.min(matrix[_i-1][_j-1]+1,matrix[_i][_j-1]+1,matrix[_i-1][_j]+1)}}}
  return matrix[b.length][a.length]}

  function getNormalizedDistance(a,b){var normalizationFactor=Math.max(a.length,b.length);return getDistance(a,b)/normalizationFactor}

  (function () {
    try {
      var key = 'nyt-styln-headings';
      var pastItemsRaw = localStorage.getItem(key);
      var pastItems = JSON.parse(pastItemsRaw);
      var headings = document.getElementsByClassName('styln-hp-briefing-subhead');
      for (i = 0; i < headings.length; i += 1) {
        try {
          var headingEl = headings[i];
          var headingId = headingEl.dataset.id;
          var headingText = headingEl.dataset.text;
          var previousHeadings = pastItems[headingId].flat();
          var minDistance = previousHeadings.reduce(function (acc, curr) {
            var dist = getNormalizedDistance(headingText, curr);
            return Math.min(dist, acc);
          }, 1)
          if (minDistance > 0.2) {
            headingEl.parentNode.setAttribute("data-isNew", true);
          }
        } catch(e) {
          // do nothing
         }
      }
    } catch(e) {
      // do nothing
     }
  })();


  function sendResizeToApps() {
    try {
      var el = document.getElementById('styln-hp-lbs');
      var height = Math.ceil(el.offsetHeight);
      var message = JSON.stringify({
        id: 0,
        type: "resize",
        options: { height }
      });
      window.NYTG.enqueue(message);
    } catch(e) { 
      // do nothing
    }
  };
  [0, 100, 500, 1000, 5000, 10000].forEach(ms => window.setTimeout(sendResizeToApps, ms));