(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,600744,631635,444158,300052,793391,284699,e=>{"use strict";var t=e.i(391398),a=e.i(810142),i=e.i(280445),n=e.i(755548),r=e.i(76381),l=e.i(322135),o=e.i(587369),s=e.i(451221);let u=(0,i.f)(n.f)({"& .MuiSvgIcon-root":{fontSize:20}}),d=e=>{let{label:a,icon:i,loading:d=!1,disabled:c,startIcon:f,children:m,...p}=e,h=(0,s.f)(),v=(0,o.f)(h.breakpoints.down("sm")),g=(0,t.jsx)(r.f,{size:20,color:"secondary"}),y=c||d;if(!v)return(0,t.jsx)(n.f,{...p,disabled:y,startIcon:d?void 0:f,children:d?g:m??a});let $=(0,t.jsx)(u,{...p,disabled:y,"aria-label":a,children:d?g:i});return y?$:(0,t.jsx)(l.f,{title:a,children:$})};e.s(["f",0,d],631635);let c=(0,i.f)(d)(e=>{let{theme:t}=e;return{backgroundColor:t.palette.common.white,color:t.palette.primary.main,borderColor:t.palette.primary.main,"&:hover":{backgroundColor:t.palette.common.white,borderColor:t.palette.primary.dark,color:t.palette.primary.dark}}}),f=(0,i.f)("span")({opacity:.75,marginLeft:"0.35em",fontWeight:"inherit"});e.s(["f",0,e=>{let{count:i,disabled:n,onClick:r}=e,l=null!=i;return(0,t.jsxs)(c,{variant:"outlined",label:l?`Columns \xb7 ${i}`:"Columns",icon:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(a.default,{}),l&&(0,t.jsx)(f,{children:i})]}),startIcon:(0,t.jsx)(a.default,{}),disabled:n,onClick:r,children:["Columns",l&&(0,t.jsxs)(f,{children:["· ",i]})]})}],600744);let m=(0,i.f)("div")(e=>{let{theme:t}=e;return{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:t.spacing(2),width:"100%","& > :not(:first-child)":{marginLeft:"auto"}}});e.s(["f",0,m],444158);var p=e.i(724128);e.s(["f",0,e=>{let{onClick:a}=e;return(0,t.jsx)(d,{variant:"contained",label:"Filters",icon:(0,t.jsx)(p.default,{}),startIcon:(0,t.jsx)(p.default,{}),onClick:a})}],300052);var h=e.i(49077);e.s(["f",0,e=>{let{label:a,onClick:i}=e;return(0,t.jsx)(d,{variant:"contained",color:"secondary",label:a,icon:(0,t.jsx)(h.default,{}),onClick:i})}],793391);var v=e.i(191788),g=e.i(10945);let y=[];var $=e.i(21557),I=e.i(432171),w=e.i(594301),_=e.i(569373),b=e.i(881128),x=e.i(52796),C=e.i(25246),j=e.i(159080);let A=j.f`
  query GetCustomFieldsForTable(
    $accountId: Int!
    $dataOwner: String!
    $limit: Int = 200
    $optionsLimit: Int = 200
  ) {
    fields: CustomItemDefinition(
      where: {
        accountId: { _eq: $accountId }
        kind: { _eq: "field" }
        status: { _eq: "active" }
        dataOwner: { _eq: $dataOwner }
        audiences: { audience: { _eq: "admin" } }
      }
      order_by: { name: asc }
      limit: $limit
    ) {
      id
      name
      internalName
      fieldSubtype
      options(order_by: { ordinal: asc }, limit: $optionsLimit) {
        label
        value
      }
    }
  }
`,q=j.f`
  query GetCustomFieldValuesForRows(
    $accountId: Int!
    $dataOwner: String!
    $rowIds: [Int!]!
    $definitionIds: [Int!]!
    $limit: Int!
  ) {
    values: CustomFieldValue(
      limit: $limit
      where: {
        accountId: { _eq: $accountId }
        dataOwnerType: { _eq: $dataOwner }
        dataOwnerId: { _in: $rowIds }
        definitionId: { _in: $definitionIds }
      }
    ) {
      definitionId
      dataOwnerId
      value
    }
  }
`,k=x.I,S=["actions"],M=new Set;e.s(["f",0,e=>{let{stateKey:t,columns:a,defaultFields:i,lockedFields:n=S,hiddenFields:r=M,customFields:l}=e,[o,s]=(0,v.useState)(!1),u=(0,$.f)(),{definitions:d,columns:c,truncated:f}=(e=>{let{dataOwner:t,skip:a}=e,{user:i}=(0,w.f)(),{data:n,loading:r}=(0,I.t)(A,{variables:{accountId:i?.accountId,dataOwner:t,limit:200,optionsLimit:200},skip:a||!i?.accountId});return(0,v.useMemo)(()=>{let e=(n?.fields??[]).slice().sort((e,t)=>(e.internalName||e.name).localeCompare(t.internalName||t.name,void 0,{sensitivity:"base"})),t=e.map(e=>({field:(0,x.a)(e.id),headerName:e.internalName||e.name,width:160,sortable:!1})),a=t.map(e=>({value:e.field,label:e.headerName||"",width:e.width||160}));return{definitions:e,columns:t,options:a,loading:r,truncated:(n?.fields?.length??0)>=200}},[n,r])})({dataOwner:l.dataOwner,skip:l.skip}),{visibleColumns:m,pickerOptions:p,selectedOptions:h,applySelection:j,canPersist:O,isCustomized:L,visibleCount:U}=(e=>{let{stateKey:t,catalog:a,defaultFields:i,lockedFields:n=y}=e,r=!!t,[l,o,s]=(0,g.f)({key:t?`table-columns-${t}`:"table-columns-inactive",initialValue:{fields:i},storageType:r?"network":"state"}),u=!r||s,d=Array.isArray(l?.fields)&&l.fields.every(e=>"string"==typeof e)?l.fields:i,{visibleColumns:c,selectedOptions:f,pickerOptions:m,visibleCount:p,isCustomized:h}=(0,v.useMemo)(()=>{let e=new Set(n),t=new Set(d),r=a.filter(a=>e.has(a.field)||t.has(a.field)),l=e=>({value:e.field,label:e.headerName||"",width:e.width||100}),o=a.filter(t=>!e.has(t.field)),s=o.filter(e=>t.has(e.field)),u=new Set(i),c=d.length!==i.length||d.some(e=>!u.has(e));return{visibleColumns:r,selectedOptions:s.map(l),pickerOptions:o.map(l),visibleCount:s.length,isCustomized:c}},[a,d,i,n]);return{visibleColumns:c,pickerOptions:m,selectedOptions:f,applySelection:(0,v.useCallback)(e=>{if(!u)return;let t=new Set(a.map(e=>e.field));o({fields:[...d.filter(e=>!t.has(e)),...e.map(e=>e.value)]})},[u,a,d,o]),canPersist:u,isCustomized:h,visibleCount:p}})({stateKey:t,catalog:(0,v.useMemo)(()=>{let e=a.filter(e=>!r.has(e.field));return[...e.filter(e=>!n.includes(e.field)),...c,...e.filter(e=>n.includes(e.field))]},[a,c,r,n]),defaultFields:i,lockedFields:n}),F=(0,v.useMemo)(()=>m.map(e=>e.field),[m]),{columns:T,error:z}=(e=>{let{dataOwner:t,definitions:a,rowIds:i,visibleFields:n,ownerIdsByRow:r,skip:l}=e,{user:o}=(0,w.f)(),s=(0,b.f)(),u=(0,v.useMemo)(()=>{let e=new Set(n.filter(k));return a.filter(t=>e.has((0,x.a)(t.id)))},[a,n]),{data:d,loading:c,error:f}=(0,I.t)(q,{fetchPolicy:"cache-and-network",variables:{accountId:o?.accountId,dataOwner:t,rowIds:i,definitionIds:u.map(e=>e.id),limit:i.length*u.length},skip:l||!o?.accountId||0===u.length||0===i.length});return(0,v.useMemo)(()=>{let e=new Map((d?.values??[]).map(e=>[`${e.definitionId}:${e.dataOwnerId}`,e.value])),t=!d&&!f;return{columns:u.map(a=>{let i=(0,x.K)(a);return{field:(0,x.a)(a.id),headerName:a.internalName||a.name,width:160,sortable:!1,renderCell:n=>{let{row:l}=n;if(t||f)return"";let o=(r?r[l.id]??[]:[l.id]).map(t=>(0,_.r)(e.get(`${a.id}:${t}`),i,{currencySymbol:s})).filter(e=>e!==_.W);return o.length?1===o.length?o[0]:`${C.a}${C.B}${o.join(C.B)}`:_.W}}}),loading:c,error:f}},[u,d,c,f,s,r])})({...l,definitions:d,visibleFields:F});(0,v.useEffect)(()=>{z&&u.show({content:"Custom field values could not be loaded",severity:"error"})},[z,u]);let N=(0,v.useMemo)(()=>{let e=new Map(T.map(e=>[e.field,e.renderCell]));return m.map(t=>{let a=e.get(t.field);return a?{...t,renderCell:a}:t})},[m,T]),{nativeOptions:P,customFieldOptions:R}=(0,v.useMemo)(()=>({nativeOptions:p.filter(e=>!k(e.value)),customFieldOptions:p.filter(e=>k(e.value))}),[p]);return{gridColumns:N,visibleFields:F,modalProps:{open:o,onClose:()=>s(!1),options:P,customFieldOptions:R,isCustomOption:k,value:h,onApply:j,notice:f&&R.length>0?"Showing the first 200 custom fields.":void 0},buttonProps:{count:L?U:null,disabled:!O,onClick:()=>s(!0)}}}],284699)},772937,e=>{"use strict";var t=e.i(391398),a=e.i(821627),i=e.i(849091),n=e.i(717803),r=e.i(605224),l=e.i(477882),o=e.i(886779),s=e.i(356119),u=e.i(706692),d=e.i(393172),c=e.i(586741),f=e.i(191788),m=e.i(280445),p=e.i(824451),h=e.i(917563),v=e.i(345837);let g=(0,f.createContext)({selectAll:!1,onToggleSelectAll:()=>{}}),y=e=>{let{children:a,...r}=e,{selectAll:o,onToggleSelectAll:s}=(0,f.useContext)(g);return(0,t.jsxs)(l.f,{...r,children:[(0,t.jsx)(h.f,{onMouseDown:e=>e.preventDefault(),pl:"25px",py:1,children:(0,t.jsx)(v.f,{label:"Select all",control:(0,t.jsx)(i.f,{color:"secondary",checked:o,onClick:e=>{e.preventDefault(),s()},style:{height:10,marginRight:8}})})}),(0,t.jsx)(n.f,{}),a]})},$="__customFieldsGroup__",I={value:$,label:"Custom fields",width:0},w=(0,m.f)(l.f)(e=>{let{theme:t,isScreen600pxOrLess:a}=e;return{maxWidth:"100vw",minWidth:a?"100%":500,position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",padding:`${t.spacing(2)} !important`}});e.s(["f",0,e=>{let{open:l,onClose:m,options:h,customFieldOptions:v=[],isCustomOption:_,value:b,onApply:x,notice:C}=e,j=(0,u.f)("(max-width: 600px)"),[A,q]=(0,f.useState)([]),[k,S]=(0,f.useState)(!1),[M,O]=(0,f.useState)(!1),[L,U]=(0,f.useState)(""),F=(0,f.useMemo)(()=>{if(_)return _;let e=new Set(v.map(e=>e.value));return t=>e.has(t)},[v,_]),T=(0,f.useCallback)(e=>h.length>0&&h.every(t=>e.some(e=>e.value===t.value)),[h]),z=(0,f.useMemo)(()=>v.length>0?[...h,I,...v]:h,[h,v]),N=(0,f.useCallback)(e=>{if(e.value===$)return!1;let t=L.trim().toLowerCase();return""!==t?e.label.toLowerCase().includes(t):M||!F(e.value)},[L,M,F]),P=(0,f.useMemo)(()=>A.filter(e=>F(e.value)),[A,F]),R=v.length>0&&v.every(e=>A.some(t=>t.value===e.value)),B=(0,f.useCallback)(()=>{q(e=>{let t=e.filter(e=>!h.some(t=>t.value===e.value));return k?t:[...h,...t]}),S(!k)},[k,h]),G=(0,f.useMemo)(()=>({selectAll:k,onToggleSelectAll:B}),[k,B]),D=(0,f.useRef)(!1),E=(0,f.useRef)(new Set);return(0,f.useEffect)(()=>{if(!l){D.current=!1,U(""),O(!1);return}D.current||(D.current=!0,E.current=new Set([...z.filter(e=>e.value!==$&&!F(e.value)),...b].map(e=>e.value)),q(b),S(T(b)))},[b,l,T,z,F]),(0,f.useEffect)(()=>{if(!l||!D.current)return;let e=E.current,t=b.filter(t=>!e.has(t.value));t.length&&(t.forEach(t=>e.add(t.value)),q(e=>[...e,...t.filter(t=>!e.some(e=>e.value===t.value))]))},[l,b]),(0,f.useEffect)(()=>{l&&D.current&&z.filter(N).forEach(e=>E.current.add(e.value))},[l,z,N]),(0,t.jsx)(r.f,{open:l,onClose:m,children:(0,t.jsxs)(w,{isScreen600pxOrLess:j,children:[(0,t.jsx)(s.f,{variant:"h6",component:"h2",children:"Columns"}),(0,t.jsx)(s.f,{variant:"body2",sx:{fontSize:12,color:"text.secondary",mt:1},children:"Select the columns you would like to see in the table."}),C&&(0,t.jsx)(s.f,{variant:"caption",sx:{display:"block",color:"text.secondary",mt:.5},children:C}),(0,t.jsx)(n.f,{sx:{mt:2}}),(0,t.jsx)(g.Provider,{value:G,children:(0,t.jsx)(p.f,{multiple:!0,disableCloseOnSelect:!0,label:"Columns",variant:"standard",color:"secondary",options:z,value:A,onInputChange:(e,t)=>U(t),filterOptions:(e,t)=>{let a=t.inputValue.trim().toLowerCase(),i=e=>e.label.toLowerCase().includes(a),n=e.filter(e=>!F(e.value)&&e.value!==$),r=e.filter(e=>F(e.value)),l=n.filter(i);if(0===v.length)return l;if(""!==a){let e=r.filter(i);return e.length>0?[...l,I,...e]:l}return M?[...n,I,...r]:[...n,I]},onChange:(e,t,a)=>{"selectOption"===a&&t.some(e=>e.value===$)?O(e=>!e):(S(T(t)),q(t))},renderOption:(e,a)=>a.value===$?(0,t.jsxs)("li",{...e,"aria-label":`Custom fields, ${M?"expanded":"collapsed"}`,onMouseDown:e=>e.preventDefault(),onClick:e=>{e.preventDefault(),e.stopPropagation(),O(e=>!e)},children:[(0,t.jsx)(i.f,{color:"secondary",checked:R,indeterminate:P.length>0&&!R,onClick:e=>{e.preventDefault(),e.stopPropagation(),q(e=>{if(v.every(t=>e.some(e=>e.value===t.value))){let t=new Set(v.map(e=>e.value));return e.filter(e=>!t.has(e.value))}let t=v.filter(t=>!e.some(e=>e.value===t.value));return[...e,...t]})},style:{height:10,marginRight:8}}),(0,t.jsx)("span",{style:{flexGrow:1},children:a.label}),M?(0,t.jsx)(c.default,{fontSize:"small"}):(0,t.jsx)(d.default,{fontSize:"small"})]}):(0,t.jsxs)("li",{...e,style:F(a.value)?{paddingLeft:32}:void 0,children:[(0,t.jsx)(i.f,{color:"secondary",checked:A.some(e=>e.value===a.value),style:{height:10,marginRight:8}}),a.label]}),sx:{mt:1,mb:1},PaperComponent:y})}),(0,t.jsxs)(o.f,{direction:"row",justifyContent:"flex-end",gap:2,mt:2,children:[(0,t.jsx)(a.f,{variant:"contained",color:"danger",onClick:m,children:"Cancel"}),(0,t.jsx)(a.f,{variant:"contained",color:"secondary",onClick:()=>{x(A),m()},children:"Apply"})]})]})})}],772937)},60450,e=>{"use strict";var t=e.i(391398),a=e.i(28980),i=e.i(631635);e.s(["f",0,e=>{let{label:n="Export",loading:r,onClick:l}=e;return(0,t.jsx)(i.f,{variant:"contained",color:"success",label:n,icon:(0,t.jsx)(a.default,{}),startIcon:(0,t.jsx)("img",{src:"/static/icons/csv.svg",alt:"",width:20,height:20}),loading:r,onClick:l})}])},413452,e=>{"use strict";e.s(["f",0,function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t=>!0===e[t]}])},668056,247300,e=>{"use strict";let t=e=>e?.value??null;e.s(["_",0,t,"o",0,e=>Array.isArray(e)?e.map(t):null],668056);let a=e=>{if(void 0===e)return;let t=Array.isArray(e)?e[0]:e;return"string"==typeof t?t:""};e.s(["f",0,(e,t,i)=>{let n=a(i.show),r=a(i.tileName);return[e,t,void 0!==n&&`show:${encodeURIComponent(n)}`,void 0!==r&&`tile:${encodeURIComponent(r)}`].filter(Boolean).join("-")}],247300)},284661,e=>{"use strict";var t=e.i(159080);let a=t.f`
  fragment AccountFields on Account {
    id
    type
    name
    status
    vatId
  }
`;e.s(["f",0,a])},39059,e=>{"use strict";var t=e.i(159080);let a=t.f`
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
`,i=t.f`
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
`,r=t.f`
  query getAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      meta
    }
  }
`,l=t.f`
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
`,s=t.f`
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
`,u=t.f`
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
`;e.s(["u",0,u,"q",0,r,"_",0,o,"x",0,i,"k",0,a,"f",0,l,"l",0,s,"V",0,n])},52796,25246,e=>{"use strict";let t="customField_",a=e=>e.startsWith(t);e.s(["a",0,e=>`${t}${e}`,"$",0,e=>{if(!a(e))return null;let i=e.slice(t.length);if(!/^\d+$/.test(i))return null;let n=Number(i);return n>0?n:null},"K",0,e=>({id:e.id,name:e.name,helpText:null,fieldSubtype:e.fieldSubtype??null,dataOwner:null,required:!1,defaultValue:null,config:null,options:(e.options??[]).map(e=>({...e,active:!0}))}),"I",0,a],52796);let i="Multiple",n=e=>null==e?[]:Array.isArray(e)?[...e]:[e];e.s(["R",0,"-","a",0,i,"B",0," / ","$",0,(e,t)=>{let a=n(e);if(!a.length)return"-";let r=[...new Set(a.map(e=>null==e?"-":t(e)))],[l]=r;return 1===r.length&&void 0!==l?l:[i,...r].join(" / ")},"j",0,e=>"object"==typeof e&&null!==e&&Array.isArray(e.__multiOwner),"L",0,n],25246)},48534,e=>{"use strict";e.i(350461);var t=e.i(911383);let a={content:"Job report custom fields could not be loaded",severity:"warning"},i={content:"Some photos could not be added to the job report",severity:"warning"},n=async e=>{let{jobId:n,showSnackbar:r}=e,l=await (0,t.g)("/pdf/job-report/create",{job:{id:n}},{timeoutMs:18e4}),o=`https://cleverly-staging-media.s3.eu-west-2.amazonaws.com/${l.key}`;return l.customFieldsLeftOut&&r(a),(0,t.G)(l)&&r(i),{blob:l,link:o}};e.s(["u",0,a,"q",0,{content:"Error downloading job report",severity:"error"},"a",0,i,"k",0,n])},724128,(e,t,a)=>{"use strict";var i=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=i(e.r(421506)),r=e.r(391398);a.default=(0,n.default)((0,r.jsx)("path",{d:"M4.25 5.61C6.57 8.59 10 13 10 13v5c0 1.1.9 2 2 2s2-.9 2-2v-5s3.43-4.41 5.75-7.39c.51-.66.04-1.61-.8-1.61H5.04c-.83 0-1.3.95-.79 1.61"}),"FilterAltRounded")},586741,(e,t,a)=>{"use strict";var i=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=i(e.r(421506)),r=e.r(391398);a.default=(0,n.default)((0,r.jsx)("path",{d:"M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"}),"KeyboardArrowUp")},810142,(e,t,a)=>{"use strict";var i=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=i(e.r(421506)),r=e.r(391398);a.default=(0,n.default)((0,r.jsx)("path",{d:"M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"}),"StorageOutlined")},717803,e=>{"use strict";var t=e.i(986351);e.s(["f",()=>t.f])}]);