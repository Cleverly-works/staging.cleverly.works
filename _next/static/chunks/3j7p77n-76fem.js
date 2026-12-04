(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,258698,(e,t,a)=>{let n="/dashboard/properties/view";(window.__NEXT_P=window.__NEXT_P||[]).push([n,()=>e.r(30256)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([n])})},201894,989373,e=>{"use strict";var t,a=((t={}).ACTIVE="active",t.INACTIVE="inactive",t);e.s(["f",()=>a],989373);let n=[{label:"Active",value:a.ACTIVE},{label:"Inactive",value:a.INACTIVE}];e.s(["h",0,[{label:"Admin",value:"admin"},{label:"Customer",value:"customer"},{label:"Supplier",value:"supplier"},{label:"Tenant",value:"tenant"}],"d",0,{active:"success",inactive:"danger"},"P",0,n],201894)},694508,2261,e=>{"use strict";var t,a,n=((t={}).WEEKLY="Weekly",t.MONTHLY="Monthly",t.QUARTERLY="Quarterly",t.EVERY_SIX_MONTH="6 monthly",t.ANNUALLY="Annually",t.EVERY_THREE_YEARS="Every 3 years",t.EVERY_FIVE_YEARS="Every 5 years",t.EVERY_TEN_YEARS="Every 10 years",t),i=((a={}).ACTIVE="active",a.INACTIVE="inactive",a);e.s(["D",()=>n,"N",()=>i],2261);let r=[{label:"Active",value:i.ACTIVE},{label:"Inactive",value:i.INACTIVE}],o=[{label:n.WEEKLY,value:n.WEEKLY},{label:n.MONTHLY,value:n.MONTHLY},{label:n.QUARTERLY,value:n.QUARTERLY},{label:n.EVERY_SIX_MONTH,value:n.EVERY_SIX_MONTH},{label:n.ANNUALLY,value:n.ANNUALLY},{label:n.EVERY_THREE_YEARS,value:n.EVERY_THREE_YEARS},{label:n.EVERY_FIVE_YEARS,value:n.EVERY_FIVE_YEARS},{label:n.EVERY_TEN_YEARS,value:n.EVERY_TEN_YEARS}];e.s(["X",0,o,"d",0,{active:"success",inactive:"danger"},"G",0,r],694508)},39059,e=>{"use strict";var t=e.i(159080);let a=t.f`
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
`,n=t.f`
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
`,i=t.f`
  fragment UserFields on User {
    id
    email
    nameFirst
    nameLast
    fullName
    phone
    status
  }
`,r=t.f`
  query getAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      meta
    }
  }
`,o=t.f`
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
`;e.s(["u",0,d,"q",0,r,"_",0,s,"x",0,n,"k",0,a,"f",0,o,"l",0,l,"V",0,i])},506656,e=>{"use strict";e.s(["f",0,(e,t)=>{let a=Math.pow(10,t);return Math.round(e*a)/a}])},49408,400171,e=>{"use strict";var t=e.i(362537);e.s(["f",0,(e,a)=>{let n=(0,t.default)(),i=(0,t.default)(e);switch(a){case"Weekly":if(n.isAfter(i))return"warning";if(n.isAfter(i.clone().subtract(2,"days")))return"warning";if(n.isAfter(i.clone().subtract(4,"days")))return"info";return"success";case"Monthly":if(n.isAfter(i))return"warning";if(n.isAfter(i.clone().subtract(5,"days")))return"warning";if(n.isAfter(i.clone().subtract(10,"days")))return"info";return"success";case"Quarterly":case"6 monthly":case"Annually":case"Every 3 years":case"Every 5 years":case"Every 10 years":if(n.isAfter(i))return"warning";if(n.isAfter(i.clone().subtract(5,"days")))return"warning";if(n.isAfter(i.clone().subtract(30,"days")))return"info";return"success";default:throw Error("Unsupported frequency")}}],49408);var a=e.i(159080);let n=a.f`
  query GetCompliance($id: Int!) {
    compliance: Compliance_by_pk(id: $id) {
      id
      name
      registeredNumber
      repeat
      status
      expiryDate

      location: Location {
        id
        name
      }
      sublocation: Sublocation {
        id
        name
      }
      assetCategory: AssetCategory {
        id
        name
      }
      complianceCategory: ComplianceCategory {
        id
        name
      }
      parentCompliance: ParentCompliance {
        id
        name
      }
      assets: Assets(where: { entity: { _eq: "Compliance" } }) {
        id
        entity
        entityId
        assetId
        asset: Asset {
          id
          name
        }
      }
    }
  }
`;a.f`
  query GetComplianceFromSettings($id: Int!) {
    compliance: Compliance_by_pk(id: $id) {
      id
      name
      status

      complianceCategory: ComplianceCategory {
        id
        name
      }
    }
  }
`;let i=a.f`
  mutation ComplianceMediaAttached($id: Int!) {
    complianceMediaAttached(id: $id) {
      message
    }
  }
`;e.s(["Z",0,i,"s",0,n],400171)},290516,e=>{"use strict";var t=e.i(159080);let a=t.f`
  mutation CreateCompliance($data: jsonb!) {
    createCompliance(data: $data) {
      id
      message
    }
  }
`,n=t.f`
  mutation UpdateCompliance($data: jsonb!) {
    updateCompliance(data: $data) {
      message
    }
  }
`;e.s(["R",0,a,"m",0,n])},796460,e=>{"use strict";var t=e.i(391398),a=e.i(813843),n=e.i(280445),i=e.i(587369),r=e.i(191788),o=e.i(115871),s=e.i(734787),l=e.i(432171),d=e.i(549384),c=e.i(529292),u=e.i(522507);let m=e=>{let{children:a,popover:n,onOpen:i,clickOnly:o}=e,[s,l]=(0,r.useState)(null),d=!!s,c=d?"ribbon-select-button-popover":void 0;return(0,t.jsxs)("div",{children:[(0,t.jsx)(f,{"aria-describedby":c,onClick:e=>{o||l(e.currentTarget),i&&i(e)},children:a}),(0,t.jsx)(u.U,{id:c,open:d,anchorEl:s,onClose:()=>{l(null)},anchorOrigin:{vertical:"bottom",horizontal:"left"},sx:{zIndex:1200},children:n})]})},f=(0,n.f)("button")(e=>{let{theme:t}=e;return{display:"flex",alignItems:"center",border:"none",borderRadius:"4px",color:t.palette.white.main,backgroundColor:"#1394FF",fontSize:"0.875rem",lineHeight:1.25,padding:"2px 4px 2px 4px",cursor:"pointer","&:hover":{backgroundColor:(0,c.J)("#1394FF",.1)}}});var h=e.i(411331);e.i(981683);var x=e.i(104868),p=e.i(328186),g=e.i(738251),b=e.i(800884),v=e.i(76381),j=e.i(715007),y=e.i(34121),I=e.i(519088),w=e.i(624841);let C=e=>{let{jobs:n,hasMore:r,handleFetchMore:s=()=>{},onItemClick:l}=e,d=(0,i.f)("(max-width:600px)");return(0,t.jsx)(g.f,{id:"scrollableDiv",sx:{display:"flex",flexDirection:"column",pt:1,overflowY:"scroll",maxHeight:d?"80vh":"50vh",width:"200px"},children:(0,t.jsx)(I.f,{dataLength:n.length,next:s,hasMore:r,loader:(0,t.jsx)(v.f,{color:"secondary"}),scrollableTarget:"scrollableDiv",children:n.map(e=>(0,t.jsx)(j.f,{component:"div",disablePadding:!0,onClick:t=>l(t,e),children:(0,t.jsxs)(y.f,{sx:{flexDirection:"column",alignItems:"flex-start"},children:[(0,t.jsxs)(a.f,{direction:"row",width:"100%",spacing:2,children:[(0,t.jsx)(b.f,{label:e.number,color:"primary",size:"small",sx:{borderRadius:1}}),(0,t.jsx)(w.f,{value:e.status,sx:{borderRadius:1}})]}),e.title&&(0,t.jsx)(o.f,{mt:1,children:e.title})," "]})},e.number))})})};var A=e.i(506656),S=e.i(104050),_=e.i(362537),$=e.i(119068),M=e.i(322135),D=e.i(889231),k=e.i(879436);let T=e=>{let{expanded:n,handleOpen:c,locationId:u,supplierId:f}=e,g=(0,h.f)(),[b,v]=(0,r.useState)(!1),j=(0,i.f)("(max-width: 600px)"),y=(0,r.useMemo)(()=>(0,_.default)().toISOString(),[]),{data:{nextJob:I}={nextJob:[]}}=(0,l.t)(p.O,{skip:!n||!u,variables:{locationId:u,now:y}}),{data:{total:w,overdueTotal:T}={}}=(0,l.t)(u?p.B:p.Z,{skip:!n,variables:{type:u?"location":f?"supplier":null,locationId:u,supplierId:f,now:y}}),{data:{totals:{ltmTotal:L,ytdTotal:N}}={totals:{ltmTotal:0,ytdTotal:0}}}=(0,l.t)(p.q,{skip:!n||!u,variables:{locationId:u}}),W=(w?.aggregate?.count||0)-(T?.aggregate?.count||0),F=(0,A.f)(W/(w?.aggregate?.count||1)*100,2),R=(0,S.f)(F);return(0,t.jsxs)(d.f,{icon:null,expanded:n,onOpen:c,height:"214px",spacing:3,children:[!!u&&(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:q.mobileItem(j),children:[(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:"Next Job:"}),(0,t.jsxs)(m,{popover:(0,t.jsx)(C,{onItemClick:(e,a)=>{let{id:n}=a;e.stopPropagation(),g.show({content:(0,t.jsx)(x.f,{jobId:n,toggleShow:g.close}),submit:!1,title:"Job details",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"40vw",md2:"40vw",lg:"40vw",lg2:"40vw"})},jobs:I,hasMore:!1}),children:[I[0]?.title||"N/A",(0,t.jsx)(s.default,{sx:{height:"14px"}})]})]}),(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:q.mobileItem(j),children:[(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:"Compliance items:"}),(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:w?.aggregate?.count||"N/A"})]}),(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:q.mobileItem(j),children:[(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:"Overdue items:"}),(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:T?.aggregate?.count||"N/A"})]}),(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:q.mobileItem(j),children:[(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:"Compliance score:"}),(0,t.jsxs)(o.f,{fontWeight:700,mr:1,children:[F,"%"]}),(0,t.jsx)(E,{bgcolor:`${R}.main`}),(0,t.jsx)(M.f,{arrow:!0,open:b,onClose:()=>v(!1),disableFocusListener:!0,disableTouchListener:!0,title:`The compliance score represents the percentage of compliance items that are still valid,
             calculated as the number of items for which the expiry date has not been reached divided
             by the total number of compliance items for the location.`,children:(0,t.jsx)($.default,{onClick:()=>v(!b),onMouseEnter:()=>v(!0),onMouseLeave:()=>v(!1),sx:{cursor:"pointer"}})})]}),!!u&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:q.mobileItem(j),children:[(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:"Compliance Spend (Net)(LTM):"}),(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:(0,k.f)(L)}),(0,t.jsx)(M.f,{title:(0,t.jsxs)(t.Fragment,{children:["This amount reflects the amount that has been invoiced for compliance-related items in the last 12 months. If you require more detailed information use the"," ",(0,t.jsx)(D.f,{href:"/dashboard/data/reports",color:"secondary",children:"Reports"})," ","functionality"]}),children:(0,t.jsx)($.default,{})})]}),(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:q.mobileItem(j),children:[(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:"Compliance Spend (Net)(YTD):"}),(0,t.jsx)(o.f,{fontWeight:700,mr:1,children:(0,k.f)(N)}),(0,t.jsx)(M.f,{title:(0,t.jsxs)(t.Fragment,{children:["This amount reflects the amount that has been invoiced for compliance-related items in the year to date. If you require more detailed information use the"," ",(0,t.jsx)(D.f,{href:"/dashboard/data/reports",color:"secondary",children:"Reports"})," ","functionality"]}),children:(0,t.jsx)($.default,{})})]})]})]})},q={mobileItem:e=>e?{width:"calc(100vw - 40px)",padding:"6px",borderBottom:"1px solid #FFFFFF"}:{}},E=(0,n.f)(g.f)(()=>({width:"12px",height:"12px",borderRadius:"6px",marginRight:"8px"})),L=(0,n.f)(a.f)(()=>({position:"relative",color:"#BEEFFF"}));e.s(["f",0,e=>{let{locationId:a,supplierId:n,defaultExpanded:o="info"}=e,[s,l]=(0,r.useState)(o),d=(0,i.f)("(max-width: 600px)");return(0,t.jsx)(L,{direction:"row",justifyContent:d?"flex-start":"flex-end",width:"100%",spacing:1,children:(0,t.jsx)(T,{expanded:"info"===s,handleOpen:()=>{l("info")},locationId:a,supplierId:n})})}],796460)},686255,530568,e=>{"use strict";var t=e.i(391398),a=e.i(362537),n=e.i(191788),i=e.i(422411),r=e.i(424894),o=e.i(21557),s=e.i(813843),l=e.i(115871),d=e.i(652148),c=e.i(122989),u=e.i(722394),m=e.i(426778);let f=(0,m.t)().shape({id:(0,m.H)().nullable(),nameFirst:(0,m.x)().required(),nameLast:(0,m.x)().required(),email:(0,m.x)().email().required(),phone:(0,m.x)().required(),bookingStart:(0,m.c)().transform((e,t)=>t?(0,a.default)(t).utc(!0).startOf("day").toDate():e).typeError("Invalid date").required(),bookingEnd:(0,m.c)().transform((e,t)=>t?(0,a.default)(t).utc(!0).startOf("day").toDate():e).typeError("Invalid date").required("").when("bookingStart",(e,t)=>{let[a]=e;return a?t.min(a,"Access end date must be on or after start date."):t}),notes:(0,m.x)(),userId:(0,m.H)().nullable(),accountUserId:(0,m.H)().nullable(),locationId:(0,m.H)().nullable(),modules:(0,m.t)().nullable(),status:(0,m.x)().oneOf(["active","inactive"]).required()});var h=e.i(207646);let x=[{label:"Job reports",name:"jobReports"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"}];var p=e.i(152078),g=e.i(799083);let b=e=>{let{name:a,control:n,permissions:r=[]}=e;return(0,t.jsxs)(s.f,{sx:{marginBottom:2},children:[(0,t.jsx)(l.f,{variant:"h6",color:"dark.main",sx:v.title,children:"Permissions"}),(0,t.jsx)(s.f,{gap:1,direction:"row",flexWrap:"wrap",children:r.map(e=>(0,t.jsx)(i.e,{name:`${a?a+".":""}${e.name}`,control:n,render:a=>{let{value:n,onChange:i}=a;return(0,t.jsx)(p.f,{color:"dark.main",control:(0,t.jsx)(g.f,{color:"secondary",checked:n,onChange:e=>i(e.target.checked)}),label:e.label})}}))})]})},v={title:{fontSize:"20px",fontWeight:300,marginBottom:1,color:"gray"}};var j=e.i(776204),y=e.i(159080);let I=y.f`
  mutation UpdateTenantBooking($id: Int!, $changes: TenantBooking_set_input) {
    update_TenantBooking_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;y.f`
  mutation DeleteTenantBooking($id: Int!) {
    delete_TenantBooking_by_pk(id: $id) {
      id
    }
  }
`;var w=e.i(884288),C=e.i(511667),A=e.i(974261),S=e.i(220303);let _={marginBottom:2,fontSize:"20px",fontWeight:300,color:"gray"},$={fontSize:"14px",fontWeight:400,color:"text.secondary",marginBottom:1};e.s(["f",0,e=>{let{defaultValues:m,offCanvas:p,refetch:g}=e,v=(0,o.f)(),{control:y,errors:M,handleSubmit:D,register:k}=(0,i.G)({defaultValues:m,resolver:(0,r.yupResolver)(f)}),[T]=(0,C.f)("/tenant-booking",{queryKey:"tenant-booking-create",method:"POST",baseUrl:A.M,onError:e=>{let t=e instanceof S.Q&&e.status<500;v.show({content:t?e.message:"The tenant could not be added",severity:t&&403===e.status?"warning":"error"})}}),[q]=(0,j.f)(I,{onError:e=>{v.show({content:`Error: ${e.message}`,severity:"error"})}}),{editUser:E}=(0,w.f)({failurePrefix:"The booking was saved, but the tenant was not: "}),L=(0,n.useCallback)(async e=>{let{data:t}=await q({variables:{id:e.id,changes:{bookingStart:e.bookingStart,bookingEnd:e.bookingEnd,notes:e.notes,status:e.status}}});t&&e.userId&&await E(e.userId,{nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,...e.accountUserId&&{link:{id:e.accountUserId,modules:e.modules??void 0}}})&&(p.close(),g())},[q,E,p,g]),N=(0,n.useCallback)(async e=>{let t=await T({body:{locationId:e.locationId,email:e.email,nameFirst:e.nameFirst,nameLast:e.nameLast,phone:e.phone,bookingStart:e.bookingStart,bookingEnd:e.bookingEnd,notes:e.notes,status:e.status,modules:e.modules??void 0}});t&&(t.modulesUnchanged&&v.show({content:"The tenant was booked, but their modules were not changed. Only an admin can change the modules of an existing tenant.",severity:"warning",color:"info"}),p.close(),g())},[T,p,g,v]),W=(0,n.useCallback)(e=>e.id?L(e):N(e),[N,L]);return(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:D(W),children:(0,t.jsxs)(s.f,{gap:3,children:[(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{sx:_,children:"Tenant information"}),(0,t.jsxs)(s.f,{spacing:1,children:[(0,t.jsxs)(s.f,{direction:"row",spacing:2,children:[(0,t.jsx)(i.e,{name:"nameFirst",control:y,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,label:"First name",value:a||"",onChange:n,variant:"standard",color:"secondary",error:!!M.nameFirst})}}),(0,t.jsx)(i.e,{name:"nameLast",control:y,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,label:"Last name",value:a||"",onChange:n,variant:"standard",color:"secondary",error:!!M.nameLast})}})]}),(0,t.jsxs)(s.f,{direction:"row",spacing:2,children:[(0,t.jsx)(i.e,{name:"email",control:y,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,label:"Email",type:"email",value:a||"",onChange:n,variant:"standard",color:"secondary",error:!!M.email})}}),(0,t.jsx)(i.e,{name:"phone",control:y,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,label:"Mobile",value:a||"",onChange:n,variant:"standard",color:"secondary",error:!!M.phone})}})]})]})]}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{sx:_,children:"Access information"}),(0,t.jsxs)(s.f,{spacing:3,children:[(0,t.jsxs)(s.f,{direction:"row",spacing:2,children:[(0,t.jsxs)(s.f,{sx:{flex:1},children:[(0,t.jsx)(l.f,{sx:$,children:"Booked from"}),(0,t.jsx)(i.e,{name:"bookingStart",control:y,render:e=>{let{onChange:n,value:i}=e;return(0,t.jsx)(u.f,{value:i?(0,a.default)(i):null,onChange:n,format:"DD MMM YYYY",slotProps:{textField:{fullWidth:!0,autoComplete:"off",color:"secondary",variant:"standard",placeholder:"Click to select date",error:!!M.bookingStart}}})}})]}),(0,t.jsxs)(s.f,{sx:{flex:1},children:[(0,t.jsx)(l.f,{sx:$,children:"Booked to"}),(0,t.jsx)(i.e,{name:"bookingEnd",control:y,render:e=>{let{onChange:n,value:i}=e;return(0,t.jsx)(u.f,{value:i?(0,a.default)(i):null,onChange:n,format:"DD MMM YYYY",slotProps:{textField:{fullWidth:!0,autoComplete:"off",color:"secondary",variant:"standard",placeholder:"Click to select date",error:!!M.bookingEnd,helperText:M.bookingEnd?.message}}})}})]})]}),(0,t.jsx)(i.e,{name:"notes",control:y,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(d.f,{multiline:!0,fullWidth:!0,rows:4,color:"secondary",variant:"filled",label:"Notes",value:a,onChange:n,error:!!M.notes,helperText:M.notes?.message})}}),(0,t.jsx)(i.e,{name:"status",control:y,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(c.f,{value:a||"",onChange:n,options:h.f,label:"Status",fullWidth:!0,variant:"standard",color:"secondary",error:!!M.status,helperText:M.status?.message})}})]})]}),(0,t.jsx)(b,{name:"modules",control:y,permissions:x}),m?.id&&(0,t.jsx)("input",{name:"id",ref:k,type:"hidden",value:m.id}),m?.userId&&(0,t.jsx)("input",{name:"userId",ref:k,type:"hidden",value:m.userId}),m?.accountUserId&&(0,t.jsx)("input",{name:"accountUserId",ref:k,type:"hidden",value:m.accountUserId}),m?.locationId&&(0,t.jsx)("input",{name:"locationId",ref:k,type:"hidden",value:m.locationId})]})})}],686255),e.s(["f",0,(e,t)=>{let a={id:e?.id||void 0,bookingStart:e?.bookingStart?new Date(e.bookingStart):void 0,bookingEnd:e?.bookingEnd?new Date(e.bookingEnd):void 0,notes:e?.notes||"",locationId:t,status:e?.status||"active"};return e?.id&&e?.user?{...a,userId:e.user.id,accountUserId:e.user.accountUsers?.[0]?.id,modules:e.user.accountUsers?.[0]?.modules||{},nameFirst:e.user.nameFirst,nameLast:e.user.nameLast,email:e.user.email,phone:e.user.phone}:{...a,email:"",nameFirst:"",nameLast:"",phone:""}}],530568)},546924,(e,t,a)=>{"use strict";var n=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var i=n(e.r(421506)),r=e.r(391398);a.default=(0,i.default)((0,r.jsx)("path",{d:"M12 7c-.55 0-1 .45-1 1v3H8c-.55 0-1 .45-1 1s.45 1 1 1h3v3c0 .55.45 1 1 1s1-.45 1-1v-3h3c.55 0 1-.45 1-1s-.45-1-1-1h-3V8c0-.55-.45-1-1-1m0-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8"}),"AddCircleOutlineRounded")},329904,(e,t,a)=>{"use strict";var n=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var i=n(e.r(421506)),r=e.r(391398);a.default=(0,i.default)([(0,r.jsx)("path",{d:"M17 7h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2zM1 11v10h6v-5h2v5h6V11L8 6zm12 8h-2v-5H5v5H3v-7l5-3.5 5 3.5z"},"0"),(0,r.jsx)("path",{d:"M10 3v1.97l2 1.43V5h9v14h-4v2h6V3z"},"1")],"MapsHomeWorkOutlined")},220490,e=>{"use strict";var t=e.i(75907),a=e.i(460997),n=e.i(191788),i=e.i(889878),r=e.i(600961),o=e.i(396851),s=e.i(395724),l=e.i(88152),d=e.i(713149),c=e.i(46739);function u(e){return(0,c.f)("MuiCard",e)}(0,d.f)("MuiCard",["root"]);var m=e.i(391398);let f=["className","raised"],h=(0,o.f)(l.f,{name:"MuiCard",slot:"Root",overridesResolver:(e,t)=>t.root})(()=>({overflow:"hidden"})),x=n.forwardRef(function(e,n){let o=(0,s.f)({props:e,name:"MuiCard"}),{className:l,raised:d=!1}=o,c=(0,a.f)(o,f),x=(0,t.f)({},o,{raised:d}),p=(e=>{let{classes:t}=e;return(0,r.f)({root:["root"]},u,t)})(x);return(0,m.jsx)(h,(0,t.f)({className:(0,i.f)(p.root,l),elevation:d?8:void 0,ref:n,ownerState:x},c))});e.s(["f",0,x],220490)},627242,201084,e=>{"use strict";var t=e.i(220490);e.s(["f",()=>t.f],627242);var a=e.i(106850);e.s(["f",()=>a.f],201084)},101934,e=>{"use strict";var t=e.i(460997),a=e.i(75907),n=e.i(191788),i=e.i(889878),r=e.i(600961),o=e.i(396851),s=e.i(395724),l=e.i(713149),d=e.i(46739);function c(e){return(0,d.f)("MuiCardActions",e)}(0,l.f)("MuiCardActions",["root","spacing"]);var u=e.i(391398);let m=["disableSpacing","className"],f=(0,o.f)("div",{name:"MuiCardActions",slot:"Root",overridesResolver:(e,t)=>{let{ownerState:a}=e;return[t.root,!a.disableSpacing&&t.spacing]}})(e=>{let{ownerState:t}=e;return(0,a.f)({display:"flex",alignItems:"center",padding:8},!t.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})}),h=n.forwardRef(function(e,n){let o=(0,s.f)({props:e,name:"MuiCardActions"}),{disableSpacing:l=!1,className:d}=o,h=(0,t.f)(o,m),x=(0,a.f)({},o,{disableSpacing:l}),p=(e=>{let{classes:t,disableSpacing:a}=e;return(0,r.f)({root:["root",!a&&"spacing"]},c,t)})(x);return(0,u.jsx)(f,(0,a.f)({className:(0,i.f)(p.root,d),ownerState:x,ref:n},h))});e.s(["f",0,h],101934)},106850,e=>{"use strict";var t=e.i(75907),a=e.i(460997),n=e.i(191788),i=e.i(889878),r=e.i(600961),o=e.i(396851),s=e.i(395724),l=e.i(713149),d=e.i(46739);function c(e){return(0,d.f)("MuiCardContent",e)}(0,l.f)("MuiCardContent",["root"]);var u=e.i(391398);let m=["className","component"],f=(0,o.f)("div",{name:"MuiCardContent",slot:"Root",overridesResolver:(e,t)=>t.root})(()=>({padding:16,"&:last-child":{paddingBottom:24}})),h=n.forwardRef(function(e,n){let o=(0,s.f)({props:e,name:"MuiCardContent"}),{className:l,component:d="div"}=o,h=(0,a.f)(o,m),x=(0,t.f)({},o,{component:d}),p=(e=>{let{classes:t}=e;return(0,r.f)({root:["root"]},c,t)})(x);return(0,u.jsx)(f,(0,t.f)({as:d,className:(0,i.f)(p.root,l),ownerState:x,ref:n},h))});e.s(["f",0,h],106850)},241129,e=>{"use strict";var t=e.i(523042);e.s(["f",()=>t.f])},885049,(e,t,a)=>{var n=e.r(733991);t.exports=e.r(8331)(n)},733991,(e,t,a)=>{var n=e.r(864353),i=e.r(622335);t.exports=function(e,t){return e&&n(e,t,i)}},928267,(e,t,a)=>{var n=e.r(478969),i=e.r(598921);t.exports=function(e,t){t=n(t,e);for(var a=0,r=t.length;null!=e&&a<r;)e=e[i(t[a++])];return a&&a==r?e:void 0}},980171,(e,t,a)=>{t.exports=function(e,t){return null!=e&&t in Object(e)}},305001,(e,t,a)=>{var n=e.r(698620),i=e.r(190835);t.exports=function(e,t,a,r){var o=a.length,s=o,l=!r;if(null==e)return!s;for(e=Object(e);o--;){var d=a[o];if(l&&d[2]?d[1]!==e[d[0]]:!(d[0]in e))return!1}for(;++o<s;){var c=(d=a[o])[0],u=e[c],m=d[1];if(l&&d[2]){if(void 0===u&&!(c in e))return!1}else{var f=new n;if(r)var h=r(u,m,c,e,t,f);if(!(void 0===h?i(m,u,3,r,f):h))return!1}}return!0}},305792,(e,t,a)=>{var n=e.r(708554),i=e.r(792384),r=e.r(625975),o=e.r(448684),s=e.r(122025);t.exports=function(e){return"function"==typeof e?e:null==e?r:"object"==typeof e?o(e)?i(e[0],e[1]):n(e):s(e)}},708554,(e,t,a)=>{var n=e.r(305001),i=e.r(461994),r=e.r(19939);t.exports=function(e){var t=i(e);return 1==t.length&&t[0][2]?r(t[0][0],t[0][1]):function(a){return a===e||n(a,e,t)}}},792384,(e,t,a)=>{var n=e.r(190835),i=e.r(758568),r=e.r(517217),o=e.r(970923),s=e.r(81673),l=e.r(19939),d=e.r(598921);t.exports=function(e,t){return o(e)&&s(t)?l(d(e),t):function(a){var o=i(a,e);return void 0===o&&o===t?r(a,e):n(t,o,3)}}},343054,(e,t,a)=>{t.exports=function(e){return function(t){return null==t?void 0:t[e]}}},502503,(e,t,a)=>{var n=e.r(928267);t.exports=function(e){return function(t){return n(t,e)}}},8331,(e,t,a)=>{var n=e.r(379858);t.exports=function(e,t){return function(a,i){if(null==a)return a;if(!n(a))return e(a,i);for(var r=a.length,o=t?r:-1,s=Object(a);(t?o--:++o<r)&&!1!==i(s[o],o,s););return a}}},461994,(e,t,a)=>{var n=e.r(81673),i=e.r(622335);t.exports=function(e){for(var t=i(e),a=t.length;a--;){var r=t[a],o=e[r];t[a]=[r,o,n(o)]}return t}},877697,(e,t,a)=>{var n=e.r(478969),i=e.r(713266),r=e.r(448684),o=e.r(805251),s=e.r(457279),l=e.r(598921);t.exports=function(e,t,a){t=n(t,e);for(var d=-1,c=t.length,u=!1;++d<c;){var m=l(t[d]);if(!(u=null!=e&&a(e,m)))break;e=e[m]}return u||++d!=c?u:!!(c=null==e?0:e.length)&&s(c)&&o(m,c)&&(r(e)||i(e))}},81673,(e,t,a)=>{var n=e.r(903275);t.exports=function(e){return e==e&&!n(e)}},19939,(e,t,a)=>{t.exports=function(e,t){return function(a){return null!=a&&a[e]===t&&(void 0!==t||e in Object(a))}}},758568,(e,t,a)=>{var n=e.r(928267);t.exports=function(e,t,a){var i=null==e?void 0:n(e,t);return void 0===i?a:i}},517217,(e,t,a)=>{var n=e.r(980171),i=e.r(877697);t.exports=function(e,t){return null!=e&&i(e,t,n)}},122025,(e,t,a)=>{var n=e.r(343054),i=e.r(502503),r=e.r(970923),o=e.r(598921);t.exports=function(e){return r(e)?n(o(e)):i(e)}},30256,e=>{"use strict";var t=e.i(391398),a=e.i(191788),n=e.i(432171),i=e.i(203828),r=e.i(738251),o=e.i(76381),s=e.i(813843),l=e.i(115871),d=e.i(587369),c=e.i(498681),u=e.i(159080);let m=u.f`
  query GetProperty($id: Int!) {
    location: Location_by_pk(id: $id) {
      id
      name
    }
  }
`;var f=e.i(191214),h=e.i(891962),x=e.i(570112),p=e.i(995197),g=e.i(445011);let b=e=>{let{propertyId:u}=e,b=(0,d.f)("(max-width:600px)"),{can:j}=(0,c.f)(),y=j("scheduledJob.view"),{query:I}=(0,i.useRouter)(),w=(0,a.useMemo)(()=>I.tab||"planned-maintenance",[I.tab]),[C,A]=(0,a.useState)(w),{loading:S,data:{location:_}={location:{}}}=(0,n.t)(m,{variables:{id:u}});if(S)return(0,t.jsx)(s.f,{height:"100%",width:"100%",justifyContent:"center",alignItems:"center",children:(0,t.jsx)(o.f,{color:"secondary"})});if(!_)return i.default.push("/404"),!1;let $={maxWidth:b?"100%":"calc(100vw - 280px)","& .MuiTabs-flexContainer>.MuiTab-root:first-child":{...!b&&{borderTopLeftRadius:0,borderBottomLeftRadius:0}}};return(0,t.jsxs)(r.f,{sx:{width:"100%",height:"100%"},children:[(0,t.jsxs)(s.f,{direction:b?"column":"row",children:[(0,t.jsx)(f.f,{withoutRightBorderRadius:!b,fullWidth:b,locationId:_.id,locationName:_.name}),y&&(0,t.jsx)(h.f,{value:C,onChange:(e,t)=>{A(t)},changeQuery:!0,sx:$,children:(0,t.jsx)(x.f,{value:"planned-maintenance",label:"Planned Maintenance"})})]}),!y&&(0,t.jsx)(l.f,{sx:{p:2},children:"PPM Schedules is not enabled for your account. Ask your account owner to turn it on."}),y&&(0,t.jsx)(p.f,{value:C,index:"planned-maintenance",...v,children:(0,t.jsx)(g.f,{locationId:_.id,locationName:_.name,calendarInitialFilters:{filterType:`location_${_.id}`,locationId:_.id},hideCalendarFilters:["location"],tableInitialFilters:{filterType:`location_${_.id}`,locationId:_.id},hideTableFilters:["location"],itemsInitialFilters:{locationId:_.id,filterType:`location_${_.id}`},hideItemsFilters:["location","complianceCategory"]})})]})},v={sx:{height:"calc(100% - 32px)"},boxSx:{height:"100%"}};var j=e.i(594301),y=e.i(293965);let I=u.f`
  query GetProperty($id: Int!) {
    location: Location_by_pk(id: $id) {
      id
      access
      createdAt
      name
      contactUserId
      status
      meta
      permitsRequired
      manager: Manager {
        id
        fullName
      }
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
      bookings: Jobs(order_by: { id: asc }, limit: 1) {
        id
        createdAt
      }
      customer: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        linkType
        account: Account {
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
      user: User {
        id
        name: nameFirst
        nameFirst
        nameLast
        phone
        status
        email
        createdAt
        fullName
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
      assets: Assets(order_by: { id: asc }, limit: 1) {
        id
        createdAt
      }
    }
  }
`,w=u.f`
  query GetLocationInvoices($locationId: Int!, $startDate: timestamptz, $endDate: timestamptz) {
    invoices: AccountEntry(
      where: {
        locationId: { _eq: $locationId }
        Account: { type: { _eq: "customer" } }
        type: { _in: ["invoice", "customerPpmInvoice", "proformaInvoice", "customerGroupInvoice"] }
        createdAt: { _gte: $startDate, _lte: $endDate }
      }
    ) {
      total: clientMeta(path: "amountInfo.total")
      totalAdHoc: clientMeta(path: "amounts.total")
      createdAt
    }
  }
`,C=u.f`
  query GetLocationReactiveJobs($locationId: Int!, $startDate: timestamptz, $endDate: timestamptz) {
    jobs: Job(
      where: {
        locationId: { _eq: $locationId }
        status: { _neq: "cancelled" }
        type: { _eq: "reactive" }
        _or: [
          { timingStart: { _gte: $startDate, _lte: $endDate } }
          { scheduledAt: { _gte: $startDate, _lte: $endDate } }
        ]
      }
    ) {
      timingStart
      scheduledAt
    }
  }
`,A=u.f`
  query GetLocationPpmJobs($locationId: Int!, $startDate: timestamptz, $endDate: timestamptz) {
    jobs: Job(
      where: {
        locationId: { _eq: $locationId }
        status: { _neq: "cancelled" }
        type: { _eq: "ppm" }
        _or: [
          { timingStart: { _gte: $startDate, _lte: $endDate } }
          { scheduledAt: { _gte: $startDate, _lte: $endDate } }
        ]
      }
    ) {
      timingStart
      scheduledAt
    }
  }
`;var S=e.i(740790),_=e.i(320037),$=e.i(362537),M=e.i(921451);function D(e){return Object.entries((0,_.default)(e.filter(e=>{let t=e.scheduledAt||e.timingStart;return(0,$.default)(t).isValid()}).map(e=>({...e,date:(0,$.default)(e.scheduledAt||e.timingStart).format("MM.YYYY")})),"date")).reduce((e,t)=>{let[a,n]=t;return{...e,[a]:n.length}},{})}var k=e.i(847474),T=e.i(436703),q=e.i(871931),E=e.i(760981),L=e.i(302966),N=e.i(411331),W=e.i(362407),F=e.i(795617),R=e.i(280445),B=e.i(747112),Y=e.i(115126);let P=e=>{let{location:a,refetch:n}=e,r=(e=>{let{property:a,offCanvas:n,refetch:r}=e,{hasRole:o}=(0,j.f)(),s=o("admin"),l=(0,F.w)(a,"registered"),d=(0,F.w)(a,"invoice"),c=e=>{e&&r()};return[{id:1,label:"Create location",active:!0,date:a?.createdAt||null,content:[{id:1,active:!!(a.createdAt&&a.name),data:`Name: ${a.name}`},{id:2,active:!!a.createdAt,data:`Access: ${a.access}`}]},{id:2,label:"Complete profile",info:"",active:!0,date:l?.createdAt||null,actions:[{id:1,active:s,content:"Main address",context:"secondary",handleClick:()=>{n.show({content:(0,t.jsx)(W.f,{addressId:l?.address?.id||null,entity:"Location",entityId:a.id,id:l?.id||null,onSubmit:c,type:"registered"}),submit:!1,title:"Manage addresses"})},type:"button"},{id:2,active:s,content:"Invoice address",context:"secondary",handleClick:()=>{n.show({content:(0,t.jsx)(W.f,{addressId:d?.address?.id||null,entity:"Location",entityId:a.id,id:d?.id||null,onSubmit:c,type:"invoice"}),submit:!1,title:"Manage addresses"})},type:"button"}]},{id:3,label:"Add assets",active:!0,info:"",date:a?.assets?.[0]?.createdAt||null,actions:[{id:1,active:s,content:"Add asset",context:"secondary",handleClick:()=>{i.default.push("/dashboard/assets?create=true")},type:"button"}]},{id:6,label:"Start issuing work orders",date:a.bookings?.length&&a.bookings?.[0]?String(a.bookings[0].createdAt):null,active:!0}]})({property:a,offCanvas:(0,N.f)(),refetch:n}),o=[{label:"Location manager",value:a?.manager?.fullName?`${a?.manager?.fullName} `:"Unassigned",link:a?.manager?.id?`/dashboard/users/view?id=${a?.manager?.id}`:void 0}];return(0,t.jsxs)(O,{defaultExpanded:!0,children:[(0,t.jsx)(L.f,{expandIcon:(0,t.jsx)(B.f,{}),children:(0,t.jsx)(l.f,{typography:"h6",children:"Profile"})}),(0,t.jsx)(E.f,{sx:{pt:0},children:(0,t.jsx)(Y.f,{enableBorder:!0,steps:r,summary:o},`stepper-${a.id}`)})]})},O=(0,R.f)(q.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0 !important;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;var U=e.i(396413);e.i(98824);var V=e.i(54635),H=e.i(714119),z=e.i(359786),G=e.i(443919),Q=e.i(63886),J=e.i(521039),K=e.i(681700),X=e.i(757157),Z=e.i(418630),ee=e.i(510123),et=e.i(755548),ea=e.i(74633),en=e.i(591003),ei=e.i(704129),er=e.i(195952),eo=e.i(497844),es=e.i(719588),el=e.i(511667);let ed=e=>{let{locationId:a,editable:i,expanded:o,onChangeExpanded:d}=e,c=(0,N.f)(),{user:u,hasRole:m}=(0,j.f)(),f=m("tenant"),h=m("customer"),{data:{items:x}={items:[]},loading:p,refetch:g}=(0,n.t)(er.J,{variables:{adminId:u.adminId,entityId:a,entity:"Location",category:"locationFloorplan",type:"image"}}),[b]=(0,el.f)("/media/delete-media",{queryKey:"deleteMediaFloorplan",method:"POST",onCompleted:()=>g()}),v=e=>{e?.stopPropagation(),c.show({content:(0,t.jsx)(ei.f,{accept:"image/*",category:"locationFloorplan",entity:"Location",entityId:a,expiryShow:!1,mediaMeta:null,multiple:!1,showVisibility:!1,onSuccess:()=>{c.close(),x?.[0]?.item?.id&&b({body:{mediaId:x[0].item.id}})},type:"image"}),title:e?"Upload location map":"Replace location map"})},y=x?.[0]?.item?.filename,I=[{field:"uploadedBy",headerName:"Uploaded by",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return t?.item?.user?.fullName}},{field:"uploadedAt",headerName:"Uploaded on",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,$.default)(t?.item?.createdAt).format("DD/MM/YYYY")}},{field:"actions",headerName:"",width:50,sortable:!1,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eo.f,{actions:[{icon:"edit",tooltip:"Replace",onClick:()=>v(null),disabled:f},{icon:"delete",tooltip:"Delete",disabled:f||h&&a?.item?.user?.accountUsers?.some(e=>e.accountId!==u.accountId),onClick:()=>{c.show({content:(0,t.jsx)(es.f,{mediaId:a.item.id,onSuccess:()=>{c.close(),g()}}),submit:!1,title:"Delete location map"})}}]})}}];return(0,t.jsx)(r.f,{children:(0,t.jsxs)(q.f,{expanded:o,onChange:d,sx:ec,children:[(0,t.jsx)(L.f,{expandIcon:(0,t.jsx)(B.f,{}),children:(0,t.jsx)(s.f,{width:"100%",direction:"row",alignItems:"center",justifyContent:"space-between",children:(0,t.jsx)(l.f,{variant:"h6",children:"Location map"})})}),(0,t.jsxs)(E.f,{children:[(0,t.jsx)(s.f,{alignItems:"center",children:x?.[0]?.item?.filename?(0,t.jsx)(en.f,{editable:!1,filename:y,showMarker:!1}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.f,{color:"muiGray.main",children:"Give users and engineers a visual guide for more accurate issue reporting and faster on-site navigation."}),i&&(0,t.jsx)(et.f,{disableMinWidth:!0,size:"small",color:"secondary",variant:"contained",onClick:v,sx:{mt:2,alignSelf:"flex-end"},children:"Upload map"})]})}),x?.length===1&&(0,t.jsx)(ea.s,{totalCount:x.length,autoHeight:!1,loading:p,columns:I,rows:x,containerHeight:"calc(100% - 32px)"})]})]})})},ec={backgroundColor:"#fff",boxShadow:"rgba(53, 64, 82, 0.05) 0 0 14px 0",borderRadius:"5px",border:"none !important",marginBottom:"0.5rem"};var eu=e.i(986846),em=e.i(714467),ef=e.i(862152);let eh=e=>{let{location:i,primaryCustomer:r,relatedCustomers:o=[],refetch:l}=e,d=(0,c.f)(),u=(0,N.f)(),{user:m,hasRole:f}=(0,j.f)(),[h,x]=(0,a.useState)(ef.y),[p,g]=(0,a.useState)(ef.y),b=(0,a.useMemo)(()=>(0,ef.t)(p),[p]),v=(0,a.useMemo)(()=>(0,ef.t)(h),[h]),y=f("admin"),I=f("customer"),q=f("admin_user"),E=f("customer_user"),L=d.hasUserModule("finances"),W=(y||I)&&(L||!q&&!E),F=d.admin.nonLoggedUserUrl,R=d?.admin?.modules?.nonLoggedUser&&F?.status==="active",B=(0,a.useMemo)(()=>{if(!R||!F?.fqdn)return"";let e=new URLSearchParams;return d.admin?.id&&d.admin?.name&&(e.set("companyId",String(d.admin?.id)),e.set("companyName",String(d.admin?.name))),i?.id&&i?.name&&(e.set("locationId",String(i.id)),e.set("locationName",String(i.name))),r?.id&&r?.name&&(e.set("customerId",String(r.id)),e.set("customerName",String(r.name))),`https://${F?.fqdn}?${e.toString()}`},[d.admin?.id,d.admin?.name,r,i.id,i.name,R,F?.fqdn]),{data:{jobs:Y}={jobs:[]}}=(0,n.t)(C,{skip:!W,variables:{locationId:i.id,...b}}),{data:{jobs:O}={jobs:[]}}=(0,n.t)(A,{skip:!W,variables:{locationId:i.id,...b}}),{data:{invoices:et}={invoices:[]}}=(0,n.t)(w,{skip:!W,variables:{locationId:i.id,...v}}),ea=Object.entries((0,_.default)(et.map(e=>({...e,date:(0,$.default)(e.createdAt).format("MM.YYYY")})),"date")).reduce((e,t)=>{let[a,n]=t,i=n.reduce((e,t)=>{let a=t.totalAdHoc??t.total??0;return(0,M.U)(e+a,2)},0);return{...e,[a]:i}},{}),en=D(Y),ei=D(O),{createdAt:er,id:eo,user:es}=i,el=(0,k.w)(i,"registered"),ec=(0,k.w)(i,"invoice"),eh={accountName:r?.name,country:el?.address?.country?.name,createdAt:er,fullName:es?.fullName,position:es?.accounts?.[0]?.position,phone:es?.phone,permitsRequired:i?.permitsRequired,xeroContactId:r?.meta?.xeroContactId};return(0,t.jsxs)(S.f,{container:!0,spacing:2,children:[(0,t.jsxs)(S.f,{item:!0,xs:12,md:6,md2:4,children:[(0,t.jsx)(G.f,{avatar:(0,T.f)(r?.media),entity:{id:i.id,description:r?.name,descriptionLink:`/dashboard/customers/view?id=${r?.id}`,name:i.name||"Not Specified",accountUsers:r?.accountUsers||[],meta:{}},entityName:"Location",editable:f("admin"),relatedParties:o,onEdit:()=>void u.show({content:(0,t.jsx)(z.f,{locationId:i.id,refetch:l,close:u.close}),title:"Edit property",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"75vw",lg:"60vw",lg2:"60vw"})}),(0,t.jsx)(Z.f,{surface:"location_details",locationId:i.id}),W&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(em.f,{reactiveJobsCountByMonths:en,ppmJobsCountByMonths:ei,selectedYear:p,setSelectedYear:g}),(0,t.jsx)(eu.f,{invoicesTotalByMonths:ea,selectedYear:h,setSelectedYear:x,entity:"location"})]}),(0,t.jsx)(X.f,{contactUser:eh})]}),(0,t.jsxs)(S.f,{item:!0,xs:12,md:6,md2:4,children:[(0,t.jsx)(P,{refetch:l,location:i}),el&&(0,t.jsx)(Q.f,{address:el.address,entity:"Location",entityId:i.id,id:el.id,refetch:l,showMap:!0,title:"Site address",type:"registered"}),ec&&(0,t.jsx)(Q.f,{address:ec.address,entity:"Location",entityId:i.id,id:ec.id,refetch:l,title:"Invoice address",type:"invoice"}),(0,t.jsx)(J.f,{locationId:i.id})]}),(0,t.jsx)(S.f,{item:!0,xs:12,md:12,md2:4,children:(0,t.jsxs)(s.f,{gap:.5,children:[f("admin")&&f("customer")&&(0,t.jsx)(ee.f,{subscription:!0,showMyTaskButton:!0,locationId:i.id,accordionSx:ex}),(0,t.jsx)(ed,{locationId:i.id,editable:f("admin")}),f("admin")&&(0,t.jsx)(K.f,{entity:"Location",entityId:i.id,title:"Notes"}),(0,t.jsx)(U.f,{entity:"Location",category:null,entityId:eo,showActionButtons:!0,accordionSx:ex,withMainPhoto:!0,defaultExpanded:!0}),(0,t.jsx)(H.f,{id:i.id,adminId:m.adminId,title:"Chat",scope:"location",maxHeight:"1000px",accordionSx:ex,customerId:r?.id,defaultExpanded:!0}),R&&(0,t.jsx)(V.f,{id:`location-qr-${i.id}`,value:B,isExpandedByDefault:!0})]})})]})},ex={backgroundColor:"#fff",boxShadow:"rgba(53, 64, 82, 0.05) 0 0 14px 0",borderRadius:"5px",border:"none !important",marginBottom:"0.5rem"},ep=e=>{let{location:n,primaryCustomer:i,refetch:r}=e,o=(0,c.f)(),l=(0,N.f)(),{user:u}=(0,j.f)(),m=(0,d.f)("(max-width: 1080px)"),f=o?.admin?.nonLoggedUserUrl,h=o?.admin?.modules?.nonLoggedUser&&f?.status==="active",x=(0,a.useMemo)(()=>{if(!h||!f?.fqdn)return"";let e=new URLSearchParams;return o.admin?.id&&o.admin?.name&&(e.set("companyId",String(o.admin?.id)),e.set("companyName",String(o.admin?.name))),n?.id&&n?.name&&(e.set("locationId",String(n.id)),e.set("locationName",String(n.name))),i?.id&&i?.name&&(e.set("customerId",String(i.id)),e.set("customerName",String(i.name))),`https://${f?.fqdn}?${e.toString()}`},[o.admin?.id,o.admin?.name,i,n.id,n.name,h,f?.fqdn]),{createdAt:p,id:g,user:b}=n,v=(0,k.w)(n,"registered"),y={accountName:i?.name,country:v?.address?.country?.name,createdAt:p,fullName:b?.fullName,position:b?.accounts?.[0]?.position,phone:b?.phone,permitsRequired:n?.permitsRequired,xeroContactId:i?.meta?.xeroContactId};return(0,t.jsxs)(S.f,{container:!0,spacing:2,children:[(0,t.jsxs)(S.f,{item:!0,xs:12,md:6,md2:4,children:[(0,t.jsx)(G.f,{avatar:(0,T.f)(i?.media),entity:{id:n.id,description:i?.name,descriptionLink:`/dashboard/customers/view?id=${i?.id}`,name:n.name||"Not Specified",accountUsers:i?.accountUsers||[],meta:{}},entityName:"Location",editable:!1,onEdit:()=>void l.show({content:(0,t.jsx)(z.f,{locationId:n.id,refetch:r,close:l.close}),title:"Edit property",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"75vw",lg:"60vw",lg2:"60vw"})}),(0,t.jsx)(X.f,{contactUser:y})]}),(0,t.jsx)(S.f,{item:!0,xs:12,md:6,md2:4,children:(0,t.jsxs)(s.f,{gap:.5,children:[(0,t.jsx)(ed,{locationId:n.id,editable:!1}),(0,t.jsx)(U.f,{entity:"Location",category:null,entityId:g,showActionButtons:!1,accordionSx:eg,defaultExpanded:!0}),m&&(0,t.jsx)(H.f,{id:n.id,adminId:u.adminId,title:"Chat",scope:"location",maxHeight:"1000px",accordionSx:eg,customerId:i?.id,defaultExpanded:!0}),h&&m&&(0,t.jsx)(V.f,{id:`location-qr-${n.id}`,value:x,isExpandedByDefault:!0})]})}),!m&&(0,t.jsx)(S.f,{item:!0,md2:4,children:(0,t.jsxs)(s.f,{gap:.5,children:[(0,t.jsx)(H.f,{id:n.id,adminId:u.adminId,title:"Chat",scope:"location",maxHeight:"1000px",accordionSx:eg,customerId:i?.id,defaultExpanded:!0}),h&&(0,t.jsx)(V.f,{id:`location-qr-${n.id}`,value:x,isExpandedByDefault:!0})]})})]})},eg={backgroundColor:"#fff",boxShadow:"rgba(53, 64, 82, 0.05) 0 0 14px 0",borderRadius:"5px",border:"none !important",marginBottom:"0.5rem"};var eb=e.i(162854);let ev=e=>{let{locationId:a,primaryCustomerId:n,primaryCustomerMeta:i,relatedCustomerIds:r,refetch:o}=e;return(0,t.jsx)(eb.f,{type:"customer",accountId:n,relatedCustomerIds:r,locationId:a,meta:i??{},accountRefetch:o})};var ej=e.i(422411),ey=e.i(88152),eI=e.i(322135),ew=e.i(889231),eC=e.i(106997),eA=e.i(424894),eS=e.i(776204),e_=e.i(426778);let e$=e_.t({id:e_.H(),name:e_.x().required(),description:e_.x(),status:e_.x().oneOf(["active","inactive"]).required(),locationId:e_.H().required(),customerId:e_.H().required()}),eM=u.f`
  mutation UpsertSublocation($objects: [Sublocation_insert_input!]!) {
    insert_Sublocation(
      objects: $objects
      on_conflict: {
        constraint: Sublocation_pkey
        update_columns: [name, description, active, locationId]
      }
    ) {
      returning {
        id
      }
    }
  }
`;u.f`
  mutation UpdateSublocation($id: Int!, $changes: Sublocation_set_input) {
    update_Sublocation_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;var eD=e.i(652148),ek=e.i(824451),eT=e.i(207646),eq=e.i(122989),eE=e.i(21557),eL=e.i(684779);let eN=e=>{let{defaultValues:a,offCanvas:i,refetchList:r=()=>{}}=e,{user:d}=(0,j.f)(),c=(0,eE.f)(),{control:u,errors:m,register:f,handleSubmit:h}=(0,ej.G)({defaultValues:{...a,status:a?.active},resolver:(0,eA.yupResolver)(e$)}),x=a?.id,p=!!x,{data:{items:g}={items:[]},loading:b,refetch:v}=(0,n.t)(er.J,{variables:{adminId:d.adminId,entityId:x,entity:"Sublocation",category:"sublocationFloorplan",type:"image"},skip:!p}),y=g?.[0]?.item?.filename,[I,{loading:w}]=(0,eS.f)(eM,{refetchQueries:["GetSublocations"],onCompleted:()=>{i&&i.close()},onError:()=>{c.show({content:"Error saving the sublocation",severity:"error"})}}),[C]=(0,el.f)("/media/delete-media",{queryKey:"deleteMediaSublocation",method:"POST",onCompleted:()=>{v(),r()}}),A=()=>{i.show({content:(0,t.jsx)(ei.f,{accept:"image/*",category:"sublocationFloorplan",entity:"Sublocation",entityId:x,expiryShow:!1,mediaMeta:null,multiple:!1,showVisibility:!1,onSuccess:()=>{v(),g?.[0]?.item?.id&&C({body:{mediaId:g[0].item.id}}),i.close()},type:"image"}),title:"Upload sublocation map"})},S=[{field:"uploadedBy",headerName:"Uploaded by",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return t?.item?.user?.fullName}},{field:"uploadedAt",headerName:"Uploaded on",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,$.default)(t?.item?.createdAt).format("DD/MM/YYYY")}},{field:"actions",headerName:"",width:50,sortable:!1,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eo.f,{actions:[{icon:"edit",tooltip:"Replace",onClick:()=>A()},{icon:"delete",tooltip:"Delete",disabled:a?.item?.user?.accountUsers?.some(e=>e.accountId!==d.accountId),onClick:()=>{i.show({content:(0,t.jsx)(es.f,{mediaId:a.item?.id,onSuccess:()=>{i.close(),v()}}),submit:!1,title:"Delete sublocation map"})}}]})}}];return(0,t.jsxs)("form",{id:"sublocationFrom",onSubmit:h(e=>{let{customerId:t,status:a,...n}=e;I({variables:{objects:[{...n,active:"active"===a}]}})}),children:[(0,t.jsx)(eL.f,{sx:{zIndex:1e5},open:w,children:(0,t.jsx)(o.f,{color:"secondary"})}),!!a?.id&&(0,t.jsx)(eD.f,{name:"id",type:"hidden",sx:{display:"none"},inputRef:f,defaultValue:a?.id}),(0,t.jsx)(s.f,{marginBottom:3,children:(0,t.jsx)(ej.e,{name:"customerId",control:u,render:e=>{let{value:n}=e;return(0,t.jsx)(ek.f,{value:a?.customerOptions?.find(e=>e.value===n)||null,limitTags:1,label:"Customer",variant:"standard",color:"secondary",fullWidth:!0,options:a?.customerOptions||[],disabled:!0,error:!!m.customerId,helperText:m.customerId?.message})}})}),(0,t.jsx)(s.f,{marginBottom:3,children:(0,t.jsx)(ej.e,{name:"locationId",control:u,render:e=>{let{value:n}=e;return(0,t.jsx)(ek.f,{value:a?.locationOptions?.find(e=>e.value===n)||null,limitTags:1,label:"Property",variant:"standard",color:"secondary",fullWidth:!0,disabled:!0,options:a?.locationOptions||[],error:!!m.locationId,helperText:m.locationId?.message})}})}),(0,t.jsx)(s.f,{marginBottom:3,children:(0,t.jsx)(eD.f,{name:"name",placeholder:"Name",fullWidth:!0,variant:"standard",color:"secondary",inputRef:f,error:!!m.name,helperText:m.name?.message})}),(0,t.jsx)(s.f,{marginBottom:3,children:(0,t.jsx)(eD.f,{name:"description",placeholder:"Description",fullWidth:!0,variant:"standard",color:"secondary",inputRef:f,error:!!m.description,helperText:m.description?.message})}),(0,t.jsx)(s.f,{marginBottom:3,children:(0,t.jsx)(ej.e,{name:"status",control:u,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(eq.f,{value:a||"",onChange:n,options:eT.f,label:"Status",fullWidth:!0,variant:"standard",color:"secondary",error:!!m.status,helperText:m.status?.message})}})}),p&&(0,t.jsxs)(s.f,{marginBottom:3,children:[(0,t.jsx)(l.f,{sx:eW.title,children:"Sublocation Map"}),(0,t.jsx)(s.f,{children:g?.[0]?.item?.filename?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(en.f,{editable:!1,showMarker:!1,filename:y}),g?.length===1&&(0,t.jsx)(ea.s,{totalCount:g.length,autoHeight:!1,loading:b,columns:S,rows:g,containerHeight:"calc(100% - 32px)"})]}):(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{sx:eW.description,children:"Give users and engineers a visual guide for more accurate issue reporting and faster on-site navigation."}),(0,t.jsx)(et.f,{disableMinWidth:!0,size:"small",color:"secondary",variant:"contained",onClick:A,sx:{mt:2,alignSelf:"flex-end"},children:"Upload map"})]})})]})]})},eW={title:{fontSize:"14px",marginBottom:"15px",color:"gray"},description:{fontSize:"12px",color:"gray"}};var eF=e.i(128662),eR=e.i(329904);let eB=u.f`
  query GetSublocations(
    $locationId: Int!
    $active: Boolean
    $limit: Int = 50
    $offset: Int = 0
    $orderBy: [Sublocation_order_by!]
  ) {
    sublocations: Sublocation(
      where: { locationId: { _eq: $locationId }, active: { _eq: $active } }
      limit: $limit
      offset: $offset
      order_by: $orderBy
    ) {
      id
      name
      description
      active
      createdAt
      updatedAt
      meta
      media: Media {
        id
        entity
        mediaId
      }
      location: Location {
        id
        name
        manager: Manager {
          id
          fullName
        }
      }
    }
    meta: Sublocation_aggregate(where: { locationId: { _eq: $locationId } }) {
      aggregate {
        count
      }
    }
  }
