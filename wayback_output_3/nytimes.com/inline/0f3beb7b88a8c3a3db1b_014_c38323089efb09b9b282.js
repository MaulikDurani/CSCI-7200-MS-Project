require.config({
        paths: {
          'nytint/email-subscriber' : 'https://int.nyt.com/applications/email-subscriber/client'
        }
      });
      
      require(['foundation/main'], function() {
        require(['nytint/email-subscriber'], function(Subscriber) {
          Subscriber.setup({
            containerId: 'summer-email-widget',
            productCode: 'SUM',
               text: {unregisteredButton: 'Sign Up',
            unregisteredPlaceholder: 'Get Summer in the City by email',
            registeredButton: 'Sign Up',
            alreadySubscribedMessage: 'You are already subscribed.',
            thanksMessage: 'You’ve signed up as %email%',
            emailPreferencesLinkText: 'Update your mail preferences »',
            errorMessage: 'Error submitting, please try again.',
            registeredWelcome: 'Get Summer in the City by email'}
          });
      
          setTimeout(function(){
              var widget = document.getElementById('summer-email-widget');
              var container = widget.getElementsByTagName('div')[0];
              var form = widget.getElementsByTagName('form')[0];
              var status = container.getAttribute('data-status');
              var notify = widget.getElementsByClassName('notify-email')[0];
              
              if(notify !== undefined){
      
                 var origtext = notify.getAttribute('placeholder');
                 var newtext = 'Please enter your email address';
                 var button = container.getElementsByTagName('button')[0];
      
                 widget.setAttribute('class','clearfix');
      
                 notify.addEventListener('mouseover',function(){
                   notify.setAttribute('placeholder',newtext);
                 }); 
      
                 notify.addEventListener('mouseout',function(){
                   notify.setAttribute('placeholder',origtext);
                 });
      
                 notify.addEventListener('focus',function(){
                   notify.setAttribute('placeholder','');
                 });
      
              }
      
              if(form !== undefined){
                 notify.addEventListener('keyup',function(){
                  form.setAttribute('class','dirtyform');
                 });
                 container.setAttribute('class','not-signedin');
              } else {
                 container.setAttribute('class','signedin');
              }
          },2000);
      
        });
      });