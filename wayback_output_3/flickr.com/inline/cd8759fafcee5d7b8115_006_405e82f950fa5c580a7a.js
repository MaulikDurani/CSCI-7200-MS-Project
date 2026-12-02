$(document).ready(function() {
  // Select all buttons with the attribute 'data-signup="true"'
  $('[data-proupgrade="true"]').on('click', function() {
    // Track the click with MetaPixel (Facebook Pixel)
    fbq('track', 'ProUpgradeButtonClick'); // You can change this event name if needed

    // Optionally, log the event for debugging
    console.log('Pro Upgrade Button Clicked');
  });
});