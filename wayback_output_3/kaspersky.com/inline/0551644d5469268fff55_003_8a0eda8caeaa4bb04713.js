var scriptTag = document.getElementById("embeddedbuyblock");
  console.log(scriptTag);
  if(!scriptTag) {
    var importjs =  document.createElement("script");
    importjs.id = "embeddedbuyblock";
    importjs.src = "/resources/js/usercontrols/embedded-buy-block/embedded-buy-block.js";
    document.body.appendChild(importjs);
  }