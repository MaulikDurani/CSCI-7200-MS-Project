function feedbackModalActions() {
    var feedbackIcons = document.querySelectorAll('.js-feedback-icon');
    var feedbackQuestion = document.querySelector('.js-feedback-question');
    var feedbackResult = document.querySelector('.js-feedback-result');
    var feedbackModal = document.querySelector('.js-feedback-modal');
    var feedbackModalDialog = feedbackModal.querySelector('.js-modal-dialog');
    var feedbackModalCloseButton = feedbackModal.querySelector('.js-modal-close');
    var feedbackModalOpenButton = document.querySelector('.js-feedback-button');

    function openModal() {
      feedbackModal.classList.remove('u-hide');
      feedbackModal.setAttribute('aria-hidden', false);
    }

    function closeModal() {
      feedbackModal.classList.add('u-hide');
      feedbackModal.setAttribute('aria-hidden', true);
    }

    function sendGAEvent(eventCategory, eventAction, eventLabel, eventValue) {
      dataLayer.push({
        event: 'GAEvent',
        eventCategory: eventCategory,
        eventAction: eventAction,
        eventLabel: eventLabel,
        eventValue: eventValue
      });
    }

    feedbackIcons.forEach(function(icon) {
      var eventAction = icon.getAttribute('data-event-action');
      var eventLabel = icon.getAttribute('data-event-label');

      icon.addEventListener('click', function() {
        feedbackQuestion.classList.add('u-hide');
        feedbackResult.classList.remove('u-hide');
        sendGAEvent('2018 site feedback', eventAction, eventLabel);
      });
    });

    feedbackModalOpenButton.addEventListener('click', openModal);
    feedbackModalCloseButton.addEventListener('click', closeModal);

    feedbackModal.addEventListener('click', function(e) {
      closeModal();
    });

    feedbackModalDialog.addEventListener('click', function(e) {
      e.stopPropagation();
    });

    document.addEventListener('keyup', function(e) {
      var escKeyCode = 27;

      if (e.keyCode === escKeyCode) {
        closeModal();
      }
    });
  }

  feedbackModalActions();