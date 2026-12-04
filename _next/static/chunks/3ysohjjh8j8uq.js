(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,287723,e=>{"use strict";e.s(["f",0,function e(t,i){return!0===t||Array.isArray(t)||null==i||"object"!=typeof i?i:Object.fromEntries(Object.keys(t).map(r=>[r,e(t[r]??!1,i[r])]))}])},39059,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`,o=t.f`
  fragment UserFields on User {
    id
    email
    nameFirst
    nameLast
    fullName
    phone
    status
  }
`,n=t.f`
  query getAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      meta
    }
  }
`,a=t.f`
  query user($id: Int!) {
    user: User_by_pk(id: $id) {
      meta
      invoiceThreshold
      quoteThreshold
    }
  }
`,s=t.f`
  query GetAccountUserMeta($userId: Int!, $accountId: Int!) {
    accountUser: Account_User(where: { userId: { _eq: $userId }, accountId: { _eq: $accountId } }) {
      meta
    }
  }
`,u=t.f`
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
`,l=t.f`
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
`;e.s(["u",0,l,"q",0,n,"_",0,s,"x",0,r,"k",0,i,"f",0,a,"l",0,u,"V",0,o])},506656,e=>{"use strict";e.s(["f",0,(e,t)=>{let i=Math.pow(10,t);return Math.round(e*i)/i}])},358369,e=>{"use strict";e.s(["d",0,[{id:"time-materials",label:"Time & Materials",value:"time-materials"},{id:"fixed",label:"Fixed",value:"fixed"}],"v",0,[{id:"complete",label:"Job complete",value:"complete"},{id:"completeCertificate",label:"Job complete, certificate to follow",value:"completeCertificate"},{id:"returnVisit",label:"Return visit required",value:"returnVisit"},{id:"returnVisitByAnother",label:"Visit required by another supplier",value:"returnVisitByAnother"},{id:"couldNotDo",label:"Could not do",value:"couldNotDo"}],"z",0,[{id:"at",label:"At",value:"at"},{id:"between",label:"Between",value:"between"}]])},577579,e=>{"use strict";var t=e.i(391398);e.i(443645);var i=e.i(648116),r=e.i(21557),o=e.i(88152),n=e.i(813843),a=e.i(115871),s=e.i(755548),u=e.i(529422),l=e.i(280445),d=e.i(191788),c=e.i(74633),m=e.i(936641),p=e.i(498681);let f=e=>{let{errors:i,onClose:r}=e,{admin:o}=(0,p.f)(),l=o.jobSetting.jobNumberPrefix,f=o.jobSetting.jobNumberSuffix,b=(0,d.useMemo)(()=>[{flex:1,minWidth:100,field:"job",headerName:"Job ID",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(u.f,{id:i.job.id,number:i.job.number,type:i.job.type,numberPrefix:l,numberSuffix:f,isBlank:!0,isHref:!0})}},{flex:1,minWidth:200,field:"customerError",headerName:"Customer Error",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(a.f,{variant:"body1",children:i.customerError?.message})}},{flex:1,minWidth:200,field:"supplierError",headerName:"Supplier Error",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(a.f,{variant:"body1",children:i.supplierError?.message})}}],[l,f]),y=(0,d.useMemo)(()=>i.sort((e,t)=>t.job.id-e.job.id),[i]);return(0,t.jsx)(g,{sx:{padding:4},children:(0,t.jsxs)(n.f,{direction:"column",alignItems:"center",spacing:2,children:[(0,t.jsx)(m.f,{variant:"filled",severity:"error",sx:{width:"100%"},children:"Some errors occurred while recalculating the finances."}),(0,t.jsx)(n.f,{height:"100%",width:"100%",sx:{overflow:"auto"},children:(0,t.jsx)(c.s,{autoHeight:!1,columns:b,rows:y,getRowId:e=>e.job.id,containerHeight:"calc(80vh - 200px)"})}),(0,t.jsx)(s.f,{fullWidth:!0,variant:"contained",color:"secondary",onClick:r,children:"Ok"})]})})},g=(0,l.f)(o.f)(e=>{let{theme:t}=e;return{padding:`${t.spacing(4)} !important`,position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:"100%",maxWidth:"600px",maxHeight:"80vh"}});e.s(["S",0,()=>{let[e,r]=(0,i.f)();return{recalcModal:e,showRecalcErrors:async e=>{let i=e?.errors;return!!Array.isArray(i)&&0!==i.length&&(await r({content:e=>{let{onClose:r}=e;return(0,t.jsx)(f,{errors:i,onClose:r})}}),!0)}}},"H",0,()=>{let e=(0,r.f)();return{showRecalcErrorsSnackbar:t=>{let i=t?.errors;if(!Array.isArray(i)||0===i.length)return!1;let[r]=i,o=[r?.customerError?.message,r?.supplierError?.message].filter(e=>!!e);for(let t of o.length>0?o:["Saved, but the job finances could not be recalculated. Re-open the job to refresh them."])e.show({content:t,severity:"warning"});return!0}}}],577579)},442600,936509,76698,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetJobForAddInvoiceForm($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      id
      locationId
      customerId
      supplierId
      reverseCharge
      cisPercentage
      customerReverseCharge
      customerCisPercentage
      customerCustomVat: meta(path: "customerCustomVat")
      supplier: Supplier {
        reverseCharge
        cisStatus
        vatId
      }
      customer: Customer {
        id
        vatId
        reverseCharge
        cisPercentage
        defaultVatRate
        meta
      }
      relatedCustomers: JobRelatedCustomers {
        accountId
        account: Account {
          id
          defaultVatRate
        }
      }
      admin: Admin {
        meta
      }
    }
  }
`;e.s(["f",0,i],936509);let r=t.f`
  query getInvoiceForPdf($id: Int!) {
    invoice: Invoice_by_pk(id: $id) {
      id
      entityId
      invoiceType
      accountEntry: AccountEntry {
        id
        type
        invoiceNumber
      }
      amountPaid: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "PaymentReceipt" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      amountDeducted: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "CreditNote" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      reconciledAmount: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
    }
  }
`,o=t.f`
  query getInvoiceForPdfByTypes($jobId: Int!, $invoiceTypes: [String!]!) {
    invoices: Invoice(
      where: {
        entityId: { _eq: $jobId }
        entity: { _eq: "Job" }
        invoiceType: { _in: $invoiceTypes }
      }
      order_by: { createdAt: desc }
    ) {
      id
      invoiceType
      accountEntry: AccountEntry {
        id
        type
        invoiceNumber
      }
      amountPaid: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "PaymentReceipt" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      amountDeducted: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "CreditNote" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      reconciledAmount: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
    }
  }
`,n=t.f`
  query getInvoiceForPdfByType($jobId: Int!, $invoiceType: String!) {
    invoices: Invoice(
      where: {
        entityId: { _eq: $jobId }
        entity: { _eq: "Job" }
        invoiceType: { _eq: $invoiceType }
      }
      order_by: { createdAt: desc }
    ) {
      id
      invoiceType
      accountEntry: AccountEntry {
        id
        type
        invoiceNumber
      }
      amountPaid: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "PaymentReceipt" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      amountDeducted: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "CreditNote" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      reconciledAmount: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
    }
  }
`;e.s(["U",0,r,"I",0,n,"g",0,o],76698),e.s([],442600)},720847,e=>{"use strict";var t=e.i(391398),i=e.i(262999),r=e.i(974266),o=e.i(405167),n=e.i(405765),a=e.i(886779),s=e.i(917563),u=e.i(345837),l=e.i(491171),d=e.i(589200),c=e.i(422411),m=e.i(280445);let p=(0,m.f)(d.f)(()=>({"& .MuiFormHelperText-root.Mui-error":{marginLeft:"0px"}})),f=(0,m.f)(s.f)(()=>({position:"relative"}));e.s(["f",0,e=>{let{name:s,control:d,options:m,errors:g,optionDescription:b,loading:y=!1,handleChange:h}=e;return y?(0,t.jsx)(a.f,{width:"100%",spacing:1,children:(0,t.jsx)(r.f,{color:"secondary"})}):(0,t.jsxs)(a.f,{width:"100%",spacing:1,children:[(0,t.jsx)(c.e,{name:s,control:d,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(f,{children:(0,t.jsxs)(p,{color:"secondary",error:!!g?.[s],children:[(0,t.jsx)(l.f,{"aria-labelledby":"priority",name:"priority",color:"secondary",value:i?.value,onChange:e=>{let t=e.target.value,i=m.find(e=>e.value===Number(t));r(i),h?.(i)},sx:{flexDirection:"row"},children:m.map(e=>(0,t.jsx)(u.f,{value:e.value,control:(0,t.jsx)(n.f,{color:"secondary"}),label:e.label},e.value))}),g?.[s]&&"message"in g[s]&&(0,t.jsx)(o.f,{error:!0,children:g[s]?.message}),(0,t.jsx)("input",{type:"hidden",value:i})]})})}}),b&&(0,t.jsx)(i.f,{variant:"filled",severity:"info",sx:{backgroundColor:"muiGray.main"},children:b})]})}])},181881,e=>{"use strict";var t=e.i(432171),i=e.i(35818),r=e.i(695567);e.s(["f",0,e=>{let{subtype:o,customerId:n,locationId:a}=e,{data:s,loading:u}=(0,t.t)(i.o,{skip:!n||!a,variables:{customerId:n,locationId:a}});return{priority:{options:(0,r.f)({subtype:o,slas:s?.slas||[],customerSlas:s?.customerSlas||[],locationSlas:s?.locationSlas||[]}),loading:u}}}])},271522,e=>{"use strict";var t=e.i(877341),i=e.i(176278),r=e.i(851123),o=e.i(191788);e.s(["f",0,()=>{let[e,n]=(0,o.useState)(""),[a,{data:{items:s}={items:[]},loading:u}]=(0,t.f)(r.O,{variables:{q:""!==e?`%${e}%`:null,orderBy:[{name:"asc"}]}}),[l]=(0,t.f)(i.J);return{setQuoteSummary:{loading:u,options:s,onSearchChange:n,onOpen:()=>a()},getQuoteSummary:l}}])},787009,e=>{"use strict";var t=e.i(877341),i=e.i(35818),r=e.i(176278),o=e.i(851123),n=e.i(191788),a=e.i(594301);e.s(["f",0,()=>{let{hasRole:e}=(0,a.f)(),[s,u]=(0,n.useState)(""),[l,{data:{items:d}={items:[]},loading:c}]=(0,t.f)(o.T,{variables:{q:""!==s?`${s}%`:null,orderBy:[{name:"asc"}]}}),[m]=(0,t.f)(e("admin")?r.b:r.J),[p]=(0,t.f)(i.U),[f]=(0,t.f)(o.z);return{setShortJobDescription:{loading:c,options:d,onSearchChange:u,onOpen:()=>l()},getShortJobDescriptionQuestions:f,getShortJobDescription:m,getPriority:p}}])},471612,63767,e=>{"use strict";var t=e.i(191788),i=e.i(185242),r=e.i(122965),o=e.i(21557);let n=[];e.s(["f",0,e=>{let a,{jobId:s,customerId:u,locationId:l,serviceId:d,excludeJobId:c,filterByService:m=!0,includeWarning:p=!1,types:f,timeZone:g=Intl.DateTimeFormat().resolvedOptions().timeZone,enabled:b=!0,initialSort:y}=e,h=(0,o.f)(),{reference:v,pagination:I,order:S}=(0,r.f)(y?{initialSort:y}:{}),{orderBy:_,orderDir:x}={orderBy:((a=S[0])?Object.keys(a)[0]:"id")||"id",orderDir:(a?String(Object.values(a)[0]):"desc").startsWith("desc")?"desc":"asc"},A=null!=s||null!=u&&null!=l,j=!A,q=(0,t.useMemo)(()=>{if(A)return(e=>{let{jobId:t,customerId:i,locationId:r,serviceId:o,excludeJobId:n,filterByService:a=!0,includeWarning:s=!1,types:u,timeZone:l,limit:d,offset:c,orderBy:m,orderDir:p}=e,f={limit:d,offset:c,orderBy:m,orderDir:p,includeWarning:s};return f.filterByService=a,null!=t?f.jobId=t:(null!=i&&(f.customerId=i),null!=r&&(f.locationId=r),null!=o&&(f.serviceId=o),null!=n&&(f.excludeJobId=n)),u&&u.length>0&&(f.types=[...u]),l&&(f.timeZone=l),f})({jobId:s,customerId:u,locationId:l,serviceId:d,excludeJobId:c,filterByService:m,includeWarning:p,types:f,timeZone:g,limit:I.limit,offset:I.offset,orderBy:_,orderDir:x})},[A,s,u,l,d,c,m,p,f,g,I.limit,I.offset,_,x]),{data:C,isLoading:$}=(0,i.f)("/job/history",{queryKey:"job-history",skip:j||!b,params:q,onError:()=>{h.show({content:"Could not load job history",severity:"error"})}}),R=j?n:C?.jobs??n;return{reference:v,jobs:R,totalCount:j?0:C?.count??0,jobHistoryWarning:!j&&!!C?.hasWarning,loading:$}}],471612);var a=e.i(391398),s=e.i(773831),u=e.i(813843),l=e.i(322135),d=e.i(858564),c=e.i(820726),m=e.i(529422),p=e.i(624841),f=e.i(65295);e.s(["Z",0,e=>{let{numberPrefix:t,numberSuffix:i}=e;return[{field:"id",headerName:"Job ID",flex:1,minWidth:100,renderCell:e=>{let{row:r}=e,o=r.warningLevel;return(0,a.jsxs)(u.f,{direction:"row",alignItems:"center",gap:1,children:[o&&(0,a.jsx)(l.f,{title:"Warning! Please investigate for duplicate job or recurring issue.",children:(0,a.jsx)(c.default,{color:o,sx:{fontSize:24,mt:"-4px"}})}),(0,a.jsx)(m.f,{id:r.id,number:r.number,numberPrefix:t,numberSuffix:i,openCanvas:!0,type:r.type})]})}},{field:"description",headerName:"Description",flex:1,minWidth:140,sortable:!1,renderCell:e=>{let{row:t}=e;return t.shortJobDesc?.[0]?.taxonomy.name||"-"}},{field:"service",headerName:"Service",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return t.service?.name||"-"}},{field:"status",headerName:"Status",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,a.jsx)(p.f,{value:t.status})}},{field:"createdAt",headerName:"Date Created",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return(0,f.f)(t.createdAt)}}]},"g",0,e=>{let{numberPrefix:t,numberSuffix:i,onViewReport:r,openCanvas:o=!1}=e;return[{field:"createdAt",headerName:"Date",flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return(0,f.f)(t.createdAt)}},{field:"id",headerName:"Job ID",flex:1,minWidth:100,renderCell:e=>{let{row:r}=e;return(0,a.jsxs)(u.f,{direction:"row",alignItems:"center",gap:1,children:[r.warningLevel&&(0,a.jsx)(l.f,{title:"Warning! Please investigate for duplicate job or recurring issue.",children:(0,a.jsx)(c.default,{color:r.warningLevel,sx:{fontSize:24,mt:"-4px"}})}),(0,a.jsx)(m.f,{id:r.id,number:r.number,numberPrefix:t,numberSuffix:i,openCanvas:o,type:r.type})]})}},{field:"service",headerName:"Service",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return t.service?.name||"-"}},{field:"report",align:"center",headerAlign:"center",headerName:"Job report",minWidth:70,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,a.jsx)(l.f,{title:t.hasReport?"View job report":"No job report available",children:(0,a.jsx)("span",{children:(0,a.jsx)(s.f,{"aria-label":"View job report",color:"secondary",disabled:!t.hasReport,onClick:()=>r(t),children:(0,a.jsx)(d.default,{})})})})}}]}],63767)},756311,825051,e=>{"use strict";var t=e.i(391398),i=e.i(122989),r=e.i(280445);let o="amount",n=[{label:"Amount",value:o},{label:"N/A",value:"n/a"}],a=(0,r.f)("div")({width:96,height:"36px",display:"flex",alignItems:"center","& .MuiFormControl-root":{width:96,minWidth:0,height:"36px",flexDirection:"row",alignItems:"center"}}),s=(0,r.f)(i.f)(e=>{let{theme:t}=e;return{width:96,height:"36px",fontSize:"14px",fontWeight:t.typography.fontWeightBold,backgroundColor:"transparent","& .MuiSelect-select.MuiInputBase-input":{padding:t.spacing(0,3,0,1),display:"flex",alignItems:"center",height:"36px",boxSizing:"border-box"},"& .MuiSelect-icon":{right:t.spacing(.5),top:"calc(50% - 12px)"}}});e.s(["f",0,e=>{let{isNa:i,onModeChange:r}=e;return(0,t.jsx)(a,{children:(0,t.jsx)(s,{hideLabel:!0,color:"secondary",variant:"standard",disableUnderline:!0,value:i?"n/a":o,onChange:e=>{r("n/a"===e.target.value)},options:[...n],inputProps:{"aria-label":"Spend threshold mode"}})})}],756311);var u=e.i(964770);let l=(0,r.f)(u.f)(e=>{let{theme:t}=e;return{"& .MuiInputBase-root.Mui-disabled":{backgroundColor:t.palette.background.paper},"& .MuiInputBase-input.Mui-disabled":{WebkitTextFillColor:t.palette.text.primary,backgroundColor:t.palette.background.paper}}});e.s(["f",0,l],825051)},850504,e=>{"use strict";var t=e.i(877341),i=e.i(669839),r=e.i(851123),o=e.i(191788);e.s(["f",0,e=>{let{customerId:n,customerUserId:a,locationId:s,assetCategoryId:u,sublocationId:l}=e,[d,c]=(0,o.useState)(""),[m,p]=(0,o.useState)(""),[f,g]=(0,o.useState)(""),[b,y]=(0,o.useState)(""),[h,{data:{items:v}={items:[]},loading:I}]=(0,t.f)(r.b,{variables:{customerId:n,customerUserId:a,q:""!==d?`%${d}%`:null}}),[S]=(0,t.f)(i._),[_,{data:{items:x}={items:[]},loading:A}]=(0,t.f)(r.i,{variables:{locationId:s??0,q:""!==m?`%${m}%`:null}}),[j,{data:{items:q}={items:[]},loading:C}]=(0,t.f)(r.W,{variables:{where:{type:{_eq:"assetCategory"},isGroup:{_eq:!1},status:{_eq:"active"},name:{_ilike:""!==f?`%${f}%`:null},CategoryAssets:{locationId:{_eq:s}}}}}),[$,{data:{items:R}={items:[]},loading:U}]=(0,t.f)(r.B,{variables:{locationId:s,sublocationId:l,categoryId:u,q:""!==b?`%${b}%`:null}});return{location:{loading:I,options:v.map(e=>{let t=e.registeredAddress?.[0]?.address;return{label:`${e.label?.trim()?e.label+", ":""}${t?.addressLine1?t?.addressLine1+", ":""}${t?.city?t?.city+", ":""}`,value:e.value}}),onSearchChange:c,onOpen:()=>h()},prefetchLocation:S,sublocation:{disabled:!s,loading:A,options:x,onSearchChange:p,onOpen:()=>_()},assetCategory:{loading:C,options:q,onSearchChange:g,onOpen:()=>j()},asset:{disabled:!s||!u,loading:U,options:R,onSearchChange:y,onOpen:()=>$()}}}])},382230,e=>{"use strict";e.s(["f",0,e=>{let t=new URLSearchParams;return e.parent?.id&&t.set("parentId",e.parent.id.toString()),e.customer?.id&&t.set("customerId",e.customer.id.toString()),e.customerUser?.id&&t.set("customerUserId",e.customerUser.id.toString()),e.source&&t.set("source",e.source),e.location?.id&&t.set("locationId",e.location.id.toString()),e.sublocation?.id&&t.set("sublocationId",e.sublocation.id.toString()),e.assetCategory?.id&&t.set("assetCategoryId",e.assetCategory.id.toString()),e.assets&&e.assets.forEach(e=>{e.id&&t.append("assetId",e.id.toString())}),e.access&&t.set("access",e.access),e.shortJobDescription?.id&&t.set("shortJobDescriptionId",e.shortJobDescription?.id.toString()),e.description&&t.set("description",e.description),e.reference&&t.set("reference",e.reference),e.costCategory?.id&&t.set("costCategoryId",e.costCategory?.id.toString()),e.service?.id&&t.set("serviceId",e.service?.id.toString()),e.pricing&&t.set("pricing",e.pricing),null!=e.spendThreshold&&t.set("spendThreshold",e.spendThreshold.toString()),null!=e.supplierSpendThreshold&&t.set("supplierSpendThreshold",e.supplierSpendThreshold.toString()),e.customerAmount&&t.set("customerAmount",e.customerAmount.toString()),e.supplierLabourAmount&&t.set("supplierLabourAmount",e.supplierLabourAmount.toString()),e.supplierMaterialsAmount&&t.set("supplierMaterialsAmount",e.supplierMaterialsAmount.toString()),e.sla?.id&&t.set("slaId",e.sla?.id.toString()),t}])},669839,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetLocationById($id: Int!) {
    location: Location_by_pk(id: $id) {
      id
      name
      access
      permitsRequired
      contactUser: User {
        id
        fullName
        accountUser: Account_Users {
          id
          role
          userAccountLocations: User_Account_Locations(where: { accountLocationId: { _eq: $id } }) {
            id
            accountUserId
            accountLocationId
          }
        }
      }
      accountLocations: Account_Locations {
        linkType
        account: Account {
          id
          name
          rateType: meta(path: "finance.rateType")
          serviceRateType: meta(path: "finance.serviceRateType")
          serviceRateLabour: meta(path: "finance.serviceRateLabour")
          manager: Manager {
            id
            fullName
          }
        }
      }
    }
  }
