(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,136087,(e,t,r)=>{let a="/dashboard/customers/manage";(window.__NEXT_P=window.__NEXT_P||[]).push([a,()=>e.r(668943)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([a])})},824451,e=>{"use strict";var t=e.i(391398),r=e.i(800884),a=e.i(76381),i=e.i(515523),n=e.i(652148),s=e.i(191788);e.s(["f",0,e=>{let{color:l,variant:o,label:u,placeholder:c,error:d,helperText:f,size:m,loading:y,onSearchChange:h,onAddNew:$,textFieldProps:p={},disableClearable:v,onChange:b,onInputChange:g,..._}=e,[q,I]=(0,s.useState)(""),x=(0,s.useRef)("input");return(0,s.useEffect)(()=>{if(!h)return;if("reset"===x.current||"clear"===x.current)return void h(q.trim(),x.current);let e=setTimeout(()=>{h(q.trim(),x.current)},500);return()=>clearTimeout(e)},[q,h]),(0,t.jsx)(i.f,{disableClearable:v,getOptionKey:e=>"string"==typeof e?e:e?.value?.toString?.(),getOptionLabel:e=>"string"==typeof e?e:e?.label||"",isOptionEqualToValue:(e,t)=>e.value===t.value,loading:y,filterOptions:(e,t)=>{let r=t.inputValue.trim(),a=e.filter(e=>("string"==typeof e?e:e?.label||"").toLowerCase().includes(r.toLowerCase()));return $&&""!==r&&(a.some(e=>("string"==typeof e?e:e?.label||"").toLowerCase()===r.toLowerCase())||a.unshift({value:r,label:`Add '${r}'`,isAddNew:!0})),a},onInputChange:(e,t,r)=>{x.current=r,I(t),g?.(e,t,r)},onChange:async(e,t,r)=>{if(t&&"object"==typeof t&&!Array.isArray(t)&&"isAddNew"in t&&t.isAddNew&&$){let a=t.value,i=await $(a);if(!i)return;b?.(e,i,r),I("");return}b?.(e,t,r)},renderTags:(e,a)=>e.map((e,i)=>(0,t.jsx)(r.f,{size:"small",label:e.label,...a({index:i})})),renderOption:(e,r,a)=>{let i=q||"",n="string"==typeof r?r:r?.label||"";if("object"==typeof r&&"isAddNew"in r&&r.isAddNew)return(0,t.jsx)("li",{...e,children:(0,t.jsx)("span",{children:n})});let s=((e,t)=>{let r=t?.trim()||"";if(!r||!e||r.length<3)return e;let a=[],i=r.toLowerCase(),n=e.toLowerCase(),s=0,l=n.indexOf(i);for(;-1!==l;)l>s&&a.push({text:e.substring(s,l),highlight:!1}),a.push({text:e.substring(l,l+r.length),highlight:!0}),s=l+r.length,l=n.indexOf(i,s);return s<e.length&&a.push({text:e.substring(s),highlight:!1}),a})(n,i);return(0,t.jsx)("li",{...e,children:Array.isArray(s)?(0,t.jsx)("span",{children:s.map((e,r)=>e.highlight?(0,t.jsx)("strong",{children:e.text},r):(0,t.jsx)("span",{children:e.text},r))}):n})},renderInput:e=>(0,t.jsx)(n.f,{label:u,placeholder:c,color:l,variant:o,error:d,helperText:f,...e,...p,inputProps:{...e.inputProps,...p.inputProps||{}},InputLabelProps:{...e.InputLabelProps,...p.InputLabelProps||{}},InputProps:{...e.InputProps,...p.InputProps||{},endAdornment:(0,t.jsxs)(t.Fragment,{children:[y?(0,t.jsx)(a.f,{color:"inherit",size:20}):null,p.InputProps?.endAdornment,e.InputProps.endAdornment]})}}),..._})}])},185242,e=>{"use strict";var t=e.i(191788),r=e.i(190077),a=e.i(631328),i=e.i(105118),n=e.i(3878);e.s(["f",0,function(e,s){let{queryKey:l,method:o="GET",headers:u,body:c,params:d,pathParams:f,baseUrl:m,skip:y=!1,pollInterval:h,stopPollingOnError:$=!0,onCompleted:p,onError:v}=s,b=(0,n.r)(),g=(0,t.useRef)(null),_=(0,t.useRef)(!0),{fetchQuery:q,unregisterQuery:I,registerQuery:x}=b,w=(0,t.useMemo)(()=>(0,r.f)(),[]),[S,C]=(0,t.useState)(void 0),[j,A]=(0,t.useState)(null),[T,k]=(0,t.useState)(!1),[F,L]=(0,t.useState)(0),U=(0,a.s)(y),G=(0,a.s)(c),M=(0,a.s)(d),P=(0,a.s)(f),E=(0,a.s)(F),N=(0,t.useRef)(0),O=(0,t.useRef)(null),V=(0,t.useRef)(p),R=(0,t.useRef)(v);(0,t.useEffect)(()=>{V.current=p,R.current=v});let z=(0,t.useCallback)(async()=>{g.current?.abort();let t=new AbortController;g.current=t,A(null),k(!0);let r=++N.current,a=!1;try{let a=await q(e,{baseUrl:m,method:o,headers:u,body:c,params:d,pathParams:f,signal:t.signal});r===N.current&&(C(a),V.current?.(a))}catch(i){if(i instanceof Error&&"AbortError"===i.name){a=!0,g.current===t&&k(!1);return}let e=i instanceof Error?i:Error("An unknown error occurred");r===N.current&&(A(e),R.current?.(e))}finally{a||r!==N.current||k(!1)}},[m,c,q,u,o,d,f,e]),W=(0,t.useRef)(z);(0,t.useEffect)(()=>{W.current=z}),(0,t.useEffect)(()=>(x(l,w,()=>L(e=>e+1),o),()=>{I(l,w)}),[w,o,l,x,I]),(0,t.useEffect)(()=>{if(O.current&&(clearTimeout(O.current),O.current=null,_.current=!1),y){U!==y&&(g.current?.abort(),k(!1));return}!_.current&&(0,i.f)(G,c)&&(0,i.f)(M,d)&&(0,i.f)(P,f)&&E===F&&U===y||(z(),_.current=!1)},[c,z,d,f,G,M,P,E,U,F,y]),(0,t.useEffect)(()=>()=>{O.current=setTimeout(()=>{O.current=null,g.current?.abort()}),_.current=!0},[]);let X=!!(h&&h>0&&!y&&!($&&j));return(0,t.useEffect)(()=>{if(!X)return;let e=setInterval(()=>{W.current()},h);return()=>{clearInterval(e)}},[X,h]),{data:S,error:j,isLoading:T,isError:!!j,refetch:()=>L(e=>e+1)}}])},851123,e=>{"use strict";var t=e.i(159080);let r=t.f`
  query GetComplianceCategoriesForSelect(
    $q: String
    $type: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: Taxonomy(
      where: { type: { _eq: $type }, status: { _eq: "active" }, name: { _ilike: $q } }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,a=t.f`
  query GetSublocationsForSelect($locationId: Int, $q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Sublocation(
      where: { name: { _ilike: $q }, locationId: { _eq: $locationId }, active: { _eq: true } }
      limit: $limit
      offset: $offset
      order_by: { createdAt: desc }
    ) {
      value: id
      label: name
    }
  }
`,i=t.f`
  query GetSublocationsForSelectMultipleLocation(
    $locationIds: [Int]
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: Sublocation(
      where: { name: { _ilike: $q }, locationId: { _in: $locationIds }, active: { _eq: true } }
      limit: $limit
      offset: $offset
      order_by: { createdAt: desc }
    ) {
      value: id
      label: name
    }
  }
`,n=t.f`
  query GetAssetsCategoryForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: {
        type: { _eq: "assetCategory" }
        isGroup: { _eq: false }
        status: { _eq: "active" }
        name: { _ilike: $q }
      }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      label: name
      value: id
    }
  }
