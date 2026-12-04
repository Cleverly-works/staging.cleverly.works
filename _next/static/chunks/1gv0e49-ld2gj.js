(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,218659,e=>{"use strict";var t=e.i(391398),r=e.i(280445),i=e.i(115871),n=e.i(813843),s=e.i(755548),a=e.i(587369);let o=(0,r.f)("img")({width:"300px",height:"250px"});e.s(["f",0,e=>{let{imageSrc:r,sx:d={},imageSx:l={},title:c,titleSx:u={},subtitleFirstLine:p,subtitleFirstLineSx:f={},subtitleSecondLine:h,subtitleSecondLineSx:m={},buttonText:g,onAction:y}=e,v=(0,a.f)("(max-width: 400px)");return(0,t.jsxs)(n.f,{sx:{...d,width:"100%",height:"100%"},justifyContent:"center",alignItems:"center",spacing:2,color:"#757575",children:[(0,t.jsx)(o,{src:r,sx:{...l,width:v?"250px":"300px"}}),(0,t.jsx)(i.f,{typography:"h5",sx:{...u},children:c}),(0,t.jsxs)(n.f,{alignItems:"center",sx:{padding:"0px 10px",textAlign:"center"},children:[(0,t.jsx)(i.f,{sx:{...f},children:p}),(0,t.jsx)(i.f,{sx:{...m},children:h})]}),g&&y&&(0,t.jsx)(s.f,{variant:"contained",color:"secondary",onClick:y,children:g})]})}])},360364,e=>{"use strict";var t=e.i(391398),r=e.i(738251),i=e.i(813843),n=e.i(59626),s=e.i(552987),a=e.i(526374),o=e.i(879572);e.s(["f",0,e=>{let{row:d,refetchQueries:l,entity:c,removeTagTarget:u}=e,{removeLink:p}=(0,n.f)({refetchQueries:["GetTaskTags",...l]}),f=async e=>{if(!await p(e))throw Error("Tag could not be removed")},h={onSiteTimingEnd:d.onSiteTimingEnd,jobReportTimingEnd:d.jobReportTimingEnd,quoteReturnedTimingEnd:d.quoteReturnedTimingEnd},m=null!=d.parentJobNumber&&""!==d.parentJobNumber?{parentJobType:d.parentJobType??null,parentJobNumber:d.parentJobNumber}:null,g=null!=u?u:"Task"===c?"task":"Workflow"===c?"workflow":"Asset"===c?"asset":(0,o.p)(d.type);return(0,t.jsxs)(i.f,{direction:"row",alignItems:"center",sx:{minWidth:0,width:"100%",columnGap:2},children:[(0,t.jsx)(r.f,{sx:{flex:"1 1 0%",minWidth:0,overflow:"hidden",pr:.5,direction:"ltr"},children:(0,t.jsx)(s.f,{expandToContainer:!0,tags:d.tags||[],handleDeleteTagEntity:f,slaJobTimings:h,ppmLinkRowFallback:m,removeTagTarget:g,listSx:{whiteSpace:"nowrap"}})}),(0,t.jsx)(r.f,{sx:{flexShrink:0,display:"flex",alignItems:"center",direction:"ltr"},children:(0,t.jsx)(a.f,{hideTagsList:!0,entityId:d.id,refetchQueries:l,entity:c})})]})}])},655477,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(422411),n=e.i(877341),s=e.i(515523),a=e.i(76381),o=e.i(652148),d=e.i(800884),l=e.i(886292),c=e.i(175872);let u=[];e.s(["f",0,e=>{let{control:p}=e,[f,h]=(0,r.useState)(""),[m,{loading:g,data:{items:y}={items:[]}}]=(0,n.f)(l.T,{variables:{q:""!==f?`%${f}%`:null}}),v=(0,c.f)(e=>h(e),500);return(0,t.jsx)(i.e,{control:p,name:"tags",render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(s.f,{multiple:!0,limitTags:6,color:"secondary",onOpen:()=>m(),options:y,value:r||u,onChange:(e,t)=>{i(t)},onInputChange:(e,t)=>{v(t)},getOptionLabel:e=>e.label,renderTags:(e,r)=>e.map((e,i)=>(0,t.jsx)(d.f,{size:"small",label:e.label,...r({index:i})})),isOptionEqualToValue:(e,t)=>e.value===t.value,renderInput:e=>(0,t.jsx)(o.f,{...e,variant:"standard",color:"secondary",label:"Select tags",InputProps:{...e.InputProps,endAdornment:(0,t.jsxs)(t.Fragment,{children:[g?(0,t.jsx)(a.f,{color:"inherit",size:20}):null,e.InputProps.endAdornment]})}})})}})}])},842088,964919,e=>{"use strict";let t=(e,t)=>e?.addresses?.find(e=>!0===e[t])||null,r=e=>!!(e.addressLine1?.trim()||e.city?.trim()||e.postCode?.trim()),i=e=>{let t=e?.address||e;return t&&r(t)?{name:t.name||"",addressLine1:t.addressLine1||"",addressLine2:t.addressLine2||"",addressLine3:t.addressLine3||"",city:t.city||"",county:t.county||"",postCode:t.postCode||"",countryId:t.countryId||t.country?.id||1}:null};e.s(["U",0,e=>[e.addressLine1,e.addressLine2,e.addressLine3,e.city,e.county,e.postCode].map(e=>e?.trim()).filter(Boolean).join(", "),"S",0,e=>t(e,"registered")||t(e,"invoice")||e?.addresses?.[0]||null,"k",0,r,"Q",0,i],964919);var n=e.i(220303);let s=e=>{if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"!=typeof e||""===e.trim())return null;let t=Number(e.trim());return Number.isFinite(t)?t:null},a=e=>{let t=e?.coordinates;if(!Array.isArray(t)||t.length<2)return null;let r=s(t[0]),i=s(t[1]);return null==i||null==r||i<-90||i>90||r<-180||r>180?null:{lat:i,lng:r}},o=e=>a(e?.geo),d=async e=>{let t=i(e);if(!t)return null;try{var r=await n.R.fetchQuery("/maps/geocode",{method:"POST",body:{address:t}});if(!r)return null;let e=r.coordinates?.lat??r.lat;return o({geo:{coordinates:[r.coordinates?.lng??r.lng,e]}})}catch{return null}},l=async(e,t)=>{let r=o(e?.address||e);if(r)return r;let[i,n]=t?.coordinates??[],s=o({geo:{coordinates:[i,n]}});return s||d(e)};e.s(["g",0,d,"h",0,a,"Z",0,o,"t",0,l,"l",0,(e,t)=>{let r=o(e?.address||e);if(r)return r;let[i,n]=t?.coordinates??[];return o({geo:{coordinates:[i,n]}})},"a",0,s],842088)},239964,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(691567),n=e.i(773831),s=e.i(33670),a=e.i(901004),o=e.i(509790),d=e.i(692113),l=e.i(137995),c=e.i(817581),u=e.i(420),p=e.i(870307),f=e.i(407329),h=e.i(390536),m=e.i(978319),g=e.i(376733),y=e.i(13558),v=e.i(562673),b=e.i(339909),x=e.i(89029),_=e.i(129503),S=e.i(213419),j=e.i(12028),$=e.i(813843),w=e.i(115871);let I={add:(0,t.jsx)(c.default,{}),archive:(0,t.jsx)(d.default,{}),avatar:(0,t.jsx)(j.default,{}),check:(0,t.jsx)(u.default,{}),clock:(0,t.jsx)(p.default,{}),delete:(0,t.jsx)(m.default,{}),description:(0,t.jsx)(f.default,{}),download:(0,t.jsx)(h.default,{}),info:(0,t.jsx)(y.default,{}),edit:(0,t.jsx)(g.default,{}),location:(0,t.jsx)(x.default,{}),unarchive:(0,t.jsx)(l.default,{}),uploadFile:(0,t.jsx)(v.default,{}),receipt:(0,t.jsx)(b.default,{}),visibility:(0,t.jsx)(S.default,{})},A={default:(0,t.jsx)(o.default,{}),defaultHoriz:(0,t.jsx)(_.default,{}),description:(0,t.jsx)(f.default,{})},k=()=>[{disabled:!1,onClick:()=>{},icon:"edit",tooltip:"Edit"}],C=e=>{let{actionsData:i=k,icon:o="default",row:d,disabled:l=!1}=e,[c,u]=(0,r.useState)(null),p=()=>{u(null)};return(0,t.jsxs)("div",{children:[(0,t.jsx)(n.f,{sx:{":hover":{backgroundColor:"#DDDDDD"}},disabled:l,"aria-controls":"simple-menu","aria-haspopup":"true",onClick:e=>{e.stopPropagation(),u(e.currentTarget)},children:A[o]}),(0,t.jsx)(s.f,{id:"simple-menu",anchorEl:c,keepMounted:!0,open:!!c,onClose:p,onClick:e=>e.stopPropagation(),slotProps:{paper:{sx:{borderRadius:2,margin:"0 !important",padding:"0 !important"}}},children:i(d).map((e,r)=>(0,t.jsx)(a.f,{disabled:e.disabled,onClick:t=>{e.onClick(t),p()},sx:{pl:3,pr:4},children:(0,t.jsxs)($.f,{direction:"row",alignItems:"center",spacing:2,children:[I?.[e.icon]||null,(0,t.jsx)(w.f,{children:e.tooltip})]})},r))})]})};C.propTypes={actionsData:i.default.func,icon:i.default.oneOf(["default","description"]),row:i.default.any.isRequired,disabled:i.default.bool},e.s(["f",0,C])},951510,e=>{"use strict";var t=e.i(48441);e.s(["D",0,e=>{let r=["completed","inDispute","disputeResolved","reportSent","invoiceSent","customerPaid","supplierPaid","closed"],i=["offered","completed","reportSent","invoiceSent","customerPaid","supplierPaid","closed","raised","paused","continued","accepted","onMyWay","inProgress","pending","onHold"];switch(e){case"offered":return t.e.filter(e=>"offered"===e.value);case"current":return t.e.filter(e=>{let{value:t}=e;return i.includes(t)});case"openJobs":return t.e.filter(e=>{let{value:t}=e;return"raised"===t||"pending"===t});case"raised":return t.e.filter(e=>{let{value:t}=e;return"raised"===t});case"pending":return t.e.filter(e=>{let{value:t}=e;return"pending"===t});case"past":return t.e.filter(e=>{let{value:t}=e;return r.includes(t)});default:return t.e}},"W",0,e=>{let t=["locationId","sublocationId","customerId","assetId"],r="";return e&&e.constructor===Object&&Object.keys(e).length>0&&(r="?",Object.entries(e).map(e=>{let[i,n]=e;return n&&t.includes(i)&&(r+=`${[i]}=${n}&`),0}),r=r.substring(0,r.length-1)),r}])},128662,e=>{"use strict";var t=e.i(391398),r=e.i(691567),i=e.i(280445),n=e.i(115871),s=e.i(813843),a=e.i(755548),o=e.i(587369);let d=(0,i.f)("img")({width:"300px",height:"250px"}),l={},c={},u={},p={},f={},h=e=>{let{imageSrc:r,sx:i=l,imageSx:h=c,title:m="",titleSx:g=u,subtitleFirstLine:y="",subtitleFirstLineSx:v=p,subtitleSecondLine:b="",subtitleSecondLineSx:x=f,buttonText:_,onAction:S=null}=e,j=(0,o.f)("(max-width: 400px)");return(0,t.jsxs)(s.f,{sx:{...i,width:"100%",height:"100%"},justifyContent:"center",alignItems:"center",spacing:2,color:"#757575",children:[(0,t.jsx)(d,{src:r,sx:{...h,width:j?"250px":"300px"}}),(0,t.jsx)(n.f,{typography:"h5",sx:{...g},children:m}),(0,t.jsxs)(s.f,{alignItems:"center",sx:{padding:"0px 10px",textAlign:"center"},children:[(0,t.jsx)(n.f,{sx:{...v},children:y}),(0,t.jsx)(n.f,{sx:{...x},children:b})]}),_&&S&&(0,t.jsx)(a.f,{variant:"contained",color:"secondary",onClick:S,children:_})]})};h.propTypes={imageSrc:r.string,title:r.string,subtitleFirstLine:r.string,subtitleSecondLine:r.string,onAction:r.func,sx:r.object,imageSx:r.object,titleSx:r.object,subtitleFirstLineSx:r.object,subtitleSecondLineSx:r.object},e.s(["f",0,h])},995197,e=>{"use strict";var t=e.i(391398),r=e.i(280445),i=e.i(738251);let n={},s={},a=(0,r.f)(i.f)(()=>({"& .MuiTabs-root":{}}));e.s(["f",0,e=>{let{children:r,value:o,index:d,boxProps:l=n,boxSx:c=s,...u}=e;return(0,t.jsx)(a,{role:"tabpanel",hidden:o!==d,id:`simple-tabpanel-${d}`,"aria-labelledby":`simple-tab-${d}`,...u,children:o===d&&(0,t.jsx)(i.f,{...l,sx:{padding:"25px 0",...c},children:r})})}])},890854,e=>{"use strict";var t=e.i(391398),r=e.i(191788),i=e.i(203828),n=e.i(691567),s=e.i(920235),a=e.i(738251),o=e.i(813843),d=e.i(115871),l=e.i(529292),c=e.i(280445),u=e.i(449587),p=e.i(317536),f=e.i(974261),h=e.i(332789),m=e.i(340569),g=e.i(749231),y=e.i(845825),v=e.i(587369);let b=()=>{},x=e=>{let{currentPage:r=1,totalCount:i=0,pageSize:n=50,onPageChange:s=b}=e,a=(0,v.f)("(max-width:400px)"),o=(0,v.f)("(max-width:500px)");return(0,t.jsx)(_,{mb:2,page:r,count:Math.ceil(i/n),onChange:(e,t)=>s(t),variant:"outlined",shape:"rounded",size:a?"small":"medium",hidePrevButton:1===r,hideNextButton:r===Math.ceil(i/n),siblingCount:+!o,renderItem:e=>(0,t.jsx)(y.f,{slots:{previous:()=>"Previous",next:()=>"Next"},...e})})};x.propTypes={currentPage:n.default.number,totalCount:n.default.number,pageSize:n.default.number,onPageChange:n.default.func};let _=(0,c.f)(g.f)(e=>{let{hidePrevButton:t,hideNextButton:r,theme:i}=e;return{"&.MuiPagination-root":{alignSelf:"center",marginTop:"16px"},"& .MuiPaginationItem-root":{fontWeight:600,margin:0,borderRadius:0},"& .MuiPagination-ul > li:last-child .MuiPaginationItem-previousNext:last-child":{margin:0,borderRadius:"0 5px 5px 0"},"& .MuiPagination-ul > li:first-child .MuiPaginationItem-previousNext:last-child":{margin:0,borderRadius:"5px 0 0 5px"},"& button.Mui-selected":{color:i.palette.white.main,backgroundColor:i.palette.secondary.main,...r?{borderRadius:"0 5px 5px 0"}:{},...t?{borderRadius:"5px 0 0 5px"}:{}}}});var S=e.i(544005),j=e.i(98762);let $={columns:[],history:!1,loading:!1,rows:[],noResultsMessage:"There are no results.",autoHeight:!0},w=(0,r.forwardRef)((e,n)=>{let s=(0,S.f)(e,$),{columns:a,history:l,initialSort:c,meta:g,refetch:y,paginationSize:v,containerHeight:b,containerMaxHeight:_,noResultsMessage:w,autoHeight:k,stateKey:C,onColumnOrderChange:M,onColumnWidthChange:q,slotProps:L}=s,P=(0,i.useRouter)(),{query:O={}}=P,{apiRef:E,displayColumns:T,persistColumnOrder:D,persistColumnWidth:R}=(0,h.f)({stateKey:C,columns:a});(0,m.f)(E,!s.disableColumnReorder);let G=(0,r.useMemo)(()=>({...L,baseTooltip:{disableTouchListener:!0,...L?.baseTooltip}}),[L]),H=(0,r.useCallback)((e,t,r)=>{M?.(e,t,r),D()},[M,D]),F=(0,r.useCallback)((e,t,r)=>{q?.(e,t,r),R(e)},[q,R]),[B,z]=(0,r.useState)(parseInt(O?.page,10)||1),[N,W]=(0,r.useState)(v||f.r.paginationSize),U=c;U||(U={item:"createdAt",order:"desc"});let[J,Q]=(0,r.useState)({item:U.item,order:U.order}),V=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,{query:t={}}=P;if(e>1?t.page=e:delete t.page,!(Object.keys(t).length>0))return{};{let r=Object.keys(t).map(r=>"page"===r?`${r}=${e}`:`${r}=${t[r]}`).join("&");return`?${r}`}};return(0,r.useImperativeHandle)(n,()=>({currentPage:B,pageSize:N,sort:J,resetPagination(){let e;Q({item:U.item,order:U.order}),z(1),e=V(),P.push(e),W(v||f.r.paginationSize)}})),(0,t.jsxs)(I,{containerHeight:b,containerMaxHeight:_,children:[(0,t.jsx)(A,{hideFooter:!0,disableColumnMenu:!0,disableSelectionOnClick:!0,autoHeight:k,sortingMode:"server",onSortModelChange:e=>(e=>{let t={item:U.item,order:U.order};if(e&&e.field&&e.sort){let r=a.find(t=>{let{field:r}=t;return r===e.field});t={item:r?.sortName||e.field||e.item||U.item,order:e.sort||e.order||U.order}}Q(t),y&&y({orderBy:(0,j.v)(t,U.inneritem)})})(e[0]),pageSize:N,slots:{columnSortedAscendingIcon:()=>(0,t.jsx)(u.default,{}),columnSortedDescendingIcon:()=>(0,t.jsx)(p.default,{}),columnUnsortedIcon:()=>(0,t.jsxs)(o.f,{alignItems:"center",sx:{width:"33px"},children:[(0,t.jsx)(u.default,{sx:{marginBottom:"-15px"}}),(0,t.jsx)(p.default,{})]}),noResultsOverlay:()=>(0,t.jsx)(o.f,{height:"100%",alignItems:"center",justifyContent:"center",spacing:1,p:1,children:(0,t.jsx)(d.f,{children:w})}),noRowsOverlay:()=>(0,t.jsx)(o.f,{height:"100%",alignItems:"center",justifyContent:"center",spacing:1,p:1,children:(0,t.jsx)(d.f,{children:w})})},...s,apiRef:E,slotProps:G,columns:T,onColumnOrderChange:H,onColumnWidthChange:F}),g&&Math.ceil(g.aggregate.totalCount/N)>1&&(0,t.jsx)(x,{currentPage:B,totalCount:g.aggregate.totalCount,pageSize:N,onPageChange:e=>{let t=V(e);l&&P.push(t),z(e),!l&&y&&y({offset:(e-1)*N})}})]})});w.propTypes={history:n.default.bool,initialSort:n.default.object,loading:n.default.bool,meta:n.default.object,refetch:n.default.func,paginationSize:n.default.number,noResultsMessage:n.default.string,columns:n.default.array,rows:n.default.array,autoHeight:n.default.bool};let I=(0,c.f)(a.f)(e=>{let{containerHeight:t,containerMaxHeight:r}=e;return{height:t,maxHeight:r,display:"flex",flexDirection:"column"}}),A=(0,c.f)(s.f)(e=>{let{theme:t,hideHeader:r,rows:i,loading:n,rowHeight:s,isPdf:a}=e;return{"--DataGrid-overlayHeight":"40px","&.MuiDataGrid-root":{color:t.palette.black.main,border:"none",...a&&{"@media print":{display:"block"}}},"& .MuiDataGrid-main":{...a&&{"@media print":{overflow:"visible !important"}}},"& .MuiDataGrid-columnHeaders":{...r&&{display:"none"},"& .MuiDataGrid-iconButtonContainer":{visibility:"visible","& .MuiButtonBase-root.MuiIconButton-root":{backgroundColor:"inherit",color:t.palette.black.main,"&:hover":{backgroundColor:"rgba(0, 0, 0, 0.1)"}}}},"& .MuiDataGrid-columnHeader":{touchAction:"pan-y"},"& .MuiDataGrid-virtualScroller":{overscrollBehaviorX:"contain",...r&&{marginTop:"0 !important"},...a&&{"@media print":{overflow:"visible !important"}}},"& .MuiDataGrid-iconSeparator":{opacity:0},"& .MuiDataGrid-columnHeaderTitle":{fontWeight:700},"& .MuiButtonBase-root.MuiDataGrid-columnHeaderTitle":{fontWeight:700},"& .MuiDataGrid-virtualScrollerContent":{...a&&{height:"initial !important",minHeight:"initial !important"}},"& .MuiDataGrid-virtualScrollerRenderZone":{...a&&{position:"relative"}},"& .MuiDataGrid-overlayWrapper":{"& .MuiCircularProgress-root":{color:t.palette.secondary.main}},"& .MuiDataGrid-row":{...a&&{minHeight:`${s}cm !important`,maxHeight:`${s}cm !important`}},"& .MuiDataGrid-row > .MuiDataGrid-cell":{...a&&{minHeight:`${s}cm !important`,maxHeight:`${s}cm !important`}},"& .MuiDataGrid-columnHeaderCheckbox":{"& .MuiButtonBase-root.MuiCheckbox-root > .MuiSvgIcon-root":{color:t.palette.secondary.main,'&[data-testid="CheckBoxOutlineBlankIcon"]':{color:"currentColor"}}},"& .MuiDataGrid-row > .MuiDataGrid-cellCheckbox":{"& .MuiButtonBase-root.MuiCheckbox-root > .MuiSvgIcon-root":{color:t.palette.secondary.main,'&[data-testid="CheckBoxOutlineBlankIcon"]':{color:"currentColor"}}},"& .MuiDataGrid-row.even":{backgroundColor:t.palette.muiLightGray.main,"&:hover, &.Mui-hovered":{backgroundColor:(0,l._)(t.palette.muiLightGray.main,.3),"@media (hover: none)":{backgroundColor:"transparent"}},"&.Mui-selected":{backgroundColor:(0,l._)(t.palette.muiLightGray.main,.3+t.palette.action.selectedOpacity),"&:hover, &.Mui-hovered":{backgroundColor:(0,l._)(t.palette.muiLightGray.main,.3+t.palette.action.selectedOpacity+t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:(0,l._)(t.palette.muiLightGray.main,.3+t.palette.action.selectedOpacity)}}}}}});e.s(["f",0,w],890854)},98762,e=>{"use strict";var t=e.i(191788),r=e.i(949125),i=e.i(974261),n=e.i(491230);let s=(e,t)=>{let{item:r,order:i}=e;return(0,n.f)(r.replace(/ORDER/i,i))||{[r]:t?{[t]:i}:i}};e.s(["v",0,s,"Y",0,e=>{let{filters:n,newFilters:a,initialSort:o}=e,d=(0,t.useRef)(void 0),[l,c]=(0,t.useState)({}),[u,p]=(0,t.useState)({}),f=o||{item:"createdAt",order:"desc"},h=s({item:d.current?.sort.item||f.item,order:d.current?.sort.order||f.order},f.inneritem);return(0,t.useEffect)(()=>{let e=!(0,r.default)(l,n),t=!(0,r.default)(u,a);if(e&&(c(n),d?.current?.resetPagination()),t&&(p(a),d?.current?.resetPagination()),d?.current?.setSort&&!(e||t)){let e=d.current?.sort?.item&&d.current?.sort?.order?{item:d.current?.sort?.item,order:d.current?.sort?.order}:h;d.current.setSort(e)}},[n,a]),{initialData:{...n,newFilters:a?.length>0?a:void 0,limit:d.current?.pageSize==="Infinity"?null:parseInt(d.current?.pageSize,10)||i.r.paginationSize,offset:(d.current?.currentPage-1||0)*(d.current?.pageSize||i.r.paginationSize),orderBy:h},initialSort:o,ref:d}}])},60903,e=>{"use strict";e.s(["f",0,(e,t)=>{let r=document.createElement("a");"string"==typeof r.download?(document.body.appendChild(r),r.download=t,r.href=e,r.click(),document.body.removeChild(r)):location.replace(e)}])},795617,e=>{"use strict";var t=e.i(990071),r=e.i(842088);let i=(e,t)=>e?.addresses&&e.addresses.length?e.addresses.find(e=>!0===e[t]):null;e.s(["c",0,e=>{let{address:t,sublocation:r,type:i="inline",hideinvoicingEntity:n=!1}=e;if(!t)return"";let s="",a=r?.name?` (${r.name})`:"";return"stacked"===i?(s+=!n&&t.invoicingEntity?t.invoicingEntity+"\n":"",s+=t.addressLine1?t.addressLine1+a+"\n":a,s+=t.addressLine2?t.addressLine2+"\n":"",s+=t.addressLine3?t.addressLine3+"\n":"",s+=t.city?t.city+"\n":"",s+=t.county?t.county+"\n":""):(s+=!n&&t.invoicingEntity?t.invoicingEntity+" ":"",s+=t.addressLine1?t.addressLine1+a+" ":a,s+=t.addressLine2?t.addressLine2+" ":"",s+=t.addressLine3?t.addressLine3+" ":"",s+=t.city?t.city+" ":"",s+=t.county?t.county+" ":""),(s+=t.postCode?t.postCode.trim():"").trim()},"H",0,e=>[e?.name?.trim(),e?.addressLine1?.trim()].filter(Boolean).join(", ")||"-","w",0,i,"N",0,e=>{let t="Select address";switch(e){case"registered":t="Select address";break;case"operating":t="Select operating address";break;case"trading":t="Select trading address";break;case"invoice":t="Select invoice address"}return t},"p",0,e=>{let r=null;switch(e){case"Account":r=t.A;break;case"Location":r=t.R;break;default:throw Error(`Unsupported entity type: ${e}`)}if(!r)throw Error("Query cannot be null");return r},"u",0,(e,t)=>{let r=null;return"customer"===t?r=i(e.location,"invoice")||i(e.customer,"invoice")||i(e.location,"registered"):"supplier"===t&&(r=i(e.supplier,"invoice")||i(e.supplier,"registered")),r},"D",0,e=>{let t=(0,r.h)(e?.geo);return t?`${t.lat},${t.lng}`:`${e.addressLine1} ${e.city} ${e.postCode}`}])},990071,e=>{"use strict";var t=e.i(159080);let r=t.f`
  fragment AddressFields on Address {
    id
    invoicingEntity
    name
    addressLine1
    addressLine2
    addressLine3
    postCode
    city
    county
    geo
    createdAt
    meta
  }
`,i=t.f`
  fragment AddressEntityFields on Address_Entity {
    id
    entity
    entityId
    status
    registered
    operating
    trading
    invoice
    createdAt
  }
`,n=t.f`
  query GetAddresses($id: Int!) {
    item: Account_by_pk(id: $id) {
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Account" } }) {
        ...AddressEntityFields
        address: Address {
          ...AddressFields
          country: Country {
            id
            name
          }
        }
      }
    }
  }
  ${r}
  ${i}
`,s=t.f`
  query GetAddresses($id: Int!) {
    item: Location_by_pk(id: $id) {
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Location" } }) {
        ...AddressEntityFields
        address: Address {
          ...AddressFields
          country: Country {
            id
            name
          }
        }
      }
      accounts: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        linkType
        account: Account {
          id
          addresses: Addresses(where: { entity: { _eq: "Account" } }) {
            ...AddressEntityFields
            address: Address {
              ...AddressFields
            }
          }
        }
      }
    }
  }
  ${r}
  ${i}
