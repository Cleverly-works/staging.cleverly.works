(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,636267,(e,t,a)=>{let r="/dashboard/issues";(window.__NEXT_P=window.__NEXT_P||[]).push([r,()=>e.r(364025)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([r])})},364025,e=>{"use strict";var t,a=e.i(391398),r=e.i(203828),n=e.i(191788),i=e.i(877341),o=e.i(738251),l=e.i(88152),s=e.i(813843),d=e.i(115871),u=e.i(472552),c=e.i(498681),m=e.i(594301),p=e.i(65295),f=e.i(97969);let b=e=>{let{data:t,isCSV:a,isAdmin:r,isCustomer:n,isSupplier:i}=e;return t.map(e=>{let t,o,l,s,d=e.manager?`${e.manager.nameFirst} ${e.manager.nameLast}`:"Unassigned",u=a&&e?.supplierOffers.length>0?e?.supplierOffers[0].supplier?.name:null,c=e.job||{},m=e.sublocation?.name||c.sublocation?.name||"-",b=(0,f.w)(e),h=a?(0,f.T)(e?.tags,b):e?.tags;return{id:e.id,type:e.type,number:e.number,invoiceNumber:e.invoiceNumber,sublocation:m,creator:e.timings?.[0]?.user?.fullName,propertyId:e.location?.id,managerId:e.manager?.id,...(r||n)&&{customerId:e.customer?.id},priority:e.sla?.name||"-",...(r||i)&&{supplierId:e.supplier?e.supplier.id:""},service:e.service?.name||"-",description:e.shortJobDesc?.[0]?.taxonomy.name||"-",manager:d,location:e.location?.name||"-",...(r||n)&&{customer:e.customer?.name||"-"},...(r||n)&&{customerManager:e.customer?.manager?.fullName||"-"},locationManager:e.location?.manager?.fullName||"-",...!a&&{customerManagerId:e.customer?.manager?.id},...!a&&{locationManagerId:e.location?.manager?.id},...(r||i)&&{supplier:e.supplier?e.supplier.name:"-"},...(r||i)&&{supplierUser:e.supplierUser?e.supplierUser.fullName:"-"},scheduleDate:e.scheduledAt?(0,p.f)(e.scheduledAt,!0):e.timingStart?(0,p.f)(e.timingStart,!0):"-",...!a&&{issueReported:e.issueReportedDescription??c.issueReportedDescription??"-",reference:e.reference??c.reference??"-",referenceSupplier:e.referenceSupplier??c.referenceSupplier??"-"},...!a&&r&&(t=e.assets??c.assets,o=e.report??c.report,l=c.id??e.id,s=(e.childJobs??c.childJobs)?.some(t=>t.id!==l&&t.id!==e.parentId),{jobTotalCustomer:e.customerVatTotal??c.customerVatTotal,jobTotalNetCustomer:e.customerTotal??c.customerTotal,jobTotalSupplier:e.supplierVatTotal??c.supplierVatTotal,jobTotalNetSupplier:e.supplierTotal??c.supplierTotal,assets:t?.length?t.map(e=>e.asset?.name).filter(Boolean).join(", "):"-",jobReport:o?.completion?{jobId:(e.report?e:c).id??e.id,completion:o.completion}:null,parentChild:[...s?["Parent"]:[],...e.parentId?["Child"]:[]].join(" & ")||null,parentJob:e.parentJob?{id:e.parentJob.id,number:e.parentJob.number,type:e.parentJob.type}:null,jobValidated:e.validatedAt??c.validatedAt?"Yes":"No",supplierInvoiceUploaded:(e.supplierInvoiceMedia??c.supplierInvoiceMedia)?.length?"Yes":"No"}),tags:h,parentJobType:b?.parentJobType??null,parentJobNumber:b?.parentJobNumber??null,onSiteTimingEnd:e.onSiteTimingEnd,jobReportTimingEnd:e.jobReportTimingEnd,quoteReturnedTimingEnd:e.quoteReturnedTimingEnd,date:(0,p.f)(e.createdAt),status:e?.job?e.job?.status:e.status,offerTo:r?u:"",actions:""}})};var h=e.i(60903),g=e.i(951510),y=e.i(948574),I=e.i(432171);let x=[],_=[];var S=e.i(755548),j=e.i(799083),v=e.i(152078),C=e.i(683125),w=e.i(652148),$=e.i(587369),T=e.i(422411),N=e.i(827010),R=e.i(851123),M=e.i(514707),J=e.i(824451),q=e.i(722394),A=e.i(655477),D=e.i(362537),O=e.i(413452);let E=[{label:"Parent",value:"parent"},{label:"Child",value:"child"}],F=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],L=e=>{let{open:t=!1,setOpen:l,initialFilters:d,filterForm:u,setFilterForm:c,filtersVisibilityModel:p={}}=e,{user:f}=(0,m.f)(),{query:b}=(0,r.useRouter)(),h=(0,$.f)("(max-width: 400px)"),{control:y,handleSubmit:I,register:x,reset:_,watch:C}=(0,T.G)({defaultValues:{showCanceled:!1,...u}}),M=C("locationId"),[q,L]=(0,n.useState)(""),[V,B]=(0,n.useState)(""),[H,G]=(0,n.useState)(""),[z,Y]=(0,n.useState)(""),[K,Q]=(0,n.useState)(""),[X,Z]=(0,n.useState)(""),[ee,et]=(0,n.useState)(""),[ea,er]=(0,n.useState)(""),[en,{loading:ei,data:{items:eo}={items:[]}}]=(0,i.f)(N.Q,{variables:{accountId:f.accountId,limit:50,offset:0,q:""!==q?`%${q}%`:null}}),[el,{loading:es,data:{items:ed}={items:[]}}]=(0,i.f)(N.k,{variables:{adminId:f.adminId,subtype:"reactive",limit:50,offset:0,q:""!==V?`%${V}%`:null}}),[eu,{loading:ec,data:{items:em}={items:[]}}]=(0,i.f)(N.r,{variables:{limit:50,offset:0,q:""!==H?`%${H}%`:null}}),[ep,{loading:ef,data:{items:eb}={items:[]}}]=(0,i.f)(R.j,{variables:{where:{name:{_ilike:""!==z?`%${z}%`:null},status:{_eq:"active"},Account_Locations:{accountId:{_eq:d.customerId}}},limit:50,offset:0}}),[eh,{loading:eg,data:{items:ey}={items:[]}}]=(0,i.f)(N.j,{variables:{locationId:M?.value,limit:50,offset:0,q:""!==K?`%${K}%`:null}}),[eI,{loading:ex,data:{items:e_}={items:[]}}]=(0,i.f)(N.U,{variables:{where:{type:{_eq:"supplier"},name:{_ilike:""!==X?`%${X}%`:null}},limit:50,offset:0}}),[eS,{data:{items:ej}={items:[]},loading:ev}]=(0,i.f)(N.O,{variables:{accountId:f.accountId,limit:50,offset:0,q:""!==ee?`%${ee}%`:null}}),[eC,{data:{items:ew}={items:[]},loading:e$}]=(0,i.f)(N.Q,{variables:{accountId:f.adminId,limit:50,offset:0,q:""!==ea?`%${ea}%`:null}}),eT=(0,O.f)(p);return(0,a.jsx)(k,{keepMounted:!0,open:t,onClose:()=>l(!1),sx:W.modal,children:(0,a.jsx)("form",{onSubmit:I(e=>{c(e),l(!1)}),children:(0,a.jsx)(U,{children:(0,a.jsxs)(s.f,{direction:"row",flexWrap:"wrap",justifyContent:"space-between",children:[(0,a.jsx)(w.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",inputRef:x}),eT("status")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"status",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||[],onChange:(e,t)=>r(t),multiple:!0,limitTags:1,label:"Select status",color:"secondary",variant:"standard",options:(0,g.D)(b.show)})}})}),eT("parentChild")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"parentChild",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||[],onChange:(e,t)=>r(t),multiple:!0,limitTags:1,label:"Parent/Child",color:"secondary",variant:"standard",options:E})}})}),eT("jobValidated")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"jobValidated",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Job validated",color:"secondary",variant:"standard",options:F})}})}),eT("supplierInvoiceUploaded")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"supplierInvoiceUploaded",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Supplier invoice uploaded",color:"secondary",variant:"standard",options:F})}})}),eT("user")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"userId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Select user",color:"secondary",variant:"standard",loading:ei,onOpen:()=>en(),options:eo,onSearchChange:L})}})}),eT("tags")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(A.f,{control:y})}),eT("customer")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"customerId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Select customer",color:"secondary",variant:"standard",loading:ec,onOpen:()=>eu(),options:em,onSearchChange:G})}})}),eT("location")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"locationId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Select location",color:"secondary",variant:"standard",loading:ef,onOpen:()=>ep(),options:eb,onSearchChange:Y})}})}),eT("supplier")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"supplierId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Select supplier",color:"secondary",variant:"standard",loading:ex,onOpen:()=>eI(),options:e_,onSearchChange:Z})}})}),eT("sla")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"slaId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{multiple:!0,limitTags:1,value:t||[],onChange:(e,t)=>r(t),label:"Select priority",color:"secondary",variant:"standard",loading:es,onOpen:()=>el(),options:ed,onSearchChange:B})}})}),M&&eT("sublocation")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"sublocationId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),label:"Select sublocation",color:"secondary",variant:"standard",loading:eg,onOpen:()=>eh(),options:ey,onSearchChange:Q})}})}),(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"startDate",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(P,{value:t?(0,D.default)(t):null,onChange:r,label:"Start date",slotProps:{textField:{color:"secondary",variant:"standard"}}})}})}),(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"endDate",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(P,{value:t?(0,D.default)(t):null,onChange:r,label:"End date",slotProps:{textField:{color:"secondary",variant:"standard"}}})}})}),eT("customerManager")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"customerManager",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),loading:ev,options:ej,onSearchChange:et,onOpen:()=>eS(),textFieldProps:{color:"secondary",variant:"standard",label:"Select account manager"}})}})}),eT("locationManager")&&(0,a.jsx)(o.f,{sx:W.inputContainer(h),children:(0,a.jsx)(T.e,{name:"locationManager",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(J.f,{value:t||null,onChange:(e,t)=>r(t),loading:e$,options:ew,onSearchChange:er,onOpen:()=>eC(),color:"secondary",variant:"standard",label:"Select location manager"})}})}),eT("assignedToMe")&&(0,a.jsx)(o.f,{sx:W.checkboxContainer(h),children:(0,a.jsx)(T.e,{name:"managerId",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(v.f,{control:(0,a.jsx)(j.f,{color:"secondary",checked:t,onChange:e=>r(e.target.checked)}),label:"Assigned to me"})}})}),(0,a.jsx)(o.f,{sx:W.checkboxContainer(h),children:(0,a.jsx)(T.e,{name:"showCanceled",control:y,render:e=>{let{value:t,onChange:r}=e;return(0,a.jsx)(v.f,{control:(0,a.jsx)(j.f,{color:"secondary",checked:t,onChange:e=>r(e.target.checked)}),label:"Include canceled jobs"})}})}),(0,a.jsxs)(s.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:W.bottomButtons,children:[(0,a.jsx)(S.f,{variant:"contained",color:"danger",onClick:()=>{let e;c(e={showCanceled:!1,...d}),_(e),l(!1)},children:"Cancel"}),(0,a.jsx)(S.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})})},W={modal:{width:"40%"},inputContainer:e=>({width:e?"100%":"50%",...e?{padding:"10px 0px"}:{padding:"10px"}}),checkboxContainer:e=>({width:e?"100%":"50%",...e?{padding:"10px 0px"}:{padding:"10px"}}),bottomButtons:{marginTop:"20px"}},k=(0,M.f)(C.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"})),U=(0,M.f)(l.f)(()=>({padding:"24px",maxWidth:"700px",maxHeight:"100vh",overflowY:"scroll"})),P=(0,M.f)(q.f)(()=>({"&.MuiFormControl-root.MuiTextField-root":{width:"100%"}}));var V=e.i(159080),B=e.i(284661),H=e.i(987123),G=e.i(39059);let z=V.f`
  query GetDashboardList(
    $where: dashboard_home_details_bool_exp!
    $countWhere: dashboard_home_details_bool_exp!
    $withTableExtras: Boolean = false
    $withFinances: Boolean = false
    $withSupplierReference: Boolean = false
    $accountId: Int
    $locationId: Int
    $managerId: Int
    $customerManagerId: Int
    $locationManagerId: Int
    $adminId: Int
    $asAt: timestamptz
    $jobHoldReasonId: Int
    $limit: Int
    $monthStart: timestamptz
    $offset: Int
    $orderBy: [dashboard_home_details_order_by!]
    $tileName: String
    $dayStart: timestamptz
    $userId: Int
    $yearStart: timestamptz
  ) {
    jobs: getDashboard_HomeTile_Details(
      args: {
        accountId: $accountId
        adminId: $adminId
        asAt: $asAt
        jobHoldReasonId: $jobHoldReasonId
        monthStart: $monthStart
        tileName: $tileName
        dayStart: $dayStart
        userId: $userId
        yearStart: $yearStart
        locationId: $locationId
        managerId: $managerId
        customerManagerId: $customerManagerId
        locationManagerId: $locationManagerId
      }
      where: $where
      order_by: $orderBy
      limit: $limit
      offset: $offset
    ) {
      Assets(where: { entity: { _eq: "Job" } }) {
        id
        assetId
        __typename
      }
      admin: Admin {
        id
        name
        __typename
      }
      customer: Customer {
        ...AccountFields
        manager: Manager {
          id
          fullName
        }
        __typename
      }
      location: Location {
        id
        name
        manager: Manager {
          ...UserFields
          __typename
        }
        __typename
      }
      job: Job {
        id
        status
        issueReportedDescription
        reference
        referenceSupplier @include(if: $withSupplierReference)
        validatedAt: statusData(path: "validated")
        supplierInvoiceMedia: Media(
          where: { entity: { _eq: "Job" }, Medium: { category: { _eq: "invoice" } } }
          limit: 1
        ) @include(if: $withTableExtras) {
          id
        }
        customerTotal: customerFinances(path: "amountInfo.total") @include(if: $withFinances)
        supplierTotal: supplierFinances(path: "amountInfo.total") @include(if: $withFinances)
        customerVatTotal: customerFinances(path: "amountInfo.vatTotal") @include(if: $withFinances)
        supplierVatTotal: supplierFinances(path: "amountInfo.vatTotal") @include(if: $withFinances)
        sublocation: Sublocation {
          id
          name
        }
        assets: Assets(where: { entity: { _eq: "Job" } }) @include(if: $withTableExtras) {
          id
          asset: Asset {
            id
            name
          }
        }
        report: JobReport @include(if: $withTableExtras) {
          id
          completion
        }
        childJobs: Jobs(limit: 2) @include(if: $withTableExtras) {
          id
        }
      }
      manager: Manager {
        ...UserFields
        __typename
      }
      service: Service {
        id
        name
        __typename
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
          __typename
        }
        __typename
      }
      parentId
      parentJob: ParentJob {
        id
        type
        number
      }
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
      sla: SLA {
        id
        name
        __typename
      }
      supplier: Supplier {
        ...AccountFields
        __typename
      }
      supplierOffers: SupplierOffers {
        status
        supplier: Supplier {
          ...AccountFields
          __typename
        }
        __typename
      }
      timings: JobTimings(order_by: { createdAt: asc }) {
        id
        status
        createdAt
        user: User {
          ...UserFields
          __typename
        }
        __typename
      }
      id: jobId
      number
      # location
      priority
      scheduledAt
      assignedTo
      jobHoldReason
      locationId
      managerId
      description
      customerName
      customerId
      reference
      serviceName
      status
      supplierId
      supplierName
      timingStart
      type
      quoteNumber
      quoteDue
      createdAt
    }
    meta: getDashboard_HomeTile_Details_aggregate(
      args: {
        accountId: $accountId
        adminId: $adminId
        asAt: $asAt
        jobHoldReasonId: $jobHoldReasonId
        monthStart: $monthStart
        tileName: $tileName
        dayStart: $dayStart
        userId: $userId
        yearStart: $yearStart
        locationId: $locationId
        managerId: $managerId
        customerManagerId: $customerManagerId
        locationManagerId: $locationManagerId
      }
      where: $countWhere
    ) {
      aggregate {
        totalCount: count
        __typename
      }
      __typename
    }
  }
  ${B.f}
  ${H.a}
  ${G.V}
`,Y=V.f`
  query GetJobIds($where: Job_bool_exp!, $limit: Int, $offset: Int, $orderBy: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $orderBy) {
      id
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,K=V.f`
  fragment SupplierJobListFields on Job {
    id
    type
    number
    status
    scheduledAt
    timingStart
    createdAt
    invoiceNumber
    description
    referenceSupplier

    customer: Customer {
      id
      type
      name
      status
      vatId
    }
    location: Location {
      id
      name
    }
    sublocation: Sublocation {
      id
      name
    }
    manager: Manager {
      id
      nameFirst
      nameLast
    }
    service: Service {
      id
      name
    }
    shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
      taxonomy: Taxonomy {
        name
      }
    }
    sla: SLA {
      name
    }
    supplier: Supplier {
      id
      name
    }
    supplierUser: SupplierUser {
      id
      fullName
    }
    supplierOffers: SupplierOffers {
      supplier: Supplier {
        id
        name
      }
    }
    timings: JobTimings(order_by: { createdAt: asc }) {
      user: User {
        fullName
      }
    }
  }
