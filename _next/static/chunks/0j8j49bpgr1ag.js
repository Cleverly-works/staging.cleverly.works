(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,114974,e=>{"use strict";var t=e.i(358410);e.s(["f",()=>t.U])},692499,e=>{"use strict";var t=e.i(290207);e.s(["f",()=>t.U])},536594,36380,663782,543587,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(335007),o=e.i(783373),s=e.i(989440),n=e.i(766155),a=e.i(398485),l=e.i(133567),d=e.i(709610);e.i(291276);var c=e.i(737438),u=e.i(458848),p=e.i(685087),g=e.i(372913),m=e.i(571761),h=e.i(62846),f=e.i(808239),x=e.i(144944),b=e.i(398829),v=e.i(995062),w=e.i(672505);e.i(512290);var j=e.i(441327),_=e.i(966861),y=e.i(639614),k=e.i(358410),O=e.i(876669),S=e.i(212593),C=e.i(290207),N=e.i(343941),$=e.i(652115),M=e.i(881868),L=e.i(594301),E=e.i(975174),z=e.i(192006),A=e.i(744650),T=e.i(829487),I=e.i(361378),R=e.i(106224),D=e.i(765208),P=e.i(240975),U=e.i(741522),J=e.i(129283),q=N;class F extends q.w4{__url;static getType(){return"task-link"}static clone(e){return new F(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(J.f,{url:this.__url})}exportJSON(){return{type:"task-link",version:1,url:this.__url}}static importJSON(e){return new F(e.url)}}let H=[{regex:/https?:\/\/[^\/]+\/dashboard\/(?:tasks\?id=\d+|issues\/view\?id=\d+&task_id=\d+)/g,createNode:function(e){return new F(e)}},{regex:/https?:\/\/[^\/]+\/dashboard\/issues\/view\?id=\d+/g,createNode:R.L},{regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?id=\d+(&tab=[^&\s]+)?/g,createNode:A.L},{regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?id=\d+(&tab=[^&\s]+)?/g,createNode:U.s},{regex:/https?:\/\/[^\/]+\/dashboard\/properties\/view\?id=[^&\s]+(?:&[^&\s]+)*&tab=compliance(?:&[^&\s]+)*/g,createNode:z.A},{regex:/https?:\/\/[^\/]+\/dashboard\/properties\/view\?id=[^&\s]+(?:&[^&\s]+)*&tab=planned-maintenance(?:&[^&\s]+)*/g,createNode:P.r},{regex:/https?:\/\/[^\/]+\/dashboard\/properties\/view\?id=\d+(?:&[^&\s]+)*/g,createNode:D.M},{regex:/https?:\/\/[^\/]+\/dashboard\/assets\/view\?id=\d+/g,createNode:E.p},{regex:/https?:\/\/[^\/]+\.amazonaws\.com\/documents\/[^\/]+\.pdf/g,createNode:T.H},{title:"PPM jobs today",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/issues\?type=[^&\s]+&asAt=\d{4}-\d{2}-\d{2}&tileName=[^&\s]+&userId=\d+&accountId=\d+&title=[^&\s]+/g,createNode:I.O},{title:"Work Orders List",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/issues$/g,createNode:I.O},{title:"Quotes List",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/quotes$/g,createNode:I.O},{title:"Customers List",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/customers$/g,createNode:I.O},{title:"Locations List",roles:["admin","customer"],regex:/https?:\/\/[^\/]+\/dashboard\/properties$/g,createNode:I.O},{title:"Assets List",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/assets$/g,createNode:I.O},{title:"Suppliers List",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers$/g,createNode:I.O},{title:"Automation| Communications Tab",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/communications$/g,createNode:I.O},{title:"Automation| Workflows Tab",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/workflows$/g,createNode:I.O},{title:"Data| Charts",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/data\/business$/g,createNode:I.O},{title:"Data| Reports Tab",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/data\/reports$/g,createNode:I.O},{title:"System Settings",regex:/https?:\/\/[^\/]+\/dashboard\/settings\/settingsSystem$/g,roles:["admin"],createNode:I.O},{title:"Settings| Company",regex:/https?:\/\/[^\/]+\/dashboard\/admins\/view$/g,roles:["admin"],createNode:I.O},{title:"System Settings| Accounts",regex:/https?:\/\/[^\/]+\/dashboard\/account$/g,roles:["admin"],createNode:I.O},{title:"System Settings| Users",regex:/https?:\/\/[^\/]+\/dashboard\/users$/g,roles:["admin"],createNode:I.O},{title:"System Settings| Media",regex:/https?:\/\/[^\/]+\/dashboard\/media$/g,roles:["admin"],createNode:I.O},{title:"System Settings| Services",regex:/https?:\/\/[^\/]+\/dashboard\/services$/g,roles:["admin"],createNode:I.O},{title:"System Settings| Coverage",regex:/https?:\/\/[^\/]+\/dashboard\/coverage$/g,roles:["admin"],createNode:I.O},{title:"System Settings| SLAs",regex:/https?:\/\/[^\/]+\/dashboard\/slas$/g,roles:["admin"],createNode:I.O},{title:"System Settings| Categories| Expense Categories",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=expense-categories$/g,createNode:I.O},{title:"System Settings| Categories| Cost Categories",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=cost-categories$/g,createNode:I.O},{title:"System Settings| Categories| Credit rating",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=credit-rating$/g,createNode:I.O},{title:"System Settings| Categories| Job templates & questions",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=job-templates-and-questions$/g,createNode:I.O},{title:"System Settings| Categories| Supplier Questions",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=supplier-questions$/g,createNode:I.O},{title:"System Settings| Categories| Asset Categories",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=asset-categories$/g,createNode:I.O},{title:"System Settings| Categories| Compliance Categories",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=compliance-categories$/g,createNode:I.O},{title:"System Settings| Categories| Client Type",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=client-type$/g,createNode:I.O},{title:"System Settings| Categories| Tags",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=tags$/g,createNode:I.O},{title:"System Settings| Categories| Job Hold Reason",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=job-hold-reason$/g,createNode:I.O},{title:"System Settings| Categories| Signatures",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=signatures$/g,createNode:I.O},{title:"System Settings| Categories| Issue Types",roles:["admin"],regex:/https?:\/\/[^\/]+\/dashboard\/taxonomy\?tab=issue-types$/g,createNode:I.O}],B=[{title:"Profile",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/users\/view\?id=\d+$/g,createNode:I.O},{title:"Current Jobs",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/issues\?show=current$/g,createNode:I.O},{title:"Job History",roles:["customer","supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/issues\?show=past$/g,createNode:I.O},{title:"Locations List",roles:["customer","admin"],regex:/https?:\/\/[^\/]+\/dashboard\/properties$/g,createNode:I.O},{title:"Account Page| Users tab",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?tab=users$/g,createNode:I.O},{title:"Account Page| Locations tab",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?tab=locations$/g,createNode:I.O},{title:"Account Page| Work Orders",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?tab=work-orders$/g,createNode:I.O},{title:"Account Page| SLAs",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?tab=slas$/g,createNode:I.O},{title:"Account Page| Quotes",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?tab=quotes$/g,createNode:I.O},{title:"Account Page| Details",roles:["customer"],regex:/https?:\/\/[^\/]+\/dashboard\/customers\/view\?id=\d+$/g,createNode:I.O}],V=[{title:"Account Page| Finance",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=finance$/g,createNode:I.O},{title:"Account Page| Users tab",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=users$/g,createNode:I.O},{title:"Account Page| Services",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=services$/g,createNode:I.O},{title:"Account Page| Work Orders",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=work-orders$/g,createNode:I.O},{title:"Account Page| Quotations",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=quotations$/g,createNode:I.O},{title:"Account Page| Questions",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=questions$/g,createNode:I.O},{title:"Account Page| Planned Maintenance",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=planned-maintenance$/g,createNode:I.O},{title:"Account Page| Data",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?tab=data$/g,createNode:I.O},{title:"Account Page| Details",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/suppliers\/view\?id=\d+$/g,createNode:I.O},{title:"Current Offers",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/issues\?show=offered$/g,createNode:I.O},{title:"Reactive Jobs",roles:["supplier"],regex:/https?:\/\/[^\/]+\/dashboard\/issues\?show=current$/g,createNode:I.O},{title:"Job History",roles:["supplier","customer"],regex:/https?:\/\/[^\/]+\/dashboard\/issues\?show=past$/g,createNode:I.O}],W=[{title:"PPM List",regex:/https?:\/\/[^\/]+\/dashboard\/issues\?type=ppm$/g,createNode:I.O},{title:"PPM Schedules List",regex:/https?:\/\/[^\/]+\/dashboard\/scheduledjob(\?[^&\s]+(&[^&\s]+)*)?/g,createNode:I.O},{title:"Calendar Page",regex:/https?:\/\/[^\/]+\/dashboard\/snapshot$/g,createNode:I.O},{title:"Notifications",regex:/https?:\/\/[^\/]+\/dashboard\/notifications$/g,createNode:I.O},{title:"Dashboard page",regex:/https?:\/\/[^\/]+\/dashboard(?:\?asAt=\d{4}-\d{2}-\d{2})?(?:&userId=\d+)?/g,createNode:I.O}];function G(){let[e]=(0,M.y)(),{hasRole:t}=(0,L.f)(),i=(0,r.useMemo)(()=>[...t("admin")?H:[],...t("customer")?B:[],...t("supplier")?V:[],...W],[t]);return(0,r.useEffect)(()=>e.registerNodeTransform(N.Kl,e=>{let t=e.getTextContent();for(let{regex:r,createNode:o,title:s,roles:n}of i){let i=t.match(r);if(i){let r=i[0],a=t.indexOf(r),l=a+r.length,d=t.slice(0,a),c=t.slice(l),u=new N.Kl(d),p=new N.Kl(c),g=s?o(r,s,n):o(r);e.insertBefore(u),u.insertAfter(g),g.insertAfter(p),e.remove();break}}}),[e,t,i]),null}var K=e.i(52495),Q=e.i(447090),Y=e.i(965016);function Z(){let[e]=(0,M.y)(),t=(0,Q.f)(),i=(0,Y.u)();return(0,r.useEffect)(()=>{let r=r=>{let o=r.target instanceof Element?r.target.closest("a[href]"):null;!(o instanceof HTMLAnchorElement)||e.isEditable()||null!==(0,K.I)(o.href)&&(r.preventDefault(),t(o.href,i))},o=e.registerRootListener((e,t)=>{t?.removeEventListener("click",r),e?.addEventListener("click",r)});return()=>{o(),e.getRootElement()?.removeEventListener("click",r)}},[e,t,i]),null}var X=e.i(752921);let ee=["noopener","noreferrer"],et=new Set(["http:","https:"]);function er(){let[e]=(0,M.y)();return(0,r.useEffect)(()=>{let t=()=>t=>{t.forEach((t,r)=>{var i;"destroyed"!==t&&(i=e.getElementByKey(r))instanceof HTMLAnchorElement&&(i.rel=[...new Set([...(i.getAttribute("rel")??"").split(/\s+/).filter(Boolean),...ee])].join(" "),et.has(i.protocol)?i.target="_blank":i.removeAttribute("target"))})},r=e.registerMutationListener(X.H,t(),{skipInitialization:!1}),i=e.registerMutationListener(X.h,t(),{skipInitialization:!1});return()=>{r(),i()}},[e]),null}var ei=e.i(835044),eo=e.i(755548),es=e.i(76381),en=e.i(322135),ea=e.i(918862),el=e.i(27851),ed=e.i(919444),ec=e.i(21557),eu=e.i(279035),ep=e.i(798864);let eg=async e=>{let t=e.type.startsWith("image/")?"image":"document";try{let{key:r}=await (0,ep.b)(e,t);if(!r)throw Error("the upload returned no file");return{key:r,filename:e.name,type:t}}catch(t){throw Error(`${e.name}: ${t instanceof Error?t.message:"upload failed"}`)}};var em=e.i(739985),eh=e.i(188639);function ef(e){let{loading:i=!1,onSend:o,setLoading:s=()=>{}}=e,[n]=(0,M.y)(),{form:a,attachments:l,setAttachments:d}=(0,O.q)(),c=(0,ec.f)(),[u,p]=(0,r.useState)(!0);n.getEditorState().read(async()=>{let e=!(0,N.v0)().getTextContent().trim().length;e!==u&&p(e)});let g=(0,r.useCallback)(async()=>{if(!a||!await a.trigger())return;let{refused:e}=(0,em.Y)([],l);e.length?e.forEach(e=>c.show({content:`The email was not sent. ${e}`,severity:"error"})):n.getEditorState().read(async()=>{try{let e;s(!0);let{from:t,to:r,cc:i,bcc:u,subject:p}=a.getValues(),g=(0,N.v0)(),m=(0,N.e6)(eh.$),h=g.getTextContent(),f=(0,el.T)(n,null),x=m.map(e=>e.__value),{json:b,uploadedKeys:v}=await (0,eu.f)(n.toJSON());try{e=await Promise.all(l.map(eg))}catch(e){c.show({content:`The email was not sent. ${e instanceof Error?e.message:"A file could not be uploaded"}`,severity:"error"});return}await o({json:b,plainText:h,htmlString:f,mentions:x,uploadedKeys:v,from:t.value,to:r.map(e=>e.value),cc:i?.map(e=>e.value)||[],bcc:u?.map(e=>e.value)||[],subject:p,attachments:e}),a.setValue("from",void 0),a.setValue("to",[]),a.setValue("cc",[]),a.setValue("bcc",[]),a.setValue("subject",""),n.dispatchCommand(N.Hw,void 0),d(e=>e.filter(e=>!l.includes(e)))}finally{s(!1)}})},[n,a,l,d,c,o,s]),m=(0,r.useCallback)(e=>{let{ctrlKey:t,metaKey:r}=e;return(t||r)&&(e.preventDefault(),g()),!0},[g]);return(0,r.useEffect)(()=>(0,ed.l)(n.registerCommand(N.J$,m,N.$Z)),[n,m]),(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(en.f,{title:"Ctrl or CMD + Enter",children:(0,t.jsx)(eo.f,{disableMinWidth:!0,disabled:i||u,color:"success",variant:"contained",sx:{width:"50px",height:"36px"},onClick:g,children:i?(0,t.jsx)(es.f,{color:"success",size:18}):(0,t.jsx)(ea.default,{})})})})}var ex=e.i(886779),eb=e.i(707065),ev=e.i(280445);let ew=(0,ev.f)("div")`
  ${()=>ej()}
  ${e=>{let{customStyles:t}=e;return t?.()}}
`,ej=()=>eb.m`
  .editor-container {
    font-family: Nunito-Regular;
    width: 100%;
    border-radius: 10px;
    color: #000;
    background: rgba(0, 0, 0, 0.06);
    position: relative;
    line-height: 20px;
    font-weight: 400;
    text-align: left;
  }

  .ltr {
    text-align: left;
  }

  .rtl {
    text-align: right;
  }

  .editor-inner {
    position: relative;
  }

  .editor-input {
    min-height: 150px;
    resize: none;
    font-size: 15px;
    caret-color: rgb(5, 5, 5);
    position: relative;
    tab-size: 1;
    outline: 0;
    padding: 15px 10px;
    caret-color: #444;
  }

  .editor-placeholder {
    color: #999;
    overflow: hidden;
    position: absolute;
    text-overflow: ellipsis;
    top: 15px;
    left: 10px;
    font-size: 15px;
    user-select: none;
    display: inline-block;
    pointer-events: none;
  }

  .editor-text-bold {
    font-weight: bold;
  }

  .editor-text-italic {
    font-style: italic;
  }

  .editor-text-underline {
    text-decoration: underline;
  }

  .editor-text-strikethrough {
    text-decoration: line-through;
  }

  .editor-text-underlineStrikethrough {
    text-decoration: underline line-through;
  }

  .editor-text-code {
    background-color: rgba(0, 0, 0, 0.1);
    padding: 1px 0.25rem;
    font-family: Menlo, Consolas, Monaco, monospace;
    font-size: 94%;
  }

  .editor-link {
    color: rgb(33, 111, 219);
    text-decoration: none;
  }

  .editor-text-mention {
    border-radius: 5px;
    padding: 0 5px;
    background-color: #faae20;
  }

  .tree-view-output {
    display: block;
    background: #222;
    color: #fff;
    padding: 5px;
    font-size: 12px;
    white-space: pre-wrap;
    margin: 1px auto 10px auto;
    max-height: 250px;
    position: relative;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
    overflow: auto;
    line-height: 14px;
  }

  .editor-code {
    background-color: rgb(240, 242, 245);
    font-family: Menlo, Consolas, Monaco, monospace;
    display: block;
    padding: 8px 8px 8px 52px;
    line-height: 1.53;
    font-size: 13px;
    margin: 0;
    margin-top: 8px;
    margin-bottom: 8px;
    tab-size: 2;
    /* white-space: pre; */
    overflow-x: auto;
    position: relative;
  }

  .editor-code:before {
    content: attr(data-gutter);
    position: absolute;
    background-color: #eee;
    left: 0;
    top: 0;
    border-right: 1px solid #ccc;
    padding: 8px;
    color: #777;
    white-space: pre-wrap;
    text-align: right;
    min-width: 25px;
  }
  .editor-code:after {
    content: attr(data-highlight-language);
    top: 0;
    right: 3px;
    padding: 3px;
    font-size: 10px;
    text-transform: uppercase;
    position: absolute;
    color: rgba(0, 0, 0, 0.5);
  }

  .editor-tokenComment {
    color: slategray;
  }

  .editor-tokenPunctuation {
    color: #999;
  }

  .editor-tokenProperty {
    color: #905;
  }

  .editor-tokenSelector {
    color: #690;
  }

  .editor-tokenOperator {
    color: #9a6e3a;
  }

  .editor-tokenAttr {
    color: #07a;
  }

  .editor-tokenVariable {
    color: #e90;
  }

  .editor-tokenFunction {
    color: #dd4a68;
  }

  .editor-paragraph {
    margin: 0;
    margin-bottom: 8px;
    position: relative;
  }

  .editor-paragraph:last-child {
    margin-bottom: 0;
  }

  .editor-heading-h1 {
    font-size: 24px;
    color: rgb(5, 5, 5);
    font-weight: 400;
    margin: 0;
    margin-bottom: 12px;
    padding: 0;
  }

  .editor-heading-h2 {
    font-size: 15px;
    color: rgb(101, 103, 107);
    font-weight: 700;
    margin: 0;
    margin-top: 10px;
    padding: 0;
    text-transform: uppercase;
  }

  .editor-quote {
    margin: 0;
    margin-left: 20px;
    font-size: 15px;
    color: rgb(101, 103, 107);
    border-left-color: rgb(206, 208, 212);
    border-left-width: 4px;
    border-left-style: solid;
    padding-left: 16px;
  }

  .editor-list-ol {
    padding: 0;
    margin: 0;
    margin-left: 16px;
  }

  .editor-list-ul {
    padding: 0;
    margin: 0;
    margin-left: 16px;
  }

  .editor-listitem {
    margin: 8px 32px 8px 32px;
  }

  .editor-nested-listitem {
    list-style-type: none;
  }

  .editor-text-bgcolor {
    border-radius: 5px;
    padding: 0 5px;
  }

  pre::-webkit-scrollbar {
    background: transparent;
    width: 10px;
  }

  pre::-webkit-scrollbar-thumb {
    background: #999;
  }

  .debug-timetravel-panel {
    overflow: hidden;
    padding: 0 0 10px 0;
    margin: auto;
    display: flex;
  }

  .debug-timetravel-panel-slider {
    padding: 0;
    flex: 8;
  }

  .debug-timetravel-panel-button {
    padding: 0;
    border: 0;
    background: none;
    flex: 1;
    color: #fff;
    font-size: 12px;
  }

  .debug-timetravel-panel-button:hover {
    text-decoration: underline;
  }

  .debug-timetravel-button {
    border: 0;
    padding: 0;
    font-size: 12px;
    top: 10px;
    right: 15px;
    position: absolute;
    background: none;
    color: #fff;
  }

  .debug-timetravel-button:hover {
    text-decoration: underline;
  }

  .toolbar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0px;
    padding: 0px;
    border-top-left-radius: 3px;
    border-top-right-radius: 3px;
    vertical-align: middle;
    overflow: hidden;
  }

  .toolbar-actions {
    display: flex;
    gap: 0;
    overflow-x: scroll;
    margin-right: 2px;
    margin-top: 2px;
    padding-left: 10px;
  }

  .toolbar-actions::-webkit-scrollbar {
    width: 10px;
    height: 5px;
  }

  .toolbar button.toolbar-item {
    border: 0;
    display: flex;
    background: none;
    border-radius: 2px;
    padding: 2px;
    cursor: pointer;
    vertical-align: middle;
  }

  .toolbar button.toolbar-item:disabled {
    cursor: not-allowed;
  }

  .toolbar button.toolbar-item.spaced {
    margin-right: 2px;
  }

  .toolbar button.toolbar-item svg.MuiSvgIcon-root.format {
    background-size: contain;
    display: inline-block;
    // height: 18px;
    // width: 18px;
    font-size: 23px;
    margin-top: 2px;
    vertical-align: -0.25em;
    display: flex;
    opacity: 0.6;
  }

  .toolbar button.toolbar-item:disabled svg.MuiSvgIcon-root.format {
    opacity: 0.2;
  }

  .toolbar button.toolbar-item.active {
    background-color: rgba(0, 0, 0, 0.1);
  }

  .toolbar button.toolbar-item.active svg {
    opacity: 1;
  }

  .toolbar .toolbar-item:hover:not([disabled]) {
    background-color: rgba(0, 0, 0, 0.1);
  }

  .toolbar .divider {
    width: 1px;
    min-width: 1px;
    background-color: rgba(0, 0, 0, 0.2);
    margin: 0 10px;
  }

  .toolbar .toolbar-item .text {
    display: flex;
    line-height: 20px;
    width: 200px;
    vertical-align: middle;
    font-size: 14px;
    color: #777;
    text-overflow: ellipsis;
    width: 70px;
    overflow: hidden;
    height: 20px;
    text-align: left;
  }

  .toolbar .toolbar-item .icon {
    display: flex;
    width: 20px;
    height: 20px;
    user-select: none;
    margin-right: 8px;
    line-height: 16px;
    background-size: contain;
  }

  .toolbar .toolbar-item.color-picker .MuiButton-startIcon {
    margin: 0;
  }

  .toolbar .toolbar-item.color-picker .MuiButton-startIcon svg {
    font-size: 19px;
    opacity: 0.6;
  }

  .toolbar .toolbar-item.color-picker .MuiButton-endIcon {
    margin: 0;
    margin-left: 4px;
  }

  .toolbar .toolbar-item.insert-action {
    padding-left: 8px;
    padding-right: 8px;
    opacity: 0.6;
  }

  .editor-image {
    cursor: default;
    display: inline-block;
    position: relative;
    user-select: none;
  }

  .editor-image img {
    max-width: 100%;
    cursor: default;
  }

  .editor-image img.focused {
    outline: 2px solid rgb(60, 132, 244);
    user-select: none;
  }

  .editor-image img.focused.draggable {
    cursor: grab;
  }

  .editor-image img.focused.draggable:active {
    cursor: grabbing;
  }

  .editor-image .image-caption-container .tree-view-output {
    margin: 0;
    border-radius: 0;
  }

  .editor-image .image-caption-container {
    display: block;
    position: absolute;
    bottom: 4px;
    left: 0;
    right: 0;
    padding: 0;
    margin: 0;
    border-top: 1px solid #fff;
    background-color: rgba(255, 255, 255, 0.9);
    min-width: 100px;
    color: #000;
    overflow: hidden;
  }

  .editor-image .image-caption-button {
    display: block;
    position: absolute;
    bottom: 20px;
    left: 0;
    right: 0;
    width: 30%;
    padding: 10px;
    margin: 0 auto;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 5px;
    background-color: rgba(0, 0, 0, 0.5);
    min-width: 100px;
    color: #fff;
    cursor: pointer;
    user-select: none;
  }

  .editor-image .image-caption-button:hover {
    background-color: rgba(60, 132, 244, 0.5);
  }

  .editor-image .image-edit-button {
    border: 1px solid rgba(0, 0, 0, 0.3);
    border-radius: 5px;
    background-image: url(/src/images/icons/pencil-fill.svg);
    background-size: 16px;
    background-position: center;
    background-repeat: no-repeat;
    width: 35px;
    height: 35px;
    vertical-align: -0.25em;
    position: absolute;
    right: 4px;
    top: 4px;
    cursor: pointer;
    user-select: none;
  }

  .editor-image .image-edit-button:hover {
    background-color: rgba(60, 132, 244, 0.1);
  }

  .editor-image .image-resizer {
    display: block;
    width: 7px;
    height: 7px;
    position: absolute;
    background-color: rgb(60, 132, 244);
    border: 1px solid #fff;
  }

  .editor-image .image-resizer.image-resizer-n {
    top: -6px;
    left: 48%;
    cursor: n-resize;
  }

  .editor-image .image-resizer.image-resizer-ne {
    top: -6px;
    right: -6px;
    cursor: ne-resize;
  }

  .editor-image .image-resizer.image-resizer-e {
    bottom: 48%;
    right: -6px;
    cursor: e-resize;
  }

  .editor-image .image-resizer.image-resizer-se {
    bottom: -2px;
    right: -6px;
    cursor: nwse-resize;
  }

  .editor-image .image-resizer.image-resizer-s {
    bottom: -2px;
    left: 48%;
    cursor: s-resize;
  }

  .editor-image .image-resizer.image-resizer-sw {
    bottom: -2px;
    left: -6px;
    cursor: sw-resize;
  }

  .editor-image .image-resizer.image-resizer-w {
    bottom: 48%;
    left: -6px;
    cursor: w-resize;
  }

  .editor-image .image-resizer.image-resizer-nw {
    top: -6px;
    left: -6px;
    cursor: nw-resize;
  }

  .editor-footer {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding-left: 10px;
    padding-right: 10px;
    padding-bottom: 10px;
  }

  .ImageNode__contentEditable {
    min-height: 20px;
    border: 0px;
    resize: none;
    cursor: text;
    caret-color: rgb(5, 5, 5);
    display: block;
    position: relative;
    outline: 0px;
    padding: 10px;
    user-select: text;
    font-size: 12px;
    width: calc(100% - 20px);
    white-space: pre-wrap;
    word-break: break-word;
  }

  .ImageNode__placeholder {
    font-size: 12px;
    color: #888;
    overflow: hidden;
    position: absolute;
    text-overflow: ellipsis;
    top: 10px;
    left: 10px;
    user-select: none;
    white-space: nowrap;
    display: inline-block;
    pointer-events: none;
  }

  .ImageNode__taskPriority {
    width: 20px;
    height: 20px;
    margin-bottom: -5px;
  }

  .image-control-wrapper--resizing {
    touch-action: none;
  }

  .editor-text-workflow-tag {
    background-color: #ffe354;
    padding: 2px 4px;
    border-radius: 12px;
    margin: 0 2px;
  }
`;var e_=e.i(464814),ey=N,ek=e.i(362537);class eO extends ey.Kl{__momentFormat;constructor(e,t,r){super(e,r),this.__text=(0,ek.default)(e).format(t),this.__momentFormat=t}static importJSON(e){let{text:t,momentFormat:r,format:i}=e,o=new eO(t,r);return o.setFormat(i),o}static getType(){return"TimestampNode"}static clone(e){return new eO(e.__text,e.__momentFormat,e.__key)}createDOM(e){return super.createDOM(e)}updateDOM(e,t,r){return super.updateDOM(e,t,r)}exportJSON(){return{...super.exportJSON(),text:(0,ek.default)(this.__text,this.__momentFormat).toISOString(),momentFormat:this.__momentFormat,type:"TimestampNode",version:1}}}var eS=e.i(682397);let eC=[I.h,F,R.D,A.c,U.f,D.S,P.p,z.k,E.O,T.e],eN=[X.h,X.H,eh.$,e_.x,eO,...eC],e$=[X.h,X.H,eh.$,e_.x,eO,eS.H],eM=[eS.H],eL={code:"editor-code",heading:{h1:"editor-heading-h1",h2:"editor-heading-h2",h3:"editor-heading-h3",h4:"editor-heading-h4",h5:"editor-heading-h5"},image:"editor-image",link:"editor-link",list:{listitem:"editor-listitem",nested:{listitem:"editor-nested-listitem"},ol:"editor-list-ol",ul:"editor-list-ul"},ltr:"ltr",paragraph:"editor-paragraph",placeholder:"editor-placeholder",quote:"editor-quote",rtl:"rtl",text:{bold:"editor-text-bold",code:"editor-text-code",hashtag:"editor-text-hashtag",italic:"editor-text-italic",overflowed:"editor-text-overflowed",strikethrough:"editor-text-strikethrough",underline:"editor-text-underline",underlineStrikethrough:"editor-text-underlineStrikethrough",workflowTag:"editor-text-workflow-tag"}};var eE=e.i(974261);let ez={editable:!0,namespace:"Main Editor",nodes:[...eN],onError(e){"development"===eE.n.environment&&console.error(e)},theme:eL},eA={...ez,editable:!1,onError(e){throw e}},eT={editable:!0,namespace:"Notification Editor",nodes:[...e$],onError(e){"development"===eE.n.environment&&console.error(e)},theme:eL},eI={editable:!0,namespace:"Workflow Template Editor",nodes:[...eM],onError(e){"development"===eE.n.environment&&console.error(e)},theme:eL};e.s(["p",0,ez,"Z",0,eT,"d",0,eA,"m",0,eI],36380),e.i(685940),e.i(300608),e.i(687720),e.i(611206),e.s([],536594),e.s(["f",0,e=>{let{loading:M=!1,disabled:L=!1,empty:E=!1,hideEmailFields:z=!1,placeholder:A="",onCancel:T,onChange:I=()=>{},setLoading:R=()=>{},onSubmit:D=async()=>{},droppedAttachments:P=[],onDroppedAttachmentsConsumed:U=()=>{},onSubmitEmail:J=async()=>{}}=e,{historyState:q}=(0,C.Y)(),{settings:{showTreeView:F,audiencePlugin:H,workflowPlugin:B,attachmentPlugin:V,sendPlugin:W,showEditorFooter:K,autoLinkPlugin:Q,linkPlugin:Y,mentionPlugin:X,directPlugin:ee,dragDropPastePlugin:et,imagesPlugin:eo,toolbarPlugin:es,emailPlugin:en,emailSendPlugin:ea}}=(0,k.s)(),el=(0,a.f)(),{keepsFiles:ed,attachments:ec,setAttachments:eu}=(0,O.q)(),ep=(0,S.f)(),[eg]=(0,r.useState)(document.body),[em,eh]=(0,r.useState)(!1),[eb,ev]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let e=()=>{let e=d.f&&window.matchMedia("(max-width: 1025px)").matches;e!==eb&&ev(e)};return e(),window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}},[eb]),(0,r.useEffect)(()=>{P.length&&(ep?.(P),U())},[P,ep,U]),(0,t.jsxs)("div",{className:"editor-container",children:[el&&es&&(0,t.jsx)(u.f,{setIsLinkEditMode:eh}),el&&en&&!z&&(0,t.jsx)(ei.T,{}),(0,t.jsxs)("div",{className:"editor-inner",children:[(0,t.jsx)(o.f,{contentEditable:(0,t.jsx)(_.f,{className:"editor-input"}),placeholder:A?(0,t.jsx)(j.f,{className:"editor-placeholder",children:A}):(0,t.jsx)(j.f,{className:"editor-placeholder"}),ErrorBoundary:l.f}),(0,t.jsx)(s.f,{onChange:e=>{let t=JSON.stringify(e.toJSON()),r=e.read(()=>(0,N.v0)().getTextContent());I({json:e.toJSON(),jsonString:t,textContent:r})}}),(0,t.jsx)(n.f,{}),(0,t.jsx)(i.f,{externalHistoryState:q}),Q&&(0,t.jsx)(G,{}),Y&&(0,t.jsx)(c.f,{}),(0,t.jsx)(Z,{}),(0,t.jsx)(er,{}),X&&(0,t.jsx)(v.f,{}),ee&&(0,t.jsx)(w.f,{}),et&&(0,t.jsx)(h.f,{}),eo&&(0,t.jsx)(m.f,{captionsEnabled:!1}),el&&eg&&(0,t.jsx)(p.f,{anchorElem:eg,isLinkEditMode:em,setIsLinkEditMode:eh}),B&&(0,t.jsx)($.f,{})]}),el&&ed&&(0,t.jsx)(y.f,{files:ec,disabled:M,onRemove:e=>eu(t=>t.filter(t=>t!==e))}),el&&K&&(0,t.jsxs)("div",{className:"editor-footer",children:[H&&(0,t.jsx)(ex.f,{flex:1,children:(0,t.jsx)(x.f,{})}),(0,t.jsxs)("div",{children:[V&&ep&&(0,t.jsx)(f.f,{loading:M,keep:ep}),W&&(0,t.jsx)(g.f,{loading:M,disabled:L||E&&!ec.length,setLoading:R,saveContent:D,onCancel:T}),ea&&(0,t.jsx)(ef,{loading:M,setLoading:R,onSend:J})]})]}),F&&(0,t.jsx)(b.f,{})]})}],663782),e.s(["f",0,function(e){let{customStyles:r,children:i,...o}=e;return(0,t.jsx)(ew,{customStyles:r,...o,children:i})}],543587)},975174,946124,192006,744650,829487,361378,e=>{"use strict";var t=e.i(391398),r=e.i(432171),i=e.i(191788),o=e.i(813843),s=e.i(738251),n=e.i(115871),a=e.i(451221),l=e.i(285835),d=e.i(195952),c=e.i(558486),u=e.i(789860),p=e.i(887598),g=e.i(749087),m=e.i(466696),h=e.i(494575);let f=(e,t)=>{if(!e)return h.f.COLOUR.secondary;if(e.startsWith("#"))return e;let[r,i]=e.split(".");if(i&&r&&t.palette&&t.palette[r]){let e=t.palette[r];if("object"==typeof e&&i in e)return e[i]}return h.f.COLOUR.secondary};function x(e){let{url:h}=e,x=(0,i.useRef)(null),[j,_]=(0,i.useState)(!1),y=(0,i.useRef)(null),k=(0,a.f)(),O=b(h),{data:{asset:S}={asset:null},loading:C}=(0,r.t)(d.d,{variables:{id:O},skip:!O}),N=(0,c.O)(c.T,S?.condition),$=(0,c.O)(c.W,S?.preparationStatus),M=f($?.color,k),L=f(N?.color,k),E=()=>{_(!0),x.current&&clearTimeout(x.current)},z=()=>{x.current=setTimeout(()=>{_(!1)},300)},A=v(h);return(0,t.jsxs)(t.Fragment,{children:[S&&!C&&(0,t.jsxs)("div",{children:[(0,t.jsx)(u.f,{ref:y,title:S.name||"",bgcolor:M,onMouseEnter:E,onMouseLeave:z,onClick:()=>(0,g.f)(A)}),(0,t.jsxs)(p.f,{isOpen:j,anchorEl:y.current,onMouseEnter:E,onMouseLeave:z,onClose:()=>_(!1),url:A,title:`Asset: ${S.name}`,children:[(0,t.jsxs)(o.f,{pr:2,gap:.5,mb:1,children:[(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Description:"})," ",(0,t.jsx)(l.f,{maxLength:130,children:S.description})]}),S.category&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Category:"})," ",S.category.name]}),S.customer&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Customer:"}),(0,t.jsx)(l.f,{maxLength:130,children:S.customer.name})]}),S.location&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Location:"})," ",S.location.name]}),S.sublocation&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Sublocation:"})," ",S.sublocation.name]})]}),(0,t.jsxs)(o.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsxs)(n.f,{mr:1,fontWeight:"bold",color:"black.main",children:[(0,t.jsx)("strong",{children:"Type: "}),S.parentId?"Child":"Parent"]}),(0,t.jsxs)(o.f,{direction:"row",gap:1.5,alignItems:"center",children:[(0,t.jsxs)(s.f,{sx:{...w.bubble,backgroundColor:M,color:$?.fontColor||"#fff"},children:[(0,t.jsx)(n.f,{sx:w.bold,children:"Status: "}),(0,t.jsx)(n.f,{sx:w.thin,children:S.preparationStatus?$?.label:"N/A"})]}),(0,t.jsxs)(s.f,{sx:{...w.bubble,backgroundColor:L,color:N?.fontColor||"#fff"},children:[(0,t.jsx)(n.f,{sx:w.bold,children:"Condition: "}),(0,t.jsx)(n.f,{sx:w.thin,children:S.condition?N?.label:"N/A"})]})]})]})]})]}),!S&&!C&&(0,t.jsx)(m.f,{})]})}let b=e=>{try{let t=new URL(e).searchParams.get("id");return Number(t)||null}catch{return null}},v=e=>{try{let t=b(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/assets/view?id=${t}`}catch{return e}},w={bubble:{display:"flex",justifyContent:"space-between",padding:"1px 8px",backgroundColor:"green",borderRadius:"20px"},bold:{fontWeight:"600!important"},thin:{fontWeight:300}};var j=e.i(343941);class _ extends j.w4{__url;static getType(){return"asset-link"}static clone(e){return new _(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(x,{url:this.__url})}exportJSON(){return{type:"asset-link",version:1,url:this.__url}}static importJSON(e){return new _(e.url)}}e.s(["p",0,function(e){return new _(e)},"O",0,_],975174);var y=e.i(159080);let k=y.f`
  query GetPropertyLinkNode($id: Int!) {
    location: Location_by_pk(id: $id) {
      id
      access
      createdAt
      name
      contactUserId
      status
      meta
      permitsRequired
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Location" } }) {
        id
        registered
        operating
        trading
        invoice
        status
        createdAt
        address: Address {
          id
          name
          addressLine1
          addressLine2
          addressLine3
          city
          county
          geo
          postCode
          country: Country {
            id
            name
            code
          }
        }
      }
      customer: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        linkType
        account: Account {
          id
          name
          contactUsers: Account_Users(where: { isContact: { _eq: true } }) {
            id
            user: User {
              id
              fullName
            }
          }
          manager: Manager {
            id
            fullName
          }
        }
      }
    }
  }
`;function O(e){let{url:s}=e,a=(0,i.useRef)(null),[l,d]=(0,i.useState)(!1),c=(0,i.useRef)(null),m=S(s),{data:{location:h}={location:null},loading:f}=(0,r.t)(k,{variables:{id:m},skip:!m}),x=h?.customer?.find(e=>"primary"===e.linkType)?.account?.name||"",b=h?.name,v=()=>{d(!0),a.current&&clearTimeout(a.current)},w=()=>{a.current=setTimeout(()=>{d(!1)},300)},j=C(s);return(0,t.jsx)(t.Fragment,{children:h&&!f&&(0,t.jsxs)("div",{children:[(0,t.jsx)(u.f,{ref:c,title:h.name,onMouseEnter:v,onMouseLeave:w,onClick:()=>(0,g.f)(j)}),(0,t.jsx)(p.f,{isOpen:l,anchorEl:c.current,onMouseEnter:v,onMouseLeave:w,onClose:()=>d(!1),url:j,title:"Compliance",children:(0,t.jsxs)(o.f,{pr:2,gap:.5,mb:1,children:[x&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Customer: "})," ",x]}),b&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Location:"})," ",b]})]})})]})})}e.s(["f",0,k],946124);let S=e=>{try{return new URL(e).searchParams.get("id")}catch{return null}},C=e=>{let t=S(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/properties/view?id=${t}&tab=compliance`};var N=j;class $ extends N.w4{__url;static getType(){return"compliance-link"}static clone(e){return new $(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(O,{url:this.__url})}exportJSON(){return{type:"compliance-link",version:1,url:this.__url}}static importJSON(e){return new $(e.url)}}e.s(["A",0,function(e){return new $(e)},"k",0,$],192006);var M=e.i(598536);function L(e){let{url:s}=e,a=(0,i.useRef)(null),[l,d]=(0,i.useState)(!1),c=(0,i.useRef)(null),f=E(s),{data:{customer:x}={customer:null},loading:b}=(0,r.t)(M.q,{variables:{id:f},skip:!f}),v=x?.contactUsers?.[0]?.user?.fullName||"",w=x?.accountUsers?.length||0,j=x?.status==="active"?h.f.COLOUR.success:h.f.COLOUR.danger,_=()=>{d(!0),a.current&&clearTimeout(a.current)},y=()=>{a.current=setTimeout(()=>{d(!1)},300)},k=z(s);return(0,t.jsxs)(t.Fragment,{children:[x&&!b&&(0,t.jsxs)("div",{children:[(0,t.jsx)(u.f,{ref:c,title:x.name,bgcolor:j,onMouseEnter:_,onMouseLeave:y,onClick:()=>(0,g.f)(k)}),(0,t.jsxs)(p.f,{isOpen:l,anchorEl:c.current,onMouseEnter:_,onMouseLeave:y,onClose:()=>d(!1),url:k,title:x.name,children:[(0,t.jsxs)(o.f,{pr:2,gap:.5,mb:1,children:[v&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Contact User: "})," ",v]}),w>0&&(0,t.jsxs)(n.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Users: "}),(0,t.jsx)("span",{children:w})]})]}),(0,t.jsx)(o.f,{direction:"row",justifyContent:"flex-end",children:(0,t.jsxs)(o.f,{direction:"row",gap:1.5,alignItems:"center",children:[x.manager&&(0,t.jsxs)(n.f,{children:[(0,t.jsx)("strong",{children:"Account manager:"})," ",x.manager.fullName]}),(0,t.jsx)(o.f,{sx:{borderRadius:12,padding:"2px 12px",bgcolor:j},children:(0,t.jsx)(n.f,{color:"white.main",textTransform:"capitalize",children:x.status})})]})})]})]}),!x&&!b&&(0,t.jsx)(m.f,{})]})}let E=e=>{try{return new URL(e).searchParams.get("id")}catch{return null}},z=e=>{let t=E(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/customers/view?id=${t}`};var A=j;class T extends A.w4{__url;static getType(){return"customer-link"}static clone(e){return new T(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(L,{url:this.__url})}exportJSON(){return{type:"customer-link",version:1,url:this.__url}}static importJSON(e){return new T(e.url)}}e.s(["L",0,function(e){return new T(e)},"c",0,T],744650);var I=e.i(917569),R=e.i(214710),D=e.i(447090),P=e.i(965016);function U(e){let{url:r}=e,i=(0,D.f)(),o=(0,P.u)();return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(I.f,{component:"button",type:"button",underline:"none",sx:{color:"black.main"},onClick:()=>i(r,o),children:(0,t.jsxs)("span",{style:{backgroundColor:"#c7c7c7",borderRadius:"4px",cursor:"pointer",position:"relative",padding:"0 4px"},children:[(0,t.jsx)(R.default,{sx:{fontSize:"11px",mr:.5}}),"Document"]})})})}var J=j;class q extends J.w4{__url;static getType(){return"document-link"}static clone(e){return new q(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(U,{url:this.__url})}exportJSON(){return{type:"document-link",version:1,url:this.__url}}static importJSON(e){return new q(e.url)}}e.s(["H",0,function(e){return new q(e)},"e",0,q],829487);var F=j,H=e.i(594301),B=e.i(889231);function V(e){let{url:r,title:i}=e;return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(B.f,{href:r,sx:{textDecoration:"none",color:"black.main"},target:"_blank",rel:"noopener noreferrer",children:(0,t.jsx)("span",{style:{backgroundColor:"#c7c7c7",borderRadius:"4px",cursor:"pointer",position:"relative",padding:"0 4px"},children:i})})})}var W=e.i(840971);function G(){return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(B.f,{href:"/403",sx:{textDecoration:"none",color:"black.main"},target:"_blank",rel:"noopener noreferrer",children:(0,t.jsxs)("span",{style:{backgroundColor:"#c7c7c7",borderRadius:"4px",cursor:"pointer",position:"relative",padding:"0 4px"},children:[(0,t.jsx)(W.default,{sx:{fontSize:"11px",mr:.5}}),"Private - You do not have permission to view this page"]})})})}let K=e=>{let{url:r,title:i,roles:o}=e,{hasRole:s}=(0,H.f)();return!o.length||s(o)?(0,t.jsx)(V,{url:r,title:i}):(0,t.jsx)(G,{})};class Q extends F.w4{__url;__title;__roles;static getType(){return"internal-link"}static clone(e){return new Q(e.__url,e.__title,e.__roles,e.__key)}constructor(e,t,r,i){super(i),this.__url=e,this.__title=t||"",this.__roles=r||[]}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(K,{url:this.__url,title:this.__title,roles:this.__roles})}exportJSON(){return{type:"internal-link",version:1,url:this.__url,title:this.__title,roles:this.__roles}}static importJSON(e){return new Q(e.url,e.title,e.roles)}}e.s(["O",0,function(e,t,r){return new Q(e,t,r)},"h",0,Q],361378)},106224,765208,240975,257267,741522,e=>{"use strict";var t=e.i(391398),r=e.i(333548),i=e.i(343941);class o extends i.w4{__url;static getType(){return"job-link"}static clone(e){return new o(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(r.f,{url:this.__url})}exportJSON(){return{type:"job-link",version:1,url:this.__url}}static importJSON(e){return new o(e.url)}}e.s(["L",0,function(e){return new o(e)},"D",0,o],106224);var s=e.i(432171),n=e.i(191788),a=e.i(813843),l=e.i(115871),d=e.i(946124),c=e.i(466696),u=e.i(789860),p=e.i(887598),g=e.i(749087),m=e.i(494575);function h(e){let{url:r}=e,i=(0,n.useRef)(null),[o,h]=(0,n.useState)(!1),b=(0,n.useRef)(null),v=f(r),{data:{location:w}={location:null},loading:j}=(0,s.t)(d.f,{variables:{id:v},skip:!v}),_=w?.customer?.find(e=>"primary"===e.linkType)?.account,y=_?.name||"",k=_?.contactUsers?.[0]?.user?.fullName||"",O=_?.manager?.fullName||"",S=w?.status==="active"?m.f.COLOUR.success:m.f.COLOUR.danger,C=()=>{h(!0),i.current&&clearTimeout(i.current)},N=()=>{i.current=setTimeout(()=>{h(!1)},300)},$=x(r);return(0,t.jsxs)(t.Fragment,{children:[w&&!j&&(0,t.jsxs)("div",{children:[(0,t.jsx)(u.f,{ref:b,title:w.name,bgcolor:S,onMouseEnter:C,onMouseLeave:N,onClick:()=>(0,g.f)($)}),(0,t.jsx)(p.f,{isOpen:o,anchorEl:b.current,onMouseEnter:C,onMouseLeave:N,onClose:()=>h(!1),url:$,title:w.name,children:(0,t.jsxs)(a.f,{children:[(0,t.jsxs)(a.f,{pr:2,gap:.5,mb:1,children:[y&&(0,t.jsxs)(l.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Customer: "})," ",y]}),k&&(0,t.jsxs)(l.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Contact User:"})," ",k]})]}),(0,t.jsxs)(a.f,{direction:"row",justifyContent:"space-between",alignItems:"center",gap:1.5,children:[O&&(0,t.jsxs)(l.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Assigned to:"})," ",O]}),(0,t.jsx)(a.f,{sx:{borderRadius:12,padding:"2px 12px",bgcolor:S},children:(0,t.jsx)(l.f,{color:"white.main",textTransform:"capitalize",children:w.status})})]})]})})]}),!w&&!j&&(0,t.jsx)(c.f,{})]})}let f=e=>{try{return new URL(e).searchParams.get("id")}catch{return null}},x=e=>{let t=f(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/properties/view?id=${t}`};var b=i;class v extends b.w4{__url;static getType(){return"location-link"}static clone(e){return new v(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(h,{url:this.__url})}exportJSON(){return{type:"location-link",version:1,url:this.__url}}static importJSON(e){return new v(e.url)}}e.s(["M",0,function(e){return new v(e)},"S",0,v],765208);var w=e.i(773831),j=e.i(522507),_=e.i(889231),y=e.i(936066),k=e.i(480708),O=e.i(512057);function S(e){let{url:r}=e,[i,o]=(0,n.useState)(!1),c=(0,n.useRef)(null),u=C(r),{data:{location:p}={location:null},loading:g}=(0,s.t)(d.f,{variables:{id:u},skip:!u}),h=p?.customer?.find(e=>"primary"===e.linkType)?.account?.name||"",f=p?.name,x=()=>{o(!1)},b=N(r);return(0,t.jsx)(t.Fragment,{children:p&&!g&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{ref:c,style:{backgroundColor:"#c7c7c7",borderRadius:"4px",cursor:"pointer",position:"relative",padding:"0 4px"},onClick:()=>{o(!0)},children:p.name}),(0,t.jsx)(j.U,{open:i,anchorEl:c.current,onClose:x,slotProps:{paper:{sx:{border:"1px solid #ccc",borderRadius:2,boxShadow:"0 2px 10px rgba(0, 0, 0, 0.1)"}}},anchorOrigin:{vertical:"top",horizontal:"center"},transformOrigin:{vertical:"bottom",horizontal:"center"},children:(0,t.jsxs)(a.f,{sx:{padding:"10px",backgroundColor:"white.main",maxWidth:500,zIndex:1200},children:[(0,t.jsxs)(a.f,{direction:"row",justifyContent:"space-between",marginBottom:1,children:[(0,t.jsx)(a.f,{flex:1,alignSelf:"center",children:(0,t.jsx)(l.f,{variant:"h6",sx:{color:m.f.COLOUR.secondary,fontSize:"16px"},children:"PPM Schedules"})}),(0,t.jsxs)(a.f,{flexShrink:0,direction:"row",alignSelf:"flex-start",children:[(0,t.jsx)(_.f,{href:b,target:"_blank",rel:"noopener noreferrer",children:(0,t.jsx)(w.f,{children:(0,t.jsx)(k.default,{fontSize:"small"})})}),(0,t.jsx)(w.f,{onClick:e=>{e.stopPropagation(),navigator.clipboard.writeText(b)},children:(0,t.jsx)(y.default,{fontSize:"small"})}),(0,t.jsx)(w.f,{onClick:e=>{e.stopPropagation(),x()},children:(0,t.jsx)(O.default,{fontSize:"small",color:"error"})})]})]}),(0,t.jsxs)(a.f,{pr:2,gap:.5,mb:1,children:[h&&(0,t.jsxs)(l.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Customer: "})," ",h]}),f&&(0,t.jsxs)(l.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Location:"})," ",f]})]})]})})]})})}let C=e=>{try{return new URL(e).searchParams.get("id")}catch{return null}},N=e=>{let t=C(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/properties/view?id=${t}&tab=planned-maintenance`};var $=i;class M extends $.w4{__url;static getType(){return"ppm-location-link"}static clone(e){return new M(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(S,{url:this.__url})}exportJSON(){return{type:"ppm-location-link",version:1,url:this.__url}}static importJSON(e){return new M(e.url)}}e.s(["r",0,function(e){return new M(e)},"p",0,M],240975);var L=e.i(159080);let E=L.f`
  query GetSupplierLinkNode($id: Int!) {
    supplier: Account_by_pk(id: $id) {
      id
      name
      status
      contactUsers: Account_Users(where: { isContact: { _eq: true } }) {
        id
        user: User {
          id
          fullName
        }
      }
    }
  }
`,z=L.f`
  query GetSupplierInvoices($supplierId: Int!, $startDate: timestamptz, $endDate: timestamptz) {
    invoices: AccountEntry(
      where: {
        accountId: { _eq: $supplierId }
        type: { _in: ["invoice", "supplierPpmInvoice", "proformaInvoice"] }
        createdAt: { _gte: $startDate, _lte: $endDate }
      }
    ) {
      total: clientMeta(path: "amountInfo.total")
      totalAdHoc: clientMeta(path: "amounts.total")
      createdAt
    }
  }
`,A=L.f`
  query GetSupplierReactiveJobs($supplierId: Int!, $startDate: timestamptz, $endDate: timestamptz) {
    jobs: Job(
      where: {
        _or: [
          { supplierId: { _eq: $supplierId } }
          { SupplierOffers: { accountId: { _eq: $supplierId }, status: { _eq: "offered" } } }
        ]
        status: { _neq: "cancelled" }
        type: { _eq: "reactive" }
        scheduledAt: { _gte: $startDate, _lte: $endDate }
      }
    ) {
      scheduledAt
    }
  }
`,T=L.f`
  query GetSupplierPpmJobs($supplierId: Int!, $startDate: timestamptz, $endDate: timestamptz) {
    jobs: Job(
      where: {
        _or: [
          { supplierId: { _eq: $supplierId } }
          { SupplierOffers: { accountId: { _eq: $supplierId }, status: { _eq: "offered" } } }
        ]
        status: { _neq: "cancelled" }
        type: { _eq: "ppm" }
        scheduledAt: { _gte: $startDate, _lte: $endDate }
      }
    ) {
      scheduledAt
    }
  }
`;function I(e){let{url:r}=e,i=(0,n.useRef)(null),[o,d]=(0,n.useState)(!1),h=(0,n.useRef)(null),f=R(r),{data:{supplier:x}={supplier:null},loading:b}=(0,s.t)(E,{variables:{id:f},skip:!f}),v=x?.contactUsers?.[0]?.user?.fullName||"",w=x?.status==="active"?m.f.COLOUR.success:m.f.COLOUR.danger,j=()=>{d(!0),i.current&&clearTimeout(i.current)},_=()=>{i.current=setTimeout(()=>{d(!1)},300)},y=D(r);return(0,t.jsxs)(t.Fragment,{children:[x&&!b&&(0,t.jsxs)("div",{children:[(0,t.jsx)(u.f,{ref:h,title:x.name,bgcolor:w,onMouseEnter:j,onMouseLeave:_,onClick:()=>(0,g.f)(y)}),(0,t.jsxs)(p.f,{isOpen:o,anchorEl:h.current,onMouseEnter:j,onMouseLeave:_,onClose:()=>d(!1),url:y,title:x.name,children:[(0,t.jsx)(a.f,{pr:2,gap:.5,mb:1,children:v&&(0,t.jsxs)(l.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Contact User: "})," ",v]})}),(0,t.jsx)(a.f,{direction:"row",justifyContent:"flex-end",children:(0,t.jsx)(a.f,{direction:"row",gap:1.5,alignItems:"center",children:(0,t.jsx)(a.f,{sx:{borderRadius:12,padding:"2px 12px",bgcolor:w},children:(0,t.jsx)(l.f,{color:"white.main",textTransform:"capitalize",children:x.status})})})})]})]}),!x&&!b&&(0,t.jsx)(c.f,{})]})}e.s(["F",0,z,"g",0,E,"R",0,T,"y",0,A],257267);let R=e=>{try{return new URL(e).searchParams.get("id")}catch{return null}},D=e=>{let t=R(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/suppliers/view?id=${t}`};var P=i;class U extends P.w4{__url;static getType(){return"supplier-link"}static clone(e){return new U(e.__url,e.__key)}constructor(e,t){super(t),this.__url=e}createDOM(){return document.createElement("span")}updateDOM(){return!1}decorate(){return(0,t.jsx)(I,{url:this.__url})}exportJSON(){return{type:"supplier-link",version:1,url:this.__url}}static importJSON(e){return new U(e.url)}}e.s(["s",0,function(e){return new U(e)},"f",0,U],741522)},333548,e=>{"use strict";var t=e.i(391398),r=e.i(432171),i=e.i(191788),o=e.i(813843),s=e.i(115871),n=e.i(184696),a=e.i(494575),l=e.i(517279),d=e.i(624841),c=e.i(594301),u=e.i(285835),p=e.i(789860),g=e.i(887598),m=e.i(749087),h=e.i(466696);let f=e=>{try{return new URL(e).searchParams.get("id")}catch{return null}};e.s(["f",0,function(e){let{url:x}=e,{user:b}=(0,c.f)(),v=(0,i.useRef)(null),[w,j]=(0,i.useState)(!1),_=(0,i.useRef)(null),y=f(x),{data:{job:[k]=[null]}={},loading:O}=(0,r.t)(l.f,{variables:{number:y,adminId:b.adminId},skip:!y}),S=(0,n.M)(k?.status),C=a.f.COLOUR[S]||"#83BBDC",N=()=>{j(!0),v.current&&clearTimeout(v.current)},$=()=>{v.current=setTimeout(()=>{j(!1)},300)},M=(e=>{let t=f(e);if(!t)return e;let r=new URL(window.location.href);return`${r.origin}/dashboard/issues/view?id=${t}`})(x);return(0,t.jsxs)(t.Fragment,{children:[O&&(0,t.jsx)(p.f,{ref:_,title:"Loading...",bgcolor:"#c7c7c7",onMouseEnter:()=>{},onMouseLeave:()=>{},onClick:()=>{}}),k&&!O&&(0,t.jsxs)("div",{children:[(0,t.jsx)(p.f,{ref:_,title:k.title||k.description,bgcolor:C,onMouseEnter:N,onMouseLeave:$,onClick:()=>(0,m.f)(M)}),(0,t.jsxs)(g.f,{isOpen:w,anchorEl:_.current,onMouseEnter:N,onMouseLeave:$,onClose:()=>j(!1),url:M,title:`Order: J ${k.number} ${k.invoices?.[0]?.invoiceNumber?"/ "+k.invoices[0].invoiceNumber:""}`,children:[(0,t.jsxs)(o.f,{pr:2,gap:.5,mb:1,children:[(0,t.jsxs)(s.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Type:"})," ",(0,t.jsx)("span",{style:{textTransform:"capitalize"},children:k.type})]}),k.title&&(0,t.jsxs)(s.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Short Job Description:"})," ",k.title]}),k.description&&(0,t.jsxs)(s.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Description:"}),(0,t.jsx)(u.f,{maxLength:130,children:k.description})]}),k.customer&&(0,t.jsxs)(s.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Customer:"})," ",k.customer.name]}),k.location&&(0,t.jsxs)(s.f,{color:"black.main",children:[(0,t.jsx)("strong",{children:"Location:"})," ",k.location.name]})]}),(0,t.jsxs)(o.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(s.f,{mr:1,fontWeight:"bold",children:k.sla?.name}),(0,t.jsxs)(o.f,{direction:"row",gap:1.5,alignItems:"center",children:[k.manager&&(0,t.jsxs)(s.f,{variant:"subtitle2",children:["Assigned by ",k.manager.fullName]}),(0,t.jsx)(d.f,{value:k.status})]})]})]})]}),!k&&!O&&(0,t.jsx)(h.f,{})]})}])},129283,e=>{"use strict";var t=e.i(391398),r=e.i(432171),i=e.i(230512),o=e.i(191788),s=e.i(428424),n=e.i(411331),a=e.i(789860),l=e.i(887598),d=e.i(813843),c=e.i(885783),u=e.i(337089),p=e.i(115871);let g=(0,o.lazy)(()=>e.A(386328).then(e=>({default:e.DetailsTaskForm}))),m=e=>{try{let t=new URL(e),r=t.searchParams.get("task_id")||t.searchParams.get("id");return Number(r)||null}catch{return null}};e.s(["f",0,function(e){let{url:h}=e,f=(0,o.useRef)(null),[x,b]=(0,o.useState)(!1),v=(0,o.useRef)(null),w=(0,n.f)(),j=new URL(window.location.href).pathname.includes("/dashboard/issues/view"),_=m(h),{data:{task:y}={task:null},loading:k}=(0,r.t)(i.N,{variables:{id:_},skip:!_}),{bgcolor:O}=s.j.find(e=>e.value===y?.status)||{bgcolor:"#83BBDC"},S=()=>{b(!0),f.current&&clearTimeout(f.current)},C=()=>{f.current=setTimeout(()=>{b(!1)},300)},N=(0,o.useCallback)(e=>{w.show({content:(0,t.jsx)(o.Suspense,{children:(0,t.jsx)(g,{id:e})}),title:"Task Details",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"100vw",lg:"90vw",lg2:"80vw",keepPrevQueryOnOpen:!0,query:j?{task_id:e.toString()}:{id:e.toString()}})},[j,w]),$=(e=>{let t=m(e);if(!t)return e;let r=new URL(window.location.href);return r.pathname.includes("/dashboard/issues/view")?(r.searchParams.set("task_id",t.toString()),r.toString()):`${r.origin}/dashboard/tasks?id=${t}`})(h);return(0,t.jsx)(t.Fragment,{children:y&&!k&&(0,t.jsxs)("div",{children:[(0,t.jsx)(a.f,{ref:v,title:y.title,bgcolor:O,onMouseEnter:S,onMouseLeave:C,onClick:()=>_&&N(_)}),(0,t.jsxs)(l.f,{isOpen:x,anchorEl:v.current,onMouseEnter:S,onMouseLeave:C,onClose:()=>b(!1),url:$,children:[(0,t.jsx)(p.f,{variant:"h6",color:"black.main",marginBottom:1,px:.5,children:y.title}),(0,t.jsxs)(d.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(c.f,{priority:y.priority}),(0,t.jsxs)(d.f,{direction:"row",gap:1.5,alignItems:"center",children:[y.assignedUser&&(0,t.jsxs)(p.f,{variant:"subtitle2",children:["Assigned by ",y.assignedUser.fullName]}),(0,t.jsx)(u.f,{status:y.status})]})]})]})]})})}])},789860,887598,749087,466696,e=>{"use strict";var t=e.i(391398),r=e.i(191788);let i=(0,r.forwardRef)((e,r)=>{let{title:i,bgcolor:o,onMouseEnter:s,onMouseLeave:n,onClick:a}=e;return(0,t.jsx)("span",{ref:r,style:{backgroundColor:"#c7c7c7",borderRadius:"4px",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"6px",padding:"2px 6px",lineHeight:1.4},onMouseEnter:s,onMouseLeave:n,onClick:a,children:o?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{style:{backgroundColor:o,width:"12px",height:"12px",borderRadius:"4px",flexShrink:0}}),(0,t.jsx)("span",{children:i})]}):(0,t.jsx)("span",{children:i})})});e.s(["f",0,i],789860);var o=e.i(270456),s=e.i(587369),n=e.i(813843),a=e.i(773831),l=e.i(322135),d=e.i(115871),c=e.i(889231),u=e.i(936066),p=e.i(480708),g=e.i(512057),m=e.i(494575);function h(e){let{isOpen:r,anchorEl:i,children:h,onMouseEnter:f,onMouseLeave:x,onClose:b,url:v,showActions:w=!0,title:j}=e,_=(0,s.f)("(max-width: 800px)");return(0,t.jsx)(o.f,{open:r,anchorEl:i,placement:"top",modifiers:[{name:"offset",options:{offset:[0,10]}}],sx:{zIndex:1500},onMouseEnter:f,onMouseLeave:x,children:(0,t.jsxs)(n.f,{sx:{padding:"10px",backgroundColor:"white.main",minWidth:_?300:"auto",width:_?"auto":500,border:"1px solid #ccc",borderRadius:2,boxShadow:"0 2px 10px rgba(0, 0, 0, 0.1)",zIndex:1500},children:[w&&(0,t.jsxs)(n.f,{direction:"row",justifyContent:j?"space-between":"flex-end",marginBottom:+!!j,children:[j&&(0,t.jsx)(n.f,{flex:1,alignSelf:"center",children:(0,t.jsx)(d.f,{variant:"h6",sx:{color:m.f.COLOUR.secondary,fontSize:"16px"},children:j})}),(0,t.jsxs)(n.f,{flexShrink:0,direction:"row",alignSelf:"flex-start",children:[v&&(0,t.jsx)(l.f,{title:"New tab",arrow:!0,children:(0,t.jsx)("span",{children:(0,t.jsx)(c.f,{href:v,target:"_blank",rel:"noopener noreferrer",children:(0,t.jsx)(a.f,{children:(0,t.jsx)(p.default,{fontSize:"small"})})})})}),v&&(0,t.jsx)(l.f,{title:"Copy link",arrow:!0,children:(0,t.jsx)(a.f,{onClick:e=>{e.stopPropagation(),navigator.clipboard.writeText(v)},children:(0,t.jsx)(u.default,{fontSize:"small"})})}),b&&(0,t.jsx)(l.f,{title:"Close",arrow:!0,children:(0,t.jsx)(a.f,{onClick:e=>{e.stopPropagation(),b()},children:(0,t.jsx)(g.default,{fontSize:"small",color:"error"})})})]})]}),h]})})}e.s(["f",0,h],887598);let f=new Set(["http:","https:"]);e.s(["f",0,function(e){try{if(!f.has(new URL(e).protocol))return}catch{return}window.open(e,"_blank","noopener,noreferrer")}],749087);var x=e.i(840971);e.s(["f",0,function(){let[e,i]=(0,r.useState)(!1),o=(0,r.useRef)(null),n=(0,s.f)("(max-width: 800px)"),a=()=>{i(!0)},l=()=>{i(!1)};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{href:"/403",sx:{textDecoration:"none",color:"black.main"},target:"_blank",rel:"noopener noreferrer",children:(0,t.jsxs)("span",{ref:o,style:{backgroundColor:"#c7c7c7",borderRadius:"4px",cursor:"pointer",position:"relative",padding:"0 4px"},onMouseEnter:a,onMouseLeave:l,children:[(0,t.jsx)(x.default,{sx:{fontSize:"11px",mr:.5}}),"Private - You do not have permission to view this page"]})}),(0,t.jsx)(h,{isOpen:e,anchorEl:o.current,onMouseEnter:a,onMouseLeave:l,onClose:()=>i(!1),showActions:!1,children:(0,t.jsx)("img",{src:"/static/icons/no_access.png",style:{maxWidth:n?"300px":"500px"},alt:"Private Link"})})]})}],466696)},885783,337089,e=>{"use strict";var t=e.i(391398),r=e.i(691567),i=e.i(738251),o=e.i(813843),s=e.i(115871),n=e.i(428424);let a=e=>{let{priority:r}=e,{icon:a,label:l}=n.s.find(e=>e.value===r);return(0,t.jsx)(i.f,{display:"flex",alignItems:"center",children:(0,t.jsxs)(o.f,{direction:"row",alignItems:"center",children:[a,(0,t.jsx)(s.f,{ml:1,children:l})]})})};a.propTypes={priority:r.default.string},e.s(["f",0,a],885783);var l=e.i(800884);let d=e=>{let{status:r}=e,{icon:i,label:o,color:s,bgcolor:a,value:d}=n.j.find(e=>e.value===r);return(0,t.jsx)(l.f,{size:"small",label:o,icon:i,sx:{color:s,bgcolor:a}},d)};d.propTypes={status:r.default.oneOf(["open","closed","resolved"])},e.s(["f",0,d],337089)},230512,e=>{"use strict";var t=e.i(159080);let r=t.f`
  query GetTaskDetails($id: Int!) {
    task: Task_by_pk(id: $id) {
      id
      status
      priority
      statusLog
      meta
      relatedLinks
      title
      content
      editorState
      dueDate
      createdAt
      updatedAt
      adminId
      archived
      userId
      assignedAccountId
      customerId
      supplierId
      locationId
      completion_by_customer
      recurrence_series_id
      recurrence_rule
      recurrence_modified
      assignedUser: AssignedUser {
        id
        fullName
      }
      customer: Customer {
        id
        name
      }
      jobId
      workflowId
      form: FormSubmissions(where: { entity: { _eq: "Task" } }) {
        id
        formId
        formFields
        submissionData
        entity
        entityId
        type
        pdfGenerationStatus
        pdfGenerationId
        user: FormSubmissionsUser {
          id
          fullName
        }
        form: FormSubmissionsForm {
          name
          status
          description
          settings
          updatedAt
        }
      }
      job: Job {
        id
        number
        type
        quoted

        customer: Customer {
          id
          name
        }

        supplier: Supplier {
          id
          name
        }

        location: Location {
          id
          name
        }
      }
    }
  }
`,i=t.f`
  mutation CreateTask($objects: [Task_insert_input!]!) {
    insert_Task(objects: $objects) {
      returning {
        id
      }
    }
  }
`,o=t.f`
  mutation UpdateTask($id: Int!, $object: Task_set_input!) {
    update_Task_by_pk(pk_columns: { id: $id }, _set: $object) {
      id
    }
  }
`;e.s(["A",0,i,"N",0,r,"Q",0,o])},517279,e=>{"use strict";var t=e.i(159080);let r=t.f`
  query GetJobLinkNode($adminId: Int!, $number: String!) {
    job: Job(where: { adminId: { _eq: $adminId }, number: { _eq: $number } }) {
      id
      number
      title
      description
      status
      type
      manager: Manager {
        id
        fullName
      }
      sla: SLA {
        id
        name
      }
      invoices: Invoices(order_by: { createdAt: desc }) {
        id
        invoiceNumber
      }
      customer: Customer {
        id
        name
      }
      location: Location {
        id
        name
      }
    }
  }
`;e.s(["f",0,r])},775279,e=>{"use strict";var t=e.i(881868),r=e.i(343941),i=e.i(191788),o=e.i(391398);let s="u">typeof window&&void 0!==window.document&&void 0!==window.document.createElement,n=s?i.useLayoutEffect:i.useEffect,a={tag:"history-merge"};e.s(["f",0,function(e){let{initialConfig:l,children:d}=e,c=(0,i.useMemo)(()=>{let{theme:e,namespace:i,nodes:o,onError:n,editorState:d,html:c}=l,u=(0,t.S)(null,e),p=(0,r.k0)({editable:l.editable,html:c,namespace:i,nodes:o,onError:e=>n(e,p),theme:e});return function(e,t){if(null!==t){if(void 0===t)e.update(()=>{let t=(0,r.v0)();if(t.isEmpty()){let i=(0,r.AI)();t.append(i);let o=s?document.activeElement:null;(null!==(0,r.Pm)()||null!==o&&o===e.getRootElement())&&i.select()}},a);else if(null!==t)switch(typeof t){case"string":{let r=e.parseEditorState(t);e.setEditorState(r,a);break}case"object":e.setEditorState(t,a);break;case"function":e.update(()=>{(0,r.v0)().isEmpty()&&t(e)},a)}}}(p,d),[p,u]},[]);return n(()=>{let e=l.editable,[t]=c;t.setEditable(void 0===e||e)},[]),(0,o.jsx)(t.f.Provider,{value:c,children:d})}])},989440,766155,709610,458848,685087,372913,571761,62846,808239,144944,398829,672505,441327,639614,682397,611206,652115,e=>{"use strict";var t=e.i(881868),r=e.i(191788);let i="u">typeof window&&void 0!==window.document&&void 0!==window.document.createElement?r.useLayoutEffect:r.useEffect;e.s(["f",0,function(e){let{ignoreHistoryMergeTagChange:r=!0,ignoreSelectionChange:o=!1,onChange:s}=e,[n]=(0,t.y)();return i(()=>{if(s)return n.registerUpdateListener(e=>{let{editorState:t,dirtyElements:i,dirtyLeaves:a,prevEditorState:l,tags:d}=e;o&&0===i.size&&0===a.size||r&&d.has("history-merge")||l.isEmpty()||s(t,n,d)})},[n,r,o,s]),null}],989440);var o=e.i(343941);let s="u">typeof window&&void 0!==window.document&&void 0!==window.document.createElement?r.useLayoutEffect:r.useEffect;e.s(["f",0,function(e){let{onClear:r}=e,[i]=(0,t.y)();return s(()=>i.registerCommand(o.Hw,e=>(i.update(()=>{if(null==r){let e=(0,o.v0)(),t=(0,o.Pm)(),r=(0,o.AI)();e.clear(),e.append(r),null!==t&&r.select(),(0,o.LU)(t)&&(t.format=0)}else r()}),!0),o.VY),[i,r]),null}],766155);let n=void 0!==window.document&&void 0!==window.document.createElement;e.s(["f",0,n],709610);var a=e.i(223607);e.s(["f",()=>a.f],458848);var l=e.i(141774);e.s(["f",()=>l.f],685087);var d=e.i(725562);e.s(["f",()=>d.f],372913);var c=e.i(709389);e.s(["f",()=>c.U],571761);var u=e.i(373748);e.s(["f",()=>u.f],62846);var p=e.i(726079);e.s(["f",()=>p.f],808239);var g=e.i(173834);e.s(["f",()=>g.f],144944);var m=e.i(607364);e.s(["f",()=>m.f],398829);var h=e.i(946954);e.s(["f",()=>h.f],672505);var f=e.i(439222);e.s(["f",()=>f.f],441327);var x=e.i(564516);e.s(["f",()=>x.f],639614);var b=e.i(391398),v=e.i(468712),w=o;let j=e=>{let t=e.getAttribute("data-workflow-tag-trigger"),r=e.getAttribute("data-workflow-tag-label"),i=e.getAttribute("data-workflow-tag-value");return r&&i&&t?{node:y({trigger:t,label:r,value:i})}:null};class _ extends w.Kl{__label;__value;__trigger;static getType(){return"workflow-tag"}static clone(e){return new _(e.__trigger,e.__label,e.__value,e.__key)}constructor(e,t,r,i){super(e+t,i),this.__trigger=e,this.__label=t,this.__value=r}static importJSON(e){let t=y({trigger:e.trigger,label:e.label,value:e.value});return t.setTextContent(e.text),t.setFormat(e.format),t.setDetail(e.detail),t.setMode(e.mode),t.setStyle(e.style),t}exportJSON(){return{...super.exportJSON(),trigger:this.__trigger,label:this.__label,value:this.__value,type:"workflow-tag",version:1}}createDOM(e){let t=super.createDOM(e);return t.className="editor-text-workflow-tag",t}exportDOM(){let e=document.createElement("span");return e.setAttribute("data-lexical-workflow-tag","true"),e.setAttribute("data-workflow-tag-trigger",this.__trigger),e.setAttribute("data-workflow-tag-label",this.__label),e.setAttribute("data-workflow-tag-value",this.__value),e.textContent=this.__text,{element:e}}static importDOM(){return{span:e=>e.hasAttribute("data-lexical-workflow-tag")?{conversion:j,priority:1}:null}}isTextEntity(){return!0}canInsertTextBefore(){return!1}canInsertTextAfter(){return!1}}function y(e){let{trigger:t,label:r,value:i}=e,o=new _(t,r,i);return o.setMode("segmented").toggleDirectionless(),(0,w.kE)(o)}e.s(["E",0,y,"H",0,_],682397);var k=e.i(715007),O=e.i(34121),S=e.i(40303),C=e.i(88152),N=e.i(270456),$=e.i(388866);let M=(0,r.createContext)({availableTags:[]}),L=()=>(0,r.useContext)(M);e.s(["U",0,function(e){let{children:t,availableTags:r}=e;return(0,b.jsx)(M.Provider,{value:{availableTags:r},children:t})},"o",0,L],611206);var E=e.i(974261);class z extends v.H{label;value;constructor(e,t){super(e),this.label=e,this.value=t}}function A(e){let{index:t,isSelected:r,onClick:i,onMouseEnter:o,option:s}=e;return(0,b.jsx)(k.f,{classes:{root:r?"item selected":"item"},id:"tag-typeahead-item-"+t,disablePadding:!0,onMouseEnter:o,onClick:i,children:(0,b.jsx)(O.f,{children:(0,b.jsx)(S.f,{primary:`${s.label}`})})},s.key)}e.s(["f",0,function(){let{availableTags:e}=L(),[i]=(0,t.y)(),[s,n]=(0,r.useState)(""),a=(0,r.useCallback)(e=>{let t=e.match(/@([\w\s]*)$/);return null!==t?{leadOffset:t.index??0,matchingString:t[1],replaceableString:t[0]}:null},[]),l=(0,r.useMemo)(()=>{let t=[...e];return"production"!==E.n.environment&&t.unshift({label:"Add all tags",value:"addAllTags"}),t.map(e=>new z(e.label,e.value))},[e]),d=(0,r.useMemo)(()=>{let e=s?.trim();return e?l.filter(t=>t.label.toLowerCase().includes(e.toLowerCase())):l},[l,s]),c=(0,r.useCallback)((e,t,r)=>{i.update(()=>{let i=y({trigger:"@",label:e.label,value:e.value});t&&t.replace(i);let s=(0,o.cD)(" ");i.insertAfter(s),s.select(),r()})},[i]);return(0,b.jsx)(v.l,{onQueryChange:n,onSelectOption:c,triggerFn:a,options:d,menuRenderFn:(e,t)=>{let{selectedIndex:r,selectOptionAndCleanUp:i,setHighlightedIndex:o,options:s}=t;return e.current&&s.length?(0,b.jsx)(N.f,{open:!0,anchorEl:e.current,keepMounted:!0,placement:"bottom-start",style:{zIndex:1e4},modifiers:[{name:"preventOverflow",enabled:!0,options:{altAxis:!0,altBoundary:!0,tether:!0,rootBoundary:"document"}}],children:(0,b.jsx)(C.f,{sx:{width:"auto",maxHeight:"50vh",overflow:"auto",fontFamily:"Nunito-Regular","& *":{fontFamily:"Nunito-Regular"}},children:(0,b.jsx)($.f,{dense:!0,sx:{width:"100%",overflow:"auto",maxWidth:360,bgcolor:"background.paper"},children:s.length>0?s.map((e,t)=>(0,b.jsx)(A,{index:t,isSelected:r===t,onClick:()=>{"production"!==E.n.environment&&"addAllTags"===e.value?s.filter(e=>"addAllTags"!==e.value).forEach(e=>{i(e)}):(o(t),i(e))},onMouseEnter:()=>{o(t)},option:e},e.value)):(0,b.jsx)(k.f,{children:(0,b.jsx)(S.f,{primary:"No matching tags found"})})})})}):null}})}],652115)},214710,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var o=i(e.r(421506)),s=e.r(391398);r.default=(0,o.default)((0,s.jsx)("path",{d:"M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zM6 20V4h7v5h5v11z"}),"InsertDriveFileOutlined")},936066,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var o=i(e.r(421506)),s=e.r(391398);r.default=(0,o.default)((0,s.jsx)("path",{d:"M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1M8 13h8v-2H8zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5"}),"Link")},840971,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var o=i(e.r(421506)),s=e.r(391398);r.default=(0,o.default)((0,s.jsx)("path",{d:"M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2M9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9zm9 14H6V10h12zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2"}),"LockOutlined")},480708,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var o=i(e.r(421506)),s=e.r(391398);r.default=(0,o.default)((0,s.jsx)("path",{d:"M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3z"}),"OpenInNew")}]);