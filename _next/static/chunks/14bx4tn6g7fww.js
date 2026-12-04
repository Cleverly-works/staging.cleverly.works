(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,938504,e=>{"use strict";let t=e=>String(e).padStart(2,"0");e.s(["f",0,function(e){let a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=new Date(e),r=`${o.getFullYear()}-${t(o.getMonth()+1)}-${t(o.getDate())}`;return a?`${r} ${t(o.getHours())}:${t(o.getMinutes())}`:r}])},894842,e=>{"use strict";e.s(["f",0,e=>e&&!e.allowed?e.reason:void 0])},239964,e=>{"use strict";var t=e.i(391398),a=e.i(191788),o=e.i(691567),r=e.i(773831),n=e.i(33670),s=e.i(901004),i=e.i(509790),l=e.i(692113),c=e.i(137995),d=e.i(817581),u=e.i(420),m=e.i(870307),f=e.i(407329),h=e.i(390536),p=e.i(978319),g=e.i(376733),x=e.i(13558),b=e.i(562673),v=e.i(339909),_=e.i(89029),I=e.i(129503),j=e.i(213419),y=e.i(12028),$=e.i(813843),q=e.i(115871);let C={add:(0,t.jsx)(d.default,{}),archive:(0,t.jsx)(l.default,{}),avatar:(0,t.jsx)(y.default,{}),check:(0,t.jsx)(u.default,{}),clock:(0,t.jsx)(m.default,{}),delete:(0,t.jsx)(p.default,{}),description:(0,t.jsx)(f.default,{}),download:(0,t.jsx)(h.default,{}),info:(0,t.jsx)(x.default,{}),edit:(0,t.jsx)(g.default,{}),location:(0,t.jsx)(_.default,{}),unarchive:(0,t.jsx)(c.default,{}),uploadFile:(0,t.jsx)(b.default,{}),receipt:(0,t.jsx)(v.default,{}),visibility:(0,t.jsx)(j.default,{})},A={default:(0,t.jsx)(i.default,{}),defaultHoriz:(0,t.jsx)(I.default,{}),description:(0,t.jsx)(f.default,{})},w=()=>[{disabled:!1,onClick:()=>{},icon:"edit",tooltip:"Edit"}],L=e=>{let{actionsData:o=w,icon:i="default",row:l,disabled:c=!1}=e,[d,u]=(0,a.useState)(null),m=()=>{u(null)};return(0,t.jsxs)("div",{children:[(0,t.jsx)(r.f,{sx:{":hover":{backgroundColor:"#DDDDDD"}},disabled:c,"aria-controls":"simple-menu","aria-haspopup":"true",onClick:e=>{e.stopPropagation(),u(e.currentTarget)},children:A[i]}),(0,t.jsx)(n.f,{id:"simple-menu",anchorEl:d,keepMounted:!0,open:!!d,onClose:m,onClick:e=>e.stopPropagation(),slotProps:{paper:{sx:{borderRadius:2,margin:"0 !important",padding:"0 !important"}}},children:o(l).map((e,a)=>(0,t.jsx)(s.f,{disabled:e.disabled,onClick:t=>{e.onClick(t),m()},sx:{pl:3,pr:4},children:(0,t.jsxs)($.f,{direction:"row",alignItems:"center",spacing:2,children:[C?.[e.icon]||null,(0,t.jsx)(q.f,{children:e.tooltip})]})},a))})]})};L.propTypes={actionsData:o.default.func,icon:o.default.oneOf(["default","description"]),row:o.default.any.isRequired,disabled:o.default.bool},e.s(["f",0,L])},588964,e=>{"use strict";var t=e.i(391398),a=e.i(691567),o=e.i(668921),r=e.i(152078),n=e.i(471973),s=e.i(606255),i=e.i(984636),l=e.i(530252),c=e.i(813843),d=e.i(115871),u=e.i(544005);let m={options:[],error:!1,helperText:"",stackProps:{},formControlProps:{},labelLeft:!1},f=e=>{let a=(0,u.f)(e,m),{label:f,options:p,error:g,helperText:x,stackProps:b={},formControlProps:v={},labelLeft:_}=a,I=e=>{let{children:a}=e;return(0,t.jsx)(t.Fragment,{children:a})};return(0,t.jsxs)(o.f,{sx:{m:3},error:g,variant:"standard",...v,children:[(0,t.jsxs)(c.f,{..._&&h,children:[f&&(0,t.jsx)(s.f,{id:"radio-group",color:"secondary",children:f}),(0,t.jsx)(i.f,{...a,"aria-labelledby":"radio-group",children:(0,t.jsx)(c.f,{...b,children:p.map(e=>{let{value:a,label:o,icon:n,ParentComponent:s=I}=e;return(0,t.jsx)(s,{children:(0,t.jsx)(r.f,{value:a,control:(0,t.jsx)(l.f,{color:"secondary"}),label:(0,t.jsxs)(c.f,{direction:"row",alignItems:"center",spacing:1,children:[n,(0,t.jsx)(d.f,{children:o})]})})})})})})]}),(0,t.jsx)(n.f,{children:x})]})};f.propTypes={label:a.default.string,options:a.default.arrayOf(a.default.shape({label:a.default.string.isRequired,value:a.default.any.isRequired,ParentComponent:a.default.elementType})),error:a.default.bool,helperText:a.default.string,stackProps:a.default.object,formControlProps:a.default.object,labelLeft:a.default.bool};let h={direction:"row",alignItems:"center",flexWrap:"wrap",spacing:1};e.s(["f",0,f])},39059,e=>{"use strict";var t=e.i(159080);let a=t.f`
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
`,o=t.f`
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
`,r=t.f`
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
`,s=t.f`
  query user($id: Int!) {
    user: User_by_pk(id: $id) {
      meta
      invoiceThreshold
      quoteThreshold
    }
  }
`,i=t.f`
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
`,c=t.f`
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
`;e.s(["u",0,c,"q",0,n,"_",0,i,"x",0,o,"k",0,a,"f",0,s,"l",0,l,"V",0,r])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},292802,e=>{"use strict";e.s(["f",0,[{label:"Owner",value:"owner"},{label:"Manager",value:"manager"},{label:"User",value:"user"}]])},697871,e=>{"use strict";var t=e.i(391398),a=e.i(191788),o=e.i(432171),r=e.i(422411),n=e.i(424894),s=e.i(738251),i=e.i(799083),l=e.i(76381),c=e.i(813843),d=e.i(652148),u=e.i(115871),m=e.i(56271),f=e.i(577372),h=e.i(403901),p=e.i(588964),g=e.i(546788),x=e.i(594301),b=e.i(510447),v=e.i(894842),_=e.i(494575),I=e.i(498813),j=e.i(39059),y=e.i(219281),$=e.i(824451),q=e.i(292802),C=e.i(74633),A=e.i(889231),w=e.i(164056),L=e.i(658524),k=e.i(159974),U=e.i(589200),T=e.i(524057),S=e.i(207646),P=e.i(255419),M=e.i(948574);let F=e=>{let{emailDisabled:a=!1,emailRefusal:o}=e,{hasRole:n}=(0,x.f)(),{control:s,formState:{errors:i}}=(0,r.M)();return(0,t.jsxs)(c.f,{width:"100%",gap:1,children:[(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(r.e,{name:"nameFirst",control:s,defaultValue:"",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(w.f,{variant:"standard",color:"secondary",label:"First name",value:a,onChange:o,error:!!i?.nameFirst,fullWidth:!0})}}),(0,t.jsx)(r.e,{name:"nameLast",control:s,defaultValue:"",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(w.f,{variant:"standard",color:"secondary",label:"Last name",value:a,onChange:o,error:!!i?.nameLast,fullWidth:!0})}})]}),(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(r.e,{name:"email",control:s,defaultValue:"",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(w.f,{variant:"standard",color:"secondary",label:"Email",type:"email",value:r,onChange:n,disabled:a,error:!!i?.email,helperText:o,FormHelperTextProps:P.f,fullWidth:!0})}}),(0,t.jsx)(r.e,{name:"phone",control:s,defaultValue:"",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(w.f,{variant:"standard",color:"secondary",label:"Mobile",value:a,onChange:o,error:!!i?.phone,fullWidth:!0})}})]}),n([...M.x,...M.H,...M.z,...M.Q])&&(0,t.jsx)(r.e,{name:"status",control:s,defaultValue:"active",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsxs)(U.f,{variant:"standard",color:"secondary",fullWidth:!0,children:[(0,t.jsx)(T.f,{children:"Status"}),(0,t.jsx)(L.f,{value:a,onChange:o,error:!!i?.status,children:S.f.map(e=>(0,t.jsx)(k.f,{value:e.value,children:e.label},e.value))})]})}}),(0,t.jsx)(r.e,{name:"userId",control:s,defaultValue:null,render:e=>(0,t.jsx)("input",{type:"hidden",...e})})]})};var R=e.i(122965),H=e.i(159080);let O=H.f`
  query GetUserEditOffCanvas($userId: Int!, $accountId: Int, $includeAccount: Boolean!) {
    user: User_by_pk(id: $userId) {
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
      accounts: Account_Users(where: { accountId: { _eq: $accountId } })
        @include(if: $includeAccount) {
        id
        role
        position
        isContact
        status
        modules
        account: Account {
          id
          name
          type
        }
        userLocations: User_Account_Locations(
          where: { Account_Location: { accountId: { _eq: $accountId } } }
        ) {
          accountLocationId
        }
      }
    }
  }
`,G=H.f`
  query GetAdminUserLocations($accountId: Int, $q: String, $limit: Int, $offset: Int) {
    location: Location(
      offset: $offset
      limit: $limit
      where: {
        Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } }
        _or: [
          { name: { _ilike: $q } }
          { Customer: { name: { _ilike: $q } } }
          { Addresses: { Address: { city: { _ilike: $q } }, entity: { _eq: "Location" } } }
          { Addresses: { Address: { postCode: { _ilike: $q } }, entity: { _eq: "Location" } } }
        ]
      }
    ) {
      id
      name
      customer: Customer {
        id
        name
      }
      accountLocations: Account_Locations {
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
        Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } }
        _or: [
          { name: { _ilike: $q } }
          { Customer: { name: { _ilike: $q } } }
          { Addresses: { Address: { city: { _ilike: $q } }, entity: { _eq: "Location" } } }
          { Addresses: { Address: { postCode: { _ilike: $q } }, entity: { _eq: "Location" } } }
        ]
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,B=H.f`
  query GetAdminAccountAllLocationIds($accountId: Int!) {
    location: Location(
      where: { Account_Locations: { Account: { Admins: { adminId: { _eq: $accountId } } } } }
      limit: 10000
    ) {
      id
    }
  }
