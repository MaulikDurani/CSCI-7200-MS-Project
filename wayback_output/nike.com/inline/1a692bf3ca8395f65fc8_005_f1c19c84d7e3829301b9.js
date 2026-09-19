document.addEventListener("readystatechange", function(event) {
  if (event.target.readyState === "complete") {
    Array.prototype.slice.call(document.querySelectorAll("[data-src]")).forEach(function(script) {
      if (!script.getAttribute("data-privacycheck") && !script.getAttribute("data-dcmcheck")) {
        script.setAttribute("src", script.getAttribute("data-src"));
      }
    });
  }
});