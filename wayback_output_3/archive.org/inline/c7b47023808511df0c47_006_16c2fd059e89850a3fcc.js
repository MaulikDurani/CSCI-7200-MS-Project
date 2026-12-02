document.addEventListener('DOMContentLoaded', function() {
          if (typeof AJS === 'undefined') {
            return;
          }
          AJS.createTrackingImage('in_page_executes');
        });