document.addEventListener("DOMContentLoaded", function(event) {
        if (document.querySelector('#sendgrid-subscription-widget') !== null) {  
            var submit_btn = document.getElementById("sg-submit-btn");
            var wrapper = document.getElementById("sendgrid-subscription-widget");
            var form = document.getElementById("sg-widget");
            
            submit_btn.addEventListener("click",function(e){
                e.preventDefault();

                if (document.getElementById('sg_signup_first_name')) {
                    first_name_field = document.getElementById('sg_signup_first_name');
                    first_name = stripHTML(document.getElementById('sg_signup_first_name').value);
                    if (!first_name && typeof wrapper.dataset.nameerror != 'undefined') {
                        name_error = wrapper.dataset.nameerror;
                        first_name_field.className += ' required';
                        show_response(name_error, 'error');
                        return;
                    }
                    
                    first_name_field.classList.remove('required');
                }

                if (document.getElementById('sg_signup_last_name')) {
                    last_name_field = document.getElementById('sg_signup_last_name');
                    last_name_val = stripHTML(document.getElementById('sg_signup_last_name').value);
                    if (!last_name_val && typeof wrapper.dataset.nameerror != 'undefined') {
                        name_error = wrapper.dataset.nameerror;
                        last_name_field.className += ' required';
                        show_response(name_error, 'error');
                        return;
                    }
                    
                    last_name_field.classList.remove('required');
                }

                var email = '';
                if (document.getElementById('sg_email')) {
                    email_field = document.getElementById('sg_email');
                    email = stripHTML(document.getElementById('sg_email').value);
                } else {
                    email_field = document.getElementById('email');
                    email = stripHTML(document.getElementById('email').value);
                }

                if(!email || !isValidEmailAddress(email)) {
                    
                    var email_error = 'Please enter a valid email address'
                    if (typeof wrapper.dataset.emailerror != 'undefined') {
                        email_error = wrapper.dataset.emailerror;
                    } 
                    email_field.className += ' required';
                    show_response(email_error, 'error');
                    return;
                }
                email_field.classList.remove('required');


                //get and post custom form fields if they exist
                var custom_fields = [];
                if (document.querySelector('.sg_custom') !== null) {
                    custom_fields_input = document.getElementsByClassName("sg_custom");
                    for(var i = 0; i < custom_fields_input.length; i++) {
                        custom_fields[i] = {};
                        var custom_field = document.getElementsByName(custom_fields_input[i].name)[0];                 
                        if (custom_field.hasAttribute('required')) {

                            if (custom_field.type == 'checkbox' && !custom_field.checked == true || custom_field.value == '') {
            
                                custom_field.className += ' required';
                                //custom_field.focus();
                                submit_btn.disabled = false; 
                                if (typeof wrapper.dataset.customfieldserror != 'undefined') {
                                    customfieldserror = wrapper.dataset.customfieldserror;
                                } 

                                show_response(customfieldserror, 'error');
                                return;
                            } 
                        } 

                        //set the value of checkbox inputs to yes if checked
                        if (custom_field.type == 'checkbox' && custom_field.checked == true) {
                            custom_fields_input[i].value = 'yes';
                        }

                        custom_field.classList.remove('required');
                        custom_fields[i]['key'] = custom_fields_input[i].name;
                        custom_fields[i]['value'] = stripHTML(custom_fields_input[i].value);

                    }
                }

                if (document.getElementById('sg_consent_checkbox')) {
                    sg_consent_checkbox = document.getElementById('sg_consent_checkbox');
                    if (!sg_consent_checkbox.checked == true) {

                        var checkbox_error = 'Please tick the box to accept our conditions'
                        if (typeof wrapper.dataset.checkboxerror != 'undefined') {
                            checkbox_error = wrapper.dataset.checkboxerror;
                        }
                        sg_consent_checkbox.className += ' required';
                        show_response(checkbox_error, 'error');
                        return;
                    } 
                    sg_consent_checkbox.classList.remove('required');
                }

                submit_btn.disabled = true; 
                submitFormAjax(custom_fields);
              
            },false);
            
          
            function submitFormAjax(custom_fields)
            {
                var url = 'https://app.sgwidget.com/v2/api/newsletter-signup';
                //var url = 'https://sgwidget.test/v2/api/newsletter-signup';
                
                var email = '';
                var first_name = '';
                var last_name = '';

                if (document.getElementById('sg_email')) {
                    email = stripHTML(document.getElementById('sg_email').value);
                } else {
                    email = stripHTML(document.getElementById('email').value);
                }

                if (document.getElementById('sg_signup_first_name')) {
                    first_name = stripHTML(document.getElementById('sg_signup_first_name').value);
                }
                if (document.getElementById('sg_signup_last_name')) {
                    last_name = stripHTML(document.getElementById('sg_signup_last_name').value);
                }

                var data = new FormData();
                data.append('email', email);
                data.append('first_name', first_name);
                data.append('last_name', last_name);
                data.append('token', form.dataset.token);

                if (custom_fields.length > 0) {
                    data.append('custom_fields', JSON.stringify(custom_fields));
                } 

                var xmlhttp = window.XMLHttpRequest ?
                    new XMLHttpRequest() : new ActiveXObject("Microsoft.XMLHTTP");

                xmlhttp.open("POST", url, true);
                xmlhttp.onload = function () {
                    var resp = JSON.parse(xmlhttp.responseText);
                    if (xmlhttp.status == 200) {
                        if(resp.message.indexOf('error') !== -1) {
                            submit_btn.disabled = false; 
                            show_response(resp.message, 'error');
                        } else {
                            handle_successful_signup(resp, email, first_name, last_name)
                        }
                    } else if (xmlhttp.status == 500) {
                        show_response(resp.message, 'error');

                    }
                };
                xmlhttp.send(data);
            }

            function handle_successful_signup(response, email, first_name, last_name) {
                if (response.success_redirect_url && response.success_redirect_url != '') {
            
                    response.success_redirect_url = response.success_redirect_url + "?email="+email;

                    if (first_name != false) {
                        response.success_redirect_url = response.success_redirect_url + "&first_name="+first_name;
                    }

                    if (last_name != false) {
                        response.success_redirect_url = response.success_redirect_url + "&last_name="+last_name;
                    }

                    window.location = response.success_redirect_url;
                } else {
                    show_response(response.message, 'success');
                }
            }

            function show_response(response, resp_class) {
                document.getElementById("sg-response").className = '';
                document.getElementById("sg-response").className += 'sg-response '+resp_class;
                document.getElementById("sg-response").innerHTML = response;
                document.getElementById("sg-response").style.display = 'block';
                return;
            }

            function stripHTML(text){
               var regex = /(<([^>]+)>)/ig;
               return text.replace(regex, "");
            }

            function isValidEmailAddress(emailAddress) {
                var pattern = /^([a-z\d!#$%&'*+\-\/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+(\.[a-z\d!#$%&'*+\-\/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+)*|"((([ \t]*\r\n)?[ \t]+)?([\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*(([ \t]*\r\n)?[ \t]+)?")@(([a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|[a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF][a-z\d\-._~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]*[a-z\d\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])\.)+([a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|[a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF][a-z\d\-._~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]*[a-z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])\.?$/i;
                return pattern.test(emailAddress);
            };
        }
    });
//# sourceMappingURL=sg-widget.js.map
