(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,465494,(t,e,i)=>{let o="/dashboard/notifications";(window.__NEXT_P=window.__NEXT_P||[]).push([o,()=>t.r(806402)]),e.hot&&e.hot.dispose(function(){window.__NEXT_P.push([o])})},795640,t=>{t.v(e=>Promise.all(["static/chunks/2_orui8n79wed.js"].map(e=>t.l(e))).then(()=>e(594366)))},890350,t=>{"use strict";var e,i,o,n=((e={}).SUPER_ADMIN="superadmin",e.ADMIN="admin",e.CUSTOMER="customer",e.SUPPLIER="supplier",e.TENANT="tenant",e),a=((i={}).VERIFIED="verified",i.UNVERIFIED="unverified",i),l=((o={}).CLEVERLY="cleverly",o.XERO="xero",o.BIDIRECTIONAL="bidirectional",o.NONE="none",o);t.s(["d",()=>n,"T",()=>a,"$",()=>l])},544005,t=>{"use strict";t.s(["f",0,(t,e)=>{let i={...t};return Object.entries(e).forEach(t=>{let[e,o]=t;void 0===i[e]&&(i[e]=o)}),i}])},693001,(t,e,i)=>{"use strict";var o=t.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=o(t.r(421506)),a=t.r(391398);i.default=(0,n.default)((0,a.jsx)("path",{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V5h14zM17.99 9l-1.41-1.42-6.59 6.59-2.58-2.57-1.42 1.41 4 3.99z"}),"CheckBoxOutlined")},891723,(t,e,i)=>{"use strict";var o=t.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=o(t.r(421506)),a=t.r(391398);i.default=(0,n.default)((0,a.jsx)("path",{d:"M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"}),"Storage")},241129,t=>{"use strict";var e=t.i(523042);t.s(["f",()=>e.f])},806402,t=>{"use strict";var e=t.i(391398),i=t.i(776204),o=t.i(432171),n=t.i(577529),a=t.i(122965),l=t.i(191788),s=t.i(411331),r=t.i(362537),d=t.i(813843),c=t.i(755548),u=t.i(115871),f=t.i(88152),h=t.i(891723),m=t.i(74633),p=t.i(740790),v=t.i(683125),x=t.i(280445),w=t.i(652148),j=t.i(422411),b=t.i(426778);b.t().shape({search:b.x().optional().nullable()});let g={search:""};var I=t.i(10945),_=t.i(706692);let $=t=>{let{open:i,close:o,setFilters:n}=t,[a,s]=(0,I.f)({key:"notification_filters",initialValue:g}),{control:r,handleSubmit:u,reset:f}=(0,j.G)({defaultValues:{...g,...a}}),h=(0,_.f)("(max-width: 600px)");return(0,l.useEffect)(()=>{let t={q:a.search?`%${a.search}%`:null};f({...g,...a}),n(e=>({...e,...t}))},[a,f,n]),(0,e.jsx)(v.f,{keepMounted:!0,open:i,onClose:o,children:(0,e.jsx)("form",{onSubmit:u(t=>{s(t),o()}),children:(0,e.jsxs)(k,{is600pxOrLess:h,children:[(0,e.jsx)(p.f,{container:!0,columnSpacing:2,rowSpacing:2,children:(0,e.jsx)(p.f,{item:!0,xs:12,children:(0,e.jsx)(j.e,{control:r,name:"search",render:t=>{let{value:i,onChange:o}=t;return(0,e.jsx)(w.f,{multiline:!0,fullWidth:!0,variant:"standard",color:"secondary",label:"Search notifications",value:i,onChange:o})}})})}),(0,e.jsxs)(d.f,{width:"100%",direction:"row",justifyContent:"flex-end",alignItems:"center",spacing:2,mt:3,children:[(0,e.jsx)(c.f,{variant:"contained",color:"danger",onClick:()=>{let t;f(t={...g}),s(t),o()},children:"Cancel"}),(0,e.jsx)(c.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})},k=(0,x.f)(f.f)(t=>{let{is600pxOrLess:e}=t;return{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:e?"100vw":"600px",height:e?"100vh":"auto",padding:"16px 27px 16px 27px",borderRadius:"8px",overflowY:"auto"}});var N=t.i(693001),C=t.i(594301),y=t.i(890350),S=t.i(159080);let T=S.f`
  query GetNotifications(
    $q: String
    $limit: Int = 50
    $offset: Int = 0
    $order: [Notification_order_by]
  ) {
    notifications: Notification(
      limit: $limit
      offset: $offset
      where: { _or: [{ title: { _ilike: $q } }, { content: { _ilike: $q } }] }
      order_by: $order
    ) {
      id
      status
      title
      content
      createdAt

      job: Job {
        id
      }

      task: Task {
        id
      }
    }
    meta: Notification_aggregate(
      where: { _or: [{ title: { _ilike: $q } }, { content: { _ilike: $q } }] }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,E=S.f`
  query GetNotifications(
    $q: String
    $limit: Int = 50
    $offset: Int = 0
    $order: [Notification_order_by]
  ) {
    notifications: Notification(
      limit: $limit
      offset: $offset
      where: { _or: [{ title: { _ilike: $q } }, { content: { _ilike: $q } }] }
      order_by: $order
    ) {
      id
      status
      title
      content
      createdAt

      job: Job {
        id
      }
    }
    meta: Notification_aggregate(
      where: { _or: [{ title: { _ilike: $q } }, { content: { _ilike: $q } }] }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,A=S.f`
  query GetNotificationById($id: Int!, $includeLocationId: Boolean!, $includeSupplierId: Boolean!) {
    notification: Notification_by_pk(id: $id) {
      id
      status
      title
      editorState
      content
      createdAt
      jobId
      taskId
      compliance: Compliance {
        id
        locationId @include(if: $includeLocationId)
        supplierId @include(if: $includeSupplierId)
      }
      jobScheduleIds

      job: Job {
        id
        number
        sla: SLA {
          id
          name
        }
      }
    }
  }
`;var M=t.i(21557),q=t.i(111341),R=t.i(241129),O=t.i(886779),D=t.i(356119),H=t.i(635657);t.i(981683);var P=t.i(104868),L=t.i(811179),B=t.i(203828);let V=t=>{let{id:i}=t,n=(0,B.useRouter)(),a=(0,s.f)(),{hasRole:r}=(0,C.f)(),d=r("admin"),c=r("customer"),{data:{notification:u}={notification:null},loading:f}=(0,o.t)(A,{variables:{id:i,includeLocationId:d||c,includeSupplierId:d}}),h=(0,H.f)(u?.job?.sla?.name),m=(0,l.useCallback)(t=>{let{jobId:i,taskId:o,jobScheduleIds:l,compliance:s}=t;i&&a.show({title:"Job details",content:(0,e.jsx)(P.f,{jobId:i,toggleShow:a.closeAll}),submit:!1,xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"40vw",md2:"40vw",lg:"40vw",lg2:"40vw"}),o&&a.show({title:"Task Details",content:(0,e.jsx)(L.DetailsTaskForm,{id:o,close:a.closeAll}),xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"100vw",lg:"90vw",lg2:"80vw"}),l&&l?.length>0&&n.push(`/dashboard/scheduledjob?scheduledTab=calendar&viewTab=items&jobScheduleIds=${l.join(",")}`),s?.id&&(s.locationId&&(a.closeAll(),n.push(`/dashboard/properties/view?id=${s.locationId}&tab=compliance`)),s.supplierId&&(a.closeAll(),n.push(`/dashboard/suppliers/view?id=${s.supplierId}&tab=compliance`)))},[a,n]);return f?(0,e.jsx)(O.f,{width:"100%",children:(0,e.jsx)(R.f,{variant:"rounded",height:"160px"})}):u?(0,e.jsx)(O.f,{width:"100%",children:(0,e.jsx)(q.f,{fullWidth:!0,title:u.title||"",editorState:u.editorState,color:h,onOpen:()=>m(u),notificationId:u.id})}):(0,e.jsx)(O.f,{width:"100%",children:(0,e.jsx)(D.f,{variant:"h6",children:"Notification not found"})})},z=()=>{let{user:t}=(0,C.f)(),p=(0,M.f)(),{reference:v,pagination:x,order:w}=(0,a.f)(),[j,b]=(0,l.useState)(!1),[g,I]=(0,l.useState)({q:null}),_=(0,s.f)(),{loading:k,data:{notifications:S,meta:A}={notifications:[],meta:{aggregate:{totalCount:0}}},refetch:q}=(0,o.t)(t.accountType===y.d.ADMIN?T:E,{variables:{...g,order:w,...x}}),[R]=(0,i.f)(n.Z,{refetchQueries:["GetNotifications"]}),[O]=(0,i.f)(n.B,{refetchQueries:["GetNotifications"],onCompleted:()=>{p.show({content:"All notifications marked as read",severity:"success"})},onError:()=>{p.show({content:"Failed to mark all notifications as read",severity:"error"})}}),D=(0,l.useMemo)(()=>S.map(t=>({id:t.id,status:t.status,title:t.title,content:t.content,date:(0,r.default)(t.createdAt).format("YYYY-MM-DD HH:mm"),jobId:t.job?.id,taskId:t.task?.id})),[S]),H=(0,l.useMemo)(()=>[{sortable:!1,field:"title",headerName:"Title",flex:1,minWidth:180,renderCell:t=>{let{row:i}=t;return"unread"===i.status?(0,e.jsx)("strong",{children:i.title}):(0,e.jsx)("span",{children:i.title})}},{sortable:!1,field:"content",headerName:"Content",flex:1,minWidth:180,renderCell:t=>{let{row:i}=t;return(0,e.jsx)("span",{children:i.content})}},{sortable:!1,field:"date",headerName:"Date",minWidth:180}],[]),P=(0,l.useCallback)(t=>{let{row:i}=t;"unread"===i.status&&R({variables:{id:i.id,changes:{status:"read"}}}).then(()=>{q()}),_.show({title:"Notification",content:(0,e.jsx)(V,{id:i.id}),submit:!1,xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"80vw",md2:"80vw",lg:"80vw",lg2:"80vw"})},[R,_,q]),L=(0,l.useCallback)(()=>{O({variables:{userId:t.id,accountId:t.accountId}}).then(()=>{q()})},[O,q,t.id,t.accountId]);return(0,e.jsxs)(d.f,{width:"100%",spacing:2,children:[(0,e.jsxs)(d.f,{direction:"row",justifyContent:"space-between",children:[(0,e.jsx)(c.f,{variant:"contained",startIcon:(0,e.jsx)(h.default,{}),onClick:()=>b(!0),children:"Filters"}),(0,e.jsx)(c.f,{variant:"contained",color:"danger",startIcon:(0,e.jsx)(N.default,{}),onClick:L,children:"Mark all as read"}),(0,e.jsx)($,{open:j,close:()=>b(!1),setFilters:I})]}),(0,e.jsxs)(f.f,{sx:{paddingTop:"16px",paddingBottom:"16px",height:"calc(100vh - 120px)"},children:[!!D?.length&&(0,e.jsx)(d.f,{direction:"row",justifyContent:"space-between",children:(0,e.jsx)(u.f,{ml:2,variant:"h5",sx:{fontWeight:600},children:"Notifications"})}),(0,e.jsx)(m.s,{...v,history:!0,autoHeight:!1,loading:k,columns:H,rows:D,totalCount:A.aggregate.totalCount,onRowClick:P,containerHeight:"calc(100% - 40px)"})]})]})};var F=t.i(293965);let G=()=>(0,e.jsx)(z,{});G.getLayout=t=>(0,e.jsx)(F.f,{children:t}),t.s(["default",0,G],806402)}]);