`,s=t.f`
  query GetAssetsCategoryWithWhere($where: Taxonomy_bool_exp, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(where: $where, limit: $limit, offset: $offset, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,l=t.f`
  query GetAssetsForSelect(
    $locationId: Int
    $sublocationId: Int
    $categoryId: Int
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: Asset(
      where: {
        categoryId: { _eq: $categoryId }
        locationId: { _eq: $locationId }
        sublocationId: { _eq: $sublocationId }
        name: { _ilike: $q }
      }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      label: name
      value: id
    }
  }
`,o=t.f`
  query GetAdminCompliancesForSelect(
    $q: String
    $type: String = "complianceCategory"
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: Compliance(
      where: {
        name: { _ilike: $q }
        locationId: { _is_null: true }
        supplierId: { _is_null: true }
        status: { _eq: "active" }
        type: { _eq: "admin" }
        ComplianceCategory: { type: { _eq: $type } }
      }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: name
      category: ComplianceCategory {
        value: id
        label: name
      }
    }
  }
`,u=t.f`
  query GetUsersForSelect($accountId: Int, $q: String, $limit: Int = 50, $offset: Int = 0) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: {
          accountId: { _eq: $accountId }
          isContact: { _eq: true }
          status: { _eq: "active" }
        }
        fullName: { _ilike: $q }
      }
      order_by: { nameFirst: asc }
      limit: $limit
      offset: $offset
    ) {
      label: fullName
      value: id
    }
  }
`;t.f`
  query GetUsersForSelectMultiple(
    $accountIds: [Int]
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: {
          accountId: { _in: $accountIds }
          isContact: { _eq: true }
          status: { _eq: "active" }
        }
        fullName: { _ilike: $q }
      }
      order_by: { nameFirst: asc }
      limit: $limit
      offset: $offset
    ) {
      label: fullName
      value: id
    }
  }
`;let c=t.f`
  query GetCounterpartyUsersForSendTo(
    $accountType: String!
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        meta: { _contains: { notificationSettings: { email: true } } }
        Account_Users: {
          status: { _eq: "active" }
          isContact: { _eq: true }
          Account: { type: { _eq: $accountType }, status: { _eq: "active" } }
        }
        _or: [
          { fullName: { _ilike: $q } }
          { nameFirst: { _ilike: $q } }
          { nameLast: { _ilike: $q } }
          { email: { _ilike: $q } }
        ]
      }
      order_by: { nameFirst: asc }
      limit: $limit
      offset: $offset
    ) {
      label: fullName
      value: id
      email
    }
  }
`;t.f`
  query GetTenantsForSelect($q: String, $locationId: Int, $limit: Int = 50, $offset: Int = 0) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: { Account: { type: { _eq: "tenant" } }, status: { _eq: "active" } }
        TenantBookings: { locationId: { _eq: $locationId } }
        fullName: { _ilike: $q }
      }
      limit: $limit
      offset: $offset
      order_by: { nameFirst: asc }
    ) {
      label: fullName
      value: id
    }
  }
`;let d=t.f`
  query GetTenantsForSelectMultiple(
    $q: String
    $locationIds: [Int]
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: { Account: { type: { _eq: "tenant" } }, status: { _eq: "active" } }
        TenantBookings: { locationId: { _in: $locationIds } }
        fullName: { _ilike: $q }
      }
      limit: $limit
      offset: $offset
      order_by: { nameFirst: asc }
    ) {
      label: fullName
      value: id
    }
  }
`,f=t.f`
  query GetAccountsForSelect($where: Account_bool_exp, $limit: Int = 50, $offset: Int = 0) {
    items: Account(where: $where, limit: $limit, offset: $offset, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,m=t.f`
  query GetAccountsForSendTo($where: Account_bool_exp, $limit: Int = 50, $offset: Int = 0) {
    items: Account(where: $where, limit: $limit, offset: $offset, order_by: { name: asc }) {
      label: name
      value: id
      usersMeta: Account_Users_aggregate(
        where: {
          status: { _eq: "active" }
          User: { meta: { _contains: { notificationSettings: { email: true } } } }
        }
      ) {
        aggregate {
          count
        }
      }
    }
  }
`,y=t.f`
  query GetLocationsForSelect($q: String, $customerId: Int, $limit: Int = 50, $offset: Int = 0) {
    items: Location(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        Account_Locations: { accountId: { _eq: $customerId } }
      }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
      registeredAddress: Addresses(
        where: { entity: { _eq: "Location" }, registered: { _eq: true } }
      ) {
        address: Address {
          id
          addressLine1
          addressLine2
          addressLine3
          county
          country: Country {
            name
          }
          postCode
          city
        }
      }
    }
  }
`,h=t.f`
  query GetLocationsForCustomerUserForSelect(
    $q: String
    $customerId: Int
    $customerUserId: Int
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: Location(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        _or: [
          {
            Account_Locations: {
              accountId: { _eq: $customerId }
              Account: {
                type: { _eq: "customer" }
                Account_Users: { role: { _neq: "user" }, userId: { _eq: $customerUserId } }
              }
            }
          }
          {
            Account_Locations: {
              accountId: { _eq: $customerId }
              Account: {
                type: { _eq: "customer" }
                Account_Users: { role: { _eq: "user" }, userId: { _eq: $customerUserId } }
              }
              User_Account_Locations: {
                Account_User: { userId: { _eq: $customerUserId }, accountId: { _eq: $customerId } }
              }
            }
          }
        ]
      }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
      registeredAddress: Addresses(
        where: { entity: { _eq: "Location" }, registered: { _eq: true } }
      ) {
        address: Address {
          id
          addressLine1
          addressLine2
          addressLine3
          county
          country: Country {
            name
          }
          postCode
          city
        }
      }
    }
  }
