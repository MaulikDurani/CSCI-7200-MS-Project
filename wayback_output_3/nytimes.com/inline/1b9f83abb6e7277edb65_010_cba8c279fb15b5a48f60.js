var container = document.querySelector("#hp-live-band-container");
var band = document.querySelector("#hp-live-band-list");
function debounce(callback, timeout) {
  let timeoutId;
  return function() {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback();
    }, timeout);
  };
}
function handleLiveBandOverflow() {
  if (band.offsetWidth > container.offsetWidth) {
    container.style.justifyContent = "flex-start";
  } else {
    container.style.justifyContent = "center";
  }
}
;
var debouncedLiveBandFn = debounce(handleLiveBandOverflow, 250);
if (band) {
  window.addEventListener("resize", debouncedLiveBandFn);
  handleLiveBandOverflow();
}