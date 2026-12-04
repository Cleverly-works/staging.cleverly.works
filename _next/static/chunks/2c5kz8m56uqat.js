(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,182853,(t,e,i)=>{let o="/account/logout";(window.__NEXT_P=window.__NEXT_P||[]).push([o,()=>t.r(872926)]),e.hot&&e.hot.dispose(function(){window.__NEXT_P.push([o])})},442819,t=>{"use strict";t.i(859993),t.i(118919),t.s([])},824865,t=>{"use strict";var e=t.i(391398),i=t.i(740790),o=t.i(760814),a=t.i(587369),n=t.i(280445),s=t.i(115871);let c=()=>{let t=(0,a.f)("(max-width: 800px)");return(0,e.jsxs)(r,{style:{justifyContent:t?"center":"space-between"},children:[(0,e.jsx)("img",{src:"/static/logo/Cleverly-full-logo-white.png",height:t?33:"auto",width:t?"auto":"11%",style:{minWidth:t?"auto":"158px"}}),!t&&(0,e.jsx)(s.f,{sx:{fontSize:"1.5vw"},children:"Automate your real estate & facilities operations"})]})},r=(0,n.f)("div")`
  display: flex;
  align-items: center;
  width: 100%;
  background: #060749;
  color: #ffffff;
  padding: 1.4% 4rem;
  border-bottom: 2px solid #00cc8c;
  min-height: calc(80px + max(0px, env(safe-area-inset-top)));
  padding-top: calc(1.4% + max(0px, env(safe-area-inset-top)));
`;var l=t.i(228885);let d=o.U.div.withConfig({displayName:"authLayout__Background",componentId:"sc-994e45aa-0"})`
  flex: 1;
  background-size: cover;
  background-color: white;
  background-repeat: no-repeat;
  background-position: center center;
`,u=o.U.div.withConfig({displayName:"authLayout__Container",componentId:"sc-994e45aa-1"})`
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
`;t.s(["f",0,t=>{let{children:o}=t,n=(0,a.f)("(max-width: 800px)"),s=(0,a.f)("(max-width: 1000px)");return(0,e.jsxs)(u,{children:[(0,e.jsx)(l.f,{}),(0,e.jsx)(c,{}),(0,e.jsx)(d,{style:{backgroundImage:n?"none":s?"url('/static/background/city-bg-tablet.svg')":"url('/static/background/city-bg.svg')",overflowY:n?"initial":"auto"},children:(0,e.jsx)(i.f,{container:!0,sx:{height:"100%"},children:(0,e.jsxs)(i.f,{container:!0,xs:12,md:12,alignSelf:n?"flex-start":"center",justifyContent:"center",children:[o,n&&(0,e.jsx)("img",{style:{width:"100%",zIndex:1,position:"relative",top:-10,transform:"scale(1.2)"},alt:"mainPhoto",src:"/static/background/city-bg-mobile.svg"})]})})})]})}],824865)},872926,t=>{"use strict";var e=t.i(391398),i=t.i(191788);t.i(442819);var o=t.i(859993),a=t.i(824865),n=t.i(666044);let s=()=>{let{signOut:t}=(0,i.useContext)(o.f);return(0,i.useEffect)(()=>{(async()=>{try{await n.f.emit("beforeLogout")}catch{}await t(),window.location.replace("/account/sign-in")})()},[t]),null};s.getLayout=t=>(0,e.jsx)(a.f,{children:t}),t.s(["default",0,s])}]);