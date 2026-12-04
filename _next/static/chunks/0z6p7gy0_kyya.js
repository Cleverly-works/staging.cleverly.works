(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,394989,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(773831),r=e.i(813843),n=e.i(115871),s=e.i(322135),o=e.i(148310),l=e.i(889231),c=e.i(422411),d=e.i(424894),u=e.i(755548),m=e.i(652148),f=e.i(376733),$=e.i(978319),y=e.i(426778);let _=y.t({name:y.x().required("Name is required"),url:y.x().url().required("URL is required")}),q=e=>{let{noEdit:n=!1,noDelete:o=!1,isAdded:y=!1,id:q,url:p="",name:h="",onSave:I=()=>{},onCancel:b=()=>{},onDelete:g=()=>{}}=e,[v,x]=(0,i.useState)(y),{control:S,handleSubmit:w,errors:A}=(0,c.G)({resolver:(0,d.yupResolver)(_)});return(0,t.jsx)("form",{children:v?(0,t.jsxs)(r.f,{children:[(0,t.jsxs)(r.f,{spacing:1,children:[(0,t.jsx)(c.e,{control:S,name:"name",defaultValue:h,render:e=>(0,t.jsx)(m.f,{fullWidth:!0,label:"Name",variant:"standard",color:"secondary",...e,error:!!A.name,helperText:A.name?.message})}),(0,t.jsx)(c.e,{control:S,name:"url",defaultValue:p,render:e=>(0,t.jsx)(m.f,{fullWidth:!0,label:"Link",variant:"standard",color:"secondary",...e,error:!!A.url,helperText:A.url?.message})})]}),(0,t.jsxs)(r.f,{direction:"row",justifyContent:"flex-end",spacing:1,mt:2,children:[(0,t.jsx)(u.f,{variant:"contained",color:"danger",size:"small",onClick:e=>{e.stopPropagation(),x(!1),b(q)},children:"Cancel"}),(0,t.jsx)(u.f,{variant:"contained",size:"small",onClick:w(e=>{I(e),x(!1)}),children:"Save"})]})]}):(0,t.jsxs)(r.f,{direction:"row",alignItems:"center",spacing:1,children:[(0,t.jsx)(l.f,{target:"_blank",variant:"body1",color:"secondary",href:p,sx:{textDecoration:"auto",fontWeight:700},rel:"noopener noreferrer",children:h}),!n&&(0,t.jsx)(s.f,{title:"Edit",placement:"top-start",children:(0,t.jsx)(a.f,{size:"small",sx:{":hover":{backgroundColor:"#DDDDDD"}},onClick:e=>{e.stopPropagation(),x(!0)},children:(0,t.jsx)(f.default,{sx:{fontSize:"16px"}})})}),!o&&(0,t.jsx)(s.f,{title:"Delete",placement:"top-start",children:(0,t.jsx)(a.f,{size:"small",sx:{":hover":{backgroundColor:"#DDDDDD"}},onClick:()=>g(q),children:(0,t.jsx)($.default,{sx:{fontSize:"16px"}})})})]})})};var p=e.i(594301);let h=[];e.s(["f",0,e=>{let{values:l=h,setValue:c=()=>{},name:d,title:u="Related links",displayMode:m=!1,noDeleteEdit:f=!1,titleSx:$={}}=e,[y,_]=(0,i.useState)([]),{hasRole:I}=(0,p.f)(),b=I("tenant");(0,i.useEffect)(()=>{Array.isArray(l)&&_((l??[]).map(e=>({...e,id:e?.id||Date.now()})))},[l]);let g=e=>{_(t=>t.filter(t=>t.id!==e))};return(0,t.jsxs)(r.f,{children:[(0,t.jsxs)(r.f,{direction:"row",alignItems:"center",spacing:1,children:[(0,t.jsxs)(n.f,{sx:$,children:[u,":"]}),!m&&!b&&(0,t.jsx)(s.f,{title:"Add new link",placement:"top-start",children:(0,t.jsx)(a.f,{size:"small",sx:{":hover":{backgroundColor:"#DDDDDD"}},onClick:e=>{e.stopPropagation(),_(e=>[...e,{name:"",url:"",isAdded:!0,noEdit:!1,id:Date.now()}])},children:(0,t.jsx)(o.default,{})})})]}),(0,t.jsx)(r.f,{pl:2,spacing:.8,children:y?.length?y.map(e=>{let t;return(0,i.createElement)(q,{...e,key:e.id,onCancel:g,noEdit:f||m,noDelete:f||m,onDelete:(t=e.id,()=>{if(!d)return;let e=y.filter(e=>e.id!==t);c?.(d,e),_(e)}),onSave:t=>((e,t)=>{if(!d)return;let i=[...y],a=i.findIndex(t=>t.id===e);-1!==a&&i.splice(a,1,{...t,isAdded:!1,id:e}),c?.(d,i)})(e.id,t)})}):(0,t.jsx)(n.f,{typography:"subtitle2",children:"No data"})})]})}],394989)},851123,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`,r=t.f`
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
`,o=t.f`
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
`,l=t.f`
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
`,c=t.f`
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
`;let d=t.f`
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
`;let u=t.f`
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
`,m=t.f`
  query GetAccountsForSelect($where: Account_bool_exp, $limit: Int = 50, $offset: Int = 0) {
    items: Account(where: $where, limit: $limit, offset: $offset, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,f=t.f`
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
`,$=t.f`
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
`,y=t.f`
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
`,_=t.f`
  query GetPostCodeAreasForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: PostcodeArea(where: { name: { _ilike: $q } }, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,q=t.f`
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
`,p=t.f`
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
`,h=t.f`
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
`,I=t.f`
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
`,b=t.f`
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
`,g=t.f`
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
`,v=t.f`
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
`,S=t.f`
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
`,w=t.f`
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
`,A=t.f`
  query GetSlasForSelectNew($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    items: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      label: name
      value: id
    }
  }
`,C=t.f`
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
`,k=t.f`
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
`,j=t.f`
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
`,T=t.f`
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
`;e.s(["V",0,m,"M",0,f,"J",0,j,"c",0,q,"m",0,l,"_",0,n,"W",0,s,"B",0,o,"a",0,T,"v",0,x,"S",0,k,"Z",0,C,"X",0,i,"D",0,g,"Y",0,d,"g",0,p,"b",0,y,"h",0,$,"o",0,_,"j",0,w,"O",0,I,"d",0,b,"T",0,h,"U",0,A,"i",0,a,"e",0,r,"z",0,v,"A",0,S,"p",0,u,"P",0,c])},827010,e=>{"use strict";var t=e.i(159080);e.i(851123);let i=t.f`
  query GetAddressForSelect($q: String, $entity: String!, $entityId: Int!) {
    items: Address(
      where: {
        Address_Entities: { entity: { _eq: $entity }, entityId: { _eq: $entityId } }
        _or: [
          { addressLine1: { _eq: $q } }
          { addressLine2: { _eq: $q } }
          { addressLine3: { _eq: $q } }
          { county: { _eq: $q } }
          { postCode: { _eq: $q } }
          { city: { _eq: $q } }
        ]
      }
    ) {
      label: addressLine1
      value: id
      id
      name
      addressLine1
      addressLine2
      addressLine3
      postCode
      county
      country: Country {
        name
      }
      city
      Address_Entities {
        invoice
      }
    }
  }
`,a=t.f`
  query GetAccountsForSelect($q: String, $type: String, $limit: Int, $offset: Int) {
    items: Account(
      where: { name: { _ilike: $q }, type: { _eq: $type } }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      label: name
      value: id
    }
  }
`,r=t.f`
  query GetTaxonomy($q: String, $id: Int) {
    items: Taxonomy(
      where: { type: { _eq: "assetCategory" }, status: { _eq: "active" } }
      order_by: { name: asc }
    ) {
      label: name
      options: Taxonomies(
        where: {
          type: { _eq: "assetCategory" }
          name: { _ilike: $q }
          id: { _eq: $id }
          status: { _eq: "active" }
        }
        order_by: { name: asc }
      ) {
        value: id
        label: name
      }
    }
  }
`,n=t.f`
  query GetAssetsForSelect(
    $locationId: Int
    $q: String
    $categoryId: Int
    $bookable: String
    $limit: Int
    $offset: Int
  ) {
    items: Asset(
      where: {
        categoryId: { _eq: $categoryId }
        locationId: { _eq: $locationId }
        name: { _ilike: $q }
        bookable: { _eq: $bookable }
      }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      label: name
      value: id
      sublocation: Sublocation {
        name
      }
    }
  }
`,s=t.f`
  query GetCustomersForSelect($q: String, $limit: Int, $offset: Int) {
    items: Account(
      where: { name: { _ilike: $q }, type: { _eq: "customer" } }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      admin: Admins {
        id: adminId
      }
      label: name
      spendThreshold: meta(path: "$.finance.spendThreshold")
      rateType: meta(path: "$.finance.rateType")
      value: id
    }
  }
`,o=t.f`
  query GetJobsForSelect($q: String, $limit: Int = 50, $locationId: Int, $ids: [Int!] = []) {
    items: Job(
      where: {
        Location: { id: { _eq: $locationId } }
        number: { _ilike: $q }
        _not: { id: { _in: $ids } }
      }
      order_by: { title: asc }
      limit: $limit
    ) {
      label: number
      value: id
      number
      createdAt
      description
      status
      timingStart
      title
      type
      Location {
        name
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        taxonomy: Taxonomy {
          name
        }
      }
    }
  }
`,l=t.f`
  query GetManagersForSelect($userId: Int, $accountId: Int!, $q: String) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: {
          role: { _in: ["owner", "manager"] }
          status: { _eq: "active" }
          Account: { id: { _eq: $accountId } }
        }
        fullName: { _ilike: $q }
        id: { _neq: $userId }
      }
      order_by: { nameFirst: asc }
    ) {
      label: fullName
      value: id
    }
  }