`;u.f`
  query GetSublocationMeta($id: Int!) {
    sublocation: Sublocation_by_pk(id: $id) {
      meta
    }
  }
`;var eY=e.i(239964);u.f`
  query GetSublocations($locationId: Int!, $active: Boolean, $limit: Int = 50, $offset: Int = 0) {
    sublocations: Sublocation(
      where: { locationId: { _eq: $locationId }, active: { _eq: $active } }
    ) {
      id
      name
      description
      active
      createdAt
      updatedAt
      location: Location {
        id
        name
      }
    }
    meta: Sublocation_aggregate(where: { locationId: { _eq: $locationId } }) {
      aggregate {
        count
      }
    }
  }
`;let eP=u.f`
  query GetSublocationDataForQrCode($sublocationId: Int!) {
    sublocation: Sublocation_by_pk(id: $sublocationId) {
      id
      name
      location: Location {
        id
        name
        customer: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
          linkType
          account: Account {
            id
            name
          }
        }
      }
    }
  }
`;u.f`
  mutation UpsertSublocation($objects: [Sublocation_insert_input!]!) {
    insert_Sublocation(
      objects: $objects
      on_conflict: {
        constraint: Sublocation_pkey
        update_columns: [name, description, active, locationId]
      }
    ) {
      returning {
        id
      }
    }
  }