`,Q=V.f`
  query GetJobs($ids: [Int!]!) {
    jobs: Job(where: { id: { _in: $ids } }) {
      ...SupplierJobListFields
    }
  }
  ${K}
`,X=V.f`
  query GetJobs($where: Job_bool_exp!, $limit: Int, $offset: Int, $orderBy: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $orderBy) {
      ...SupplierJobListFields
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
  ${K}
`,Z=V.f`
  fragment CustomerJobListFields on Job {
    id
    type
    number
    status
    scheduledAt
    timingStart
    createdAt
    invoiceNumber
    description
    reference

    customer: Customer {
      id
      type
      name
      status
      vatId
      manager: Manager {
        id
        fullName
      }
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
    manager: Manager {
      id
      nameFirst
      nameLast
    }
    service: Service {
      id
      name
    }
    shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
      taxonomy: Taxonomy {
        name
      }
    }
    sla: SLA {
      name
    }
    supplier: Supplier {
      id
      name
    }
    supplierOffers: SupplierOffers {
      supplier: Supplier {
        id
        name
      }
    }
    timings: JobTimings(order_by: { createdAt: asc }) {
      user: User {
        fullName
      }
    }
  }
`,ee=V.f`
  query GetJobs($ids: [Int!]!) {
    jobs: Job(where: { id: { _in: $ids } }) {
      ...CustomerJobListFields
    }
  }
  ${Z}
`,et=V.f`
  query GetJobs($where: Job_bool_exp!, $limit: Int, $offset: Int, $orderBy: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $orderBy) {
      ...CustomerJobListFields
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
  ${Z}
`,ea=V.f`
  fragment AdminJobListFields on Job {
    id
    type
    number
    status
    scheduledAt
    timingStart
    createdAt
    onSiteTimingEnd
    jobReportTimingEnd
    quoteReturnedTimingEnd
    parentId
    description
    issueReportedDescription
    reference
    referenceSupplier

    customerTotal: customerFinances(path: "amountInfo.total") @include(if: $withFinances)
    supplierTotal: supplierFinances(path: "amountInfo.total") @include(if: $withFinances)
    customerVatTotal: customerFinances(path: "amountInfo.vatTotal") @include(if: $withFinances)
    supplierVatTotal: supplierFinances(path: "amountInfo.vatTotal") @include(if: $withFinances)

    assets: Assets(where: { entity: { _eq: "Job" } }) @include(if: $withTableExtras) {
      id
      asset: Asset {
        id
        name
      }
    }
    report: JobReport @include(if: $withTableExtras) {
      id
      completion
    }
    parentJob: ParentJob {
      id
      type
      number
    }
    childJobs: Jobs(limit: 2) @include(if: $withTableExtras) {
      id
    }
    validatedAt: statusData(path: "validated")
    supplierInvoiceMedia: Media(
      where: { entity: { _eq: "Job" }, Medium: { category: { _eq: "invoice" } } }
      limit: 1
    ) @include(if: $withTableExtras) {
      id
    }
    tags: Taxonomy(
      where: {
        entity: { _eq: "Job" }
        Taxonomy: { _and: [{ status: { _eq: "active" } }, { type: { _eq: "tags" } }] }
      }
    ) {
      id
      createdAt
      meta
      tag: Taxonomy {
        id
        name
        meta
        type
      }
    }
    invoiceNumber
    customer: Customer {
      id
      type
      name
      status
      vatId

      manager: Manager {
        id
        fullName
      }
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
    manager: Manager {
      id
      nameFirst
      nameLast
    }
    service: Service {
      id
      name
    }
    shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
      taxonomy: Taxonomy {
        name
      }
    }
    sla: SLA {
      name
    }
    supplier: Supplier {
      id
      name
    }
    supplierOffers: SupplierOffers {
      supplier: Supplier {
        id
        name
      }
    }
    timings: JobTimings(order_by: { createdAt: asc }) {
      user: User {
        fullName
      }
    }
  }
`,er=V.f`
  query GetJobs($ids: [Int!]!, $withTableExtras: Boolean = false, $withFinances: Boolean = false) {
    jobs: Job(where: { id: { _in: $ids } }) {
      ...AdminJobListFields
    }
  }
  ${ea}
`,en=V.f`
  query GetJobs(
    $where: Job_bool_exp!
    $limit: Int
    $offset: Int
    $orderBy: [Job_order_by!]
    $withTableExtras: Boolean = false
    $withFinances: Boolean = false
  ) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $orderBy) {
      ...AdminJobListFields
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
  ${ea}
`;var ei=e.i(668056),eo=e.i(247300);let el=e=>null==e||Array.isArray(e)?e:[e],es=(e,t)=>t.map(t=>{let a;return a={_ilike:e},t.split(".").reduceRight((e,t)=>({[t]:e}),a)}),ed=(e,t)=>({_or:es(e,["reference","title","number","description",...t,"Location.name","Taxonomy.Taxonomy.name","invoiceNumber"])}),eu=e=>[{supplierId:{_eq:e}},{SupplierOffers:{Supplier:{id:{_eq:e}}}}],ec=e=>{let{startDate:t,endDate:a}=e;return{_or:[{_and:[{timingStart:{_gte:t}},{timingStart:{_lte:a}}]},{_and:[{scheduledAt:{_gte:t}},{scheduledAt:{_lte:a}}]}]}},em=e=>e?.length?{Taxonomy:{_and:[{entity:{_eq:"Job"}},{Taxonomy:{status:{_eq:"active"},_and:[{id:{_in:e.map(Number)}},{type:{_eq:"tags"}}]}}]}}:{},ep=(e,t)=>t?{Job:e}:e,ef=function(e){let{throughJob:t=!1}=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=[...e?.includes("parent")?[ep({Jobs:{}},t)]:[],...e?.includes("child")?[{parentId:{_is_null:!1}}]:[]];return a.length?[{_or:a}]:[]},eb={statusData:{_has_key:"validated"}},eh={Media:{entity:{_eq:"Job"},Medium:{category:{_eq:"invoice"}}}},eg=(e,t,a)=>{let r=ep(e,a);return"yes"===t?[r]:"no"===t?[{_not:r}]:[]},ey=function(e){let{jobValidated:t,supplierInvoiceUploaded:a}=e,{throughJob:r=!1}=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return[...eg(eb,t,r),...eg(eh,a,r)]},eI=e=>{let{status:t,excludeStatus:a}=e;return{_in:el(t),_nin:el(a)}},ex=e=>({_and:[ed(e.q,["Supplier.name","SupplierUser.email"]),ec(e)],status:eI(e),type:{_in:el(e.type)},customerUserId:{_eq:e.userId},locationId:{_eq:e.locationId},Location:{managerId:{_eq:e.locationManagerId}},slaId:{_in:el(e.slaId)}}),e_=e=>({_and:[{_or:[{number:{_eq:e.number}},...es(e.q,["reference","description","customerName","serviceName","assignedTo","supplierName","location","number"])]},ec(e),...ef(e.parentChild,{throughJob:!0}),...ey(e,{throughJob:!0})],...em(e.tags),status:eI(e),slaId:{_in:el(e.slaId)},customerId:{_eq:e.customerId},locationId:{_eq:e.locationId},managerId:{_eq:e.managerId}});var eS=e.i(890350);let ej=(e,t)=>(0,eo.f)("filter-form-work-orders",e,t),ev=(e,t)=>{var a;return{ids:{query:Y,variables:{...t,orderBy:[...Array.isArray(a=t.orderBy)?a:a?[a]:[],{id:"desc"}]}},rows:{query:e.rows,variables:{withTableExtras:t.withTableExtras,withFinances:t.withFinances}},csv:{query:e.list,variables:{...t,withTableExtras:!1,withFinances:!1}}}},eC=e=>Array.isArray(e)?e[0]:e;var ew=e.i(529422),e$=e.i(624841),eT=e.i(74633),eN=e.i(239964),eR=e.i(93198),eM=e.i(889231),eJ=e.i(360364),eq=e.i(218659),eA=e.i(122965),eD=e.i(10945),eO=e.i(21557),eE=e.i(600744),eF=e.i(444158),eL=e.i(300052),eW=e.i(793391),ek=e.i(60450),eU=e.i(772937),eP=e.i(284699),eV=e.i(190871),eB=e.i(48534),eH=e.i(879436);let eG="/dashboard/issues/";var ez=((t=ez||{}).SLA="{'SLA': {'name': 'ORDER'}}",t.Service="{'Service': {'name': 'ORDER'}}",t.Manager="{'Manager': {'nameFirst': 'ORDER'}}",t.Customer="{'Customer': {'name': 'ORDER'}}",t.Location="{'Location': {'name': 'ORDER'}}",t.LocationManager="{'Location': {'Manager': {'fullName': 'ORDER'}}}",t.CustomerManager="{'Customer': {'Manager': {'fullName': 'ORDER'}}}",t.Supplier="{'Supplier': {'name': 'ORDER'}}",t.Scheduled="[{'scheduledAt': 'ORDER'}, {'timingStart': 'ORDER'}]",t.Sublocation="{'Sublocation': {'name': 'ORDER'}}",t);let eY=e=>{let{initialFilters:t={},type:p="reactive",title:f="",subtitle:S=""}=e,j=(0,c.f)(),{hasRole:v,user:C}=(0,m.f)(),{query:w}=(0,r.useRouter)(),$=!("tileName"in w),T=(0,eO.f)(),[N,R]=(0,eD.f)({key:ej(t.filterType,w),initialValue:{showCanceled:!1},storageType:"sessionStorage"}),M=(0,n.useMemo)(()=>({...t,...((e,t)=>{let{userId:a,initialFilters:r}=t,n="string"==typeof e.q&&e.q?e.q:null,i=n&&/^\d+$/.test(n)&&Number.isFinite(Number(n))?Number(n):null,o=(0,ei.o)(e.status)??[],l={customerId:(0,ei._)(e.customerId),endDate:e.endDate??null,startDate:e.startDate??null,slaId:(0,ei.o)(e.slaId),locationId:(0,ei._)(e.locationId),sublocationId:(0,ei._)(e.sublocationId),managerId:e.managerId?a:null,tags:(0,ei.o)(e.tags),parentChild:(0,ei.o)(e.parentChild),jobValidated:(0,ei._)(e.jobValidated),supplierInvoiceUploaded:(0,ei._)(e.supplierInvoiceUploaded),status:o,supplierId:(0,ei._)(e.supplierId),userId:(0,ei._)(e.userId),customerManagerId:(0,ei._)(e.customerManager),locationManagerId:(0,ei._)(e.locationManager),showCanceled:!!e.showCanceled,q:n?`%${n}%`:null,isChangedStatusSelect:o.length>0};return"id"in r&&(l.id=i),"meta"in r&&(l.meta=null!==i?{invoiceNumbers:[n]}:null),"jobNumber"in r&&(l.jobNumber=null!==i?String(n):null,l.invoiceNumber=i),l})(N,{userId:C.id,initialFilters:t})}),[N,t,C.id]),[J,q]=(0,n.useState)(!1),[A,O]=(0,n.useState)(!1),E=j.admin?.jobSetting?.jobNumberPrefix,F=j.admin?.jobSetting?.jobNumberSuffix,W=(0,eR.r)(),k=v("admin"),U=v("customer"),P=v("tenant"),V=v("supplier"),B=v([...y.O]),H=v([...y.I]),G=v("admin_user")&&!j.hasUserModule("finances"),Y=k&&!G,K=!("ppm"===p||U||V),Z=!v("supplier_contractor")&&!v("admin_user")||j.hasUserModule("finances"),ea={status:!0,user:v(["supplier_owner","supplier_manager","supplier_user",...y.z])||Z,tags:k,customer:!t.customerId&&k,location:v(["admin","customer"]),supplier:k,sla:w?.type!=="ppm",sublocation:k,customerManager:v([...y.f]),locationManager:v([...y.f,...y.G]),assignedToMe:!t.noAssignToMeFilter&&v([...y.f,...y.z,...y.Q]),parentChild:k,jobValidated:k,supplierInvoiceUploaded:k},{reference:eo,pagination:es,order:ep}=(0,eA.f)({initialSort:[{item:"createdAt",order:"desc"}],options:{orderType:"nulls_last"}}),{ids:eb,rows:eh,csv:eg}=(e=>{let{variables:t,user:a,queryParams:r,hasRole:n}=e,i=r.hasOwnProperty("tileName");if(!t.isChangedStatusSelect)switch(r.show){case"offered":t.status=["offered"];break;case"current":t.status=["offered","completed","reportSent","invoiceSent","customerPaid","supplierPaid","closed","raised","paused","continued","accepted","onMyWay","inProgress","pending","onHold"];break;case"openJobs":t.status=["raised","pending"];break;case"raised":t.status=["raised"];break;case"pending":t.status=["pending"];break;case"past":t.status=["completed","inDispute","disputeResolved","reportSent","invoiceSent","customerPaid","supplierPaid","closed"];break;default:t.status=r.show}let{limit:o,offset:l,orderBy:s,q:d,status:u,showCanceled:c,startDate:m,endDate:p,type:f,userId:b,managerId:h,locationManagerId:g,locationId:y,todayStart:I}=t,x=c?null:["canceled"];if(i){let e=b||Number(eC(r.userId)),i=Number(eC(r.accountId));n(["customer","supplier"])&&(e=a.id,i=a.accountId);let o={...t,excludeStatus:x,locationId:y||eC(r.locationId),managerId:h||eC(r.managerId),customerManagerId:Number(eC(r.customerManagerId)),locationManagerId:g||Number(eC(r.locationManagerId)),accountId:i,adminId:a.adminId,tileName:eC(r.tileName),dayStart:I,type:eC(r.type)||f,userId:e},l={...o,...{where:{...e_(o),_or:eu(o.supplierId)},countWhere:{...e_(o),supplierId:{_eq:o.supplierId}}}};return{rows:{query:z,variables:l},csv:{query:z,variables:{...l,withTableExtras:!1,withFinances:!1}}}}switch(a.accountType){case eS.d.SUPPLIER:{let e={...t,excludeStatus:x,userId:b||h};return ev({rows:Q,list:X},{...e,where:{_and:[ed(e.q,["Customer.name","CustomerUser.email"]),ec(e)],status:eI(e),type:{_eq:e.type},slaId:{_in:el(e.slaId)},_or:[{supplierUserId:{_eq:e.userId}},{JobOperatives:{userId:{_eq:e.userId}}}]}})}case eS.d.CUSTOMER:{let e={...t,excludeStatus:x,userId:b||h};return ev({rows:ee,list:et},{...e,where:ex(e)})}case eS.d.TENANT:{let e={limit:o,offset:l,orderBy:s,q:d,status:u,excludeStatus:x,type:f,startDate:m,endDate:p};return ev({rows:ee,list:et},{...e,where:ex(e)})}default:{let e={...t,excludeStatus:x,managerId:b||h};return ev({rows:er,list:en},{...e,where:{_and:[ed(e.q,["Customer.name","CustomerUser.email","Supplier.name","SupplierUser.email"]),ec(e),...ef(e.parentChild),...ey(e)],...em(e.tags),assetId:{_eq:e.assetId},status:eI(e),type:{_in:el(e.type)},slaId:{_in:el(e.slaId)},customerId:{_eq:e.customerId},locationId:{_eq:e.locationId},sublocationId:{_eq:e.sublocationId},managerId:{_eq:e.managerId},Customer:{managerId:{_eq:e.customerManagerId}},Location:{managerId:{_eq:e.locationManagerId}},paid:{_eq:e.paid},_or:eu(e.supplierId)}})}}})({variables:{assetId:null,...M,showCanceled:M.showCanceled??!1,monthStart:(0,D.default)(w.asAt).startOf("month"),todayEnd:(0,D.default)(w.asAt).endOf("day"),todayStart:(0,D.default)(w.asAt).startOf("day"),yearStart:(0,D.default)(w.asAt).startOf("year"),asAt:(0,D.default)(w.asAt).endOf("day"),number:M.id?String(M.id):null,type:p,withTableExtras:!0,withFinances:Y,withSupplierReference:H,...es,orderBy:ep},user:C,queryParams:w,hasRole:v}),{jobs:ez,totalCount:eY,loading:eK}=(e=>{let{ids:t,rows:a}=e,r=(0,I.t)(t?.query??a.query,{variables:t?.variables,skip:!t}),i=(0,n.useMemo)(()=>r.data?.jobs.map(e=>{let{id:t}=e;return t})??_,[r.data]),o=(0,n.useMemo)(()=>[...i].sort((e,t)=>e-t),[i]),l=(0,I.t)(a.query,{variables:t?{...a.variables,ids:o}:a.variables,skip:!!t&&!i.length}),s=l.data?.jobs??x;return{jobs:(0,n.useMemo)(()=>{let e;return t?(e=new Map(s.map(e=>[e.id,e])),i.flatMap(t=>e.get(t)??[])):s},[t,s,i]),totalCount:(t?r.data:l.data)?.meta.aggregate.totalCount??0,loading:r.loading||l.loading}})({ids:eb,rows:eh}),[eQ]=(0,i.f)(eg.query,{fetchPolicy:"no-cache"}),eX=(0,n.useCallback)(e=>[{context:"secondary",icon:"edit",onClick:()=>{r.default.push(`${eG}manage?id=${e.number}`)},tooltip:"Edit"},{context:"secondary",icon:"info",onClick:()=>r.default.push(`/dashboard/issues/view?id=${e.number}`),tooltip:"Info"}],[]),eZ=(0,n.useMemo)(()=>[{minWidth:60,field:"id",headerName:"Job ID",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(ew.f,{id:t.id,number:t.number,openCanvas:!0,type:t.type,numberPrefix:E,numberSuffix:F})}},{minWidth:60,field:"invoiceNumber",headerName:"Invoice ID",renderCell:e=>{let{row:t}=e;return t.invoiceNumber},sortable:!0},{maxWidth:80,field:"{'SLA': {'name': 'ORDER'}}",headerName:"Priority",renderCell:e=>{let{row:t}=e;return t.priority}},{minWidth:200,field:"{'Service': {'name': 'ORDER'}}",headerName:"Service",renderCell:e=>{let{row:t}=e;return t.service}},{minWidth:80,field:"type",headerName:"Type",sortable:!0,renderCell:e=>{let t,{row:a}=e;return"ppm"===a.type?"PPM":(t=a.type)?t.charAt(0).toUpperCase()+t.slice(1):"-"}},{minWidth:300,field:"tags",headerName:"Tags",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eJ.f,{row:t,refetchQueries:["GetJobIds","GetJobs","GetDashboardList"],entity:"Job"})}},{minWidth:200,flex:1,field:"description",headerName:"Description",sortable:!0},{minWidth:130,flex:1,field:"{'Manager': {'nameFirst': 'ORDER'}}",headerName:"Assigned to",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eM.f,{noWrap:!t.managerId,color:"secondary",href:`/dashboard/users/view?id=${t.managerId}`,children:t.manager})}},{minWidth:200,flex:1,field:"{'Customer': {'name': 'ORDER'}}",headerName:"Customer",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eM.f,{noWrap:!t.customerId,color:"secondary",href:`/dashboard/customers/view?id=${t.customerId}`,children:t.customer})}},{minWidth:200,flex:1,field:"{'Location': {'name': 'ORDER'}}",headerName:"Location",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eM.f,{noWrap:V||P||!t.propertyId,color:"secondary",href:`/dashboard/properties/view?id=${t.propertyId}`,children:t.location})}},{minWidth:180,flex:1,field:"{'Customer': {'Manager': {'fullName': 'ORDER'}}}",headerName:"Account Manager",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eM.f,{noWrap:!t.customerManagerId,color:"secondary",href:`/dashboard/users/view?id=${t.customerManagerId}`,children:t.customerManager})}},{minWidth:180,flex:1,field:"{'Location': {'Manager': {'fullName': 'ORDER'}}}",headerName:"Location Manager",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eM.f,{noWrap:!t.locationManagerId,color:"secondary",href:`/dashboard/users/view?id=${t.locationManagerId}`,children:t.locationManager})}},{minWidth:140,flex:1,field:"{'Supplier': {'name': 'ORDER'}}",headerName:"Supplier",renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eM.f,{noWrap:!t.supplierId,color:"secondary",href:`/dashboard/suppliers/view?id=${t.supplierId}`,children:t.supplier})}},{minWidth:160,field:"[{'scheduledAt': 'ORDER'}, {'timingStart': 'ORDER'}]",headerName:"Scheduled",sortable:!0,renderCell:e=>{let{row:t}=e;return t.scheduleDate}},{minWidth:120,flex:1,field:"createdAt",headerName:"Created",renderCell:e=>{let{row:t}=e;return t.date}},{minWidth:120,flex:1,field:"status",headerName:"Status",renderCell:e=>{let{row:t}=e;return(0,a.jsxs)(s.f,{children:[(0,a.jsx)(o.f,{children:(0,a.jsx)(e$.f,{value:t.status})}),k&&"offered"===t.status&&t.offerTo&&t.offerTo.length>0&&(0,a.jsx)(eM.f,{color:"secondary",href:`/dashboard/suppliers/view?id=${t.offerTo?.[0]?.supplier?.id}`,children:t.offerTo?.[0]?.supplier?.name})]})}},{minWidth:200,flex:1,field:"issueReported",headerName:"Issue reported",sortable:!1,renderCell:e=>{let{row:t}=e;return t.issueReported||"-"}},{minWidth:160,field:"reference",headerName:"Customer reference",sortable:!0,renderCell:e=>{let{row:t}=e;return t.reference||"-"}},{minWidth:160,field:"referenceSupplier",headerName:"Supplier reference",sortable:$,renderCell:e=>{let{row:t}=e;return t.referenceSupplier||"-"}},{minWidth:160,field:"{'Sublocation': {'name': 'ORDER'}}",headerName:"Sublocation",sortable:$,renderCell:e=>{let{row:t}=e;return t.sublocation||"-"}},{minWidth:200,field:"jobTotalCustomer",headerName:"Job total inc. VAT (Customer)",sortable:!1,renderCell:e=>{let{row:t}=e;return"number"==typeof t.jobTotalCustomer?(0,eH.f)(t.jobTotalCustomer):"-"}},{minWidth:200,field:"jobTotalNetCustomer",headerName:"Job total ex-VAT (Customer)",sortable:!1,renderCell:e=>{let{row:t}=e;return"number"==typeof t.jobTotalNetCustomer?(0,eH.f)(t.jobTotalNetCustomer):"-"}},{minWidth:200,field:"jobTotalSupplier",headerName:"Job total inc. VAT (Supplier)",sortable:!1,renderCell:e=>{let{row:t}=e;return"number"==typeof t.jobTotalSupplier?(0,eH.f)(t.jobTotalSupplier):"-"}},{minWidth:200,field:"jobTotalNetSupplier",headerName:"Job total ex-VAT (Supplier)",sortable:!1,renderCell:e=>{let{row:t}=e;return"number"==typeof t.jobTotalNetSupplier?(0,eH.f)(t.jobTotalNetSupplier):"-"}},{minWidth:200,flex:1,field:"assets",headerName:"Asset(s)",sortable:!1,renderCell:e=>{let{row:t}=e;return t.assets||"-"}},{minWidth:110,field:"jobReport",headerName:"Job report",sortable:!1,renderCell:e=>{let{row:t}=e,r=t.jobReport;return r?.completion?(0,a.jsx)(eM.f,{component:"button",type:"button",color:"secondary",sx:{cursor:"pointer"},onClick:e=>{e.stopPropagation(),(0,eV.k)({type:"job-report",number:String(t.number),id:r.jobId}).catch(()=>T.show(eB.q))},children:"Job report"}):null}},{minWidth:120,field:"parentChild",headerName:"Parent/Child",sortable:!1,renderCell:e=>{let{row:t}=e;return t.parentChild||"-"}},{minWidth:110,field:"parentJob",headerName:"Parent job",sortable:!1,renderCell:e=>{let{row:t}=e,r=t.parentJob;return r?(0,a.jsx)(ew.f,{id:r.id,number:r.number,isHref:!0,type:r.type,numberPrefix:E,numberSuffix:F}):null}},{minWidth:100,field:"jobValidated",headerName:"Job validated",sortable:!1,renderCell:e=>{let{row:t}=e;return t.jobValidated||"-"}},{minWidth:190,field:"supplierInvoiceUploaded",headerName:"Supplier invoice uploaded",sortable:!1,renderCell:e=>{let{row:t}=e;return t.supplierInvoiceUploaded||"-"}},{width:50,field:"actions",headerName:"",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,a.jsx)(eN.f,{actionsData:eX,row:t})}}],[eX,k,V,P,E,F,$,T]),e0=(0,n.useMemo)(()=>b({data:[...ez],isCSV:!1,isAdmin:k,isCustomer:U,isSupplier:V}),[ez,k,U,V]),e1=(0,n.useMemo)(()=>ez.map(e=>e.id),[ez]),e2=(0,n.useMemo)(()=>["id","invoiceNumber","{'SLA': {'name': 'ORDER'}}","{'Service': {'name': 'ORDER'}}","type","tags","description","{'Manager': {'nameFirst': 'ORDER'}}","{'Customer': {'name': 'ORDER'}}","{'Location': {'name': 'ORDER'}}","{'Customer': {'Manager': {'fullName': 'ORDER'}}}","{'Location': {'Manager': {'fullName': 'ORDER'}}}","{'Supplier': {'name': 'ORDER'}}","[{'scheduledAt': 'ORDER'}, {'timingStart': 'ORDER'}]","createdAt","status"],[]),{defaultFields:e5,hiddenFields:e4}=(0,n.useMemo)(()=>{let e={"{'SLA': {'name': 'ORDER'}}":K,tags:k,"{'Customer': {'name': 'ORDER'}}":k,"{'Supplier': {'name': 'ORDER'}}":k,"{'Customer': {'Manager': {'fullName': 'ORDER'}}}":k||U,issueReported:k,reference:B,referenceSupplier:H,jobTotalCustomer:Y,jobTotalNetCustomer:Y,jobTotalSupplier:Y,jobTotalNetSupplier:Y,assets:k,jobReport:k,parentChild:k,parentJob:k,jobValidated:k,supplierInvoiceUploaded:k,actions:k};return{defaultFields:e2.filter(t=>!1!==e[t]),hiddenFields:new Set(Object.keys(e).filter(t=>!e[t]))}},[e2,K,Y,k,U,B,H]),e3=`work-orders-${p}`,{gridColumns:e8,modalProps:e9,buttonProps:e6}=(0,eP.f)({stateKey:e3,columns:eZ,defaultFields:e5,hiddenFields:e4,customFields:{dataOwner:"work_order",rowIds:e1,skip:!k}}),e7=(0,n.useCallback)(e=>{e.stopPropagation();let t=(0,g.W)(M);r.default.push(`${eG}manage${t}`)},[M]),te=async e=>{e.stopPropagation(),O(!0);try{let{data:e,error:t}=await eQ({variables:{...eg.variables,offset:0,limit:eY||150}});if(t||!e)return void T.show({content:"Error exporting work orders",severity:"error"});let a=u.default.unparse(b({data:e.jobs,isCSV:!0,isAdmin:k,isCustomer:U,isSupplier:V}),{escapeFormulae:/^[=+@\t\r]/}),r="data:application/octet-stream,"+encodeURIComponent(a);(0,h.f)(r,"jobs.csv")}finally{O(!1)}},tt=(0,n.useMemo)(()=>!e0.length&&(M?.q||M?.customerId||M?.locationId||M?.managerId||M?.supplierId||M?.userId||M?.customerManagerId||M?.locationManagerId||M?.startDate||M?.endDate||M?.tags?.length||M?.parentChild?.length||M?.jobValidated||M?.supplierInvoiceUploaded||M?.status?.length)?{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."}:{title:"No work orders",subtitleFirstLine:"You currently have no work orders set up in the system",...(k||U)&&{buttonText:"Create a work order",onAction:e7}},[e7,M,e0,k,U]);return(0,a.jsxs)(s.f,{width:"100%",spacing:2,sx:{height:"100%"},children:[(0,a.jsx)(eU.f,{...e9}),(0,a.jsxs)(eF.f,{children:[(0,a.jsxs)(s.f,{direction:"row",spacing:2,children:[(0,a.jsx)(eL.f,{onClick:()=>q(!0)}),(0,a.jsx)(eE.f,{...e6})]}),(0,a.jsxs)(s.f,{direction:"row",spacing:2,children:["reactive"===p&&(k||U)&&(0,a.jsx)(eW.f,{label:"Create Work Order",onClick:e7}),!W&&(0,a.jsx)(ek.f,{loading:A,onClick:te})]})]}),(0,a.jsxs)(l.f,{sx:{py:2,flex:1,minHeight:0},children:[(0,a.jsxs)(s.f,{children:[(0,a.jsx)(d.f,{ml:2,variant:"h5",sx:{fontWeight:600},children:f}),S&&(0,a.jsx)(d.f,{typography:"subtitle1",ml:2,children:S})]}),(0,a.jsx)(L,{open:J,setOpen:q,initialFilters:t,filterForm:N,setFilterForm:R,filtersVisibilityModel:ea}),(e0?.length||eK)&&(0,a.jsx)(eT.s,{...eo,stateKey:e3,autoHeight:!1,loading:eK,columns:e8,rows:e0,totalCount:eY,containerHeight:`calc(100% - ${S?52:32}px)`}),!e0?.length&&!eK&&(0,a.jsx)(eq.f,{imageSrc:"/static/icons/no_locations_found.svg",...tt})]})]})};var eK=e.i(293965);let eQ=()=>{let{user:e}=(0,m.f)(),{query:t}=(0,r.useRouter)();if(!e)return r.default.replace("/account/sign-in"),null;let n=null;return n="ppm"===t.type?(0,a.jsx)(eY,{type:"ppm",title:t?.title?.toString()??"Find PPM",subtitle:t?.subtitle?.toString()??"",initialFilters:eZ},ej(eZ.filterType,t)):(0,a.jsx)(eY,{type:"reactive",title:t?.title?.toString()??"Work Orders",subtitle:t?.subtitle?.toString()??"",initialFilters:eX},ej(eX.filterType,t)),(0,a.jsx)(eK.f,{children:n})};eQ.getLayout=function(e){return e};let eX={customerId:null,endDate:null,id:null,locationId:null,managerId:null,q:null,startDate:null,status:[],supplierId:null,userId:null,tags:null,customerManagerId:null,locationManagerId:null,isChangedStatusSelect:!1,filterType:"reactive_table"},eZ={customerId:null,endDate:null,id:null,meta:null,locationId:null,managerId:null,q:null,startDate:null,status:[],supplierId:null,userId:null,tags:null,customerManagerId:null,locationManagerId:null,isChangedStatusSelect:!1,filterType:"ppm_table"};e.s(["default",0,eQ],364025)}]);