`,c=t.f`
  query GetManagersForSelect(
    $userId: Int
    $accountId: Int!
    $q: String
    $invoiceThreshold: numeric
    $quoteThreshold: numeric
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: {
          role: { _in: ["owner", "manager"] }
          status: { _eq: "active" }
          Account: { id: { _eq: $accountId } }
        }
        fullName: { _ilike: $q }
        id: { _neq: $userId }
        _and: [
          {
            _or: [
              { invoiceThreshold: { _gt: $invoiceThreshold } }
              { invoiceThreshold: { _is_null: true } }
            ]
          }
          {
            _or: [
              { quoteThreshold: { _gt: $quoteThreshold } }
              { quoteThreshold: { _is_null: true } }
            ]
          }
        ]
      }
      order_by: { nameFirst: asc }
    ) {
      label: fullName
      value: id
    }
  }
`,d=t.f`
  query GetPostCodeAreaForSelect($countryId: Int, $q: String) {
    items: PostcodeArea(
      where: { name: { _ilike: $q }, countryId: { _eq: $countryId } }
      order_by: { name: asc }
    ) {
      area
      label: name
      value: id
    }
  }
`,u=t.f`
  query GetServicesForSelect($q: String, $limit: Int, $offset: Int) {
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
`,m=t.f`
  query GetSlasForSelect(
    $q: String
    $adminId: Int
    $type: String
    $subtype: sla_subtype
    $limit: Int
    $offset: Int
  ) {
    items: SLA(
      where: {
        name: { _ilike: $q }
        type: { _eq: $type }
        adminId: { _eq: $adminId }
        subtype: { _eq: $subtype }
      }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,f=t.f`
  query GetSuppliersForSelect($where: Account_bool_exp, $limit: Int, $offset: Int) {
    items: Account(where: $where, limit: $limit, offset: $offset, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,$=t.f`
  query GetUsersForSelect(
    $accountId: Int
    $q: String
    $limit: Int
    $offset: Int
    $userIds: [Int!] = []
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: {
          accountId: { _eq: $accountId }
          isContact: { _eq: true }
          status: { _eq: "active" }
        }
        fullName: { _ilike: $q }
        _not: { id: { _in: $userIds } }
      }
      order_by: { nameFirst: asc }
      limit: $limit
      offset: $offset
    ) {
      label: fullName
      value: id
      email
      phone
    }
  }
`,y=t.f`
  query GetSupplierUsersForCalendarFilter($q: String, $supplierId: Int, $limit: Int, $offset: Int) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: {
          status: { _eq: "active" }
          accountId: { _eq: $supplierId }
          Account: { type: { _eq: "supplier" } }
        }
        _or: [
          { fullName: { _ilike: $q } }
          {
            Account_Users: {
              status: { _eq: "active" }
              accountId: { _eq: $supplierId }
              Account: { type: { _eq: "supplier" }, name: { _ilike: $q } }
            }
          }
        ]
      }
      order_by: { fullName: asc }
      limit: $limit
      offset: $offset
    ) {
      value: id
      fullName
      accountUsers: Account_Users(
        where: { status: { _eq: "active" }, Account: { type: { _eq: "supplier" } } }
        order_by: { Account: { name: asc } }
      ) {
        Account {
          id
          name
        }
      }
    }
  }