`;let eO=e=>{let{sublocationId:i}=e,{admin:r}=(0,c.f)(),o=r.nonLoggedUserUrl,l=r?.modules?.nonLoggedUser&&o?.status==="active",{data:{sublocation:d}={sublocation:null}}=(0,n.t)(eP,{variables:{sublocationId:i}}),u=(0,a.useMemo)(()=>{if(!l||!o?.fqdn||!d)return"";let e=new URLSearchParams,t=d?.location,a=t?.customer?.find(e=>"primary"===e.linkType)?.account;return r?.id&&r?.name&&(e.set("companyId",String(r?.id)),e.set("companyName",String(r?.name))),t?.id&&t?.name&&(e.set("locationId",String(t.id)),e.set("locationName",String(t.name))),a?.id&&a?.name&&(e.set("customerId",String(a.id)),e.set("customerName",String(a.name))),`https://${o?.fqdn}?${e.toString()}`},[r?.id,r?.name,d,l,o?.fqdn]);return(0,t.jsx)(s.f,{children:(0,t.jsx)(V.f,{id:`new-sublocation-qr-${i}`,value:u,collapsible:!1})})};var eU=e.i(122965);let eV=e=>{let{location:i,customer:r}=e,o=(0,N.f)(),d=(0,c.f)(),{hasRole:u}=(0,j.f)(),[m,f]=(0,a.useState)(null),h=u("tenant"),x=d?.admin?.nonLoggedUserUrl,p=d?.admin?.modules?.nonLoggedUser&&x?.status==="active",{control:g,watch:b}=(0,ej.G)({defaultValues:{status:{label:"Active",value:"active"}}}),{reference:v,pagination:y,order:I}=(0,eU.f)({}),[w,C]=(0,a.useState)({active:!0}),A=b("status"),{data:{sublocations:S,meta:_}={sublocations:[],meta:{aggregate:{totalCount:0}}},loading:$,refetch:M}=(0,n.t)(eB,{variables:{...w,locationId:i.id,...y,orderBy:I}});(0,a.useEffect)(()=>{C({active:A?.value==="active"})},[A?.value]);let D=e=>{e.stopPropagation();let a={customerOptions:[{value:r.id,label:r.name}],locationOptions:[{value:i.id,label:i.name}],customerId:r.id,locationId:i.id};o.show({content:(0,t.jsx)(eN,{defaultValues:a,offCanvas:o,refetchList:M}),submitForm:"sublocationFrom",title:"Add sublocation"})},k=(e,a)=>{e.stopPropagation();let n={id:a.id,name:a.name,description:a.description,meta:a.meta,active:a.item.active?"active":"inactive",customerOptions:[{value:r.id,label:r.name}],locationOptions:[{value:i.id,label:i.name}],customerId:r.id,locationId:i.id};o.show({content:(0,t.jsx)(eN,{defaultValues:n,offCanvas:o,refetchList:M}),submitForm:"sublocationFrom",title:"Edit sublocation"})},[T]=(0,el.f)("/media/delete-media",{queryKey:"deleteMediaSublocationTable",method:"POST",onCompleted:()=>M()}),q=e=>[...u("admin")||u("customer")?[{context:"secondary",icon:"uploadFile",onClick:a=>{let n;return a.stopPropagation(),n=e.item.media?.find(e=>"Sublocation"===e.entity),void o.show({content:(0,t.jsx)(ei.f,{accept:"image/*",category:"sublocationFloorplan",entity:"Sublocation",entityId:e.id,expiryShow:!1,mediaMeta:null,multiple:!1,showVisibility:!1,onSuccess:()=>{M(),n?.mediaId&&T({body:{mediaId:n.mediaId}}),o.close(),k(a,e)},type:"image"}),title:"Upload sublocation map"})},tooltip:"Upload map"}]:[],...u("tenant")?[]:[{context:"secondary",icon:"edit",onClick:t=>k(t,e),tooltip:"Edit"}],...p?[{context:"secondary",icon:"info",onClick:a=>{a.stopPropagation(),o.show({content:(0,t.jsx)(eO,{sublocationId:e.id}),title:"Sublocation info",submit:!1})},tooltip:"Info"}]:[]],E=[{headerName:"Name",field:"name",flex:1,minWidth:100},{headerName:"Location",field:"{'Location': {'name': 'ORDER'}}",flex:1,minWidth:150,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(ew.f,{color:"secondary",noWrap:!a?.locationId,children:a?.locationName||"-"})}},{minWidth:180,flex:1,field:"{'Location': {'Manager': {'fullName': 'ORDER'}}}",headerName:"Location Manager",renderCell:e=>{let{row:a}=e;return(0,t.jsx)(ew.f,{noWrap:!a.locationManagerId,color:"secondary",href:`/dashboard/users/view?id=${a.locationManagerId}`,children:a.locationManagerName})}},{headerName:"Description",field:"description",flex:1,minWidth:100},{headerName:"Status",field:"active",flex:1,minWidth:80},{headerName:"Map",field:"hasMedia",flex:1,sortable:!1,renderCell:e=>{let{row:a}=e,n=m===a.id,i=()=>{f(m===a.id?null:a.id)},r=()=>{f(a.id)},o=()=>{f(null)};return(0,t.jsx)(s.f,{onClick:e=>e.stopPropagation(),onMouseEnter:e=>e.stopPropagation(),onMouseLeave:e=>e.stopPropagation(),children:a.hasMedia?(0,t.jsx)(eI.f,{arrow:!0,open:n,onClose:o,disableFocusListener:!0,disableTouchListener:!0,title:"Map has been uploaded for this sublocation.",children:(0,t.jsx)(eR.default,{color:"secondary",onClick:i,onMouseEnter:r,onMouseLeave:o,sx:{cursor:"pointer"}})}):(0,t.jsx)(eI.f,{arrow:!0,open:n,onClose:o,disableFocusListener:!0,disableTouchListener:!0,title:"No map has been uploaded for this sublocation.",children:(0,t.jsx)(eR.default,{color:"disabled",onClick:i,onMouseEnter:r,onMouseLeave:o,sx:{cursor:"pointer"}})})})}},{headerName:"Actions",field:"actions",flex:1,minWidth:80,sortable:!1,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eY.f,{row:a,actionsData:q})}}];return(0,t.jsxs)(s.f,{width:"100%",spacing:2,sx:{height:"100%"},children:[(0,t.jsxs)(s.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(ej.e,{name:"status",control:g,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(eC.f,{value:a,disableClearable:!0,textFieldProps:{color:"secondary",variant:"standard",label:"Select status"},sx:{width:"200px"},onChange:(e,t)=>n(t),options:[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]})}}),!u("tenant")&&(0,t.jsx)(et.f,{variant:"contained",color:"secondary",onClick:D,children:"Create Sublocation"})]}),(0,t.jsxs)(ey.f,{sx:{padding:"16px 0px",height:"calc(90vh - 52px)"},children:[(0,t.jsx)(l.f,{ml:2,variant:"h5",sx:{fontWeight:600,marginBottom:"15px"},children:"Sublocations"}),(S?.length||$)&&(0,t.jsx)(ea.s,{...v,loading:$,columns:E,rows:S.map(e=>({name:e.name,locationName:e.location.name,description:e.description,active:e.active?"Active":"Inactive",meta:e.meta,hasMedia:e.media?.some?.(e=>"Sublocation"===e.entity)||!1,actions:"",id:e.id,locationId:e.location.id,locationManagerId:e.location.manager?.id,locationManagerName:e.location.manager?.fullName,item:e})),totalCount:_.aggregate.totalCount,autoHeight:!1,containerHeight:"calc(100% - 52px)"}),!S?.length&&!$&&(0,t.jsx)(eF.f,{imageSrc:"/static/icons/no_locations_found.svg",title:"No sublocations",subtitleFirstLine:"You currently have no sublocations set up in the system",subtitleSecondLine:"Click create sublocation to get started building.",buttonText:h?null:"Create sublocation",onAction:h?null:D})]})]})};var eH=e.i(22024),ez=e.i(765099),eG=e.i(522054),eQ=e.i(800884),eJ=e.i(996706);e.i(443645);var eK=e.i(648116),eX=e.i(335453),eZ=e.i(953116),e0=e.i(218659),e1=e.i(553875),e2=e.i(986351),e5=e.i(964770),e8=e.i(140021),e6=e.i(534971),e9=e.i(699737),e4=e.i(468156),e3=e.i(562367),e7=e.i(441353),te=e.i(722394),tt=e.i(49077),ta=e.i(559868),tn=e.i(868450),ti=e.i(933129),tr=e.i(639907),to=e.i(827010),ts=e.i(851123),tl=e.i(877341),td=e.i(928382),tc=e.i(37332);let tu=["GetServiceSchedules"],tm=e=>{let{scheduleId:i,entityId:r,close:c}=e,u=(0,d.f)("(max-width: 600px)"),[m,f]=(0,eK.f)(),[h,x]=(0,a.useState)(i||null),[p,g]=(0,a.useState)(null),{handleSubmit:b,control:v,errors:j,watch:y,setValue:I,reset:w}=(0,ej.G)({defaultValues:{status:"active",coverageAreas:[],includeTravelTime:!1},context:{scheduleId:h,defaultScheduleId:i},resolver:(0,eA.yupResolver)(e7.x)}),C=(0,ej.v)({control:v,name:"days"}),A=y("coverageAreas"),{loading:_}=(0,n.t)(eJ.O,{skip:!h,variables:{serviceScheduleId:h},onCompleted:e=>{let{serviceSchedule:t}=e;w({...(0,tr.m)(t)})}}),{service:M,sla:D}=(()=>{let[e,t]=(0,a.useState)(""),[n,i]=(0,a.useState)(""),[r,{loading:o,data:{items:s}={items:[]}}]=(0,tl.f)(to.Z,{variables:{q:""!==e?`%${e}%`:null,limit:50,offset:0}}),[l,{loading:d,data:{items:c}={items:[]}}]=(0,tl.f)(ts.U,{variables:{where:{name:{_eq:""!==n?`%${n}%`:null},subtype:{_eq:"reactive"}},limit:50,offset:0}});return{service:{options:s,loading:o,onOpen:()=>r(),onSearchChange:t},sla:{options:c,loading:d,onOpen:()=>l(),onSearchChange:i}}})(),{createSchedule:k,updateSchedule:T,isSaving:q}=(0,tc.f)({refetchQueries:tu,onSaved:c}),E=(0,a.useMemo)(()=>h||i?"Edit location schedule":"Create location schedule",[i,h]);return(0,t.jsxs)("form",{onSubmit:b(e=>{let t=(0,ti.Z)({form:e,entityId:r});h||i?T(h,t):k(t)}),children:[m,_&&(0,t.jsx)(e1.f,{sx:{zIndex:1e5},open:!0,children:(0,t.jsx)(o.f,{color:"secondary"})}),(0,t.jsx)(tf,{is600pxOrLess:u,children:(0,t.jsxs)(s.f,{height:"100%",width:"100%",children:[(0,t.jsx)(s.f,{children:(0,t.jsx)(l.f,{variant:"h5",fontWeight:700,children:E})}),(0,t.jsx)(s.f,{height:"100%",pt:2,pr:2,sx:{overflowY:"scroll"},children:(0,t.jsxs)(S.f,{container:!0,columnSpacing:2,children:[(0,t.jsxs)(S.f,{container:!0,item:!0,xs:12,md2:7,columnSpacing:2,rowSpacing:2,children:[(0,t.jsxs)(S.f,{item:!0,xs:12,sm2:6,children:[(0,t.jsxs)(s.f,{spacing:2,mb:2,children:[(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",width:"100%",children:[(0,t.jsx)(l.f,{mr:"29px",children:"Service"}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",width:"100%",spacing:1,children:[(0,t.jsx)(ej.e,{name:"service",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(ek.f,{...M,fullWidth:!0,filterSelectedOptions:!0,isOptionEqualToValue:(e,t)=>e.value===t.value,value:a||null,onChange:(e,t)=>{t?.value?n(t):(x(null),w({...e6.e}))},color:"secondary",variant:"standard",placeholder:"Service",error:!!j.service,helperText:j.service?.message})}}),(0,t.jsx)(eI.f,{title:"Add service",children:(0,t.jsx)(et.f,{disableMinWidth:!0,color:"secondary",variant:"contained",size:"small",onClick:e=>{e.stopPropagation(),f({content:e=>{let{onClose:a}=e;return(0,t.jsx)(ta.f,{close:a})}})},children:"+"})})]})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",width:"100%",spacing:2,children:[(0,t.jsx)(l.f,{children:"Schedule"}),(0,t.jsx)(ej.e,{name:"scheduleName",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(eD.f,{fullWidth:!0,color:"secondary",variant:"standard",placeholder:"Schedule name",value:a,onChange:n,error:!!j.scheduleName,helperText:j.scheduleName?.message})}})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",width:"100%",children:[(0,t.jsx)(l.f,{mr:"34px",children:"Status"}),(0,t.jsx)(ej.e,{name:"status",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(eq.f,{fullWidth:!0,variant:"standard",color:"secondary",error:!!j.status,helperText:j.status?.message,value:a,onChange:n,options:[...e6.P]})}})]})]}),(0,t.jsxs)(s.f,{width:"100%",mb:2,children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"Priority"}),(0,t.jsx)(ej.e,{name:"priority",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(ek.f,{...D,multiple:!0,fullWidth:!0,color:"secondary",filterSelectedOptions:!0,value:a||[],onChange:(e,t)=>{n(t)},placeholder:"Select priority",variant:"standard",error:!!j.priority,helperText:j.priority?.message})}})]}),(0,t.jsxs)(S.f,{container:!0,item:!0,columnSpacing:2,rowSpacing:2,children:[(0,t.jsxs)(S.f,{item:!0,xs:12,md:6,md2:12,lg2:6,children:[(0,t.jsx)(l.f,{children:"Minimum duration"}),(0,t.jsx)(ej.e,{name:"minimumDuration",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(tn.default,{sx:{height:"18px"}}),rightLabel:"Mins",sx:{width:"120px"},type:"number",value:a,onChange:n,error:!!j.minimumDuration,helperText:j.minimumDuration?.message})}})]}),(0,t.jsxs)(S.f,{item:!0,xs:12,md:6,md2:12,lg2:6,children:[(0,t.jsx)(l.f,{children:"Minimum increment"}),(0,t.jsx)(ej.e,{name:"minimumIncrement",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(tn.default,{sx:{height:"18px"}}),rightLabel:"Mins",sx:{width:"120px"},type:"number",value:a,onChange:n,error:!!j.minimumIncrement,helperText:j.minimumIncrement?.message})}})]})]})]}),(0,t.jsxs)(S.f,{item:!0,xs:12,sm2:6,children:[(0,t.jsx)(e3.f,{editable:!0,paginationSize:4,name:"coverageAreas",values:A||[],setValue:I}),(0,t.jsx)(ej.e,{name:"coverageAreas",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)("input",{value:a,onChange:n,type:"hidden"})}})]}),(0,t.jsxs)(S.f,{width:"100%",container:!0,item:!0,xs:12,columnSpacing:2,children:[(0,t.jsxs)(S.f,{item:!0,xs:12,width:"100%",pr:2,mb:1,children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"Rates"}),(0,t.jsx)(e2.f,{})]}),(0,t.jsx)(S.f,{item:!0,xs:12,sm3:4,children:(0,t.jsxs)(s.f,{spacing:1,width:"100%",children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"Normal"}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{children:"First hour"}),(0,t.jsx)(ej.e,{name:"normal.firstHour",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",sx:{minWidth:"80px"},inputProps:{min:0,step:.01},type:"number",value:a,onChange:n,error:!!j.normal?.firstHour,helperText:j.normal?.firstHour?.message})}})]}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{children:"Subsequent hours"}),(0,t.jsx)(ej.e,{name:"normal.subsequentHours",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",sx:{minWidth:"80px"},inputProps:{min:0,step:.01},type:"number",value:a,onChange:n,error:!!j.normal?.subsequentHours,helperText:j.normal?.subsequentHours?.message})}})]})]})}),(0,t.jsx)(S.f,{item:!0,xs:12,sm3:4,children:(0,t.jsxs)(s.f,{spacing:1,width:"100%",children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"OOH"}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{children:"First hour"}),(0,t.jsx)(ej.e,{name:"ooh.firstHour",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",sx:{minWidth:"80px"},inputProps:{min:0,step:.01},type:"number",value:a,onChange:n,error:!!j.ooh?.firstHour,helperText:j.ooh?.firstHour?.message})}})]}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{children:"Subsequent hours"}),(0,t.jsx)(ej.e,{name:"ooh.subsequentHours",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",sx:{minWidth:"80px"},inputProps:{min:0,step:.01},type:"number",value:a,onChange:n,error:!!j.ooh?.subsequentHours,helperText:j.ooh?.subsequentHours?.message})}})]})]})}),(0,t.jsx)(S.f,{item:!0,xs:12,sm3:4,children:(0,t.jsxs)(s.f,{spacing:1,width:"100%",children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"Premium"}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{children:"First hour"}),(0,t.jsx)(ej.e,{name:"premium.firstHour",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",sx:{minWidth:"80px"},inputProps:{min:0,step:.01},type:"number",value:a,onChange:n,error:!!j.premium?.firstHour,helperText:j.premium?.firstHour?.message})}})]}),(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{children:"Subsequent hours"}),(0,t.jsx)(ej.e,{name:"premium.subsequentHours",control:v,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{fullWidth:!0,leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",sx:{minWidth:"80px"},inputProps:{min:0,step:.01},type:"number",value:a,onChange:n,error:!!j.premium?.subsequentHours,helperText:j.premium?.subsequentHours?.message})}})]})]})}),(0,t.jsx)(S.f,{item:!0,xs:12,children:(0,t.jsx)(td.f,{control:v})})]})]}),(0,t.jsx)(S.f,{item:!0,xs:12,md2:5,children:(0,t.jsxs)(s.f,{spacing:1,children:[(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,mb:1,children:"Times"}),(0,t.jsx)(e2.f,{})]}),(0,t.jsx)(e4.f,{}),(0,t.jsxs)(s.f,{spacing:.5,children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"OOH"}),(0,t.jsx)(s.f,{spacing:1,children:e6.s.map(e=>(0,t.jsx)(e9.f,{control:v,name:`oohTimes.${e.value}`,day:e.label,error:j.oohTimes?.[e.value]}))})]}),(0,t.jsxs)(s.f,{spacing:.5,children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"Premium"}),(0,t.jsx)(s.f,{spacing:1,children:e6.s.map(e=>(0,t.jsx)(e9.f,{control:v,name:`premiumTimes.${e.value}`,day:e.label,error:j.premiumTimes?.[e.value]}))})]})]})}),(0,t.jsxs)(S.f,{container:!0,item:!0,xs:12,mt:2,columnSpacing:2,children:[(0,t.jsx)(S.f,{item:!0,xs:0,md2:7}),(0,t.jsx)(S.f,{item:!0,xs:12,md2:5,children:(0,t.jsxs)(s.f,{children:[(0,t.jsx)(l.f,{variant:"h6",fontWeight:700,children:"Days"}),(0,t.jsx)(s.f,{direction:"row",spacing:1,flexWrap:"wrap",children:C.fields.map((e,a)=>(0,t.jsx)(eQ.f,{label:(0,$.default)(e).format("YYYY-MM-DD"),size:"small",onDelete:()=>C.remove(a)}))}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",spacing:2,children:[(0,t.jsx)(te.f,{format:"YYYY-MM-DD",value:(0,$.default)(p),onChange:e=>{g(e)},slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary",placeholder:"Select days"}}}),(0,t.jsx)(et.f,{disableMinWidth:!0,color:"secondary",variant:"contained",size:"small",onClick:()=>C.append(p),children:(0,t.jsx)(tt.default,{})})]})]})})]}),(0,t.jsx)(S.f,{item:!0,xs:12,sx:{display:"flex",justifyContent:"center"},mt:2,children:(0,t.jsx)(l.f,{color:"muiGray.main",children:"All job start times occurring outside times specified above will be charged based on Normal rates."})})]})}),(0,t.jsxs)(s.f,{width:"100%",direction:"row",justifyContent:"center",spacing:2,children:[(0,t.jsx)(et.f,{color:"danger",variant:"contained",onClick:c,children:"Cancel"}),(0,t.jsx)(et.f,{color:"secondary",variant:"contained",type:"submit",disabled:q,children:h||i?"Save":"Add schedule"})]})]})})]})},tf=(0,R.f)(ey.f)(e=>{let{is600pxOrLess:t}=e;return{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:t?"100vw":"90vw",height:t?"100vh":"90vh",padding:"16px 27px 16px 27px",borderRadius:"8px"}});var th=e.i(546924),tx=e.i(706692);let tp=e=>{let{editable:i=!1,initialFilters:r,entityId:o,tableHeight:d="calc(100% - 42px)",paperHeight:c="calc(100vh - 90px)"}=e,u=(0,tx.f)("(max-width: 600px)"),[m,f]=(0,eK.f)(),[h,x]=(0,a.useState)({status:"active"}),[p,g]=(0,a.useState)(!1),{reference:b,pagination:v,order:j}=(0,eU.f)(),{data:{schedules:y,meta:I}={schedules:[],meta:{aggregate:{totalCount:0}}},loading:w}=(0,n.t)(eJ.n,{variables:{...h,...v,order:j,entity:"Location",entityId:o}}),C=(0,a.useCallback)(e=>{e.stopPropagation(),f({content:e=>{let{onClose:a}=e;return(0,t.jsx)(tm,{entityId:o,close:a})}})},[f,o]),A=(0,a.useCallback)(e=>{i&&f({content:a=>{let{onClose:n}=a;return(0,t.jsx)(tm,{scheduleId:e,entityId:o,close:n})}})},[o,i,f]),S=(0,a.useCallback)(e=>[{icon:"edit",onClick:t=>{t.stopPropagation(),A(e.id)},tooltip:"Edit Schedule"}],[A]),_=(0,a.useMemo)(()=>y.map(e=>({id:e.id,serviceLine:e.service?.name,schedule:e.name,rate:e.normal,rateOOH:e.ooh,ratePremium:e.premium,coverageArea:e.postcodeAreas?.map(e=>e?.postcode?.area).join(", "),minimumDuration:e.minimumDuration,minimumIncrement:e.minimumIncrement,status:e.status,serviceId:e.serviceId})),[y]),$=(0,a.useMemo)(()=>[{sortable:!0,flex:1,minWidth:180,field:'{"Service": {"name": "ORDER"}}',headerName:"Service line",renderCell:e=>{let{row:t}=e;return t.serviceLine??"-"}},{sortable:!0,flex:1,minWidth:180,field:"name",headerName:"Schedule",renderCell:e=>{let{row:t}=e;return t.schedule??"-"}},{sortable:!1,flex:1,minWidth:180,field:"rate",headerName:"£/H",renderCell:e=>{let{row:a}=e;return(0,t.jsxs)(s.f,{children:[(0,t.jsxs)(l.f,{children:["First hour: £ ",a.rate.firstHour??"-"]}),(0,t.jsxs)(l.f,{children:["Subsequent hours: £ ",a.rate.subsequentHours??"-"]})]})}},{sortable:!1,flex:1,minWidth:180,field:"rateOOH",headerName:"£/H OOH",renderCell:e=>{let{row:a}=e;return(0,t.jsxs)(s.f,{children:[(0,t.jsxs)(l.f,{children:["First hour: £ ",a.rateOOH.firstHour??"-"]}),(0,t.jsxs)(l.f,{children:["Subsequent hours: £ ",a.rateOOH.subsequentHours??"-"]})]})}},{sortable:!1,flex:1,minWidth:180,field:"ratePremium",headerName:"£/H Premium",renderCell:e=>{let{row:a}=e;return(0,t.jsxs)(s.f,{children:[(0,t.jsxs)(l.f,{children:["First hour: £ ",a.ratePremium.firstHour??"-"]}),(0,t.jsxs)(l.f,{children:["Subsequent hours: £ ",a.ratePremium.subsequentHours??"-"]})]})}},{sortable:!1,flex:1,minWidth:150,field:"coverageArea",headerName:"Coverage area"},{sortable:!0,flex:1,field:"minimumDuration",headerName:"Min duration",renderCell:e=>{let{row:t}=e;return t.minimumDuration??"-"}},{sortable:!0,flex:1,field:"minimumIncrement",headerName:"Min increment",renderCell:e=>{let{row:t}=e;return t.minimumIncrement??"-"}},{sortable:!1,flex:1,minWidth:100,field:"status",headerName:"Status",renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eQ.f,{label:"active"===a.status?"Active":"Inactive",color:"active"===a.status?"success":"danger",size:"small"})}},{sortable:!1,width:100,field:"actions",headerName:"Actions",renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eo.f,{actions:S(a)})}}],[S]),M=(0,a.useMemo)(()=>h?.q?{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."}:{title:"No schedules",subtitleFirstLine:"You currently have no schedules set up in the system",...i?{buttonText:"Add schedule",onAction:C}:{}},[C,h,i]);return(0,t.jsxs)(t.Fragment,{children:[m,(0,t.jsx)(eX.f,{open:p,close:()=>g(!1),initialFilters:r,setFilters:x}),(0,t.jsx)(s.f,{width:"100%",spacing:2,children:(0,t.jsxs)(ey.f,{sx:{paddingTop:"16px",paddingBottom:"16px",height:c},children:[(0,t.jsxs)(s.f,{direction:"row",justifyContent:"space-between",pl:2,pr:2,children:[(0,t.jsx)(l.f,{variant:"h5",sx:{fontWeight:600},children:"Services"}),(0,t.jsxs)(eG.f,{children:[i&&(0,t.jsx)(et.f,{color:"secondary",variant:"contained",onClick:C,children:u?(0,t.jsx)(th.default,{}):"Add schedule"}),(0,t.jsx)(et.f,{startIcon:!u&&(0,t.jsx)(eZ.default,{}),variant:"contained",onClick:()=>g(!0),children:u?(0,t.jsx)(eZ.default,{}):"Filters"})]})]}),(_?.length||w)&&(0,t.jsx)(ea.s,{...b,autoHeight:!1,loading:w,columns:$,rows:_,totalCount:I.aggregate.totalCount,containerHeight:d,columnVisibilityModel:{actions:i},onRowClick:e=>{let{row:t}=e;return A(t.id)}}),!_?.length&&!w&&(0,t.jsx)(e0.f,{imageSrc:"/static/icons/no_locations_found.svg",...M})]})})]})},tg=u.f`
  query GetTenantBookings(
    $limit: Int
    $locationId: Int
    $offset: Int
    $orderBy: TenantBooking_order_by!
    $q: Int
    $userId: Int
  ) {
    tenantBookings: TenantBooking(
      limit: $limit
      offset: $offset
      where: { id: { _eq: $q }, locationId: { _eq: $locationId }, userId: { _eq: $userId } }
      order_by: [$orderBy]
    ) {
      id
      bookingStart
      bookingEnd
      notes
      status
      createdAt
      user: User {
        id
        fullName
        nameFirst
        nameLast
        email
        phone
        accountUsers: Account_Users(where: { Account: { type: { _eq: "tenant" } } }) {
          id
          modules
        }
      }
    }
    meta: TenantBooking_aggregate(
      where: { id: { _eq: $q }, locationId: { _eq: $locationId }, userId: { _eq: $userId } }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`;var tb=e.i(686255),tv=e.i(530568);let tj=e=>{let{filters:i}=e,r=(0,N.f)(),{can:o}=(0,c.f)(),{locationId:d}=i,u=o("tenantBooking.create"),{reference:m,pagination:f,order:h}=(0,eU.f)({initialSort:[{item:"createdAt",order:"desc"}]}),{data:{tenantBookings:x,meta:p}={tenantBookings:[],meta:{aggregate:{totalCount:0}}},loading:g,refetch:b}=(0,n.t)(tg,{variables:{...i,...f,orderBy:h?.[0]||{createdAt:"desc"}}}),v=(0,a.useCallback)((e,a)=>{e?.stopPropagation();let n=a?x.find(e=>e.id===Number(a.id)):void 0,i=(0,tv.f)(n,d);r.show({title:a?"Edit tenant":"Add tenant",content:(0,t.jsx)(tb.f,{defaultValues:i,refetch:b,offCanvas:r})})},[x,d,r,b]),j=(0,a.useCallback)(e=>{v(null,e)},[v]),y=(0,a.useCallback)(e=>[{icon:"edit",tooltip:"Edit",onClick:()=>j(e)}],[j]),I=(0,a.useMemo)(()=>[{headerName:"Name",field:"tenantName",sortable:!1,flex:1,minWidth:150,renderCell:e=>{let{row:t}=e;return t.user?.fullName||"-"}},{headerName:"Email address",field:"email",sortable:!1,flex:1,minWidth:200,renderCell:e=>{let{row:t}=e;return t.user?.email||"-"}},{headerName:"Phone",field:"phone",sortable:!1,flex:1,minWidth:200,renderCell:e=>{let{row:t}=e;return t.user?.phone||"-"}},{headerName:"Booked from",field:"bookingStart",sortable:!1,flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return(0,$.default)(t.bookingStart).format("DD/MM/YYYY")}},{headerName:"Booked to",field:"bookingEnd",sortable:!1,flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return t.bookingEnd?(0,$.default)(t.bookingEnd).format("DD/MM/YYYY"):"-"}},{headerName:"Date added",field:"createdAt",sortable:!0,flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return(0,$.default)(t.createdAt).format("DD/MM/YYYY")}},{headerName:"Status",field:"status",sortable:!1,flex:1,minWidth:100,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eQ.f,{label:"active"===a.status?"Active":"Inactive",color:"active"===a.status?"success":"danger"})}},{headerName:"Actions",field:"actions",sortable:!1,minWidth:100,flex:1,renderCell:e=>{let{row:a}=e;return(0,t.jsx)(eo.f,{actions:y(a)})}}],[y]),w=(0,a.useMemo)(()=>x.map(e=>({id:e.id,user:e?.user,bookingStart:e.bookingStart,bookingEnd:e.bookingEnd,status:e.status,createdAt:e.createdAt})),[x]),C=(0,a.useCallback)(e=>{e.stopPropagation(),v(e)},[v]),A=(0,a.useMemo)(()=>d?u?{title:"No tenant bookings",subtitleFirstLine:"You currently have no tenant bookings set up in the system",subtitleSecondLine:'Click "Add tenant" to get started.',buttonText:"Add tenant",onAction:C}:{title:"No tenant bookings",subtitleFirstLine:"This property has no tenant bookings."}:{title:"No location selected",subtitleFirstLine:"Please select a location to view tenant bookings",subtitleSecondLine:"or add new tenants to the system."},[d,u,C]);return(0,t.jsxs)(ey.f,{sx:ty.tableContainer,children:[(0,t.jsxs)(s.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(l.f,{variant:"h5",ml:2,sx:ty.title,children:"Tenant bookings"}),d&&u&&(0,t.jsx)(et.f,{sx:{mr:2,alignSelf:"flex-start"},variant:"contained",color:"secondary",onClick:C,children:"Add tenant"})]}),(w?.length||g)&&(0,t.jsx)(ea.s,{...m,stateKey:"tenants",loading:g,columns:I,rows:w,totalCount:p?.aggregate?.totalCount,autoHeight:!1,containerHeight:"calc(100% - 52px)"}),!w?.length&&!g&&(0,t.jsx)(e0.f,{imageSrc:"/static/icons/no_locations_found.svg",...A})]})},ty={tableContainer:{padding:"16px 0px",height:"calc(80vh - 22px)"},title:{fontWeight:600,marginBottom:"15px"}};var tI=e.i(960254),tw=e.i(191579),tC=e.i(370569),tA=e.i(504764),tS=e.i(728011),t_=e.i(796460);let t$=["compliance","items","calendar"],tM=e=>{let{location:n}=e,r=(0,d.f)("(max-width:600px)"),{hasRole:o}=(0,j.f)(),{hasUserModule:l}=(0,c.f)(),u=(0,i.useRouter)(),m=o("admin_user"),f=l("ppmSchedules"),h=!m||f,[x,g]=(0,a.useState)(()=>{var e;return e=u.query.viewTab,Array.isArray(e)||!e?"compliance":(h?t$:t$.filter(e=>"items"!==e)).includes(e)?e:"compliance"});return(0,t.jsxs)(s.f,{children:[(0,t.jsx)(t_.f,{locationId:n.id}),(0,t.jsxs)(tT,{value:x,is600pxOrLess:r,children:[(0,t.jsxs)(tk,{value:x,onChange:(e,t)=>{g(t),i.default.push({query:{...u.query,viewTab:t}})},"aria-label":"basic tabs example",children:[(0,t.jsx)(tw.f,{label:"Compliance",value:"compliance"}),h&&(0,t.jsx)(tw.f,{label:"Items",value:"items"}),(0,t.jsx)(tw.f,{label:"Calendar",value:"calendar"})]}),(0,t.jsx)(p.f,{value:x,index:"compliance",boxSx:tD.tabPanelBoxSx,children:(0,t.jsx)(tC.f,{location:n,hideFilters:{supplier:!o("admin"),customer:!0,accountManager:!0},editable:o("admin"),creatable:o("admin"),viewOnly:o("customer"),columnVisibility:{location:!1,customer:!1,manager:!1}})}),h&&(0,t.jsx)(p.f,{value:x,index:"items",boxSx:tD.tabPanelBoxSx,children:(0,t.jsx)(tA.f,{hideAddAction:!0,hideCopyItems:!0,canToggleStatus:!1,locationId:n.id,locationName:n.name,initialFilters:{locationId:n.id,complianceOnly:!0,filterType:`location_compliance_${n.id}`},hideFilters:["location","tags","allItems","allJobs","customerId","customerManagerId"],columnVisibilityModel:{invoicePeriod:!1,invoiceBasis:!1,invoiceAmount:!1,actions:!1},containerHeight:"calc(100vh - 120px)",tableHeight:"calc(100% - 180px)"})}),(0,t.jsx)(p.f,{value:x,index:"calendar",boxSx:tD.tabPanelBoxSx,children:(0,t.jsx)(tS.f,{defaultFilters:["ppm","cppm"],locationId:n.id,hideFilters:["siteVisit","reactive","ppm","cppm","quote"],hideCreateWorkOrder:!0,complianceOnly:!0,type:"property"})})]})]})},tD={tabPanelBoxSx:{padding:"0px 0px 0px 0px"}},tk=(0,R.f)(tI.f)(e=>{let{theme:t}=e;return{"&.MuiTabs-root":{paddingLeft:"16px",minHeight:"auto"},"& .MuiTabs-scroller":{minHeight:"auto"},"& .MuiTab-root":{fontSize:"18px",textTransform:"none",padding:"12px 0px",minWidth:"auto",minHeight:"auto",marginRight:"50px",color:t.palette.black.main},"& .MuiTab-root.Mui-selected":{color:t.palette.black.main},"& .MuiTabs-indicator":{bottom:"8px",backgroundColor:t.palette.black.main}}}),tT=(0,R.f)(ey.f)(()=>({height:"calc(100vh - 120px)",marginTop:"25px"}));var tq=e.i(642546),tE=e.i(498922),tL=e.i(201609),tN=e.i(523042),tW=e.i(549384),tF=e.i(308277),tR=e.i(775668),tB=e.i(879436);let tY=e=>{let{expanded:a,handleOpen:n,budgetReactiveAmount:i,budgetQuoteAmount:r,budgetPpmAmount:o,totalReactiveWorks:c,totalQuotedWorks:u,totalPpmWorks:m,invoicedAmount:f,paidAmount:h,amountLeftToPay:x}=e,p=(0,d.f)("(max-width: 600px)"),g=c&&i?c/i*100:0,b=u&&r?u/r*100:0,v=m&&o?m/o*100:0;return(0,t.jsxs)(tW.f,{icon:(0,t.jsx)(tF.f,{component:tR.f,inheritViewBox:!0,sx:{"& path":{fill:"#82E1FF"}}}),expanded:a,onOpen:n,spacing:3,children:[(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",sx:tO.mobileItem(p),children:[(0,t.jsx)(l.f,{fontWeight:700,mr:1,children:"Total reactive works (Net):"}),(0,t.jsx)(l.f,{color:"white.main",mr:1,children:"number"==typeof c?(0,tB.f)(c):"-"}),(0,t.jsx)(tP,{percentage:g,size:"small",label:`${g.toFixed(2)}%`})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",sx:tO.mobileItem(p),children:[(0,t.jsx)(l.f,{fontWeight:700,mr:1,children:"Total quoted works (Net):"}),(0,t.jsx)(l.f,{color:"white.main",mr:1,children:"number"==typeof u?(0,tB.f)(u):"-"}),(0,t.jsx)(tP,{percentage:b,size:"small",label:`${b.toFixed(2)}%`})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",sx:tO.mobileItem(p),children:[(0,t.jsx)(l.f,{fontWeight:700,mr:1,children:"Total ppm spend (Net):"}),(0,t.jsx)(l.f,{color:"white.main",mr:1,children:"number"==typeof m?(0,tB.f)(m):"-"}),(0,t.jsx)(tP,{percentage:v,size:"small",label:`${v.toFixed(2)}%`})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",sx:tO.mobileItem(p),children:[(0,t.jsx)(l.f,{fontWeight:700,mr:1,children:"Invoiced amount:"}),(0,t.jsx)(l.f,{color:"white.main",mr:1,children:"number"==typeof f?(0,tB.f)(f):"-"})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",sx:tO.mobileItem(p),children:[(0,t.jsx)(l.f,{fontWeight:700,mr:1,children:"Paid amount:"}),(0,t.jsx)(l.f,{color:"white.main",mr:1,children:"number"==typeof h?(0,tB.f)(h):"-"})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",sx:tO.mobileItem(p),children:[(0,t.jsx)(l.f,{fontWeight:700,mr:1,children:"Amount left to pay:"}),(0,t.jsx)(l.f,{color:"white.main",mr:1,children:"number"==typeof x?(0,tB.f)(x):"-"})]})]})},tP=(0,R.f)(eQ.f)(e=>{let{percentage:t,theme:a}=e;return{backgroundColor:t>90?a.palette.danger.main:t>75?a.palette.info.main:a.palette.success.main,color:t>90?a.palette.danger.contrastText:t>75?a.palette.info.contrastText:a.palette.success.contrastText,borderRadius:6}}),tO={mobileItem:e=>e?{width:"calc(100vw - 40px)",padding:"6px",borderBottom:"1px solid #FFFFFF"}:{}};var tU=e.i(185242);let tV=e=>{let{locationId:a,reactiveAmount:n,quoteAmount:i,ppmAmount:r}=e,o=(0,eE.f)(),{data:l,isLoading:d}=(0,tU.f)(`/location/${a}/budget/ribbon-panel-totals`,{queryKey:"location-budget-ribbon-panel-totals",method:"GET",onError:e=>{o.show({content:`Error: ${e.message}`,color:"error"})}});return d?(0,t.jsx)(s.f,{height:"100%",spacing:2,children:(0,t.jsx)(tN.f,{animation:"wave",variant:"rounded",height:"42px",width:"100%"})}):(0,t.jsx)(tH,{children:(0,t.jsx)(tY,{expanded:!0,handleOpen:()=>{},budgetReactiveAmount:n,budgetQuoteAmount:i,budgetPpmAmount:r,totalReactiveWorks:l?.totalReactiveWorks,totalQuotedWorks:l?.totalQuotedWorks,totalPpmWorks:l?.totalPpmWorks,invoicedAmount:l?.invoicedAmount,paidAmount:l?.paidAmount,amountLeftToPay:l?.amountLeftToPay})})},tH=(0,R.f)(s.f)(()=>({position:"relative",color:"#BEEFFF"}));var tz=e.i(683125),tG=e.i(891723),tQ=e.i(10945);let tJ={jobType:[],costCategoryId:null,sublocationId:null,startDate:null,endDate:null},tK={jobType:"Job type",costCategoryId:"Cost category",sublocationId:"Sublocation",startDate:"Start date",endDate:"End date"},tX=e=>{let{filters:a,onClear:n,sx:i={}}=e,r=Object.entries(a).map(e=>{let[a,i]=e,r=((e,t)=>!t||Array.isArray(t)&&0===t.length?null:`${tK[e]} is ${Array.isArray(t)?t.map(e=>e.label).join(", "):("object"!=typeof t||t instanceof Date||$.default.isMoment(t))&&("startDate"===e||"endDate"===e)?(0,$.default)(t).format("DD/MM/YYYY"):"object"==typeof t&&"label"in t&&"value"in t?t.label:t}`)(a,i);return r?(0,t.jsx)(eQ.f,{label:r,size:"small",onDelete:()=>n(a)},a):null});return(0,t.jsx)(s.f,{direction:"row",width:"100%",spacing:1,sx:{overflow:"auto",...i},children:r})},tZ=e=>{let{locationId:n,startDate:i,endDate:r,setFilters:o,chipContainerSx:l,filterButtonSx:c,mobileFilterButton:u=!1}=e,m=(0,d.f)("(max-width: 600px)"),[f,h]=(0,a.useState)(!1),x=(0,a.useMemo)(()=>{var e;let t,a,n;return e={startDate:i,endDate:r},t=e?.startDate?(0,$.default)(e.startDate).startOf("day"):(0,$.default)().startOf("year"),a=e?.endDate?(0,$.default)(e.endDate).endOf("day"):(0,$.default)().endOf("year"),n=t.clone().add(5,"years").endOf("day"),{jobType:[],costCategoryId:null,sublocationId:null,startDate:t.toISOString(),endDate:$.default.min(a,n).toISOString()}},[i,r]),[p,g]=(0,tQ.f)({storageType:"state",key:`location-budget-${n}`,initialValue:x}),b=(0,ej.G)({defaultValues:x}),{reset:v}=b,{costCategory:j,sublocation:y}=(e=>{let{locationId:t}=e,[n,i]=(0,a.useState)(""),[r,o]=(0,a.useState)(""),[s,{data:{items:l}={items:[]},loading:d}]=(0,tl.f)(ts.A,{variables:{where:{status:{_eq:"active"},type:{_eq:"costCategory"},name:{_ilike:""!==n?`%${n}%`:null}},limit:50,offset:0,orderBy:{name:"asc"}}}),[c,{data:{items:u}={items:[]},loading:m}]=(0,tl.f)(ts.i,{variables:{locationId:t,q:""!==r?`%${r}%`:null}});return{costCategory:{options:l,loading:d,onOpen:()=>s(),onSearchChange:e=>i(e)},sublocation:{options:u,loading:m,onOpen:()=>c(),onSearchChange:e=>o(e)}}})({locationId:n});return(0,a.useEffect)(()=>{let e={jobType:p?.jobType?.length?p.jobType?.map(e=>e.value):null,costCategoryId:p.costCategoryId?.value,sublocationId:p.sublocationId?.value,startDate:p.startDate?(0,$.default)(p.startDate).startOf("day").toISOString():null,endDate:p.endDate?(0,$.default)(p.endDate).endOf("day").toISOString():null};v(p),o(t=>({...t,...e}))},[p,v,o]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(tX,{filters:p,onClear:e=>{g(t=>{let a={...t};return a[e]=tJ[e],a})},sx:l}),(0,t.jsx)(et.f,{variant:"contained",startIcon:(0,t.jsx)(tG.default,{}),onClick:()=>h(!0),sx:c,children:u?"":"Filter"}),(0,t.jsx)(tz.f,{keepMounted:!0,open:f,onClose:()=>h(!1),children:(0,t.jsx)(t0,{is600pxOrLess:m,children:(0,t.jsxs)("form",{onSubmit:b.handleSubmit(e=>{g(e),h(!1)}),children:[(0,t.jsxs)(S.f,{container:!0,spacing:2,children:[(0,t.jsx)(S.f,{item:!0,xs:12,md:6,children:(0,t.jsx)(ej.e,{name:"jobType",control:b.control,defaultValue:[],render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(ek.f,{multiple:!0,options:[{label:"Quote",value:"quote"},{label:"Reactive",value:"reactive"},{label:"Planned Maintenance",value:"ppm"}],value:a,onChange:(e,t)=>n(t),variant:"standard",color:"secondary",label:"Job type"})}})}),(0,t.jsx)(S.f,{item:!0,xs:12,md:6,children:(0,t.jsx)(ej.e,{name:"costCategoryId",control:b.control,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(ek.f,{...j,value:a,onChange:(e,t)=>n(t),variant:"standard",color:"secondary",label:"Cost category"})}})}),(0,t.jsx)(S.f,{container:!0,item:!0,xs:12,spacing:2,children:(0,t.jsx)(S.f,{item:!0,xs:12,md:6,children:(0,t.jsx)(ej.e,{name:"sublocationId",control:b.control,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(ek.f,{...y,value:a,onChange:(e,t)=>n(t),variant:"standard",color:"secondary",label:"Sublocation"})}})})}),(0,t.jsx)(S.f,{item:!0,xs:12,md:6,children:(0,t.jsx)(ej.e,{name:"startDate",control:b.control,defaultValue:null,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(te.f,{value:a?(0,$.default)(a):null,onChange:e=>{n(e),b.errors.endDate&&b.trigger("endDate")},label:"Start date",format:"Do MMM YYYY",slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary"}}})}})}),(0,t.jsx)(S.f,{item:!0,xs:12,md:6,children:(0,t.jsx)(ej.e,{name:"endDate",control:b.control,defaultValue:null,rules:{validate:e=>((e,t)=>{if(!e||!t)return null;let a=(0,$.default)(e).startOf("day"),n=(0,$.default)(t).startOf("day");return n.isBefore(a)?"End date must be on or after the start date":n.isAfter(a.clone().add(5,"years"))?"Date range must be 5 years or less":null})(b.getValues("startDate"),e)??!0},render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(te.f,{value:a?(0,$.default)(a):null,onChange:n,label:"End date",format:"Do MMM YYYY",slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary",error:!!b.errors.endDate||void 0,helperText:b.errors.endDate?.message}}})}})})]}),(0,t.jsxs)(s.f,{direction:"row",justifyContent:"flex-end",spacing:2,mt:2,children:[(0,t.jsx)(et.f,{variant:"contained",color:"danger",onClick:()=>{v(tJ),o({}),g(tJ),h(!1)},children:"Clear"}),(0,t.jsx)(et.f,{variant:"contained",color:"secondary",type:"submit",children:"Apply"})]})]})})})]})},t0=(0,R.f)(ey.f)(e=>{let{is600pxOrLess:t}=e;return{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:t?"100vw":"600px",height:t?"100vh":"auto",borderRadius:t?"0px":"8px",padding:"16px 27px 16px 27px !important",overflowY:"auto"}});var t1=e.i(65295);let t2=u.f`
  fragment BudgetFields on Budget {
    id
    locationId
    userId
    startDate
    endDate
    reactiveAmount
    quoteAmount
    ppmAmount
    totalAmount
    createdAt
    updatedAt
  }
`,t5=u.f`
  query GetLocationBudget($locationId: Int!) {
    budget: Budget(where: { locationId: { _eq: $locationId } }, order_by: { id: desc }, limit: 1) {
      ...BudgetFields
    }
  }
  ${t2}
`,t8=u.f`
  mutation InsertBudget($budgets: [Budget_insert_input!]!) {
    insert_Budget(objects: $budgets) {
      returning {
        id
      }
    }
  }
`,t6=u.f`
  query GetLocationBudgets($locationId: Int!) {
    budgets: Budget(where: { locationId: { _eq: $locationId } }, order_by: { id: desc }) {
      ...BudgetFields
      user: User {
        id
        fullName
      }
    }
  }
  ${t2}
`;var t9=e.i(190077);let t4=e=>{let{locationId:i}=e,{data:{budgets:r}={budgets:[]},loading:o}=(0,n.t)(t6,{variables:{locationId:i}}),s=(0,a.useMemo)(()=>[{field:"type",headerName:"Type",flex:1,minWidth:120,sortable:!1},{field:"oldValue",headerName:"Old value",flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return t.oldValue},sortable:!1},{field:"newValue",headerName:"New value",flex:1,minWidth:120,renderCell:e=>{let{row:t}=e;return t.newValue},sortable:!1},{field:"user",headerName:"User",flex:1,minWidth:190,renderCell:e=>{let{row:t}=e;return t.user.fullName},sortable:!1},{field:"createdAt",headerName:"Date",flex:1,minWidth:190,renderCell:e=>{let{row:t}=e;return(0,t1.f)(t.createdAt,!0)},sortable:!1}],[]),l=(0,a.useMemo)(()=>{let e;return e=[],r.forEach((t,a)=>{let n,i,o,s=r[a+1];s&&e.push(...(n={reactiveAmount:"Reactive works",quoteAmount:"Quoted works",ppmAmount:"PPM",startDate:"Start date",endDate:"End date"},i={reactiveAmount:"number",quoteAmount:"number",ppmAmount:"number",startDate:"date",endDate:"date"},o=[],["reactiveAmount","quoteAmount","ppmAmount","startDate","endDate"].forEach(e=>{if(t[e]!==s[e])switch(i[e]){case"number":o.push({id:(0,t9.f)(),type:n[e],oldValue:(0,tB.f)(s[e]),newValue:(0,tB.f)(t[e]),user:t.user,createdAt:t.createdAt});break;case"date":o.push({id:(0,t9.f)(),type:n[e],oldValue:(0,t1.f)(s[e]),newValue:(0,t1.f)(t[e]),user:t.user,createdAt:t.createdAt})}}),o))}),e},[r]);return(0,t.jsx)(ea.s,{loading:o,rows:l,columns:s})},t3=e_.t().shape({reactiveAmount:e_.H().required("Reactive amount is required").typeError("Reactive amount must be a number"),quoteAmount:e_.H().required("Quote amount is required").typeError("Quote amount must be a number"),ppmAmount:e_.H().required("PPM amount is required").typeError("PPM amount must be a number"),startDate:e_.c().required("Start date is required"),endDate:e_.c().required("End date is required")});var t7=e.i(3878);let ae=e=>{let{locationId:a,lastBudget:n,close:i}=e,{user:r}=(0,j.f)(),{refetchQuery:d}=(0,t7.r)(),c=(0,eE.f)(),u=(0,ej.G)({defaultValues:{reactiveAmount:n?.reactiveAmount||0,quoteAmount:n?.quoteAmount||0,ppmAmount:n?.ppmAmount||0,startDate:n?.startDate,endDate:n?.endDate},reValidateMode:"onChange",resolver:(0,eA.yupResolver)(t3)}),m=Number(u.watch("reactiveAmount")),f=Number(u.watch("quoteAmount")),h=Number(u.watch("ppmAmount")),[x,{loading:p}]=(0,eS.f)(t8,{refetchQueries:["GetLocationBudget"],onCompleted:()=>{d("location-budget-chart"),c.show({content:"Budgets added successfully",severity:"success"}),i()},onError:e=>{c.show({content:`Error: ${e.message}.`,severity:"error"})}});return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(e1.f,{open:p,sx:{zIndex:1e5},children:(0,t.jsx)(o.f,{color:"secondary"})}),(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:u.handleSubmit(e=>{x({variables:{budgets:[{...e,locationId:a,userId:r.id,totalAmount:e.reactiveAmount+e.quoteAmount+e.ppmAmount}]}})}),children:[(0,t.jsxs)(s.f,{spacing:4,children:[(0,t.jsx)(l.f,{variant:"h6",color:"text.secondary",fontWeight:300,children:"Budgets"}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",spacing:2,children:[(0,t.jsx)(l.f,{color:"text.secondary",fontWeight:300,sx:{width:"100px"},children:"Reactive works:"}),(0,t.jsx)(ej.e,{name:"reactiveAmount",defaultValue:0,control:u.control,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",type:"number",InputProps:{inputProps:{min:0,step:".01"}},value:a,onChange:n,error:!!u.errors.reactiveAmount,helperText:u.errors.reactiveAmount?.message})}})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",spacing:2,children:[(0,t.jsx)(l.f,{color:"text.secondary",fontWeight:300,sx:{width:"100px"},children:"Quoted works:"}),(0,t.jsx)(ej.e,{name:"quoteAmount",control:u.control,defaultValue:0,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",type:"number",InputProps:{inputProps:{min:0,step:".01"}},value:a,onChange:n,error:!!u.errors.quoteAmount,helperText:u.errors.quoteAmount?.message})}})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",spacing:2,children:[(0,t.jsx)(l.f,{color:"text.secondary",fontWeight:300,sx:{width:"100px"},children:"PPM:"}),(0,t.jsx)(ej.e,{name:"ppmAmount",control:u.control,defaultValue:0,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(e5.f,{leftLabel:(0,t.jsx)(e8.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",type:"number",InputProps:{inputProps:{min:0,step:".01"}},value:a,onChange:n,error:!!u.errors.ppmAmount,helperText:u.errors.ppmAmount?.message})}})]}),(0,t.jsxs)(s.f,{direction:"row",alignItems:"center",spacing:2,children:[(0,t.jsx)(l.f,{color:"text.secondary",fontWeight:300,sx:{width:"100px"},children:"Total:"}),(0,t.jsx)(l.f,{color:"text.secondary",children:(0,tB.f)(m+f+h)})]}),(0,t.jsx)(ej.e,{name:"startDate",control:u.control,defaultValue:null,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(te.f,{value:a?(0,$.default)(a):null,onChange:n,label:"Budget start date",format:"Do MMM YYYY",slotProps:{textField:{variant:"standard",color:"secondary",error:!!u.errors.startDate,helperText:u.errors.startDate?.message,placeholder:""}}})}}),(0,t.jsx)(ej.e,{name:"endDate",control:u.control,defaultValue:null,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(te.f,{value:a?(0,$.default)(a):null,onChange:n,label:"Budget end date",format:"Do MMM YYYY",slotProps:{textField:{variant:"standard",color:"secondary",error:!!u.errors.endDate,helperText:u.errors.endDate?.message,placeholder:""}}})}})]}),(0,t.jsxs)(s.f,{mt:4,children:[(0,t.jsx)(l.f,{variant:"h6",color:"text.secondary",fontWeight:300,children:"Change log"}),(0,t.jsx)(t4,{locationId:a})]})]})]})};var at=e.i(451221),aa=e.i(376733),an=e.i(506656),ai=e.i(740472),ar=e.i(645691);let ao=[{title:"Amount spent",query:u.f`
  query TotalAmountSpentTile(
    $customerId: Int
    $locationId: Int
    $customerManagerId: Int
    $locationManagerId: Int
    $startDate: timestamptz
    $endDate: timestamptz
  ) {
    result: get_location_budget_tile_total_amount_spent(
      args: {
        customerId: $customerId
        locationId: $locationId
        customerManagerId: $customerManagerId
        locationManagerId: $locationManagerId
        startDate: $startDate
        endDate: $endDate
      }
    ) {
      total
    }
  }
`,getValues:e=>{let{data:t,budget:a,filters:n}=e,i=0;return a?.startDate&&a?.endDate&&n?.startDate&&n?.endDate&&(0,$.default)(a?.startDate).isBefore(n?.endDate)&&(0,$.default)(a?.endDate).isAfter(n?.startDate)&&(i=a?.totalAmount),{part:t.result[0]?.total??0,total:i??0}},percentageColor:e=>e<70?"success.main":e>=70&&e<90?"info.main":"warning.main"},{title:"Committed spend",query:u.f`
  query CommittedSpentTile(
    $customerId: Int
    $locationId: Int
    $customerManagerId: Int
    $locationManagerId: Int
    $startDate: timestamptz
    $endDate: timestamptz
  ) {
    result: get_location_budget_tile_committed_spent(
      args: {
        customerId: $customerId
        locationId: $locationId
        customerManagerId: $customerManagerId
        locationManagerId: $locationManagerId
        startDate: $startDate
        endDate: $endDate
      }
    ) {
      total
    }
  }
`,getValues:e=>{let{data:t,budget:a,filters:n}=e,i=0;return a?.startDate&&a?.endDate&&n?.startDate&&n?.endDate&&(0,$.default)(a?.startDate).isBefore(n?.endDate)&&(0,$.default)(a?.endDate).isAfter(n?.startDate)&&(i=a?.totalAmount),{part:t.result[0]?.total??0,total:i??0}},percentageColor:e=>e<=70?"success.main":e>70&&e<=90?"info.main":"warning.main"},{title:"Budget remaining",query:u.f`
  query BudgetRemainingTile(
    $customerId: Int
    $locationId: Int
    $customerManagerId: Int
    $locationManagerId: Int
    $startDate: timestamptz
    $endDate: timestamptz
  ) {
    result: get_location_budget_tile_budget_remaining(
      args: {
        customerId: $customerId
        locationId: $locationId
        customerManagerId: $customerManagerId
        locationManagerId: $locationManagerId
        startDate: $startDate
        endDate: $endDate
      }
    ) {
      total
    }
  }
`,getValues:e=>{let{data:t,budget:a,filters:n}=e,i=0;return a?.startDate&&a?.endDate&&n?.startDate&&n?.endDate&&(0,$.default)(a?.startDate).isBefore(n?.endDate)&&(0,$.default)(a?.endDate).isAfter(n?.startDate)&&(i=a?.totalAmount),{part:(a?.totalAmount??0)-(t.result[0]?.total??0),total:i??0}},percentageColor:e=>e>30?"success.main":e>10&&e<=30?"info.main":"warning.main"},{title:"Pending quotes",query:u.f`
  query PendingQuotesTile(
    $customerId: Int
    $locationId: Int
    $customerManagerId: Int
    $locationManagerId: Int
    $startDate: timestamptz
    $endDate: timestamptz
  ) {
    result: get_location_budget_tile_pending_quotes(
      args: {
        customerId: $customerId
        locationId: $locationId
        customerManagerId: $customerManagerId
        locationManagerId: $locationManagerId
        startDate: $startDate
        endDate: $endDate
      }
    ) {
      total
    }
  }
`,getValues:e=>{let{data:t,budget:a,filters:n}=e,i=0;return a?.startDate&&a?.endDate&&n?.startDate&&n?.endDate&&(0,$.default)(a?.startDate).isBefore(n?.endDate)&&(0,$.default)(a?.endDate).isAfter(n?.startDate)&&(i=a?.totalAmount),{part:t.result[0]?.total??0,total:i??0}},percentageColor:e=>e<=70?"success.main":e>70&&e<=90?"info.main":"warning.main"}];ai.J.register(ai.I,ai.W,ai.E);let as=e=>{if(null==e||""===e)return"-";let t=Number(e);return Number.isFinite(t)?(0,tB.f)(t):"N/A"},al=e=>{let{budget:i,locationId:o,startDate:d,endDate:c,onEdit:u}=e,m=(0,at.f)(),[f,h]=(0,a.useState)(0),x=ao[f],{data:p,loading:g}=(0,n.t)(x.query,{variables:{locationId:o,startDate:d??void 0,endDate:c??void 0}}),{part:b,total:v}=p?x.getValues({data:p,budget:i,filters:{startDate:d,endDate:c}}):{part:0,total:0},j=v>0?(0,an.f)(b/v*100,2):0,y=x.percentageColor(j),[I,w]=y.split("."),C=m.palette[I]?.[w]??y,A=Math.max(v-b,0);return(0,t.jsxs)(ey.f,{sx:{p:2},children:[(0,t.jsxs)(s.f,{width:"100%",direction:"row",justifyContent:"space-between",spacing:2,mt:1,children:[(0,t.jsx)(l.f,{variant:"h6",children:"Details"}),(0,t.jsx)(et.f,{variant:"contained",color:"secondary",size:"small",sx:{minWidth:30},onClick:u,children:(0,t.jsx)(aa.default,{sx:{height:"17px",width:"17px"}})})]}),(0,t.jsx)(s.f,{direction:"row",flexWrap:"wrap",gap:1,mt:2,children:ao.map((e,a)=>(0,t.jsx)(eQ.f,{label:e.title,size:"small",variant:a===f?"filled":"outlined",color:a===f?"secondary":"default",onClick:()=>h(a)},e.title))}),(0,t.jsx)(s.f,{alignItems:"center",mt:2,children:g?(0,t.jsx)(tN.f,{variant:"circular",width:180,height:90}):(0,t.jsxs)(r.f,{sx:{position:"relative",width:"100%",maxWidth:220},children:[(0,t.jsx)(ar.K,{data:{labels:[x.title,"Remaining"],datasets:[{data:[b,A],backgroundColor:[C,"#e0e0e0"],borderWidth:0,hoverOffset:4}]},options:{responsive:!0,maintainAspectRatio:!1,rotation:-90,circumference:180,cutout:"70%",plugins:{legend:{display:!1},tooltip:{callbacks:{label:e=>`${e.label}: ${(0,tB.f)(e.raw)}`}}}}}),(0,t.jsxs)(l.f,{variant:"h6",sx:{position:"absolute",bottom:"10%",left:"50%",transform:"translateX(-50%)",color:C},children:[j,"%"]})]})}),(0,t.jsxs)(s.f,{width:"100%",spacing:2,mt:2,children:[(0,t.jsxs)(s.f,{width:"100%",children:[(0,t.jsx)(l.f,{variant:"subtitle2",children:"Reactive works"}),(0,t.jsx)(l.f,{children:as(i?.reactiveAmount)})]}),(0,t.jsxs)(s.f,{width:"100%",children:[(0,t.jsx)(l.f,{variant:"subtitle2",children:"Quoted works"}),(0,t.jsx)(l.f,{children:as(i?.quoteAmount)})]}),(0,t.jsxs)(s.f,{width:"100%",children:[(0,t.jsx)(l.f,{variant:"subtitle2",children:"PPM"}),(0,t.jsx)(l.f,{children:as(i?.ppmAmount)})]}),(0,t.jsxs)(s.f,{width:"100%",children:[(0,t.jsx)(l.f,{variant:"subtitle2",children:"Total"}),(0,t.jsx)(l.f,{children:as(i?.totalAmount)})]}),(0,t.jsxs)(s.f,{width:"100%",children:[(0,t.jsx)(l.f,{variant:"subtitle2",children:"Budget start date"}),(0,t.jsx)(l.f,{children:i?.startDate?(0,t1.f)(i.startDate):"-"})]}),(0,t.jsxs)(s.f,{width:"100%",children:[(0,t.jsx)(l.f,{variant:"subtitle2",children:"Budget end date"}),(0,t.jsx)(l.f,{children:i?.endDate?(0,t1.f)(i.endDate):"-"})]})]})]})};var ad=e.i(917563),ac=e.i(477882),au=e.i(241129),am=e.i(886779),af=e.i(356119);ai.J.register(ai.i,ai.z,ai.o,ai.a,ai.Z,ai.W,ai.E);let ah=e=>{let{loading:a,chartData:n,filtersComponent:i}=e,r=(0,tx.f)("(max-width: 600px)");return(0,t.jsxs)(ac.f,{sx:{p:2},children:[(0,t.jsxs)(ax,{is600pxOrLess:r,children:[(0,t.jsx)(af.f,{variant:"h6",sx:ap.budgetingTitle(r),children:"Budget tracking"}),i]}),a?(0,t.jsx)(am.f,{width:"100%",height:"325px",direction:"row",mt:1,children:(0,t.jsx)(au.f,{animation:"wave",variant:"rounded",height:"100%",width:"100%"})}):(0,t.jsx)(ad.f,{sx:ap.lineChartContainer(r),children:(0,t.jsx)(ar.R,{data:n,...ap.lineChart(r),options:{responsive:!0,maintainAspectRatio:!1}})})]})},ax=(0,R.f)(am.f)(e=>{let{theme:t,is600pxOrLess:a}=e;return{width:"100%",display:a?"grid":"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:t.spacing(2),gridTemplateColumns:a?"repeat(2, 1fr)":"auto",gridTemplateRows:a?"repeat(2, 1fr)":"auto",gridColumnGap:a?0:t.spacing(2),gridRowGap:a?0:t.spacing(2)}}),ap={budgetingTitle:e=>({gridArea:e?"1 / 1 / 2 / 2":"auto",whiteSpace:"noWrap"}),lineChartContainer:e=>({width:"100%",height:e?500:334}),lineChart:e=>({...e&&{height:500,width:500,style:{width:500,height:500}}})};var ag=e.i(627242),ab=e.i(201084),av=e.i(16135);let aj=e=>{let{title:a,query:i,budget:r,variables:o,getValues:s,percentageColor:l}=e,{data:d,loading:c}=(0,n.t)(i,{variables:o}),{part:u,total:m}=d?s({data:d,budget:r,filters:o}):{part:0,total:0},f=(0,an.f)(m>0?u/m*100:0,2);return(0,t.jsx)(ag.f,{variant:"outlined",sx:{minWidth:260,flex:1},children:(0,t.jsxs)(ab.f,{children:[(0,t.jsx)(af.f,{variant:"h6",color:"text.primary",mb:1,children:a}),c?(0,t.jsx)(au.f,{variant:"rectangular",width:180,height:52}):(0,t.jsxs)(am.f,{spacing:1,children:[(0,t.jsxs)(am.f,{direction:"row",spacing:.5,alignItems:"baseline",children:[(0,t.jsx)(af.f,{variant:"h5",color:"text.primary",fontWeight:700,children:(0,tB.f)(u)}),(0,t.jsxs)(af.f,{variant:"body2",color:"text.secondary",children:["of ",(0,tB.f)(m)]})]}),(0,t.jsx)(ay,{size:"small",label:`${f}%`,chipcolor:l(f)})]})]})})},ay=(0,R.f)(av.f,{shouldForwardProp:e=>"chipcolor"!==e})(e=>{let{theme:t,chipcolor:a}=e,[n]=a.split("."),i=t.palette[n]||t.palette.success,r=i.main||t.palette.success.main,o=i.contrastText||t.palette.getContrastText(r);return{alignSelf:"flex-start",backgroundColor:r,color:o,borderRadius:"6px",fontWeight:600}}),aI=e=>{let{budget:a,locationId:n,startDate:i,endDate:r}=e,o=(0,tx.f)("(max-width: 600px)");return(0,t.jsxs)(ac.f,{sx:{p:2},children:[(0,t.jsx)(af.f,{variant:"h6",sx:aw.budgetTilesTitle(o),children:"Spend overview"}),(0,t.jsx)(am.f,{direction:"row",justifyContent:"space-between",flexWrap:"wrap",rowGap:1,columnGap:1,sx:{pt:2},children:ao.map(e=>(0,t.jsx)(aj,{...e,budget:a,variables:{locationId:n,startDate:i??void 0,endDate:r??void 0}},e.title))})]})},aw={budgetTilesTitle:e=>({gridArea:e?"1 / 1 / 2 / 2":"auto",whiteSpace:"noWrap"})},aC=e=>{let{locationId:i}=e,r=(0,d.f)("(max-width: 600px)"),o=Intl.DateTimeFormat().resolvedOptions().timeZone,l=(0,N.f)(),c=(0,eE.f)(),[u,m]=(0,a.useState)({}),{data:{budget:f}={budget:[]},loading:h}=(0,n.t)(t5,{variables:{locationId:i}}),{data:x,isLoading:p}=(0,tU.f)(`/location/${i}/budget/chart`,{queryKey:"location-budget-chart",method:"GET",skip:!u.startDate||!u.endDate,params:{...u,timeZone:o,locationId:i},onError:e=>{c.show({content:`Error: ${e.message}`,severity:"error"})}}),g=f[0],b=(0,a.useCallback)(()=>{l.show({content:(0,t.jsx)(ae,{locationId:i,lastBudget:g,close:l.close}),title:g?"Edit Budgets":"Add Budgets"})},[g,i,l]),v=(0,a.useMemo)(()=>(e=>{if(!e.startDate||!e.endDate)return{labels:[],datasets:[]};let t={label:"Actual spend",data:e.budget?.actualSpendData||[],borderColor:"rgb(6, 121, 216)",stepped:!1,fill:!1},a={label:"Budget",data:e.budget?.budgetData||[],borderColor:"rgb(232, 9, 94)",stepped:!1,fill:!1,borderDash:[5,5]};return{labels:e.budget?.labels||[],datasets:[t,a]}})({startDate:u.startDate,endDate:u.endDate,budget:x}),[x,u.endDate,u.startDate]);return(0,t.jsxs)(s.f,{children:[(0,t.jsx)(tV,{locationId:i,reactiveAmount:g?.reactiveAmount,quoteAmount:g?.quoteAmount,ppmAmount:g?.ppmAmount}),(0,t.jsx)(e2.f,{sx:{mt:2,mb:2}}),(0,t.jsxs)(S.f,{container:!0,columnSpacing:{xs:0,md:2},rowSpacing:{xs:2,md:0},children:[(0,t.jsx)(S.f,{item:!0,xs:12,md:3,children:h?(0,t.jsx)(tN.f,{animation:"wave",variant:"rounded",height:"100%",width:"100%"}):(0,t.jsx)(al,{budget:g,locationId:i,startDate:u.startDate,endDate:u.endDate,onEdit:b})}),(0,t.jsxs)(S.f,{container:!0,item:!0,xs:12,md:9,sx:{height:"fit-content"},rowGap:2,children:[(0,t.jsx)(S.f,{item:!0,xs:12,children:(0,t.jsx)(aI,{budget:g,locationId:i,startDate:u.startDate,endDate:u.endDate})}),(0,t.jsx)(S.f,{item:!0,xs:12,children:(0,t.jsx)(ah,{loading:h||p,chartData:v,filtersComponent:(0,t.jsx)(tZ,{locationId:i,startDate:g?.startDate,endDate:g?.endDate,setFilters:m,chipContainerSx:aA.chipContainer(r),filterButtonSx:aA.filterButton(r),mobileFilterButton:r})})})]})]})]})},aA={chipContainer:e=>({gridArea:e?"2 / 1 / 3 / 3":"auto",marginTop:e?"8px":0,marginBottom:e?"8px":0}),filterButton:e=>({...e&&{"& .MuiButton-startIcon":{marginRight:0},justifySelf:"flex-end",gridArea:"1 / 2 / 2 / 3",minWidth:0,width:"60px"}})},aS=e=>{let{propertyId:l}=e,u=(0,d.f)("(max-width:600px)"),{hasRole:m}=(0,j.f)(),{admin:b,hasUserModule:v,can:y}=(0,c.f)(),w=b?.modules?.assets,C=m("admin"),A=m("admin_user"),S=m("tenant"),_=m("customer_user"),$=_||A,M=v("ppmSchedules"),D=v("finances"),k=v("quotes"),[T,q]=(0,a.useState)("details"),[E,L]=(0,a.useState)("slas-work-order"),{loading:N,data:{location:W}={location:null},refetch:F}=(0,n.t)(I,{variables:{id:l}}),R=(0,a.useMemo)(()=>W?.customer.find(e=>"primary"===e.linkType)?.account,[W]),B=(0,a.useMemo)(()=>W?.customer.filter(e=>"related_party"===e.linkType).map(e=>e.account),[W]),Y=B?.map(e=>e.id),P=y("invoice.view"),O=(0,a.useMemo)(()=>!S,[S]),U=y("location.budget.view"),V=(0,a.useMemo)(()=>!S&&w,[S,w]),H=(0,a.useMemo)(()=>!S,[S]),z=(0,a.useMemo)(()=>!S&&(!A||D),[S,A,D]),G=(0,a.useMemo)(()=>k||!S&&!$,[k,S,$]),Q=(0,a.useMemo)(()=>!S,[S]),J=(0,a.useMemo)(()=>!S,[S]),K=(0,a.useMemo)(()=>M||!$,[M,$]),X=(0,a.useMemo)(()=>({marginTop:u?"20px":0,maxWidth:u?"100%":"calc(100vw - 280px)",height:"auto","& .MuiTabs-scroller":{height:"auto",overflowY:u?"visible":"auto"},...u&&{"& .MuiTabs-flexContainer>.MuiButtonBase-root":{marginBottom:"10px"}},"& .MuiTabs-flexContainer":u&&{flexWrap:"wrap"},"& .MuiTabs-flexContainer>.MuiTab-root:first-child":{...!u&&{borderTopLeftRadius:0,borderBottomLeftRadius:0}}}),[u]);return N?(0,t.jsx)(s.f,{height:"100%",width:"100%",justifyContent:"center",alignItems:"center",children:(0,t.jsx)(o.f,{color:"secondary"})}):W?.id&&R?.id?(0,t.jsxs)(r.f,{sx:{width:"100%",height:"100%"},children:[(0,t.jsxs)(s.f,{direction:u?"column":"row",width:"100%",children:[(0,t.jsx)(f.f,{withoutRightBorderRadius:!u,fullWidth:u,locationId:W.id,locationName:W.name,disabled:S}),(0,t.jsxs)(h.f,{defaultValue:"details",value:T,onChange:(e,t)=>{q(t)},changeQuery:!0,sx:X,children:[(0,t.jsx)(x.f,{value:"details",label:"Details",sx:{borderTopLeftRadius:0,borderBottomLeftRadius:0}}),P&&(0,t.jsx)(x.f,{value:"finances",label:"Finances"}),O&&(0,t.jsx)(x.f,{value:"sublocations",label:"Sublocations"}),U&&(0,t.jsx)(x.f,{value:"budgets",label:"Budgets"}),V&&(0,t.jsx)(x.f,{value:"assets",label:"Assets"}),H&&(0,t.jsx)(x.f,{value:"slas",label:"SLAs"}),z&&(0,t.jsx)(x.f,{value:"services",label:"Services"}),(0,t.jsx)(x.f,{value:"work-orders",label:"Work Orders"}),G&&(0,t.jsx)(x.f,{value:"quotes",label:"Quotes"}),Q&&(0,t.jsx)(x.f,{value:"compliance",label:"Compliance"}),J&&(0,t.jsx)(x.f,{value:"tenants",label:"Tenants"}),K&&(0,t.jsx)(x.f,{value:"planned-maintenance",label:"Planned Maintenance"})]})]}),(0,t.jsx)(Z.f,{surface:"location_banner",locationId:W.id}),(0,t.jsx)(p.f,{value:T,index:"details",...a_,children:S?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(Z.f,{surface:"location_details",locationId:W.id}),(0,t.jsx)(ep,{location:W,primaryCustomer:R,refetch:F})]}):(0,t.jsx)(eh,{location:W,primaryCustomer:R,relatedCustomers:B,refetch:F})}),P&&(0,t.jsx)(p.f,{value:T,index:"finances",...a_,children:(0,t.jsx)(ev,{locationId:W.id,primaryCustomerId:R.id,primaryCustomerMeta:R?.meta,relatedCustomerIds:Y,refetch:F})}),O&&(0,t.jsx)(p.f,{value:T,index:"sublocations",...a_,children:(0,t.jsx)(eV,{location:W,customer:R})}),U&&(0,t.jsx)(p.f,{value:T,index:"budgets",...a_,children:(0,t.jsx)(aC,{locationId:W.id})}),V&&(0,t.jsx)(p.f,{value:T,index:"assets",...a_,children:(0,t.jsx)(eH.f,{editable:C,hideLocationInfo:!0,hideCustomerInfo:!0,showHeader:!1,initialFilters:{locationId:W.id,filterType:"location_assets"},createFormDefaultValues:{customer:R?{label:R.name,value:R.id}:void 0,location:{label:W.name,value:W.id}}})}),H&&(0,t.jsxs)(p.f,{value:T,index:"slas",...a_,children:[(0,t.jsxs)(h.f,{value:E,queryKey:"slas-tab",defaultValue:"slas-work-order",changeQuery:!0,onChange:(e,t)=>{L(t)},children:[(0,t.jsx)(x.f,{value:"slas-work-order",label:"Work Order SLAs"}),(0,t.jsx)(x.f,{value:"slas-quote",label:"Quote SLAs"})]}),(0,t.jsx)(p.f,{value:E,index:"slas-work-order",...a_,children:(0,t.jsx)(ez.f,{title:"Work order SLAs & Priority levels",subtype:"reactive",isEntity:!0,isLocation:!0,customerId:R?.id,entity:"Location",entityId:W.id,containerHeight:"calc(100vh - 180px)"})}),(0,t.jsx)(p.f,{value:E,index:"slas-quote",...a_,children:(0,t.jsx)(ez.f,{title:"Quote SLAs & Priority levels",subtype:"quote",isEntity:!0,isLocation:!0,customerId:R?.id,entity:"Location",entityId:W.id,containerHeight:"calc(100vh - 180px)"})})]}),z&&(0,t.jsx)(p.f,{value:T,index:"services",...a_,children:(0,t.jsx)(tp,{editable:C,entityId:W.id,initialFilters:{filterType:"location_services"}})}),(0,t.jsx)(p.f,{value:T,index:"work-orders",...a_,children:(0,t.jsx)(tq.f,{columnVisibilityModel:{customerTotal:(!_&&!A||S)&&D,amountOutstanding:(!_&&!A||S)&&D},filtersVisibilityModel:{customer:!1,user:m("customer"),supplier:m("admin"),location:!1,manager:!1,customerManager:!1},defaultFilters:{locationId:W.id},initialFilters:{...tL.P,locationId:W.id,filterType:"locations_work_orders_tab"}})}),G&&(0,t.jsx)(p.f,{value:T,index:"quotes",...a_,children:(0,t.jsx)(tE.f,{filtersVisibilityModel:{location:!1},defaultFilters:{locationId:W.id},initialFilters:{showCanceled:!1,q:null,startDate:null,endDate:null,customerUserId:null,customerId:null,supplierId:null,accountManagerId:null,locationManagerId:null,slaId:null,tags:null,status:null,id:null,locationId:W.id,filterType:"location_quotes"}})}),Q&&(0,t.jsx)(p.f,{value:T,index:"compliance",...a_,children:(0,t.jsx)(tM,{location:{id:W.id,name:W.name}})}),J&&(0,t.jsx)(p.f,{value:T,index:"tenants",...a_,children:(0,t.jsx)(tj,{filters:{locationId:W.id}})}),K&&(0,t.jsx)(p.f,{value:T,index:"planned-maintenance",...a_,children:(0,t.jsx)(g.f,{locationId:W.id,locationName:W.name,hideItems:S,hideFinances:S,calendarInitialFilters:{filterType:`location_${W.id}`,locationId:W.id},hideCalendarFilters:["location"],tableInitialFilters:{filterType:`location_${W.id}`,locationId:W.id},hideTableFilters:["location"],itemsInitialFilters:{locationId:W.id,filterType:`location_${W.id}`},hideItemsFilters:["location","complianceCategory"]})})]}):(i.default.push("/404"),!1)},a_={sx:{height:"calc(100% - 44px)"},boxSx:{height:"100%"}},a$=()=>{let{user:e}=(0,j.f)(),{query:a}=(0,i.useRouter)();return a.id?"supplier"===e.accountType?(0,t.jsx)(b,{propertyId:a.id}):(0,t.jsx)(aS,{propertyId:+a.id}):i.default.push("/404")};a$.getLayout=function(e){return(0,t.jsx)(y.f,{children:e})},e.s(["default",0,a$],30256)}]);