`,r=t.f`
  query GetSublocationById($id: Int!) {
    sublocation: Sublocation_by_pk(id: $id) {
      id
      name
    }
  }
`;e.s(["_",0,i,"P",0,r])},35818,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetPriorityForWorkOrder($customerId: Int!, $locationId: Int!) {
    slas: SLA(where: { status: { _eq: "active" } }, order_by: { name: asc }) {
      id
      name
      subtype
      label: name
      notes
      normalRate
      oohRate
      premiumRate
      minimumInterval
      minimumLength
      quoteReturned
      quoteReturnedUnit
      onSite
      onSiteUnit
      jobReport
      jobReportUnit
      completion
      completionUnit
      status
      isDefault
    }
    customerSlas: SLA_Entity(
      where: { entityId: { _eq: $customerId }, entity: { _eq: "Account" } }
    ) {
      id
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      slaId
      inUse
      entity
      entityId
    }
    locationSlas: SLA_Entity(
      where: { entityId: { _eq: $locationId }, entity: { _eq: "Location" } }
    ) {
      id
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      slaId
      inUse
      entity
      entityId
    }
  }
`,r=t.f`
  query GetPriorityById($id: Int!, $customerId: Int!, $locationId: Int!) {
    priority: SLA_by_pk(id: $id) {
      id
      name
      subtype
      label: name
      notes
      normalRate
      oohRate
      premiumRate
      minimumInterval
      minimumLength
      quoteReturned
      quoteReturnedUnit
      onSite
      onSiteUnit
      jobReport
      jobReportUnit
      completion
      completionUnit
      status
      isDefault
      customerSlas: SLA_Entities(
        where: { entity: { _eq: "Account" }, entityId: { _eq: $customerId } }
      ) {
        id
        notes
        onSite
        onSiteUnit
        quoteReturned
        quoteReturnedUnit
        jobReport
        jobReportUnit
        createdAt
        updatedAt
        slaId
        inUse
        entity
        entityId
      }
      locationSlas: SLA_Entities(
        where: { entity: { _eq: "Location" }, entityId: { _eq: $locationId } }
      ) {
        id
        notes
        onSite
        onSiteUnit
        quoteReturned
        quoteReturnedUnit
        jobReport
        jobReportUnit
        createdAt
        updatedAt
        slaId
        inUse
        entity
        entityId
      }
    }
  }
`;e.s(["U",0,r,"o",0,i])},176278,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetTaxonomyById($id: Int!) {
    taxonomy: Taxonomy_by_pk(id: $id) {
      id
      name
      meta
    }
  }
