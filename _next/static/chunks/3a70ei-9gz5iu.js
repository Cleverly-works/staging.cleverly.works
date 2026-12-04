(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,39059,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetUsers(
    $accountId: Int
    $accountType: String
    $date: timestamptz
    $limit: Int
    $offset: Int
    $q: String
    $orderBy: User_order_by!
    $status: String
  ) {
    users: User(
      limit: $limit
      offset: $offset
      where: {
        Account_Users: { Account: { id: { _eq: $accountId }, type: { _eq: $accountType } } }
        createdAt: { _eq: $date }
        _or: [{ email: { _ilike: $q } }, { fullName: { _ilike: $q } }]
        status: { _eq: $status }
      }
      order_by: [$orderBy]
    ) {
      id
      name: nameFirst
      nameFirst
      nameLast
      phone
      status
      email
      createdAt
      meta
      invoiceThreshold
      quoteThreshold
      media: Media {
        id
        medium: Medium {
          id
          category
          filename
          meta
          type
        }
      }
      accounts: Account_Users {
        id
        role
        position
        isContact
        status
        account: Account {
          id
          name
          type
        }
        userLocations: User_Account_Locations {
          accountLocationId
        }
      }
    }
    meta: User_aggregate(
      where: {
        Account_Users: { Account: { id: { _eq: $accountId }, type: { _eq: $accountType } } }
        createdAt: { _eq: $date }
        fullName: { _ilike: $q }
        status: { _eq: $status }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,r=t.f`
  query GetUser($id: Int!) {
    user: User_by_pk(id: $id) {
      id
      fullName
      name: nameFirst
      nameFirst
      nameLast
      phone
      status
      email
      createdAt
      meta
      invoiceThreshold
      quoteThreshold
      media: Media {
        id
        medium: Medium {
          id
          category
          filename
          meta
          type
        }
      }
      accounts: Account_Users {
        id
        role
        position
        isContact
        status
        account: Account {
          id
          name
          type
        }
      }
    }
  }
`,n=t.f`
  fragment UserFields on User {
    id
    email
    nameFirst
    nameLast
    fullName
    phone
    status
  }
`,a=t.f`
  query getAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      meta
    }
  }
`,s=t.f`
  query user($id: Int!) {
    user: User_by_pk(id: $id) {
      meta
      invoiceThreshold
      quoteThreshold
    }
  }
`,o=t.f`
  query GetAccountUserMeta($userId: Int!, $accountId: Int!) {
    accountUser: Account_User(where: { userId: { _eq: $userId }, accountId: { _eq: $accountId } }) {
      meta
    }
  }
`,l=t.f`
  mutation UpdateAccountUserByUserIdAccoutId(
    $userId: Int!
    $accountId: Int!
    $changes: Account_User_set_input!
  ) {
    update_Account_User(
      where: { userId: { _eq: $userId }, accountId: { _eq: $accountId } }
      _set: $changes
    ) {
      returning {
        id
      }
    }
  }
`,d=t.f`
  query GetAccountLocations($accountId: Int, $limit: Int, $offset: Int) {
    location: Location(
      offset: $offset
      limit: $limit
      where: {
        Account_Locations: {
          accountId: { _eq: $accountId }
          Account: { type: { _eq: "customer" } }
        }
      }
    ) {
      id
      name
      accountLocations: Account_Locations(where: { accountId: { _eq: $accountId } }) {
        id
      }
      addresses: Addresses(where: { entity: { _eq: "Location" }, registered: { _eq: true } }) {
        id
        status
        address: Address {
          id
          name
          addressLine1
          postCode
        }
      }
    }
    meta: Location_aggregate(
      where: {
        Account_Locations: {
          accountId: { _eq: $accountId }
          Account: { type: { _eq: "customer" } }
        }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`;e.s(["u",0,d,"q",0,a,"_",0,o,"x",0,r,"k",0,i,"f",0,s,"l",0,l,"V",0,n])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},869877,e=>{"use strict";var t=e.i(974261),i=e.i(587882);e.s(["f",0,class{static async request(e,r){try{let n=(0,i.f)(),a=await window.fetch(`${t.n.duxServerUrl}${e}`,{...r,headers:{...n&&r?.auth?{Authorization:n}:{},...r?.headers??{}}});if(!a.ok){let e="Unknown error";try{let t=await a.json();"string"==typeof t.detail?e=t.detail:Array.isArray(t.detail)&&(e=t.detail.map(e=>e.msg).join("\n"))}catch{e=a.statusText||"Unknown error"}throw Error(e)}return await a.json()}catch(e){throw Error(e instanceof Error?e.message:"Network error")}}static async getSessions(e){let t=new URLSearchParams;e?.chat_type&&t.set("chat_type",e.chat_type),e?.limit&&t.set("limit",e.limit.toString()),e?.offset&&t.set("offset",e.offset.toString());let i=t.toString();return this.request(`/chat/sessions${i?`?${i}`:""}`,{auth:!0,method:"GET"})}static async getSession(e){return this.request(`/chat/sessions/${e}`,{auth:!0,method:"GET"})}static async getSessionMessages(e,t){let i=new URLSearchParams;t?.limit&&i.set("limit",t.limit.toString()),t?.offset&&i.set("offset",t.offset.toString());let r=i.toString();return this.request(`/chat/sessions/${e}/messages${r?`?${r}`:""}`,{auth:!0,method:"GET"})}static async createSession(e){return this.request("/chat/sessions",{auth:!0,method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify(e)})}static async deleteSession(e){return this.request(`/chat/sessions/${e}`,{auth:!0,method:"DELETE"})}static async submitFeedback(e,t,i,r){let n=new URLSearchParams;return n.set("rating",i),r&&n.set("comment",r),this.request(`/chat/sessions/${e}/messages/${t}/feedback?${n.toString()}`,{auth:!0,method:"POST"})}static async generateSummary(e){return this.request("/ai_summarizer/generate-summary",{auth:!0,method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify(e)})}}])},248975,838744,e=>{"use strict";var t=e.i(391398),i=e.i(529292);let r=(0,e.i(280445).f)("div")(e=>{let{theme:t}=e;return{"&.dot-flashing-container":{marginLeft:"15px"},"& .dot-flashing":{position:"relative",width:"10px",height:"10px",borderRadius:"5px",backgroundColor:t.palette.secondary.main,color:t.palette.secondary.main,animation:"dot-flashing 1s infinite linear alternate",animationDelay:"0.5s"},"& .dot-flashing::before, .dot-flashing::after":{content:"''",display:"inline-block",position:"absolute",top:0},"& .dot-flashing::before":{left:"-15px",width:"10px",height:"10px",borderRadius:"5px",backgroundColor:t.palette.secondary.main,color:t.palette.secondary.main,animation:"dot-flashing 1s infinite alternate",animationDelay:"0s"},"& .dot-flashing::after":{left:"15px",width:"10px",height:"10px",borderRadius:"5px",backgroundColor:t.palette.secondary.main,color:t.palette.secondary.main,animation:"dot-flashing 1s infinite alternate",animationDelay:"1s"},"@keyframes dot-flashing":{"0%":{backgroundColor:t.palette.secondary.main},"50%, 100%":{backgroundColor:(0,i.V)(t.palette.secondary.main,.8)}}}});e.s(["f",0,()=>(0,t.jsx)(r,{className:"dot-flashing-container",children:(0,t.jsx)("div",{className:"dot-flashing"})})],248975);var n=e.i(738251);function a(e,i){return e.split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))/).map((e,r)=>{if(/^\*\*(.*)\*\*$/.test(e))return(0,t.jsx)("strong",{children:e.slice(2,-2)},`${i}-b-${r}`);let n=e.match(/^\[([^\]]+)\]\(([^)]+)\)$/);if(n?.[1]&&n[2]){let e=n[2].trim(),a=e.toLowerCase().replace(/[\s\x00-\x1f]/g,"");return a.startsWith("javascript:")||a.startsWith("data:")||a.startsWith("vbscript:")?(0,t.jsx)("span",{children:n[1]},`${i}-a-${r}`):(0,t.jsx)("a",{href:e,target:"_blank",rel:"noopener noreferrer",children:n[1]},`${i}-a-${r}`)}return e})}e.s(["f",0,e=>{let{text:i}=e;if("string"!=typeof i||!i.includes("*")&&!i.includes("[")&&!i.includes("\n")&&!i.includes("-")&&!i.match(/^\d+\.\s+/))return(0,t.jsx)(n.f,{children:i});let r=(e,i)=>(0,t.jsx)(n.f,{sx:{mb:2},children:e.map((e,r)=>(0,t.jsxs)(n.f,{children:[(0,t.jsx)(n.f,{sx:{display:"flex",alignItems:"flex-start",mb:1,"&:before":{content:`"${r+1}."`,marginRight:"8px",color:"#666",fontWeight:"bold",minWidth:"20px"}},children:e.item.props.children}),e.subItems.length>0&&(0,t.jsx)(n.f,{sx:{ml:2},children:e.subItems})]},`${i}-item-${r}`))},i);return(0,t.jsx)(n.f,{component:"div",sx:{"& ul":{listStyle:"none",paddingLeft:0,"& li":{position:"relative",paddingLeft:"20px","&:before":{content:'"•"',position:"absolute",left:"8px",color:"#666"}}},"& ol":{margin:"0",paddingLeft:"0"},"& a":{color:"#1976d2",textDecoration:"underline","&:hover":{textDecoration:"none",opacity:.8}}},children:"string"==typeof i?(e=>{let i=e.split("\n"),s=[],o=-1;for(let e=0;e<i.length;e++){let t=i[e];if(!t)continue;let r=t.trim();if(/^\d+\.\s+/.test(r))o=s.length,s.push({type:"numbered",content:r,originalIndex:e,level:0});else if(/^-\s+/.test(r)){let t=+(o>=0);s.push({type:"bullet",content:r,originalIndex:e,level:t,parentIndex:o>=0?o:void 0})}else""===r?s.push({type:"empty",content:"",originalIndex:e,level:0}):(s.push({type:"text",content:r,originalIndex:e,level:0}),!(o>=0)||r.startsWith("  ")||r.startsWith("	")||(o=-1))}let l=[],d=[];for(let e of s)if("numbered"===e.type){let i=e.content.replace(/^\d+\.\s+/,"");d.push({item:(0,t.jsx)(n.f,{sx:{mb:1},children:(0,t.jsx)("span",{children:a(i,`numbered-${e.originalIndex}`)},`numbered-span-${e.originalIndex}`)},`numbered-${e.originalIndex}`),subItems:[]})}else if("bullet"===e.type){let i=e.content.replace(/^-\s+/,"");if(1===e.level&&void 0!==e.parentIndex){let r=(0,t.jsx)(n.f,{sx:{mb:1,ml:3,display:"flex",alignItems:"flex-start","&:before":{content:'"•"',marginRight:"8px",color:"#666",minWidth:"16px"}},children:(0,t.jsx)("span",{children:a(i,`bullet-${e.originalIndex}`)},`bullet-span-${e.originalIndex}`)},`bullet-${e.originalIndex}`);if(void 0!==e.parentIndex&&d[e.parentIndex]){let t=d[e.parentIndex];t&&t.subItems.push(r)}}else d.length>0&&(l.push(r(d,`ol-${e.originalIndex}`)),d=[]),l.push((0,t.jsx)(n.f,{sx:{mb:1,display:"flex",alignItems:"flex-start","&:before":{content:'"•"',marginRight:"8px",color:"#666",minWidth:"16px"}},children:(0,t.jsx)("span",{children:a(i,`bullet-${e.originalIndex}`)},`bullet-span-${e.originalIndex}`)},`bullet-${e.originalIndex}`))}else d.length>0&&(l.push(r(d,`ol-${e.originalIndex}`)),d=[]),"empty"===e.type?l.push((0,t.jsx)(n.f,{sx:{mb:2}},`empty-${e.originalIndex}`)):l.push((0,t.jsx)(n.f,{sx:{mb:1},children:(0,t.jsx)("span",{children:a(e.content,`text-${e.originalIndex}`)},`text-span-${e.originalIndex}`)},`text-${e.originalIndex}`));return d.length>0&&l.push(r(d,"ol-final")),l})(i):(0,t.jsx)(n.f,{children:i})})}],838744)},870856,e=>{"use strict";e.s(["f",0,{URLS:{DASHBOARD_PREFIX:"/dashboard/issues/",BRAIN_RELAX_IMAGE:"/static/dux/brain-relax.svg",BRAIN_CELEBRATE_IMAGE:"/static/dux/brain-celebrate.jpg",RIGHT_RESPONSE_IMAGE:"/static/dux/right-response.png",DUX_SUMMARIZE:"/static/dux/dux-summarize.svg",DUX_SUMMARIZE_RESPONCE:"/static/dux/dux-summarize-responce.svg",SUCCESSFUL_JOB:"/static/dux/successful-job.svg",OUTSTANDING_REPORT:"/static/dux/outstanding-report.svg",SLA_BREACH:"/static/dux/sla-breach.svg",FURTHER_WORK_REQUIRED:"/static/dux/further-works-required.svg"},WORK_ORDER:{DEFAULT_NUMBER:"J12345",DISPUTE_NOTES:"Marked as dispute because of creating a recall job",REPORT_CAPTION:"report for recall job"},MESSAGES:{RELAX_TITLE:"Relax.",RELAX_DESCRIPTION:"Once you have added information to the left, the work order or assets will appear here for your approval.",SUCCESS_TITLE:"Work order",SUCCESS_DESCRIPTION:"You can now view the work order details, assign tasks, or return to the dashboard.",BUTTONS:{VIEW_WORK_ORDER:"View work order",CREATE_NEW_WORK_ORDER:"Create new work order"}},STYLING:{IMAGE_SIZES:{BRAIN_RELAX:{width:"200px",height:"200px"},BRAIN_CELEBRATE:{width:"200px",height:"200px"},RIGHT_RESPONSE:{width:"auto",height:"240px"}},CONTAINER_FLEX:{WITH_RESPONSE:1.8,WITHOUT_RESPONSE:.8,ADMIN_DEFAULT:.4}}}])},787009,e=>{"use strict";var t=e.i(877341),i=e.i(35818),r=e.i(176278),n=e.i(851123),a=e.i(191788),s=e.i(594301);e.s(["f",0,()=>{let{hasRole:e}=(0,s.f)(),[o,l]=(0,a.useState)(""),[d,{data:{items:c}={items:[]},loading:u}]=(0,t.f)(n.T,{variables:{q:""!==o?`${o}%`:null,orderBy:[{name:"asc"}]}}),[m]=(0,t.f)(e("admin")?r.b:r.J),[f]=(0,t.f)(i.U),[h]=(0,t.f)(n.z);return{setShortJobDescription:{loading:u,options:c,onSearchChange:l,onOpen:()=>d()},getShortJobDescriptionQuestions:h,getShortJobDescription:m,getPriority:f}}])},471612,63767,e=>{"use strict";var t=e.i(191788),i=e.i(185242),r=e.i(122965),n=e.i(21557);let a=[];e.s(["f",0,e=>{let s,{jobId:o,customerId:l,locationId:d,serviceId:c,excludeJobId:u,filterByService:m=!0,includeWarning:f=!1,types:h,timeZone:p=Intl.DateTimeFormat().resolvedOptions().timeZone,enabled:g=!0,initialSort:x}=e,b=(0,n.f)(),{reference:y,pagination:v,order:I}=(0,r.f)(x?{initialSort:x}:{}),{orderBy:S,orderDir:_}={orderBy:((s=I[0])?Object.keys(s)[0]:"id")||"id",orderDir:(s?String(Object.values(s)[0]):"desc").startsWith("desc")?"desc":"asc"},$=null!=o||null!=l&&null!=d,R=!$,j=(0,t.useMemo)(()=>{if($)return(e=>{let{jobId:t,customerId:i,locationId:r,serviceId:n,excludeJobId:a,filterByService:s=!0,includeWarning:o=!1,types:l,timeZone:d,limit:c,offset:u,orderBy:m,orderDir:f}=e,h={limit:c,offset:u,orderBy:m,orderDir:f,includeWarning:o};return h.filterByService=s,null!=t?h.jobId=t:(null!=i&&(h.customerId=i),null!=r&&(h.locationId=r),null!=n&&(h.serviceId=n),null!=a&&(h.excludeJobId=a)),l&&l.length>0&&(h.types=[...l]),d&&(h.timeZone=d),h})({jobId:o,customerId:l,locationId:d,serviceId:c,excludeJobId:u,filterByService:m,includeWarning:f,types:h,timeZone:p,limit:v.limit,offset:v.offset,orderBy:S,orderDir:_})},[$,o,l,d,c,u,m,f,h,p,v.limit,v.offset,S,_]),{data:A,isLoading:C}=(0,i.f)("/job/history",{queryKey:"job-history",skip:R||!g,params:j,onError:()=>{b.show({content:"Could not load job history",severity:"error"})}}),E=R?a:A?.jobs??a;return{reference:y,jobs:E,totalCount:R?0:A?.count??0,jobHistoryWarning:!R&&!!A?.hasWarning,loading:C}}],471612);var s=e.i(391398),o=e.i(773831),l=e.i(813843),d=e.i(322135),c=e.i(858564),u=e.i(820726),m=e.i(529422),f=e.i(624841),h=e.i(65295);e.s(["Z",0,e=>{let{numberPrefix:t,numberSuffix:i}=e;return[{field:"id",headerName:"Job ID",flex:1,minWidth:100,renderCell:e=>{let{row:r}=e,n=r.warningLevel;return(0,s.jsxs)(l.f,{direction:"row",alignItems:"center",gap:1,children:[n&&(0,s.jsx)(d.f,{title:"Warning! Please investigate for duplicate job or recurring issue.",children:(0,s.jsx)(u.default,{color:n,sx:{fontSize:24,mt:"-4px"}})}),(0,s.jsx)(m.f,{id:r.id,number:r.number,numberPrefix:t,numberSuffix:i,openCanvas:!0,type:r.type})]})}},{field:"description",headerName:"Description",flex:1,minWidth:140,sortable:!1,renderCell:e=>{let{row:t}=e;return t.shortJobDesc?.[0]?.taxonomy.name||"-"}},{field:"service",headerName:"Service",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return t.service?.name||"-"}},{field:"status",headerName:"Status",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,s.jsx)(f.f,{value:t.status})}},{field:"createdAt",headerName:"Date Created",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return(0,h.f)(t.createdAt)}}]},"g",0,e=>{let{numberPrefix:t,numberSuffix:i,onViewReport:r,openCanvas:n=!1}=e;return[{field:"createdAt",headerName:"Date",flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return(0,h.f)(t.createdAt)}},{field:"id",headerName:"Job ID",flex:1,minWidth:100,renderCell:e=>{let{row:r}=e;return(0,s.jsxs)(l.f,{direction:"row",alignItems:"center",gap:1,children:[r.warningLevel&&(0,s.jsx)(d.f,{title:"Warning! Please investigate for duplicate job or recurring issue.",children:(0,s.jsx)(u.default,{color:r.warningLevel,sx:{fontSize:24,mt:"-4px"}})}),(0,s.jsx)(m.f,{id:r.id,number:r.number,numberPrefix:t,numberSuffix:i,openCanvas:n,type:r.type})]})}},{field:"service",headerName:"Service",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return t.service?.name||"-"}},{field:"report",align:"center",headerAlign:"center",headerName:"Job report",minWidth:70,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,s.jsx)(d.f,{title:t.hasReport?"View job report":"No job report available",children:(0,s.jsx)("span",{children:(0,s.jsx)(o.f,{"aria-label":"View job report",color:"secondary",disabled:!t.hasReport,onClick:()=>r(t),children:(0,s.jsx)(c.default,{})})})})}}]}],63767)},756311,825051,e=>{"use strict";var t=e.i(391398),i=e.i(122989),r=e.i(280445);let n="amount",a=[{label:"Amount",value:n},{label:"N/A",value:"n/a"}],s=(0,r.f)("div")({width:96,height:"36px",display:"flex",alignItems:"center","& .MuiFormControl-root":{width:96,minWidth:0,height:"36px",flexDirection:"row",alignItems:"center"}}),o=(0,r.f)(i.f)(e=>{let{theme:t}=e;return{width:96,height:"36px",fontSize:"14px",fontWeight:t.typography.fontWeightBold,backgroundColor:"transparent","& .MuiSelect-select.MuiInputBase-input":{padding:t.spacing(0,3,0,1),display:"flex",alignItems:"center",height:"36px",boxSizing:"border-box"},"& .MuiSelect-icon":{right:t.spacing(.5),top:"calc(50% - 12px)"}}});e.s(["f",0,e=>{let{isNa:i,onModeChange:r}=e;return(0,t.jsx)(s,{children:(0,t.jsx)(o,{hideLabel:!0,color:"secondary",variant:"standard",disableUnderline:!0,value:i?"n/a":n,onChange:e=>{r("n/a"===e.target.value)},options:[...a],inputProps:{"aria-label":"Spend threshold mode"}})})}],756311);var l=e.i(964770);let d=(0,r.f)(l.f)(e=>{let{theme:t}=e;return{"& .MuiInputBase-root.Mui-disabled":{backgroundColor:t.palette.background.paper},"& .MuiInputBase-input.Mui-disabled":{WebkitTextFillColor:t.palette.text.primary,backgroundColor:t.palette.background.paper}}});e.s(["f",0,d],825051)},850504,e=>{"use strict";var t=e.i(877341),i=e.i(669839),r=e.i(851123),n=e.i(191788);e.s(["f",0,e=>{let{customerId:a,customerUserId:s,locationId:o,assetCategoryId:l,sublocationId:d}=e,[c,u]=(0,n.useState)(""),[m,f]=(0,n.useState)(""),[h,p]=(0,n.useState)(""),[g,x]=(0,n.useState)(""),[b,{data:{items:y}={items:[]},loading:v}]=(0,t.f)(r.b,{variables:{customerId:a,customerUserId:s,q:""!==c?`%${c}%`:null}}),[I]=(0,t.f)(i._),[S,{data:{items:_}={items:[]},loading:$}]=(0,t.f)(r.i,{variables:{locationId:o??0,q:""!==m?`%${m}%`:null}}),[R,{data:{items:j}={items:[]},loading:A}]=(0,t.f)(r.W,{variables:{where:{type:{_eq:"assetCategory"},isGroup:{_eq:!1},status:{_eq:"active"},name:{_ilike:""!==h?`%${h}%`:null},CategoryAssets:{locationId:{_eq:o}}}}}),[C,{data:{items:E}={items:[]},loading:U}]=(0,t.f)(r.B,{variables:{locationId:o,sublocationId:d,categoryId:l,q:""!==g?`%${g}%`:null}});return{location:{loading:v,options:y.map(e=>{let t=e.registeredAddress?.[0]?.address;return{label:`${e.label?.trim()?e.label+", ":""}${t?.addressLine1?t?.addressLine1+", ":""}${t?.city?t?.city+", ":""}`,value:e.value}}),onSearchChange:u,onOpen:()=>b()},prefetchLocation:I,sublocation:{disabled:!o,loading:$,options:_,onSearchChange:f,onOpen:()=>S()},assetCategory:{loading:A,options:j,onSearchChange:p,onOpen:()=>R()},asset:{disabled:!o||!l,loading:U,options:E,onSearchChange:x,onOpen:()=>C()}}}])},695567,e=>{"use strict";var t=e.i(320861);e.s(["f",0,e=>{let{subtype:i,slas:r=[],customerSlas:n=[],locationSlas:a=[]}=e;return r.filter(e=>e.subtype===i).map(e=>{let i=a?.find(t=>t.slaId===e.id&&t.inUse),r=n?.find(t=>t.slaId===e.id&&t.inUse),s=i?.notes||r?.notes,o=(0,t.H)({time:i?.onSite,unit:i?.onSiteUnit},{time:r?.onSite,unit:r?.onSiteUnit},{time:e.onSite,unit:e.onSiteUnit}),l=(0,t.H)({time:i?.jobReport,unit:i?.jobReportUnit},{time:r?.jobReport,unit:r?.jobReportUnit},{time:e.jobReport,unit:e.jobReportUnit}),d=(0,t.H)({time:i?.quoteReturned,unit:i?.quoteReturnedUnit},{time:r?.quoteReturned,unit:r?.quoteReturnedUnit},{time:e.quoteReturned,unit:e.quoteReturnedUnit});return{id:e.id,label:e.label,value:e.id,notes:s||e.notes,onSite:o.time,onSiteUnit:o.unit,jobReport:l.time,jobReportUnit:l.unit,quoteReturned:d.time,quoteReturnedUnit:d.unit,disabled:!!(a?.find(t=>t.slaId===e.id&&!t.inUse)||n?.find(t=>t.slaId===e.id&&!t.inUse))}})}])},131750,677497,e=>{"use strict";var t=e.i(391398),i=e.i(755548),r=e.i(382161),n=e.i(77052),a=e.i(185758),s=e.i(540158),o=e.i(556918);e.s(["f",0,e=>{let{open:l,formName:d,onClose:c,onConfirm:u,loading:m=!1}=e;return(0,t.jsxs)(r.f,{open:l,onClose:m?void 0:c,children:[(0,t.jsx)(o.f,{children:"Remove custom form"}),(0,t.jsx)(a.f,{children:(0,t.jsxs)(s.f,{children:['Remove "',d,'" from this work order? Any saved answers and uploaded files for this form will be permanently deleted. This cannot be undone.']})}),(0,t.jsxs)(n.f,{children:[(0,t.jsx)(i.f,{color:"secondary",variant:"outlined",onClick:c,disabled:m,children:"Cancel"}),(0,t.jsx)(i.f,{color:"danger",variant:"contained",onClick:u,disabled:m,children:"Remove"})]})]})}],131750),e.s(["f",0,(e,t)=>{e&&(e.description&&t.description?.(e.description),e.tags&&t.tags?.(e.tags),e.costCategorySelected&&t.costCategory?.({label:e.costCategorySelected.label,value:e.costCategorySelected.value}),e.serviceSelected&&t.service?.({label:e.serviceSelected.label,value:e.serviceSelected.value}),e.amount&&(t.pricing?.("fixed"),t.customerAmount?.(e.amount)),e.supplierMaterialsAmount&&(t.pricing?.("fixed"),t.supplierMaterialsAmount?.(e.supplierMaterialsAmount)),e.supplierLabourAmount&&(t.pricing?.("fixed"),t.supplierLabourAmount?.(e.supplierLabourAmount)))}],677497)},618606,e=>{"use strict";var t=e.i(191788),i=e.i(432171),r=e.i(441625);e.s(["f",0,function(){let{mapForm:e}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},[n,a]=(0,t.useState)(""),{data:s,loading:o}=(0,i.t)(r.W,{variables:{q:n.trim()?`%${n.trim()}%`:null,limit:50}}),l=(0,t.useCallback)(e=>{a(e)},[]);return{activeForms:(0,t.useMemo)(()=>[...s?.Form??[]].map(t=>({...t,value:t.id,label:t.name??"",...e?.(t)})).sort((e,t)=>e.label.localeCompare(t.label,void 0,{sensitivity:"base"})),[s?.Form,e]),formsLoading:o,onSearchChange:l}}])},832323,e=>{"use strict";e.s(["f",0,e=>"submitted"===e||"submittedBySupplier"===e])},984933,e=>{"use strict";var t=e.i(877341),i=e.i(851123),r=e.i(191788);e.s(["f",0,()=>{let[e,n]=(0,r.useState)(""),[a,{data:{items:s}={items:[]},loading:o}]=(0,t.f)(i.d,{variables:{q:""!==e?`%${e}%`:null}});return{loading:o,options:s,onSearchChange:n,onOpen:()=>a()}}])},667808,e=>{"use strict";var t=e.i(877341),i=e.i(851123),r=e.i(191788);e.s(["f",0,()=>{let[e,n]=(0,r.useState)(""),[a,{data:{items:s}={items:[]},loading:o}]=(0,t.f)(i.D,{variables:{q:""!==e?`%${e}%`:null}});return{loading:o,options:s,onSearchChange:n,onOpen:()=>a()}}])},920475,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=r(e.r(421506)),a=e.r(391398);i.default=(0,n.default)((0,a.jsx)("circle",{cx:"12",cy:"12",r:"10"}),"Brightness1")},858564,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=r(e.r(421506)),a=e.r(391398);i.default=(0,n.default)([(0,a.jsx)("path",{d:"M5 5h2v3h10V5h2v5h2V5c0-1.1-.9-2-2-2h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h5v-2H5zm7-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1"},"0"),(0,a.jsx)("path",{d:"M20.3 18.9c.4-.7.7-1.5.7-2.4 0-2.5-2-4.5-4.5-4.5S12 14 12 16.5s2 4.5 4.5 4.5c.9 0 1.7-.3 2.4-.7l2.7 2.7 1.4-1.4zm-3.8.1c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5"},"1")],"ContentPasteSearchOutlined")},540158,e=>{"use strict";var t=e.i(460997),i=e.i(75907),r=e.i(191788),n=e.i(889878),a=e.i(600961),s=e.i(396851),o=e.i(896994),l=e.i(395724),d=e.i(115871),c=e.i(713149),u=e.i(46739);function m(e){return(0,u.f)("MuiDialogContentText",e)}(0,c.f)("MuiDialogContentText",["root"]);var f=e.i(391398);let h=["children","className"],p=(0,s.f)(d.f,{shouldForwardProp:e=>(0,o.f)(e)||"classes"===e,name:"MuiDialogContentText",slot:"Root",overridesResolver:(e,t)=>t.root})({}),g=r.forwardRef(function(e,r){let s=(0,l.f)({props:e,name:"MuiDialogContentText"}),{className:o}=s,d=(0,t.f)(s,h),c=(e=>{let{classes:t}=e,r=(0,a.f)({root:["root"]},m,t);return(0,i.f)({},t,r)})(d);return(0,f.jsx)(p,(0,i.f)({component:"p",variant:"body1",color:"text.secondary",ref:r,ownerState:d,className:(0,n.f)(c.root,o)},s,{classes:c}))});e.s(["f",0,g],540158)},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])}]);