`,_=t.f`
  query GetSupplierUsersForCalendarFilterGlobal($q: String, $limit: Int, $offset: Int) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: { status: { _eq: "active" }, Account: { type: { _eq: "supplier" } } }
        _or: [
          { fullName: { _ilike: $q } }
          {
            Account_Users: {
              status: { _eq: "active" }
              Account: { type: { _eq: "supplier" }, name: { _ilike: $q } }
            }
          }
        ]
      }
      order_by: { fullName: asc }
      limit: $limit
      offset: $offset
    ) {
      value: id
      fullName
      accountUsers: Account_Users(
        where: { status: { _eq: "active" }, Account: { type: { _eq: "supplier" } } }
        order_by: { Account: { name: asc } }
      ) {
        Account {
          id
          name
        }
      }
    }
  }
`,q=t.f`
  query GetSupplierUsersByAccountForCalendar(
    $accountId: Int!
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        fullName: { _ilike: $q }
        Account_Users: {
          accountId: { _eq: $accountId }
          status: { _eq: "active" }
          Account: { type: { _eq: "supplier" } }
        }
      }
      order_by: { fullName: asc }
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: fullName
    }
  }
`,p=t.f`
  query GetUsersForSelect($q: String) {
    items: User(
      where: { status: { _eq: "active" }, fullName: { _ilike: $q } }
      order_by: { nameFirst: asc }
    ) {
      label: fullName
      value: id
      email
      phone
    }
  }
`,h=t.f`
  query GetTaxonomyGroupForSelect($q: String, $type: String!, $limit: Int, $offset: Int) {
    items: Taxonomy(
      where: { isGroup: { _eq: true }, name: { _ilike: $q }, type: { _eq: $type } }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      label: name
      value: id
    }
  }
`,I=t.f`
  query GetTaxonomy($q: String) {
    items: Taxonomy(where: { type: { _eq: "expenseCategoryGroup" } }, order_by: { name: asc }) {
      label: name
      options: Taxonomies(
        where: { type: { _eq: "expenseCategory" }, name: { _ilike: $q } }
        order_by: { name: asc }
      ) {
        value: id
        label: name
      }
    }
  }
`;t.f`
  query GetUserRole($userId: Int!, $accountId: Int!) {
    accountUsers: Account_User(
      where: { userId: { _eq: $userId }, accountId: { _eq: $accountId } }
    ) {
      role
    }
  }
`;let b=t.f`
  query GetSublocationsForSelect($locationId: Int!, $q: String, $limit: Int, $offset: Int) {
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
`,g=t.f`
  query GetTaxonomy($q: String, $limit: Int, $offset: Int) {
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
`;t.f`
  query GetTagsForTask($q: String!, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: { name: { _ilike: $q }, status: { _eq: "active" }, type: { _eq: "taskTags" } }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      value: id
      label: name
    }
  }
`,t.f`
  query GetTagsForTaskEntity(
    $entityId: Int
    $entity: String!
    $q: String!
    $limit: Int = 50
    $offset: Int = 0
  ) {
    tags: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        type: { _eq: "taskTags" }
        _not: { Taxonomy_Entities: { entity: { _eq: $entity }, entityId: { _eq: $entityId } } }
      }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      id
      name
      meta: clientMeta
    }
  }