`,E=H.f`
  query GetAccountUserRestrictedLocations($accountUserId: Int!) {
    restrictedLocations: Location_Account_User(where: { accountUserId: { _eq: $accountUserId } }) {
      id
      locationId
    }
  }
`,N=["customer_user","admin_user"],W=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],D=[],V={title:{fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"},locationError:{border:0,borderColor:_.f.COLOUR.danger,borderLeftWidth:"0.25rem",borderStyle:"solid",borderRadius:"0.25rem",m:0,pl:1},radioGroup:{direction:"row",spacing:0,m:0},radioGroupError:{borderLeft:"3px solid #d32f2f",direction:"row",spacing:0,m:0,pl:1}};e.s(["f",0,e=>{let{userId:_,accountId:w,accountType:L,submit:k}=e,{hasRole:U,user:T}=(0,x.f)(),S=(0,a.useMemo)(()=>_?[_]:D,[_]),{emailOf:P}=(0,b.f)(S),M=_?P(_):void 0,{reference:H,pagination:z}=(0,R.f)(),Q=U(["admin_owner","admin_manager"]),K=!(U("admin_user")&&"admin"===L),[J,Y]=(0,a.useState)(!0),[X,Z]=(0,a.useState)(""),[ee,et]=(0,a.useState)(!1),[ea,eo]=(0,a.useState)(!1),[er,en]=(0,a.useState)(""),[es,ei]=(0,a.useState)(null),[el,ec]=(0,a.useState)(!1),ed=(0,a.useRef)(!1),eu=[...q.f];switch(L){case"supplier":eu.push({label:"Operative",value:"contractor"});break;case"admin":eu.push({label:"Helpdesk",value:"helpdesk"})}let em=!w||"customer"!==L,{data:ef,loading:eh}=(0,o.t)(I.a,{skip:em,variables:{accountId:w,excludeUserId:_??-1}}),ep="customer"===L&&!!w&&!em&&!eh&&!((ef?.accountUsers?.length??0)>0),eg="customer"===L&&!!w,ex=(0,r.G)({defaultValues:{id:_,accountId:w,position:null,role:null,isContact:void 0,location:void 0},resolver:(0,n.yupResolver)(g.f),context:{hasRole:(0,y.G)(L,U)&&!!w,hasLocation:!N.includes(T.role)&&N.includes(X),adminImplicitLocations:"admin"===L&&"admin_user"===X&&!_&&!el,hasOneOwner:J,isCustomerAccount:eg,mustKeepContactUser:ep,contactRulesStillLoading:eg&&eh}}),{control:eb,errors:ev,handleSubmit:e_,watch:eI,reset:ej,setValue:ey}=ex,e$=eI("role"),eq=eI("location");(0,a.useEffect)(()=>{e$?.value&&Z(`${L}_${e$?.value}`)},[L,e$?.value]);let{data:{user:eC}={user:null},loading:eA}=(0,o.t)(O,{skip:!_,variables:{userId:_,accountId:w,includeAccount:!!w},onCompleted:e=>{let{user:t}=e;if(!t)return;let a=t.accounts?.find(e=>{let{account:t}=e;return t.id===Number(w)}),o={id:t.id,accountId:a?.account.id||w||null,nameFirst:t.nameFirst||"",nameLast:t.nameLast||"",email:t.email||"",phone:t.phone||"",invoiceThreshold:t.invoiceThreshold,quoteThreshold:t.quoteThreshold,position:null,isContact:"",status:t.status||"active",meta:t.meta,...a?{accountUserId:a.id,accountId:a.account.id,role:eu?.find?.(e=>e?.value===a?.role),position:a.position||null,isContact:!0===a.isContact?"yes":"no",status:a.status,location:"admin"===L&&"user"===a.role?void 0:a.userLocations.map(e=>e.accountLocationId),modules:a.modules}:{}};et(!0),ej(o),Z(`${L}_${o.role?.value||""}`),ei(o.accountUserId||null)}});(0,o.t)(I.R,{skip:!w,variables:{accountId:w,userId:_},onCompleted:e=>{let{accountUsers:t}=e;Y(!(t.length>0))}});let ew="admin_user"===X,eL=null!=f.f[X]&&_!==T.id&&K,{data:ek}=(0,o.t)(B,{skip:!ew||null==w,variables:{accountId:w}}),eU=(0,a.useMemo)(()=>ek?.location?.map(e=>e.id)??[],[ek]),{data:{restrictedLocations:eT=[]}={restrictedLocations:[]},loading:eS}=(0,o.t)(E,{skip:!ew||!es,variables:{accountUserId:es}});(0,a.useEffect)(()=>{ew?!es||eS||ea||(ey("location",eT.map(e=>e.locationId)),eo(!0)):eo(!1)},[es,ea,ew,eT,eS,ey]),(0,a.useEffect)(()=>{!ed.current||ew||_||(ey("location",void 0),ec(!1)),ed.current=ew},[ew,ey,_]);let{data:{location:eP,meta:eM}={location:[],meta:{aggregate:{totalCount:0}}},loading:eF}=(0,o.t)(j.u,{skip:ew||!w,variables:{accountId:w,...z}}),{data:{location:eR,meta:eH}={location:[],meta:{aggregate:{totalCount:0}}},loading:eO}=(0,o.t)(G,{skip:!ew||!w,variables:{accountId:w,q:""!==er?`%${er}%`:null,...z}}),eG=ew?eR:eP,eB=ew?eH:eM,eE=ew?eO:eF,eN="admin"===L&&ew&&!_&&!el,eW=(0,a.useCallback)(e=>t=>{ew&&ec(!0),t.target.checked?ey("location",[...new Set([...eq??[],e])]):ey("location",(eq??[]).filter(t=>t!==e))},[ew,eq,ey]),eD=(0,a.useMemo)(()=>[{sortable:!1,minWidth:10,field:"id",headerName:"",renderHeader:()=>{if(!ew||0===eU.length)return null;let e=Array.isArray(eq)?eq:[],a=eU.length>0&&eU.every(t=>e.includes(t)),o=e.length>0;return eN?(0,t.jsx)(i.f,{color:"secondary",checked:!1,indeterminate:!1,onChange:e=>{e.target.checked&&(ec(!0),ey("location",[...eU]))},inputProps:{"aria-label":"Select all locations"}}):(0,t.jsx)(i.f,{color:"secondary",checked:a,indeterminate:o&&!a,onChange:e=>{ec(!0),e.target.checked?ey("location",[...eU]):ey("location",[])},inputProps:{"aria-label":"Select all locations"}})},renderCell:e=>{let{row:a}=e;return a.id?(0,t.jsx)(i.f,{color:"secondary",checked:!eN&&!!eq?.includes(a.id),onChange:eW(a.id)}):null}},{sortable:!1,flex:1,field:"name",headerName:"Name"},{sortable:!1,flex:1,field:"address",headerName:"Address",renderCell:e=>{let{row:a}=e;return a.address?(0,t.jsxs)(c.f,{children:[(0,t.jsx)(u.f,{children:a.address.addressLine1}),(0,t.jsx)(u.f,{children:a.address.postCode})]}):(0,t.jsx)(u.f,{children:"Please add"})}},...ew?[{sortable:!1,flex:1,field:"customer",headerName:"Customer",renderCell:e=>{let{row:a}=e;return a.customerId&&a.customer?(0,t.jsx)(A.f,{color:"secondary",href:`/dashboard/customers/view?id=${a.customerId}`,onClick:e=>e.stopPropagation(),children:a.customer}):null}}]:[]],[eU,eN,ew,eq,eW,ec,ey]),eV=(0,a.useMemo)(()=>(eG??[]).map(e=>({id:ew?e.id:e.accountLocations?.[0]?.id,name:e.name,customer:e.customer?.name,customerId:e.customer?.id,address:e.addresses?.[0]?.address})),[ew,eG]);if(eA)return(0,t.jsx)(c.f,{sx:{width:"100%",alignItems:"center"},children:(0,t.jsx)(l.f,{color:"secondary"})});let ez={id:(0,y.G)(L,U)};return(0,t.jsx)(r.p,{...ex,children:(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:e_(e=>{let t="admin"===L&&ew&&!_&&!el&&K&&eU.length>0?{...e,location:[...eU]}:e,a=eL?(0,h.f)(e.modules,f.f[X]?.map(e=>e.name)??[]):void 0;k(a?{...t,modules:a}:t)}),children:[(0,t.jsx)(F,{emailDisabled:!!_&&M?.allowed!==!0,emailRefusal:(0,v.f)(M)}),w&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.f,{paddingTop:1,children:[(0,y.G)(L,U)&&(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"role",control:eb,render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)($.f,{value:a,onChange:(e,t)=>o(t),label:"Role",options:eu,variant:"standard",color:"secondary",error:!!ev?.role,helperText:ev?.role?.message||ev?.role?.value?.message})}},ee?"role-edit-mode":"role-create-mode")}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"position",control:eb,render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:a||"",onChange:e=>o(e.target.value||null),InputLabelProps:{shrink:!!a},label:"Position / Job title",variant:"standard",color:"secondary"})}})}),(0,y.u)({accountType:L,role:e$?.value,hasRole:U})&&eC?.id!==T.id&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"invoiceThreshold",control:eb,render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:a,onChange:o,InputLabelProps:{shrink:!!a},label:"Threshold limit / Invoice",variant:"standard",color:"secondary"})}})}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(r.e,{name:"quoteThreshold",control:eb,render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:a,onChange:o,InputLabelProps:{shrink:!!a},label:"Threshold limit / Quote",variant:"standard",color:"secondary"})}})})]}),(0,t.jsxs)(c.f,{marginBottom:1,paddingTop:1,children:[(0,t.jsx)(u.f,{sx:V.title,children:"Contact user"}),(0,t.jsx)(r.e,{name:"isContact",control:eb,render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(p.f,{formControlProps:{sx:{m:0}},stackProps:ev.isContact?V.radioGroupError:V.radioGroup,error:!!ev.isContact,value:a,onChange:o,options:W,labelLeft:!0,helperText:ev.isContact?.message})}},ee?"contact-edit-mode":"contact-create-mode")]}),eL&&(0,t.jsx)(m.f,{role:X})]}),N.includes(X)&&_!==T.id&&K&&(0,t.jsxs)(s.f,{sx:ev.location?V.locationError:{},children:[(0,t.jsx)(u.f,{sx:V.title,children:"Locations"}),ew&&Q&&(0,t.jsx)(d.f,{fullWidth:!0,value:er,onChange:e=>{en(e.target.value),H.onTableStateChange(e=>({...e,currentPage:0}))},InputLabelProps:{shrink:!!er},label:"Search locations",variant:"standard",color:"secondary",sx:{mb:1}}),(0,t.jsx)(C.s,{...H,columnVisibilityModel:ez,totalCount:eB.aggregate.totalCount,columns:eD,loading:eE,rows:eV,autoHeight:!0}),(0,t.jsx)(r.e,{control:eb,name:"location",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:o})}})]})]}),_&&(0,t.jsx)(r.e,{control:eb,name:"id",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:o})}}),w&&(0,t.jsx)(r.e,{control:eb,name:"accountId",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:o})}}),es&&(0,t.jsx)(r.e,{control:eb,name:"accountUserId",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)("input",{type:"hidden",value:a,onChange:o})}})]})})}],697871)},56271,577372,403901,546788,498813,219281,e=>{"use strict";var t=e.i(391398),a=e.i(813843),o=e.i(115871);let r=[{label:"Job reports",name:"jobReports"},{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"}],n=[{label:"Job history (All)",name:"jobHistoryAll"},{label:"Job history (Supplier account)",name:"jobHistorySupplier"}],s={customer_user:r,admin_user:r,supplier_owner:n,supplier_manager:n,supplier_user:n,supplier_contractor:[{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"},...n]};e.s(["f",0,s],577372);var i=e.i(191788),l=e.i(422411),c=e.i(152078),d=e.i(799083),u=e.i(738251);let m={fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"};e.s(["f",0,e=>{let{role:r}=e,{control:n,watch:f,setValue:h}=(0,l.M)(),p=!!f("modules.jobHistoryAll"),g=(0,i.useMemo)(()=>s[r]||[],[r]);return(0,i.useEffect)(()=>{p&&h("modules.jobHistorySupplier",!1,{shouldDirty:!0})},[p,h]),(0,t.jsxs)(u.f,{children:[(0,t.jsx)(o.f,{sx:m,children:"Permissions"}),(0,t.jsx)(a.f,{direction:"row",flexWrap:"wrap",alignItems:"center",useFlexGap:!0,sx:{gap:1,rowGap:.5},children:g.map(e=>{let a="jobHistorySupplier"===e.name&&p;return(0,t.jsx)(l.e,{name:`modules.${e.name}`,control:n,render:o=>{let{value:r,onChange:n}=o;return(0,t.jsx)(c.f,{disabled:a,sx:{alignItems:"center",m:0,"& .MuiFormControlLabel-label":{lineHeight:1.25}},control:(0,t.jsx)(d.f,{color:"secondary",checked:!!r,disabled:a,onChange:e=>n(e.target.checked),sx:{p:"9px"}}),label:e.label})}},e.name)})})]})}],56271);let f=["finances","quotes","jobReports","ppmSchedules","jobHistoryAll","jobHistorySupplier"];e.s(["f",0,(e,t)=>{if(!t.length)return;let a=e??{};return Object.fromEntries(f.map(e=>[e,t.includes(e)&&!0===a[e]]))}],403901);var h=e.i(426778);let p="This account must keep at least one contact user. Set another user as contact first, or add a new contact user.",g=(0,h.t)().shape({id:(0,h.H)().nullable().optional(),accountId:(0,h.H)().nullable().optional(),nameFirst:(0,h.x)().required(),nameLast:(0,h.x)().required(),email:(0,h.x)().required().email(),phone:(0,h.x)().required(),status:(0,h.x)().when("$hasRole",(e,t)=>{let[a]=e;return a?t.oneOf(["active","inactive"]).required():t}),invoiceThreshold:(0,h.H)().nullable().transform(e=>isNaN(e)?null:e),quoteThreshold:(0,h.H)().nullable().transform(e=>isNaN(e)?null:e),role:(0,h.t)().nullable().shape({label:(0,h.x)(),value:(0,h.x)().when(["$hasRole","$hasOneOwner","accountId"],(e,t)=>{let[a,o,r]=e;return a?o?t.oneOf(["owner"],`Each account must have a designated owner.
            If you would like to change the account type on this user,
            please create another user account and designate this new account as an owner.`).required("Role is required"):r&&"number"==typeof r&&r>0?t.required("Role is required"):t.nullable():t.nullable()})}).when(["$hasRole","accountId"],(e,t)=>{let[a,o]=e;return a&&o&&"number"==typeof o&&o>0?t.required("Role is required"):t.nullable()}),userId:(0,h.H)().nullable().optional(),accountUserId:(0,h.H)().nullable().optional(),position:(0,h.x)().nullable().transform(e=>""===e?null:e).when("accountId",{is:e=>!!e,then:()=>(0,h.x)().nullable(),otherwise:()=>(0,h.x)().nullable()}),isContact:(0,h.x)().when("accountId",{is:e=>!!e,then:()=>(0,h.x)().when(["$isCustomerAccount","$mustKeepContactUser","$contactRulesStillLoading"],(e,t)=>{let[a,o,r]=e;return r?t.test("contact-rules-loading","Contact rules are still loading. Try again in a moment.",()=>!1):a&&o?t.oneOf(["yes"],p).required(p):t.oneOf(["yes","no"]).required()}),otherwise:()=>(0,h.x)().nullable().optional()}),location:(0,h.k)().of((0,h.H)().integer().required()).when(["$hasLocation","$adminImplicitLocations"],(e,t)=>{let[a,o]=e;return!a||o?t.nullable().optional():t.required()})});e.s(["f",0,g],546788);var x=e.i(159080);let b=x.f`
  query FindOwnersByAccount($accountId: Int, $userId: Int) {
    accountUsers: Account_User(
      where: { role: { _eq: "owner" }, accountId: { _eq: $accountId }, userId: { _neq: $userId } }
    ) {
      id
      role
    }
  }