`,$=t.f`
  query GetPostCodeAreasForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: PostcodeArea(where: { name: { _ilike: $q } }, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,p=t.f`
  query GetAddressesForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Address(
      where: {
        _or: [{ name: { _ilike: $q } }, { addressLine1: { _ilike: $q } }, { city: { _ilike: $q } }]
      }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      value: id
      name
      addressLine1
      city
    }
  }
`,v=t.f`
  query GetIssueTypesForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: { type: { _eq: "issueType" }, name: { _ilike: $q } }
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: name
    }
  }
`,b=t.f`
  query GetShortJobDescriptionForSelect(
    $q: String
    $limit: Int = 50
    $offset: Int = 0
    $orderBy: [Taxonomy_order_by!]
  ) {
    items: Taxonomy(
      where: { type: { _eq: "jobTags" }, status: { _eq: "active" }, name: { _ilike: $q } }
      order_by: $orderBy
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,g=t.f`
  query GetQuoteSummaryForSelect(
    $q: String
    $limit: Int = 50
    $offset: Int = 0
    $orderBy: [Taxonomy_order_by!]
  ) {
    items: Taxonomy(
      where: { type: { _eq: "quoteSummary" }, status: { _eq: "active" }, name: { _ilike: $q } }
      order_by: $orderBy
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,_=t.f`
  query GetServicesForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Service(
      where: { name: { _ilike: $q }, status: { _eq: "active" } }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      label: name
      value: id
    }
  }
`,q=t.f`
  query GetCostCategoriesForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: { type: { _eq: "costCategory" }, status: { _eq: "active" }, name: { _ilike: $q } }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,I=t.f`
  query GetTaxonomyChildrenForSelect(
    $q: String
    $parentId: Int!
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: Taxonomy(
      where: { status: { _eq: "active" }, name: { _ilike: $q }, parentId: { _eq: $parentId } }
      order_by: { id: desc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,x=t.f`
  query GetClientTypesForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: {
        type: { _eq: "clientType" }
        status: { _eq: "active" }
        name: { _ilike: $q }
        isGroup: { _eq: false }
      }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,w=t.f`
  query GetTaxonomyForSelect(
    $where: Taxonomy_bool_exp
    $limit: Int
    $offset: Int
    $orderBy: Taxonomy_order_by!
    $includeMeta: Boolean! = false
  ) {
    items: Taxonomy(where: $where, limit: $limit, offset: $offset, order_by: [$orderBy]) {
      value: id
      label: name
      meta @include(if: $includeMeta)
    }
  }
`,S=t.f`
  query GetPropertiesForSelect($where: Location_bool_exp, $limit: Int, $offset: Int) {
    items: Location(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      label: name
      value: id
      access
      permitsRequired
      registeredAddress: Addresses(
        where: { entity: { _eq: "Location" }, registered: { _eq: true } }
      ) {
        address: Address {
          id
          addressLine1
          addressLine2
          addressLine3
          county
          country: Country {
            name
          }
          postCode
          city
        }
      }
    }
  }
`,C=t.f`
  query GetSlasForSelectNew($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    items: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      label: name
      value: id
    }
  }
`,j=t.f`
  query GetCompliancesCategoryParentForSelect($q: String, $limit: Int, $offset: Int) {
    items: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        type: { _eq: "complianceCategory" }
        isGroup: { _eq: false }
      }
      order_by: [{ id: desc }]
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: name
    }
  }
`,A=t.f`
  query GetCompliancesCategoryForSelect($q: String, $limit: Int, $offset: Int) {
    items: Compliance(
      where: { name: { _ilike: $q }, status: { _eq: "active" } }
      order_by: [{ id: desc }]
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: name
    }
  }
`,T=t.f`
  query GetActiveFormsForSelect($q: String!, $limit: Int = 50, $offset: Int = 0) {
    items: Form(
      where: { status: { _eq: true }, name: { _ilike: $q } }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,k=t.f`
  query GetAssignableTagsForSelect($q: String!, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        type: { _eq: "tags" }
        _not: {
          _or: [
            { clientMeta: { _contains: { isSystemTag: true } } }
            { clientMeta: { _has_key: "systemTagKey" } }
          ]
        }
      }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: name
      meta: clientMeta
    }
  }
`;e.s(["V",0,f,"M",0,m,"J",0,T,"c",0,p,"m",0,o,"_",0,n,"W",0,s,"B",0,l,"a",0,k,"v",0,x,"S",0,A,"Z",0,j,"X",0,r,"D",0,q,"Y",0,c,"g",0,v,"b",0,h,"h",0,y,"o",0,$,"j",0,S,"O",0,g,"d",0,_,"T",0,b,"U",0,C,"i",0,a,"e",0,i,"z",0,I,"A",0,w,"p",0,d,"P",0,u])},894842,e=>{"use strict";e.s(["f",0,e=>e&&!e.allowed?e.reason:void 0])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},284642,e=>{"use strict";var t=e.i(391398),r=e.i(813843),a=e.i(422411),i=e.i(356119),n=e.i(824451),s=e.i(191788),l=e.i(834862),o=e.i(886779);let u=e=>{let{control:r,...u}=e,{authStatus:c,tenantId:d,getXeroContacts:f}=(0,l.f)(),[m,y]=(0,s.useState)(!1),[h,$]=(0,s.useState)([]),[p,v]=(0,s.useState)(!1),b=(0,s.useRef)(null),g=(0,s.useRef)(0),_=(0,s.useCallback)(async e=>{if("authorized"!==c||b.current===e)return;b.current=e;let t=++g.current;y(!0);try{let r=await f(e);if(t!==g.current)return;if(!r){b.current=null;return}$(r.reduce((e,t)=>(t.contactID&&t.name&&e.push({label:t.name,value:t.contactID}),e),[]))}finally{t===g.current&&y(!1)}},[f,c]);(0,s.useEffect)(()=>{g.current+=1,b.current=null,$([]),y(!1)},[d]);let q=(0,s.useCallback)((e,t)=>{p&&"reset"!==t&&_(e)},[_,p]),I=(0,s.useCallback)(()=>{v(!0),_("")},[_]),x=(0,s.useCallback)(()=>{v(!1),b.current=null},[]);return(0,t.jsx)(a.e,{control:r,defaultValue:null,name:"xeroContact",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(n.f,{loading:m,variant:"standard",color:"secondary",label:"Xero contact",value:r,options:h,filterOptions:e=>e,onChange:(e,t)=>a(t),open:p,onOpen:I,onClose:x,onSearchChange:q,getOptionLabel:e=>"string"==typeof e?e:e?.label??"",renderOption:(e,r)=>(0,t.jsx)("li",{...e,children:(0,t.jsxs)(o.f,{children:[(0,t.jsx)(i.f,{variant:"body2",children:r.label}),(0,t.jsx)(i.f,{variant:"caption",color:"text.secondary",children:r.value})]})}),...u})}})};e.s(["f",0,e=>{let{displayXero:n=!1}=e,{control:s}=(0,a.M)();return n?(0,t.jsxs)(r.f,{width:"100%",spacing:1,children:[(0,t.jsx)(i.f,{variant:"h6",textAlign:"center",children:"Xero user sync"}),(0,t.jsx)(u,{control:s,variant:"standard"})]}):null}],284642)},251680,353807,863160,373889,955314,884750,114277,682e3,e=>{"use strict";var t=e.i(391398),r=e.i(813843),a=e.i(422411),i=e.i(164056),n=e.i(658524),s=e.i(159974),l=e.i(589200),o=e.i(524057),u=e.i(356119),c=e.i(207646),d=e.i(255419);e.s(["f",0,e=>{let{disabled:f=!1,refusal:m,emailDisabled:y=!1,emailRefusal:h}=e,{control:$,formState:{errors:p}}=(0,a.M)(),v=f?void 0:h;return(0,t.jsxs)(r.f,{width:"100%",spacing:1,children:[(0,t.jsx)(u.f,{variant:"h6",textAlign:"center",children:"Contact user"}),m&&(0,t.jsx)(u.f,{variant:"body2",color:"text.secondary",textAlign:"center",children:m}),(0,t.jsxs)(r.f,{direction:"row",spacing:2,children:[(0,t.jsx)(a.e,{name:"nameFirst",control:$,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"First name",value:r,onChange:a,disabled:f,error:!!p?.nameFirst,fullWidth:!0})}}),(0,t.jsx)(a.e,{name:"nameLast",control:$,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"Last name",value:r,onChange:a,disabled:f,error:!!p?.nameLast,fullWidth:!0})}})]}),(0,t.jsxs)(r.f,{direction:"row",spacing:2,children:[(0,t.jsx)(a.e,{name:"email",control:$,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"Email",type:"email",value:r,onChange:a,disabled:f||y,error:!!p?.email,helperText:v,FormHelperTextProps:d.f,fullWidth:!0})}}),(0,t.jsx)(a.e,{name:"phone",control:$,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"Mobile",value:r,onChange:a,disabled:f,error:!!p?.phone,fullWidth:!0})}})]}),(0,t.jsx)(a.e,{name:"statusUser",control:$,defaultValue:"active",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsxs)(l.f,{variant:"standard",color:"secondary",fullWidth:!0,disabled:f,children:[(0,t.jsx)(o.f,{children:"Status"}),(0,t.jsx)(n.f,{color:"secondary",value:r,onChange:a,error:!!p?.status,children:c.f.map(e=>(0,t.jsx)(s.f,{value:e.value,children:e.label},e.value))})]})}}),(0,t.jsx)(a.e,{name:"userId",control:$,defaultValue:null,render:e=>(0,t.jsx)("input",{type:"hidden",...e})}),(0,t.jsx)(a.e,{name:"contactUser",control:$,defaultValue:!0,render:e=>(0,t.jsx)("input",{type:"hidden",...e})})]})}],353807);var f=e.i(405167),m=e.i(498681);let y="Only your account manager can change this";e.s(["f",0,()=>{let{control:e,formState:{errors:h}}=(0,a.M)(),{can:$}=(0,m.f)(),p=$("linkedAccount.administer");return(0,t.jsxs)(r.f,{width:"100%",spacing:1,children:[(0,t.jsx)(u.f,{variant:"h6",textAlign:"center",children:"Company"}),(0,t.jsxs)(r.f,{direction:"row",spacing:2,children:[(0,t.jsx)(a.e,{name:"name",control:e,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"Name",value:r,onChange:a,error:!!h?.name,helperText:h?.name?.message,fullWidth:!0})}}),(0,t.jsx)(a.e,{name:"website",control:e,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"Website",value:r,onChange:a,error:!!h?.website,helperText:h?.website?.message,fullWidth:!0})}})]}),(0,t.jsxs)(r.f,{direction:"row",spacing:2,children:[(0,t.jsx)(a.e,{name:"companyNumber",control:e,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"Company number",value:r,onChange:a,error:!!h?.companyNumber,helperText:h?.companyNumber?.message,fullWidth:!0})}}),(0,t.jsx)(a.e,{name:"vatId",control:e,defaultValue:"",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(i.f,{variant:"standard",color:"secondary",label:"VAT ID",value:r,onChange:a,error:!!h?.vatId,helperText:h?.vatId?.message,fullWidth:!0})}})]}),(0,t.jsx)(a.e,{name:"status",control:e,defaultValue:"active",render:e=>{let{value:r,onChange:a}=e;return(0,t.jsxs)(l.f,{variant:"standard",color:"secondary",fullWidth:!0,disabled:!p,children:[(0,t.jsx)(o.f,{children:"Status"}),(0,t.jsx)(n.f,{value:r,onChange:a,error:!!h?.status,children:c.f.map(e=>(0,t.jsx)(s.f,{value:e.value,children:e.label},e.value))}),!p&&(0,t.jsx)(f.f,{...d.f,children:y})]})}})]})}],863160);var h=e.i(191788),$=e.i(877341),p=e.i(594301),v=e.i(824451),b=e.i(851123);let g={FormHelperTextProps:d.f};e.s(["f",0,e=>{let{type:i}=e,{user:n}=(0,p.f)(),{can:s}=(0,m.f)(),l=s("linkedAccount.administer"),[o,c]=(0,h.useState)(""),{control:d,formState:{errors:f},watch:_}=(0,a.M)(),[q,{loading:I,data:{items:x}={items:[]}}]=(0,$.f)(b.P,{variables:{q:""!==o?`%${o}%`:null,accountId:n?.adminId,limit:50,offset:0}}),w=_("account")||{};return w?.type==="superadmin"?null:(0,t.jsxs)(r.f,{width:"100%",spacing:1,children:[(0,t.jsx)(u.f,{variant:"h6",textAlign:"center",children:"Manager"}),(0,t.jsx)(a.e,{name:"managerSelected",control:d,defaultValue:null,render:e=>{let{value:r,onChange:a}=e;return(0,t.jsx)(v.f,{variant:"standard",color:"secondary",label:"supplier"===i?"Assigned to":"Account manager",options:x,onSearchChange:c,onOpen:()=>q(),loading:I,value:r,onChange:(e,t)=>a(t),disabled:!l,textFieldProps:g,error:!!f?.managerSelected,helperText:f?.managerSelected?.message??(l?void 0:y)})}})]})}],373889),e.s([],251680);let _=/^[^\s@,;:<>()[\]\\"]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;e.s(["z",0,"Xero will not accept this email address. It must be a valid address of at most 255 characters, with no accented or non-ASCII characters.","M",0,e=>{let t=(e??"").trim();return!t||!(t.length>255)&&!!(e=>{for(let t=0;t<e.length;t++){let r=e.codePointAt(t);if(void 0===r||r<32||r>126)return!1}return!0})(t)&&_.test(t)}],955314);var q=e.i(426778);e.s(["f",0,e=>(0,q.t)({label:(0,q.x)().required(),value:(0,q.H)().required()}).default(void 0).when("$administers",{is:!0,then:t=>t.required(e),otherwise:e=>e.nullable().optional()})],884750),e.s(["f",0,e=>{let{canLinkXero:t,xeroContact:r,xeroAuthStatus:a,xeroTenantId:i}=e;return t&&"authorized"===a&&i?{xeroContact:r?.value?{id:r.value,name:r.label||r.value}:null}:{}}],114277),e.s(["f",0,e=>{let{editMode:t,xeroAuthStatus:r,xeroTenantId:a,selectedContactId:i}=e;return t&&"authorized"===r&&!!a&&!!i}],682e3)},145420,e=>{"use strict";var t=e.i(511667),r=e.i(21557),a=e.i(974261);e.s(["f",0,e=>{let{show:i}=(0,r.f)(),n=e=>i({content:e.message,severity:"error"}),[s]=(0,t.f)(`/account/${e}`,{queryKey:`${e}-account-create`,method:"POST",baseUrl:a.M,onError:n}),[l]=(0,t.f)(`/account/${e}/:accountId`,{queryKey:`${e}-account-update`,method:"PUT",baseUrl:a.M,onError:n});return{create:s,update:l}}])},510447,e=>{"use strict";var t=e.i(191788),r=e.i(185242);let a=[],i={},n={},s=e=>e.length?[...new Set(e)].sort((e,t)=>e-t).join(","):null;e.s(["f",0,function(e){let l=arguments.length>1&&void 0!==arguments[1]?arguments[1]:a,o=(0,t.useMemo)(()=>s(e),[e]),u=(0,t.useMemo)(()=>s(l),[l]),c=(0,t.useMemo)(()=>({ids:o,accountIds:u}),[o,u]),{data:d,refetch:f}=(0,r.f)("/user/actions",{queryKey:`user-actions-${o??""}-${u??""}`,params:c,skip:!o&&!u}),m=d?.users??i,y=d?.accounts??n,h=(0,t.useCallback)(e=>m[e]?.editDetails,[m]),$=(0,t.useCallback)(e=>m[e]?.editEmail,[m]),p=(0,t.useCallback)(e=>h(e)?.allowed===!0,[h]);return{detailsOf:h,emailOf:$,mayEditDetails:p,mayEditLink:(0,t.useCallback)((e,t)=>null!=t&&m[e]?.editLink[t]?.allowed===!0,[m]),mayAddUser:(0,t.useCallback)((e,t)=>{let r=y[e]?.addUser;return!!r&&(t?r[t]?.allowed===!0:Object.values(r).some(e=>{let{allowed:t}=e;return t}))},[y]),refetch:f}}])},884288,e=>{"use strict";var t=e.i(191788),r=e.i(511667),a=e.i(21557),i=e.i(974261),n=e.i(220303);let s=e=>void 0===e?void 0:e||null,l=e=>({position:e.position,isContact:"yes"===e.isContact,modules:e.modules,locationIds:e.location??void 0}),o=e=>({nameFirst:e.nameFirst,nameLast:e.nameLast,email:e.email,phone:e.phone,invoiceThreshold:s(e.invoiceThreshold),quoteThreshold:s(e.quoteThreshold)});e.s(["f",0,function(){let{failurePrefix:e=""}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{show:s}=(0,a.f)(),u=t=>{s({content:`${e}${t instanceof n.Q&&t.status<500?t.message:"The user could not be saved"}`,severity:t instanceof n.Q&&403===t.status?"warning":"error"})},[c]=(0,r.f)("/user",{queryKey:"user-add",method:"POST",baseUrl:i.M,onError:u}),[d]=(0,r.f)("/user/:userId",{queryKey:"user-edit",method:"PUT",baseUrl:i.M,onError:u}),f=(0,t.useCallback)(async e=>!!await c({body:e}),[c]),m=(0,t.useCallback)(async(e,t)=>!!await d({pathParams:{userId:e},body:t}),[d]),y=(0,t.useCallback)(e=>e.id?m(e.id,{...o(e),status:e.accountUserId?void 0:e.status,...e.accountUserId&&{link:{...l(e),id:e.accountUserId,role:e.role?.value,status:e.status}}}):f({...o(e),...l(e),accountId:e.accountId,role:e.role?.value||"user",status:e.status||"active"}),[f,m]);return{addUser:f,editUser:m,saveUser:y}}],884288)},188811,e=>{"use strict";var t=e.i(511667),r=e.i(974261),a=e.i(21557);e.s(["f",0,()=>{let{show:e}=(0,a.f)();return(0,t.f)("/xero/push-contact",{queryKey:"xero-push-contact",method:"POST",baseUrl:r.M,onCompleted:t=>{if(!t?.updated)return;let r=Array.isArray(t.changed)?t.changed:[];e({content:r.length?`Xero contact updated: ${r.join(", ")}`:"Xero contact updated.",severity:"success"})},onError:t=>{e({content:`Saved, but the Xero contact was not updated: ${t.message}`,severity:"error"})}})}])},991063,333513,e=>{"use strict";let t=e=>{let{meta:t,xeroTenantId:r}=e,a=t?.xeroContactId;if(!a)return null;let i=t?.xeroAssignedCompanyId;return i&&i!==r?null:{value:a,label:t?.xeroContactName||a}};e.s(["f",0,t],991063);var r=e.i(191788);e.s(["f",0,(e,a,i)=>{let n=(0,r.useRef)(void 0),s=!!e.formState.dirtyFields.xeroContact;(0,r.useEffect)(()=>{if(!i||n.current===i)return;let r=n.current;if(n.current=i,s&&!r)return;let l=t({meta:a,xeroTenantId:i})??void 0,o=e.getValues("xeroContact");(l?.value!==o?.value||l?.label!==o?.label)&&e.setValue("xeroContact",l)},[e,s,a,i])}],333513)},684779,e=>{"use strict";var t=e.i(553875);e.s(["f",()=>t.f])},917563,e=>{"use strict";var t=e.i(738251);e.s(["f",()=>t.f])},974266,e=>{"use strict";var t=e.i(76381);e.s(["f",()=>t.f])},589200,e=>{"use strict";var t=e.i(668921);e.s(["f",()=>t.f])},405167,e=>{"use strict";var t=e.i(471973);e.s(["f",()=>t.f])},658524,524057,255419,e=>{"use strict";var t=e.i(539117);e.s(["f",()=>t.f],658524);var r=e.i(231637);e.s(["f",()=>r.f],524057),e.s(["f",0,{disabled:!1}],255419)},164056,e=>{"use strict";var t=e.i(652148);e.s(["f",()=>t.f])},356119,e=>{"use strict";var t=e.i(115871);e.s(["f",()=>t.f])},668943,e=>{"use strict";var t=e.i(391398),r=e.i(191788),a=e.i(203828),i=e.i(432171),n=e.i(598536),s=e.i(813843),l=e.i(115871),o=e.i(280445),u=e.i(424894),c=e.i(422411),d=e.i(684779),f=e.i(974266),m=e.i(821627),y=e.i(917563),h=e.i(21557),$=e.i(824451),p=e.i(356119),v=e.i(877341),b=e.i(851123);let g=()=>{let[e,a]=(0,r.useState)(""),{control:i,formState:{errors:n}}=(0,c.M)(),[l,{loading:o,data:{items:u}={items:[]}}]=(0,v.f)(b.v,{variables:{q:""!==e?`%${e}%`:null,limit:50,offset:0}});return(0,t.jsxs)(s.f,{width:"100%",spacing:1,children:[(0,t.jsx)(p.f,{variant:"h6",textAlign:"center",children:"Customer type"}),(0,t.jsx)(c.e,{name:"clientType",control:i,defaultValue:null,render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)($.f,{variant:"standard",color:"secondary",label:"Customer type",options:u,onSearchChange:a,onOpen:()=>l(),loading:o,value:r,onChange:(e,t)=>i(t),error:!!n?.clientType,helperText:n?.clientType?.message})}})]})};e.i(251680);var _=e.i(353807),q=e.i(373889),I=e.i(863160),x=e.i(426778),w=e.i(955314),S=e.i(884750);let C=()=>(0,x.x)().when("$contactEditable",{is:!0,then:e=>e.required(),otherwise:e=>e.nullable()}),j=(0,x.t)().shape({managerSelected:(0,S.f)("Account manager is a required field"),name:(0,x.x)().required(),website:(0,x.x)().nullable(),companyNumber:(0,x.x)().nullable(),vatId:(0,x.x)().nullable(),status:(0,x.x)().oneOf(["active","inactive"]).required(),userId:(0,x.H)().nullable(),email:(0,x.x)().when("$emailEditable",{is:!0,then:e=>e.required().test("xero-acceptable",w.z,w.M),otherwise:e=>e.strip()}),nameFirst:C(),nameLast:C(),phone:(0,x.x)(),statusUser:C(),clientType:(0,x.t)({label:(0,x.x)().required(),value:(0,x.H)().required()}).nullable(),xeroContact:(0,x.t)({label:(0,x.x)(),value:(0,x.x)()}).nullable()});var A=e.i(894842),T=e.i(510447),k=e.i(498681),F=e.i(114277),L=e.i(682e3),U=e.i(884288),G=e.i(834862),M=e.i(188811),P=e.i(991063),E=e.i(472083);let N=[E.f.OWNER,E.f.MANAGER],O=(e,t)=>(e.user?.id??0)-(t.user?.id??0);var V=e.i(333513),R=e.i(284642),z=e.i(145420);let W="/dashboard/customers/",X=[],B=e=>{let i,{account:n,loading:o=!1,setLoading:$}=e,p=(0,h.f)(),{can:v}=(0,k.f)(),{authStatus:b,tenantId:x}=(0,G.f)(),w=!!n?.id,S=(i=[...n?.contactUsers??[]].sort(O)).find(e=>N.includes(e.role??""))??i[0],C=v("linkedAccount.administer"),E=S?.user?.id??null,B=n?.id??null,Z=(0,r.useMemo)(()=>w&&E?[E]:X,[E,w]),D=(0,r.useMemo)(()=>w&&!E&&B?[B]:X,[B,E,w]),{detailsOf:H,emailOf:Q,mayAddUser:J}=(0,T.f)(Z,D),Y=E?H(E):void 0,ee=!w||(E?Y?.allowed===!0:!!B&&J(B,"owner")),et=E?Q(E):void 0,er=ee&&(!E||et?.allowed===!0),ea={...n,managerSelected:n?.managerSelected?{label:n.managerSelected.label,value:n.managerSelected.value}:void 0,nameFirst:S?.user?.nameFirst||"",nameLast:S?.user?.nameLast||"",email:S?.user?.email||"",phone:S?.user?.phone||"",statusUser:S?.user?.status||"active",userId:S?.user?.id||null,contactUser:"true",status:n?.status==="inactive"?"inactive":"active",clientType:n?.clientType?{label:n?.clientType?.label,value:n?.clientType?.id}:null,xeroContact:(0,P.f)({meta:n?.meta,xeroTenantId:x})??void 0},ei=(0,r.useMemo)(()=>"authorized"===b&&C,[C,b]),en=(0,c.G)({defaultValues:ea,resolver:(0,u.yupResolver)(j),context:{administers:C,contactEditable:ee,emailEditable:er},mode:"onChange",reValidateMode:"onChange"});(0,V.f)(en,n?.meta,x);let{create:es,update:el}=(0,z.f)("customer"),{addUser:eo,editUser:eu}=(0,U.f)({failurePrefix:"The customer was saved, but its contact was not: "}),[ec,{isLoading:ed}]=(0,M.f)(),ef=async e=>{try{$(!0);let t=(e=>{let{form:t,customerId:r,xeroAuthStatus:a,xeroTenantId:i,editMode:n,administers:s,canLinkXero:l}=e;if("authorized"===a&&!i&&t.xeroContact?.value)throw Error("The connected Xero organisation could not be resolved, so the selected contact was not saved. Reload the page and try again.");let o={managerId:s?t.managerSelected?.value:void 0,name:t.name,website:t.website||null,companyNumber:t.companyNumber||null,vatId:t.vatId||null,status:t.status,...t.clientType?{clientTypeId:t.clientType.value}:{},...(0,F.f)({canLinkXero:l,xeroContact:t.xeroContact,xeroAuthStatus:a,xeroTenantId:i})},u={nameFirst:t.nameFirst,nameLast:t.nameLast,email:t.email,phone:t.phone||null,status:t.statusUser};return n?{type:"update",contact:u,contactUserId:t.userId??null,pushXeroContact:(0,L.f)({editMode:n,xeroAuthStatus:a,xeroTenantId:i,selectedContactId:t.xeroContact?.value}),customerId:r,details:o}:{type:"create",body:{...o,contact:u}}})({form:e,xeroAuthStatus:b,xeroTenantId:x,editMode:w,administers:C,canLinkXero:ei,customerId:n?.id});if("create"===t.type){let e=await es({body:t.body});e&&a.default.push(`${W}view?id=${e.id}`);return}let{customerId:r,details:i,contact:s,contactUserId:l}=t;if(!await el({pathParams:{accountId:r},body:i}))return;ee&&null!=l?await eu(l,s):ee&&await eo({...s,accountId:r,role:"owner",isContact:!0}),ei&&t.pushXeroContact&&await ec({body:{accountId:r}}),a.default.push(`${W}view?id=${r}`)}catch(e){p.show({content:`Error: ${e instanceof Error?e.message:"Unknown error"}`,severity:"error"})}finally{$(!1)}};return(0,t.jsxs)(c.p,{...en,children:[(0,t.jsx)(d.f,{open:o||ed,sx:{zIndex:1e5},children:(0,t.jsx)(f.f,{color:"secondary"})}),(0,t.jsx)("form",{onSubmit:en.handleSubmit(ef,e=>{Object.keys(e).forEach(t=>{let r=e[t],a="object"==typeof r&&r&&"message"in r?r.message:"Invalid field";p.show({content:`${t}: ${a}`,severity:"error"})})}),children:(0,t.jsxs)(K,{alignItems:"center",spacing:4,px:4,children:[(0,t.jsx)(l.f,{variant:"h5",children:"Customers - Manage"}),(0,t.jsxs)(s.f,{width:"100%",spacing:2,children:[(0,t.jsx)(q.f,{type:"customer"}),(0,t.jsx)(I.f,{}),(0,t.jsx)(g,{}),(0,t.jsx)(R.f,{displayXero:ei}),(ee||E)&&(0,t.jsx)(_.f,{disabled:!ee,refusal:(0,A.f)(Y),emailDisabled:!er,emailRefusal:(0,A.f)(et)})]}),(0,t.jsx)(y.f,{sx:{display:"flex",justifyContent:"center",mt:3},children:(0,t.jsx)(m.f,{type:"submit",variant:"contained",color:"secondary",disabled:o||ed,children:w?"Update customer":"Create customer"})})]})})]})},K=(0,o.f)(s.f)(e=>{let{theme:t}=e;return{width:"100%",maxWidth:800,margin:"0 auto",color:t.palette.text.primary}}),Z=()=>{let{query:e}=(0,a.useRouter)(),[s,l]=(0,r.useState)(!1),{loading:o,data:{customer:u}={customer:null}}=(0,i.t)(n.t,{skip:!e.id,variables:{id:e.id}});return(!o||!e.id)&&(0,t.jsx)(B,{account:u?.id?u:void 0,loading:s,setLoading:l})};var D=e.i(293965);let H=()=>(0,t.jsx)(Z,{});H.getLayout=function(e){return(0,t.jsx)(D.f,{children:e})},e.s(["default",0,H],668943)}]);