`,t.f`
  query GetTaskEntityTags($entityId: Int!, $entity: String!) {
    tags: Taxonomy_Entity(
      where: {
        entity: { _eq: $entity }
        entityId: { _eq: $entityId }
        Taxonomy: { status: { _eq: "active" }, type: { _eq: "taskTags" } }
      }
      order_by: { id: desc }
    ) {
      id
      createdAt
      tag: Taxonomy {
        id
        name
        meta: clientMeta
      }
    }
  }
`;let v=t.f`
  query GetCustomerManagers($accountId: Int, $q: String, $limit: Int, $offset: Int) {
    items: User(
      where: { Account_Users: { accountId: { _eq: $accountId } }, fullName: { _ilike: $q } }
      order_by: { fullName: asc }
      limit: $limit
      offset: $offset
    ) {
      label: fullName
      value: id
    }
  }
`,x=t.f`
  query GetServiceSchedulesForSelect(
    $q: String
    $serviceId: Int
    $entity: service_schedule_entity
    $entityId: Int
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: ServiceSchedule(
      where: {
        name: { _ilike: $q }
        serviceId: { _eq: $serviceId }
        entity: { _eq: $entity }
        entityId: { _eq: $entityId }
        userId: { _is_null: true }
      }
      limit: $limit
      offset: $offset
      order_by: { name: asc }
    ) {
      label: name
      value: id
    }
  }
`,S=t.f`
  query GetPropertyById($id: Int!) {
    item: Location_by_pk(id: $id) {
      label: name
      value: id
      access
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
            code
          }
          postCode
          city
        }
      }
    }
  }
`,w=t.f`
  query GetCompliancesForSelectNew($q: String, $locationId: Int, $limit: Int, $offset: Int) {
    items: Compliance(
      where: { name: { _ilike: $q }, locationId: { _eq: $locationId } }
      order_by: { name: asc }
      limit: $limit
      offset: $offset
    ) {
      value: id
      label: name
      registeredNumber
      category: ComplianceCategory {
        label: name
      }
      assets: Assets {
        asset: Asset {
          value: id
          label: name
        }
      }
      sublocation: Sublocation {
        value: id
        label: name
      }
    }
  }
`,A=t.f`
  query GetTaskAssignedToForSelect(
    $accountId: Int
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    items: User(
      where: {
        status: { _eq: "active" }
        Account_Users: { accountId: { _eq: $accountId }, status: { _eq: "active" } }
        _or: [{ fullName: { _ilike: $q } }]
      }
      limit: $limit
      offset: $offset
      order_by: { nameFirst: asc }
    ) {
      label: fullName
      value: id
    }
  }
