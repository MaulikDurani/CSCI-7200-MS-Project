if (typeof promise_memberData_dataLoaded !== 'undefined') {
            jQuery.when(promise_memberData_dataLoaded).then(function () {
              if (typeof _MEMBER_DATA !== 'undefined' && _MEMBER_DATA) {
                document.getElementById('recommendations_favorites_callout').style.display = '';
              }
            });
          }