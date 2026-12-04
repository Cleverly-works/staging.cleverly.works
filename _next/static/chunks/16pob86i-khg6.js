(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,443919,e=>{"use strict";var t=e.i(391398),n=e.i(191788),r=e.i(280445),a=e.i(222351),i=e.i(738251),o=e.i(115871),l=e.i(755548),s=e.i(813843),d=e.i(741850),u=e.i(376733),c=e.i(411331),m=e.i(377198);let p=["gmail.com","outlook.com","hotmail.com","yahoo.com","icloud.com","mail.com","protonmail.com","tutanota.com","live.com","msn.com","aol.com","zoho.com","fastmail.com"];var f=e.i(889231),h=e.i(396413);let g=(0,r.f)("div")`
  background-color: #fff;
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  margin-bottom: 0.5rem;
  padding: 1rem 0;
`,x=(0,r.f)("div")`
  position: relative;
  display: inline-block;
  border-radius: ${e=>{let{logoUrl:t}=e;return t?"2px":"50%"}};
  overflow: hidden;

  .edit-text {
    width: 100%;
    text-align: center;
    border-radius: ${e=>{let{logoUrl:t}=e;return t?"0px 0px 2px 2px":"0"}};
  }

  &:hover .edit-text {
    opacity: 1;
  }

  & .MuiAvatar-root {
    overflow: hidden;
    border-radius: ${e=>{let{logoUrl:t}=e;return t?"2px":"50%"}};
    ${e=>{let{logoUrl:t}=e;return t?"height: 55px; width: auto; min-width: 55px;":"height: 55px; width: 55px;"}}
  }
`,b=(0,r.f)("div")`
  position: absolute;
  left: 50%;
  bottom: 0px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 2px 10px;
  font-size: 12px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
`;e.s(["f",0,e=>{let{avatar:r,editable:v=!0,avatarEditable:y=v,entity:j,entityName:I,linkTitleTo:S,relatedParties:$,onEdit:w,refetch:C}=e,_=(0,c.f)(),[N,T]=(0,n.useState)(null),[q,M]=(0,n.useState)(!1),R=(e=>{if(!e)return null;let t=null;t=e.includes("@")?(e=>{if(!e||!e.includes("@"))return null;try{let t=e.split("@")[1]?.toLowerCase();if(t&&!p.includes(t))return t;return null}catch(e){return null}})(e):(e=>{if(!e)return null;try{let t=e.replace(/^https?:\/\//,""),n=(t=t.replace(/^www\./,"")).split("/")[0];return n?.split(":")[0]||null}catch(e){return null}})(e);let n="pk_SDViFiouRqKwmhMyKrGTAQ";if(!t||!n)return null;let r=new URLSearchParams({size:"128",format:"png",fallback:"monogram",retina:"true",token:n});return`https://img.logo.dev/${encodeURIComponent(t)}?${r.toString()}`})(j.website||j.manager?.email),k=$&&$.length>0,E=(0,m.f)(N);(0,n.useEffect)(()=>{r?(T(r),M(!1)):R?(T(R),M(!0)):(T(null),M(!1))},[r,R]);let D=e=>{let[t]=e;_.close(),T(t?.filename||null)};return(0,t.jsx)(g,{children:(0,t.jsxs)(s.f,{px:1.5,direction:"row",children:[(0,t.jsx)(s.f,{alignSelf:"center",fontSize:0,flexShrink:0,children:(0,t.jsxs)(x,{logoUrl:q,children:[(0,t.jsx)(a.f,{content:j?.name,src:E,onClick:y?()=>{_.show({content:(0,t.jsx)(h.f,{category:"avatar",entity:I,entityId:j?.id,filters:{category:"avatar"},onMediaAdd:D,refetch:C,type:"image"}),title:"Avatar"})}:void 0,style:{cursor:y?"pointer":"default"}}),y&&(0,t.jsx)(b,{className:"edit-text",children:"Edit"})]})}),(0,t.jsxs)(s.f,{pl:1.5,flex:k?1:void 0,minWidth:k?0:void 0,children:[(0,t.jsxs)(o.f,{color:"text.primary",fontSize:17,children:[S?(0,t.jsx)(f.f,{href:S,sx:{color:"secondary.main"},children:j?.name}):j?.name,j?.description&&(j?.descriptionLink?(0,t.jsx)(f.f,{href:j?.descriptionLink,target:"_blank",underline:"none",rel:"noopener noreferrer",children:(0,t.jsx)(o.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:j?.description})}):(0,t.jsx)(o.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:j?.description})),j?.website&&(0,t.jsx)(f.f,{href:j?.website.startsWith("http")?j?.website:`http://${j?.website}`,sx:{verticalAlign:"sub"},rel:"nofollow noopener noreferrer",target:"_blank",children:(0,t.jsx)(d.default,{color:"secondary",sx:{fontSize:"16px",ml:.75,mb:"1px"}})})]}),k&&(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[(0,t.jsxs)(o.f,{color:"text.secondary",variant:"body2",fontSize:14,minWidth:0,children:[(0,t.jsx)(i.f,{component:"span",children:"Related party: "}),$.map((e,n)=>(0,t.jsxs)("span",{children:[n>0&&", ",(0,t.jsx)(f.f,{href:`/dashboard/customers/view?id=${e.id}`,color:"secondary",underline:"hover",children:e.name})]},e.id))]}),v&&!!w&&(0,t.jsxs)(l.f,{onClick:w,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px",flexShrink:0},children:[(0,t.jsx)(u.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})]}),v&&!k&&(0,t.jsx)(s.f,{direction:"row",justifyContent:"flex-start",children:!!w&&(0,t.jsxs)(l.f,{onClick:w,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px"},children:[(0,t.jsx)(u.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})})]})]})})}],443919)},938504,e=>{"use strict";let t=e=>String(e).padStart(2,"0");e.s(["f",0,function(e){let n=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=new Date(e),a=`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`;return n?`${a} ${t(r.getHours())}:${t(r.getMinutes())}`:a}])},436703,e=>{"use strict";e.s(["f",0,e=>{let t=e&&e.length>0&&e.find(e=>e.medium?.category==="avatar");if(!t)return null;let n=t?.medium?.meta?.thumbnails,r=n?.find?.(e=>"small"===e.name);return r?.relativePath||t.medium.filename||null}])},681700,201609,642546,e=>{"use strict";var t,n=e.i(391398),r=e.i(432171),a=e.i(159080);let i=a.f`
  query GetNotes($entity: String!, $entityId: Int!, $limit: Int, $offset: Int) {
    note: Note(
      where: { entity: { _eq: $entity }, entityId: { _eq: $entityId } }
      order_by: { createdAt: desc }
      limit: $limit
      offset: $offset
    ) {
      accountId
      comments
      createdAt
      id
      userId
      user: User {
        nameFirst
        nameLast
      }
    }
  }
`,o=a.f`
  mutation AddNote(
    $accountId: Int
    $comments: String
    $entity: String
    $entityId: Int
    $userId: Int
  ) {
    insert_Note(
      objects: {
        accountId: $accountId
        comments: $comments
        entity: $entity
        entityId: $entityId
        userId: $userId
      }
    ) {
      returning {
        id
        comments
      }
    }
  }
`,l=a.f`
  mutation UpdateNote($id: Int!, $change: Note_set_input) {
    update_Note_by_pk(pk_columns: { id: $id }, _set: $change) {
      id
      comments
    }
  }
`;var s=e.i(422411),d=e.i(424894),u=e.i(813843),c=e.i(115871),m=e.i(652148),p=e.i(426778);let f=(0,p.t)().shape({comments:(0,p.x)().required()});var h=e.i(776204),g=e.i(21557),x=e.i(594301);let b=e=>{let{defaultValues:t,refetchQueries:r,noteId:a,entity:i,entityId:p,close:b}=e,y=(0,g.f)(),{user:j}=(0,x.f)(),{errors:I,handleSubmit:S,register:$}=(0,s.G)({defaultValues:{...t},resolver:(0,d.yupResolver)(f)}),[w]=(0,h.f)(o,{refetchQueries:r,onCompleted:()=>{y.show({content:"Note added successfully",severity:"success"}),b()},onError:e=>{y.show({content:`Error: ${e.message}`,severity:"error"})}}),[C]=(0,h.f)(l,{refetchQueries:r,onCompleted:()=>{y.show({content:"Note updated successfully",severity:"success"}),b()},onError:e=>{y.show({content:`Error: ${e.message}`,severity:"error"})}}),_=async e=>{a?await C({variables:{id:a,change:{...e,accountId:j.accountId,userId:j.id}}}):await w({variables:{accountId:j.accountId,comments:e.comments,entity:i,entityId:p,userId:j.id}})};return(0,n.jsx)("form",{id:"offCanvasForm",onSubmit:S(_),children:(0,n.jsxs)(u.f,{marginBottom:3,children:[(0,n.jsx)(c.f,{sx:{...v.title,marginBottom:2},children:"Title"}),(0,n.jsx)(m.f,{fullWidth:!0,multiline:!0,rows:4,variant:"filled",color:"secondary",placeholder:"Comments",name:"comments",inputRef:$,error:!!I.comments,helperText:I.comments?.message})]})})},v={title:{fontSize:"16px",fontWeight:300,marginBottom:"15px",color:"gray"}};var y=e.i(74633),j=e.i(362537),I=e.i(497844),S=e.i(285835);let $=e=>{let{note:t=[],loading:r,handleClick:a,userId:i,reference:o}=e,l=[{field:"comments",headerName:"Title",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(u.f,{direction:"row",overflow:"auto",height:"100%",paddingTop:2,children:(0,n.jsx)(u.f,{overflow:"auto",children:(0,n.jsx)(S.f,{maxLength:10,children:t.comments})})})}},{field:"user",headerName:"By",flex:1,sortable:!1},{field:"date",headerName:"Created",flex:1,sortable:!1},{field:"actions",headerName:"",width:50,sortable:!1,renderCell:e=>{let{row:t}=e;return i===t.userId?(0,n.jsx)(I.f,{actions:[{icon:"edit",onClick:e=>{e.stopPropagation(),a(e,t)},tooltip:"Edit"}]}):null}}];return(0,n.jsx)(y.s,{...o,columns:l,loading:r,rows:t.map(e=>({id:e.id,userId:e.userId,comments:e.comments,user:`${e.user?.nameFirst} ${e.user?.nameLast}`,date:(0,j.default)(e.createdAt).format("DD/MM/YYYY"),actions:""})),autoHeight:!0})};var w=e.i(411331),C=e.i(871931),_=e.i(760981),N=e.i(302966),T=e.i(886779),q=e.i(356119),M=e.i(747112),R=e.i(280445),k=e.i(755548),E=e.i(122965);let D=(0,R.f)(C.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;e.s(["f",0,e=>{let{entity:t,entityId:a,title:o="Note"}=e,l=(0,w.f)(),{user:s}=(0,x.f)(),{reference:d,pagination:u}=(0,E.f)({initialSort:[{item:"createdAt",order:"desc"}]}),{loading:c,data:{note:m}={note:[]}}=(0,r.t)(i,{variables:{entity:t,entityId:a,...u},skip:!a}),p=(e,r)=>{e.preventDefault(),e.stopPropagation();let i={...r};l.show({content:(0,n.jsx)(b,{defaultValues:i,noteId:r?.id,entity:t,entityId:a,close:l.close,refetchQueries:["GetNotes"]}),title:r?.id?"Edit note":"Add note"})};return(0,n.jsxs)(D,{defaultExpanded:!0,children:[(0,n.jsx)(N.f,{expandIcon:(0,n.jsx)(M.f,{}),children:(0,n.jsx)(T.f,{direction:"row",alignItems:"center",justifyContent:"space-between",width:"100%",pr:1,children:(0,n.jsx)(q.f,{typography:"h6",children:o})})}),(0,n.jsxs)(_.f,{sx:{pt:0},children:[(0,n.jsx)($,{note:m,reference:d,loading:c,handleClick:p,userId:s.id}),(0,n.jsx)(()=>(0,n.jsx)(T.f,{width:"100%",pt:2,justifyContent:"center",alignItems:"center",children:(0,n.jsx)(k.f,{variant:"contained",color:"secondary",onClick:e=>p(e),size:"small",children:"Add"})}),{})]})]})}],681700);var A=e.i(191788),O=e.i(203828),W=e.i(472552),F=e.i(443103),L=e.i(88152),P=e.i(76381),J=e.i(891723),z=e.i(877341),V=e.i(890350);let Y=`
  id
  invoiceNumber
  type
  number
  status
  description
  reference
  timingStart
  scheduledAt
  createdAt
  onSiteTimingEnd
  jobReportTimingEnd
  quoteReturnedTimingEnd
  slaId
  tags: Taxonomy(
    where: {
      entity: { _eq: "Job" }
      Taxonomy: { status: { _eq: "active" }, type: { _eq: "tags" } }
    }
  ) {
    id
    createdAt
    meta
    tag: Taxonomy {
      id
      name
      meta: clientMeta
      type
    }
  }
  invoiceNumber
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
    manager: Manager {
      id
      fullName
    }
  }
  sublocation: Sublocation {
    id
    name
  }
  sla: SLA {
    name
  }
  manager: Manager {
    fullName
    nameLast
    nameFirst
    id
  }
  service: Service {
    id
    name
  }
`,U=a.f`
  query GetFinancialJob($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstanding
      revenue
      customerTotal: customerFinances(path: "amountInfo.total")
      supplierTotal: supplierFinances(path: "amountInfo.total")
      customerVatTotal: customerFinances(path: "amountInfo.vatTotal")
      supplierVatTotal: supplierFinances(path: "amountInfo.vatTotal")
      customerExpensesTotal: customerFinances(path: "expensesInfo.expensesTotal")
      supplierExpensesTotal: supplierFinances(path: "expensesInfo.expensesTotal")
      customerRebateAmount: customerFinances(path: "rebate.amount")
      ${Y}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,G=a.f`
  query GetFinancialJobCustomer($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstanding
      customerTotal
      customerVatTotal
      customerExpensesTotal
      ${Y}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,B=a.f`
  query GetFinancialJobSupplier($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstandingSupplier
      supplierTotal
      ${Y}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,H=["GetFinancialJob","GetFinancialJobCustomer","GetFinancialJobSupplier"];var Q=e.i(948574),K=e.i(498681),X=e.i(218659),Z=e.i(529422),ee=e.i(60903),et=e.i(951510),en=e.i(879436),er=e.i(938504);let ea=e=>void 0!==e&&Number.isFinite(Number(e))?(0,en.f)(e):"-",ei=function(e,t){let{numberPrefix:n="",numberSuffix:r="",omitFinancialColumnsFromExport:a=!1}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i="customer"===t||"tenant"===t,o="supplier"===t;return e.map(e=>{let t=e.manager?`${e.manager.nameFirst} ${e.manager.nameLast}`:"Unassigned",l=e.scheduledAt?(0,er.f)(e.scheduledAt,!0):e.timingStart?(0,er.f)(e.timingStart,!0):"-",s=e.customerRebateAmount>0?e.customerVatTotal-e.customerRebateAmount-e.supplierTotal:e.customerTotal-e.supplierTotal;return o?{id:`${n} ${e.number} ${r}`,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",scheduleDate:l,created:(0,er.f)(e.createdAt),status:e.status}:i?{id:`${n} ${e.number} ${r}`,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",ref:e.reference,...a?{}:{jobTotal:ea(e.customerVatTotal),expensesAmountCustomer:ea(e.customerExpensesTotal)},priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",manager:t,location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",scheduleDate:l,created:(0,er.f)(e.createdAt),status:e.status}:{id:`${n} ${e.number} ${r}`,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",ref:e.reference,...a?{}:{jobTotal:ea(e.customerVatTotal),expensesAmountCustomer:ea(e.customerExpensesTotal),supplierAmount:ea(e.supplierVatTotal),expensesAmountSupplier:ea(e.supplierExpensesTotal),revenue:ea(s)},priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",manager:t,location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",supplier:e.supplier?.name||"-",scheduleDate:l,created:(0,er.f)(e.createdAt),status:e.status}})};var eo=e.i(93198),el=e.i(889231),es=e.i(360364),ed=e.i(624841),eu=e.i(799083),ec=e.i(152078),em=e.i(683125),ep=e.i(740790),ef=e.i(514707),eh=e.i(722394),eg=e.i(10945),ex=e.i(824451),eb=e.i(655477);let ev={customerId:null,endDate:null,slaId:null,locationId:null,sublocationId:null,managerId:null,tags:null,startDate:null,status:null,supplierId:null,userId:null,customerManager:null,customerManagerId:null,locationManager:null,locationManagerId:null,showCanceled:!1,q:null,id:null,meta:null,jobNumber:null,invoiceNumber:null,isChangedStatusSelect:null,noAssignToMeFilter:null},ey=e=>{let{filters:t,defaultFilters:n}=e,r=[];return(t.q||n.q)&&r.push({_or:[{reference:{_ilike:t.q||n.q}},{title:{_ilike:t.q||n.q}},{number:{_ilike:t.q||n.q}},{Invoices:{invoiceNumber:{_ilike:t.q||n.q}}}]}),(t.startDate||t.endDate||n.startDate||n.endDate)&&r.push({_or:[{_and:[{timingStart:{_gte:t.startDate||n.startDate}},{timingStart:{_lte:t.endDate||n.endDate}}]},{_and:[{scheduledAt:{_gte:t.startDate||n.startDate}},{scheduledAt:{_lte:t.endDate||n.endDate}}]}]}),(t.status?.length||n.status?.length)&&r.push({status:{_in:t.status||n.status}}),(t.customerId||n.customerId)&&r.push({customerId:{_eq:t.customerId||n.customerId}}),(t.supplierId||n.supplierId)&&r.push({supplierId:{_eq:t.supplierId||n.supplierId}}),(t.managerId||n.managerId)&&r.push({managerId:{_eq:t.managerId||n.managerId}}),(t.locationId||n.locationId)&&r.push({locationId:{_eq:t.locationId||n.locationId}}),(t.sublocationId||n.sublocationId)&&r.push({sublocationId:{_eq:t.sublocationId||n.sublocationId}}),(t.locationManagerId||n.locationManagerId)&&r.push({Location:{managerId:{_eq:t.locationManagerId||n.locationManagerId}}}),(t.userId||n.userId)&&r.push({_or:[{customerUserId:{_eq:t.userId||n.userId}},{supplierUserId:{_eq:t.userId||n.userId}}]}),(t.tags||n.tags)&&r.push({Taxonomy:{_and:[{entity:{_eq:"Job"}},{Taxonomy:{status:{_eq:"active"},_and:[{id:{_in:t.tags||n.tags}},{type:{_eq:"tags"}}]}}]}}),(t.showCanceled??n.showCanceled)||r.push({status:{_neq:"canceled"}}),{type:{_in:["reactive","ppm"]},_and:r}},ej=(e,t)=>t?e.map(e=>{if("amountOutstanding"in e){let{amountOutstanding:t}=e;return{amountOutstandingSupplier:t}}return e}):e;e.s(["P",0,ev,"m",0,ej,"N",0,ey],201609);var eI=e.i(827010),eS=e.i(851123);let e$=e=>{let{open:t=!1,close:r=()=>{},filterType:a="",setFilters:i=()=>{},initialFilters:o={...ev,filterType:""},filtersVisibilityModel:l={}}=e,{hasRole:d,user:c}=(0,x.f)(),{query:p}=(0,O.useRouter)(),[f,h]=(0,eg.f)({key:`form_data_issues_${a}`,initialValue:{...ev}}),{control:g,handleSubmit:b,register:v,reset:y,watch:j,getValues:I}=(0,s.G)({defaultValues:f}),S=j("locationId"),{customerValues:$,userValues:w,supplierValues:C,slaValues:_,sublocationValues:N,customerManagerValues:T,locationManagerValues:q,propertyValues:M}=(e=>{let{initialFilters:t,locationIdWatch:n}=e,{user:r}=(0,x.f)(),[a,i]=(0,A.useState)(""),[o,l]=(0,A.useState)(""),[s,d]=(0,A.useState)(""),[u,c]=(0,A.useState)(""),[m,p]=(0,A.useState)(""),[f,h]=(0,A.useState)(""),[g,b]=(0,A.useState)(""),[v,y]=(0,A.useState)(""),[j,{loading:I,data:{items:S}={items:[]}}]=(0,z.f)(eI.Q,{fetchPolicy:"network-only",variables:{accountId:r.accountId,limit:50,offset:0,q:""!==s?`%${s}%`:null}}),[$,{loading:w,data:{items:C}={items:[]}}]=(0,z.f)(eI.k,{fetchPolicy:"network-only",variables:{adminId:r.adminId,subtype:"reactive",limit:50,offset:0,q:""!==f?`%${f}%`:null}}),[_,{loading:N,data:{items:T}={items:[]}}]=(0,z.f)(eI.r,{variables:{limit:50,offset:0,q:""!==u?`%${u}%`:null}}),[q,{loading:M,data:{items:R}={items:[]}}]=(0,z.f)(eS.j,{variables:{where:{status:{_eq:"active"},Account_Locations:{accountId:{_eq:t.customerId}},name:{_ilike:""!==m?`%${m}%`:null}},limit:50,offset:0}}),[k,{loading:E,data:{items:D}={items:[]}}]=(0,z.f)(eI.j,{variables:{locationId:n?.value,limit:50,offset:0,q:""!==g?`%${g}%`:null}}),[O,{loading:W,data:{items:F}={items:[]}}]=(0,z.f)(eI.U,{variables:{where:{type:{_eq:"supplier"},name:{_ilike:""!==v?`%${v}%`:null}},limit:50,offset:0}}),[L,{data:{items:P}={items:[]},loading:J}]=(0,z.f)(eI.O,{variables:{accountId:r.accountId,limit:50,offset:0,q:""!==a?`%${a}%`:null}}),[V,{data:{items:Y}={items:[]},loading:U}]=(0,z.f)(eI.Q,{variables:{accountId:r.adminId,limit:50,offset:0,q:""!==o?`%${o}%`:null}});return{customerManagerValues:{loading:J,onOpen:()=>L(),options:P,onSearchChange:i},locationManagerValues:{loading:U,onOpen:()=>V(),options:Y,onSearchChange:l},userValues:{loading:I,onOpen:()=>j(),options:S,onSearchChange:d},customerValues:{loading:N,onOpen:()=>_(),options:T,onSearchChange:c},propertyValues:{loading:M,onOpen:()=>q(),options:R,onSearchChange:p},slaValues:{loading:w,onOpen:()=>$(),options:C,onSearchChange:h},sublocationValues:{loading:E,onOpen:()=>k(),options:D,onSearchChange:b},supplierValues:{loading:W,onOpen:()=>O(),options:F,onSearchChange:y}}})({initialFilters:o,locationIdWatch:S});(0,A.useEffect)(()=>{let e={filterType:o.filterType,customerId:f?.customerId?.value||null,endDate:f?.endDate||null,slaId:f?.slaId?.map(e=>{let{value:t}=e;return t})||null,locationId:f?.locationId?.value||null,sublocationId:f?.sublocationId?.value||null,managerId:f?.managerId?c.id:null,tags:f?.tags?.map(e=>{let{value:t}=e;return t})||null,startDate:f?.startDate||null,status:f?.status&&f?.status?.length>0?f.status.map(e=>{let{value:t}=e;return t}):null,supplierId:f.supplierId?.value||null,userId:f?.userId?.value||null,customerManagerId:f?.customerManager?.value||null,locationManagerId:f?.locationManager?.value||null,showCanceled:f?.showCanceled??!1,q:f?.q?`%${f.q}%`:null,id:f?.q&&"id"in o&&/^\d+$/.test(f.q)?Number(f.q):null,meta:f?.q&&"meta"in o&&/^\d+$/.test(f.q)?{invoiceNumbers:[f.q]}:null,jobNumber:f?.q&&"jobNumber"in o&&/^\d+$/.test(f.q)?String(f.q):null,invoiceNumber:f?.q&&"jobNumber"in o&&/^\d+$/.test(f.q)?Number(f.q):null,isChangedStatusSelect:!!f.status?.length||null};y({...f}),i(e)},[f,o,y,i,c.id]);let R=e=>{let t=!0;return e in l&&!l[e]&&(t=!1),t};return(0,n.jsx)(eC,{keepMounted:!0,open:t,onClose:r,sx:ew.modal,children:(0,n.jsx)("form",{onSubmit:b(()=>{try{let e=I();h(e)}finally{r()}}),children:(0,n.jsx)(e_,{children:(0,n.jsxs)(ep.f,{container:!0,rowSpacing:2,columnSpacing:2,children:[(0,n.jsx)(ep.f,{item:!0,xs:12,children:(0,n.jsx)(m.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",inputRef:v})}),R("status")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"status",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{value:t||[],onChange:(e,t)=>r(t),multiple:!0,limitTags:1,label:"Select status",options:(0,et.D)(p.show),variant:"standard",color:"secondary",fullWidth:!0})}})}),d(["supplier",...Q.z])&&R("user")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"userId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...w,value:t,onChange:(e,t)=>r(t),label:"Select user",variant:"standard",color:"secondary",fullWidth:!0})}})}),d("admin")&&R("tags")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(eb.f,{control:g})}),d("admin")&&R("customer")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"customerId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...$,value:t,onChange:(e,t)=>r(t),label:"Select customer",variant:"standard",color:"secondary",fullWidth:!0})}})}),d(["admin","customer"])&&R("location")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"locationId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...M,value:t,onChange:(e,t)=>r(t),label:"Select location",variant:"standard",color:"secondary",fullWidth:!0})}})}),d("admin")&&R("supplier")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"supplierId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...C,value:t,onChange:(e,t)=>r(t),label:"Select supplier",variant:"standard",color:"secondary",fullWidth:!0})}})}),R("sla")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"slaId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{..._,multiple:!0,limitTags:1,value:t||[],onChange:(e,t)=>r(t),label:"Select priority",variant:"standard",color:"secondary",fullWidth:!0})}})}),S&&d("admin")&&R("sublocation")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"sublocationId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...N,value:t,onChange:(e,t)=>r(t),label:"Select sublocation",variant:"standard",color:"secondary",fullWidth:!0})}})}),d([...Q.f,...Q.G])&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"locationManager",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...q,value:t,onChange:(e,t)=>r(t),color:"secondary",variant:"standard",label:"Select location manager",fullWidth:!0})}})}),(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"startDate",control:g,render:e=>(0,n.jsx)(eN,{...e,label:"Start date",slotProps:{textField:{variant:"standard"}}})})}),(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"endDate",control:g,render:e=>(0,n.jsx)(eN,{...e,label:"End date",slotProps:{textField:{variant:"standard"}}})})}),d([...Q.f])&&R("customerManager")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"customerManager",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ex.f,{...T,value:t,onChange:(e,t)=>r(t),color:"secondary",variant:"standard",label:"Select account manager",fullWidth:!0})}})}),d([...Q.f,...Q.z,...Q.Q])&&R("manager")&&(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"managerId",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ec.f,{control:(0,n.jsx)(eu.f,{color:"secondary",checked:t,onChange:e=>r(e.target.checked)}),label:"Assigned to me"})}})}),(0,n.jsx)(ep.f,{item:!0,xs:12,md:6,children:(0,n.jsx)(s.e,{name:"showCanceled",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,n.jsx)(ec.f,{control:(0,n.jsx)(eu.f,{color:"secondary",checked:t,onChange:e=>r(e.target.checked)}),label:"Include canceled jobs"})}})}),(0,n.jsxs)(u.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:ew.bottomButtons,children:[(0,n.jsx)(k.f,{variant:"contained",color:"danger",onClick:()=>void(h({...ev}),r()),children:"Cancel"}),(0,n.jsx)(k.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})})},ew={modal:{width:"40%"},bottomButtons:{marginTop:"20px"}},eC=(0,ef.f)(em.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"})),e_=(0,ef.f)(L.f)(()=>({padding:"24px",maxWidth:"700px",maxHeight:"100vh",overflowY:"scroll"})),eN=(0,ef.f)(eh.f)(()=>({"&.MuiFormControl-root.MuiTextField-root":{width:"100%"}}));var eT=((t=eT||{}).Service="{'Service': {'name': 'ORDER'}}",t.SLA="{'SLA': {'name': 'ORDER'}}",t.Customer="{'Customer': {'name': 'ORDER'}}",t.Location="{'Location': {'name': 'ORDER'}}",t.LocationManager="{'Location': {'Manager': {'fullName': 'ORDER'}}}",t.Supplier="{'Supplier': {'name': 'ORDER'}}",t);let eq={width:"100%",height:"100%"},eM={padding:"16px 0px",height:"calc(80vh - 22px)"},eR={fontWeight:600,marginBottom:"15px"};e.s(["f",0,e=>{let{initialFilters:t,defaultFilters:a={},filtersVisibilityModel:i,columnVisibilityModel:o={}}=e,{user:l,hasRole:s}=(0,x.f)(),d=(0,K.f)(),m=(0,g.f)(),p=d.admin.jobSetting?.jobNumberPrefix||"",f=d.admin.jobSetting?.jobNumberSuffix||"",{pathname:h}=(0,O.useRouter)(),[b,v]=(0,A.useState)(!1),[S,$]=(0,A.useState)({...t}),w=(0,eo.r)(),C=s("admin_user"),_=l.accountType===V.d.SUPPLIER,N=d.hasUserModule("finances"),T=(0,A.useMemo)(()=>(e=>{switch(e){case V.d.ADMIN:return U;case V.d.SUPPLIER:return B;default:return G}})(l.accountType),[l.accountType]),q=s("admin")&&!C||s("customer")&&(!s("customer_user")||N)||C&&N,M=s("admin")&&!C||s(["supplier_owner","supplier_manager","supplier_user"])||s("supplier_contractor")&&N||C&&N,R=s("admin")&&(!C||N),D=C&&!N,{reference:Y,pagination:en,order:er}=(0,E.f)(),ea=(0,A.useMemo)(()=>ey({filters:S,defaultFilters:a}),[S,a]),eu=(0,A.useMemo)(()=>ej(er,_),[_,er]),{data:{jobs:ec,meta:em}={jobs:[],meta:{aggregate:{totalCount:0}}},loading:ep}=(0,r.t)(T,{variables:{where:ea,...en,order:eu}}),[ef,{loading:eh}]=(0,z.f)(T),eg=async()=>{let{data:e,error:t}=await ef({variables:{where:ea,order:eu}});if(t||!e)return void m.show({content:"Error exporting work orders",severity:"error"});let n=ei(e.jobs,l.accountType,{numberPrefix:p,numberSuffix:f,omitFinancialColumnsFromExport:D}),r=e.jobs[0]?.id||"New-report",a="data:application/octet-stream,"+encodeURIComponent(W.default.unparse(n,{escapeFormulae:/^[=+@\t\r]/}));(0,ee.f)(a,`${r}-work-orders.csv`)},ex=(0,A.useCallback)(e=>{O.default.push(`/dashboard/issues/manage?id=${e.number}`)},[]),eb=(0,A.useCallback)(e=>{e?.number&&O.default.push(`/dashboard/issues/view?id=${e.number}`)},[]),ev=(0,A.useCallback)(e=>s("admin")?[{icon:"info",tooltip:"Info",onClick:()=>eb(e)},{icon:"edit",tooltip:"Edit",onClick:()=>ex(e)}]:[{icon:"info",tooltip:"Info",onClick:()=>eb(e)}],[eb,ex,s]),eI=(0,A.useMemo)(()=>[{headerName:"Job ID",field:"number",sortable:!0,flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(Z.f,{id:t.id,number:t.number,openCanvas:!0,type:t.type,numberPrefix:p,numberSuffix:f})}},{headerName:"Invoice number",field:"invoiceNumber",sortable:!0,flex:1,minWidth:100},{headerName:"Reference",field:"ref",sortable:!1,flex:1,minWidth:100},{minWidth:300,field:"tags",headerName:"Tags",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(es.f,{row:t,refetchQueries:H,entity:"Job"})}},{headerName:"Service",field:"{'Service': {'name': 'ORDER'}}",sortable:!0,flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return t.service}},{headerName:"Priority",field:"{'SLA': {'name': 'ORDER'}}",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return t.priority}},{headerName:"Customer",field:"{'Customer': {'name': 'ORDER'}}",minWidth:200,flex:1,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(el.f,{color:"secondary",href:`/dashboard/customers/view?id=${t.customer?.id}`,noWrap:!t.customer,children:t.customer?.name||"-"})}},{headerName:"Location",field:"{'Location': {'name': 'ORDER'}}",minWidth:300,flex:1,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(el.f,{color:"secondary",href:`/dashboard/properties/view?id=${t.location?.id}`,noWrap:!t.location||s(["supplier","tenant"]),children:t.location?.name||"-"})}},{minWidth:180,flex:1,field:"{'Location': {'Manager': {'fullName': 'ORDER'}}}",headerName:"Location Manager",renderCell:e=>{let{row:t}=e;return(0,n.jsx)(el.f,{noWrap:!t.location?.manager?.id,color:"secondary",href:`/dashboard/users/view?id=${t.location?.manager?.id}`,children:t.location?.manager?.fullName})}},{headerName:"Customer (NET)",field:"customerTotal",minWidth:150,sortable:!0,flex:1,renderCell:e=>{let{row:t}=e;return`\xa3${(+(t.customerNet??0)).toFixed(2)}`}},{headerName:"Amount Outstanding",field:"amountOutstanding",sortable:!0,minWidth:150,flex:1,valueFormatter:e=>`\xa3${(+(e??0)).toFixed(2)}`},{headerName:"Supplier (NET)",field:"supplierTotal",minWidth:150,sortable:!0,flex:1,renderCell:e=>{let{row:t}=e;return`\xa3${(+(t.supplierNet??0)).toFixed(2)}`}},{headerName:s("admin")?"Net Revenue":"Revenue",field:"revenue",minWidth:150,sortable:!0,flex:1,valueFormatter:e=>`\xa3${(+(e??0)).toFixed(2)}`},{headerName:"Scheduled",field:"scheduledAt",minWidth:130,flex:1},{headerName:"Created",field:"createdAt",flex:1,minWidth:100},{headerName:"Supplier",field:"{'Supplier': {'name': 'ORDER'}}",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(el.f,{color:"secondary",noWrap:!s("admin")||!t.supplier,href:`/dashboard/suppliers/view?id=${t.supplier?.id}`,children:t.supplier?.name||""})}},{headerName:"Status",field:"status",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(ed.f,{value:t.status})}},{headerName:"Actions",field:"actions",sortable:!1,minWidth:130,flex:1,renderCell:e=>{let{row:t}=e;return(0,n.jsx)(I.f,{actions:ev(t)})}}],[ev,s,p,f]),eS=(0,A.useMemo)(()=>ec.map(e=>{let t=e.scheduledAt?(0,j.default)(e.scheduledAt).format("YYYY-MM-DD"):e.timingStart?(0,j.default)(e.timingStart).format("YYYY-MM-DD"):"-";return{id:e.id,jobId:`J ${e.number} `,type:e.type,number:e.number,invoiceNumber:e.invoiceNumber||"-",amountOutstanding:e.amountOutstanding??e.amountOutstandingSupplier??0,ref:e.reference||"-",description:e.description||"-",service:e.service?.name||"-",priority:e.sla?.name||"-",location:e?.location,customerNet:e?.customerTotal,supplierNet:e?.supplierTotal,supplier:e?.supplier,tags:e.tags,onSiteTimingEnd:e.onSiteTimingEnd,jobReportTimingEnd:e.jobReportTimingEnd,quoteReturnedTimingEnd:e.quoteReturnedTimingEnd,revenue:e.revenue||0,scheduledAt:t,customer:e?.customer,createdAt:(0,j.default)(e.createdAt).format("YYYY-MM-DD"),status:e.status}}),[ec]),ew=(0,A.useCallback)(e=>{e.stopPropagation();let n=(0,et.W)({...S,customerId:t.customerId,locationId:t.locationId});O.default.push(`/dashboard/issues/manage${n}`)},[S,t]),eC=(0,A.useMemo)(()=>({ref:s([...Q.O]),"{'Service': {'name': 'ORDER'}}":s(["admin","customer"]),customerTotal:q,supplierTotal:M,revenue:R,"{'Supplier': {'name': 'ORDER'}}":s("admin"),tags:s("admin"),"{'Customer': {'name': 'ORDER'}}":h.includes("suppliers")&&s("admin"),"{'Location': {'Manager': {'fullName': 'ORDER'}}}":s(["admin","customer"]),...o,...Object.fromEntries((e=>{switch(e){case V.d.ADMIN:return[];case V.d.SUPPLIER:return["customerTotal","revenue"];default:return["supplierTotal","revenue"]}})(l.accountType).map(e=>[e,!1]))}),[o,s,h,q,R,M,l.accountType]),e_=(0,A.useMemo)(()=>F.isEqual(S,t)?{title:"No work orders",subtitleFirstLine:"You currently have no work orders set up in the system",subtitleSecondLine:"Click create work orders to get started building.",buttonText:"Create work orders",onAction:ew}:{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."},[S,ew,t]);return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(e$,{open:b,close:()=>v(!1),initialFilters:t,filterType:t.filterType,setFilters:$,filtersVisibilityModel:i}),(0,n.jsxs)(u.f,{spacing:2,sx:eq,children:[(0,n.jsxs)(u.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,n.jsx)(k.f,{variant:"contained",startIcon:(0,n.jsx)(J.default,{}),onClick:()=>v(!0),children:"Filters"}),(0,n.jsxs)(u.f,{direction:"row",spacing:2,children:[!s(["supplier","tenant"])&&(0,n.jsx)(k.f,{variant:"contained",color:"secondary",onClick:ew,children:"Create Work Order"}),!w&&(0,n.jsx)(k.f,{startIcon:!eh&&(0,n.jsx)("img",{src:"/static/icons/csv.svg"}),disabled:eh,variant:"contained",color:"success",onClick:e=>{e.stopPropagation(),eg()},children:eh?(0,n.jsx)(P.f,{size:20,color:"secondary"}):"Export"})]})]}),(0,n.jsxs)(L.f,{sx:eM,children:[(0,n.jsx)(c.f,{ml:2,variant:"h5",sx:eR,children:"Work Orders"}),(eS?.length||ep)&&(0,n.jsx)(y.s,{...Y,loading:ep,columns:eI,rows:eS,totalCount:em?.aggregate?.totalCount,columnVisibilityModel:eC,autoHeight:!1,onRowClick:e=>eb(e.row),containerHeight:"calc(100% - 52px)"}),!eS?.length&&!ep&&(0,n.jsx)(X.f,{imageSrc:"/static/icons/no_locations_found.svg",...e_})]})]})]})}],642546)},741850,(e,t,n)=>{"use strict";var r=e.r(978509);Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var a=r(e.r(421506)),i=e.r(391398);n.default=(0,a.default)((0,i.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"}),"Language")}]);