`;e.s(["V",0,a,"i",0,i,"_",0,g,"B",0,n,"v",0,r,"d",0,w,"r",0,s,"O",0,v,"f",0,I,"$",0,o,"C",0,l,"o",0,c,"q",0,d,"g",0,S,"Z",0,u,"Y",0,x,"k",0,m,"j",0,b,"U",0,f,"N",0,q,"T",0,y,"P",0,_,"h",0,A,"J",0,h,"p",0,p,"Q",0,$])},856688,e=>{"use strict";var t=e.i(432171),i=e.i(170582),a=e.i(511667),r=e.i(886143),n=e.i(191788);e.s(["w",0,e=>(e?.Media_Entity.data??[]).flatMap(e=>{let{Medium:{data:t}}=e;return t.filename&&t.type?[{filename:t.filename,type:t.type,caption:t.caption,category:t.category,extension:t.extension,meta:t.meta}]:[]}),"t",0,function(e,s,o,l){let c=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"media",[d,u]=(0,n.useState)(!1),{data:{items:m}={items:[]},loading:f}=(0,t.t)(r.A,{variables:{entity:e,entityId:l,category:c,adminId:s},skip:!l}),[$,{isLoading:y}]=(0,a.f)("/media/delete-media",{queryKey:"deleteMedia",method:"POST"}),_=async function(){let t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"media";try{u(!0);let a=[];for(let r of t)if(!r.mediaId){let t,n=await q(r),l=null;if("image"===r.type){let e=n.key,i=n.data.find(e=>"large"===e.name);t=i?i.relativePath:e,l={original:{relativePath:e},thumbnails:n.data||null}}else t=n.key;a.push({entity:e,Medium:{data:{adminId:s,caption:r?.caption??null,extension:r?.media?.name?.split(".").pop(),userId:o,category:i,filename:t,type:r.type,meta:l??void 0}}})}return{Media_Entity:{data:a}}}finally{u(!1)}},q=async e=>{let t,a=new window.FormData;switch(e.media&&a.append("file",e.media,e.media.name),e.type){case"image":t=i.G;break;case"document":case"audio":t=i.Q;break;default:throw Error(`Unsupported attachment type: ${e.type}`)}let r=window.localStorage.getItem("bearerToken"),n={};r&&(n.Authorization=`Bearer ${r}`);let s=await window.fetch(t,{method:"POST",body:a,headers:n}),o=await s.json();if(!s.ok)throw Error(o?.message||`Upload failed with status ${s.status}`);return o};return{uploadMediaToS3:q,createMediaInput:_,deleteMediaByEntity:e=>$({body:{mediaId:e}}),loadingAddMedia:d,loadingDeleteMedia:y,preloadedMediaLoading:f,preloadedMedia:m?.length?m:[]}}])},577579,e=>{"use strict";var t=e.i(391398);e.i(443645);var i=e.i(648116),a=e.i(21557),r=e.i(88152),n=e.i(813843),s=e.i(115871),o=e.i(755548),l=e.i(529422),c=e.i(280445),d=e.i(191788),u=e.i(74633),m=e.i(936641),f=e.i(498681);let $=e=>{let{errors:i,onClose:a}=e,{admin:r}=(0,f.f)(),c=r.jobSetting.jobNumberPrefix,$=r.jobSetting.jobNumberSuffix,_=(0,d.useMemo)(()=>[{flex:1,minWidth:100,field:"job",headerName:"Job ID",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(l.f,{id:i.job.id,number:i.job.number,type:i.job.type,numberPrefix:c,numberSuffix:$,isBlank:!0,isHref:!0})}},{flex:1,minWidth:200,field:"customerError",headerName:"Customer Error",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(s.f,{variant:"body1",children:i.customerError?.message})}},{flex:1,minWidth:200,field:"supplierError",headerName:"Supplier Error",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(s.f,{variant:"body1",children:i.supplierError?.message})}}],[c,$]),q=(0,d.useMemo)(()=>i.sort((e,t)=>t.job.id-e.job.id),[i]);return(0,t.jsx)(y,{sx:{padding:4},children:(0,t.jsxs)(n.f,{direction:"column",alignItems:"center",spacing:2,children:[(0,t.jsx)(m.f,{variant:"filled",severity:"error",sx:{width:"100%"},children:"Some errors occurred while recalculating the finances."}),(0,t.jsx)(n.f,{height:"100%",width:"100%",sx:{overflow:"auto"},children:(0,t.jsx)(u.s,{autoHeight:!1,columns:_,rows:q,getRowId:e=>e.job.id,containerHeight:"calc(80vh - 200px)"})}),(0,t.jsx)(o.f,{fullWidth:!0,variant:"contained",color:"secondary",onClick:a,children:"Ok"})]})})},y=(0,c.f)(r.f)(e=>{let{theme:t}=e;return{padding:`${t.spacing(4)} !important`,position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:"100%",maxWidth:"600px",maxHeight:"80vh"}});e.s(["S",0,()=>{let[e,a]=(0,i.f)();return{recalcModal:e,showRecalcErrors:async e=>{let i=e?.errors;return!!Array.isArray(i)&&0!==i.length&&(await a({content:e=>{let{onClose:a}=e;return(0,t.jsx)($,{errors:i,onClose:a})}}),!0)}}},"H",0,()=>{let e=(0,a.f)();return{showRecalcErrorsSnackbar:t=>{let i=t?.errors;if(!Array.isArray(i)||0===i.length)return!1;let[a]=i,r=[a?.customerError?.message,a?.supplierError?.message].filter(e=>!!e);for(let t of r.length>0?r:["Saved, but the job finances could not be recalculated. Re-open the job to refresh them."])e.show({content:t,severity:"warning"});return!0}}}],577579)},359786,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(877341),r=e.i(432171),n=e.i(422411),s=e.i(424894),o=e.i(799083),l=e.i(322135),c=e.i(720676),d=e.i(152078),u=e.i(13558),m=e.i(631328),f=e.i(813843),$=e.i(827010),y=e.i(824451),_=e.i(115871);let q=e=>{let{propertyOwner:r,canSelectAccount:s,control:o,errors:l,setValue:c}=e,[d,u]=(0,i.useState)(""),[q,h]=(0,i.useState)(""),I=(0,m.y)(r);(0,i.useEffect)(()=>{r?.value!==I?.value&&I&&c("contactUser",null)},[I,r,c]);let[b,{loading:g,data:{items:v}={items:[]}}]=(0,a.f)($.r,{variables:{limit:50,q:""!==d?`%${d}%`:null}}),[x,{loading:S,data:{items:w}={items:[]}}]=(0,a.f)($.Q,{variables:{limit:50,accountId:r?.value||null,q:""!==q?`%${q}%`:null}});return(0,t.jsxs)(f.f,{direction:"row",spacing:2,children:[(0,t.jsxs)(f.f,{mb:2,width:"50%",children:[(0,t.jsx)(_.f,{sx:p.title,children:"Client"}),(0,t.jsx)(n.e,{defaultValue:null,name:"propertyOwner",control:o,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(y.f,{value:i,fullWidth:!0,disabled:!s,onChange:(e,t)=>a(t),onSearchChange:u,loading:g,onOpen:()=>b(),options:v,variant:"standard",color:"secondary",placeholder:"Client",error:!!l.propertyOwner,helperText:l.propertyOwner?.message})}})]}),(0,t.jsxs)(f.f,{mb:2,width:"50%",children:[(0,t.jsx)(_.f,{sx:p.title,children:"Contact Name"}),(0,t.jsx)(n.e,{defaultValue:null,name:"contactUser",control:o,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(y.f,{fullWidth:!0,value:i,disabled:!r,onChange:(e,t)=>a(t),onSearchChange:h,loading:S,onOpen:()=>x(),options:w,variant:"standard",color:"secondary",placeholder:"Contact Name",error:!!l.contactUser,helperText:l.contactUser?.message})}})]})]})},p={title:{fontSize:"18px",marginBottom:"10px",fontWeight:300,color:"gray"}},h=e=>{if(!e||0===e.length)return{primaryCustomer:null,relatedPartyCustomers:[]};let t=e.findIndex(e=>"primary"===e.linkType),i=t>=0?t:0;return{primaryCustomer:e[i]??null,relatedPartyCustomers:e.filter((e,t)=>t!==i)}};var I=e.i(426778);let b=(0,I.t)({value:(0,I.H)().required(),label:(0,I.x)().required()}),g=(0,I.t)().shape({access:(0,I.x)().required(),contactUser:b.required(),manager:b.required(),name:(0,I.x)().required(),propertyOwner:b.required(),status:(0,I.x)().when(["$isAdmin"],(e,t)=>{let[i]=e;return i?t.required():t}),permitsRequired:(0,I.g)(),users:(0,I.k)().of((0,I.H)().required()).ensure()});var v=e.i(411331),x=e.i(594301),S=e.i(159080);let w=S.f`
  query GetManageProperty($id: Int!) {
    property: Location_by_pk(id: $id) {
      id
      access
      name
      status
      permitsRequired
      manager: Manager {
        id
        fullName
      }
      contactUser: User {
        id
        fullName
      }
      accountLocations: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        id
        accountId
        locationId
        linkType
        createdAt
        account: Account {
          id
          name
          meta
        }
        createdByUser: CreatedByUser {
          id
          fullName
        }
      }
    }
  }
