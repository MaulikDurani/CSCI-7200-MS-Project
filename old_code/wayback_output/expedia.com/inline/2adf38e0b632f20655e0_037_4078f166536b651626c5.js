if (true) {
                var expDate = new Date();
                expDate.setDate(expDate.getDate() + 30000);
                document.cookie = "stop_mobi=yes; expires=" + expDate.toString() + "; path=/";
            }