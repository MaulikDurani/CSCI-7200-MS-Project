(("undefined"!==typeof self?self:this).webpackJsonp=("undefined"!==typeof self?self:this).webpackJsonp||[]).push([[62],{F4wq:function(e,t,i){"use strict";var n=i("FyRH"),o=i.n(n),a=i("ZdST"),s=i("UutA"),l=i("fdrA"),r=i.n(l);let c,d;var m=Object(s.d)(d||(d=c||(c=(e=>e)`
  ${0}
`)),r.a);const u="#0052FF",b="#FFFFFF";var p={lightGrey:"#F1F3F5",darkBlue:"#0A46E4",blue80:"rgba(22, 82, 240, 0.8)"};var f={hidden:-1,normal:0,elevated:1,high:2,backdrop:999,overlay:1e3,top:1001};const g={tiny:"2px",small:"4px",medium:"8px",large:"16px",huge:"24px",enormous:"32px"},v='-apple-system,\nBlinkMacSystemFont,\n"Segoe UI",\n"Roboto",\n"Oxygen",\n"Ubuntu",\n"Cantarell",\n"Fira Sans",\n"Droid Sans",\n"Helvetica Neue",\nsans-serif',h={background:b,backgroundAlt:p.lightGrey,text:"#050F19",textLight:"rgba(17,51,83,0.6)",textAccent:u,textHover:u,textAccentHover:p.blue80,border:"#ECEFF1",buttonFill:u,buttonFillHover:p.darkBlue,buttonText:b,secondaryButtonFill:b,secondaryButtonText:u,white:b,blue:u},_={border:"1px solid "+h.border,noRadius:"0px",subtleRadius:"2px",borderRadius:""+g.small,mediumBorderRadius:""+g.medium,largeBorderRadius:""+g.large,radius:""+g.small,insetRadius:"3px"},x={typeVariant:!1,size:g,fontSize:{tiny:"12px",small:"14px",medium:"16px",large:"18px",huge:"24px",super:"32px",mega:"48px"},fontWeight:{ultraLight:400,thin:400,light:400,regular:400,medium:400,demiBold:500,bold:600,heavy:600},fontFamily:{regular:"'CoinbaseSans', "+v,sans:"'CoinbaseSans', "+v,text:"'CoinbaseText', "+v,display:"'CoinbaseDisplay', "+v,monospace:{fontFamily:'\n  "Monaco",\n  monospace;'}.fontFamily},color:Object.assign({},p,h),border:_,layout:{extraWide:1920,width:1180,padding:24},breakpoints:{giant:1170,desktop:992,tablet:768,phone:560},zIndex:f,_snapshotDisplayName:"defaultTheme",logoKey:"blue"},y="#FFFFFF",N="#1652F0",T="#A5C1FD";const w="#FFFFFF",k="#3773f5",L="#0A0B0D";const I="#1C2F4E";const C={night:{color:{background:"#0D1B32",border:I,text:"#FFFFFF",textAccent:"#1652F0",textLight:"#676A70",backgroundAlt:I},logoKey:"white"},blue:{color:{background:N,border:"#2460E1",text:y,textAccent:y,textLight:y,backgroundAlt:N,textHover:T,textAccentHover:T,buttonFill:y,buttonFillHover:"rgba(255,255,255,0.8)",buttonText:N,secondaryButtonFill:N,secondaryButtonText:y},logoKey:"white"},dark:{color:{background:L,border:"#8A919E"+"20",text:w,textAccent:k,textAccentHover:k,textLight:w,textHover:k,backgroundAlt:L,buttonFill:k,buttonFillHover:k+"92",buttonText:L,secondaryButtonFill:L,secondaryButtonFillHover:L+"98",secondaryButtonText:w},logoKey:"white"}};var M=e=>{const t=C[e];return t?Object.assign({},x,t,{color:Object.assign({},x.color,t.color)}):x};var D=Object(n.createContext)(void 0);const E=["prices","learn","individuals","businesses","developers","company"],$="b0783754-6f36-4a2f-84a2-b4380c1ad2f7",j=1050,A={blue:"https://images.ctfassets.net/q5ulk4bp65r7/7CVqRBllUwseIXWjHInAhV/13238df422bdb9c0d485bda6caa90385/coinbase-logo-svg.svg",white:"https://images.ctfassets.net/q5ulk4bp65r7/7kIsjZt3oxnEIndCVW28pQ/35b4e345e55abddb4e025aae8bd88248/Vector__4_.svg",blueNew:"https://images.ctfassets.net/q5ulk4bp65r7/3TBS4oVkD1ghowTqVQJlqj/2dfd4ea3b623a7c0d8deb2ff445dee9e/Consumer_Wordmark.svg",whiteNew:"https://images.ctfassets.net/q5ulk4bp65r7/3d0nJDFOq4TdewlmTxQ6Eb/e94dcbc5ac72d84e812bccc8561c6b62/Consumer_Wordmark_White.svg"},K={signInUrl:"",signUpUrl:"",onClickSignIn:void 0,onClickSignUp:void 0,productName:"",productUrl:"",onClickProductName:void 0,isJapan:!1,isIndia:!1,useNewLogo:!1,showSignInButton:!0,showSignUpButton:!0,showGetStartedButtonOnMobile:!0,showCoinbaseBytes:!1};var O=Object(n.createContext)(K);const S="https://www.coinbase.com",B="https://accounts.coinbase.com";var U=Object(n.createContext)({baseUrl:S,coinbaseAccountsBaseUrl:B});var F=e=>{const t=Object(n.useRef)(e);return Object(n.useMemo)(()=>t.current(),[t])};var H=function(e){const t=Boolean("undefined"!==typeof window&&window.matchMedia)?window.matchMedia(e):void 0;return Boolean(t&&t.addListener&&t.removeListener)?t:void 0};var z=e=>{const t=H(e),i=({matches:e})=>{n.forEach(t=>t(e))};let n=[];return{addListener:e=>{t&&(n.push(e),1===n.length&&t.addListener(i))},removeListener:e=>{t&&(n=n.filter(t=>t!==e),0===n.length&&t.removeListener(i))},hasListeners:()=>n.length>0}};const W=(()=>{const e={};return(t,i)=>{e[t]||(e[t]=z(t));const n=e[t];n.addListener(i);return()=>{n.removeListener(i),n.hasListeners()||delete e[t]}}})();var q=({query:e,initialValue:t})=>{const i=F(()=>{var t;return(null===(t=H(e))||void 0===t?void 0:t.matches)||!1}),o=F(()=>void 0===t?i:t),[a,s]=Object(n.useState)(o);return Object(n.useEffect)(()=>{s(i)},[]),Object(n.useEffect)(()=>W(e,s),[e]),a};var P=e=>{const t=Object(n.useContext)(D),{breakpoints:i}=Object(n.useContext)(s.b),o=`(max-width: ${e||i.tablet}px)`;return q({query:o,initialValue:t})},R=i("gN02"),G=i("cI9F");var Y=(e,t,i)=>{if(G.config.platform!==G.PlatformName.unknown)return Object(G.logEvent)(e,t,i)};let J,Q;const V=Object(n.forwardRef)(({children:e,to:t,className:i,logEvents:a,title:s,testID:l,onClick:r,onKeyDown:c},d)=>{const{baseUrl:m,onUrlChange:u}=Object(n.useContext)(U),b=(({url:e,baseUrl:t})=>{if(e.startsWith(S)&&t!==S){const i=e.replace(S,t);return`${"/"!==i[0]?"/":""}${i}`}return e})({url:t,baseUrl:m}),p={};return r||(p.href=b),o.a.createElement(Z,Object.assign({ref:d,as:r?"span":"a",onClick:()=>{a&&Y("global_nav_link",{action:G.ActionType.click,componentType:G.ComponentType.link,loggingId:$,key:t||s||"unknown"}),u&&u(b),r&&r()},onMouseEnter:()=>{a&&Y("global_nav_link",{action:G.ActionType.hover,componentType:G.ComponentType.link,loggingId:$,key:t})},className:i,title:s,onKeyDown:c,"data-testid":l},p,{__self:void 0,__source:{fileName:"/src/libs/components/src/components/Link/Link.tsx",lineNumber:64,columnNumber:7}}),e)}),Z=s.f.a.withConfig({displayName:"Link__StyledLink",componentId:"sc-9m00sn-0"})(Q||(Q=J||(J=(e=>e)`
  text-decoration: none;
  cursor: pointer;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.textAccent);var X=V;let ee,te,ie,ne,oe,ae,se,le,re,ce,de,me,ue,be,pe,fe,ge,ve,he,_e,xe,ye,Ne,Te,we,ke,Le,Ie,Ce,Me,De,Ee,$e,je,Ae,Ke,Oe=e=>e;s.f.h1.withConfig({displayName:"Text__TextHeading1",componentId:"kbbxbt-0"})(he||(he=ee||(ee=Oe`
  margin: 0;
  font-size: 52px;
  line-height: 64px;
  font-weight: 700;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h2.withConfig({displayName:"Text__TextHeading2",componentId:"kbbxbt-1"})(_e||(_e=te||(te=Oe`
  margin: 0;
  font-size: 44px;
  line-height: 52px;
  font-weight: 700;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h2.withConfig({displayName:"Text__TextHeading3",componentId:"kbbxbt-2"})(xe||(xe=ie||(ie=Oe`
  margin: 0;
  font-size: 34px;
  line-height: 44px;
  font-weight: 700;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h3.withConfig({displayName:"Text__TextHeading4",componentId:"kbbxbt-3"})(ye||(ye=ne||(ne=Oe`
  margin: 0;
  font-size: 24px;
  line-height: 44px;
  font-weight: 700;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h3.withConfig({displayName:"Text__TextSubheadline",componentId:"kbbxbt-4"})(Ne||(Ne=oe||(oe=Oe`
  margin: 0;
  font-size: 14px;
  line-height: 24px;
  font-weight: 600;
  text-transform: uppercase;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text),s.f.p.withConfig({displayName:"Text__TextBodyLarge",componentId:"kbbxbt-5"})(Te||(Te=ae||(ae=Oe`
  margin: 0;
  font-size: 20px;
  line-height: 36px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text),s.f.p.withConfig({displayName:"Text__TextBodySmall",componentId:"kbbxbt-6"})(we||(we=se||(se=Oe`
  margin: 0;
  font-size: 16px;
  line-height: 32px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text),s.f.h1.withConfig({displayName:"Text__Display1",componentId:"kbbxbt-7"})(ke||(ke=le||(le=Oe`
  margin: 0;
  font-size: 64px;
  line-height: 72px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h2.withConfig({displayName:"Text__Display2",componentId:"kbbxbt-8"})(Le||(Le=re||(re=Oe`
  margin: 0;
  font-size: 34px;
  line-height: 44px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h2.withConfig({displayName:"Text__Title1",componentId:"kbbxbt-9"})(Ie||(Ie=ce||(ce=Oe`
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 500;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h2.withConfig({displayName:"Text__Title2",componentId:"kbbxbt-10"})(Ce||(Ce=de||(de=Oe`
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.display,({theme:e})=>e.color.text),s.f.h3.withConfig({displayName:"Text__Title3",componentId:"kbbxbt-11"})(Me||(Me=me||(me=Oe`
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text);const Se=s.f.h4.withConfig({displayName:"Text__Headline",componentId:"kbbxbt-12"})(De||(De=ue||(ue=Oe`
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text),Be=s.f.p.withConfig({displayName:"Text__Body",componentId:"kbbxbt-13"})(Ee||(Ee=be||(be=Oe`
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text),Ue=s.f.span.withConfig({displayName:"Text__Label1",componentId:"kbbxbt-14"})($e||($e=pe||(pe=Oe`
  margin: 0;
  font-size: 14px;
  line-height: 16px;
  font-weight: 600;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text);s.f.span.withConfig({displayName:"Text__Label2",componentId:"kbbxbt-15"})(je||(je=fe||(fe=Oe`
  margin: 0;
  font-size: 14px;
  line-height: 16px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text),s.f.span.withConfig({displayName:"Text__Caption",componentId:"kbbxbt-16"})(Ae||(Ae=ge||(ge=Oe`
  margin: 0;
  font-size: 13px;
  line-height: 16px;
  font-weight: 600;
  text-transform: uppercase;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.text,({theme:e})=>e.color.text),s.f.p.withConfig({displayName:"Text__Legal",componentId:"kbbxbt-17"})(Ke||(Ke=ve||(ve=Oe`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  font-family: ${0};
  color: ${0};
`)),({theme:e})=>e.fontFamily.text,({theme:e})=>e.color.text);let Fe,He,ze,We,qe,Pe,Re=e=>e;const Ge=Object(s.f)(Ue).withConfig({displayName:"NavTypography__BoldLabel",componentId:"sc-2zd7tf-0"})(We||(We=Fe||(Fe=Re`
  font-weight: 500;
  line-height: 16px;
  color: ${0};
  &:hover {
    color: ${0};
  }
`)),e=>e.theme.color.text,e=>e.theme.color.text),Ye=Object(s.f)(Se).withConfig({displayName:"NavTypography__HeadlineLight",componentId:"sc-2zd7tf-1"})(qe||(qe=He||(He=Re`
  font-weight: 500;
  line-height: 16px;
`))),Je=Object(s.f)(Be).withConfig({displayName:"NavTypography__NavBody",componentId:"sc-2zd7tf-2"})(Pe||(Pe=ze||(ze=Re`
  line-height: 16px;
`)));let Qe,Ve,Ze,Xe,et,tt,it,nt,ot=e=>e,at="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorDescriptionColumn.tsx";const st=({title:e,description:t,linkText:i,url:n})=>o.a.createElement(rt,{__self:void 0,__source:{fileName:at,lineNumber:23,columnNumber:5}},o.a.createElement(Ye,{__self:void 0,__source:{fileName:at,lineNumber:24,columnNumber:7}},e),o.a.createElement(ct,{__self:void 0,__source:{fileName:at,lineNumber:25,columnNumber:7}},t),i&&n&&o.a.createElement(dt,{logEvents:!0,to:n,title:i,__self:void 0,__source:{fileName:at,lineNumber:27,columnNumber:9}},o.a.createElement(mt,{__self:void 0,__source:{fileName:at,lineNumber:28,columnNumber:11}},i)));var lt=Object(n.memo)(st);const rt=s.f.div.withConfig({displayName:"TrapdoorDescriptionColumn__DescriptionColumn",componentId:"sc-5cqbyc-0"})(et||(et=Qe||(Qe=ot`
  flex: 1;
  max-width: 320px;
`))),ct=Object(s.f)(Be).withConfig({displayName:"TrapdoorDescriptionColumn__BodyText",componentId:"sc-5cqbyc-1"})(tt||(tt=Ve||(Ve=ot`
  margin-top: 8px;
`))),dt=Object(s.f)(X).withConfig({displayName:"TrapdoorDescriptionColumn__StyledLink",componentId:"sc-5cqbyc-2"})(it||(it=Ze||(Ze=ot`
  display: inline-flex;
  margin-top: 22px;
`))),mt=Object(s.f)(Ye).withConfig({displayName:"TrapdoorDescriptionColumn__HeadlineLinkText",componentId:"sc-5cqbyc-3"})(nt||(nt=Xe||(Xe=ot`
  color: ${0};
  &:hover {
    color: ${0};
  }
`)),e=>e.theme.color.textAccent,({theme:e})=>e.color.textAccentHover);let ut,bt,pt,ft,gt,vt,ht=e=>e;const _t=s.f.div.withConfig({displayName:"styles__ColumnWrapper",componentId:"sc-14uv04d-0"})(ft||(ft=ut||(ut=ht`
  flex: 0;
  display: grid;
  grid-template-columns: repeat(${0}, max-content);
  column-gap: ${0}px;
  row-gap: ${0}px;
  grid-auto-flow: row;
  justify-content: end;
  margin-right: 60px;
  align-items: flex-start;
`)),({columns:e})=>e||2,34,20),xt=Object(s.f)(Je).withConfig({displayName:"styles__DescriptionText",componentId:"sc-14uv04d-1"})(gt||(gt=bt||(bt=ht`
  margin-top: 4px;
  display: inline-block;
  color: ${0};
  line-height: 20px;
`)),({theme:e})=>e.color.textLight),yt=Object(s.f)(X).withConfig({displayName:"styles__ItemWrapper",componentId:"sc-14uv04d-2"})(vt||(vt=pt||(pt=ht`
  display: inline-flex;
  color: inherit;
  min-width: ${0}px;
  &:hover {
    ${0} {
      color: ${0};
    }
    ${0} {
      color: ${0};
    }
  }
`)),145,Ye,({theme:e})=>e.color.textHover,xt,({theme:e})=>e.color.text);let Nt,Tt,wt,kt,Lt,It,Ct=e=>e,Mt="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorProductListColumn.tsx";const Dt=({productLinks:e,boldLabels:t=!0,messages:i,linkRefs:n})=>{const{formatMessage:a}=Object(R.a)(),s=t?Ye:Je;return o.a.createElement(_t,{__self:void 0,__source:{fileName:Mt,lineNumber:32,columnNumber:5}},e.map(({url:e,intlLabelKey:t,intlDescriptionKey:l,iconUrl:r,intlLinkTitleKey:c,intlIconAltTextKey:d},m)=>o.a.createElement(yt,{to:e,ref:e=>n&&(n[m]=e),key:t,title:a(c?i[c]:i[t]),__self:void 0,__source:{fileName:Mt,lineNumber:46,columnNumber:13}},o.a.createElement(jt,{__self:void 0,__source:{fileName:Mt,lineNumber:56,columnNumber:15}},o.a.createElement(At,{src:r,height:"40",width:"40",alt:d?a(i[d]):"",__self:void 0,__source:{fileName:Mt,lineNumber:57,columnNumber:17}})),o.a.createElement($t,{__self:void 0,__source:{fileName:Mt,lineNumber:68,columnNumber:15}},o.a.createElement(s,{__self:void 0,__source:{fileName:Mt,lineNumber:69,columnNumber:17}},a(i[t])),o.a.createElement(xt,{__self:void 0,__source:{fileName:Mt,lineNumber:72,columnNumber:17}},a(i[l]))))))};var Et=Object(n.memo)(Dt);const $t=s.f.div.withConfig({displayName:"TrapdoorProductListColumn__TextWrapper",componentId:"aov9nu-0"})(kt||(kt=Nt||(Nt=Ct`
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  max-width: ${0}px;
`)),316),jt=s.f.div.withConfig({displayName:"TrapdoorProductListColumn__IconWrapper",componentId:"aov9nu-1"})(Lt||(Lt=Tt||(Tt=Ct`
  margin-right: 12px;
  display: inline-flex;
  align-items: center;
`))),At=s.f.img.withConfig({displayName:"TrapdoorProductListColumn__Icon",componentId:"aov9nu-2"})(It||(It=wt||(wt=Ct`
  filter: ${0};
`)),"drop-shadow(0px 2px 2px rgba(91, 97, 110, 0.14)) drop-shadow(0px 3px 1px rgba(91, 97, 110, 0.12)) drop-shadow(0px 1px 5px rgba(91, 97, 110, 0.2))");let Kt,Ot;const St=s.f.div.withConfig({displayName:"AccessibilityWrapper",componentId:"sc-1ouqkps-0"})(Ot||(Ot=Kt||(Kt=(e=>e)`
  width: 100%;
  display: flex;
  justify-content: center;
`)));var Bt=Object(n.memo)(St);const Ut=[{intlLabelKey:"institutional",intlDescriptionKey:"institutionalDescription",intlLinkTitleKey:"institutionalLinkTitle",intlIconAltTextKey:"institutionalIconAltText",url:"https://www.coinbase.com/institutional",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/6rjjBsuUFcTNro1OviDdDC/fafc347876b5fede9d19d3dabc26fa0a/new-institutional-icon.svg"},{intlLabelKey:"prime",intlDescriptionKey:"primeDescription",intlLinkTitleKey:"primeLinkTitle",intlIconAltTextKey:"primeIconAltText",url:"https://www.coinbase.com/prime",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/59sLic8xsGkkCUuHfqn4wc/7e46b201f78bcd4664333d19733fb5f8/new-prime-icon.svg"},{intlLabelKey:"commerce",intlDescriptionKey:"commerceDescription",intlLinkTitleKey:"commerceLinkTitle",intlIconAltTextKey:"commerceIconAltText",url:"https://commerce.coinbase.com/",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/1FEdoR9yiNRC5hCCWsa5L2/61c31cd86e8a9e36f4282454b6e19cb9/new-commerce-icon.svg"},{intlLabelKey:"assetHub",intlDescriptionKey:"assetHubDescription",intlLinkTitleKey:"assetHubLinkTitle",intlIconAltTextKey:"assetHubIconAltText",url:"https://www.coinbase.com/assethub",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/4sGoc9vBSbsR5hFqSixQsh/f0ef61797bb1d30ba32394b2816669be/new-assetHub-icon.svg"},{intlLabelKey:"exchange",intlDescriptionKey:"exchangeDescription",intlLinkTitleKey:"exchangeLinkTitle",intlIconAltTextKey:"exchangeIconAltText",url:"https://www.coinbase.com/exchange",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/VZpxxgYHNWXtyzq0tE2vt/a1f11b07a5bbfc256bcdd7a4506da4b4/new-exchange-icon.svg"},{intlLabelKey:"compliance",intlDescriptionKey:"complianceDescription",intlLinkTitleKey:"complianceLinkTitle",intlIconAltTextKey:"complianceIconAltText",url:"https://www.coinbase.com/compliance",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/6Rd7hwbfRn1WaJyaZ0l5d8/6e03d79fafcac04897c65ad5486b61c8/new-analytics-icon.svg"}];var Ft=i("hWgQ");var Ht=Object(Ft.defineMessages)({businessesTitle:{id:"BusinessesTab.businessesTitle",defaultMessage:"Built for businesses and institutions"},businessesDescription:{id:"BusinessesTab.businessesDescription",defaultMessage:"Crypto solutions for institutional investors, family offices, and businesses"},businessesLinkText:{id:"BusinessesTab.businessesLinkText",defaultMessage:"See all products"},prime:{id:"BusinessesTab.prime",defaultMessage:"Prime"},primeDescription:{id:"BusinessesTab.primeDescription",defaultMessage:"The prime brokerage platform"},commerce:{id:"BusinessesTab.commerce",defaultMessage:"Commerce"},commerceDescription:{id:"BusinessesTab.commerceDescription",defaultMessage:"Accept crypto from anyone"},assetHub:{id:"BusinessesTab.assetHub",defaultMessage:"Asset Hub"},assetHubDescription:{id:"BusinessesTab.assetHubDescription",defaultMessage:"List your asset on Coinbase"},exchange:{id:"BusinessesTab.exchange",defaultMessage:"Exchange"},exchangeDescription:{id:"BusinessesTab.exchangeDescription",defaultMessage:"Direct access to our exchange"},institutional:{id:"BusinessesTab.institutional",defaultMessage:"Institutional"},institutionalDescription:{id:"BusinessesTab.institutionalDescription",defaultMessage:"Solutions for institutional investors"},compliance:{id:"BusinessesTab.compliance",defaultMessage:"Compliance"},complianceDescription:{id:"BusinessesTab.complianceDescription",defaultMessage:"Power your crypto compliance"},commerceLinkTitle:{id:"BusinessesTab.commerceLinkTitle",defaultMessage:"Coinbase Commerce - Start accepting cryptocurrency payments"},primeLinkTitle:{id:"BusinessesTab.primeLinkTitle",defaultMessage:"Cryptocurrency trading for institutions"},assetHubLinkTitle:{id:"BusinessesTab.assetHubLinkTitle",defaultMessage:"List your asset on Coinbase"},exchangeLinkTitle:{id:"BusinessesTab.exchangeLinkTitle",defaultMessage:"Direct access to our exchange"},institutionalLinkTitle:{id:"BusinessesTab.institutionalLinkTitle",defaultMessage:"Solutions for institutional investors"},complianceLinkTitle:{id:"BusinessesTab.complianceLinkTitle",defaultMessage:"Coinbase Compliance - Power your crypto compliance"},commerceIconAltText:{id:"BusinessesTab.commerceIconAltText",defaultMessage:"Coinbase Commerce Icon"},custodyIconAltText:{id:"BusinessesTab.custodyIconAltText",defaultMessage:"Coinbase Custody Icon"},primeIconAltText:{id:"BusinessesTab.primeIconAltText",defaultMessage:"Coinbase Prime Icon"},assetHubIconAltText:{id:"BusinessesTab.assetHubIconAltText",defaultMessage:"Asset Hub Icon"},exchangeIconAltText:{id:"BusinessesTab.exchangeIconAltText",defaultMessage:"Exchange Icon"},institutionalIconAltText:{id:"BusinessesTab.institutionalIconAltText",defaultMessage:"institutional Icon"},complianceIconAltText:{id:"BusinessesTab.complianceIconAltText",defaultMessage:"Compliance Icon"}}),zt="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorContent/Businesses/Businesses.tsx";const Wt=({linkRefs:e})=>{const{formatMessage:t}=Object(R.a)();return o.a.createElement(Bt,{id:"global-nav-dropdown-business",__self:void 0,__source:{fileName:zt,lineNumber:18,columnNumber:5}},o.a.createElement(Et,{productLinks:Ut,messages:Ht,linkRefs:e,__self:void 0,__source:{fileName:zt,lineNumber:19,columnNumber:7}}),o.a.createElement(lt,{title:t(Ht.businessesTitle),description:t(Ht.businessesDescription),linkText:t(Ht.businessesLinkText),url:"https://www.coinbase.com/products",__self:void 0,__source:{fileName:zt,lineNumber:24,columnNumber:7}}))};var qt=Object(n.memo)(Wt),Pt="/src/libs/components/src/assets/icons/ChevronRight.tsx";let Rt,Gt,Yt,Jt,Qt,Vt,Zt,Xt,ei=e=>e,ti="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorCaretColumn.tsx";const ii=({links:e,messages:t,columns:i=2,linkRefs:a})=>{const{formatMessage:s}=Object(R.a)(),[l,r]=Object(n.useState)("");return o.a.createElement(_t,{columns:i,__self:void 0,__source:{fileName:ti,lineNumber:32,columnNumber:5}},e.map(({url:e,intlLabelKey:i,intlDescriptionKey:n,intlLinkTitleKey:c},d)=>{const m=l===i;return o.a.createElement(ai,{logEvents:!0,ref:e=>a&&(a[d]=e),to:e,key:i,title:s(c?t[c]:t[i]),__self:void 0,__source:{fileName:ti,lineNumber:40,columnNumber:13}},o.a.createElement(si,{onMouseEnter:()=>r(i),onMouseLeave:()=>r(""),__self:void 0,__source:{fileName:ti,lineNumber:51,columnNumber:15}},o.a.createElement(li,{isHovered:m,__self:void 0,__source:{fileName:ti,lineNumber:55,columnNumber:17}}),o.a.createElement(oi,{__self:void 0,__source:{fileName:ti,lineNumber:56,columnNumber:17}},o.a.createElement(Ye,{key:i,as:n&&t[n]?"h4":"span",__self:void 0,__source:{fileName:ti,lineNumber:57,columnNumber:19}},s(t[i])),n&&t[n]?o.a.createElement(xt,{__self:void 0,__source:{fileName:ti,lineNumber:68,columnNumber:21}},s(t[n])):null)))}))};var ni=Object(n.memo)(ii);const oi=s.f.div.withConfig({displayName:"TrapdoorCaretColumn__TextWrapper",componentId:"i7z70t-0"})(Qt||(Qt=Rt||(Rt=ei`
  display: inline-flex;
  flex-direction: column;
  max-width: ${0}px;
  @media screen and (max-width: 1140px) {
    max-width: ${0}px;
  }
`)),316,285),ai=Object(s.f)(yt).withConfig({displayName:"TrapdoorCaretColumn__CaretItemWrapper",componentId:"i7z70t-1"})(Vt||(Vt=Gt||(Gt=ei`
  &:hover {
    ${0} {
      color: ${0};
    }
  }
`)),Ye,({theme:e})=>e.color.textAccentHover),si=s.f.span.withConfig({displayName:"TrapdoorCaretColumn__InnerItemWrapper",componentId:"i7z70t-2"})(Zt||(Zt=Yt||(Yt=ei`
  display: inline-flex;
`))),li=Object(s.f)((function({className:e,color:t="#000"}){return o.a.createElement("svg",{className:e,width:"8",height:"11",fill:"none",xmlns:"http://www.w3.org/2000/svg",__self:this,__source:{fileName:Pt,lineNumber:15,columnNumber:5}},o.a.createElement("path",{d:"M7.172 5.773L2.257.823.5 2.593l3.157 3.18L.5 8.953l1.757 1.77 4.915-4.95z",fill:t,__self:this,__source:{fileName:Pt,lineNumber:22,columnNumber:7}}))})).attrs(({theme:e,isHovered:t})=>({color:t?e.color.textAccentHover:e.color.text})).withConfig({displayName:"TrapdoorCaretColumn__StyledChevron",componentId:"i7z70t-3"})(Xt||(Xt=Jt||(Jt=ei`
  margin-right: 18px;
  margin-top: 2px;
`))),ri=[{intlLabelKey:"companyAbout",intlLinkTitleKey:"aboutLinkTitle",url:"https://www.coinbase.com/about"},{intlLabelKey:"careers",intlLinkTitleKey:"careersLinkTitle",url:"https://www.coinbase.com/careers"},{intlLabelKey:"affiliates",intlLinkTitleKey:"affiliatesLinkTitle",url:"https://www.coinbase.com/affiliates"},{intlLabelKey:"support",intlLinkTitleKey:"supportLinkTitle",url:"https://help.coinbase.com"},{intlLabelKey:"blog",url:"https://blog.coinbase.com"},{intlLabelKey:"security",url:"https://www.coinbase.com/security"}];var ci=Object(Ft.defineMessages)({companyTitle:{id:"CompanyTab.companyTitle",defaultMessage:"Learn all about Coinbase"},companyDescription:{id:"CompanyTab.companyDescription",defaultMessage:"We're building an open financial system for the world."},companyAbout:{id:"CompanyTab.companyAbout",defaultMessage:"About"},aboutLinkTitle:{id:"CompanyTab.aboutLinkTitle",defaultMessage:"Learn more about the company"},careers:{id:"CompanyTab.careers",defaultMessage:"Careers"},careersLinkTitle:{id:"CompanyTab.careersLinkTitle",defaultMessage:"Work at Coinbase"},affiliates:{id:"CompanyTab.affiliates",defaultMessage:"Affiliates"},affiliatesLinkTitle:{id:"CompanyTab.affiliatesLinkTitle",defaultMessage:"Earn money becoming an affiliate"},support:{id:"CompanyTab.support",defaultMessage:"Support"},supportLinkTitle:{id:"CompanyTab.supportLinkTitle",defaultMessage:"Our help center"},blog:{id:"CompanyTab.blog",defaultMessage:"Blog"},security:{id:"CompanyTab.security",defaultMessage:"Security"}}),di="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorContent/Company/Company.tsx";const mi=({linkRefs:e})=>{const{formatMessage:t}=Object(R.a)(),{isJapan:i}=Object(n.useContext)(O),a=ri.filter(e=>{if(!i||"affiliates"!==e.intlLabelKey)return e});return o.a.createElement(Bt,{id:"global-nav-dropdown-company",__self:void 0,__source:{fileName:di,lineNumber:25,columnNumber:5}},o.a.createElement(ni,{links:a,messages:ci,linkRefs:e,__self:void 0,__source:{fileName:di,lineNumber:26,columnNumber:7}}),o.a.createElement(lt,{title:t(ci.companyTitle),description:t(ci.companyDescription),__self:void 0,__source:{fileName:di,lineNumber:31,columnNumber:7}}))};var ui=Object(n.memo)(mi);const bi=[{intlLabelKey:"cloud",intlLinkTitleKey:"cloudLinkTitle",url:"https://coinbase.com/cloud",intlDescriptionKey:"cloudDescription",intlIconAltTextKey:"cloudIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/6xvB0yE6s3SBLlUw0TVQgV/b5d1936d738e25e43a484a0615bb4c0c/cloud-icon.svg"},{intlLabelKey:"coinbasePaySdk",intlLinkTitleKey:"coinbasePaySdkLinkTitle",url:"https://coinbase.com/pay-sdk",intlDescriptionKey:"coinbasePaySdkDescription",intlIconAltTextKey:"coinbasePaySdkIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/1gvNK5eS7b2XF2URxTotha/5406957e6d27cc51ccdd28c2e8954645/PaySDK.svg"},{intlLabelKey:"commerce",intlLinkTitleKey:"commerceLinkTitle",url:"https://docs.cloud.coinbase.com/commerce/docs",intlDescriptionKey:"commerceDescription",intlIconAltTextKey:"commerceIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/1gONxIto9cBDgURkFnHDwI/3b6162d9707fbbe38fe7cc523dce1ef2/CommerceSDK.svg"},{intlLabelKey:"walletLink",intlLinkTitleKey:"walletLinkLinkTitle",url:"https://docs.cloud.coinbase.com/wallet-sdk/docs",intlDescriptionKey:"walletLinkDescription",intlIconAltTextKey:"walletIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/6bosrgZH2jBWBZQah4JXga/2e8f64c268809143dc4302e1c3e4d932/WalletSDK.svg"},{intlLabelKey:"pro",intlLinkTitleKey:"proLinkTitle",url:"https://docs.cloud.coinbase.com/exchange/docs",intlDescriptionKey:"proDescription",intlIconAltTextKey:"proIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/7rGPsp9krWAgnuAe7072CY/862f6681d282f2a8415c2a9818fc666c/ExchangeAPI.svg"},{intlLabelKey:"querytransact",intlLinkTitleKey:"querytransactLinkTitle",url:"https://www.coinbase.com/cloud/blockchain-infrastructure/query-and-transact",intlDescriptionKey:"querytransactDescription",intlIconAltTextKey:"querytransactIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/29QiVvyJFwKkkYuJLQP9Pj/cd624cba707201212cdd5d13cefe685a/QT.svg"},{intlLabelKey:"delegate",intlLinkTitleKey:"delegateLinkTitle",url:"https://www.coinbase.com/cloud/blockchain-infrastructure/delegate",intlDescriptionKey:"delegateDescription",intlIconAltTextKey:"delegateIconAltText",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/gJjdcPXrDOa4BoiVQqPEO/b69c9c50d171dfa7464a3b1e09767662/Delegate.svg"}];var pi=Object(Ft.defineMessages)({developersTitle:{id:"DevelopersTab.developersTitle",defaultMessage:"Build with Coinbase Cloud"},developersDescription:{id:"DevelopersTab.developersDescription",defaultMessage:"Tools and APIs for developers building with crypto"},developersLinkText:{id:"DevelopersTab.developersLinkText",defaultMessage:"See all products"},rosetta:{id:"DevelopersTab.rosetta",defaultMessage:"Rosetta"},rosettaDescription:{id:"DevelopersTab.rosettaDescription",defaultMessage:"Integrate your blockchain everywhere"},walletLink:{id:"DevelopersTab.walletLink",defaultMessage:"Wallet SDK"},walletLinkDescription:{id:"DevelopersTab.walletLinkDescription",defaultMessage:"Link dapps to Coinbase Wallet"},bisonTrails:{id:"DevelopersTab.bisonTrails",defaultMessage:"Bison Trails"},bisonTrailsDescription:{id:"DevelopersTab.bisonTrailsDescription",defaultMessage:"Pioneering blockchain infrastructure"},developerHub:{id:"DevelopersTab.developerHub",defaultMessage:"Developer Hub"},developerHubDescription:{id:"DevelopersTab.developerHubDescription",defaultMessage:"Explore our developer documentation"},connect:{id:"DevelopersTab.connect",defaultMessage:"Sign in with Coinbase"},connectDescription:{id:"DevelopersTab.connectDescription",defaultMessage:"Offer Coinbase users login to dapps"},connectLinkTitle:{id:"DevelopersTab.connectLinkTitle",defaultMessage:"Connect - Enable users to buy, sell and store crypto"},connectIconAltText:{id:"DevelopersTab.connectIconAltText",defaultMessage:"Connect - Enable users to buy, sell and store crypto"},commerce:{id:"DevelopersTab.commerce",defaultMessage:"Commerce API"},commerceDescription:{id:"DevelopersTab.commerceDescription",defaultMessage:"Accept crypto payments from customers"},commerceLinkTitle:{id:"DevelopersTab.commerceLinkTitle",defaultMessage:"Commerce - Enable users to buy, sell and store crypto"},pro:{id:"DevelopersTab.pro",defaultMessage:"Exchange & Pro API"},proDescription:{id:"DevelopersTab.proDescription",defaultMessage:"Power automated trading"},proLinkTitle:{id:"DevelopersTab.proLinkTitle",defaultMessage:"Exchange & Pro - Programmatically manage crypto"},proIconAltText:{id:"DevelopersTab.proIconAltText",defaultMessage:"Exchange & Pro - Programmatically manage crypto"},coinbasePaySdk:{id:"DevelopersTab.coinbasePaySdk",defaultMessage:"Pay SDK"},coinbasePaySdkDescription:{id:"DevelopersTab.coinbasePaySdkDescription",defaultMessage:"A secure fiat-to-crypto solution"},coinbasePaySdkLinkTitle:{id:"DevelopersTab.coinbasePaySdkLinkTitle",defaultMessage:"Easy, secure fiat-to-crypto solution"},coinbasePaySdkIconAltText:{id:"DevelopersTab.coinbasePaySdkIconAltText",defaultMessage:"Easy, secure fiat-to-crypto solution"},developerHubLinkTitle:{id:"DevelopersTab.developerHubLinkTitle",defaultMessage:"Developer Hub - Explore our developer documentation"},rosettaLinkTitle:{id:"DevelopersTab.rosettaLinkTitle",defaultMessage:"Rosetta - Integrate your blockchain everywhere"},walletLinkLinkTitle:{id:"DevelopersTab.walletLinkLinkTitle",defaultMessage:"Link dapps to Coinbase Wallet"},bisonTrailsLinkTitle:{id:"DevelopersTab.bisonTrailsLinkTitle",defaultMessage:"Bison Trails - Run infrastructure on multiple blockchains"},cloud:{id:"DevelopersTab.cloud",defaultMessage:"Cloud"},cloudLinkTitle:{id:"DevelopersTab.cloudLinkTitle",defaultMessage:"Cloud"},cloudDescription:{id:"DevelopersTab.cloudDescription",defaultMessage:"Developer tools and APIs"},cloudIconAltText:{id:"DevelopersTab.cloudIconAltText",defaultMessage:"cloud icon"},walletIconAltText:{id:"DevelopersTab.walletIconAltText",defaultMessage:"wallet icon"},querytransact:{id:"DevelopersTab.querytransact",defaultMessage:"Query & Transact"},querytransactLinkTitle:{id:"DevelopersTab.querytransactLinkTitle",defaultMessage:"Query and Transact"},querytransactDescription:{id:"DevelopersTab.querytransactDescription",defaultMessage:"Read and write blockchain data"},querytransactIconAltText:{id:"DevelopersTab.querytransactIconAltText",defaultMessage:"Query & Transact icon"},commerceIconAltText:{id:"DevelopersTab.commerceIconAltText",defaultMessage:"commerce icon"},delegate:{id:"DevelopersTab.delegate",defaultMessage:"Delegate"},delegateIconAltText:{id:"DevelopersTab.delegateIconAltText",defaultMessage:"delegate icon - Stake tokens to earn rewards"},delegateLinkTitle:{id:"DevelopersTab.delegateTitle",defaultMessage:"Delegate"},delegateDescription:{id:"DevelopersTab.delegateDescription",defaultMessage:"Stake tokens to earn rewards"}}),fi="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorContent/Developers/Developers.tsx";const gi=({linkRefs:e})=>{const{formatMessage:t}=Object(R.a)();return o.a.createElement(Bt,{id:"global-nav-dropdown-developers",__self:void 0,__source:{fileName:fi,lineNumber:18,columnNumber:5}},o.a.createElement(Et,{productLinks:bi,messages:pi,linkRefs:e,__self:void 0,__source:{fileName:fi,lineNumber:19,columnNumber:7}}),o.a.createElement(lt,{title:t(pi.developersTitle),description:t(pi.developersDescription),linkText:t(pi.developersLinkText),url:"https://www.coinbase.com/products",__self:void 0,__source:{fileName:fi,lineNumber:24,columnNumber:7}}))};var vi=Object(n.memo)(gi);const hi=[{intlLabelKey:"trade",intlDescriptionKey:"tradeDescription",intlLinkTitleKey:"tradeLinkTitle",intlIconAltTextKey:"tradeIconAltText",url:"https://www.coinbase.com/signup",iconUrl:"https://images.ctfassets.net/q5ulk4bp65r7/1rFQCqoq8hipvVJSKdU3fQ/21ab733af7a8ab404e29b873ffb28348/coinbase-icon2.svg"},{intlLabelKey:"wallet",intlDescriptionKey:"walletDescription",intlLinkTitleKey:"walletLinkTitle",intlIconAltTextKey:"walletIconAltText",url:"https://www.coinbase.com/wallet",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/3D4rzGMOJJ5oUpV3G0mc5C/372169f5a6b06f7e8cd6c29f5ada23c7/new-wallet-icon.svg"},{intlLabelKey:"earn",intlDescriptionKey:"newEarnDescription",intlLinkTitleKey:"earnLinkTitle",intlIconAltTextKey:"earnIconAltText",url:"https://www.coinbase.com/earn",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/6p26wqrFCoNdZDIGyGzFKH/2387448b61bc821fc229800824bc93df/Earn-asset-logged-out.svg"},{intlLabelKey:"card",intlDescriptionKey:"cardDescription",intlLinkTitleKey:"cardLinkTitle",intlIconAltTextKey:"cardIconAltText",url:"https://www.coinbase.com/card",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/2OUJoRinjmzcv3L4oEvD8C/68d9a0ea281708d0b859c6fd7d909a1a/new-card-icon.svg"},{intlLabelKey:"privateClient",intlDescriptionKey:"privateClientDescription",intlLinkTitleKey:"privateClientLinkTitle",intlIconAltTextKey:"privateClientIconAltText",url:"https://www.coinbase.com/private-client",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/1CmcG8xD5BPT3DYJnl0DXG/6135743862720cdd53a5a9077c64e0af/new-private-client-icon.svg"},{intlLabelKey:"borrow",intlDescriptionKey:"borrowDescription",intlLinkTitleKey:"borrowLinkTitle",intlIconAltTextKey:"borrowIconAltText",url:"https://www.coinbase.com/borrow",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/26W7tWrpDU6eLcgKiuL7U7/887617ce48666f87365d1f4fe0675cc3/new-borrow-icon.svg"},{intlLabelKey:"rewardsHub",intlDescriptionKey:"rewardsHubDescription",intlLinkTitleKey:"rewardsHubLinkTitle",intlIconAltTextKey:"rewardsHubIconAltText",url:"https://www.coinbase.com/rewards",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/4aimnFIF9r1DhebxFhYaEm/fe83638dae90ae49bf41e4a00f2372c6/new-rewards-icon.svg"},{intlLabelKey:"learningRewards",intlDescriptionKey:"earnDescription",intlLinkTitleKey:"learningRewardsLinkTitle",intlIconAltTextKey:"learningRewardsIconAltText",url:"https://www.coinbase.com/learning-rewards",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/2R68T7CC9SMNPZ0qlBT27C/2b101f95e5b201bf99216dafe14c5d1a/new-earn-icon.svg"},{intlLabelKey:"nft",intlDescriptionKey:"nftDescription",intlLinkTitleKey:"nftLinkTitle",intlIconAltTextKey:"nftIconAltText",url:"https://nft.coinbase.com",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/MnTi2c0sf1SMl2j4rQgew/e9bd7ce56171576923eac474a862fcd0/NFT.svg"},{intlLabelKey:"derivatives",intlDescriptionKey:"derivativesDescription",intlLinkTitleKey:"derivativesLinkTitle",intlIconAltTextKey:"derivativesIconAltText",url:"https://www.coinbase.com/derivatives",iconUrl:"https://images.ctfassets.net/c5bd0wqjc7v0/FkpxYKh8E3bCvOkM2buz3/7914de9d8ce7657ad72af6fb1af8fe92/derivativesNavigation__1_.svg"}];var _i=Object(Ft.defineMessages)({individualsTitle:{id:"IndividualsTab.individualsTitle",defaultMessage:"Crypto tools for everyone"},individualsDescription:{id:"IndividualsTab.individualsDescription",defaultMessage:"Buy, sell, and spend crypto on the world's most trusted crypto exchange"},individualsIndiaDescription:{id:"IndividualsTab.individualsIndiaDescription",defaultMessage:"Buy, sell, and trade crypto on the world's most trusted crypto exchange"},individualsLinkText:{id:"IndividualsTab.individualsLinkText",defaultMessage:"See all products"},trade:{id:"IndividualsTab.trade",defaultMessage:"Buy and sell"},tradeDescription:{id:"IndividualsTab.tradeDescription",defaultMessage:"Buy, sell and use crypto"},wallet:{id:"IndividualsTab.wallet",defaultMessage:"Wallet"},walletDescription:{id:"IndividualsTab.walletDescription",defaultMessage:"The best self-hosted crypto wallet"},learningRewards:{id:"IndividualsTab.learningRewards",defaultMessage:"Learning rewards"},earn:{id:"IndividualsTab.earn",defaultMessage:"Earn"},earnDescription:{id:"IndividualsTab.earnDescription",defaultMessage:"Learn and earn crypto"},newEarnDescription:{id:"IndividualsTab.newEarnDescription",defaultMessage:"Earn interest on your crypto"},card:{id:"IndividualsTab.card",defaultMessage:"Card"},cardDescription:{id:"IndividualsTab.cardDescription",defaultMessage:"Spend crypto, earn crypto rewards"},privateClient:{id:"IndividualsTab.privateClient",defaultMessage:"Private Client"},privateClientDescription:{id:"IndividualsTab.privateClientDescription",defaultMessage:"For trusts, family offices, UHNWIs"},borrow:{id:"IndividualsTab.borrow",defaultMessage:"Borrow"},borrowDescription:{id:"IndividualsTab.borrowDescription",defaultMessage:"Borrow cash using Bitcoin as collateral"},rewardsHub:{id:"IndividualsTab.rewardsHub",defaultMessage:"Rewards"},rewardsHubDescription:{id:"IndividualsTab.rewardsHubDescription",defaultMessage:"Earn crypto, win crypto"},nft:{id:"IndividualsTab.nft",defaultMessage:"NFT"},nftDescription:{id:"IndividualsTab.nftDescription",defaultMessage:"Create, collect, connect"},derivatives:{id:"IndividualsTab.derivatives",defaultMessage:"Derivatives"},derivativesDescription:{id:"IndividualsTab.derivativesDescription",defaultMessage:"Trade an accessible futures market"},learningRewardsLinkTitle:{id:"IndividualsTab.learningRewardsLinkTitle",defaultMessage:"Coinbase learning rewards - Learn about crypto and get rewards"},earnLinkTitle:{id:"IndividualsTab.earnLinkTitle",defaultMessage:"Coinbase Earn - Earn interest on your crypto"},tradeLinkTitle:{id:"IndividualsTab.tradeLinkTitle",defaultMessage:"Signup for Coinbase"},cardLinkTitle:{id:"IndividualsTab.cardLinkTitle",defaultMessage:"Coinbase Card - Spend crypto anywhere"},walletLinkTitle:{id:"IndividualsTab.walletLinkTitle",defaultMessage:"Coinbase Wallet - Store your cryptocurrency"},privateClientLinkTitle:{id:"IndividualsTab.privateClientLinkTitle",defaultMessage:"Coinbase Private Client - For trusts, family offices, and UHNWIs"},borrowLinkTitle:{id:"IndividualsTab.borrowLinkTitle",defaultMessage:"Coinbase Borrow - Borrow cash using Bitcoin as collateral"},rewardsHubLinkTitle:{id:"IndividualsTab.rewardsHubLinkTitle",defaultMessage:"Coinbase Rewards - Earn crypto, win crypto"},nftLinkTitle:{id:"IndividualsTab.nftLinkTitle",defaultMessage:"Create, collect, connect"},derivativesLinkTitle:{id:"IndividualsTab.derivativesLinkTitle",defaultMessage:"Trade an accessible futures market"},learningRewardsIconAltText:{id:"IndividualsTab.learningRewardsIconAltText",defaultMessage:"Coinbase learning rewards Icon"},earnIconAltText:{id:"IndividualsTab.earnIconAltText",defaultMessage:"Coinbase Earn Icon"},tradeIconAltText:{id:"IndividualsTab.tradeIconAltText",defaultMessage:"Coinbase Icon"},cardIconAltText:{id:"IndividualsTab.cardIconAltText",defaultMessage:"Coinbase Card Icon"},walletIconAltText:{id:"IndividualsTab.walletIconAltText",defaultMessage:"Coinbase Wallet Icon"},privateClientIconAltText:{id:"IndividualsTab.privateClientAltText",defaultMessage:"Coinbase Private Client Icon"},borrowIconAltText:{id:"IndividualsTab.borrowAltText",defaultMessage:"Coinbase Borrow Icon"},rewardsHubIconAltText:{id:"IndividualsTab.rewardsHubIconAltText",defaultMessage:"Coinbase Rewards Icon"},nftIconAltText:{id:"IndividualsTab.nftIconAltText",defaultMessage:"Coinbase NFT Icon"},derivativesIconAltText:{id:"IndividualsTab.derivativesIconAltText",defaultMessage:"Coinbase Derivatives Icon"}}),xi="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorContent/Individuals/Individuals.tsx";const yi=({linkRefs:e,isInRewardsHubExperiment:t})=>{const{formatMessage:i}=Object(R.a)(),{isIndia:a}=Object(n.useContext)(O),s=a?_i.individualsIndiaDescription:_i.individualsDescription;let l=hi;return t||(l=hi.filter(e=>"rewardsHub"!==e.intlLabelKey)),a&&(l=hi.filter(e=>{if("trade"===e.intlLabelKey||"wallet"===e.intlLabelKey)return e})),o.a.createElement(Bt,{id:"global-nav-dropdown-individuals",__self:void 0,__source:{fileName:xi,lineNumber:43,columnNumber:5}},o.a.createElement(Et,{linkRefs:e,productLinks:l,messages:_i,__self:void 0,__source:{fileName:xi,lineNumber:44,columnNumber:7}}),o.a.createElement(lt,{title:i(_i.individualsTitle),description:i(s),linkText:i(_i.individualsLinkText),url:"https://www.coinbase.com/products",__self:void 0,__source:{fileName:xi,lineNumber:49,columnNumber:7}}))};var Ni=Object(n.memo)(yi);const Ti="https://www.coinbase.com/bytes",wi=[{url:"https://www.coinbase.com/learn/tips-and-tutorials",intlLabelKey:"tips"},{url:"https://www.coinbase.com/learn/crypto-basics",intlLabelKey:"cryptoBasics"},{url:"https://www.coinbase.com/learn/market-updates",intlLabelKey:"marketUpdates"},{url:Ti,intlLabelKey:"newsletter"}];var ki=Object(Ft.defineMessages)({learnTitle:{id:"LearnTab.learnTitle",defaultMessage:"Crypto questions, answered"},learnDescription:{id:"LearnTab.learnDescription",defaultMessage:"Guides and explainers for your crypto questions"},learnLinkText:{id:"LearnTab.learnLinkText",defaultMessage:"See all articles"},tips:{id:"LearnTab.tips",defaultMessage:"Tips & Tutorials"},cryptoBasics:{id:"LearnTab.cryptoBasics",defaultMessage:"Crypto basics"},marketUpdates:{id:"LearnTab.marketUpdates",defaultMessage:"Market updates"},newsletter:{id:"LearnTab.newsletter",defaultMessage:"Newsletter"},learnSeeAllArticles:{id:"LearnTab.learnSeeAllArticles",defaultMessage:"See all articles"}}),Li="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorContent/Learn/Learn.tsx";const Ii=({linkRefs:e})=>{const{formatMessage:t}=Object(R.a)(),{showCoinbaseBytes:i}=Object(n.useContext)(O),a=wi.filter(e=>e.url!==Ti||i);return o.a.createElement(Bt,{id:"global-nav-dropdown-learn",__self:void 0,__source:{fileName:Li,lineNumber:27,columnNumber:5}},o.a.createElement(ni,{linkRefs:e,links:a,messages:ki,columns:1,__self:void 0,__source:{fileName:Li,lineNumber:28,columnNumber:7}}),o.a.createElement(lt,{title:t(ki.learnTitle),description:t(ki.learnDescription),linkText:t(ki.learnLinkText),url:"https://www.coinbase.com/learn",__self:void 0,__source:{fileName:Li,lineNumber:34,columnNumber:7}}))};var Ci=Object(n.memo)(Ii);const Mi=Object(Ft.defineMessages)({pricesTitle:{id:"PricesTab.pricesTitle",defaultMessage:"The latest market trends"},pricesDescription:{id:"PricesTab.pricesDescription",defaultMessage:"Stay up to date on the latest market movers, shakers, and biggest losers"},pricesLinkText:{id:"PricesTab.pricesLinkText",defaultMessage:"See all"},bitcoin:{id:"PricesTab.bitcoin",defaultMessage:"Bitcoin"},bitcoinDescription:{id:"PricesTab.bitcoinDescription",defaultMessage:"BTC"},litecoin:{id:"PricesTab.litecoin",defaultMessage:"Litecoin"},litecoinDescription:{id:"PricesTab.LitecoinDescription",defaultMessage:"LTC"},ethereum:{id:"PricesTab.ethereum",defaultMessage:"Ethereum"},ethereumDescription:{id:"PricesTab.ethereumDescription",defaultMessage:"ETH"},bitcoinCash:{id:"PricesTab.bitcoinCash",defaultMessage:"Bitcoin Cash"},bitcoinCashDescription:{id:"PricesTab.bitcoinCashDescription",defaultMessage:"BCH"},chainLink:{id:"PricesTab.chainLink",defaultMessage:"Chain Link"},chainLinkDescription:{id:"PricesTab.chainLinkDescription",defaultMessage:"LINK"},stellar:{id:"PricesTab.stellar",defaultMessage:"Stellar Lumens"},stellarDescription:{id:"PricesTab.stellarDescription",defaultMessage:"XLM"}});const Di={learn:Ci,individuals:Ni,businesses:qt,developers:vi,company:ui},Ei={learn:ki,individuals:_i,businesses:Ht,developers:pi,company:ci,prices:Mi},$i={learn:wi,individuals:hi,businesses:Ut,developers:bi,company:ri},ji=[{key:"prices",intlLabelKey:"pricesTab",url:"https://www.coinbase.com/explore",dataSyntheticId:"header-price-link"},{key:"learn",intlLabelKey:"learnTab",url:"https://www.coinbase.com/learn",subLinks:[...$i.learn,{url:"https://www.coinbase.com/learn",intlLabelKey:"learnSeeAllArticles"}]},{key:"individuals",intlLabelKey:"individualsTab",subLinks:$i.individuals},{key:"businesses",intlLabelKey:"businessesTab",subLinks:$i.businesses},{key:"developers",intlLabelKey:"developersTab",subLinks:$i.developers},{key:"company",intlLabelKey:"companyTab",subLinks:$i.company}];var Ai=i("D/Mn"),Ki=i("Z6YN");let Oi,Si,Bi=e=>e;const Ui=["children","loading","disabled","onClick","value","size","type","fullWidth","className"];let Fi,Hi,zi="/src/libs/components/src/components/Button/index.tsx";const Wi=s.f.button.withConfig({displayName:"Button__Container",componentId:"j3xgjq-0"})(Fi||(Fi=Oi||(Oi=Bi`
  position: relative;
  width: ${0};
  margin: 0px;
  border-radius: ${0};
  font-weight: ${0};
  color: ${0};
  cursor: ${0};
  font-family: ${0};
  ${0};

  &:focus {
    outline: none;
  }

  ${0};

  ${0};
`)),e=>e.fullWidth?"100%":"auto",({theme:e})=>e.border.borderRadius,({theme:e})=>e.fontWeight.demiBold,({theme:e})=>e.color.buttonText,e=>e.disabled?"default":"pointer",({theme:e})=>e.fontFamily.sans,e=>e.selected&&`z-index: ${e.theme.zIndex.hidden};`,e=>"normal"===e.size&&"\n    padding: 10px 12px;\n    font-size: 14px;\n    line-height: 14px;\n  ",e=>"primary"===e.type&&`\n    border: 1px solid ${e.theme.color.buttonFill};\n    background-color: ${e.theme.color.buttonFill};\n\n    &:hover, &:focus {\n      background-color: ${e.theme.color.buttonFillHover};\n      border: 1px solid transparent;\n      transition: background-color ease 0.25s;\n    }\n\n    &:active {\n      border: 1px solid ${e.theme.color.buttonFill};\n      background-color: ${e.theme.color.buttonFill};\n    }\n  `),qi=s.f.div.withConfig({displayName:"Button__Content",componentId:"j3xgjq-1"})(Hi||(Hi=Si||(Si=Bi`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  pointer-events: none;
`)));var Pi=e=>{let{children:t,disabled:i,onClick:n,value:a,size:s="normal",type:l="primary",fullWidth:r=!1,className:c}=e,d=Object(Ki.a)(e,Ui);return o.a.createElement(Wi,Object.assign({disabled:i,align:"center",justify:"center",onClick:e=>{n&&n(a?{target:{value:a}}:e)},size:s,type:l,fullWidth:r,className:c},d,{__self:void 0,__source:{fileName:zi,lineNumber:48,columnNumber:5}}),o.a.createElement(qi,{__self:void 0,__source:{fileName:zi,lineNumber:59,columnNumber:7}},t))};var Ri=e=>{if(!e)return;let t="",i="";const n=null===e||void 0===e?void 0:e.activeVariant;if(n)i=n.label,t=(null===n||void 0===n?void 0:n.i18nId)||"createAccountCta.signUp";else{const n=e;i=null===n||void 0===n?void 0:n.label,t=(null===n||void 0===n?void 0:n.i18nId)||"createAccountCta.signUp"}if(!i)return;return{id:t,defaultMessage:i}};var Gi=({top:e,bottom:t})=>{const i=Object(n.useCallback)(()=>"undefined"!==typeof window&&((void 0===e||e<window.scrollY)&&!(void 0!==t&&!(e=>e<document.body.scrollHeight-window.scrollY-window.innerHeight)(t))),[e,t]),o=F(()=>i()),[a,s]=Object(n.useState)(o),l=Object(n.useCallback)(()=>{s(i())},[s,i]);return Object(n.useEffect)(()=>(window.addEventListener("scroll",l),window.addEventListener("resize",l),()=>{window.removeEventListener("scroll",l),window.addEventListener("resize",l)}),[l]),a};let Yi,Ji,Qi,Vi,Zi,Xi,en,tn,nn,on,an,sn,ln,rn,cn,dn,mn=e=>e,un="/src/libs/components/src/components/GlobalNav/Banner.tsx";const bn=({message:e,url:t,onClick:i,superMessage:n,superUrl:a})=>{const s=P(j),l=!Gi({top:Ta})&&!s;return o.a.createElement(fn,{onClick:i,shouldExecuteAnimation:l,__self:void 0,__source:{fileName:un,lineNumber:34,columnNumber:5}},t?o.a.createElement(X,{to:t,__self:void 0,__source:{fileName:un,lineNumber:36,columnNumber:9}},o.a.createElement(gn,{isMobile:s,__self:void 0,__source:{fileName:un,lineNumber:37,columnNumber:11}},e),a?o.a.createElement(X,{to:a,__self:void 0,__source:{fileName:un,lineNumber:39,columnNumber:13}},n&&o.a.createElement(vn,{isMobile:s,__self:void 0,__source:{fileName:un,lineNumber:41,columnNumber:17}},n)):o.a.createElement(o.a.Fragment,null,n&&o.a.createElement(vn,{isMobile:s,__self:void 0,__source:{fileName:un,lineNumber:47,columnNumber:17}},n)),o.a.createElement(gn,{isMobile:s,__self:void 0,__source:{fileName:un,lineNumber:51,columnNumber:11}}," \u2192")):o.a.createElement(gn,{isMobile:s,__self:void 0,__source:{fileName:un,lineNumber:54,columnNumber:9}},e))},pn=Object(s.g)(nn||(nn=Yi||(Yi=mn`
  0% {
    transform: translateY(-40px);
  }
  100% {
    transform: translateY(0);
  }
`))),fn=s.f.div.withConfig({displayName:"Banner__Wrapper",componentId:"sc-1fzaxu0-0"})(on||(on=Ji||(Ji=mn`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${0}px;
  background-color: ${0};
  padding-bottom: ${0}px;

  ${0}

  ${0}
`)),37,({theme:e})=>e.color.blue,2,({shouldExecuteAnimation:e})=>e?Object(s.e)(an||(an=Qi||(Qi=mn`
          transform: translateY(-40px);
          animation: ${0} ${0}ms 0.133s
            cubic-bezier(${0});
          animation-fill-mode: forwards;
        `)),pn,Ai.durations.moderate3,Ai.curves.global.join(",")):"",({onClick:e})=>!!e&&Object(s.e)(sn||(sn=Vi||(Vi=mn`
      cursor: pointer;
    `)))),gn=s.f.span.withConfig({displayName:"Banner__Text",componentId:"sc-1fzaxu0-1"})(ln||(ln=Zi||(Zi=mn`
  font-family: ${0};
  color: ${0};
  font-size: ${0};
  line-height: ${0}px;
  font-weight: ${0};

  ${0}
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.white,({theme:e})=>e.fontSize.medium,19,({theme:e})=>e.fontWeight.demiBold,({isMobile:e})=>e?Object(s.e)(rn||(rn=Xi||(Xi=mn`
          font-size: ${0};
          line-height: ${0}px;
          font-weight: ${0};
        `)),({theme:e})=>e.fontSize.small,16,({theme:e})=>e.fontWeight.sans):""),vn=s.f.sup.withConfig({displayName:"Banner__SuperText",componentId:"sc-1fzaxu0-2"})(cn||(cn=en||(en=mn`
  font-family: ${0};
  color: ${0};
  font-size: ${0};
  line-height: ${0}px;
  font-weight: ${0};

  ${0}
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.white,({theme:e})=>e.fontSize.tiny,19,({theme:e})=>e.fontWeight.demiBold,({isMobile:e})=>e?Object(s.e)(dn||(dn=tn||(tn=mn`
          font-size: ${0};
          line-height: ${0}px;
          font-weight: ${0};
        `)),({theme:e})=>e.fontSize.tiny,16,({theme:e})=>e.fontWeight.sans):"");var hn=Object(n.memo)(bn);let _n,xn,yn,Nn,Tn,wn,kn=e=>e,Ln="/src/libs/components/src/components/GlobalNav/LogoWrapper.tsx";const In=Object(Ft.defineMessages)({homeLinkTitle:{id:"CoinbaseLogo.homeLinkTitle",defaultMessage:"Home"},imgAltText:{id:"CoinbaseLogo.imgAltText",defaultMessage:"Coinbase Logo"}}),Cn=({onMouseEnter:e,customLogoUrl:t})=>{const{formatMessage:i}=Object(R.a)(),a=Object(n.useContext)(s.b),{useNewLogo:l}=Object(n.useContext)(O),r=t||(({logoKey:e,useNewLogo:t})=>A[`${e}${t?"New":""}`])({logoKey:a.logoKey||"blue",useNewLogo:l});return o.a.createElement(Dn,{onMouseEnter:e,__self:void 0,__source:{fileName:Ln,lineNumber:47,columnNumber:5}},o.a.createElement(En,{to:"https://www.coinbase.com",title:i(In.homeLinkTitle),testID:"header-home-link",__self:void 0,__source:{fileName:Ln,lineNumber:48,columnNumber:7}},o.a.createElement($n,{src:r,height:20,width:t?"auto":112,alt:i(In.imgAltText),__self:void 0,__source:{fileName:Ln,lineNumber:53,columnNumber:9}})))};var Mn=Object(n.memo)(Cn);const Dn=s.f.div.withConfig({displayName:"LogoWrapper__Wrapper",componentId:"kf5ygp-0"})(Nn||(Nn=_n||(_n=kn`
  display: flex;
  align-items: center;
  padding-bottom: 3px;
  flex: 2;
`))),En=Object(s.f)(X).withConfig({displayName:"LogoWrapper__StyledLink",componentId:"kf5ygp-1"})(Tn||(Tn=xn||(xn=kn`
  display: inline-flex;
`))),$n=s.f.img.withConfig({displayName:"LogoWrapper__Logo",componentId:"kf5ygp-2"})(wn||(wn=yn||(yn=kn`
  position: relative;
  max-height: ${0}px;
`)),20);var jn=Object(Ft.defineMessages)({pricesTab:{id:"GlobalNav.pricesTab",defaultMessage:"Explore"},learnTab:{id:"GlobalNav.learnTab",defaultMessage:"Learn"},individualsTab:{id:"GlobalNav.individualsTab",defaultMessage:"Individuals"},businessesTab:{id:"GlobalNav.businessesTab",defaultMessage:"Businesses"},developersTab:{id:"GlobalNav.developersTab",defaultMessage:"Developers"},companyTab:{id:"GlobalNav.companyTab",defaultMessage:"Company"},signInLink:{id:"GlobalNav.signInLink",defaultMessage:"Sign in"},signUpLink:{id:"GlobalNav.signUpLink",defaultMessage:"Sign up"}});const An="20px 24px";let Kn,On,Sn,Bn,Un,Fn,Hn,zn,Wn,qn,Pn,Rn,Gn,Yn,Jn,Qn,Vn,Zn,Xn,eo,to=e=>e,io="/src/libs/components/src/components/GlobalNav/SubNav/index.tsx";const no=({links:e,className:t})=>{const i=P(j),{productName:a,productUrl:s,onClickProductName:l}=Object(n.useContext)(O),r={};return l&&(r.onClick=l),o.a.createElement(so,{isMobile:i,className:t,includesProductName:!!a,__self:void 0,__source:{fileName:io,lineNumber:35,columnNumber:5}},o.a.createElement(lo,{__self:void 0,__source:{fileName:io,lineNumber:40,columnNumber:7}},a?o.a.createElement(mo,{__self:void 0,__source:{fileName:io,lineNumber:42,columnNumber:11}},o.a.createElement(ao,Object.assign({to:s||"/"},r,{__self:void 0,__source:{fileName:io,lineNumber:43,columnNumber:13}}),a)):o.a.createElement(mo,{__self:void 0,__source:{fileName:io,lineNumber:48,columnNumber:11}}),o.a.createElement(ro,{isMobile:i,__self:void 0,__source:{fileName:io,lineNumber:50,columnNumber:9}},o.a.createElement(co,{__self:void 0,__source:{fileName:io,lineNumber:51,columnNumber:11}},e.map(({url:e,active:t,label:i,onClick:n},a)=>{const s={};return n&&(s.onClick=n),o.a.createElement(uo,Object.assign({to:e||"",key:e||i||"sub_nav_link_index_"+a,title:i},s,{__self:void 0,__source:{fileName:io,lineNumber:58,columnNumber:17}}),o.a.createElement(bo,{active:t,__self:void 0,__source:{fileName:io,lineNumber:64,columnNumber:19}},i))}))),o.a.createElement(mo,{__self:void 0,__source:{fileName:io,lineNumber:70,columnNumber:9}})))};var oo=Object(n.memo)(no);const ao=Object(s.f)(X).withConfig({displayName:"SubNav__ProductNameText",componentId:"lkv00a-0"})(Pn||(Pn=Kn||(Kn=to`
  font-family: ${0};
  top: -1.5px;
  font-size: 18px;
  font-weight: 300;
  white-space: nowrap;
  position: relative;
  color: ${0};
  margin-left: ${0}px;
`)),({theme:e})=>e.fontFamily.sans,({theme:e})=>e.color.text,20),so=s.f.nav.withConfig({displayName:"SubNav__Wrapper",componentId:"lkv00a-1"})(Rn||(Rn=On||(On=to`
  background: ${0};
  display: flex;
  width: 100%;
  box-sizing: border-box;
  border-bottom: 1px solid ${0};
  ${0}
`)),({theme:e})=>e.color.background,({theme:e})=>e.color.border,({isMobile:e,includesProductName:t})=>e?Object(s.e)(Gn||(Gn=Sn||(Sn=to`
          top: ${0}px;
          ${0} {
            flex: unset;
          }
          ${0} {
            justify-content: flex-start;
          }
          ${0} {
            justify-content: flex-start;
            overflow-x: scroll;
            -webkit-overflow-scrolling: touch;
          }
          ${0} {
            margin-left: ${0}px;
          }
          ${0}:last-child {
            padding-right: ${0}px;
          }
        `)),58,mo,lo,co,ro,t?12:0,uo,20):""),lo=s.f.div.withConfig({displayName:"SubNav__ContentWrapper",componentId:"lkv00a-2"})(Yn||(Yn=Bn||(Bn=to`
  max-width: ${0}px;
  margin: 0 auto;
  flex: 1;
  display: inline-flex;
  justify-content: space-between;
  align-items: center;
  overflow: hidden;
  @media screen and (min-width: ${0}px) {
    padding: 0 ${0}px;
    box-sizing: content-box;
    ${0} {
      margin-left: 0;
    }
  }
`)),e=>e.theme.layout.width,e=>e.theme.layout.width,20,ao),ro=s.f.div.withConfig({displayName:"SubNav__LinksWrapper",componentId:"lkv00a-3"})(Jn||(Jn=Un||(Un=to`
  justify-content: center;
  align-items: center;
  ${0}
`)),({isMobile:e})=>e?Object(s.e)(Qn||(Qn=Fn||(Fn=to`
          flex: 1;
          overflow: hidden;
          position: relative;
          justify-content: flex-start;
          &:before {
            position: absolute;
            content: '';
            top: 0;
            left: 0;
            z-index: ${0};
            height: 100%;
            pointer-events: none;
            background-image: linear-gradient(
              to left,
              ${0}00,
              ${0}
            );
            width: 24px;
          }
          &:after {
            position: absolute;
            content: '';
            top: 0;
            right: 0;
            z-index: ${0};
            height: 100%;
            pointer-events: none;
            background-image: linear-gradient(
              to right,
              ${0}00,
              ${0}
            );
            width: 24px;
          }
        `)),({theme:e})=>e.zIndex.elevated,({theme:e})=>e.color.background,({theme:e})=>e.color.background,({theme:e})=>e.zIndex.elevated,({theme:e})=>e.color.background,({theme:e})=>e.color.background):""),co=s.f.div.withConfig({displayName:"SubNav__LinksContent",componentId:"lkv00a-4"})(Vn||(Vn=Hn||(Hn=to`
  padding: ${0}px ${0}px;
  display: flex;
`)),18,20),mo=s.f.div.withConfig({displayName:"SubNav__Spacer",componentId:"lkv00a-5"})(Zn||(Zn=zn||(zn=to`
  flex: 1;
  display: flex;
  align-items: center;
`))),uo=Object(s.f)(X).withConfig({displayName:"SubNav__SubNavLink",componentId:"lkv00a-6"})(Xn||(Xn=Wn||(Wn=to`
  top: -1px;
  position: relative;
  line-height: 16px;
  white-space: nowrap;
  &:not(:first-child) {
    margin-left: ${0}px;
  }
`)),30),bo=Object(s.f)(Ge).withConfig({displayName:"SubNav__LinkText",componentId:"lkv00a-7"})(eo||(eo=qn||(qn=to`
  line-height: 18px;
  position: relative;
  color: ${0};
  &:hover {
    color: ${0};
  }
`)),({theme:e,active:t})=>t?e.color.textAccent:e.color.text,({theme:e})=>e.color.textAccentHover);let po,fo,go,vo,ho,_o,xo,yo,No=e=>e,To="/src/libs/components/src/components/GlobalNav/MainNav/NavLinkItem.tsx";const wo=({navLink:e,activeTab:t,onMouseEnter:i,onClick:n,children:a,title:s,testID:l,onKeyDown:r},c)=>{let d={};return"Prices"!==s&&(d={"aria-expanded":t===e.key?"true":"false","aria-controls":"global-nav-dropdown-"+(null===s||void 0===s?void 0:s.toLowerCase())}),e.url?o.a.createElement(Co,{to:e.url,ref:c,title:s,testID:l,onKeyDown:r,__self:void 0,__source:{fileName:To,lineNumber:42,columnNumber:7}},o.a.createElement(Io,Object.assign({onMouseEnter:i,onClick:n,isActive:t===e.key},d,{__self:void 0,__source:{fileName:To,lineNumber:49,columnNumber:9}}),a)):o.a.createElement(Lo,Object.assign({onMouseEnter:i,onKeyDown:r,tabIndex:0,ref:c,onClick:n,isActive:t===e.key,"data-testid":l},d,{__self:void 0,__source:{fileName:To,lineNumber:62,columnNumber:5}}),a)};var ko=Object(n.memo)(Object(n.forwardRef)(wo));const Lo=s.f.div.withConfig({displayName:"NavLinkItem__ItemWrapper",componentId:"po6f7l-0"})(ho||(ho=po||(po=No`
  margin: 0 18px;
  display: inline-flex;
  align-items: center;
  cursor: default;
  box-shadow: 0;
  position: relative;
  ${0};
`)),({isActive:e,theme:t})=>e?Object(s.e)(_o||(_o=fo||(fo=No`
          &:before {
            position: absolute;
            top: calc(100% - 3px);
            width: 100%;
            height: 4px;
            background: ${0};
            display: inline-block;
            content: '';
          }
        `)),t.color.textAccent):""),Io=Object(s.f)(Lo).withConfig({displayName:"NavLinkItem__LinkItemWrapper",componentId:"po6f7l-1"})(xo||(xo=go||(go=No`
  cursor: pointer;
`))),Co=Object(s.f)(X).withConfig({displayName:"NavLinkItem__StyledLink",componentId:"po6f7l-2"})(yo||(yo=vo||(vo=No`
  line-height: 15px;
  display: inline-flex;
`)));var Mo="/src/libs/components/src/components/GlobalNav/MainNav/SignUpButtonUboExperiment.tsx";var Do=()=>{const{formatMessage:e}=Object(R.a)(),{coinbaseAccountsBaseUrl:t}=Object(n.useContext)(U),i=Object(n.useMemo)(()=>new URL("pick-your-account?origin=coinbase.com",t).toString(),[t]);return o.a.createElement(X,{logEvents:!0,to:i,title:e(jn.signUpLink),testID:"header-get-started-button-ubo-experiment",__self:void 0,__source:{fileName:Mo,lineNumber:22,columnNumber:5}},o.a.createElement(Pi,{__self:void 0,__source:{fileName:Mo,lineNumber:28,columnNumber:7}},e(jn.signUpLink)))},Eo=i("aKSz");let $o,jo,Ao,Ko,Oo,So,Bo=e=>e,Uo="/src/libs/components/src/components/GlobalNav/MainNav/Trapdoor/TrapdoorContent/TrapdoorContentWrapper.tsx";const Fo={transition:"all 300ms ease-in-out",opacity:0},Ho={entering:{opacity:1},entered:{opacity:1},exiting:{opacity:0},exited:{opacity:0}};var zo=({isActive:e,children:t})=>{const i=M("default");return o.a.createElement(s.c,{theme:i,__self:void 0,__source:{fileName:Uo,lineNumber:33,columnNumber:5}},o.a.createElement(Wo,{isActive:e,__self:void 0,__source:{fileName:Uo,lineNumber:34,columnNumber:7}},o.a.createElement(Eo.Transition,{in:e,timeout:300,__self:void 0,__source:{fileName:Uo,lineNumber:35,columnNumber:9}},e=>o.a.createElement(qo,{style:Object.assign({},Fo,Ho[e]),__self:void 0,__source:{fileName:Uo,lineNumber:37,columnNumber:13}},t))))};const Wo=s.f.section.withConfig({displayName:"TrapdoorContentWrapper__Wrapper",componentId:"m68znw-0"})(Ko||(Ko=$o||($o=Bo`
  padding: 40px 45px;
  background: ${0};
  transition: all ${0}ms linear, box-shadow 0ms linear;
  text-align: left;
  opacity: 0;
  visibility: hidden; /* visibility used for CLS improvements */
  pointer-events: none;
  position: absolute;
  z-index: ${0};
  top: calc(100% + 1px);
  left: 0;
  width: 100%;
  box-sizing: border-box;
  border-bottom: 1px solid ${0};
  box-shadow: 0;
  ${0}
`)),({theme:e})=>e.color.background,150,({theme:e})=>e.zIndex.high,({theme:e})=>e.color.border,({isActive:e})=>e?Object(s.e)(Oo||(Oo=jo||(jo=Bo`
          pointer-events: all;
          display: block;
          padding: 45px;
          opacity: 1;
          visibility: visible; /* visibility used for CLS improvements */
          transition: position ${0}ms linear;
          box-shadow: ${0};
        `)),150,"0px 3px 10px rgba(0, 0, 0, 0.08)"):""),qo=s.f.div.withConfig({displayName:"TrapdoorContentWrapper__InnerWrapper",componentId:"m68znw-1"})(So||(So=Ao||(Ao=Bo`
  max-width: ${0}px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
`)),1065);let Po,Ro,Go,Yo,Jo,Qo,Vo,Zo,Xo,ea,ta,ia,na,oa,aa,sa,la,ra,ca,da,ma,ua,ba,pa,fa,ga,va,ha,_a,xa,ya=e=>e,Na="/src/libs/components/src/components/GlobalNav/MainNav/index.tsx";const Ta=100,wa=Object(s.g)(sa||(sa=Po||(Po=ya`
  from {
    transform: translateY(${0}px);
  }
  to {
    transform: translateY(0);
  }
`)),-66),ka=({navLinks:e,activeTab:t,setSelectedTab:i,subNavLinks:a,mainCTA:s,banner:l,maxWidth:r,isInUboExperimentTreatment:c,isInRewardsHubExperiment:d,customLogoUrl:m})=>{const{formatMessage:u}=Object(R.a)(),b=Object(n.useRef)(e.reduce((e,t)=>(e[t.key]=null,e),{})),p=Object(n.useRef)(Object.keys($i).reduce((e,t)=>(e[t]=$i[t].map(()=>null),e),{})),{signInUrl:f,signUpUrl:g,onClickSignIn:v,onClickSignUp:h,showSignInButton:_,showSignUpButton:x}=Object(n.useContext)(O),y=Ri(s),N=Gi({top:Ta}),T=()=>{i(null)};return o.a.createElement(o.a.Fragment,null,o.a.createElement(Ia,{detached:N,__self:void 0,__source:{fileName:Na,lineNumber:113,columnNumber:7}}),o.a.createElement(Ca,{detached:N,hasSubNav:!!a,hasBanner:!!l,__self:void 0,__source:{fileName:Na,lineNumber:114,columnNumber:7}},o.a.createElement(Ma,{detached:N,onKeyDown:e=>{e.persist(),"Escape"===e.key&&i(e=>{var t;return e?(null===(t=b.current[e])||void 0===t||t.focus(),null):e})},onMouseLeave:()=>i(null),__self:void 0,__source:{fileName:Na,lineNumber:119,columnNumber:9}},o.a.createElement(Ea,{__self:void 0,__source:{fileName:Na,lineNumber:124,columnNumber:11}},l&&o.a.createElement(hn,{message:l.message,url:l.url,onClick:l.onClick,superMessage:l.superMessage,superUrl:l.superUrl,__self:void 0,__source:{fileName:Na,lineNumber:126,columnNumber:15}}),o.a.createElement($a,{maxWidth:r,__self:void 0,__source:{fileName:Na,lineNumber:134,columnNumber:13}},o.a.createElement(Mn,{onMouseEnter:T,customLogoUrl:m,__self:void 0,__source:{fileName:Na,lineNumber:135,columnNumber:15}}),o.a.createElement(ja,{__self:void 0,__source:{fileName:Na,lineNumber:139,columnNumber:15}},e.map(e=>{const n=u(jn[e.intlLabelKey]),a=Di[e.key],s=!!a,l=p.current[e.key];return o.a.createElement(o.a.Fragment,{key:e.key,__self:void 0,__source:{fileName:Na,lineNumber:148,columnNumber:21}},o.a.createElement(ko,{key:e.key,ref:t=>b.current[e.key]=t,navLink:e,testID:"main-nav-link-"+e.key,title:u(jn[e.intlLinkTitleKey?e.intlLinkTitleKey:e.intlLabelKey]),activeTab:t,onMouseEnter:()=>{Y("global_nav_nav_link",{action:G.ActionType.hover,componentType:G.ComponentType.link,loggingId:$,key:e.key}),i(e.key)},onKeyDown:t=>{s&&"Enter"===t.key&&(i(e.key),t.preventDefault(),setTimeout(()=>{var e;null===(e=l[0])||void 0===e||e.focus()},150))},onClick:()=>{Y("global_nav_nav_link",{action:G.ActionType.click,componentType:G.ComponentType.link,loggingId:$,key:e.key})},__self:void 0,__source:{fileName:Na,lineNumber:149,columnNumber:23}},o.a.createElement(Oa,{"data-synthetic-id":e.dataSyntheticId,__self:void 0,__source:{fileName:Na,lineNumber:190,columnNumber:25}},n)),s&&o.a.createElement(zo,{isActive:t===e.key,__self:void 0,__source:{fileName:Na,lineNumber:197,columnNumber:25}},o.a.createElement(a,{linkRefs:l,isInRewardsHubExperiment:d,__self:void 0,__source:{fileName:Na,lineNumber:200,columnNumber:27}})))})),o.a.createElement(Aa,{onMouseEnter:T,__self:void 0,__source:{fileName:Na,lineNumber:210,columnNumber:15}},_&&o.a.createElement(Ka,{logEvents:!0,to:f,title:u(jn.signInLink),testID:"header-sign-in-button",onClick:v,__self:void 0,__source:{fileName:Na,lineNumber:212,columnNumber:19}},o.a.createElement(Sa,{__self:void 0,__source:{fileName:Na,lineNumber:219,columnNumber:21}},u(jn.signInLink))),x&&!c&&o.a.createElement(X,{logEvents:!0,to:g,title:u(y||jn.signUpLink),testID:"header-get-started-button",onClick:h,__self:void 0,__source:{fileName:Na,lineNumber:225,columnNumber:19}},o.a.createElement(Pi,{__self:void 0,__source:{fileName:Na,lineNumber:232,columnNumber:21}},u(y||jn.signUpLink))),x&&c&&o.a.createElement(Do,{__self:void 0,__source:{fileName:Na,lineNumber:239,columnNumber:19}}))))),a&&o.a.createElement(Da,{links:a,detached:N,__self:void 0,__source:{fileName:Na,lineNumber:246,columnNumber:11}})))};var La=Object(n.memo)(ka);const Ia=s.f.div.withConfig({displayName:"MainNav__DetachedPlaceholder",componentId:"sc-1grea9d-0"})(la||(la=Ro||(Ro=ya`
  height: 0;
  ${0};
`)),({detached:e})=>e?Object(s.e)(ra||(ra=Go||(Go=ya`
          position: relative;
          height: ${0}px;
        `)),66):""),Ca=s.f.header.withConfig({displayName:"MainNav__OuterWrapper",componentId:"sc-1grea9d-1"})(ca||(ca=Yo||(Yo=ya`
  position: static;
  z-index: ${0};
  width: 100%;
  height: ${0}px;
  ${0};
`)),({theme:e})=>e.zIndex.high,({hasSubNav:e,hasBanner:t})=>66+(e?55:0)+(t?37:0)+1,({detached:e})=>e?Object(s.e)(da||(da=Jo||(Jo=ya`
          position: fixed;
          top: 0;
          animation: ${0} ${0}ms
            cubic-bezier(${0});
        `)),wa,Ai.durations.moderate1,Ai.curves.global.join(",")):""),Ma=s.f.div.withConfig({displayName:"MainNav__Wrapper",componentId:"sc-1grea9d-2"})(ma||(ma=Qo||(Qo=ya`
  width: 100%;
  border-bottom: 1px solid ${0};
  top: 0;
  background: ${0};
`)),e=>e.theme.color.border,({theme:e})=>e.color.background),Da=Object(s.f)(oo).withConfig({displayName:"MainNav__StyledSubNav",componentId:"sc-1grea9d-3"})(ua||(ua=Vo||(Vo=ya`
  ${0};
`)),({detached:e})=>e?Object(s.e)(ba||(ba=Zo||(Zo=ya`
          ${0} {
            padding-top: 8px;
            padding-bottom: 8px;
          }
          ${0} {
            top: -0.5px;
          }
          ${0} {
            top: -0.5px;
          }
        `)),co,ao,uo):""),Ea=s.f.div.withConfig({displayName:"MainNav__InnerWrapper",componentId:"sc-1grea9d-4"})(pa||(pa=Xo||(Xo=ya`
  position: relative;
`))),$a=s.f.div.withConfig({displayName:"MainNav__MainNavWrapper",componentId:"sc-1grea9d-5"})(fa||(fa=ea||(ea=ya`
  max-width: ${0}px;
  margin: 0 auto;
  display: flex;
  align-items: stretch;
  padding: 0 20px;
  box-sizing: content-box;
  min-height: 66px;
`)),({theme:e,maxWidth:t})=>t?e.layout[t]:e.layout.width),ja=s.f.nav.withConfig({displayName:"MainNav__CenterWrapper",componentId:"sc-1grea9d-6"})(ga||(ga=ta||(ta=ya`
  display: flex;
  flex: 6;
  justify-content: center;
`))),Aa=s.f.div.withConfig({displayName:"MainNav__ButtonWrapper",componentId:"sc-1grea9d-7"})(va||(va=ia||(ia=ya`
  display: flex;
  padding: 15px 0;
  flex: 2;
  justify-content: flex-end;
  align-items: center;
`))),Ka=Object(s.f)(X).withConfig({displayName:"MainNav__SignInLink",componentId:"sc-1grea9d-8"})(ha||(ha=na||(na=ya`
  line-height: 16px;
  margin-right: 20px;
  color: inherit;
`))),Oa=Object(s.f)(Ge).withConfig({displayName:"MainNav__NavLinkItemText",componentId:"sc-1grea9d-9"})(_a||(_a=oa||(oa=ya`
  text-align: center;
`))),Sa=Object(s.f)(Ge).withConfig({displayName:"MainNav__SignInLinkText",componentId:"sc-1grea9d-10"})(xa||(xa=aa||(aa=ya`
  &:hover {
    color: ${0};
  }
`)),({theme:e})=>e.color.textHover);let Ba,Ua,Fa,Ha,za=e=>e,Wa="/src/libs/components/src/components/MenuToggle/MenuToggle.tsx";function qa({isOpen:e}){return o.a.createElement(Eo.Transition,{in:e,timeout:0,appear:!0,__self:this,__source:{fileName:Wa,lineNumber:14,columnNumber:5}},t=>o.a.createElement(Ra,{__self:this,__source:{fileName:Wa,lineNumber:16,columnNumber:9}},o.a.createElement(Ga,{isOpen:e,color:"text",closeState:"entered"===t,__self:this,__source:{fileName:Wa,lineNumber:17,columnNumber:11}})))}const Pa=`transition: ${Ai.durations.moderate3}ms transform, background-color cubic-bezier(${Ai.curves.global.join(",")});`,Ra=s.f.div.withConfig({displayName:"MenuToggle__ToggleContainer",componentId:"sc-1s2ebkb-0"})(Fa||(Fa=Ba||(Ba=za`
  position: relative;
  width: ${0};
  height: ${0};
  cursor: pointer;
`)),"18px","17px"),Ga=s.f.div.withConfig({displayName:"MenuToggle__Toggle",componentId:"sc-1s2ebkb-1"})(Ha||(Ha=Ua||(Ua=za`
  position: absolute;
  top: 8px;
  width: 100%;
  height: 2px;
  background-color: ${0};
  border-radius: 4px;
  transform: ${0};
  ${0};

  &:before {
    display: block;
    position: absolute;
    width: 100%;
    height: 2px;
    background-color: ${0};
    border-radius: 4px;
    content: '';
    transform: ${0};
    ${0};
  }

  &:after {
    display: block;
    position: absolute;
    width: 100%;
    height: 2px;
    background-color: ${0};
    border-radius: 4px;
    content: '';
    transform: ${0};
    ${0};
  }
`)),e=>e.closeState?"transparent":e.theme.color[e.color],e=>e.closeState?"rotate(45deg)":"initial",Pa,e=>e.theme.color[e.color],e=>e.closeState?"translateY(0)":"translateY(-8px)",Pa,e=>e.theme.color[e.color],e=>e.closeState?"translateY(0) rotate(-90deg)":"translateY(8px) rotate(0)",Pa);var Ya="/src/libs/components/src/assets/icons/ChevronDown.tsx";let Ja,Qa,Va="/src/libs/components/src/components/GlobalNav/MobileNav/MobileMenuItem.tsx";var Za=({navLink:e,onClick:t,children:i,activeTab:n})=>{let a={};a=n&&"prices"!==e.key?{"aria-expanded":n.toLocaleLowerCase()===e.key.toLocaleLowerCase(),"aria-controls":"global-nav-mobile-sublinks"}:{};return e.url&&!e.subLinks?o.a.createElement(X,{to:e.url,testID:`mobile-menu-${"prices"===e.key?"price":e.key}-link`,__self:void 0,__source:{fileName:Va,lineNumber:42,columnNumber:7}},o.a.createElement(Xa,{__self:void 0,__source:{fileName:Va,lineNumber:48,columnNumber:9}},i)):o.a.createElement(Xa,Object.assign({onClick:t,"data-testid":`mobile-menu-${e.key}-item`,tabIndex:0,onKeyDown:e=>{return"Enter"===(i=e).key&&t&&t(),void("Escape"===i.key&&t&&t());var i}},a,{__self:void 0,__source:{fileName:Va,lineNumber:53,columnNumber:5}}),i)};const Xa=s.f.div.withConfig({displayName:"MobileMenuItem__ItemWrapper",componentId:"b4c6yp-0"})(Qa||(Qa=Ja||(Ja=(e=>e)`
  padding: ${0};
  display: flex;
  align-items: center;
`)),An);let es,ts,is,ns,os,as,ss,ls,rs,cs,ds,ms,us,bs,ps,fs,gs,vs,hs,_s,xs,ys,Ns,Ts,ws,ks,Ls=e=>e,Is="/src/libs/components/src/components/GlobalNav/MobileNav/MobileMenu.tsx";const Cs=({navLinks:e,activeTab:t,setSelectedTab:i,mainCTA:a,isOpen:s,isInRewardsHubExperiment:l})=>{const{formatMessage:r}=Object(R.a)(),{signInUrl:c,signUpUrl:d,onClickSignIn:m,onClickSignUp:u,showSignInButton:b,showSignUpButton:p,showGetStartedButtonOnMobile:f,showCoinbaseBytes:g}=Object(n.useContext)(O),v=Ri(a);return o.a.createElement(Es,{id:"global-nav-mobile-dropdown",isOpen:s,__self:void 0,__source:{fileName:Is,lineNumber:49,columnNumber:5}},e.map(e=>{const n=t===e.key,a=r(jn[e.intlLabelKey]);let s=e.subLinks;var c;"individuals"!==e.key||l||(s=null===(c=e.subLinks)||void 0===c?void 0:c.filter(e=>"rewardsHub"!==e.intlLabelKey));return o.a.createElement("div",{key:e.key,__self:void 0,__source:{fileName:Is,lineNumber:62,columnNumber:11}},o.a.createElement(Za,{navLink:e,onClick:()=>{return s&&(n=e.key,void i(t===n?null:n));var n},activeTab:t,__self:void 0,__source:{fileName:Is,lineNumber:63,columnNumber:13}},o.a.createElement(As,{__self:void 0,__source:{fileName:Is,lineNumber:68,columnNumber:15}},a),s&&o.a.createElement(js,{isActive:n,__self:void 0,__source:{fileName:Is,lineNumber:70,columnNumber:17}},o.a.createElement($s,{__self:void 0,__source:{fileName:Is,lineNumber:71,columnNumber:19}}))),n&&s&&o.a.createElement(Ks,{id:"global-nav-mobile-sublinks",__self:void 0,__source:{fileName:Is,lineNumber:76,columnNumber:15}},s.map((t,i)=>{if(!g&&t.url===Ti)return null;const n=Ei[e.key];return o.a.createElement(Os,{key:i,__self:void 0,__source:{fileName:Is,lineNumber:84,columnNumber:21}},o.a.createElement(Us,{to:t.url,testID:`mobile-menu-sublink-${e.key}-${t.intlLabelKey}`,__self:void 0,__source:{fileName:Is,lineNumber:85,columnNumber:23}},o.a.createElement(Je,{__self:void 0,__source:{fileName:Is,lineNumber:89,columnNumber:25}},r(n[t.intlLabelKey]))))})))}),o.a.createElement(Ss,{__self:void 0,__source:{fileName:Is,lineNumber:101,columnNumber:7}},p&&f&&o.a.createElement(X,{to:d,onClick:u,testID:"header-get-started-button",__self:void 0,__source:{fileName:Is,lineNumber:103,columnNumber:11}},o.a.createElement(Bs,{__self:void 0,__source:{fileName:Is,lineNumber:108,columnNumber:13}},r(v||jn.signUpLink))),b&&o.a.createElement(X,{to:c,onClick:m,testID:"header-sign-in-button",__self:void 0,__source:{fileName:Is,lineNumber:114,columnNumber:11}},o.a.createElement(Fs,{__self:void 0,__source:{fileName:Is,lineNumber:119,columnNumber:13}},r(jn.signInLink)))))};var Ms=Object(n.memo)(Cs);const Ds=Object(s.g)(bs||(bs=es||(es=Ls`
  0% {
    transform: translateY(-750px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`))),Es=s.f.div.withConfig({displayName:"MobileMenu__MenuWrapper",componentId:"sc-1wqfjxs-0"})(ps||(ps=ts||(ts=Ls`
  ${0}
  padding-top: 5px;
  box-sizing: border-box;
  position: relative;
  width: 100%;
  height: calc(100vh - ${0}px);
  overflow-y: scroll;
  background: ${0};
  z-index: ${0};
`)),({isOpen:e})=>e?Object(s.e)(fs||(fs=is||(is=Ls`
          animation: ${0} ${0}ms
            cubic-bezier(${0});
          animation-fill-mode: forwards;
        `)),Ds,Ai.durations.moderate3,Ai.curves.global.join(",")):"",58,({theme:e})=>e.color.background,e=>e.theme.zIndex.hidden),$s=Object(s.f)((function({color:e="#000"}){return o.a.createElement("svg",{width:"12",height:"8",fill:"none",xmlns:"http://www.w3.org/2000/svg",__self:this,__source:{fileName:Ya,lineNumber:7,columnNumber:5}},o.a.createElement("path",{d:"M6.007 8L11.9 2.107 9.793 0 6.007 3.786 2.221 0 .114 2.107 6.007 8z",fill:e,__self:this,__source:{fileName:Ya,lineNumber:8,columnNumber:7}}))})).attrs(({theme:e})=>({color:e.color.text})).withConfig({displayName:"MobileMenu__StyledChevronDown",componentId:"sc-1wqfjxs-1"})(gs||(gs=ns||(ns=Ls``))),js=s.f.span.withConfig({displayName:"MobileMenu__IconWrapper",componentId:"sc-1wqfjxs-2"})(vs||(vs=os||(os=Ls`
  transition: transform 0.15s ease-out;
  ${0};
`)),({isActive:e})=>e?Object(s.e)(hs||(hs=as||(as=Ls`
          transform: rotate(180deg);
        `))):""),As=Object(s.f)(Je).withConfig({displayName:"MobileMenu__LabelText",componentId:"sc-1wqfjxs-3"})(_s||(_s=ss||(ss=Ls`
  font-weight: 500;
  flex: 1;
`))),Ks=s.f.div.withConfig({displayName:"MobileMenu__SubLinkWrapper",componentId:"sc-1wqfjxs-4"})(xs||(xs=ls||(ls=Ls`
  padding: ${0};
  background: ${0};
  border-top: 1px solid ${0};
  border-bottom: 1px solid ${0};
`)),An,({theme:e})=>e.color.backgroundAlt,({theme:e})=>e.color.white,({theme:e})=>e.color.white),Os=s.f.div.withConfig({displayName:"MobileMenu__SubLinkItemWrapper",componentId:"sc-1wqfjxs-5"})(ys||(ys=rs||(rs=Ls`
  padding: 17px 0;
`))),Ss=s.f.div.withConfig({displayName:"MobileMenu__ButtonWrapper",componentId:"sc-1wqfjxs-6"})(Ns||(Ns=cs||(cs=Ls`
  padding: ${0};
  display: flex;
  flex: 1;
  flex-direction: column;
`)),An),Bs=Object(s.f)(Pi).withConfig({displayName:"MobileMenu__StyledButton",componentId:"sc-1wqfjxs-7"})(Ts||(Ts=ds||(ds=Ls`
  padding: 20px;
  width: 100%;
  font-size: 16px;
  @media screen and (min-width: 600px) {
    max-width: 300px;
  }
`))),Us=Object(s.f)(X).withConfig({displayName:"MobileMenu__SubLink",componentId:"sc-1wqfjxs-8"})(ws||(ws=ms||(ms=Ls`
  color: initial;
`))),Fs=Object(s.f)(Bs).withConfig({displayName:"MobileMenu__SecondaryButton",componentId:"sc-1wqfjxs-9"})(ks||(ks=us||(us=Ls`
  margin-top: 10px;
  background: ${0};
  color: ${0};
  border-width: 2px;
  &:hover,
  &:active,
  &:focus {
    background-color: ${0};
  }
`)),({theme:e})=>e.color.secondaryButtonFill,({theme:e})=>e.color.secondaryButtonText,({theme:e})=>e.color.secondaryButtonFill);let Hs,zs,Ws,qs,Ps,Rs,Gs,Ys,Js=e=>e,Qs="/src/libs/components/src/components/GlobalNav/MobileNav/index.tsx";const Vs=({navLinks:e,activeTab:t,setSelectedTab:i,subNavLinks:a,mainCTA:s,banner:l,isInRewardsHubExperiment:r,customLogoUrl:c})=>{const[d,m]=Object(n.useState)(!1),u=()=>{m(!d)},{formatMessage:b}=Object(R.a)(),{signUpUrl:p,onClickSignUp:f,showSignUpButton:g}=Object(n.useContext)(O),v=Ri(s),h={"aria-expanded":!!d,"aria-controls":"global-nav-mobile-dropdown"};return o.a.createElement(o.a.Fragment,null,o.a.createElement(Xs,{hasSubNav:!(!a||d),hasBanner:!!l,__self:void 0,__source:{fileName:Qs,lineNumber:58,columnNumber:7}}),o.a.createElement(el,{__self:void 0,__source:{fileName:Qs,lineNumber:62,columnNumber:7}},l&&o.a.createElement(hn,{message:l.message,url:l.url,onClick:l.onClick,superMessage:l.superMessage,superUrl:l.superUrl,__self:void 0,__source:{fileName:Qs,lineNumber:64,columnNumber:11}}),o.a.createElement(tl,{__self:void 0,__source:{fileName:Qs,lineNumber:72,columnNumber:9}},o.a.createElement(Mn,{customLogoUrl:c,__self:void 0,__source:{fileName:Qs,lineNumber:73,columnNumber:11}}),g&&o.a.createElement(Aa,{__self:void 0,__source:{fileName:Qs,lineNumber:75,columnNumber:13}},o.a.createElement(X,{logEvents:!0,to:p,title:b(v||jn.signUpLink),testID:"header-get-started-button",onClick:f,__self:void 0,__source:{fileName:Qs,lineNumber:76,columnNumber:15}},o.a.createElement(Pi,{__self:void 0,__source:{fileName:Qs,lineNumber:83,columnNumber:17}},b(v||jn.signUpLink)))),o.a.createElement(il,Object.assign({onClick:()=>u(),"data-testid":"mobile-menu-toggle",tabIndex:0,onKeyDown:e=>{return"Enter"===(t=e).key&&u(),void("Escape"===t.key&&d&&u());var t}},h,{__self:void 0,__source:{fileName:Qs,lineNumber:89,columnNumber:11}}),o.a.createElement(qa,{isOpen:d,__self:void 0,__source:{fileName:Qs,lineNumber:96,columnNumber:13}}))),a&&!d&&o.a.createElement(oo,{links:a,__self:void 0,__source:{fileName:Qs,lineNumber:99,columnNumber:36}}),d&&o.a.createElement(Ms,{isOpen:d,activeTab:t,setSelectedTab:i,navLinks:e,mainCTA:s,isInRewardsHubExperiment:r,__self:void 0,__source:{fileName:Qs,lineNumber:101,columnNumber:11}})))};var Zs=Object(n.memo)(Vs);const Xs=s.f.div.withConfig({displayName:"MobileNav__HeightPlaceholder",componentId:"sc-1kcz7x5-0"})(Ps||(Ps=Hs||(Hs=Js`
  height: ${0}px;
  position: relative;
`)),({hasSubNav:e,hasBanner:t})=>58+(e?55:0)+(t?37:0)),el=s.f.header.withConfig({displayName:"MobileNav__Wrapper",componentId:"sc-1kcz7x5-1"})(Rs||(Rs=zs||(zs=Js`
  position: fixed;
  width: 100%;
  top: 0;
  background: ${0};
  z-index: ${0};
  /* hack to fix issue with retina screens having 1px top space when using sticky */
  box-shadow: 0 -1px 0px 1px ${0};
`)),({theme:e})=>e.color.background,({theme:e})=>e.zIndex.high,({theme:e})=>e.color.background),tl=s.f.div.withConfig({displayName:"MobileNav__MobileNavWrapper",componentId:"sc-1kcz7x5-2"})(Gs||(Gs=Ws||(Ws=Js`
  max-width: ${0}px;
  margin: 0 auto;
  display: flex;
  align-items: stretch;
  padding: 0 20px;
  border-bottom: 1px solid ${0};
  height: ${0}px;
  background-color: ${0};
`)),e=>e.theme.layout.width,e=>e.theme.color.border,58,e=>e.theme.color.background),il=s.f.div.withConfig({displayName:"MobileNav__MenuToggleWrapper",componentId:"sc-1kcz7x5-3"})(Ys||(Ys=qs||(qs=Js`
  padding: 10px;
  margin: 10px -10px 10px 20px;
`)));const nl=({subNavLinks:e,mainCTA:t,visibleSections:i=E,banner:a,maxWidth:s,isInUboExperimentTreatment:l,isInRewardsHubExperiment:r,hideNavLinks:c,customLogoUrl:d})=>{const[m,u]=Object(n.useState)(null),b=P(j)?Zs:La,p=c?[]:ji.filter(e=>0===i.length||i.includes(e.key));return o.a.createElement(b,{navLinks:p,activeTab:m,setSelectedTab:u,subNavLinks:e,mainCTA:t,banner:a,maxWidth:s,isInUboExperimentTreatment:l,isInRewardsHubExperiment:r,customLogoUrl:d,__self:void 0,__source:{fileName:"/src/libs/components/src/components/GlobalNav/GlobalNav.tsx",lineNumber:48,columnNumber:5}})};var ol=Object(n.memo)(nl),al="/src/libs/components/src/components/GlobalNav/index.tsx";const sl=({initIsMobile:e,themeMode:t="default",subNavLinks:i,messages:l,mainCTA:r,locale:c="en",visibleSections:d,showGetStartedButtonOnMobile:u=!0,useRelativeLinks:b,signInUrl:p="https://www.coinbase.com/signin",signUpUrl:f="https://www.coinbase.com/signup",onClickSignIn:g,onClickSignUp:v,productName:h="",productUrl:_="",onClickProductName:x,isJapan:y=!1,isIndia:N=!1,useNewLogo:T=!1,isInUboExperimentTreatment:w=!1,isInRewardsHubExperiment:k=!1,showSignInButton:L=!0,showSignUpButton:I=!0,banner:C,maxWidth:E,showCoinbaseBytes:$,onUrlChange:j,coinbaseAccountsBaseUrl:A,hideNavLinks:F,customLogoUrl:H})=>{const z=M(t),[W]=Object(n.useState)(Object.assign({},K,{signInUrl:p,signUpUrl:f,onClickSignIn:g,onClickSignUp:v,productName:h,productUrl:_,onClickProductName:x,isJapan:y,isIndia:N,useNewLogo:T,showSignInButton:L,showSignUpButton:I,showGetStartedButtonOnMobile:u,showCoinbaseBytes:$}));return o.a.createElement(a.b,{messages:l,locale:c,__self:void 0,__source:{fileName:al,lineNumber:98,columnNumber:5}},o.a.createElement(D.Provider,{value:!!e,__self:void 0,__source:{fileName:al,lineNumber:99,columnNumber:7}},o.a.createElement(U.Provider,{value:{baseUrl:b?"":S,onUrlChange:j,coinbaseAccountsBaseUrl:A||B},__self:void 0,__source:{fileName:al,lineNumber:100,columnNumber:9}},o.a.createElement(O.Provider,{value:W,__self:void 0,__source:{fileName:al,lineNumber:108,columnNumber:11}},o.a.createElement(s.c,{theme:z,__self:void 0,__source:{fileName:al,lineNumber:109,columnNumber:13}},o.a.createElement(o.a.Fragment,null,o.a.createElement(m,{__self:void 0,__source:{fileName:al,lineNumber:111,columnNumber:17}}),o.a.createElement(ol,{subNavLinks:i,visibleSections:d,mainCTA:r,banner:C,maxWidth:E,isInUboExperimentTreatment:w,isInRewardsHubExperiment:k,hideNavLinks:F,customLogoUrl:H,__self:void 0,__source:{fileName:al,lineNumber:112,columnNumber:17}})))))))};t.a=Object(n.memo)(sl)},fdrA:function(e,t){}}]);
//# sourceMappingURL=cbcomponents-c820fc4236b9b544de5e.chunk.js.map