`,A=S.f`
  query GetPropertyNotFinishedJobs($propertyId: Int!) {
    jobs: Job(
      where: {
        locationId: { _eq: $propertyId }
        _and: [
          { _not: { type: { _in: ["reactive", "ppm"] }, statusData: { _has_key: "completed" } } }
          { _not: { type: { _in: ["reactive", "ppm"] }, statusData: { _has_key: "closed" } } }
          { _not: { type: { _eq: "quote" }, statusData: { _has_key: "quoteClosed" } } }
        ]
      }
      limit: 1
      order_by: { id: desc }
    ) {
      id
      number
    }
  }
`;S.f`
  query GetAccountMeta($id: Int!) {
    account: Account_by_pk(id: $id) {
      id
      meta
    }
  }
`;let C=S.f`
  query GetUsers($accountIds: [Int], $role: String) {
    users: Account_User(
      where: {
        Account: { id: { _in: $accountIds } }
        role: { _eq: $role }
        status: { _eq: "active" }
      }
    ) {
      id
      role
      position
      isContact
      status
      user: User {
        id
        nameFirst
        nameLast
        fullName
        phone
        status
        email
        createdAt
      }
      account: Account {
        id
        name
        type
      }
      userAccountLocations: User_Account_Locations {
        accountLocationId
        location: Account_Location {
          locationId
        }
      }
    }
  }
