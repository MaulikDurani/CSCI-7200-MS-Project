$(document).ready(function() {
  // Select all buttons with the attribute 'data-signup="true"'
  $('[data-signup="true"]').on('click', function() {
    // Track the click with MetaPixel (Facebook Pixel)
    fbq('track', 'SignUpButtonClick'); // You can change this event name if needed

    // Optionally, log the event for debugging
    console.log('Sign Up Button Clicked');
  });
});