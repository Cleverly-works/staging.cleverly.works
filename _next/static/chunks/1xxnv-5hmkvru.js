(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,864883,e=>{"use strict";var t=e.i(890350);let r=[{value:t.T.VERIFIED,label:"Verified",color:"success"},{value:t.T.UNVERIFIED,label:"Unverified",color:"danger"}];e.s(["f",0,r])},851123,e=>{"use strict";var t=e.i(159080);let r=t.f`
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
`,i=t.f`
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
`,a=t.f`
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
`,o=t.f`
  query GetAssetsCategoryWithWhere($where: Taxonomy_bool_exp, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(where: $where, limit: $limit, offset: $offset, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,s=t.f`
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
`;let c=t.f`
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
`,p=t.f`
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
`,y=t.f`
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
`,q=t.f`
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
`,b=t.f`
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
`,T=t.f`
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
`,w=t.f`
  query GetSlasForSelectNew($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    items: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      label: name
      value: id
    }
  }
`,A=t.f`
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
`,C=t.f`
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
`;e.s(["V",0,m,"M",0,f,"J",0,j,"c",0,y,"m",0,l,"_",0,n,"W",0,o,"B",0,s,"a",0,k,"v",0,x,"S",0,C,"Z",0,A,"X",0,r,"D",0,g,"Y",0,d,"g",0,v,"b",0,h,"h",0,p,"o",0,$,"j",0,T,"O",0,b,"d",0,_,"T",0,q,"U",0,w,"i",0,i,"e",0,a,"z",0,I,"A",0,S,"p",0,c,"P",0,u])},690374,e=>{"use strict";let t=(e,t)=>{let r=document.createElement("a");"string"==typeof r.download?(document.body.appendChild(r),r.download=t,r.href=e,r.click(),document.body.removeChild(r)):location.replace(e)};e.s(["h",0,(e,r)=>{let i=URL.createObjectURL(e);try{t(i,r)}finally{window.setTimeout(()=>URL.revokeObjectURL(i),1e3)}},"f",0,t])},938504,e=>{"use strict";let t=e=>String(e).padStart(2,"0");e.s(["f",0,function(e){let r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=new Date(e),a=`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`;return r?`${a} ${t(i.getHours())}:${t(i.getMinutes())}`:a}])},544005,e=>{"use strict";e.s(["f",0,(e,t)=>{let r={...e};return Object.entries(t).forEach(e=>{let[t,i]=e;void 0===r[t]&&(r[t]=i)}),r}])},827010,e=>{"use strict";var t=e.i(159080);e.i(851123);let r=t.f`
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
`,i=t.f`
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
`,a=t.f`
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
`,o=t.f`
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
`,s=t.f`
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
`,u=t.f`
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
`,c=t.f`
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
`,p=t.f`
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
`,h=t.f`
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
`,$=t.f`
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
`,y=t.f`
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
`,v=t.f`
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
`,q=t.f`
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
`,b=t.f`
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
`;let _=t.f`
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
`;let I=t.f`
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
`,T=t.f`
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
`,w=t.f`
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
`;e.s(["V",0,i,"i",0,r,"_",0,g,"B",0,n,"v",0,a,"d",0,T,"r",0,o,"O",0,I,"f",0,b,"$",0,s,"C",0,l,"o",0,u,"q",0,d,"g",0,S,"Z",0,c,"Y",0,x,"k",0,m,"j",0,_,"U",0,f,"N",0,y,"T",0,h,"P",0,$,"h",0,w,"J",0,q,"p",0,v,"Q",0,p])},39059,e=>{"use strict";var t=e.i(159080);let r=t.f`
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
`,n=t.f`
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
`;e.s(["u",0,u,"q",0,n,"_",0,s,"x",0,i,"k",0,r,"f",0,o,"l",0,l,"V",0,a])},506656,e=>{"use strict";e.s(["f",0,(e,t)=>{let r=Math.pow(10,t);return Math.round(e*r)/r}])},694923,e=>{"use strict";e.s(["f",0,[{text:"Reactive",value:"reactive",context:"#2EE6CA"},{text:"Planned Maintenance",value:"ppm",context:"#D67EFF"},{text:"Quote",value:"quote",context:"#7D7"},{text:"Compliance",value:"cppm",context:"#CC7429"}]])},51196,152658,e=>{"use strict";var t=e.i(159080);let r=t.f`
  mutation AddBankAccount($objects: [BankAccount_insert_input!]!) {
    insert_BankAccount(objects: $objects) {
      returning {
        id
        stripeId
        accountNumber
        routingNumber
        bic
        iban
        status
        createdAt
      }
    }
  }
`,i=t.f`
  mutation UpdateBankAccount($id: Int!, $changes: BankAccount_set_input) {
    update_BankAccount_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;e.s(["R",0,r,"b",0,i],51196);var a=e.i(426778);let n=(0,a.t)().shape({bank:(0,a.x)().required(),accountNumber:(0,a.x)().required(),bic:(0,a.x)().required(),iban:(0,a.x)().required(),routingNumber:(0,a.x)().required(),showInInvoice:(0,a.g)()});e.s(["f",0,n],152658)},681700,201609,642546,e=>{"use strict";var t,r=e.i(391398),i=e.i(432171),a=e.i(159080);let n=a.f`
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
`,s=a.f`
  mutation UpdateNote($id: Int!, $change: Note_set_input) {
    update_Note_by_pk(pk_columns: { id: $id }, _set: $change) {
      id
      comments
    }
  }
`;var l=e.i(422411),u=e.i(424894),d=e.i(813843),c=e.i(115871),m=e.i(652148),f=e.i(426778);let p=(0,f.t)().shape({comments:(0,f.x)().required()});var h=e.i(776204),$=e.i(21557),y=e.i(594301);let v=e=>{let{defaultValues:t,refetchQueries:i,noteId:a,entity:n,entityId:f,close:v}=e,b=(0,$.f)(),{user:_}=(0,y.f)(),{errors:g,handleSubmit:I,register:x}=(0,l.G)({defaultValues:{...t},resolver:(0,u.yupResolver)(p)}),[S]=(0,h.f)(o,{refetchQueries:i,onCompleted:()=>{b.show({content:"Note added successfully",severity:"success"}),v()},onError:e=>{b.show({content:`Error: ${e.message}`,severity:"error"})}}),[T]=(0,h.f)(s,{refetchQueries:i,onCompleted:()=>{b.show({content:"Note updated successfully",severity:"success"}),v()},onError:e=>{b.show({content:`Error: ${e.message}`,severity:"error"})}}),w=async e=>{a?await T({variables:{id:a,change:{...e,accountId:_.accountId,userId:_.id}}}):await S({variables:{accountId:_.accountId,comments:e.comments,entity:n,entityId:f,userId:_.id}})};return(0,r.jsx)("form",{id:"offCanvasForm",onSubmit:I(w),children:(0,r.jsxs)(d.f,{marginBottom:3,children:[(0,r.jsx)(c.f,{sx:{...q.title,marginBottom:2},children:"Title"}),(0,r.jsx)(m.f,{fullWidth:!0,multiline:!0,rows:4,variant:"filled",color:"secondary",placeholder:"Comments",name:"comments",inputRef:x,error:!!g.comments,helperText:g.comments?.message})]})})},q={title:{fontSize:"16px",fontWeight:300,marginBottom:"15px",color:"gray"}};var b=e.i(74633),_=e.i(362537),g=e.i(497844),I=e.i(285835);let x=e=>{let{note:t=[],loading:i,handleClick:a,userId:n,reference:o}=e,s=[{field:"comments",headerName:"Title",flex:1,sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(d.f,{direction:"row",overflow:"auto",height:"100%",paddingTop:2,children:(0,r.jsx)(d.f,{overflow:"auto",children:(0,r.jsx)(I.f,{maxLength:10,children:t.comments})})})}},{field:"user",headerName:"By",flex:1,sortable:!1},{field:"date",headerName:"Created",flex:1,sortable:!1},{field:"actions",headerName:"",width:50,sortable:!1,renderCell:e=>{let{row:t}=e;return n===t.userId?(0,r.jsx)(g.f,{actions:[{icon:"edit",onClick:e=>{e.stopPropagation(),a(e,t)},tooltip:"Edit"}]}):null}}];return(0,r.jsx)(b.s,{...o,columns:s,loading:i,rows:t.map(e=>({id:e.id,userId:e.userId,comments:e.comments,user:`${e.user?.nameFirst} ${e.user?.nameLast}`,date:(0,_.default)(e.createdAt).format("DD/MM/YYYY"),actions:""})),autoHeight:!0})};var S=e.i(411331),T=e.i(871931),w=e.i(760981),A=e.i(302966),C=e.i(886779),j=e.i(356119),k=e.i(747112),N=e.i(280445),H=e.i(755548),F=e.i(122965);let M=(0,N.f)(T.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;e.s(["f",0,e=>{let{entity:t,entityId:a,title:o="Note"}=e,s=(0,S.f)(),{user:l}=(0,y.f)(),{reference:u,pagination:d}=(0,F.f)({initialSort:[{item:"createdAt",order:"desc"}]}),{loading:c,data:{note:m}={note:[]}}=(0,i.t)(n,{variables:{entity:t,entityId:a,...d},skip:!a}),f=(e,i)=>{e.preventDefault(),e.stopPropagation();let n={...i};s.show({content:(0,r.jsx)(v,{defaultValues:n,noteId:i?.id,entity:t,entityId:a,close:s.close,refetchQueries:["GetNotes"]}),title:i?.id?"Edit note":"Add note"})};return(0,r.jsxs)(M,{defaultExpanded:!0,children:[(0,r.jsx)(A.f,{expandIcon:(0,r.jsx)(k.f,{}),children:(0,r.jsx)(C.f,{direction:"row",alignItems:"center",justifyContent:"space-between",width:"100%",pr:1,children:(0,r.jsx)(j.f,{typography:"h6",children:o})})}),(0,r.jsxs)(w.f,{sx:{pt:0},children:[(0,r.jsx)(x,{note:m,reference:u,loading:c,handleClick:f,userId:l.id}),(0,r.jsx)(()=>(0,r.jsx)(C.f,{width:"100%",pt:2,justifyContent:"center",alignItems:"center",children:(0,r.jsx)(H.f,{variant:"contained",color:"secondary",onClick:e=>f(e),size:"small",children:"Add"})}),{})]})]})}],681700);var L=e.i(191788),U=e.i(203828),E=e.i(472552),G=e.i(443103),D=e.i(88152),R=e.i(76381),O=e.i(891723),P=e.i(877341),W=e.i(890350);let V=`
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
`,B=a.f`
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
      ${V}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,J=a.f`
  query GetFinancialJobCustomer($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstanding
      customerTotal
      customerVatTotal
      customerExpensesTotal
      ${V}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,Y=a.f`
  query GetFinancialJobSupplier($where: Job_bool_exp, $limit: Int, $offset: Int, $order: [Job_order_by!]) {
    jobs: Job(where: $where, limit: $limit, offset: $offset, order_by: $order) {
      amountOutstandingSupplier
      supplierTotal
      ${V}
    }
    meta: Job_aggregate(where: $where) {
      aggregate {
        totalCount: count
      }
    }
  }
`,z=["GetFinancialJob","GetFinancialJobCustomer","GetFinancialJobSupplier"];var Q=e.i(948574),K=e.i(498681),Z=e.i(218659),X=e.i(529422),ee=e.i(60903),et=e.i(951510),er=e.i(879436),ei=e.i(938504);let ea=e=>void 0!==e&&Number.isFinite(Number(e))?(0,er.f)(e):"-",en=function(e,t){let{numberPrefix:r="",numberSuffix:i="",omitFinancialColumnsFromExport:a=!1}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n="customer"===t||"tenant"===t,o="supplier"===t;return e.map(e=>{let t=e.manager?`${e.manager.nameFirst} ${e.manager.nameLast}`:"Unassigned",s=e.scheduledAt?(0,ei.f)(e.scheduledAt,!0):e.timingStart?(0,ei.f)(e.timingStart,!0):"-",l=e.customerRebateAmount>0?e.customerVatTotal-e.customerRebateAmount-e.supplierTotal:e.customerTotal-e.supplierTotal;return o?{id:`${r} ${e.number} ${i}`,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",scheduleDate:s,created:(0,ei.f)(e.createdAt),status:e.status}:n?{id:`${r} ${e.number} ${i}`,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",ref:e.reference,...a?{}:{jobTotal:ea(e.customerVatTotal),expensesAmountCustomer:ea(e.customerExpensesTotal)},priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",manager:t,location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",scheduleDate:s,created:(0,ei.f)(e.createdAt),status:e.status}:{id:`${r} ${e.number} ${i}`,type:e.type,invoiceNumber:e.invoices?.[0]?.invoiceNumber||"-",ref:e.reference,...a?{}:{jobTotal:ea(e.customerVatTotal),expensesAmountCustomer:ea(e.customerExpensesTotal),supplierAmount:ea(e.supplierVatTotal),expensesAmountSupplier:ea(e.supplierExpensesTotal),revenue:ea(l)},priority:e.sla?.name||"-",service:e.service?.name||"-",description:e.description||"-",manager:t,location:e.location?.name||"-",sublocation:e.sublocation?.name||"-",supplier:e.supplier?.name||"-",scheduleDate:s,created:(0,ei.f)(e.createdAt),status:e.status}})};var eo=e.i(93198),es=e.i(889231),el=e.i(360364),eu=e.i(624841),ed=e.i(799083),ec=e.i(152078),em=e.i(683125),ef=e.i(740790),ep=e.i(514707),eh=e.i(722394),e$=e.i(10945),ey=e.i(824451),ev=e.i(655477);let eq={customerId:null,endDate:null,slaId:null,locationId:null,sublocationId:null,managerId:null,tags:null,startDate:null,status:null,supplierId:null,userId:null,customerManager:null,customerManagerId:null,locationManager:null,locationManagerId:null,showCanceled:!1,q:null,id:null,meta:null,jobNumber:null,invoiceNumber:null,isChangedStatusSelect:null,noAssignToMeFilter:null},eb=e=>{let{filters:t,defaultFilters:r}=e,i=[];return(t.q||r.q)&&i.push({_or:[{reference:{_ilike:t.q||r.q}},{title:{_ilike:t.q||r.q}},{number:{_ilike:t.q||r.q}},{Invoices:{invoiceNumber:{_ilike:t.q||r.q}}}]}),(t.startDate||t.endDate||r.startDate||r.endDate)&&i.push({_or:[{_and:[{timingStart:{_gte:t.startDate||r.startDate}},{timingStart:{_lte:t.endDate||r.endDate}}]},{_and:[{scheduledAt:{_gte:t.startDate||r.startDate}},{scheduledAt:{_lte:t.endDate||r.endDate}}]}]}),(t.status?.length||r.status?.length)&&i.push({status:{_in:t.status||r.status}}),(t.customerId||r.customerId)&&i.push({customerId:{_eq:t.customerId||r.customerId}}),(t.supplierId||r.supplierId)&&i.push({supplierId:{_eq:t.supplierId||r.supplierId}}),(t.managerId||r.managerId)&&i.push({managerId:{_eq:t.managerId||r.managerId}}),(t.locationId||r.locationId)&&i.push({locationId:{_eq:t.locationId||r.locationId}}),(t.sublocationId||r.sublocationId)&&i.push({sublocationId:{_eq:t.sublocationId||r.sublocationId}}),(t.locationManagerId||r.locationManagerId)&&i.push({Location:{managerId:{_eq:t.locationManagerId||r.locationManagerId}}}),(t.userId||r.userId)&&i.push({_or:[{customerUserId:{_eq:t.userId||r.userId}},{supplierUserId:{_eq:t.userId||r.userId}}]}),(t.tags||r.tags)&&i.push({Taxonomy:{_and:[{entity:{_eq:"Job"}},{Taxonomy:{status:{_eq:"active"},_and:[{id:{_in:t.tags||r.tags}},{type:{_eq:"tags"}}]}}]}}),(t.showCanceled??r.showCanceled)||i.push({status:{_neq:"canceled"}}),{type:{_in:["reactive","ppm"]},_and:i}},e_=(e,t)=>t?e.map(e=>{if("amountOutstanding"in e){let{amountOutstanding:t}=e;return{amountOutstandingSupplier:t}}return e}):e;e.s(["P",0,eq,"m",0,e_,"N",0,eb],201609);var eg=e.i(827010),eI=e.i(851123);let ex=e=>{let{open:t=!1,close:i=()=>{},filterType:a="",setFilters:n=()=>{},initialFilters:o={...eq,filterType:""},filtersVisibilityModel:s={}}=e,{hasRole:u,user:c}=(0,y.f)(),{query:f}=(0,U.useRouter)(),[p,h]=(0,e$.f)({key:`form_data_issues_${a}`,initialValue:{...eq}}),{control:$,handleSubmit:v,register:q,reset:b,watch:_,getValues:g}=(0,l.G)({defaultValues:p}),I=_("locationId"),{customerValues:x,userValues:S,supplierValues:T,slaValues:w,sublocationValues:A,customerManagerValues:C,locationManagerValues:j,propertyValues:k}=(e=>{let{initialFilters:t,locationIdWatch:r}=e,{user:i}=(0,y.f)(),[a,n]=(0,L.useState)(""),[o,s]=(0,L.useState)(""),[l,u]=(0,L.useState)(""),[d,c]=(0,L.useState)(""),[m,f]=(0,L.useState)(""),[p,h]=(0,L.useState)(""),[$,v]=(0,L.useState)(""),[q,b]=(0,L.useState)(""),[_,{loading:g,data:{items:I}={items:[]}}]=(0,P.f)(eg.Q,{fetchPolicy:"network-only",variables:{accountId:i.accountId,limit:50,offset:0,q:""!==l?`%${l}%`:null}}),[x,{loading:S,data:{items:T}={items:[]}}]=(0,P.f)(eg.k,{fetchPolicy:"network-only",variables:{adminId:i.adminId,subtype:"reactive",limit:50,offset:0,q:""!==p?`%${p}%`:null}}),[w,{loading:A,data:{items:C}={items:[]}}]=(0,P.f)(eg.r,{variables:{limit:50,offset:0,q:""!==d?`%${d}%`:null}}),[j,{loading:k,data:{items:N}={items:[]}}]=(0,P.f)(eI.j,{variables:{where:{status:{_eq:"active"},Account_Locations:{accountId:{_eq:t.customerId}},name:{_ilike:""!==m?`%${m}%`:null}},limit:50,offset:0}}),[H,{loading:F,data:{items:M}={items:[]}}]=(0,P.f)(eg.j,{variables:{locationId:r?.value,limit:50,offset:0,q:""!==$?`%${$}%`:null}}),[U,{loading:E,data:{items:G}={items:[]}}]=(0,P.f)(eg.U,{variables:{where:{type:{_eq:"supplier"},name:{_ilike:""!==q?`%${q}%`:null}},limit:50,offset:0}}),[D,{data:{items:R}={items:[]},loading:O}]=(0,P.f)(eg.O,{variables:{accountId:i.accountId,limit:50,offset:0,q:""!==a?`%${a}%`:null}}),[W,{data:{items:V}={items:[]},loading:B}]=(0,P.f)(eg.Q,{variables:{accountId:i.adminId,limit:50,offset:0,q:""!==o?`%${o}%`:null}});return{customerManagerValues:{loading:O,onOpen:()=>D(),options:R,onSearchChange:n},locationManagerValues:{loading:B,onOpen:()=>W(),options:V,onSearchChange:s},userValues:{loading:g,onOpen:()=>_(),options:I,onSearchChange:u},customerValues:{loading:A,onOpen:()=>w(),options:C,onSearchChange:c},propertyValues:{loading:k,onOpen:()=>j(),options:N,onSearchChange:f},slaValues:{loading:S,onOpen:()=>x(),options:T,onSearchChange:h},sublocationValues:{loading:F,onOpen:()=>H(),options:M,onSearchChange:v},supplierValues:{loading:E,onOpen:()=>U(),options:G,onSearchChange:b}}})({initialFilters:o,locationIdWatch:I});(0,L.useEffect)(()=>{let e={filterType:o.filterType,customerId:p?.customerId?.value||null,endDate:p?.endDate||null,slaId:p?.slaId?.map(e=>{let{value:t}=e;return t})||null,locationId:p?.locationId?.value||null,sublocationId:p?.sublocationId?.value||null,managerId:p?.managerId?c.id:null,tags:p?.tags?.map(e=>{let{value:t}=e;return t})||null,startDate:p?.startDate||null,status:p?.status&&p?.status?.length>0?p.status.map(e=>{let{value:t}=e;return t}):null,supplierId:p.supplierId?.value||null,userId:p?.userId?.value||null,customerManagerId:p?.customerManager?.value||null,locationManagerId:p?.locationManager?.value||null,showCanceled:p?.showCanceled??!1,q:p?.q?`%${p.q}%`:null,id:p?.q&&"id"in o&&/^\d+$/.test(p.q)?Number(p.q):null,meta:p?.q&&"meta"in o&&/^\d+$/.test(p.q)?{invoiceNumbers:[p.q]}:null,jobNumber:p?.q&&"jobNumber"in o&&/^\d+$/.test(p.q)?String(p.q):null,invoiceNumber:p?.q&&"jobNumber"in o&&/^\d+$/.test(p.q)?Number(p.q):null,isChangedStatusSelect:!!p.status?.length||null};b({...p}),n(e)},[p,o,b,n,c.id]);let N=e=>{let t=!0;return e in s&&!s[e]&&(t=!1),t};return(0,r.jsx)(eT,{keepMounted:!0,open:t,onClose:i,sx:eS.modal,children:(0,r.jsx)("form",{onSubmit:v(()=>{try{let e=g();h(e)}finally{i()}}),children:(0,r.jsx)(ew,{children:(0,r.jsxs)(ef.f,{container:!0,rowSpacing:2,columnSpacing:2,children:[(0,r.jsx)(ef.f,{item:!0,xs:12,children:(0,r.jsx)(m.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",inputRef:q})}),N("status")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"status",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{value:t||[],onChange:(e,t)=>i(t),multiple:!0,limitTags:1,label:"Select status",options:(0,et.D)(f.show),variant:"standard",color:"secondary",fullWidth:!0})}})}),u(["supplier",...Q.z])&&N("user")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"userId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...S,value:t,onChange:(e,t)=>i(t),label:"Select user",variant:"standard",color:"secondary",fullWidth:!0})}})}),u("admin")&&N("tags")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(ev.f,{control:$})}),u("admin")&&N("customer")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"customerId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...x,value:t,onChange:(e,t)=>i(t),label:"Select customer",variant:"standard",color:"secondary",fullWidth:!0})}})}),u(["admin","customer"])&&N("location")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"locationId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...k,value:t,onChange:(e,t)=>i(t),label:"Select location",variant:"standard",color:"secondary",fullWidth:!0})}})}),u("admin")&&N("supplier")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"supplierId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...T,value:t,onChange:(e,t)=>i(t),label:"Select supplier",variant:"standard",color:"secondary",fullWidth:!0})}})}),N("sla")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"slaId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...w,multiple:!0,limitTags:1,value:t||[],onChange:(e,t)=>i(t),label:"Select priority",variant:"standard",color:"secondary",fullWidth:!0})}})}),I&&u("admin")&&N("sublocation")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"sublocationId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...A,value:t,onChange:(e,t)=>i(t),label:"Select sublocation",variant:"standard",color:"secondary",fullWidth:!0})}})}),u([...Q.f,...Q.G])&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"locationManager",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...j,value:t,onChange:(e,t)=>i(t),color:"secondary",variant:"standard",label:"Select location manager",fullWidth:!0})}})}),(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"startDate",control:$,render:e=>(0,r.jsx)(eA,{...e,label:"Start date",slotProps:{textField:{variant:"standard"}}})})}),(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"endDate",control:$,render:e=>(0,r.jsx)(eA,{...e,label:"End date",slotProps:{textField:{variant:"standard"}}})})}),u([...Q.f])&&N("customerManager")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"customerManager",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ey.f,{...C,value:t,onChange:(e,t)=>i(t),color:"secondary",variant:"standard",label:"Select account manager",fullWidth:!0})}})}),u([...Q.f,...Q.z,...Q.Q])&&N("manager")&&(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"managerId",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ec.f,{control:(0,r.jsx)(ed.f,{color:"secondary",checked:t,onChange:e=>i(e.target.checked)}),label:"Assigned to me"})}})}),(0,r.jsx)(ef.f,{item:!0,xs:12,md:6,children:(0,r.jsx)(l.e,{name:"showCanceled",control:$,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(ec.f,{control:(0,r.jsx)(ed.f,{color:"secondary",checked:t,onChange:e=>i(e.target.checked)}),label:"Include canceled jobs"})}})}),(0,r.jsxs)(d.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:eS.bottomButtons,children:[(0,r.jsx)(H.f,{variant:"contained",color:"danger",onClick:()=>void(h({...eq}),i()),children:"Cancel"}),(0,r.jsx)(H.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})})},eS={modal:{width:"40%"},bottomButtons:{marginTop:"20px"}},eT=(0,ep.f)(em.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"})),ew=(0,ep.f)(D.f)(()=>({padding:"24px",maxWidth:"700px",maxHeight:"100vh",overflowY:"scroll"})),eA=(0,ep.f)(eh.f)(()=>({"&.MuiFormControl-root.MuiTextField-root":{width:"100%"}}));var eC=((t=eC||{}).Service="{'Service': {'name': 'ORDER'}}",t.SLA="{'SLA': {'name': 'ORDER'}}",t.Customer="{'Customer': {'name': 'ORDER'}}",t.Location="{'Location': {'name': 'ORDER'}}",t.LocationManager="{'Location': {'Manager': {'fullName': 'ORDER'}}}",t.Supplier="{'Supplier': {'name': 'ORDER'}}",t);let ej={width:"100%",height:"100%"},ek={padding:"16px 0px",height:"calc(80vh - 22px)"},eN={fontWeight:600,marginBottom:"15px"};e.s(["f",0,e=>{let{initialFilters:t,defaultFilters:a={},filtersVisibilityModel:n,columnVisibilityModel:o={}}=e,{user:s,hasRole:l}=(0,y.f)(),u=(0,K.f)(),m=(0,$.f)(),f=u.admin.jobSetting?.jobNumberPrefix||"",p=u.admin.jobSetting?.jobNumberSuffix||"",{pathname:h}=(0,U.useRouter)(),[v,q]=(0,L.useState)(!1),[I,x]=(0,L.useState)({...t}),S=(0,eo.r)(),T=l("admin_user"),w=s.accountType===W.d.SUPPLIER,A=u.hasUserModule("finances"),C=(0,L.useMemo)(()=>(e=>{switch(e){case W.d.ADMIN:return B;case W.d.SUPPLIER:return Y;default:return J}})(s.accountType),[s.accountType]),j=l("admin")&&!T||l("customer")&&(!l("customer_user")||A)||T&&A,k=l("admin")&&!T||l(["supplier_owner","supplier_manager","supplier_user"])||l("supplier_contractor")&&A||T&&A,N=l("admin")&&(!T||A),M=T&&!A,{reference:V,pagination:er,order:ei}=(0,F.f)(),ea=(0,L.useMemo)(()=>eb({filters:I,defaultFilters:a}),[I,a]),ed=(0,L.useMemo)(()=>e_(ei,w),[w,ei]),{data:{jobs:ec,meta:em}={jobs:[],meta:{aggregate:{totalCount:0}}},loading:ef}=(0,i.t)(C,{variables:{where:ea,...er,order:ed}}),[ep,{loading:eh}]=(0,P.f)(C),e$=async()=>{let{data:e,error:t}=await ep({variables:{where:ea,order:ed}});if(t||!e)return void m.show({content:"Error exporting work orders",severity:"error"});let r=en(e.jobs,s.accountType,{numberPrefix:f,numberSuffix:p,omitFinancialColumnsFromExport:M}),i=e.jobs[0]?.id||"New-report",a="data:application/octet-stream,"+encodeURIComponent(E.default.unparse(r,{escapeFormulae:/^[=+@\t\r]/}));(0,ee.f)(a,`${i}-work-orders.csv`)},ey=(0,L.useCallback)(e=>{U.default.push(`/dashboard/issues/manage?id=${e.number}`)},[]),ev=(0,L.useCallback)(e=>{e?.number&&U.default.push(`/dashboard/issues/view?id=${e.number}`)},[]),eq=(0,L.useCallback)(e=>l("admin")?[{icon:"info",tooltip:"Info",onClick:()=>ev(e)},{icon:"edit",tooltip:"Edit",onClick:()=>ey(e)}]:[{icon:"info",tooltip:"Info",onClick:()=>ev(e)}],[ev,ey,l]),eg=(0,L.useMemo)(()=>[{headerName:"Job ID",field:"number",sortable:!0,flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(X.f,{id:t.id,number:t.number,openCanvas:!0,type:t.type,numberPrefix:f,numberSuffix:p})}},{headerName:"Invoice number",field:"invoiceNumber",sortable:!0,flex:1,minWidth:100},{headerName:"Reference",field:"ref",sortable:!1,flex:1,minWidth:100},{minWidth:300,field:"tags",headerName:"Tags",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(el.f,{row:t,refetchQueries:z,entity:"Job"})}},{headerName:"Service",field:"{'Service': {'name': 'ORDER'}}",sortable:!0,flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return t.service}},{headerName:"Priority",field:"{'SLA': {'name': 'ORDER'}}",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return t.priority}},{headerName:"Customer",field:"{'Customer': {'name': 'ORDER'}}",minWidth:200,flex:1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{color:"secondary",href:`/dashboard/customers/view?id=${t.customer?.id}`,noWrap:!t.customer,children:t.customer?.name||"-"})}},{headerName:"Location",field:"{'Location': {'name': 'ORDER'}}",minWidth:300,flex:1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{color:"secondary",href:`/dashboard/properties/view?id=${t.location?.id}`,noWrap:!t.location||l(["supplier","tenant"]),children:t.location?.name||"-"})}},{minWidth:180,flex:1,field:"{'Location': {'Manager': {'fullName': 'ORDER'}}}",headerName:"Location Manager",renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{noWrap:!t.location?.manager?.id,color:"secondary",href:`/dashboard/users/view?id=${t.location?.manager?.id}`,children:t.location?.manager?.fullName})}},{headerName:"Customer (NET)",field:"customerTotal",minWidth:150,sortable:!0,flex:1,renderCell:e=>{let{row:t}=e;return`\xa3${(+(t.customerNet??0)).toFixed(2)}`}},{headerName:"Amount Outstanding",field:"amountOutstanding",sortable:!0,minWidth:150,flex:1,valueFormatter:e=>`\xa3${(+(e??0)).toFixed(2)}`},{headerName:"Supplier (NET)",field:"supplierTotal",minWidth:150,sortable:!0,flex:1,renderCell:e=>{let{row:t}=e;return`\xa3${(+(t.supplierNet??0)).toFixed(2)}`}},{headerName:l("admin")?"Net Revenue":"Revenue",field:"revenue",minWidth:150,sortable:!0,flex:1,valueFormatter:e=>`\xa3${(+(e??0)).toFixed(2)}`},{headerName:"Scheduled",field:"scheduledAt",minWidth:130,flex:1},{headerName:"Created",field:"createdAt",flex:1,minWidth:100},{headerName:"Supplier",field:"{'Supplier': {'name': 'ORDER'}}",flex:1,minWidth:140,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(es.f,{color:"secondary",noWrap:!l("admin")||!t.supplier,href:`/dashboard/suppliers/view?id=${t.supplier?.id}`,children:t.supplier?.name||""})}},{headerName:"Status",field:"status",flex:1,minWidth:100,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(eu.f,{value:t.status})}},{headerName:"Actions",field:"actions",sortable:!1,minWidth:130,flex:1,renderCell:e=>{let{row:t}=e;return(0,r.jsx)(g.f,{actions:eq(t)})}}],[eq,l,f,p]),eI=(0,L.useMemo)(()=>ec.map(e=>{let t=e.scheduledAt?(0,_.default)(e.scheduledAt).format("YYYY-MM-DD"):e.timingStart?(0,_.default)(e.timingStart).format("YYYY-MM-DD"):"-";return{id:e.id,jobId:`J ${e.number} `,type:e.type,number:e.number,invoiceNumber:e.invoiceNumber||"-",amountOutstanding:e.amountOutstanding??e.amountOutstandingSupplier??0,ref:e.reference||"-",description:e.description||"-",service:e.service?.name||"-",priority:e.sla?.name||"-",location:e?.location,customerNet:e?.customerTotal,supplierNet:e?.supplierTotal,supplier:e?.supplier,tags:e.tags,onSiteTimingEnd:e.onSiteTimingEnd,jobReportTimingEnd:e.jobReportTimingEnd,quoteReturnedTimingEnd:e.quoteReturnedTimingEnd,revenue:e.revenue||0,scheduledAt:t,customer:e?.customer,createdAt:(0,_.default)(e.createdAt).format("YYYY-MM-DD"),status:e.status}}),[ec]),eS=(0,L.useCallback)(e=>{e.stopPropagation();let r=(0,et.W)({...I,customerId:t.customerId,locationId:t.locationId});U.default.push(`/dashboard/issues/manage${r}`)},[I,t]),eT=(0,L.useMemo)(()=>({ref:l([...Q.O]),"{'Service': {'name': 'ORDER'}}":l(["admin","customer"]),customerTotal:j,supplierTotal:k,revenue:N,"{'Supplier': {'name': 'ORDER'}}":l("admin"),tags:l("admin"),"{'Customer': {'name': 'ORDER'}}":h.includes("suppliers")&&l("admin"),"{'Location': {'Manager': {'fullName': 'ORDER'}}}":l(["admin","customer"]),...o,...Object.fromEntries((e=>{switch(e){case W.d.ADMIN:return[];case W.d.SUPPLIER:return["customerTotal","revenue"];default:return["supplierTotal","revenue"]}})(s.accountType).map(e=>[e,!1]))}),[o,l,h,j,N,k,s.accountType]),ew=(0,L.useMemo)(()=>G.isEqual(I,t)?{title:"No work orders",subtitleFirstLine:"You currently have no work orders set up in the system",subtitleSecondLine:"Click create work orders to get started building.",buttonText:"Create work orders",onAction:eS}:{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."},[I,eS,t]);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(ex,{open:v,close:()=>q(!1),initialFilters:t,filterType:t.filterType,setFilters:x,filtersVisibilityModel:n}),(0,r.jsxs)(d.f,{spacing:2,sx:ej,children:[(0,r.jsxs)(d.f,{width:"100%",direction:"row",justifyContent:"space-between",children:[(0,r.jsx)(H.f,{variant:"contained",startIcon:(0,r.jsx)(O.default,{}),onClick:()=>q(!0),children:"Filters"}),(0,r.jsxs)(d.f,{direction:"row",spacing:2,children:[!l(["supplier","tenant"])&&(0,r.jsx)(H.f,{variant:"contained",color:"secondary",onClick:eS,children:"Create Work Order"}),!S&&(0,r.jsx)(H.f,{startIcon:!eh&&(0,r.jsx)("img",{src:"/static/icons/csv.svg"}),disabled:eh,variant:"contained",color:"success",onClick:e=>{e.stopPropagation(),e$()},children:eh?(0,r.jsx)(R.f,{size:20,color:"secondary"}):"Export"})]})]}),(0,r.jsxs)(D.f,{sx:ek,children:[(0,r.jsx)(c.f,{ml:2,variant:"h5",sx:eN,children:"Work Orders"}),(eI?.length||ef)&&(0,r.jsx)(b.s,{...V,loading:ef,columns:eg,rows:eI,totalCount:em?.aggregate?.totalCount,columnVisibilityModel:eT,autoHeight:!1,onRowClick:e=>ev(e.row),containerHeight:"calc(100% - 52px)"}),!eI?.length&&!ef&&(0,r.jsx)(Z.f,{imageSrc:"/static/icons/no_locations_found.svg",...ew})]})]})]})}],642546)},534971,699737,468156,441353,e=>{"use strict";let t=[{value:"active",label:"Active"},{value:"inactive",label:"Inactive"}];e.s(["v",0,"Default rates must be set for this service before they can be specified for an engineer","e",0,{status:"active",service:void 0,coverageAreas:[],minimumDuration:0,minimumIncrement:0,includeTravelTime:!1,normal:{firstHour:null,subsequentHours:null},ooh:{firstHour:null,subsequentHours:null},premium:{firstHour:null,subsequentHours:null},oohTimes:{},premiumTimes:{},days:[],engineer:null},"s",0,[{value:"monday",label:"Monday"},{value:"tuesday",label:"Tuesday"},{value:"wednesday",label:"Wednesday"},{value:"thursday",label:"Thursday"},{value:"friday",label:"Friday"},{value:"saturday",label:"Saturday"},{value:"sunday",label:"Sunday"}],"P",0,t],534971);var r=e.i(391398),i=e.i(740790),a=e.i(813843),n=e.i(322135),o=e.i(115871),s=e.i(250990),l=e.i(422411),u=e.i(362537);let d=e=>{let t=(0,u.default)(e,"HH:mm",!0);return t.isValid()?t:null};e.s(["f",0,e=>{let{control:t,error:u,name:c,day:m}=e,f=e=>e?d(e):null,p=e=>e?.isValid()?e.format("HH:mm"):null,h="Are you sure you mean 23:59? The last minute of the day will not be included — use 00:00 to run the window to midnight.";return(0,r.jsxs)(i.f,{container:!0,children:[(0,r.jsx)(i.f,{item:!0,xs:2,children:(0,r.jsx)(o.f,{children:m})}),(0,r.jsx)(i.f,{item:!0,xs:10,children:(0,r.jsxs)(a.f,{direction:"row",alignItems:"center",justifyContent:"space-between",spacing:1,children:[(0,r.jsx)(l.e,{control:t,name:`${c}.firstFrom`,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(s.f,{ampm:!1,format:"HH:mm",disableOpenPicker:!0,value:f(t),onChange:e=>i(p(e)),slotProps:{textField:{error:!!u,variant:"standard",color:"secondary",size:"small",sx:{width:"100px"}}}})}}),(0,r.jsx)(o.f,{children:"to"}),(0,r.jsx)(l.e,{control:t,name:`${c}.firstTo`,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(n.f,{open:"23:59"===t,title:h,arrow:!0,placement:"top",children:(0,r.jsx)("span",{children:(0,r.jsx)(s.f,{ampm:!1,format:"HH:mm",disableOpenPicker:!0,value:f(t),onChange:e=>i(p(e)),slotProps:{textField:{error:!!u,variant:"standard",color:"secondary",size:"small",sx:{width:"100px"}}}})})})}}),(0,r.jsx)(o.f,{children:"and"}),(0,r.jsx)(l.e,{control:t,name:`${c}.secondFrom`,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(s.f,{ampm:!1,format:"HH:mm",disableOpenPicker:!0,value:f(t),onChange:e=>i(p(e)),slotProps:{textField:{error:!!u,variant:"standard",color:"secondary",size:"small",sx:{width:"100px"}}}})}}),(0,r.jsx)(o.f,{children:"to"}),(0,r.jsx)(l.e,{control:t,name:`${c}.secondTo`,render:e=>{let{value:t,onChange:i}=e;return(0,r.jsx)(n.f,{open:"23:59"===t,title:h,arrow:!0,placement:"top",children:(0,r.jsx)("span",{children:(0,r.jsx)(s.f,{ampm:!1,format:"HH:mm",disableOpenPicker:!0,value:f(t),onChange:e=>i(p(e)),slotProps:{textField:{error:!!u,variant:"standard",color:"secondary",size:"small",sx:{width:"100px"}}}})})})}})]})})]})}],699737);var c=e.i(280445),m=e.i(498681);let f=(0,c.f)(o.f)(e=>{let{theme:t}=e;return{color:t.palette.text.secondary,backgroundColor:t.palette.action.hover,borderRadius:t.shape.borderRadius,padding:t.spacing(.5,1)}});e.s(["f",0,()=>{let e,t,i=(e=(0,m.f)(),t=e?.admin?.timeZone,{value:"string"==typeof t?.value?t.value:"Europe/London",label:"string"==typeof t?.label?t.label:"Europe/London +00:00"});return(0,r.jsxs)(f,{variant:"body2",children:["Times are in the account timezone (",i.label,")"]})}],468156);var p=e.i(426778);let h=p.x().nullable().test("time-format","Invalid time",e=>!e||null!==d(e)),$=(e,t)=>{let r=d(t);return r&&"00:00"===t&&e&&"00:00"!==e?r.add(1,"day"):r},y=(e,t)=>!!(e.from&&e.to&&t.from&&t.to&&e.from.isBefore(t.to)&&t.from.isBefore(e.to)),v=p.t().shape({firstFrom:h,firstTo:h,secondFrom:h,secondTo:h}),q=p.t().shape({monday:v.nullable(),tuesday:v.nullable(),wednesday:v.nullable(),thursday:v.nullable(),friday:v.nullable(),saturday:v.nullable(),sunday:v.nullable()}),b=p.t().shape({status:p.x().oneOf(t.map(e=>e.value)).required("Status is required"),service:p.t({label:p.x().required("Service is required"),value:p.H().integer().required("Service is required")}).required("Service is required").typeError("Service is required"),priority:p.k().of(p.t({label:p.x().required("Priority is required"),value:p.H().integer().required("Priority is required")}).required("Priority is required").typeError("Priority is required")).required("Priority is required").typeError("Priority is required"),minimumDuration:p.H().integer().min(0).required("Minimum duration is required").typeError("Minimum duration is required"),minimumIncrement:p.H().integer().min(0).required("Minimum increment is required").typeError("Minimum increment is required"),includeTravelTime:p.g().default(!1),normal:p.t({firstHour:p.H().min(0).nullable().typeError("").transform(e=>isNaN(e)?null:e),subsequentHours:p.H().min(0).nullable().typeError("").transform(e=>isNaN(e)?null:e)}),ooh:p.t({firstHour:p.H().min(0).nullable().typeError("").transform(e=>isNaN(e)?null:e),subsequentHours:p.H().min(0).nullable().typeError("").transform(e=>isNaN(e)?null:e)}),premium:p.t({firstHour:p.H().min(0).nullable().typeError("").transform(e=>isNaN(e)?null:e),subsequentHours:p.H().min(0).nullable().typeError("").transform(e=>isNaN(e)?null:e)}),oohTimes:q,premiumTimes:q,days:p.k().of(p.c())}),_=(e,t)=>{let{oohTimes:r,premiumTimes:i}=e;if(!r||!i)return!0;let a=Object.keys(r),n=Object.keys(i);for(let e of a)if(n.includes(e)){let a=r[e],n=i[e];if(a||n){let r=a?.firstFrom?d(a.firstFrom):null,i=a?.firstTo?$(a.firstFrom,a.firstTo):null,o=a?.secondFrom?d(a.secondFrom):null,s=a?.secondTo?$(a.secondFrom,a.secondTo):null,l=n?.firstFrom?d(n.firstFrom):null,u=n?.firstTo?$(n.firstFrom,n.firstTo):null,c=n?.secondFrom?d(n.secondFrom):null,m=n?.secondTo?$(n.secondFrom,n.secondTo):null;if((r||i)&&!(r&&i)||(o||s)&&!(o&&s))return t({path:`oohTimes.${e}`,message:"Incomplete time range"});if((l||u)&&!(l&&u)||(c||m)&&!(c&&m))return t({path:`premiumTimes.${e}`,message:"Incomplete time range"});if(r&&i&&r.isAfter(i)||o&&s&&o.isAfter(s))return t({path:`oohTimes.${e}`,message:"Invalid time range"});if(l&&u&&l.isAfter(u)||c&&m&&c.isAfter(m))return t({path:`premiumTimes.${e}`,message:"Invalid time range"});let f={from:r,to:i},p={from:o,to:s},h={from:l,to:u},v={from:c,to:m};if(y(f,p))return t({path:`oohTimes.${e}`,message:"hours overlap"});if(y(h,v))return t({path:`premiumTimes.${e}`,message:"hours overlap"});if([f,p].some(e=>[h,v].some(t=>y(e,t))))return t({path:`oohTimes.${e}`,message:"hours overlap"})}}return!0},g=p.t().shape({scheduleName:p.x().required("Schedule name is required").typeError("Schedule name is required"),coverageAreas:p.k().of(p.t({id:p.H().integer().required("Coverage area is required"),name:p.x().required("Coverage area is required"),area:p.x().required("Coverage area is required")})).required("Coverage areas are required")}).concat(b).test("no-overlap","hours overlap",function(e){return _(e,this.createError)}),I=p.t().shape({scheduleName:p.x().required("Schedule name is required").typeError("Schedule name is required"),coverageAreas:p.k().of(p.t({id:p.H().integer().required("Coverage area is required"),name:p.x().required("Coverage area is required"),area:p.x().required("Coverage area is required")})).required("Coverage areas are required")}).concat(b).test("no-overlap","hours overlap",function(e){return _(e,this.createError)}),x=p.t().shape({schedule:p.t().shape({label:p.x().required("Schedule is required"),value:p.H().integer().required("Schedule is required"),inputValue:p.x().nullable()}).required("Schedule is required").typeError("Schedule is required"),location:p.k().of(p.t({label:p.x().required("Location is required"),value:p.H().integer().required("Location is required")})).required("Location is required").typeError("Location is required")}).concat(b).test("no-overlap","hours overlap",function(e){return _(e,this.createError)}),S=p.t().shape({scheduleName:p.x().when("$isEdit",{is:!0,then:e=>e.required("Schedule name is required"),otherwise:e=>e.nullable()}),schedule:p.t().when("$isEdit",{is:!1,then:e=>e.shape({label:p.x().required("Schedule is required"),value:p.H().integer().required("Schedule is required"),inputValue:p.x().nullable(),fromSupplierDefaults:p.g()}).required("Schedule is required").typeError("Schedule is required"),otherwise:e=>e.nullable()}),coverageAreas:p.k().of(p.t({id:p.H().integer().required("Coverage area is required"),name:p.x().required("Coverage area is required"),area:p.x().required("Coverage area is required")})).required("Coverage areas are required").typeError("Coverage areas are required"),engineer:p.t({label:p.x().required(),value:p.H().integer().required()}).nullable()}).concat(b).test("no-overlap","hours overlap",function(e){return _(e,this.createError)});e.s(["h",0,x,"x",0,I,"M",0,S,"_",0,g],441353)},928382,37332,e=>{"use strict";var t=e.i(391398),r=e.i(799083),i=e.i(152078),a=e.i(813843),n=e.i(422411),o=e.i(813762);e.s(["f",0,e=>{let{control:s}=e;return(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",spacing:.5,mt:1,children:[(0,t.jsx)(n.e,{name:"includeTravelTime",control:s,render:e=>{let{value:a,onChange:n}=e;return(0,t.jsx)(i.f,{control:(0,t.jsx)(r.f,{color:"secondary",checked:!!a,onChange:e=>n(e.target.checked)}),label:"Include travel time"})}}),(0,t.jsx)(o.p,{title:"Selecting this will mean that travel time is included in calculating job duration for charging purposes.",iconSx:{color:"gray",fontSize:18}})]})}],928382);var s=e.i(98926),l=e.i(511667),u=e.i(21557);e.s(["f",0,e=>{let{refetchQueries:t,onSaved:r}=e,i=(0,s.f)(),a=(0,u.f)(),n=e=>a.show({content:e,severity:"error"}),o=e=>n(e.message||"Unable to save the service schedule"),d=e=>()=>{a.show({content:e,severity:"success"}),i.refetchQueries({include:t}),r()},[c,{isLoading:m}]=(0,l.f)("/service-schedule",{queryKey:"create-service-schedule",method:"POST",onError:o,onCompleted:d("Service schedule was created")}),[f,{isLoading:p}]=(0,l.f)("/service-schedule/:serviceScheduleId",{queryKey:"update-service-schedule",method:"PUT",onError:o,onCompleted:d("Service schedule was updated")});return{createSchedule:e=>c({body:e}),updateSchedule:async(e,t)=>e?f({pathParams:{serviceScheduleId:e},body:t}):void n("Service schedule not found"),isSaving:m||p}}],37332)},639907,e=>{"use strict";e.s(["b",0,e=>{if(!e.service)throw Error("Service not found");return{service:{value:e.service.id,label:e.service.name},schedule:{value:e.id,label:e.name},status:e.status,priority:e.slas?.map(e=>({value:e.sla?.id,label:e.sla?.name})),minimumDuration:e.minimumDuration,minimumIncrement:e.minimumIncrement,includeTravelTime:e.includeTravelTime??!1,coverageAreas:"postcodeAreas"in e&&Array.isArray(e.postcodeAreas)?e.postcodeAreas.map(e=>({id:e.postcode?.id,name:e.postcode?.name,area:e.postcode?.area})):void 0,location:"locations"in e&&Array.isArray(e.locations)?e.locations.map(e=>({value:e.location?.id,label:e.location?.name})):void 0,normal:{firstHour:e.normal.firstHour,subsequentHours:e.normal.subsequentHours},ooh:{firstHour:e.ooh.firstHour,subsequentHours:e.ooh.subsequentHours},premium:{firstHour:e.premium.firstHour,subsequentHours:e.premium.subsequentHours},oohTimes:e.oohTimes,premiumTimes:e.premiumTimes,days:e.days||[]}},"m",0,e=>{if(!e.service)throw Error("Service not found");return{service:{value:e.service.id,label:e.service.name},scheduleName:e.name,status:e.status,priority:e.slas?.map(e=>({value:e.sla?.id,label:e.sla?.name})),minimumDuration:e.minimumDuration,minimumIncrement:e.minimumIncrement,includeTravelTime:e.includeTravelTime??!1,coverageAreas:e.postcodeAreas?.map(e=>({id:e.postcode?.id,name:e.postcode?.name,area:e.postcode?.area})),normal:{firstHour:e.normal.firstHour,subsequentHours:e.normal.subsequentHours},ooh:{firstHour:e.ooh.firstHour,subsequentHours:e.ooh.subsequentHours},premium:{firstHour:e.premium.firstHour,subsequentHours:e.premium.subsequentHours},oohTimes:e.oohTimes,premiumTimes:e.premiumTimes,days:e.days||[]}},"M",0,e=>{if(!e.service)throw Error("Service not found");return{service:{value:e.service.id,label:e.service.name},scheduleName:e.name,schedule:{value:e.id,label:e.name},status:e.status,priority:e.slas?.map(e=>({value:e.sla?.id,label:e.sla?.name})),minimumDuration:e.minimumDuration,minimumIncrement:e.minimumIncrement,includeTravelTime:e.includeTravelTime??!1,coverageAreas:"postcodeAreas"in e&&Array.isArray(e.postcodeAreas)?e.postcodeAreas.map(e=>({id:e.postcode?.id,name:e.postcode?.name,area:e.postcode?.area})):void 0,location:"locations"in e&&Array.isArray(e.locations)?e.locations.map(e=>({value:e.location?.id,label:e.location?.name})):void 0,normal:{firstHour:e.normal.firstHour,subsequentHours:e.normal.subsequentHours},ooh:{firstHour:e.ooh.firstHour,subsequentHours:e.ooh.subsequentHours},premium:{firstHour:e.premium.firstHour,subsequentHours:e.premium.subsequentHours},oohTimes:e.oohTimes,premiumTimes:e.premiumTimes,days:e.days||[],engineer:e.userId?{value:e.userId,label:e.user?.fullName??"Unknown engineer"}:null}},"T",0,e=>{if(!e.service)throw Error("Service not found");return{service:{value:e.service.id,label:e.service.name},scheduleName:e.name,status:e.status,priority:e.slas?.map(e=>({value:e.sla?.id,label:e.sla?.name})),minimumDuration:e.minimumDuration,minimumIncrement:e.minimumIncrement,includeTravelTime:e.includeTravelTime??!1,coverageAreas:e.postcodeAreas?.map(e=>({id:e.postcode?.id,name:e.postcode?.name,area:e.postcode?.area})),normal:{firstHour:e.normal.firstHour,subsequentHours:e.normal.subsequentHours},ooh:{firstHour:e.ooh.firstHour,subsequentHours:e.ooh.subsequentHours},premium:{firstHour:e.premium.firstHour,subsequentHours:e.premium.subsequentHours},oohTimes:e.oohTimes,premiumTimes:e.premiumTimes,days:e.days||[]}}])},933129,e=>{"use strict";e.s(["l",0,e=>{let{form:t,entityId:r}=e;return{entity:"Customer",entityId:r,serviceId:t.service.value,schedule:t.schedule.label,status:t.status,priority:t.priority.map(e=>e.value),minimumDuration:t.minimumDuration,minimumIncrement:t.minimumIncrement,includeTravelTime:t.includeTravelTime??!1,location:t.location?.map(e=>e.value),normal:{firstHour:t.normal.firstHour,subsequentHours:t.normal.subsequentHours},ooh:{firstHour:t.ooh.firstHour,subsequentHours:t.ooh.subsequentHours},premium:{firstHour:t.premium.firstHour,subsequentHours:t.premium.subsequentHours},oohTimes:t.oohTimes,premiumTimes:t.premiumTimes,days:t.days,parentId:t.schedule.value}},"Z",0,e=>{let{form:t,entityId:r}=e;return{entity:"Location",entityId:r,serviceId:t.service.value,schedule:t.scheduleName,status:t.status,priority:t.priority.map(e=>e.value),minimumDuration:t.minimumDuration,minimumIncrement:t.minimumIncrement,includeTravelTime:t.includeTravelTime??!1,coverageAreas:t.coverageAreas?.length?t.coverageAreas.map(e=>e.id):null,normal:{firstHour:t.normal.firstHour,subsequentHours:t.normal.subsequentHours},ooh:{firstHour:t.ooh.firstHour,subsequentHours:t.ooh.subsequentHours},premium:{firstHour:t.premium.firstHour,subsequentHours:t.premium.subsequentHours},oohTimes:t.oohTimes,premiumTimes:t.premiumTimes,days:t.days}},"d",0,e=>{let t,{form:r,entityId:i}=e,a=null;return!r.schedule?.inputValue&&r.schedule?.value&&(t=r.schedule.label,a=r.schedule.fromSupplierDefaults?null:r.schedule.value),r.schedule?.inputValue&&(t=r.schedule.inputValue),r.scheduleName&&(t=r.scheduleName),{entity:"Supplier",entityId:i,serviceId:r.service.value,schedule:t,status:r.status,priority:r.priority.map(e=>e.value),minimumDuration:r.minimumDuration,minimumIncrement:r.minimumIncrement,includeTravelTime:r.includeTravelTime??!1,coverageAreas:r.coverageAreas?.length?r.coverageAreas.map(e=>e.id):null,normal:{firstHour:r.normal.firstHour,subsequentHours:r.normal.subsequentHours},ooh:{firstHour:r.ooh.firstHour,subsequentHours:r.ooh.subsequentHours},premium:{firstHour:r.premium.firstHour,subsequentHours:r.premium.subsequentHours},oohTimes:r.oohTimes,premiumTimes:r.premiumTimes,days:r.days,parentId:a,userId:r.engineer?.value??null}},"_",0,e=>{let{form:t,entity:r,entityId:i}=e;return{entity:r,entityId:i,serviceId:t.service.value,schedule:t.scheduleName,status:t.status,priority:t.priority.map(e=>e.value),minimumDuration:t.minimumDuration,minimumIncrement:t.minimumIncrement,includeTravelTime:t.includeTravelTime??!1,coverageAreas:t.coverageAreas?.length?t.coverageAreas.map(e=>e.id):null,normal:{firstHour:t.normal.firstHour,subsequentHours:t.normal.subsequentHours},ooh:{firstHour:t.ooh.firstHour,subsequentHours:t.ooh.subsequentHours},premium:{firstHour:t.premium.firstHour,subsequentHours:t.premium.subsequentHours},oohTimes:t.oohTimes,premiumTimes:t.premiumTimes,days:t.days}}])},335453,e=>{"use strict";var t=e.i(391398),r=e.i(755548),i=e.i(683125),a=e.i(88152),n=e.i(813843),o=e.i(652148),s=e.i(587369),l=e.i(691567),u=e.i(422411),d=e.i(514707),c=e.i(10945),m=e.i(849091),f=e.i(345837),p=e.i(824451),h=e.i(851123),$=e.i(877341),y=e.i(191788);let v={search:"",status:"active",engineer:null},q=()=>{},b={},_=()=>{},g=e=>{let{open:a=!1,close:l=q,initialFilters:d=b,setFilters:g=_,supplierAccountId:x}=e,S=(0,s.f)("(max-width: 600px)"),[T,w]=(0,y.useState)(""),[A,C]=(0,c.f)({key:x?`service_schedule_${d.filterType}_${x}`:`service_schedule_${d.filterType}`,initialValue:d}),[j,{data:{items:k}={items:[]},loading:N}]=(0,$.f)(h.P,{variables:{accountId:x,q:""!==T?`%${T}%`:null,limit:50,offset:0}}),{control:H,handleSubmit:F,reset:M,getValues:L}=(0,u.G)({defaultValues:{statusInactive:!1,...v,...d,...A}});return(0,t.jsx)(i.f,{keepMounted:!0,open:a,onClose:l,children:(0,t.jsx)("form",{onSubmit:F(e=>{try{let t={q:e.search?`%${e.search}%`:null,status:e.statusInactive?"inactive":"active",engineerId:e.engineer?.value??null};g(e=>({...e,...t}));let r=L();C(e=>({...e,...r}))}finally{l()}}),children:(0,t.jsxs)(I,{is600pxOrLess:S,children:[(0,t.jsx)(n.f,{direction:"row",flexWrap:"wrap",justifyContent:"center",children:(0,t.jsx)(u.e,{control:H,name:"search",render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(o.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search schedule or service",value:r,onChange:i})}})}),x&&(0,t.jsx)(n.f,{mt:2,children:(0,t.jsx)(u.e,{control:H,name:"engineer",render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(p.f,{fullWidth:!0,color:"secondary",variant:"standard",label:"Engineer",placeholder:"All engineers",loading:N,options:k,value:r||null,onChange:(e,t)=>i(t),onOpen:()=>j(),onSearchChange:w})}})}),(0,t.jsx)(n.f,{mt:2,children:(0,t.jsx)(u.e,{name:"statusInactive",control:H,render:e=>{let{value:r,onChange:i}=e;return(0,t.jsx)(f.f,{control:(0,t.jsx)(m.f,{color:"secondary",checked:r,onChange:e=>i(e.target.checked)}),label:"Show inactive services"})}})}),(0,t.jsxs)(n.f,{width:"100%",direction:"row",justifyContent:"flex-end",alignItems:"center",spacing:2,mt:3,children:[(0,t.jsx)(r.f,{variant:"contained",color:"danger",onClick:()=>{let e;M(e={...v,...d}),C(e),g({status:"active"}),l()},children:"Cancel"}),(0,t.jsx)(r.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})};g.propTypes={open:l.default.bool,close:l.default.func,initialFilters:l.default.object,setFilters:l.default.func};let I=(0,d.f)(a.f)(e=>{let{is600pxOrLess:t}=e;return{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:t?"100vw":"500px",height:"auto",padding:"16px 27px 16px 27px",borderRadius:"8px"}});e.s(["f",0,g])},868450,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var a=i(e.r(421506)),n=e.r(391398);r.default=(0,a.default)((0,n.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m-.22-13h-.06c-.4 0-.72.32-.72.72v4.72c0 .35.18.68.49.86l4.15 2.49c.34.2.78.1.98-.24.21-.34.1-.79-.25-.99l-3.87-2.3V7.72c0-.4-.32-.72-.72-.72"}),"AccessTimeRounded")},393172,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var a=i(e.r(421506)),n=e.r(391398);r.default=(0,a.default)((0,n.jsx)("path",{d:"M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"}),"KeyboardArrowDown")},891723,(e,t,r)=>{"use strict";var i=e.r(978509);Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var a=i(e.r(421506)),n=e.r(391398);r.default=(0,a.default)((0,n.jsx)("path",{d:"M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"}),"Storage")},220490,e=>{"use strict";var t=e.i(75907),r=e.i(460997),i=e.i(191788),a=e.i(889878),n=e.i(600961),o=e.i(396851),s=e.i(395724),l=e.i(88152),u=e.i(713149),d=e.i(46739);function c(e){return(0,d.f)("MuiCard",e)}(0,u.f)("MuiCard",["root"]);var m=e.i(391398);let f=["className","raised"],p=(0,o.f)(l.f,{name:"MuiCard",slot:"Root",overridesResolver:(e,t)=>t.root})(()=>({overflow:"hidden"})),h=i.forwardRef(function(e,i){let o=(0,s.f)({props:e,name:"MuiCard"}),{className:l,raised:u=!1}=o,d=(0,r.f)(o,f),h=(0,t.f)({},o,{raised:u}),$=(e=>{let{classes:t}=e;return(0,n.f)({root:["root"]},c,t)})(h);return(0,m.jsx)(p,(0,t.f)({className:(0,a.f)($.root,l),elevation:u?8:void 0,ref:i,ownerState:h},d))});e.s(["f",0,h],220490)},101934,e=>{"use strict";var t=e.i(460997),r=e.i(75907),i=e.i(191788),a=e.i(889878),n=e.i(600961),o=e.i(396851),s=e.i(395724),l=e.i(713149),u=e.i(46739);function d(e){return(0,u.f)("MuiCardActions",e)}(0,l.f)("MuiCardActions",["root","spacing"]);var c=e.i(391398);let m=["disableSpacing","className"],f=(0,o.f)("div",{name:"MuiCardActions",slot:"Root",overridesResolver:(e,t)=>{let{ownerState:r}=e;return[t.root,!r.disableSpacing&&t.spacing]}})(e=>{let{ownerState:t}=e;return(0,r.f)({display:"flex",alignItems:"center",padding:8},!t.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})}),p=i.forwardRef(function(e,i){let o=(0,s.f)({props:e,name:"MuiCardActions"}),{disableSpacing:l=!1,className:u}=o,p=(0,t.f)(o,m),h=(0,r.f)({},o,{disableSpacing:l}),$=(e=>{let{classes:t,disableSpacing:r}=e;return(0,n.f)({root:["root",!r&&"spacing"]},d,t)})(h);return(0,c.jsx)(f,(0,r.f)({className:(0,a.f)($.root,u),ownerState:h,ref:i},p))});e.s(["f",0,p],101934)},106850,e=>{"use strict";var t=e.i(75907),r=e.i(460997),i=e.i(191788),a=e.i(889878),n=e.i(600961),o=e.i(396851),s=e.i(395724),l=e.i(713149),u=e.i(46739);function d(e){return(0,u.f)("MuiCardContent",e)}(0,l.f)("MuiCardContent",["root"]);var c=e.i(391398);let m=["className","component"],f=(0,o.f)("div",{name:"MuiCardContent",slot:"Root",overridesResolver:(e,t)=>t.root})(()=>({padding:16,"&:last-child":{paddingBottom:24}})),p=i.forwardRef(function(e,i){let o=(0,s.f)({props:e,name:"MuiCardContent"}),{className:l,component:u="div"}=o,p=(0,r.f)(o,m),h=(0,t.f)({},o,{component:u}),$=(e=>{let{classes:t}=e;return(0,n.f)({root:["root"]},d,t)})(h);return(0,c.jsx)(f,(0,t.f)({as:u,className:(0,a.f)($.root,l),ownerState:h,ref:i},p))});e.s(["f",0,p],106850)},706692,e=>{"use strict";var t=e.i(587369);e.s(["f",()=>t.f])},171764,(e,t,r)=>{t.exports=function(e,t,r,i){for(var a=-1,n=null==e?0:e.length;++a<n;){var o=e[a];t(i,o,r(o),e)}return i}},299177,(e,t,r)=>{var i=e.r(885049);t.exports=function(e,t,r,a){return i(e,function(e,i,n){t(a,e,r(e),n)}),a}},885049,(e,t,r)=>{var i=e.r(733991);t.exports=e.r(8331)(i)},733991,(e,t,r)=>{var i=e.r(864353),a=e.r(622335);t.exports=function(e,t){return e&&i(e,t,a)}},928267,(e,t,r)=>{var i=e.r(478969),a=e.r(598921);t.exports=function(e,t){t=i(t,e);for(var r=0,n=t.length;null!=e&&r<n;)e=e[a(t[r++])];return r&&r==n?e:void 0}},980171,(e,t,r)=>{t.exports=function(e,t){return null!=e&&t in Object(e)}},305001,(e,t,r)=>{var i=e.r(698620),a=e.r(190835);t.exports=function(e,t,r,n){var o=r.length,s=o,l=!n;if(null==e)return!s;for(e=Object(e);o--;){var u=r[o];if(l&&u[2]?u[1]!==e[u[0]]:!(u[0]in e))return!1}for(;++o<s;){var d=(u=r[o])[0],c=e[d],m=u[1];if(l&&u[2]){if(void 0===c&&!(d in e))return!1}else{var f=new i;if(n)var p=n(c,m,d,e,t,f);if(!(void 0===p?a(m,c,3,n,f):p))return!1}}return!0}},305792,(e,t,r)=>{var i=e.r(708554),a=e.r(792384),n=e.r(625975),o=e.r(448684),s=e.r(122025);t.exports=function(e){return"function"==typeof e?e:null==e?n:"object"==typeof e?o(e)?a(e[0],e[1]):i(e):s(e)}},708554,(e,t,r)=>{var i=e.r(305001),a=e.r(461994),n=e.r(19939);t.exports=function(e){var t=a(e);return 1==t.length&&t[0][2]?n(t[0][0],t[0][1]):function(r){return r===e||i(r,e,t)}}},792384,(e,t,r)=>{var i=e.r(190835),a=e.r(758568),n=e.r(517217),o=e.r(970923),s=e.r(81673),l=e.r(19939),u=e.r(598921);t.exports=function(e,t){return o(e)&&s(t)?l(u(e),t):function(r){var o=a(r,e);return void 0===o&&o===t?n(r,e):i(t,o,3)}}},343054,(e,t,r)=>{t.exports=function(e){return function(t){return null==t?void 0:t[e]}}},502503,(e,t,r)=>{var i=e.r(928267);t.exports=function(e){return function(t){return i(t,e)}}},316666,(e,t,r)=>{var i=e.r(171764),a=e.r(299177),n=e.r(305792),o=e.r(448684);t.exports=function(e,t){return function(r,s){var l=o(r)?i:a,u=t?t():{};return l(r,e,n(s,2),u)}}},8331,(e,t,r)=>{var i=e.r(379858);t.exports=function(e,t){return function(r,a){if(null==r)return r;if(!i(r))return e(r,a);for(var n=r.length,o=t?n:-1,s=Object(r);(t?o--:++o<n)&&!1!==a(s[o],o,s););return r}}},461994,(e,t,r)=>{var i=e.r(81673),a=e.r(622335);t.exports=function(e){for(var t=a(e),r=t.length;r--;){var n=t[r],o=e[n];t[r]=[n,o,i(o)]}return t}},877697,(e,t,r)=>{var i=e.r(478969),a=e.r(713266),n=e.r(448684),o=e.r(805251),s=e.r(457279),l=e.r(598921);t.exports=function(e,t,r){t=i(t,e);for(var u=-1,d=t.length,c=!1;++u<d;){var m=l(t[u]);if(!(c=null!=e&&r(e,m)))break;e=e[m]}return c||++u!=d?c:!!(d=null==e?0:e.length)&&s(d)&&o(m,d)&&(n(e)||a(e))}},81673,(e,t,r)=>{var i=e.r(903275);t.exports=function(e){return e==e&&!i(e)}},19939,(e,t,r)=>{t.exports=function(e,t){return function(r){return null!=r&&r[e]===t&&(void 0!==t||e in Object(r))}}},758568,(e,t,r)=>{var i=e.r(928267);t.exports=function(e,t,r){var a=null==e?void 0:i(e,t);return void 0===a?r:a}},320037,(e,t,r)=>{var i=e.r(398629),a=e.r(316666),n=Object.prototype.hasOwnProperty;t.exports=a(function(e,t,r){n.call(e,r)?e[r].push(t):i(e,r,[t])})},517217,(e,t,r)=>{var i=e.r(980171),a=e.r(877697);t.exports=function(e,t){return null!=e&&a(e,t,i)}},122025,(e,t,r)=>{var i=e.r(343054),a=e.r(502503),n=e.r(970923),o=e.r(598921);t.exports=function(e){return n(e)?i(o(e)):a(e)}}]);