`,r=t.f`
  query GetTaxonomyByIdClientMeta($id: Int!) {
    taxonomy: Taxonomy_by_pk(id: $id) {
      id
      name
      meta: clientMeta
    }
  }
`;e.s(["b",0,i,"J",0,r])},48534,e=>{"use strict";e.i(350461);var t=e.i(911383);let i={content:"Job report custom fields could not be loaded",severity:"warning"},r={content:"Some photos could not be added to the job report",severity:"warning"},o=async e=>{let{jobId:o,showSnackbar:n}=e,a=await (0,t.g)("/pdf/job-report/create",{job:{id:o}},{timeoutMs:18e4}),s=`https://cleverly-staging-media.s3.eu-west-2.amazonaws.com/${a.key}`;return a.customFieldsLeftOut&&n(i),(0,t.G)(a)&&n(r),{blob:a,link:s}};e.s(["u",0,i,"q",0,{content:"Error downloading job report",severity:"error"},"a",0,r,"k",0,o])},695567,e=>{"use strict";var t=e.i(320861);e.s(["f",0,e=>{let{subtype:i,slas:r=[],customerSlas:o=[],locationSlas:n=[]}=e;return r.filter(e=>e.subtype===i).map(e=>{let i=n?.find(t=>t.slaId===e.id&&t.inUse),r=o?.find(t=>t.slaId===e.id&&t.inUse),a=i?.notes||r?.notes,s=(0,t.H)({time:i?.onSite,unit:i?.onSiteUnit},{time:r?.onSite,unit:r?.onSiteUnit},{time:e.onSite,unit:e.onSiteUnit}),u=(0,t.H)({time:i?.jobReport,unit:i?.jobReportUnit},{time:r?.jobReport,unit:r?.jobReportUnit},{time:e.jobReport,unit:e.jobReportUnit}),l=(0,t.H)({time:i?.quoteReturned,unit:i?.quoteReturnedUnit},{time:r?.quoteReturned,unit:r?.quoteReturnedUnit},{time:e.quoteReturned,unit:e.quoteReturnedUnit});return{id:e.id,label:e.label,value:e.id,notes:a||e.notes,onSite:s.time,onSiteUnit:s.unit,jobReport:u.time,jobReportUnit:u.unit,quoteReturned:l.time,quoteReturnedUnit:l.unit,disabled:!!(n?.find(t=>t.slaId===e.id&&!t.inUse)||o?.find(t=>t.slaId===e.id&&!t.inUse))}})}])},131750,677497,e=>{"use strict";var t=e.i(391398),i=e.i(755548),r=e.i(382161),o=e.i(77052),n=e.i(185758),a=e.i(540158),s=e.i(556918);e.s(["f",0,e=>{let{open:u,formName:l,onClose:d,onConfirm:c,loading:m=!1}=e;return(0,t.jsxs)(r.f,{open:u,onClose:m?void 0:d,children:[(0,t.jsx)(s.f,{children:"Remove custom form"}),(0,t.jsx)(n.f,{children:(0,t.jsxs)(a.f,{children:['Remove "',l,'" from this work order? Any saved answers and uploaded files for this form will be permanently deleted. This cannot be undone.']})}),(0,t.jsxs)(o.f,{children:[(0,t.jsx)(i.f,{color:"secondary",variant:"outlined",onClick:d,disabled:m,children:"Cancel"}),(0,t.jsx)(i.f,{color:"danger",variant:"contained",onClick:c,disabled:m,children:"Remove"})]})]})}],131750),e.s(["f",0,(e,t)=>{e&&(e.description&&t.description?.(e.description),e.tags&&t.tags?.(e.tags),e.costCategorySelected&&t.costCategory?.({label:e.costCategorySelected.label,value:e.costCategorySelected.value}),e.serviceSelected&&t.service?.({label:e.serviceSelected.label,value:e.serviceSelected.value}),e.amount&&(t.pricing?.("fixed"),t.customerAmount?.(e.amount)),e.supplierMaterialsAmount&&(t.pricing?.("fixed"),t.supplierMaterialsAmount?.(e.supplierMaterialsAmount)),e.supplierLabourAmount&&(t.pricing?.("fixed"),t.supplierLabourAmount?.(e.supplierLabourAmount)))}],677497)},618606,e=>{"use strict";var t=e.i(191788),i=e.i(432171),r=e.i(441625);e.s(["f",0,function(){let{mapForm:e}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},[o,n]=(0,t.useState)(""),{data:a,loading:s}=(0,i.t)(r.W,{variables:{q:o.trim()?`%${o.trim()}%`:null,limit:50}}),u=(0,t.useCallback)(e=>{n(e)},[]);return{activeForms:(0,t.useMemo)(()=>[...a?.Form??[]].map(t=>({...t,value:t.id,label:t.name??"",...e?.(t)})).sort((e,t)=>e.label.localeCompare(t.label,void 0,{sensitivity:"base"})),[a?.Form,e]),formsLoading:s,onSearchChange:u}}])},832323,e=>{"use strict";e.s(["f",0,e=>"submitted"===e||"submittedBySupplier"===e])},234383,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment QuotationFields on SupplierQuote {
    id
    createdAt
    jobId
    methodStatement
    notes
    quoteNumber
    startDate
    status
    totalDuration
    totalDurationUnit
    durationPrefix
    noticePeriod
    noticePeriodUnit
    updatedAt
    siteVisitAt
    job: Job {
      id
      status
      type
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        notes
        userId
        quoteId
        createdAt
      }
    }
    lineItems: SupplierQuoteLineItems {
      id
      description
      item
      qty
      qtyUnit
      quoteId
      type
    }
    supplier: Supplier {
      id
      companyNumber
      createdAt
      name
      status
      type
      updatedAt
      website
      clientType
      managerId
      vatId
      meta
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
      manager: Manager {
        id
        fullName
      }
    }
  }