`,a=t.f`
  mutation AddAddress($objects: [Address_insert_input!]!) {
    insert_Address(objects: $objects) {
      returning {
        ...AddressFields
      }
    }
  }
  ${r}
`,o=t.f`
  mutation UpdateAddress($id: Int!, $changes: Address_set_input!) {
    update_Address_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`,d=t.f`
  mutation AddUpdateAddress_Entity(
    $objects: [Address_Entity_insert_input!]!
    $whereOld: Address_Entity_bool_exp!
    $changesOld: Address_Entity_set_input!
  ) {
    updateOld: update_Address_Entity(where: $whereOld, _set: $changesOld) {
      returning {
        id
      }
    }
    insert_Address_Entity(objects: $objects) {
      returning {
        id
      }
    }
  }
`,l=t.f`
  mutation UpdateAddress_Entities(
    $id: Int!
    $changes: Address_Entity_set_input!
    $whereOld: Address_Entity_bool_exp!
    $changesOld: Address_Entity_set_input!
  ) {
    updateOld: update_Address_Entity(where: $whereOld, _set: $changesOld) {
      returning {
        id
      }
    }
    updateNew: update_Address_Entity_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;e.s(["S",0,i,"a",0,r,"g",0,a,"H",0,d,"A",0,n,"R",0,s,"h",0,o,"I",0,l])},881128,e=>{"use strict";e.s(["f",0,()=>"£"])},569373,e=>{"use strict";e.s(["W",0,"—","r",0,function(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(null==e||""===e)return"—";switch(t.fieldSubtype){case"currency":{let t=r.currencySymbol??"£",i="number"==typeof e?e.toFixed(2):String(e);return`${t}${i}`}case"time_range":if(!e?.start&&!e?.end)return"—";return`${e.start??"—"} → ${e.end??"—"}`;case"dropdown":case"radio":{let r=t.options.find(t=>t.value===e);return r?.label??String(e)}case"checkboxes":case"multi_select":if(!Array.isArray(e)||0===e.length)return"—";return e.map(e=>{let r=t.options.find(t=>t.value===e);return r?.label??e}).join(", ");default:return String(e)}}])},190871,179319,e=>{"use strict";var t=e.i(203828),r=e.i(220303),i=e.i(93198),n=e.i(262887);let s=e=>{let{type:t,number:r,id:i}=e;return`/dashboard/documents/${t}?${new URLSearchParams({number:r,...i&&"job-report"!==t&&{id:String(i)}})}`};e.s(["$",0,s,"k",0,e=>{let t="string"==typeof e.number?e.number.trim():"";if(!t)return null;let r=Number(e.id);return{number:t,...Number.isSafeInteger(r)&&r>0&&{id:r}}}],179319);let a="This document could not be found",o="documentOpenedFromPortal",d=async e=>{let d=await e;if(!d)throw Error(a);if((0,i.Z)()&&"job-report"!==d.type){let e=await r.R.fetchQuery("/documents/:type/:number",{pathParams:{type:d.type,number:d.number},params:{id:d.id}});if(!("url"in e))throw Error(a);await (0,n.f)(e.url);return}let l=s(d);(e=>{try{return sessionStorage.setItem(o,e),!0}catch{return!1}})(l),await t.default.push(l)};e.s(["W",0,e=>{try{return sessionStorage.getItem(o)===s(e)}catch{return!1}},"k",0,d],190871)},996706,e=>{"use strict";var t=e.i(159080);let r=t.f`
  fragment ServiceScheduleFields on ServiceSchedule {
    id
    name
    status
    entity
    entityId
    userId
    serviceId
    minimumDuration
    minimumIncrement
    includeTravelTime
    normal
    ooh
    premium
    oohTimes
    premiumTimes
    days
    adminId
    createdAt
    updatedAt
  }
`,i=t.f`
  query GetServiceSchedule($serviceScheduleId: Int!) {
    serviceSchedule: ServiceSchedule_by_pk(id: $serviceScheduleId) {
      ...ServiceScheduleFields
      postcodeAreas: PostcodeAreas(where: { entity: { _eq: "ServiceSchedule" } }) {
        id
        postcode: PostcodeArea {
          id
          area
          name
        }
      }
      slas: Slas {
        id
        sla: SLA {
          id
          name
        }
      }
      locations: Location_Entity(where: { entity: { _eq: "ServiceSchedule" } }) {
        id
        location: Location {
          id
          name
        }
      }
      service: Service {
        id
        name
      }
    }
  }

  ${r}
`,n=t.f`
  query GetServiceSchedules(
    $q: String
    $status: service_schedule_status
    $entity: service_schedule_entity!
    $entityId: Int
    $offset: Int = 0
    $limit: Int = 50
    $order: [ServiceSchedule_order_by!]
    $engineerFilter: ServiceSchedule_bool_exp = {}
  ) {
    schedules: ServiceSchedule(
      where: {
        entity: { _eq: $entity }
        entityId: { _eq: $entityId }
        status: { _eq: $status }
        _and: [
          $engineerFilter
          { _or: [{ name: { _ilike: $q } }, { Service: { name: { _ilike: $q } } }] }
        ]
      }
      offset: $offset
      limit: $limit
      order_by: $order
    ) {
      ...ServiceScheduleFields
      postcodeAreas: PostcodeAreas(where: { entity: { _eq: "ServiceSchedule" } }) {
        id
        postcode: PostcodeArea {
          id
          area
          name
        }
      }
      slas: Slas {
        id
        sla: SLA {
          id
          name
        }
      }
      service: Service {
        id
        name
      }
      user: User {
        id
        fullName
      }
    }
    meta: ServiceSchedule_aggregate(
      where: {
        entity: { _eq: $entity }
        entityId: { _eq: $entityId }
        status: { _eq: $status }
        _and: [
          $engineerFilter
          { _or: [{ name: { _ilike: $q } }, { Service: { name: { _ilike: $q } } }] }
        ]
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }

  ${r}
`,s=t.f`
  query GetServiceScheduleForEntity($serviceScheduleId: Int!, $includeParent: Boolean!) {
    serviceSchedule: ServiceSchedule_by_pk(id: $serviceScheduleId) {
      ...ServiceScheduleFields
      postcodeAreas: PostcodeAreas(where: { entity: { _eq: "ServiceSchedule" } }) {
        id
        postcode: PostcodeArea {
          id
          area
          name
        }
      }
      slas: Slas {
        id
        sla: SLA {
          id
          name
        }
      }
      locations: Location_Entity(where: { entity: { _eq: "ServiceSchedule" } }) {
        id
        location: Location {
          id
          name
        }
      }
      service: Service {
        id
        name
      }
      user: User {
        id
        fullName
      }
      parent: ParentServiceSchedule @include(if: $includeParent) {
        postcodeAreas: PostcodeAreas(where: { entity: { _eq: "ServiceSchedule" } }) {
          id
          postcode: PostcodeArea {
            id
            area
            name
          }
        }
      }
    }
  }

  ${r}
`,a=t.f`
  query GetServiceSchedulesForEntity(
    $q: String
    $status: service_schedule_status
    $entity: service_schedule_entity!
    $childEntityId: Int
    $childEntity: service_schedule_entity!
    $offset: Int = 0
    $limit: Int = 50
    $order: [ServiceSchedule_order_by!]
    $includeLocations: Boolean! = false
  ) {
    schedules: ServiceSchedule(
      where: {
        entity: { _eq: $entity }
        status: { _eq: $status }
        _or: [{ name: { _ilike: $q } }, { Service: { name: { _ilike: $q } } }]
      }
      offset: $offset
      limit: $limit
      order_by: $order
    ) {
      ...ServiceScheduleFields
      postcodeAreas: PostcodeAreas(where: { entity: { _eq: "ServiceSchedule" } }) {
        id
        postcode: PostcodeArea {
          id
          area
          name
        }
      }
      slas: Slas {
        id
        sla: SLA {
          id
          name
        }
      }

      service: Service {
        id
        name
      }
      childSchedules: ServiceSchedules(
        where: { entity: { _eq: $childEntity }, entityId: { _eq: $childEntityId } }
      ) {
        ...ServiceScheduleFields
        locations: Location_Entity(where: { entity: { _eq: "ServiceSchedule" } })
          @include(if: $includeLocations) {
          id
          location: Location {
            id
            name
          }
        }
      }
    }
    meta: ServiceSchedule_aggregate(
      where: {
        entity: { _eq: $entity }
        status: { _eq: $status }
        _or: [{ name: { _ilike: $q } }, { Service: { name: { _ilike: $q } } }]
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }

  ${r}
`,o=t.f`
  query HasDefaultSupplierSchedule($entityId: Int!, $serviceId: Int!, $excludeIds: [Int!] = []) {
    schedules: ServiceSchedule(
      where: {
        entity: { _eq: "Supplier" }
        entityId: { _eq: $entityId }
        serviceId: { _eq: $serviceId }
        userId: { _is_null: true }
        status: { _eq: "active" }
        id: { _nin: $excludeIds }
      }
      limit: 1
    ) {
      id
    }
  }
`,d=t.f`
  query ActiveEngineerSupplierSchedules($entityId: Int!, $serviceId: Int!) {
    schedules: ServiceSchedule(
      where: {
        entity: { _eq: "Supplier" }
        entityId: { _eq: $entityId }
        serviceId: { _eq: $serviceId }
        userId: { _is_null: false }
        status: { _eq: "active" }
      }
    ) {
      id
      user: User {
        id
        fullName
      }
    }
  }
`,l=t.f`
  query GetLocationCustomerReferences(
    $locationId: Int!
    $customerId: Int!
    $q: String = "%"
    $limit: Int = 50
  ) {
    references: JobSchedule(
      limit: $limit
      where: {
        locationId: { _eq: $locationId }
        customerId: { _eq: $customerId }
        reference: { _is_null: false, _neq: "", _ilike: $q }
      }
      distinct_on: reference
      order_by: { reference: asc }
    ) {
      reference
    }
  }
`;e.s(["c",0,d,"f",0,l,"O",0,i,"n",0,n,"y",0,a,"k",0,s,"i",0,o])},28980,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=i(e.r(421506)),s=e.r(391398);r.default=(0,n.default)((0,s.jsx)("path",{d:"M16.59 9H15V4c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v5H7.41c-.89 0-1.34 1.08-.71 1.71l4.59 4.59c.39.39 1.02.39 1.41 0l4.59-4.59c.63-.63.19-1.71-.7-1.71M5 19c0 .55.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1H6c-.55 0-1 .45-1 1"}),"DownloadRounded")},870307,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=i(e.r(421506)),s=e.r(391398);r.default=(0,n.default)([(0,s.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"},"0"),(0,s.jsx)("path",{d:"M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"},"1")],"Schedule")},953116,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var n=i(e.r(421506)),s=e.r(391398);r.default=(0,n.default)((0,s.jsx)("path",{d:"M4 20h16c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2s.9 2 2 2m0-3h2v2H4zM2 6c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2m4 1H4V5h2zm-2 7h16c1.1 0 2-.9 2-2s-.9-2-2-2H4c-1.1 0-2 .9-2 2s.9 2 2 2m0-3h2v2H4z"}),"StorageRounded")},849091,e=>{"use strict";var t=e.i(799083);e.s(["f",()=>t.f])},345837,e=>{"use strict";var t=e.i(152078);e.s(["f",()=>t.f])},625106,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"DataView")},441298,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"Promise")},340682,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"Set")},650119,(e,t,r)=>{var i=e.r(933571),n=e.r(729549),s=e.r(630357);function a(e){var t=-1,r=null==e?0:e.length;for(this.__data__=new i;++t<r;)this.add(e[t])}a.prototype.add=a.prototype.push=n,a.prototype.has=s,t.exports=a},278166,(e,t,r)=>{t.exports=e.r(689346)(e.r(247663),"WeakMap")},856408,(e,t,r)=>{t.exports=function(e,t){for(var r=-1,i=null==e?0:e.length,n=0,s=[];++r<i;){var a=e[r];t(a,r,e)&&(s[n++]=a)}return s}},576723,(e,t,r)=>{t.exports=function(e,t){for(var r=-1,i=t.length,n=e.length;++r<i;)e[n+r]=t[r];return e}},297560,(e,t,r)=>{t.exports=function(e,t){for(var r=-1,i=null==e?0:e.length;++r<i;)if(t(e[r],r,e))return!0;return!1}},538916,(e,t,r)=>{var i=e.r(576723),n=e.r(448684);t.exports=function(e,t,r){var s=t(e);return n(e)?s:i(s,r(e))}},190835,(e,t,r)=>{var i=e.r(858056),n=e.r(432836);t.exports=function e(t,r,s,a,o){return t===r||(null!=t&&null!=r&&(n(t)||n(r))?i(t,r,s,a,e,o):t!=t&&r!=r)}},858056,(e,t,r)=>{var i=e.r(698620),n=e.r(536712),s=e.r(317744),a=e.r(804191),o=e.r(268829),d=e.r(448684),l=e.r(613272),c=e.r(75299),u="[object Arguments]",p="[object Array]",f="[object Object]",h=Object.prototype.hasOwnProperty;t.exports=function(e,t,r,m,g,y){var v=d(e),b=d(t),x=v?p:o(e),_=b?p:o(t);x=x==u?f:x,_=_==u?f:_;var S=x==f,j=_==f,$=x==_;if($&&l(e)){if(!l(t))return!1;v=!0,S=!1}if($&&!S)return y||(y=new i),v||c(e)?n(e,t,r,m,g,y):s(e,t,x,r,m,g,y);if(!(1&r)){var w=S&&h.call(e,"__wrapped__"),I=j&&h.call(t,"__wrapped__");if(w||I){var A=w?e.value():e,k=I?t.value():t;return y||(y=new i),g(A,k,r,m,y)}}return!!$&&(y||(y=new i),a(e,t,r,m,g,y))}},758629,(e,t,r)=>{var i=e.r(734274),n=e.r(517059),s=Object.prototype.hasOwnProperty;t.exports=function(e){if(!i(e))return n(e);var t=[];for(var r in Object(e))s.call(e,r)&&"constructor"!=r&&t.push(r);return t}},33483,(e,t,r)=>{t.exports=function(e,t){return e.has(t)}},536712,(e,t,r)=>{var i=e.r(650119),n=e.r(297560),s=e.r(33483);t.exports=function(e,t,r,a,o,d){var l=1&r,c=e.length,u=t.length;if(c!=u&&!(l&&u>c))return!1;var p=d.get(e),f=d.get(t);if(p&&f)return p==t&&f==e;var h=-1,m=!0,g=2&r?new i:void 0;for(d.set(e,t),d.set(t,e);++h<c;){var y=e[h],v=t[h];if(a)var b=l?a(v,y,h,t,e,d):a(y,v,h,e,t,d);if(void 0!==b){if(b)continue;m=!1;break}if(g){if(!n(t,function(e,t){if(!s(g,t)&&(y===e||o(y,e,r,a,d)))return g.push(t)})){m=!1;break}}else if(!(y===v||o(y,v,r,a,d))){m=!1;break}}return d.delete(e),d.delete(t),m}},317744,(e,t,r)=>{var i=e.r(889239),n=e.r(84742),s=e.r(198373),a=e.r(536712),o=e.r(692152),d=e.r(231853),l=i?i.prototype:void 0,c=l?l.valueOf:void 0;t.exports=function(e,t,r,i,l,u,p){switch(r){case"[object DataView]":if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)break;e=e.buffer,t=t.buffer;case"[object ArrayBuffer]":if(e.byteLength!=t.byteLength||!u(new n(e),new n(t)))break;return!0;case"[object Boolean]":case"[object Date]":case"[object Number]":return s(+e,+t);case"[object Error]":return e.name==t.name&&e.message==t.message;case"[object RegExp]":case"[object String]":return e==t+"";case"[object Map]":var f=o;case"[object Set]":var h=1&i;if(f||(f=d),e.size!=t.size&&!h)break;var m=p.get(e);if(m)return m==t;i|=2,p.set(e,t);var g=a(f(e),f(t),i,l,u,p);return p.delete(e),g;case"[object Symbol]":if(c)return c.call(e)==c.call(t)}return!1}},804191,(e,t,r)=>{var i=e.r(577256),n=Object.prototype.hasOwnProperty;t.exports=function(e,t,r,s,a,o){var d=1&r,l=i(e),c=l.length;if(c!=i(t).length&&!d)return!1;for(var u=c;u--;){var p=l[u];if(!(d?p in t:n.call(t,p)))return!1}var f=o.get(e),h=o.get(t);if(f&&h)return f==t&&h==e;var m=!0;o.set(e,t),o.set(t,e);for(var g=d;++u<c;){var y=e[p=l[u]],v=t[p];if(s)var b=d?s(v,y,p,t,e,o):s(y,v,p,e,t,o);if(!(void 0===b?y===v||a(y,v,r,s,o):b)){m=!1;break}g||(g="constructor"==p)}if(m&&!g){var x=e.constructor,_=t.constructor;x!=_&&"constructor"in e&&"constructor"in t&&!("function"==typeof x&&x instanceof x&&"function"==typeof _&&_ instanceof _)&&(m=!1)}return o.delete(e),o.delete(t),m}},577256,(e,t,r)=>{var i=e.r(538916),n=e.r(40811),s=e.r(622335);t.exports=function(e){return i(e,s,n)}},40811,(e,t,r)=>{var i=e.r(856408),n=e.r(1107),s=Object.prototype.propertyIsEnumerable,a=Object.getOwnPropertySymbols;t.exports=a?function(e){return null==e?[]:i(a(e=Object(e)),function(t){return s.call(e,t)})}:n},268829,(e,t,r)=>{var i=e.r(625106),n=e.r(696138),s=e.r(441298),a=e.r(340682),o=e.r(278166),d=e.r(912904),l=e.r(742186),c="[object Map]",u="[object Promise]",p="[object Set]",f="[object WeakMap]",h="[object DataView]",m=l(i),g=l(n),y=l(s),v=l(a),b=l(o),x=d;(i&&x(new i(new ArrayBuffer(1)))!=h||n&&x(new n)!=c||s&&x(s.resolve())!=u||a&&x(new a)!=p||o&&x(new o)!=f)&&(x=function(e){var t=d(e),r="[object Object]"==t?e.constructor:void 0,i=r?l(r):"";if(i)switch(i){case m:return h;case g:return c;case y:return u;case v:return p;case b:return f}return t}),t.exports=x},692152,(e,t,r)=>{t.exports=function(e){var t=-1,r=Array(e.size);return e.forEach(function(e,i){r[++t]=[i,e]}),r}},517059,(e,t,r)=>{t.exports=e.r(358705)(Object.keys,Object)},729549,(e,t,r)=>{t.exports=function(e){return this.__data__.set(e,"__lodash_hash_undefined__"),this}},630357,(e,t,r)=>{t.exports=function(e){return this.__data__.has(e)}},231853,(e,t,r)=>{t.exports=function(e){var t=-1,r=Array(e.size);return e.forEach(function(e){r[++t]=e}),r}},949125,(e,t,r)=>{var i=e.r(190835);t.exports=function(e,t){return i(e,t)}},622335,(e,t,r)=>{var i=e.r(419188),n=e.r(758629),s=e.r(379858);t.exports=function(e){return s(e)?i(e):n(e)}},1107,(e,t,r)=>{t.exports=function(){return[]}}]);