`,v=x.f`
  query FindOtherContactsByAccount($accountId: Int, $excludeUserId: Int!) {
    accountUsers: Account_User(
      where: {
        isContact: { _eq: true }
        accountId: { _eq: $accountId }
        userId: { _neq: $excludeUserId }
      }
      order_by: { id: asc }
      limit: 1
    ) {
      id
    }
  }
`;e.s(["a",0,v,"R",0,b],498813);var _=e.i(948574);e.s(["G",0,(e,t)=>"customer"!==e&&"supplier"!==e||t([..._.x,..._.H,..._.z,..._.Q]),"u",0,e=>{let{accountType:t,role:a,hasRole:o}=e;return o(["admin_owner","customer_owner","supplier_owner"])?!["admin_owner","customer_owner","supplier_owner"].includes(`${t}_${a}`):o(["customer_manager","supplier_manager"])?["admin_user","customer_user","supplier_user"].includes(`${t}_${a}`):!!o(["admin_manager"])&&["admin_user","customer_user","supplier_user","customer_manager","supplier_manager"].includes(`${t}_${a}`)}],219281)},510447,e=>{"use strict";var t=e.i(191788),a=e.i(185242);let o=[],r={},n={},s=e=>e.length?[...new Set(e)].sort((e,t)=>e-t).join(","):null;e.s(["f",0,function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:o,l=(0,t.useMemo)(()=>s(e),[e]),c=(0,t.useMemo)(()=>s(i),[i]),d=(0,t.useMemo)(()=>({ids:l,accountIds:c}),[l,c]),{data:u,refetch:m}=(0,a.f)("/user/actions",{queryKey:`user-actions-${l??""}-${c??""}`,params:d,skip:!l&&!c}),f=u?.users??r,h=u?.accounts??n,p=(0,t.useCallback)(e=>f[e]?.editDetails,[f]),g=(0,t.useCallback)(e=>f[e]?.editEmail,[f]),x=(0,t.useCallback)(e=>p(e)?.allowed===!0,[p]);return{detailsOf:p,emailOf:g,mayEditDetails:x,mayEditLink:(0,t.useCallback)((e,t)=>null!=t&&f[e]?.editLink[t]?.allowed===!0,[f]),mayAddUser:(0,t.useCallback)((e,t)=>{let a=h[e]?.addUser;return!!a&&(t?a[t]?.allowed===!0:Object.values(a).some(e=>{let{allowed:t}=e;return t}))},[h]),refetch:m}}])},884288,e=>{"use strict";var t=e.i(191788),a=e.i(511667),o=e.i(21557),r=e.i(974261),n=e.i(220303);let s=e=>void 0===e?void 0:e||null,i=e=>({position:e.position,isContact:"yes"===e.isContact,modules:e.modules,locationIds:e.location??void 0}),l=e=>({nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,invoiceThreshold:s(e.invoiceThreshold),quoteThreshold:s(e.quoteThreshold)});e.s(["f",0,function(){let{failurePrefix:e=""}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{show:s}=(0,o.f)(),c=t=>{s({content:`${e}${t instanceof n.Q&&t.status<500?t.message:"The user could not be saved"}`,severity:t instanceof n.Q&&403===t.status?"warning":"error"})},[d]=(0,a.f)("/user",{queryKey:"user-add",method:"POST",baseUrl:r.M,onError:c}),[u]=(0,a.f)("/user/:userId",{queryKey:"user-edit",method:"PUT",baseUrl:r.M,onError:c}),m=(0,t.useCallback)(async e=>!!await d({body:e}),[d]),f=(0,t.useCallback)(async(e,t)=>!!await u({pathParams:{userId:e},body:t}),[u]),h=(0,t.useCallback)(e=>e.id?f(e.id,{...l(e),status:e.accountUserId?void 0:e.status,...e.accountUserId&&{link:{...i(e),id:e.accountUserId,role:e.role?.value,status:e.status}}}):m({...l(e),...i(e),accountId:e.accountId,role:e.role?.value||"user",status:e.status||"active"}),[m,f]);return{addUser:m,editUser:f,saveUser:h}}],884288)},920475,(e,t,a)=>{"use strict";var o=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var r=o(e.r(421506)),n=e.r(391398);a.default=(0,r.default)((0,n.jsx)("circle",{cx:"12",cy:"12",r:"10"}),"Brightness1")},870307,(e,t,a)=>{"use strict";var o=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var r=o(e.r(421506)),n=e.r(391398);a.default=(0,r.default)([(0,n.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"},"0"),(0,n.jsx)("path",{d:"M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"},"1")],"Schedule")},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},658524,524057,255419,e=>{"use strict";var t=e.i(539117);e.s(["f",()=>t.f],658524);var a=e.i(231637);e.s(["f",()=>a.f],524057),e.s(["f",0,{disabled:!1}],255419)}]);