/* Add the page to the report a bug link */
          var bugLink = document.querySelector('#report-a-bug');
          bugLink.href += '?body=%0a%0a%0a---%0a*Reported%20from:%20' + location.href + '*';