`;var k=e.i(207646),j=e.i(410355),T=e.i(652148),U=e.i(936641),F=e.i(280445),G=e.i(122989),L=e.i(74633),N=e.i(851123),M=e.i(148310),P=e.i(755548),D=e.i(800884);let E=e=>{let{existingAccountIds:r,onSave:n,onCancel:s}=e,[o,l]=(0,i.useState)(""),[c,d]=(0,i.useState)(null),[u,{loading:m,data:{items:_}={items:[]}}]=(0,a.f)($.r,{variables:{limit:50,q:""!==o?`%${o}%`:null}}),q=(0,i.useMemo)(()=>_.filter(e=>!r.includes(e.value)),[_,r]);return(0,t.jsxs)(f.f,{spacing:3,sx:{minWidth:320,pt:1},children:[(0,t.jsx)(y.f,{value:c,onChange:(e,t)=>d(t),onOpen:()=>u(),onSearchChange:l,loading:m,options:q,label:"Customer company",variant:"standard",color:"secondary"}),(0,t.jsxs)(f.f,{direction:"row",spacing:1,justifyContent:"flex-end",children:[(0,t.jsx)(P.f,{variant:"contained",color:"danger",onClick:s,children:"Cancel"}),(0,t.jsx)(P.f,{variant:"contained",color:"secondary",disabled:!c,onClick:()=>c&&n(c),children:"Save"})]})]})},W=e=>{let{value:a,onChange:r,excludeAccountIds:n=[]}=e,s=(0,v.f)(),o=a.length>=2,l=(0,i.useMemo)(()=>a.map(e=>e.value).concat(n),[a,n]),c=(0,i.useCallback)(()=>{s.show({title:"Add related party",submit:!1,content:(0,t.jsx)(E,{existingAccountIds:l,onCancel:()=>s.close(),onSave:e=>{r([...a,e]),s.close()}})})},[l,s,r,a]),d=(0,i.useCallback)(e=>{r(a.filter(t=>t.value!==e))},[r,a]);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(f.f,{direction:"row",alignItems:"center",justifyContent:"space-between",mb:1,children:[(0,t.jsx)(_.f,{sx:{fontSize:18,fontWeight:300,color:"gray"},children:"Related party"}),(0,t.jsx)(P.f,{size:"small",color:"secondary",variant:"contained",startIcon:(0,t.jsx)(M.default,{}),onClick:c,disabled:o,sx:{minWidth:"auto"},children:"Add"})]}),a.length>0&&(0,t.jsx)(f.f,{direction:"row",flexWrap:"wrap",gap:1,children:a.map(e=>(0,t.jsx)(D.f,{label:e.label,onDelete:()=>d(e.value),color:"secondary",variant:"outlined"},e.value))}),o&&(0,t.jsxs)(_.f,{sx:{fontSize:13,color:"gray",mt:1,ml:1},children:["*Maximum of ",2," related parties"]})]})};var R=e.i(511667),B=e.i(21557),O=e.i(920475),z=e.i(684779),V=e.i(974266);let H=(0,F.f)(e=>{let{className:i,...a}=e;return(0,t.jsx)(l.f,{...a,classes:{popper:i}})})(e=>{let{theme:t}=e;return{[`& .${c.f.tooltip}`]:{backgroundColor:t?.palette.dark.main,boxShadow:t?.shadows[1],fontSize:13}}});e.s(["f",0,e=>{let{accountId:l,accountName:c,locationId:m,refetch:$,onSubmit:p,close:I}=e,b=(0,v.f)(),S=(0,B.f)(),{user:F,hasRole:M}=(0,x.f)(),[P,D]=(0,i.useState)(null),[E,J]=(0,i.useState)(""),K=(0,i.useRef)(null),Q=M("admin"),{control:Y,errors:Z,handleSubmit:X,setValue:ee,watch:et,reset:ei}=(0,n.G)({defaultValues:{...c&&l&&{propertyOwner:{label:c,value:l}}},resolver:(0,s.yupResolver)(g),context:{isAdmin:Q}}),{data:{property:ea}={property:null}}=(0,r.t)(w,{skip:!m,variables:{id:m},onCompleted:e=>{let{property:t}=e,{primaryCustomer:i}=h(t?.accountLocations??[]);ei({...(e=>{let{property:t,customer:i}=e,a=t?.status==="active"||t?.status==="inactive"?t.status:void 0;return{...t?.access&&{access:t?.access},...t?.contactUser&&{contactUser:{value:t?.contactUser?.id,label:t?.contactUser?.fullName}},...t?.manager&&{manager:{value:t?.manager?.id,label:t?.manager?.fullName}},...t?.name&&{name:t?.name},...i&&{propertyOwner:{value:i?.id,label:i?.name}},...a&&{status:a},...t?.permitsRequired&&{permitsRequired:t?.permitsRequired}}})({property:t,customer:i?.account})})}}),er=et("users")??[],en=et("propertyOwner"),[es,eo]=(0,i.useState)([]);(0,i.useEffect)(()=>{if(!ea)return;let{relatedPartyCustomers:e}=h(ea.accountLocations??[]);eo(e.map(e=>({value:e.accountId,label:e.account?.name??""})))},[ea]);let{data:{jobs:el}={jobs:[]}}=(0,r.t)(A,{variables:{propertyId:m},skip:!m}),[ec,{isLoading:ed}]=(0,R.f)("/location/create",{queryKey:"location-create",method:"POST",onError:e=>{S.show({content:`Error: ${e.message}`,color:"error"})},onCompleted:e=>{p?.(e),S.show({content:"Location was created"}),$?.(),I?.()}}),[eu,{isLoading:em}]=(0,R.f)("/location/update",{queryKey:"location-update",method:"PUT",onError:e=>{S.show({content:`Error: ${e.message}`,color:"error"})},onCompleted:e=>{p?.(e),S.show({content:"Location was created"}),$?.(),I?.()}}),ef=(0,i.useCallback)(async()=>new Promise((e,i)=>{b.show({title:"Add new address",content:(0,t.jsx)(j.f,{onSubmit:async t=>{e(t),I?.()}}),onClose:()=>i(),submit:!1,xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"75vw",lg:"60vw",lg2:"60vw"})}),[I,b]),[e$,{loading:ey,data:{items:e_}={items:[]}}]=(0,a.f)(N.P,{variables:{limit:50,accountId:F.adminId,q:""!==E?`%${E}%`:null}}),eq=async e=>{D(null);let t=e.users??[],i=en?.value,a=t.filter(e=>eh.find(t=>t.id===e)?.account?.id===i),r=es.map(e=>({accountId:e.value,userAccountIds:t.filter(t=>eh.find(e=>e.id===t)?.account?.id===e.value)}));if(m){if("inactive"===e.status&&el.length>0)return void D("This location cannot be made inactive, it has active jobs.");let t=(e=>{let{locationId:t,propertyForm:i,primaryUserAccountIds:a,relatedParties:r}=e;return{locationId:t,access:i.access,primaryUserAccountIds:a,relatedParties:r??[],name:i.name,status:i.status??"active",permitsRequired:!!i.permitsRequired,contactUserId:i.contactUser.value,managerId:i.manager.value,accountId:i.propertyOwner.value}})({locationId:m,propertyForm:e,primaryUserAccountIds:a,relatedParties:r});await eu({body:t})}else{K.current||(K.current=await ef());let t=(e=>{let{propertyForm:t,addressForm:i,primaryUserAccountIds:a,relatedParties:r}=e;return{access:t.access,primaryUserAccountIds:a,relatedParties:r??[],name:t.name,status:t.status??"active",permitsRequired:!!t.permitsRequired,contactUserId:t.contactUser.value,managerId:t.manager.value,accountId:t.propertyOwner.value,address:{name:i.name,addressLine2:i.addressLine2,addressLine3:i.addressLine3,county:i.county,addressLine1:i.addressLine1,city:i.city,postCode:i.postCode,countryId:i.countryId}}})({propertyForm:e,addressForm:K.current,primaryUserAccountIds:a,relatedParties:r});await ec({body:t})}},ep=[...en?.value?[en.value]:[],...es.map(e=>e.value)],{data:{users:eh}={users:[]},loading:eI}=(0,r.t)(C,{variables:{accountIds:ep,role:"user"},skip:!Array.isArray(ep)||ep.length<0||!Q,onCompleted:e=>{let{users:t}=e;ee("users",(t?.map?.(e=>({id:e.id,locations:e?.userAccountLocations?.map(e=>e?.location?.locationId)||[]}))||[]).filter(e=>m&&e.locations.includes(m)).map(e=>e?.id)||[])}}),eb=[{sortable:!1,flex:1,field:"account",headerName:"Company name",minWidth:160,renderCell:e=>{let{row:t}=e;return t.account.name}},{sortable:!1,flex:1,field:"fullName",headerName:"Name",minWidth:160},{sortable:!1,flex:1,field:"email",headerName:"Email address",minWidth:260},{sortable:!1,flex:1,field:"contact",headerName:"Contact user",minWidth:160,renderCell:e=>{let{row:i}=e;if(i.isContact)return(0,t.jsx)(f.f,{direction:"row",width:"100%",alignItems:"center",justifyContent:"flex-start",children:(0,t.jsx)(O.default,{color:"error"})})}},{sortable:!1,flex:1,field:"phone",minWidth:160,headerName:"Phone"},{sortable:!1,flex:1,field:"position",minWidth:160,headerName:"Position"},{sortable:!1,flex:1,width:15,field:"role",minWidth:160,headerName:"Role"}],eg=(0,i.useMemo)(()=>eh.map(e=>({...e.user,id:e.id,position:e.position,isContact:e?.isContact,role:e?.role,locations:e?.userAccountLocations?.map(e=>e?.location?.locationId)||[],account:e.account})),[eh]);return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:X(eq),children:[(0,t.jsx)(z.f,{sx:{zIndex:1e5},open:ed||em,children:(0,t.jsx)(V.f,{color:"secondary"})}),!!P&&(0,t.jsx)(U.f,{variant:"filled",severity:"info",color:"info",sx:{marginBottom:2},children:P}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(q,{control:Y,errors:Z,propertyOwner:en,canSelectAccount:!l,setValue:ee})}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(n.e,{defaultValue:null,name:"manager",control:Y,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(y.f,{value:i,onChange:(e,t)=>a(t),label:"Select manager",loading:ey,onOpen:()=>e$(),onSearchChange:J,options:e_,error:!!Z?.manager,helperText:Z?.manager?.message,variant:"standard",color:"secondary"})}})}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(n.e,{defaultValue:null,name:"name",control:Y,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(T.f,{fullWidth:!0,label:"Name",variant:"standard",color:"secondary",value:i,onChange:a,error:!!Z.name,helperText:Z.name?.message,InputLabelProps:{shrink:!!i}})}})}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(n.e,{defaultValue:null,name:"access",control:Y,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(T.f,{fullWidth:!0,multiline:!0,rows:4,variant:"filled",color:"secondary",placeholder:"Access information",sx:{"& .MuiFilledInput-root":{paddingTop:1}},value:i,onChange:a,error:!!Z.access,helperText:Z.access?.message})}})}),Q&&(0,t.jsx)(f.f,{mb:2,children:(0,t.jsx)(n.e,{name:"status",control:Y,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(G.f,{value:i||"",onChange:a,options:k.f,label:"Status",fullWidth:!0,error:!!Z.status,helperText:Z.status?.message,variant:"standard",color:"secondary"})}})}),(0,t.jsxs)(f.f,{children:[(0,t.jsx)(n.e,{name:"permitsRequired",control:Y,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(d.f,{control:(0,t.jsx)(o.f,{color:"secondary",checked:i||!1,onChange:e=>a(e.target.checked)}),label:"Permits required"})}}),(0,t.jsx)(U.f,{severity:"info",sx:{marginY:1,backgroundColor:"rgba(30, 136, 229, 0.1)","& .MuiAlert-icon":{color:"secondary.main"},"& .MuiAlert-message":{color:"secondary.main"}},children:"Please indicate whether permits are required for this site. This can then be used to prompt reminders to upload permits for work orders at this site."})]}),Q&&(0,t.jsx)(f.f,{mt:3,children:(0,t.jsx)(W,{value:es,onChange:eo,excludeAccountIds:en?.value?[en?.value]:void 0})}),Q&&eh.length>0&&(0,t.jsxs)(f.f,{mb:2,mt:2,children:[(0,t.jsxs)(f.f,{direction:"row",alignItems:"center",mb:1,children:[(0,t.jsx)(_.f,{sx:{fontSize:18,fontWeight:300,color:"gray"},children:"Customer users"}),(0,t.jsx)(H,{title:"Please select the users you would like to link to this site by checking\n                the box beside their name. This will then allow you to assign work\n                orders to them for this site.",children:(0,t.jsx)(u.default,{sx:{fontSize:22,marginLeft:1,color:"gray"}})})]}),(0,t.jsx)(L.s,{columns:eb,loading:eI,rows:eg,checkboxSelection:!0,rowSelectionModel:er,onRowSelectionModelChange:e=>{ee("users",e)},sx:{"& .MuiCheckbox-root":{"&.Mui-checked":{color:"secondary.main"}}}}),(0,t.jsx)(n.e,{name:"users",control:Y,render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)("input",{value:i,onChange:a,type:"hidden"})}})]})]})}],359786)},320861,e=>{"use strict";let t=["minutes","hours","days"],i=e=>e?"n/a"===e.unit?{time:null,unit:"n/a"}:null!=e.time||e.unit?{time:e.time??null,unit:e.unit??null}:null:null;e.s(["b",0,t,"F",0,"n/a","u",0,(e,t)=>"n/a"===t?"N/A":null!=e&&t?`${e} ${t}`:"-","p",0,e=>t.some(t=>t===e),"L",0,e=>"n/a"===e,"r",0,(e,t)=>"n/a"===t?{time:null,unit:"n/a"}:{time:e??null,unit:t??null},"H",0,(e,t,a)=>i(e)??i(t)??i(a)??{time:null,unit:null},"c",0,[{label:"Minutes",value:"minutes"},{label:"Hours",value:"hours"},{label:"Days",value:"days"},{label:"N/A",value:"n/a"}]])},262999,e=>{"use strict";var t=e.i(936641);e.s(["f",()=>t.f])},706692,e=>{"use strict";var t=e.i(587369);e.s(["f",()=>t.f])}]);