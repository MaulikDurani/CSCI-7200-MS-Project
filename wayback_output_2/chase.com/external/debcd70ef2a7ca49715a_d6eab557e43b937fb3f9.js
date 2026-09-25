(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[601],{5949:function(t,o,s){Promise.resolve().then(s.bind(s,2131))},2131:function(t,o,s){"use strict";s.r(o),s.d(o,{default:function(){return c}});var e=s(7437),a=s(2265);let n=t=>{let{children:o,language:s="en-US",redirectURL:a,isLogoff:n=!1}=t;return(0,e.jsxs)("html",{lang:"en"===s?`${s}-US`:s,children:[(0,e.jsxs)("head",{children:[a&&(0,e.jsx)("script",{id:"languageToggle",dangerouslySetInnerHTML:{__html:`
    function getCookieValue(cookieName) {
        let value = '; ' + document.cookie;
        let parts = value.split('; ' + cookieName + '=');
        if (parts.length === 2) return parts.pop().split(';').shift();
      }
      var PC_1_0Cookie = getCookieValue('PC_1_0');

      var cookieExists = PC_1_0Cookie ? PC_1_0Cookie : null;
      var localeExists = decodeURIComponent(cookieExists).match('(^||)\\s*locale\\s*=\\s*([^|]+)');

      var language = localeExists ? localeExists.pop().substring(0,2).toLowerCase() : null;

      var pageLanguageAttribute = document.querySelector('html').getAttribute('lang')
      var pageLanguage = pageLanguageAttribute ? pageLanguageAttribute.substring(0,2).toLowerCase() : null

      if('${a}' && pageLanguage && (pageLanguage === "en" || pageLanguage === "es") && language && (language === "en" || language === "es") && language !== pageLanguage) {
        window.location.href = '${a}';
      }
    `}}),n&&(0,e.jsx)("script",{id:"logoffredirect",dangerouslySetInnerHTML:{__html:`
    function getCookieValue(cookieName) {
      let value = '; ' + document.cookie;
      let parts = value.split('; ' + cookieName + '=');
      if (parts.length === 2) return parts.pop().split(';').shift();
    }
    var LogOffCookie = getCookieValue('_logofftype');
    var LogOffCookieExists = LogOffCookie ? LogOffCookie : null;
    if(!LogOffCookieExists ) {
      window.location.href = '/';
    } 
    `}}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-bold.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-light.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-semibold.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-italic.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-semibold-italic.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-bold-italic.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-extrabold-italic.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-extrabold.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preload",href:"https://asset.chase.com/content/dam/cpo-static/fonts/opensans-light-italic.woff2",as:"font",type:"font/woff2",crossOrigin:""}),(0,e.jsx)("link",{rel:"preconnect",href:"https://reco.chase.com",crossOrigin:"anonymous"}),(0,e.jsx)("style",{dangerouslySetInnerHTML:{__html:`
              @font-face {
                font-family: "Open Sans";
                font-style: normal;
                font-weight: 300;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-light.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-light.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: italic;
                font-weight: 300;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-light-italic.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-light-italic.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: normal;
                font-weight: 400;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: italic;
                font-weight: 400;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-italic.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-italic.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: normal;
                font-weight: 600;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-semibold.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-semibold.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: italic;
                font-weight: 600;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-semibold-italic.woff2") format("woff2"),
                url(https://asset.chase.com/content/dam/cpo-static/fonts/opensans-semibold-italic.woff) format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: normal;
                font-weight: 700;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-bold.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-bold.woff2") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: italic;
                font-weight: 700;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-bold-italic.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-bold-italic.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: normal;
                font-weight: 900;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-extrabold.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-extrabold.woff") format("woff");
                font-display: swap;
              }

              @font-face {
                font-family: "Open Sans";
                font-style: italic;
                font-weight: 900;
                src: url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-extrabold-italic.woff2") format("woff2"),
                url("https://asset.chase.com/content/dam/cpo-static/fonts/opensans-extrabold-italic.woff") format("woff");
                font-display: swap;
              }
            `.replace(/(\s\s+|[\t\n])/g," ").trim()}})]}),(0,e.jsx)("body",{children:o})]})};class f extends a.Component{static getInitialProps(t){let{res:o,err:s}=t,e=o?o.statusCode:s?s.statusCode:null;return 400===e&&(o.statusCode=404,e=404),{statusCode:e}}render(){return(0,e.jsxs)(n,{children:[(0,e.jsx)("style",{children:`
            a {
              color: -webkit-link;
              cursor: pointer;
              text-decoration: underline;
            }
            p {
                margin: 8px 0 8px 0;
                padding: 0;
            }`}),(0,e.jsxs)("div",{style:{margin:"8px"},children:[(0,e.jsx)("h1",{children:404===this.props.statusCode?"Page Not Found":"Internal Server Error"}),(0,e.jsxs)("p",{children:["The requested URL was resulted in an Error. Click"," ",(0,e.jsx)("a",{href:"https://www.chase.com/",children:"here"})," to go chase.com"]}),(0,e.jsxs)("p",{children:["You can also find information related to"," ",(0,e.jsx)("a",{href:"https://www.chase.com/online/Home-Lending/mortgages.htm",children:"Home Lending"}),","," ",(0,e.jsx)("a",{href:"https://www.chase.com/online/commercial-bank/commercial-bank.htm",children:"Commercial Banking Services"}),","," ",(0,e.jsx)("a",{href:"https://www.chase.com/index.jsp?pg_name=ccpmapp/platinum/home/page/pfs_home",children:"Chase Premier Platinum"}),", ",(0,e.jsx)("a",{href:"https://www2.chase.com/credit-cards",children:"Credit Card"})," and"," ",(0,e.jsx)("a",{href:"https://www.chase.com/online/auto-loan/car-loan.htm",children:"Auto Loans"})," ","from this site."]}),(0,e.jsx)("p",{children:"Thank you for visiting Chase.com."})]})]})}}var c=f}},function(t){t.O(0,[971,115,744],function(){return t(t.s=5949)}),_N_E=t.O()}]);