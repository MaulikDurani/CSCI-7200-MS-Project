document.querySelectorAll("[data-ga-event]").forEach((button) => {
  button.addEventListener("click", function () {
    let action = button.getAttribute("data-ga-event"); // Get the button action
    gtag("event", action, {
      event_category: "User Interaction",
      event_label: action, // Send the unique action to GA4
    });
  });
});