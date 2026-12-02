var AssetLoadMetrics=(()=>{function v(t,o,n){let i=new MutationObserver(s=>{s.forEach(r=>{r.addedNodes.forEach(e=>{(e instanceof HTMLImageElement||n&&e instanceof HTMLElement&&e.matches(n))&&t(e)})})});return i.observe(o,{childList:!0,subtree:!0}),i}function w(){return new URLSearchParams(window?.location?.search).get("enableSiteSpeedDebugging")==="true"}function d(...t){w()&&console.log("atf:",...t)}function E(t){w()&&t.length>0&&[...t].sort((i,s)=>s.loadTime-i.loadTime).forEach(({img:i},s)=>{i?.setAttribute("style",`filter: sepia(100%) hue-rotate(${s?"90":"-50"}deg) saturate(500%) brightness(70%)`)})}function I(t,o,n){let i=Date.now();if(t.length===0)return;let s=window.performance&&window.performance.timing,r="$ssgST"in window&&typeof window.$ssgST<"u"?window.$ssgST:i,e=[...t].sort((l,T)=>T.loadTime-l.loadTime),a=e?.[0],p=e?.[e.length-1],u=a?a.loadTime:i,L=p?p.loadTime:i,m={jsljgr2:u-r,i_0i:e.length,i_29i:0,i_1i:0,i_2i:0,i_3i:i-o};if(s&&(m.i_29i=u-s.responseStart,m.i_1i=L-s.responseStart),window.SSRServiceResponseTime>0&&(m.i_2i=window.SSRServiceResponseTime),d("Image which took the longest time to load:",a),d("sitespeed metrics:",m),n){let l=n({...m,$ssgST:r});l&&!Array.isArray(l)&&typeof l=="object"&&(m={...m,...l})}let g=new Event("site-speed-ebay.metricsData");g.detail=m,document.dispatchEvent(g)}function S(t,o,n){let i=[...n.values()].every(e=>e),s=o.every(e=>t.find(a=>a.src===e)),r=i&&s;return r&&d("end condition triggered",t,o,n),r}var h=t=>{let o;return[()=>{clearTimeout(o),o=setTimeout(t,300)},o]};function M(t,o){return new IntersectionObserver((i,s)=>{i.forEach(({isIntersecting:r,target:e})=>{if(o.set(e,!0),!r)return;(e instanceof HTMLImageElement?[e]:Array.from(e.getElementsByTagName("img"))).forEach(t),s.unobserve(e)})},{threshold:.8})}var y=t=>{let o=new Set,n=[],i=({target:s})=>{if(s instanceof HTMLImageElement){let r=Date.now(),{src:e}=s;if(o.has(s.src))return;o.add(e),n.push({img:s,loadTime:r,src:e}),t()}};return document.addEventListener("load",i,!0),[n,()=>document.removeEventListener("load",i,!0)]},k=(t,o)=>{let n=t?`${t} img`:"img";return o?`${n},${o}`:n};function O(t,o,n,i){let s=Date.now();d("Site-Speed script initialized");try{let r=[],e=null,a=null,p,u=new Map,[L,m]=h(()=>{if(!a)return;S(g,r,u)&&T()}),[g,l]=y(L),T=(f=!0)=>{if(l(),clearTimeout(p),clearTimeout(m),e?.disconnect(),a?.disconnect(),!f)return;let b=g.filter(c=>r.includes(c.src));I(b,s,t),d({observedImageMap:u,imagesInViewport:r,imageLoadTimes:g,atfImageLoadTimes:b}),E(b)};document.addEventListener("DOMContentLoaded",()=>{let f=o&&document.querySelector(o);if(o&&!f){d(`Skipping asset load metrics as restrictedEl not found: ${f}`),T(!1);return}a=M(c=>{c.closest(i)||r.push(c.src)},u);let b=k(o,n);document.querySelectorAll(b).forEach(c=>{u.set(c,!1),a.observe(c)}),e=v(c=>{u.set(c,!1),a.observe(c)},f||document.body,n),p=setTimeout(()=>{d("site speed script timeout, some viewport images never loaded"),T()},3e4)})}catch(r){console.error(r)}}typeof window<"u"&&(window.assetLoadMetrics=O);})();
//# sourceMappingURL=index.min.js.map
;
  window.assetLoadMetrics(
    function () {
      const customMetrics = {
        i_4i: 0,
        i_5i: 0,
        i_6i: 0
      };
      if (typeof window !== "undefined") {
        customMetrics.i_4i = window["loadEventEndTime"] || 0;
        customMetrics.i_5i = window["pageRenderResolveTime"] || 0;
        customMetrics.i_6i = window["pageRenderMountTime"] || 0;
      }
      return customMetrics;
    },
    undefined,
    ".dp-evo-banner-color-module--homepage-item--container",
    undefined,
  );
  delete window.assetLoadMetrics;