`,r=t.f`
  query GetQuotation($id: Int!) {
    quotation: SupplierQuote_by_pk(id: $id) {
      ...QuotationFields
      meta
      rebate
      job: Job {
        customer: Customer {
          id
          meta
        }
      }
      lineItems: SupplierQuoteLineItems {
        id
        supplierTotal
        customerTotal
        unitRate
        customerUnitRate
      }
    }
  }
  ${i}
`,o=t.f`
  query GetQuotationCustomer($id: Int!) {
    quotation: SupplierQuote_by_pk(id: $id) {
      ...QuotationFields
      job: Job {
        customer: Customer {
          id
          meta
        }
      }
      lineItems: SupplierQuoteLineItems {
        id
        customerTotal
        customerUnitRate
      }
    }
  }
  ${i}
`,n=t.f`
  query GetQuotationSupplier($id: Int!) {
    quotation: SupplierQuote_by_pk(id: $id) {
      ...QuotationFields
      rebate
      lineItems: SupplierQuoteLineItems {
        id
        supplierTotal
        unitRate
      }
    }
  }
  ${i}
`,a=t.f`
  query GetQuoteNumber($id: Int!) {
    quote: SupplierQuote_by_pk(id: $id) {
      id
      quoteNumber
    }
  }
`;e.s(["w",0,r,"J",0,o,"E",0,n,"m",0,a])},984933,e=>{"use strict";var t=e.i(877341),i=e.i(851123),r=e.i(191788);e.s(["f",0,()=>{let[e,o]=(0,r.useState)(""),[n,{data:{items:a}={items:[]},loading:s}]=(0,t.f)(i.d,{variables:{q:""!==e?`%${e}%`:null}});return{loading:s,options:a,onSearchChange:o,onOpen:()=>n()}}])},320861,e=>{"use strict";let t=["minutes","hours","days"],i=e=>e?"n/a"===e.unit?{time:null,unit:"n/a"}:null!=e.time||e.unit?{time:e.time??null,unit:e.unit??null}:null:null;e.s(["b",0,t,"F",0,"n/a","u",0,(e,t)=>"n/a"===t?"N/A":null!=e&&t?`${e} ${t}`:"-","p",0,e=>t.some(t=>t===e),"L",0,e=>"n/a"===e,"r",0,(e,t)=>"n/a"===t?{time:null,unit:"n/a"}:{time:e??null,unit:t??null},"H",0,(e,t,r)=>i(e)??i(t)??i(r)??{time:null,unit:null},"c",0,[{label:"Minutes",value:"minutes"},{label:"Hours",value:"hours"},{label:"Days",value:"days"},{label:"N/A",value:"n/a"}]])},667808,e=>{"use strict";var t=e.i(877341),i=e.i(851123),r=e.i(191788);e.s(["f",0,()=>{let[e,o]=(0,r.useState)(""),[n,{data:{items:a}={items:[]},loading:s}]=(0,t.f)(i.D,{variables:{q:""!==e?`%${e}%`:null}});return{loading:s,options:a,onSearchChange:o,onOpen:()=>n()}}])},858564,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var o=r(e.r(421506)),n=e.r(391398);i.default=(0,o.default)([(0,n.jsx)("path",{d:"M5 5h2v3h10V5h2v5h2V5c0-1.1-.9-2-2-2h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h5v-2H5zm7-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1"},"0"),(0,n.jsx)("path",{d:"M20.3 18.9c.4-.7.7-1.5.7-2.4 0-2.5-2-4.5-4.5-4.5S12 14 12 16.5s2 4.5 4.5 4.5c.9 0 1.7-.3 2.4-.7l2.7 2.7 1.4-1.4zm-3.8.1c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5"},"1")],"ContentPasteSearchOutlined")},144097,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var o=r(e.r(421506)),n=e.r(391398);i.default=(0,o.default)((0,n.jsx)("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 15h-2v-6h2zm0-8h-2V7h2z"}),"Info")},262999,e=>{"use strict";var t=e.i(936641);e.s(["f",()=>t.f])},220490,e=>{"use strict";var t=e.i(75907),i=e.i(460997),r=e.i(191788),o=e.i(889878),n=e.i(600961),a=e.i(396851),s=e.i(395724),u=e.i(88152),l=e.i(713149),d=e.i(46739);function c(e){return(0,d.f)("MuiCard",e)}(0,l.f)("MuiCard",["root"]);var m=e.i(391398);let p=["className","raised"],f=(0,a.f)(u.f,{name:"MuiCard",slot:"Root",overridesResolver:(e,t)=>t.root})(()=>({overflow:"hidden"})),g=r.forwardRef(function(e,r){let a=(0,s.f)({props:e,name:"MuiCard"}),{className:u,raised:l=!1}=a,d=(0,i.f)(a,p),g=(0,t.f)({},a,{raised:l}),b=(e=>{let{classes:t}=e;return(0,n.f)({root:["root"]},c,t)})(g);return(0,m.jsx)(f,(0,t.f)({className:(0,o.f)(b.root,u),elevation:l?8:void 0,ref:r,ownerState:g},d))});e.s(["f",0,g],220490)},101934,e=>{"use strict";var t=e.i(460997),i=e.i(75907),r=e.i(191788),o=e.i(889878),n=e.i(600961),a=e.i(396851),s=e.i(395724),u=e.i(713149),l=e.i(46739);function d(e){return(0,l.f)("MuiCardActions",e)}(0,u.f)("MuiCardActions",["root","spacing"]);var c=e.i(391398);let m=["disableSpacing","className"],p=(0,a.f)("div",{name:"MuiCardActions",slot:"Root",overridesResolver:(e,t)=>{let{ownerState:i}=e;return[t.root,!i.disableSpacing&&t.spacing]}})(e=>{let{ownerState:t}=e;return(0,i.f)({display:"flex",alignItems:"center",padding:8},!t.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})}),f=r.forwardRef(function(e,r){let a=(0,s.f)({props:e,name:"MuiCardActions"}),{disableSpacing:u=!1,className:l}=a,f=(0,t.f)(a,m),g=(0,i.f)({},a,{disableSpacing:u}),b=(e=>{let{classes:t,disableSpacing:i}=e;return(0,n.f)({root:["root",!i&&"spacing"]},d,t)})(g);return(0,c.jsx)(p,(0,i.f)({className:(0,o.f)(b.root,l),ownerState:g,ref:r},f))});e.s(["f",0,f],101934)},106850,e=>{"use strict";var t=e.i(75907),i=e.i(460997),r=e.i(191788),o=e.i(889878),n=e.i(600961),a=e.i(396851),s=e.i(395724),u=e.i(713149),l=e.i(46739);function d(e){return(0,l.f)("MuiCardContent",e)}(0,u.f)("MuiCardContent",["root"]);var c=e.i(391398);let m=["className","component"],p=(0,a.f)("div",{name:"MuiCardContent",slot:"Root",overridesResolver:(e,t)=>t.root})(()=>({padding:16,"&:last-child":{paddingBottom:24}})),f=r.forwardRef(function(e,r){let a=(0,s.f)({props:e,name:"MuiCardContent"}),{className:u,component:l="div"}=a,f=(0,i.f)(a,m),g=(0,t.f)({},a,{component:l}),b=(e=>{let{classes:t}=e;return(0,n.f)({root:["root"]},d,t)})(g);return(0,c.jsx)(p,(0,t.f)({as:l,className:(0,o.f)(b.root,u),ownerState:g,ref:r},f))});e.s(["f",0,f],106850)},540158,e=>{"use strict";var t=e.i(460997),i=e.i(75907),r=e.i(191788),o=e.i(889878),n=e.i(600961),a=e.i(396851),s=e.i(896994),u=e.i(395724),l=e.i(115871),d=e.i(713149),c=e.i(46739);function m(e){return(0,c.f)("MuiDialogContentText",e)}(0,d.f)("MuiDialogContentText",["root"]);var p=e.i(391398);let f=["children","className"],g=(0,a.f)(l.f,{shouldForwardProp:e=>(0,s.f)(e)||"classes"===e,name:"MuiDialogContentText",slot:"Root",overridesResolver:(e,t)=>t.root})({}),b=r.forwardRef(function(e,r){let a=(0,u.f)({props:e,name:"MuiDialogContentText"}),{className:s}=a,l=(0,t.f)(a,f),d=(e=>{let{classes:t}=e,r=(0,n.f)({root:["root"]},m,t);return(0,i.f)({},t,r)})(l);return(0,p.jsx)(g,(0,i.f)({component:"p",variant:"body1",color:"text.secondary",ref:r,ownerState:l,className:(0,o.f)(d.root,s)},a,{classes:d}))});e.s(["f",0,b],540158)},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},405167,e=>{"use strict";var t=e.i(471973);e.s(["f",()=>t.f])},774872,e=>{"use strict";var t=e.i(740790);e.s(["f",()=>t.f])},405765,491171,e=>{"use strict";var t=e.i(530252);e.s(["f",()=>t.f],405765);var i=e.i(984636);e.s(["f",()=>i.f],491171)},615198,e=>{"use strict";var t=e.i(486066);e.s(["f",()=>t.f])}]);