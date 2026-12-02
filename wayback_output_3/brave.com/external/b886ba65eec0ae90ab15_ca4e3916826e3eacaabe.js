// <stdin>
var CardCarousel = class extends HTMLDivElement {
  constructor() {
    super();
    this.classList.add("scrollbar-hidden");
    const cardContainer = this.querySelector("[data-card-carousel-items-container]") || this;
    const parentElement = this.querySelector("[data-card-carousel-items-container]") ? cardContainer.parentElement : this.parentElement;
    const firstItem = this.querySelector("[data-card-carousel-item]:first-of-type");
    const lastItem = this.querySelector("[data-card-carousel-item]:last-of-type");
    const controlsTmpl = this.querySelector("template#controls");
    const controlsContainer = controlsTmpl.content.querySelector(".controls-container");
    const backwardButton = controlsTmpl.content.querySelector("[data-direction=backward]");
    const forwardButton = controlsTmpl.content.querySelector("[data-direction=forward]");
    backwardButton.style.visibility = "hidden";
    forwardButton.style.visibility = "hidden";
    this.parentElement.appendChild(controlsTmpl.content);
    const resizeObserver = new ResizeObserver((entries) => {
      entries.forEach((container) => {
        if (container.contentRect.width < cardContainer.scrollWidth) {
          controlsContainer.style.display = "";
        } else {
          controlsContainer.style.display = "none";
        }
      });
    });
    resizeObserver.observe(parentElement);
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target === firstItem) {
            backwardButton.style.visibility = "hidden";
          } else if (entry.target === firstItem) {
            backwardButton.style.visibility = "visible";
          }
          if (entry.isIntersecting && entry.target === lastItem) {
            forwardButton.style.visibility = "hidden";
          } else if (entry.target === lastItem) {
            forwardButton.style.visibility = "visible";
          }
        });
      },
      { root: this, threshold: 1 }
    );
    intersectionObserver.observe(firstItem);
    intersectionObserver.observe(lastItem);
    controlsContainer.addEventListener("click", (e) => {
      const scrollContainerVisibleWidth = this.offsetWidth;
      const targetButton = e.target.closest("[data-direction]");
      if (targetButton?.dataset?.direction === "forward") {
        this.scrollBy({ left: scrollContainerVisibleWidth, behavior: "smooth" });
      } else if (targetButton?.dataset?.direction === "backward") {
        this.scrollBy({ left: -1 * scrollContainerVisibleWidth, behavior: "smooth" });
      }
    });
  }
};
customElements.define("card-carousel", CardCarousel, { extends: "div" });
