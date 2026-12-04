(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,443919,e=>{"use strict";var t=e.i(391398),r=e.i(191788),n=e.i(280445),a=e.i(222351),o=e.i(738251),i=e.i(115871),s=e.i(755548),l=e.i(813843),c=e.i(741850),d=e.i(376733),u=e.i(411331),m=e.i(377198);let h=["gmail.com","outlook.com","hotmail.com","yahoo.com","icloud.com","mail.com","protonmail.com","tutanota.com","live.com","msn.com","aol.com","zoho.com","fastmail.com"];var f=e.i(889231),p=e.i(396413);let x=(0,n.f)("div")`
  background-color: #fff;
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  margin-bottom: 0.5rem;
  padding: 1rem 0;
`,g=(0,n.f)("div")`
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
`,b=(0,n.f)("div")`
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
`;e.s(["f",0,e=>{let{avatar:n,editable:v=!0,avatarEditable:y=v,entity:_,entityName:I,linkTitleTo:j,relatedParties:$,onEdit:q,refetch:w}=e,C=(0,u.f)(),[A,L]=(0,r.useState)(null),[k,U]=(0,r.useState)(!1),S=(e=>{if(!e)return null;let t=null;t=e.includes("@")?(e=>{if(!e||!e.includes("@"))return null;try{let t=e.split("@")[1]?.toLowerCase();if(t&&!h.includes(t))return t;return null}catch(e){return null}})(e):(e=>{if(!e)return null;try{let t=e.replace(/^https?:\/\//,""),r=(t=t.replace(/^www\./,"")).split("/")[0];return r?.split(":")[0]||null}catch(e){return null}})(e);let r="pk_SDViFiouRqKwmhMyKrGTAQ";if(!t||!r)return null;let n=new URLSearchParams({size:"128",format:"png",fallback:"monogram",retina:"true",token:r});return`https://img.logo.dev/${encodeURIComponent(t)}?${n.toString()}`})(_.website||_.manager?.email),T=$&&$.length>0,M=(0,m.f)(A);(0,r.useEffect)(()=>{n?(L(n),U(!1)):S?(L(S),U(!0)):(L(null),U(!1))},[n,S]);let P=e=>{let[t]=e;C.close(),L(t?.filename||null)};return(0,t.jsx)(x,{children:(0,t.jsxs)(l.f,{px:1.5,direction:"row",children:[(0,t.jsx)(l.f,{alignSelf:"center",fontSize:0,flexShrink:0,children:(0,t.jsxs)(g,{logoUrl:k,children:[(0,t.jsx)(a.f,{content:_?.name,src:M,onClick:y?()=>{C.show({content:(0,t.jsx)(p.f,{category:"avatar",entity:I,entityId:_?.id,filters:{category:"avatar"},onMediaAdd:P,refetch:w,type:"image"}),title:"Avatar"})}:void 0,style:{cursor:y?"pointer":"default"}}),y&&(0,t.jsx)(b,{className:"edit-text",children:"Edit"})]})}),(0,t.jsxs)(l.f,{pl:1.5,flex:T?1:void 0,minWidth:T?0:void 0,children:[(0,t.jsxs)(i.f,{color:"text.primary",fontSize:17,children:[j?(0,t.jsx)(f.f,{href:j,sx:{color:"secondary.main"},children:_?.name}):_?.name,_?.description&&(_?.descriptionLink?(0,t.jsx)(f.f,{href:_?.descriptionLink,target:"_blank",underline:"none",rel:"noopener noreferrer",children:(0,t.jsx)(i.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:_?.description})}):(0,t.jsx)(i.f,{color:"text.secondary",variant:"body2",fontSize:14,mb:.5,children:_?.description})),_?.website&&(0,t.jsx)(f.f,{href:_?.website.startsWith("http")?_?.website:`http://${_?.website}`,sx:{verticalAlign:"sub"},rel:"nofollow noopener noreferrer",target:"_blank",children:(0,t.jsx)(c.default,{color:"secondary",sx:{fontSize:"16px",ml:.75,mb:"1px"}})})]}),T&&(0,t.jsxs)(l.f,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[(0,t.jsxs)(i.f,{color:"text.secondary",variant:"body2",fontSize:14,minWidth:0,children:[(0,t.jsx)(o.f,{component:"span",children:"Related party: "}),$.map((e,r)=>(0,t.jsxs)("span",{children:[r>0&&", ",(0,t.jsx)(f.f,{href:`/dashboard/customers/view?id=${e.id}`,color:"secondary",underline:"hover",children:e.name})]},e.id))]}),v&&!!q&&(0,t.jsxs)(s.f,{onClick:q,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px",flexShrink:0},children:[(0,t.jsx)(d.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})]}),v&&!T&&(0,t.jsx)(l.f,{direction:"row",justifyContent:"flex-start",children:!!q&&(0,t.jsxs)(s.f,{onClick:q,type:"button",size:"small",variant:"contained",color:"secondary",sx:{fontSize:"12px",height:"24px"},children:[(0,t.jsx)(d.default,{sx:{fontSize:"12px",mr:.5}}),"Edit"]})})]})]})})}],443919)},894842,e=>{"use strict";e.s(["f",0,e=>e&&!e.allowed?e.reason:void 0])},436703,e=>{"use strict";e.s(["f",0,e=>{let t=e&&e.length>0&&e.find(e=>e.medium?.category==="avatar");if(!t)return null;let r=t?.medium?.meta?.thumbnails,n=r?.find?.(e=>"small"===e.name);return n?.relativePath||t.medium.filename||null}])},588964,e=>{"use strict";var t=e.i(391398),r=e.i(691567),n=e.i(668921),a=e.i(152078),o=e.i(471973),i=e.i(606255),s=e.i(984636),l=e.i(530252),c=e.i(813843),d=e.i(115871),u=e.i(544005);let m={options:[],error:!1,helperText:"",stackProps:{},formControlProps:{},labelLeft:!1},h=e=>{let r=(0,u.f)(e,m),{label:h,options:p,error:x,helperText:g,stackProps:b={},formControlProps:v={},labelLeft:y}=r,_=e=>{let{children:r}=e;return(0,t.jsx)(t.Fragment,{children:r})};return(0,t.jsxs)(n.f,{sx:{m:3},error:x,variant:"standard",...v,children:[(0,t.jsxs)(c.f,{...y&&f,children:[h&&(0,t.jsx)(i.f,{id:"radio-group",color:"secondary",children:h}),(0,t.jsx)(s.f,{...r,"aria-labelledby":"radio-group",children:(0,t.jsx)(c.f,{...b,children:p.map(e=>{let{value:r,label:n,icon:o,ParentComponent:i=_}=e;return(0,t.jsx)(i,{children:(0,t.jsx)(a.f,{value:r,control:(0,t.jsx)(l.f,{color:"secondary"}),label:(0,t.jsxs)(c.f,{direction:"row",alignItems:"center",spacing:1,children:[o,(0,t.jsx)(d.f,{children:n})]})})})})})})]}),(0,t.jsx)(o.f,{children:g})]})};h.propTypes={label:r.default.string,options:r.default.arrayOf(r.default.shape({label:r.default.string.isRequired,value:r.default.any.isRequired,ParentComponent:r.default.elementType})),error:r.default.bool,helperText:r.default.string,stackProps:r.default.object,formControlProps:r.default.object,labelLeft:r.default.bool};let f={direction:"row",alignItems:"center",flexWrap:"wrap",spacing:1};e.s(["f",0,h])},39059,e=>{"use strict";var t=e.i(159080);let r=t.f`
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
`,a=t.f`
  fragment UserFields on User {
    id
    email
    nameFirst
    nameLast
    fullName
    phone
    status
  }
`,o=t.f`
  query getAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      meta
    }
  }
`,i=t.f`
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
`;e.s(["u",0,c,"q",0,o,"_",0,s,"x",0,n,"k",0,r,"f",0,i,"l",0,l,"V",0,a])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},292802,e=>{"use strict";e.s(["f",0,[{label:"Owner",value:"owner"},{label:"Manager",value:"manager"},{label:"User",value:"user"}]])},697871,e=>{"use strict";var t=e.i(391398),r=e.i(191788),n=e.i(432171),a=e.i(422411),o=e.i(424894),i=e.i(738251),s=e.i(799083),l=e.i(76381),c=e.i(813843),d=e.i(652148),u=e.i(115871),m=e.i(56271),h=e.i(577372),f=e.i(403901),p=e.i(588964),x=e.i(546788),g=e.i(594301),b=e.i(510447),v=e.i(894842),y=e.i(494575),_=e.i(498813),I=e.i(39059),j=e.i(219281),$=e.i(824451),q=e.i(292802),w=e.i(74633),C=e.i(889231),A=e.i(164056),L=e.i(658524),k=e.i(159974),U=e.i(589200),S=e.i(524057),T=e.i(207646),M=e.i(255419),P=e.i(948574);let F=e=>{let{emailDisabled:r=!1,emailRefusal:n}=e,{hasRole:o}=(0,g.f)(),{control:i,formState:{errors:s}}=(0,a.M)();return(0,t.jsxs)(c.f,{width:"100%",gap:1,children:[(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(a.e,{name:"nameFirst",control:i,defaultValue:"",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(A.f,{variant:"standard",color:"secondary",label:"First name",value:r,onChange:n,error:!!s?.nameFirst,fullWidth:!0})}}),(0,t.jsx)(a.e,{name:"nameLast",control:i,defaultValue:"",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(A.f,{variant:"standard",color:"secondary",label:"Last name",value:r,onChange:n,error:!!s?.nameLast,fullWidth:!0})}})]}),(0,t.jsxs)(c.f,{direction:"row",spacing:2,children:[(0,t.jsx)(a.e,{name:"email",control:i,defaultValue:"",render:e=>{let{value:a,onChange:o}=e;return(0,t.jsx)(A.f,{variant:"standard",color:"secondary",label:"Email",type:"email",value:a,onChange:o,disabled:r,error:!!s?.email,helperText:n,FormHelperTextProps:M.f,fullWidth:!0})}}),(0,t.jsx)(a.e,{name:"phone",control:i,defaultValue:"",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(A.f,{variant:"standard",color:"secondary",label:"Mobile",value:r,onChange:n,error:!!s?.phone,fullWidth:!0})}})]}),o([...P.x,...P.H,...P.z,...P.Q])&&(0,t.jsx)(a.e,{name:"status",control:i,defaultValue:"active",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsxs)(U.f,{variant:"standard",color:"secondary",fullWidth:!0,children:[(0,t.jsx)(S.f,{children:"Status"}),(0,t.jsx)(L.f,{value:r,onChange:n,error:!!s?.status,children:T.f.map(e=>(0,t.jsx)(k.f,{value:e.value,children:e.label},e.value))})]})}}),(0,t.jsx)(a.e,{name:"userId",control:i,defaultValue:null,render:e=>(0,t.jsx)("input",{type:"hidden",...e})})]})};var R=e.i(122965),H=e.i(159080);let z=H.f`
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
`,O=H.f`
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
`,W=["customer_user","admin_user"],N=[{label:"Yes",value:"yes"},{label:"No",value:"no"}],B=[],V={title:{fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"},locationError:{border:0,borderColor:y.f.COLOUR.danger,borderLeftWidth:"0.25rem",borderStyle:"solid",borderRadius:"0.25rem",m:0,pl:1},radioGroup:{direction:"row",spacing:0,m:0},radioGroupError:{borderLeft:"3px solid #d32f2f",direction:"row",spacing:0,m:0,pl:1}};e.s(["f",0,e=>{let{userId:y,accountId:A,accountType:L,submit:k}=e,{hasRole:U,user:S}=(0,g.f)(),T=(0,r.useMemo)(()=>y?[y]:B,[y]),{emailOf:M}=(0,b.f)(T),P=y?M(y):void 0,{reference:H,pagination:K}=(0,R.f)(),Q=U(["admin_owner","admin_manager"]),D=!(U("admin_user")&&"admin"===L),[J,X]=(0,r.useState)(!0),[Y,Z]=(0,r.useState)(""),[ee,et]=(0,r.useState)(!1),[er,en]=(0,r.useState)(!1),[ea,eo]=(0,r.useState)(""),[ei,es]=(0,r.useState)(null),[el,ec]=(0,r.useState)(!1),ed=(0,r.useRef)(!1),eu=[...q.f];switch(L){case"supplier":eu.push({label:"Operative",value:"contractor"});break;case"admin":eu.push({label:"Helpdesk",value:"helpdesk"})}let em=!A||"customer"!==L,{data:eh,loading:ef}=(0,n.t)(_.a,{skip:em,variables:{accountId:A,excludeUserId:y??-1}}),ep="customer"===L&&!!A&&!em&&!ef&&!((eh?.accountUsers?.length??0)>0),ex="customer"===L&&!!A,eg=(0,a.G)({defaultValues:{id:y,accountId:A,position:null,role:null,isContact:void 0,location:void 0},resolver:(0,o.yupResolver)(x.f),context:{hasRole:(0,j.G)(L,U)&&!!A,hasLocation:!W.includes(S.role)&&W.includes(Y),adminImplicitLocations:"admin"===L&&"admin_user"===Y&&!y&&!el,hasOneOwner:J,isCustomerAccount:ex,mustKeepContactUser:ep,contactRulesStillLoading:ex&&ef}}),{control:eb,errors:ev,handleSubmit:ey,watch:e_,reset:eI,setValue:ej}=eg,e$=e_("role"),eq=e_("location");(0,r.useEffect)(()=>{e$?.value&&Z(`${L}_${e$?.value}`)},[L,e$?.value]);let{data:{user:ew}={user:null},loading:eC}=(0,n.t)(z,{skip:!y,variables:{userId:y,accountId:A,includeAccount:!!A},onCompleted:e=>{let{user:t}=e;if(!t)return;let r=t.accounts?.find(e=>{let{account:t}=e;return t.id===Number(A)}),n={id:t.id,accountId:r?.account.id||A||null,nameFirst:t.nameFirst||"",nameLast:t.nameLast||"",email:t.email||"",phone:t.phone||"",invoiceThreshold:t.invoiceThreshold,quoteThreshold:t.quoteThreshold,position:null,isContact:"",status:t.status||"active",meta:t.meta,...r?{accountUserId:r.id,accountId:r.account.id,role:eu?.find?.(e=>e?.value===r?.role),position:r.position||null,isContact:!0===r.isContact?"yes":"no",status:r.status,location:"admin"===L&&"user"===r.role?void 0:r.userLocations.map(e=>e.accountLocationId),modules:r.modules}:{}};et(!0),eI(n),Z(`${L}_${n.role?.value||""}`),es(n.accountUserId||null)}});(0,n.t)(_.R,{skip:!A,variables:{accountId:A,userId:y},onCompleted:e=>{let{accountUsers:t}=e;X(!(t.length>0))}});let eA="admin_user"===Y,eL=null!=h.f[Y]&&y!==S.id&&D,{data:ek}=(0,n.t)(O,{skip:!eA||null==A,variables:{accountId:A}}),eU=(0,r.useMemo)(()=>ek?.location?.map(e=>e.id)??[],[ek]),{data:{restrictedLocations:eS=[]}={restrictedLocations:[]},loading:eT}=(0,n.t)(E,{skip:!eA||!ei,variables:{accountUserId:ei}});(0,r.useEffect)(()=>{eA?!ei||eT||er||(ej("location",eS.map(e=>e.locationId)),en(!0)):en(!1)},[ei,er,eA,eS,eT,ej]),(0,r.useEffect)(()=>{!ed.current||eA||y||(ej("location",void 0),ec(!1)),ed.current=eA},[eA,ej,y]);let{data:{location:eM,meta:eP}={location:[],meta:{aggregate:{totalCount:0}}},loading:eF}=(0,n.t)(I.u,{skip:eA||!A,variables:{accountId:A,...K}}),{data:{location:eR,meta:eH}={location:[],meta:{aggregate:{totalCount:0}}},loading:ez}=(0,n.t)(G,{skip:!eA||!A,variables:{accountId:A,q:""!==ea?`%${ea}%`:null,...K}}),eG=eA?eR:eM,eO=eA?eH:eP,eE=eA?ez:eF,eW="admin"===L&&eA&&!y&&!el,eN=(0,r.useCallback)(e=>t=>{eA&&ec(!0),t.target.checked?ej("location",[...new Set([...eq??[],e])]):ej("location",(eq??[]).filter(t=>t!==e))},[eA,eq,ej]),eB=(0,r.useMemo)(()=>[{sortable:!1,minWidth:10,field:"id",headerName:"",renderHeader:()=>{if(!eA||0===eU.length)return null;let e=Array.isArray(eq)?eq:[],r=eU.length>0&&eU.every(t=>e.includes(t)),n=e.length>0;return eW?(0,t.jsx)(s.f,{color:"secondary",checked:!1,indeterminate:!1,onChange:e=>{e.target.checked&&(ec(!0),ej("location",[...eU]))},inputProps:{"aria-label":"Select all locations"}}):(0,t.jsx)(s.f,{color:"secondary",checked:r,indeterminate:n&&!r,onChange:e=>{ec(!0),e.target.checked?ej("location",[...eU]):ej("location",[])},inputProps:{"aria-label":"Select all locations"}})},renderCell:e=>{let{row:r}=e;return r.id?(0,t.jsx)(s.f,{color:"secondary",checked:!eW&&!!eq?.includes(r.id),onChange:eN(r.id)}):null}},{sortable:!1,flex:1,field:"name",headerName:"Name"},{sortable:!1,flex:1,field:"address",headerName:"Address",renderCell:e=>{let{row:r}=e;return r.address?(0,t.jsxs)(c.f,{children:[(0,t.jsx)(u.f,{children:r.address.addressLine1}),(0,t.jsx)(u.f,{children:r.address.postCode})]}):(0,t.jsx)(u.f,{children:"Please add"})}},...eA?[{sortable:!1,flex:1,field:"customer",headerName:"Customer",renderCell:e=>{let{row:r}=e;return r.customerId&&r.customer?(0,t.jsx)(C.f,{color:"secondary",href:`/dashboard/customers/view?id=${r.customerId}`,onClick:e=>e.stopPropagation(),children:r.customer}):null}}]:[]],[eU,eW,eA,eq,eN,ec,ej]),eV=(0,r.useMemo)(()=>(eG??[]).map(e=>({id:eA?e.id:e.accountLocations?.[0]?.id,name:e.name,customer:e.customer?.name,customerId:e.customer?.id,address:e.addresses?.[0]?.address})),[eA,eG]);if(eC)return(0,t.jsx)(c.f,{sx:{width:"100%",alignItems:"center"},children:(0,t.jsx)(l.f,{color:"secondary"})});let eK={id:(0,j.G)(L,U)};return(0,t.jsx)(a.p,{...eg,children:(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:ey(e=>{let t="admin"===L&&eA&&!y&&!el&&D&&eU.length>0?{...e,location:[...eU]}:e,r=eL?(0,f.f)(e.modules,h.f[Y]?.map(e=>e.name)??[]):void 0;k(r?{...t,modules:r}:t)}),children:[(0,t.jsx)(F,{emailDisabled:!!y&&P?.allowed!==!0,emailRefusal:(0,v.f)(P)}),A&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(i.f,{paddingTop:1,children:[(0,j.G)(L,U)&&(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(a.e,{name:"role",control:eb,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)($.f,{value:r,onChange:(e,t)=>n(t),label:"Role",options:eu,variant:"standard",color:"secondary",error:!!ev?.role,helperText:ev?.role?.message||ev?.role?.value?.message})}},ee?"role-edit-mode":"role-create-mode")}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(a.e,{name:"position",control:eb,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:r||"",onChange:e=>n(e.target.value||null),InputLabelProps:{shrink:!!r},label:"Position / Job title",variant:"standard",color:"secondary"})}})}),(0,j.u)({accountType:L,role:e$?.value,hasRole:U})&&ew?.id!==S.id&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(a.e,{name:"invoiceThreshold",control:eb,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:r,onChange:n,InputLabelProps:{shrink:!!r},label:"Threshold limit / Invoice",variant:"standard",color:"secondary"})}})}),(0,t.jsx)(c.f,{marginBottom:1,children:(0,t.jsx)(a.e,{name:"quoteThreshold",control:eb,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(d.f,{fullWidth:!0,value:r,onChange:n,InputLabelProps:{shrink:!!r},label:"Threshold limit / Quote",variant:"standard",color:"secondary"})}})})]}),(0,t.jsxs)(c.f,{marginBottom:1,paddingTop:1,children:[(0,t.jsx)(u.f,{sx:V.title,children:"Contact user"}),(0,t.jsx)(a.e,{name:"isContact",control:eb,render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)(p.f,{formControlProps:{sx:{m:0}},stackProps:ev.isContact?V.radioGroupError:V.radioGroup,error:!!ev.isContact,value:r,onChange:n,options:N,labelLeft:!0,helperText:ev.isContact?.message})}},ee?"contact-edit-mode":"contact-create-mode")]}),eL&&(0,t.jsx)(m.f,{role:Y})]}),W.includes(Y)&&y!==S.id&&D&&(0,t.jsxs)(i.f,{sx:ev.location?V.locationError:{},children:[(0,t.jsx)(u.f,{sx:V.title,children:"Locations"}),eA&&Q&&(0,t.jsx)(d.f,{fullWidth:!0,value:ea,onChange:e=>{eo(e.target.value),H.onTableStateChange(e=>({...e,currentPage:0}))},InputLabelProps:{shrink:!!ea},label:"Search locations",variant:"standard",color:"secondary",sx:{mb:1}}),(0,t.jsx)(w.s,{...H,columnVisibilityModel:eK,totalCount:eO.aggregate.totalCount,columns:eB,loading:eE,rows:eV,autoHeight:!0}),(0,t.jsx)(a.e,{control:eb,name:"location",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:n})}})]})]}),y&&(0,t.jsx)(a.e,{control:eb,name:"id",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:n})}}),A&&(0,t.jsx)(a.e,{control:eb,name:"accountId",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:n})}}),ei&&(0,t.jsx)(a.e,{control:eb,name:"accountUserId",render:e=>{let{value:r,onChange:n}=e;return(0,t.jsx)("input",{type:"hidden",value:r,onChange:n})}})]})})}],697871)},56271,577372,403901,546788,498813,219281,e=>{"use strict";var t=e.i(391398),r=e.i(813843),n=e.i(115871);let a=[{label:"Job reports",name:"jobReports"},{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"}],o=[{label:"Job history (All)",name:"jobHistoryAll"},{label:"Job history (Supplier account)",name:"jobHistorySupplier"}],i={customer_user:a,admin_user:a,supplier_owner:o,supplier_manager:o,supplier_user:o,supplier_contractor:[{label:"PPM Schedules",name:"ppmSchedules"},{label:"Quotes",name:"quotes"},{label:"Finances",name:"finances"},...o]};e.s(["f",0,i],577372);var s=e.i(191788),l=e.i(422411),c=e.i(152078),d=e.i(799083),u=e.i(738251);let m={fontSize:"14px",fontWeight:300,marginBottom:"4px",color:"gray"};e.s(["f",0,e=>{let{role:a}=e,{control:o,watch:h,setValue:f}=(0,l.M)(),p=!!h("modules.jobHistoryAll"),x=(0,s.useMemo)(()=>i[a]||[],[a]);return(0,s.useEffect)(()=>{p&&f("modules.jobHistorySupplier",!1,{shouldDirty:!0})},[p,f]),(0,t.jsxs)(u.f,{children:[(0,t.jsx)(n.f,{sx:m,children:"Permissions"}),(0,t.jsx)(r.f,{direction:"row",flexWrap:"wrap",alignItems:"center",useFlexGap:!0,sx:{gap:1,rowGap:.5},children:x.map(e=>{let r="jobHistorySupplier"===e.name&&p;return(0,t.jsx)(l.e,{name:`modules.${e.name}`,control:o,render:n=>{let{value:a,onChange:o}=n;return(0,t.jsx)(c.f,{disabled:r,sx:{alignItems:"center",m:0,"& .MuiFormControlLabel-label":{lineHeight:1.25}},control:(0,t.jsx)(d.f,{color:"secondary",checked:!!a,disabled:r,onChange:e=>o(e.target.checked),sx:{p:"9px"}}),label:e.label})}},e.name)})})]})}],56271);let h=["finances","quotes","jobReports","ppmSchedules","jobHistoryAll","jobHistorySupplier"];e.s(["f",0,(e,t)=>{if(!t.length)return;let r=e??{};return Object.fromEntries(h.map(e=>[e,t.includes(e)&&!0===r[e]]))}],403901);var f=e.i(426778);let p="This account must keep at least one contact user. Set another user as contact first, or add a new contact user.",x=(0,f.t)().shape({id:(0,f.H)().nullable().optional(),accountId:(0,f.H)().nullable().optional(),nameFirst:(0,f.x)().required(),nameLast:(0,f.x)().required(),email:(0,f.x)().required().email(),phone:(0,f.x)().required(),status:(0,f.x)().when("$hasRole",(e,t)=>{let[r]=e;return r?t.oneOf(["active","inactive"]).required():t}),invoiceThreshold:(0,f.H)().nullable().transform(e=>isNaN(e)?null:e),quoteThreshold:(0,f.H)().nullable().transform(e=>isNaN(e)?null:e),role:(0,f.t)().nullable().shape({label:(0,f.x)(),value:(0,f.x)().when(["$hasRole","$hasOneOwner","accountId"],(e,t)=>{let[r,n,a]=e;return r?n?t.oneOf(["owner"],`Each account must have a designated owner.
            If you would like to change the account type on this user,
            please create another user account and designate this new account as an owner.`).required("Role is required"):a&&"number"==typeof a&&a>0?t.required("Role is required"):t.nullable():t.nullable()})}).when(["$hasRole","accountId"],(e,t)=>{let[r,n]=e;return r&&n&&"number"==typeof n&&n>0?t.required("Role is required"):t.nullable()}),userId:(0,f.H)().nullable().optional(),accountUserId:(0,f.H)().nullable().optional(),position:(0,f.x)().nullable().transform(e=>""===e?null:e).when("accountId",{is:e=>!!e,then:()=>(0,f.x)().nullable(),otherwise:()=>(0,f.x)().nullable()}),isContact:(0,f.x)().when("accountId",{is:e=>!!e,then:()=>(0,f.x)().when(["$isCustomerAccount","$mustKeepContactUser","$contactRulesStillLoading"],(e,t)=>{let[r,n,a]=e;return a?t.test("contact-rules-loading","Contact rules are still loading. Try again in a moment.",()=>!1):r&&n?t.oneOf(["yes"],p).required(p):t.oneOf(["yes","no"]).required()}),otherwise:()=>(0,f.x)().nullable().optional()}),location:(0,f.k)().of((0,f.H)().integer().required()).when(["$hasLocation","$adminImplicitLocations"],(e,t)=>{let[r,n]=e;return!r||n?t.nullable().optional():t.required()})});e.s(["f",0,x],546788);var g=e.i(159080);let b=g.f`
  query FindOwnersByAccount($accountId: Int, $userId: Int) {
    accountUsers: Account_User(
      where: { role: { _eq: "owner" }, accountId: { _eq: $accountId }, userId: { _neq: $userId } }
    ) {
      id
      role
    }
  }
`,v=g.f`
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
`;e.s(["a",0,v,"R",0,b],498813);var y=e.i(948574);e.s(["G",0,(e,t)=>"customer"!==e&&"supplier"!==e||t([...y.x,...y.H,...y.z,...y.Q]),"u",0,e=>{let{accountType:t,role:r,hasRole:n}=e;return n(["admin_owner","customer_owner","supplier_owner"])?!["admin_owner","customer_owner","supplier_owner"].includes(`${t}_${r}`):n(["customer_manager","supplier_manager"])?["admin_user","customer_user","supplier_user"].includes(`${t}_${r}`):!!n(["admin_manager"])&&["admin_user","customer_user","supplier_user","customer_manager","supplier_manager"].includes(`${t}_${r}`)}],219281)},510447,e=>{"use strict";var t=e.i(191788),r=e.i(185242);let n=[],a={},o={},i=e=>e.length?[...new Set(e)].sort((e,t)=>e-t).join(","):null;e.s(["f",0,function(e){let s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:n,l=(0,t.useMemo)(()=>i(e),[e]),c=(0,t.useMemo)(()=>i(s),[s]),d=(0,t.useMemo)(()=>({ids:l,accountIds:c}),[l,c]),{data:u,refetch:m}=(0,r.f)("/user/actions",{queryKey:`user-actions-${l??""}-${c??""}`,params:d,skip:!l&&!c}),h=u?.users??a,f=u?.accounts??o,p=(0,t.useCallback)(e=>h[e]?.editDetails,[h]),x=(0,t.useCallback)(e=>h[e]?.editEmail,[h]),g=(0,t.useCallback)(e=>p(e)?.allowed===!0,[p]);return{detailsOf:p,emailOf:x,mayEditDetails:g,mayEditLink:(0,t.useCallback)((e,t)=>null!=t&&h[e]?.editLink[t]?.allowed===!0,[h]),mayAddUser:(0,t.useCallback)((e,t)=>{let r=f[e]?.addUser;return!!r&&(t?r[t]?.allowed===!0:Object.values(r).some(e=>{let{allowed:t}=e;return t}))},[f]),refetch:m}}])},884288,e=>{"use strict";var t=e.i(191788),r=e.i(511667),n=e.i(21557),a=e.i(974261),o=e.i(220303);let i=e=>void 0===e?void 0:e||null,s=e=>({position:e.position,isContact:"yes"===e.isContact,modules:e.modules,locationIds:e.location??void 0}),l=e=>({nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,invoiceThreshold:i(e.invoiceThreshold),quoteThreshold:i(e.quoteThreshold)});e.s(["f",0,function(){let{failurePrefix:e=""}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{show:i}=(0,n.f)(),c=t=>{i({content:`${e}${t instanceof o.Q&&t.status<500?t.message:"The user could not be saved"}`,severity:t instanceof o.Q&&403===t.status?"warning":"error"})},[d]=(0,r.f)("/user",{queryKey:"user-add",method:"POST",baseUrl:a.M,onError:c}),[u]=(0,r.f)("/user/:userId",{queryKey:"user-edit",method:"PUT",baseUrl:a.M,onError:c}),m=(0,t.useCallback)(async e=>!!await d({body:e}),[d]),h=(0,t.useCallback)(async(e,t)=>!!await u({pathParams:{userId:e},body:t}),[u]),f=(0,t.useCallback)(e=>e.id?h(e.id,{...l(e),status:e.accountUserId?void 0:e.status,...e.accountUserId&&{link:{...s(e),id:e.accountUserId,role:e.role?.value,status:e.status}}}):m({...l(e),...s(e),accountId:e.accountId,role:e.role?.value||"user",status:e.status||"active"}),[m,h]);return{addUser:m,editUser:h,saveUser:f}}],884288)},741850,(e,t,r)=>{"use strict";var n=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var a=n(e.r(421506)),o=e.r(391398);r.default=(0,a.default)((0,o.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"}),"Language")},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},658524,524057,255419,e=>{"use strict";var t=e.i(539117);e.s(["f",()=>t.f],658524);var r=e.i(231637);e.s(["f",()=>r.f],524057),e.s(["f",0,{disabled:!1}],255419)}]);