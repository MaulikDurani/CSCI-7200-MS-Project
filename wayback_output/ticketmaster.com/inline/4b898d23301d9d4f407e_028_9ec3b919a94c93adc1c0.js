//<![CDATA[
        function showDefaultHeader(){
            jQuery("#site-header,.search-textfield,.search-button").css("visibility", "visible");
        }
        function blueHeader(ab_test) {            if(ab_test=="blue"){
                if (member_name != null) {
                    jQuery(".account-name").html(member_name);
                }
                TM.global_header.TU.searchPlaceholder = "What are you looking for?";
                search_text = TM.global_header.TU.searchPlaceholder;

                jQuery("#search_input")
                    .attr("title", TM.global_header.TU.searchPlaceholder)
                    .attr('value', jQuery('<span>').html("What are you looking for?").text());
                updateInputText('search_input');
                var StyleSheetHeaderBlue = 'http://s1.ticketm.net/en-us/css/fba135d3259e51184ea087a53a4ab0c4/rebrand_smvp/tm/header_blue.css';
                if (document.createStyleSheet) {
                    document.createStyleSheet(StyleSheetHeaderBlue);
                }
                else {
                    var styles = "@import url(' " + StyleSheetHeaderBlue + " ');";
                    var newSS = document.createElement('link');
                    newSS.rel = 'stylesheet';
                    newSS.href = 'data:text/css,' + escape(styles);
                    document.getElementsByTagName("head")[0].appendChild(newSS);
                }
            }else{
                    showDefaultHeader();
            }        }        /* blue_header_ab the snipped will add the blueHeader() call */        //]]>