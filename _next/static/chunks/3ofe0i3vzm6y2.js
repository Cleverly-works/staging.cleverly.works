(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,60450,e=>{"use strict";var t=e.i(391398),i=e.i(28980),r=e.i(631635);e.s(["f",0,e=>{let{label:a="Export",loading:s,onClick:n}=e;return(0,t.jsx)(r.f,{variant:"contained",color:"success",label:a,icon:(0,t.jsx)(i.default,{}),startIcon:(0,t.jsx)("img",{src:"/static/icons/csv.svg",alt:"",width:20,height:20}),loading:s,onClick:n})}])},122989,e=>{"use strict";var t=e.i(391398),i=e.i(280445),r=e.i(668921),a=e.i(231637),s=e.i(901004),n=e.i(539117),o=e.i(471973);let l=(0,i.f)(r.f)(()=>({"&.MuiFormControl-root":{display:"flex",flexDirection:"column",alignItems:"flex-start"}})),d=(0,i.f)(a.f)(e=>{let{theme:t,variant:i}=e;return{"&.MuiFormLabel-root.MuiInputLabel-root.Mui-focused":{color:t.palette.secondary.main},..."outlined"===i&&{backgroundColor:"#fff",padding:"2px 6px 0",marginLeft:"-5px"}}});e.s(["f",0,e=>{let{fullWidth:i,variant:r,label:a,options:c,value:u,onChange:m,helperText:f,error:y,hideLabel:$,renderOption:p,..._}=e;return(0,t.jsxs)(l,{variant:r,fullWidth:i,error:y,hiddenLabel:$,children:[!$&&(0,t.jsx)(d,{variant:r,children:a}),(0,t.jsx)(n.f,{fullWidth:i,displayEmpty:!0,value:u||"",onChange:m,sx:{position:"relative"},renderValue:()=>{let e=c.find(e=>e.value===u);return e?e.label:""},error:y,..._,children:c.length?c.map(e=>(0,t.jsx)(s.f,{value:e.value,disabled:e.disabled,children:p?p(e):e.label},e.value)):(0,t.jsx)(s.f,{disabled:!0,value:"",children:"No options"})}),f&&(0,t.jsx)(o.f,{error:y,children:f})]})}])},851123,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`,r=t.f`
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
`,s=t.f`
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
`,n=t.f`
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
`,d=t.f`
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
`,$=t.f`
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
`,p=t.f`
  query GetPostCodeAreasForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: PostcodeArea(where: { name: { _ilike: $q } }, order_by: { name: asc }) {
      label: name
      value: id
    }
  }
`,_=t.f`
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
`,h=t.f`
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
`,g=t.f`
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
`,q=t.f`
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
`,v=t.f`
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
`,A=t.f`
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
`,L=t.f`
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
`;e.s(["V",0,m,"M",0,f,"J",0,j,"c",0,_,"m",0,l,"_",0,s,"W",0,n,"B",0,o,"a",0,k,"v",0,x,"S",0,L,"Z",0,C,"X",0,i,"D",0,v,"Y",0,c,"g",0,h,"b",0,$,"h",0,y,"o",0,p,"j",0,A,"O",0,q,"d",0,b,"T",0,g,"U",0,w,"i",0,r,"e",0,a,"z",0,I,"A",0,S,"p",0,u,"P",0,d])},842088,964919,e=>{"use strict";let t=(e,t)=>e?.addresses?.find(e=>!0===e[t])||null,i=e=>!!(e.addressLine1?.trim()||e.city?.trim()||e.postCode?.trim()),r=e=>{let t=e?.address||e;return t&&i(t)?{name:t.name||"",addressLine1:t.addressLine1||"",addressLine2:t.addressLine2||"",addressLine3:t.addressLine3||"",city:t.city||"",county:t.county||"",postCode:t.postCode||"",countryId:t.countryId||t.country?.id||1}:null};e.s(["U",0,e=>[e.addressLine1,e.addressLine2,e.addressLine3,e.city,e.county,e.postCode].map(e=>e?.trim()).filter(Boolean).join(", "),"S",0,e=>t(e,"registered")||t(e,"invoice")||e?.addresses?.[0]||null,"k",0,i,"Q",0,r],964919);var a=e.i(220303);let s=e=>{if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"!=typeof e||""===e.trim())return null;let t=Number(e.trim());return Number.isFinite(t)?t:null},n=e=>{let t=e?.coordinates;if(!Array.isArray(t)||t.length<2)return null;let i=s(t[0]),r=s(t[1]);return null==r||null==i||r<-90||r>90||i<-180||i>180?null:{lat:r,lng:i}},o=e=>n(e?.geo),l=async e=>{let t=r(e);if(!t)return null;try{var i=await a.R.fetchQuery("/maps/geocode",{method:"POST",body:{address:t}});if(!i)return null;let e=i.coordinates?.lat??i.lat;return o({geo:{coordinates:[i.coordinates?.lng??i.lng,e]}})}catch{return null}},d=async(e,t)=>{let i=o(e?.address||e);if(i)return i;let[r,a]=t?.coordinates??[],s=o({geo:{coordinates:[r,a]}});return s||l(e)};e.s(["g",0,l,"h",0,n,"Z",0,o,"t",0,d,"l",0,(e,t)=>{let i=o(e?.address||e);if(i)return i;let[r,a]=t?.coordinates??[];return o({geo:{coordinates:[r,a]}})},"a",0,s],842088)},879436,e=>{"use strict";e.s(["f",0,function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"GBP";return new Intl.NumberFormat(["en-GB"],{currency:t,currencyDisplay:"symbol",style:"currency"}).format(e)}])},128662,e=>{"use strict";var t=e.i(391398),i=e.i(691567),r=e.i(280445),a=e.i(115871),s=e.i(813843),n=e.i(755548),o=e.i(587369);let l=(0,r.f)("img")({width:"300px",height:"250px"}),d={},c={},u={},m={},f={},y=e=>{let{imageSrc:i,sx:r=d,imageSx:y=c,title:$="",titleSx:p=u,subtitleFirstLine:_="",subtitleFirstLineSx:h=m,subtitleSecondLine:g="",subtitleSecondLineSx:q=f,buttonText:b,onAction:v=null}=e,I=(0,o.f)("(max-width: 400px)");return(0,t.jsxs)(s.f,{sx:{...r,width:"100%",height:"100%"},justifyContent:"center",alignItems:"center",spacing:2,color:"#757575",children:[(0,t.jsx)(l,{src:i,sx:{...y,width:I?"250px":"300px"}}),(0,t.jsx)(a.f,{typography:"h5",sx:{...p},children:$}),(0,t.jsxs)(s.f,{alignItems:"center",sx:{padding:"0px 10px",textAlign:"center"},children:[(0,t.jsx)(a.f,{sx:{...h},children:_}),(0,t.jsx)(a.f,{sx:{...q},children:g})]}),b&&v&&(0,t.jsx)(n.f,{variant:"contained",color:"secondary",onClick:v,children:b})]})};y.propTypes={imageSrc:i.string,title:i.string,subtitleFirstLine:i.string,subtitleSecondLine:i.string,onAction:i.func,sx:i.object,imageSx:i.object,titleSx:i.object,subtitleFirstLineSx:i.object,subtitleSecondLineSx:i.object},e.s(["f",0,y])},827010,e=>{"use strict";var t=e.i(159080);e.i(851123);let i=t.f`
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
`,r=t.f`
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
`,s=t.f`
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
`,n=t.f`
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
`,d=t.f`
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
`,c=t.f`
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
`,y=t.f`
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
`,$=t.f`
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
`,p=t.f`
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
`,_=t.f`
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
`,h=t.f`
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
`,g=t.f`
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
`,q=t.f`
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
`,v=t.f`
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
`,A=t.f`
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
`;e.s(["V",0,r,"i",0,i,"_",0,v,"B",0,s,"v",0,a,"d",0,A,"r",0,n,"O",0,I,"f",0,q,"$",0,o,"C",0,l,"o",0,d,"q",0,c,"g",0,S,"Z",0,u,"Y",0,x,"k",0,m,"j",0,b,"U",0,f,"N",0,_,"T",0,$,"P",0,p,"h",0,w,"J",0,g,"p",0,h,"Q",0,y])},60903,e=>{"use strict";e.s(["f",0,(e,t)=>{let i=document.createElement("a");"string"==typeof i.download?(document.body.appendChild(i),i.download=t,i.href=e,i.click(),document.body.removeChild(i)):location.replace(e)}])},123518,e=>{"use strict";e.s(["f",0,[{label:"United Kingdom",value:1},{label:"Ireland",value:4}]])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},410355,e=>{"use strict";var t=e.i(391398),i=e.i(422411),r=e.i(424894),a=e.i(426778);let s=(0,a.t)().shape({id:(0,a.H)().nullable(),name:(0,a.x)(),invoicingEntity:(0,a.x)(),invoicingEmail:(0,a.x)(),addressLine1:(0,a.x)().required(),addressLine2:(0,a.x)(),addressLine3:(0,a.x)(),city:(0,a.x)().required(),postCode:(0,a.x)().required().matches("^([Gg][Ii][Rr] 0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?))))\\s?[0-9][A-Za-z]{2})$|^([AC-FHKNPRTV-Y]\\d{2}|D6W)\\s[0-9AC-FHKNPRTV-Y]{4}$","Invalid Post Code"),county:(0,a.x)(),countryId:(0,a.H)().required()});var n=e.i(123518),o=e.i(755548),l=e.i(813843),d=e.i(652148),c=e.i(115871),u=e.i(122989);let m={fontSize:"20px",fontWeight:300,marginBottom:"15px",color:"gray"};e.s(["f",0,e=>{let{defaultValues:a,onSubmit:f,type:y}=e,{control:$,errors:p,handleSubmit:_,register:h}=(0,i.G)({defaultValues:{...a},resolver:(0,r.yupResolver)(s)});return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:_(f),children:[(0,t.jsxs)(l.f,{spacing:2,children:[(0,t.jsx)(c.f,{sx:m,children:"Address Form"}),(0,t.jsx)(d.f,{fullWidth:!0,name:"name",inputRef:h,label:"Address name",variant:"standard",color:"secondary",error:!!p.name}),"invoice"===y&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(d.f,{fullWidth:!0,name:"invoicingEmail",inputRef:h,label:"Invoicing email",type:"email",variant:"standard",color:"secondary",error:!!p.invoicingEmail}),(0,t.jsx)(d.f,{fullWidth:!0,name:"invoicingEntity",inputRef:h,label:"Invoicing entity",multiline:!0,rows:4,variant:"filled",color:"secondary",error:!!p.invoicingEntity})]}),(0,t.jsxs)(l.f,{direction:"row",spacing:2,children:[(0,t.jsx)(d.f,{fullWidth:!0,name:"addressLine1",inputRef:h,label:"Address Line 1*",variant:"standard",color:"secondary",error:!!p.addressLine1}),(0,t.jsx)(d.f,{fullWidth:!0,name:"addressLine2",inputRef:h,label:"Address Line 2",variant:"standard",color:"secondary",error:!!p.addressLine2})]}),(0,t.jsxs)(l.f,{direction:"row",spacing:2,children:[(0,t.jsx)(d.f,{fullWidth:!0,name:"addressLine3",inputRef:h,label:"Address Line 3",variant:"standard",color:"secondary",error:!!p.addressLine3}),(0,t.jsx)(d.f,{fullWidth:!0,name:"city",inputRef:h,label:"City*",variant:"standard",color:"secondary",error:!!p.city})]}),(0,t.jsxs)(l.f,{direction:"row",spacing:2,children:[(0,t.jsx)(d.f,{fullWidth:!0,name:"postCode",inputRef:h,label:"Post Code*",variant:"standard",color:"secondary",error:!!p.postCode}),(0,t.jsx)(d.f,{fullWidth:!0,name:"county",inputRef:h,label:"County",variant:"standard",color:"secondary",error:!!p.county})]}),(0,t.jsx)(l.f,{marginBottom:4,children:(0,t.jsx)(i.e,{name:"countryId",control:$,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(u.f,{value:i,onChange:r,options:n.f,label:"Country*",fullWidth:!0,error:!!p.countryId,variant:"standard",color:"secondary"})}})})]}),(0,t.jsx)(l.f,{direction:"row",justifyContent:"flex-end",marginTop:3,spacing:2,children:(0,t.jsx)(o.f,{variant:"contained",color:"secondary",type:"submit",children:"Submit"})}),a?.id&&(0,t.jsx)("input",{ref:h,name:"id",type:"hidden"})]})}],410355)},795617,e=>{"use strict";var t=e.i(990071),i=e.i(842088);let r=(e,t)=>e?.addresses&&e.addresses.length?e.addresses.find(e=>!0===e[t]):null;e.s(["c",0,e=>{let{address:t,sublocation:i,type:r="inline",hideinvoicingEntity:a=!1}=e;if(!t)return"";let s="",n=i?.name?` (${i.name})`:"";return"stacked"===r?(s+=!a&&t.invoicingEntity?t.invoicingEntity+"\n":"",s+=t.addressLine1?t.addressLine1+n+"\n":n,s+=t.addressLine2?t.addressLine2+"\n":"",s+=t.addressLine3?t.addressLine3+"\n":"",s+=t.city?t.city+"\n":"",s+=t.county?t.county+"\n":""):(s+=!a&&t.invoicingEntity?t.invoicingEntity+" ":"",s+=t.addressLine1?t.addressLine1+n+" ":n,s+=t.addressLine2?t.addressLine2+" ":"",s+=t.addressLine3?t.addressLine3+" ":"",s+=t.city?t.city+" ":"",s+=t.county?t.county+" ":""),(s+=t.postCode?t.postCode.trim():"").trim()},"H",0,e=>[e?.name?.trim(),e?.addressLine1?.trim()].filter(Boolean).join(", ")||"-","w",0,r,"N",0,e=>{let t="Select address";switch(e){case"registered":t="Select address";break;case"operating":t="Select operating address";break;case"trading":t="Select trading address";break;case"invoice":t="Select invoice address"}return t},"p",0,e=>{let i=null;switch(e){case"Account":i=t.A;break;case"Location":i=t.R;break;default:throw Error(`Unsupported entity type: ${e}`)}if(!i)throw Error("Query cannot be null");return i},"u",0,(e,t)=>{let i=null;return"customer"===t?i=r(e.location,"invoice")||r(e.customer,"invoice")||r(e.location,"registered"):"supplier"===t&&(i=r(e.supplier,"invoice")||r(e.supplier,"registered")),i},"D",0,e=>{let t=(0,i.h)(e?.geo);return t?`${t.lat},${t.lng}`:`${e.addressLine1} ${e.city} ${e.postCode}`}])},990071,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment AddressFields on Address {
    id
    invoicingEntity
    name
    addressLine1
    addressLine2
    addressLine3
    postCode
    city
    county
    geo
    createdAt
    meta
  }
`,r=t.f`
  fragment AddressEntityFields on Address_Entity {
    id
    entity
    entityId
    status
    registered
    operating
    trading
    invoice
    createdAt
  }
`,a=t.f`
  query GetAddresses($id: Int!) {
    item: Account_by_pk(id: $id) {
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Account" } }) {
        ...AddressEntityFields
        address: Address {
          ...AddressFields
          country: Country {
            id
            name
          }
        }
      }
    }
  }
  ${i}
  ${r}
`,s=t.f`
  query GetAddresses($id: Int!) {
    item: Location_by_pk(id: $id) {
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Location" } }) {
        ...AddressEntityFields
        address: Address {
          ...AddressFields
          country: Country {
            id
            name
          }
        }
      }
      accounts: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        linkType
        account: Account {
          id
          addresses: Addresses(where: { entity: { _eq: "Account" } }) {
            ...AddressEntityFields
            address: Address {
              ...AddressFields
            }
          }
        }
      }
    }
  }
  ${i}
  ${r}
`,n=t.f`
  mutation AddAddress($objects: [Address_insert_input!]!) {
    insert_Address(objects: $objects) {
      returning {
        ...AddressFields
      }
    }
  }
  ${i}
`,o=t.f`
  mutation UpdateAddress($id: Int!, $changes: Address_set_input!) {
    update_Address_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`,l=t.f`
  mutation AddUpdateAddress_Entity(
    $objects: [Address_Entity_insert_input!]!
    $whereOld: Address_Entity_bool_exp!
    $changesOld: Address_Entity_set_input!
  ) {
    updateOld: update_Address_Entity(where: $whereOld, _set: $changesOld) {
      returning {
        id
      }
    }
    insert_Address_Entity(objects: $objects) {
      returning {
        id
      }
    }
  }
`,d=t.f`
  mutation UpdateAddress_Entities(
    $id: Int!
    $changes: Address_Entity_set_input!
    $whereOld: Address_Entity_bool_exp!
    $changesOld: Address_Entity_set_input!
  ) {
    updateOld: update_Address_Entity(where: $whereOld, _set: $changesOld) {
      returning {
        id
      }
    }
    updateNew: update_Address_Entity_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;e.s(["S",0,r,"a",0,i,"g",0,n,"H",0,l,"A",0,a,"R",0,s,"h",0,o,"I",0,d])},881128,e=>{"use strict";e.s(["f",0,()=>"£"])},569373,e=>{"use strict";e.s(["W",0,"—","r",0,function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(null==e||""===e)return"—";switch(t.fieldSubtype){case"currency":{let t=i.currencySymbol??"£",r="number"==typeof e?e.toFixed(2):String(e);return`${t}${r}`}case"time_range":if(!e?.start&&!e?.end)return"—";return`${e.start??"—"} → ${e.end??"—"}`;case"dropdown":case"radio":{let i=t.options.find(t=>t.value===e);return i?.label??String(e)}case"checkboxes":case"multi_select":if(!Array.isArray(e)||0===e.length)return"—";return e.map(e=>{let i=t.options.find(t=>t.value===e);return i?.label??e}).join(", ");default:return String(e)}}])},338553,e=>{"use strict";var t,i=e.i(391398),r=e.i(191788),a=e.i(203828),s=e.i(362537),n=e.i(472552),o=e.i(877341),l=e.i(432171),d=e.i(159080);let c=d.f`
  query GetLocations(
    $withMetrics: Boolean = false
    $withMetricMoney: Boolean = false
    $accountId: Int
    $managerId: Int
    $limit: Int
    $offset: Int
    $q: String
    $orderBy: Location_order_by!
    $now: timestamptz
  ) {
    properties: Location(
      limit: $limit
      offset: $offset
      order_by: [$orderBy]
      where: {
        managerId: { _eq: $managerId }
        Account_Locations: {
          accountId: { _eq: $accountId }
          Account: { type: { _eq: "customer" } }
        }
        _or: [
          { name: { _ilike: $q } }
          { Addresses: { Address: { city: { _ilike: $q } }, entity: { _eq: "Location" } } }
          { Addresses: { Address: { postCode: { _ilike: $q } }, entity: { _eq: "Location" } } }
        ]
      }
    ) {
      id
      access
      bookingCount
      totalSpent
      customer: Customer {
        id
        name
      }
      contactUserId
      createdAt
      name
      status
      permitsRequired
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
      invoiceAddresses: Addresses(where: { entity: { _eq: "Location" }, invoice: { _eq: true } }) {
        id
        invoice
        address: Address {
          id
          name
          addressLine1
        }
      }
      quotesAggregate: Jobs_aggregate(where: { type: { _eq: "quote" } }) {
        aggregate {
          count
        }
      }
      nextJob: Jobs_aggregate(
        where: {
          type: { _in: ["reactive", "ppm"] }
          status: { _neq: "canceled" }
          timingStart: { _gte: $now }
        }
      ) {
        aggregate {
          min {
            timingStart
          }
        }
      }
      lastJob: Jobs_aggregate(
        where: {
          type: { _in: ["reactive", "ppm"] }
          status: { _neq: "canceled" }
          timingStart: { _lt: $now }
        }
      ) {
        aggregate {
          max {
            timingStart
          }
        }
      }
      listMetrics: LocationListMetrics @include(if: $withMetrics) {
        total12mNet @include(if: $withMetricMoney)
        total12mGross @include(if: $withMetricMoney)
        numberOfInvoices
        invoicesOutstanding @include(if: $withMetricMoney)
      }
      manager: Manager {
        id
        fullName
      }
      user: User {
        id
        fullName
      }
      mainPhoto: Media(where: { Medium: { category: { _eq: "locationMainPhoto" } } }) {
        id
        item: Medium {
          filename
        }
      }
    }
    meta: Location_aggregate(
      where: {
        managerId: { _eq: $managerId }
        Account_Locations: {
          accountId: { _eq: $accountId }
          Account: { type: { _eq: "customer" } }
        }
        _or: [
          { name: { _ilike: $q } }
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
`;var u=e.i(88152),m=e.i(115871),f=e.i(813843),y=e.i(773831),$=e.i(738251),p=e.i(683125),_=e.i(6837),h=e.i(587369),g=e.i(13558),q=e.i(411331),b=e.i(93198),v=e.i(60903),I=e.i(359786),x=e.i(889231),S=e.i(422411),A=e.i(280445),w=e.i(652148),C=e.i(755548),L=e.i(827010),j=e.i(824451),k=e.i(594301),T=e.i(413452);let F=e=>{let{filterForm:t,setFilterForm:a,filtersVisibilityModel:s={},open:n=!1,onClose:l,onTableStateChange:d}=e,{user:c}=(0,k.f)(),m=(0,h.f)("(max-width: 400px)"),[y,$]=(0,r.useState)(""),[p,_]=(0,r.useState)(""),{control:g,handleSubmit:q,register:b,reset:v,errors:I}=(0,S.G)({defaultValues:t}),x=(0,T.f)(s),[A,{loading:F,data:{items:M}={items:[]}}]=(0,o.f)(L.r,{variables:{q:""!==y?`%${y}%`:null,limit:50,offset:0}}),[G,{data:{items:U}={items:[]},loading:R}]=(0,o.f)(L.Q,{variables:{accountId:c.adminId,limit:50,offset:0,q:""!==p?`%${p}%`:null}}),O=()=>d(e=>({...e,currentPage:0}));return(0,i.jsx)(N,{open:n,onClose:l,children:(0,i.jsx)(u.f,{sx:{minWidth:m?"300px":"400px",padding:"20px 40px"},children:(0,i.jsxs)("form",{onSubmit:q(e=>{a(e),O(),l()}),children:[(0,i.jsxs)(f.f,{gap:2,children:[(0,i.jsx)(w.f,{fullWidth:!0,variant:"standard",color:"secondary",label:"Search...",name:"q",inputRef:b}),x("customer")&&(0,i.jsx)(S.e,{name:"customer",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,i.jsx)(j.f,{limitTags:6,color:"secondary",value:t||null,onChange:(e,t)=>r(t),label:"Select customer",loading:F,onOpen:()=>A(),options:M,onSearchChange:$,variant:"standard",error:!!I.customer,helperText:I.customer?.message})}}),x("locationManager")&&(0,i.jsx)(S.e,{name:"locationManager",control:g,render:e=>{let{value:t,onChange:r}=e;return(0,i.jsx)(j.f,{value:t||null,onChange:(e,t)=>r(t),loading:R,onOpen:()=>G(),options:U,onSearchChange:_,color:"secondary",variant:"standard",label:"Select location manager"})}})]}),(0,i.jsxs)(f.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,sx:{margin:"20px 0"},children:[(0,i.jsx)(C.f,{variant:"contained",color:"danger",onClick:()=>void(a({}),v({}),O(),l()),children:"Cancel"}),(0,i.jsx)(C.f,{variant:"contained",color:"secondary",type:"submit",children:"Search"})]})]})})})},N=(0,A.f)(p.f)(()=>({display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"}));var M=e.i(128662),G=e.i(667986),U=e.i(65295),R=e.i(74633),O=e.i(122965),E=e.i(10945),W=e.i(21557),P=e.i(600744),D=e.i(444158),B=e.i(300052),J=e.i(793391),z=e.i(60450),V=e.i(772937),H=e.i(284699),Y=e.i(795617),K=e.i(879436),Q=((t=Q||{}).Customer="{'Customer': {'name': 'ORDER'}}",t.LocationManager="{'Manager': {'fullName': 'ORDER'}}",t.TotalSpend12mNet="{'LocationListMetrics': {'total12mNet': 'ORDER'}}",t.TotalSpend12mGross="{'LocationListMetrics': {'total12mGross': 'ORDER'}}",t.NumberOfInvoices="{'LocationListMetrics': {'numberOfInvoices': 'ORDER'}}",t.InvoicesOutstanding="{'LocationListMetrics': {'invoicesOutstanding': 'ORDER'}}",t);let Z=["mainPhoto","name","address","bookingCount","{'Manager': {'fullName': 'ORDER'}}","totalSpent","createdAt"],X=e=>null==e?"-":(0,K.f)(e),ee=new Set(["{'LocationListMetrics': {'total12mNet': 'ORDER'}}","{'LocationListMetrics': {'total12mGross': 'ORDER'}}","{'LocationListMetrics': {'numberOfInvoices': 'ORDER'}}","{'LocationListMetrics': {'invoicesOutstanding': 'ORDER'}}"]);e.s(["f",0,e=>{let{accountId:t,accountName:d,initialFilters:S,columnVisibilityModel:A={},tableContainerHeight:w}=e,{hasRole:C}=(0,k.f)(),L=C("admin"),j=L&&A?.totalSpent!==!1,[T,N]=(0,r.useState)(!1),Q=(0,W.f)(),[et,ei]=(0,r.useState)(!1),[er,ea]=(0,r.useState)(!1),[es,en]=(0,r.useState)(null),[eo]=(0,r.useState)(()=>(0,s.default)().toISOString()),[el,ed]=(0,E.f)({key:"filter-form-locations"+(t?"-"+t:""),initialValue:{q:S.q??null},storageType:"sessionStorage"}),ec=null!=t,eu=(0,r.useMemo)(()=>((e,t)=>{let{accountId:i}=t;return{accountId:i??e.customer?.value??null,managerId:e.locationManager?.value??null,q:e.q?`%${e.q}%`:null}})(el,{accountId:t}),[el,t]),{reference:em,pagination:ef,order:ey}=(0,O.f)(),e$=(0,q.f)(),ep=(0,h.f)("(max-width: 400px)"),e_=(0,b.r)(),{data:{properties:eh,meta:eg}={properties:[],meta:{aggregate:{totalCount:0}}},loading:eq,refetch:eb}=(0,l.t)(c,{variables:{...eu,...ef,now:eo,orderBy:ey?.[0],withMetrics:T,withMetricMoney:j}}),[ev]=(0,o.f)(c,{fetchPolicy:"no-cache"}),eI=async e=>{e.stopPropagation(),ea(!0);try{let{data:e,error:t}=await ev({variables:{accountId:eu.accountId,managerId:eu?.managerId,q:eu.q,now:eo,orderBy:ey?.[0]}});if(t||!e)return void Q.show({content:"Error exporting locations",severity:"error"});let i=n.default.unparse(eC(e.properties),{escapeFormulae:/^[=+@\t\r]/}),r="data:application/octet-stream,"+encodeURIComponent(i);(0,v.f)(r,"locations.csv")}finally{ea(!1)}},ex=(0,r.useCallback)(e=>{e?.stopPropagation(),e$.show({content:(0,i.jsx)(I.f,{accountId:t,accountName:d,refetch:eb,close:e$.close}),title:"Create location",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"75vw",lg:"60vw",lg2:"60vw",query:{create:"true"},keepPrevQueryOnOpen:!0})},[e$,t,d,eb]),{open:eS}=(0,G.f)(e=>ex(e)),eA=e=>{let{row:t}=e;a.default.push(`/dashboard/properties/view?id=${t.data.id}&tab=details`)},ew=(0,r.useMemo)(()=>[{field:"mainPhoto",headerName:"Main photo",minWidth:120,sortable:!1,renderCell:e=>{let{row:t}=e;return t.mainPhoto?(0,i.jsx)(_.f,{file:t.mainPhoto.filename,loading:"lazy",onClick:e=>{e.stopPropagation(),en(t.mainPhoto?.filename??null)},sx:{width:"70px",height:"50px"},alt:"mainPhoto"}):null}},{headerName:"Name",field:"name",minWidth:370,flex:1},{headerName:"Address",field:"address",minWidth:300,flex:1,sortable:!1},{headerName:"Customer",field:"{'Customer': {'name': 'ORDER'}}",sortable:!0,flex:1,minWidth:ep?100:130,renderCell:e=>{let{row:{customer:t,customerId:r}}=e;return(0,i.jsx)(x.f,{color:"secondary",href:`/dashboard/customers/view?id=${r}`,children:t})}},{headerName:"Work Orders",field:"bookingCount",sortable:!0,minWidth:ep?100:130,renderCell:e=>{let{row:{workOrders:t}}=e;return(0,i.jsx)($.f,{sx:{marginLeft:"3em"},children:t})},flex:1},{minWidth:180,flex:1,field:"{'Manager': {'fullName': 'ORDER'}}",sortable:!0,headerName:"Location Manager",renderCell:e=>{let{row:t}=e;return(0,i.jsx)(x.f,{noWrap:!t.managerId,color:"secondary",href:`/dashboard/users/view?id=${t.managerId}`,children:t.manager})}},{headerName:"Total Spent",field:"totalSpent",sortable:!0,minWidth:140,renderCell:e=>{let{row:{totalSpent:t}}=e;return t},flex:1},{field:"createdAt",headerName:"Created At",minWidth:ep?200:130,flex:1,sortable:!0},{headerName:"Invoice address",field:"invoiceAddress",minWidth:200,flex:1,sortable:!1},{headerName:"Number of quotes",field:"numberOfQuotes",minWidth:130,flex:1,sortable:!1},{headerName:"Next job date",field:"nextJobDate",minWidth:130,flex:1,sortable:!1},{headerName:"Last job date",field:"lastJobDate",minWidth:130,flex:1,sortable:!1},{headerName:"Permits required",field:"permitsRequired",minWidth:130,flex:1,sortable:!0},{headerName:"Total spend ex-VAT (12M)",field:"{'LocationListMetrics': {'total12mNet': 'ORDER'}}",minWidth:180,flex:1,sortable:!0,renderCell:e=>{let{row:t}=e;return t.totalSpend12mNet}},{headerName:"Total spend inc-VAT (12M)",field:"{'LocationListMetrics': {'total12mGross': 'ORDER'}}",minWidth:180,flex:1,sortable:!0,renderCell:e=>{let{row:t}=e;return t.totalSpend12mGross}},{headerName:"Number of invoices",field:"{'LocationListMetrics': {'numberOfInvoices': 'ORDER'}}",minWidth:140,flex:1,sortable:!0,renderCell:e=>{let{row:t}=e;return t.numberOfInvoices}},{headerName:"Total invoices outstanding",field:"{'LocationListMetrics': {'invoicesOutstanding': 'ORDER'}}",minWidth:170,flex:1,sortable:!0,renderCell:e=>{let{row:t}=e;return t.invoicesOutstanding}},{field:"actions",headerName:"Actions",sortable:!1,minWidth:80,renderCell:e=>{let{row:t}=e;return(0,i.jsx)(y.f,{sx:{marginLeft:"1em"},onClick:()=>eA({row:t}),children:(0,i.jsx)(g.default,{})})},flex:1}],[ep]),eC=e=>e.map(e=>{let t=e?.addresses[0]?.address;return{name:e.name||"Not Specified",customer:e.customer?.name,address:t?`${t.addressLine1} - ${t.postCode}`:"",bookings:e.bookingCount,totalSpent:(0,K.f)(e.totalSpent??0),createdAt:(0,U.f)(e.createdAt)}}),eL=(0,r.useCallback)(()=>eh.map(e=>({id:e.id,data:e,name:e.name||"Not Specified",address:e.addresses[0]?.address?`
            ${e.addresses[0]?.address.addressLine1} -
            ${e.addresses[0]?.address.postCode}`:"Please Add",mainPhoto:e.mainPhoto?.[0]?.item??null,customer:e.customer?.name,customerId:e.customer?.id,managerId:e.manager?.id,manager:e.manager?.fullName,workOrders:e.bookingCount,totalSpent:(0,K.f)(e.totalSpent??0),createdAt:(0,U.f)(e.createdAt),status:e.status,invoiceAddress:(0,Y.H)((0,Y.w)({addresses:e.invoiceAddresses},"invoice")?.address),numberOfQuotes:e.quotesAggregate?.aggregate?.count??0,nextJobDate:e.nextJob?.aggregate?.min?.timingStart?(0,s.default)(e.nextJob.aggregate.min.timingStart).format("YYYY-MM-DD"):"-",lastJobDate:e.lastJob?.aggregate?.max?.timingStart?(0,s.default)(e.lastJob.aggregate.max.timingStart).format("YYYY-MM-DD"):"-",permitsRequired:null==e.permitsRequired?"-":e.permitsRequired?"Yes":"No",totalSpend12mNet:X(e.listMetrics?.total12mNet),totalSpend12mGross:X(e.listMetrics?.total12mGross),numberOfInvoices:"number"==typeof e.listMetrics?.numberOfInvoices?e.listMetrics.numberOfInvoices:"-",invoicesOutstanding:X(e.listMetrics?.invoicesOutstanding),actions:""})),[eh]),ej=(0,r.useMemo)(()=>!eh.length&&eu?.q?{title:"No results",subtitleFirstLine:"The filters you have applied have returned no results",subtitleSecondLine:"Please amend and try again if necessary."}:{title:"No locations",subtitleFirstLine:"You currently have no locations set up in the system",subtitleSecondLine:"Click create location to get started building.",buttonText:"Create location",onAction:eS},[eS,eu?.q,eh]),ek=(0,r.useMemo)(()=>eh.map(e=>e.id),[eh]),{defaultFields:eT,hiddenFields:eF}=(0,r.useMemo)(()=>{let e={"{'Customer': {'name': 'ORDER'}}":A?.customer!==!1,totalSpent:A?.totalSpent!==!1,"{'LocationListMetrics': {'total12mNet': 'ORDER'}}":j,"{'LocationListMetrics': {'total12mGross': 'ORDER'}}":j,"{'LocationListMetrics': {'numberOfInvoices': 'ORDER'}}":L,"{'LocationListMetrics': {'invoicesOutstanding': 'ORDER'}}":j};return{defaultFields:Z.filter(t=>!1!==e[t]),hiddenFields:new Set(Object.keys(e).filter(t=>!e[t]))}},[A,L,j]),{gridColumns:eN,visibleFields:eM,modalProps:eG,buttonProps:eU}=(0,H.f)({stateKey:ec?"locations-customer":"locations",columns:ew,defaultFields:eT,hiddenFields:eF,customFields:{dataOwner:"location",rowIds:ek,skip:!C("admin")}}),eR=eM.some(e=>ee.has(e));return(0,r.useEffect)(()=>N(eR),[eR]),(0,i.jsxs)(i.Fragment,{children:[et&&(0,i.jsx)(F,{...em,open:et,filterForm:el,setFilterForm:ed,filtersVisibilityModel:{customer:!ec,locationManager:ec},onClose:()=>ei(!1)}),(0,i.jsx)(V.f,{...eG}),(0,i.jsxs)(f.f,{width:"100%",spacing:2,sx:{height:"100%"},children:[(0,i.jsxs)(D.f,{children:[(0,i.jsxs)(f.f,{direction:"row",spacing:2,children:[(0,i.jsx)(B.f,{onClick:()=>ei(!0)}),(0,i.jsx)(P.f,{...eU})]}),(0,i.jsxs)(f.f,{direction:"row",spacing:2,children:[C("admin")&&(0,i.jsx)(J.f,{label:"Create Location",onClick:eS}),!e_&&(0,i.jsx)(z.f,{loading:er,onClick:eI})]})]}),(0,i.jsxs)(u.f,{sx:{padding:"16px 0px",...w?{height:w}:{flex:1,minHeight:0}},children:[(0,i.jsx)(m.f,{ml:2,variant:"h5",sx:{fontWeight:600,marginBottom:"15px"},children:"Locations"}),(eh?.length||eq)&&(0,i.jsx)(R.s,{...em,loading:eq,columns:eN,rows:eL(),totalCount:eg?.aggregate?.totalCount,stateKey:ec?"locations-customer":"locations",autoHeight:!1,containerHeight:"calc(100% - 52px)",onRowClick:eA}),!eh?.length&&!eq&&(0,i.jsx)(M.f,{imageSrc:"/static/icons/no_locations_found.svg",...ej})]})]}),es&&(0,i.jsx)(p.f,{open:!!es,onClose:()=>en(null),sx:{display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100%"},children:(0,i.jsx)(_.f,{file:es,sx:{width:"500px",height:"500px"},alt:"mainPhoto"})})]})}],338553)},359786,e=>{"use strict";var t=e.i(391398),i=e.i(191788),r=e.i(877341),a=e.i(432171),s=e.i(422411),n=e.i(424894),o=e.i(799083),l=e.i(322135),d=e.i(720676),c=e.i(152078),u=e.i(13558),m=e.i(631328),f=e.i(813843),y=e.i(827010),$=e.i(824451),p=e.i(115871);let _=e=>{let{propertyOwner:a,canSelectAccount:n,control:o,errors:l,setValue:d}=e,[c,u]=(0,i.useState)(""),[_,g]=(0,i.useState)(""),q=(0,m.y)(a);(0,i.useEffect)(()=>{a?.value!==q?.value&&q&&d("contactUser",null)},[q,a,d]);let[b,{loading:v,data:{items:I}={items:[]}}]=(0,r.f)(y.r,{variables:{limit:50,q:""!==c?`%${c}%`:null}}),[x,{loading:S,data:{items:A}={items:[]}}]=(0,r.f)(y.Q,{variables:{limit:50,accountId:a?.value||null,q:""!==_?`%${_}%`:null}});return(0,t.jsxs)(f.f,{direction:"row",spacing:2,children:[(0,t.jsxs)(f.f,{mb:2,width:"50%",children:[(0,t.jsx)(p.f,{sx:h.title,children:"Client"}),(0,t.jsx)(s.e,{defaultValue:null,name:"propertyOwner",control:o,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)($.f,{value:i,fullWidth:!0,disabled:!n,onChange:(e,t)=>r(t),onSearchChange:u,loading:v,onOpen:()=>b(),options:I,variant:"standard",color:"secondary",placeholder:"Client",error:!!l.propertyOwner,helperText:l.propertyOwner?.message})}})]}),(0,t.jsxs)(f.f,{mb:2,width:"50%",children:[(0,t.jsx)(p.f,{sx:h.title,children:"Contact Name"}),(0,t.jsx)(s.e,{defaultValue:null,name:"contactUser",control:o,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)($.f,{fullWidth:!0,value:i,disabled:!a,onChange:(e,t)=>r(t),onSearchChange:g,loading:S,onOpen:()=>x(),options:A,variant:"standard",color:"secondary",placeholder:"Contact Name",error:!!l.contactUser,helperText:l.contactUser?.message})}})]})]})},h={title:{fontSize:"18px",marginBottom:"10px",fontWeight:300,color:"gray"}},g=e=>{if(!e||0===e.length)return{primaryCustomer:null,relatedPartyCustomers:[]};let t=e.findIndex(e=>"primary"===e.linkType),i=t>=0?t:0;return{primaryCustomer:e[i]??null,relatedPartyCustomers:e.filter((e,t)=>t!==i)}};var q=e.i(426778);let b=(0,q.t)({value:(0,q.H)().required(),label:(0,q.x)().required()}),v=(0,q.t)().shape({access:(0,q.x)().required(),contactUser:b.required(),manager:b.required(),name:(0,q.x)().required(),propertyOwner:b.required(),status:(0,q.x)().when(["$isAdmin"],(e,t)=>{let[i]=e;return i?t.required():t}),permitsRequired:(0,q.g)(),users:(0,q.k)().of((0,q.H)().required()).ensure()});var I=e.i(411331),x=e.i(594301),S=e.i(159080);let A=S.f`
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
`,w=S.f`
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
`;var L=e.i(207646),j=e.i(410355),k=e.i(652148),T=e.i(936641),F=e.i(280445),N=e.i(122989),M=e.i(74633),G=e.i(851123),U=e.i(148310),R=e.i(755548),O=e.i(800884);let E=e=>{let{existingAccountIds:a,onSave:s,onCancel:n}=e,[o,l]=(0,i.useState)(""),[d,c]=(0,i.useState)(null),[u,{loading:m,data:{items:p}={items:[]}}]=(0,r.f)(y.r,{variables:{limit:50,q:""!==o?`%${o}%`:null}}),_=(0,i.useMemo)(()=>p.filter(e=>!a.includes(e.value)),[p,a]);return(0,t.jsxs)(f.f,{spacing:3,sx:{minWidth:320,pt:1},children:[(0,t.jsx)($.f,{value:d,onChange:(e,t)=>c(t),onOpen:()=>u(),onSearchChange:l,loading:m,options:_,label:"Customer company",variant:"standard",color:"secondary"}),(0,t.jsxs)(f.f,{direction:"row",spacing:1,justifyContent:"flex-end",children:[(0,t.jsx)(R.f,{variant:"contained",color:"danger",onClick:n,children:"Cancel"}),(0,t.jsx)(R.f,{variant:"contained",color:"secondary",disabled:!d,onClick:()=>d&&s(d),children:"Save"})]})]})},W=e=>{let{value:r,onChange:a,excludeAccountIds:s=[]}=e,n=(0,I.f)(),o=r.length>=2,l=(0,i.useMemo)(()=>r.map(e=>e.value).concat(s),[r,s]),d=(0,i.useCallback)(()=>{n.show({title:"Add related party",submit:!1,content:(0,t.jsx)(E,{existingAccountIds:l,onCancel:()=>n.close(),onSave:e=>{a([...r,e]),n.close()}})})},[l,n,a,r]),c=(0,i.useCallback)(e=>{a(r.filter(t=>t.value!==e))},[a,r]);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(f.f,{direction:"row",alignItems:"center",justifyContent:"space-between",mb:1,children:[(0,t.jsx)(p.f,{sx:{fontSize:18,fontWeight:300,color:"gray"},children:"Related party"}),(0,t.jsx)(R.f,{size:"small",color:"secondary",variant:"contained",startIcon:(0,t.jsx)(U.default,{}),onClick:d,disabled:o,sx:{minWidth:"auto"},children:"Add"})]}),r.length>0&&(0,t.jsx)(f.f,{direction:"row",flexWrap:"wrap",gap:1,children:r.map(e=>(0,t.jsx)(O.f,{label:e.label,onDelete:()=>c(e.value),color:"secondary",variant:"outlined"},e.value))}),o&&(0,t.jsxs)(p.f,{sx:{fontSize:13,color:"gray",mt:1,ml:1},children:["*Maximum of ",2," related parties"]})]})};var P=e.i(511667),D=e.i(21557),B=e.i(920475),J=e.i(684779),z=e.i(974266);let V=(0,F.f)(e=>{let{className:i,...r}=e;return(0,t.jsx)(l.f,{...r,classes:{popper:i}})})(e=>{let{theme:t}=e;return{[`& .${d.f.tooltip}`]:{backgroundColor:t?.palette.dark.main,boxShadow:t?.shadows[1],fontSize:13}}});e.s(["f",0,e=>{let{accountId:l,accountName:d,locationId:m,refetch:y,onSubmit:h,close:q}=e,b=(0,I.f)(),S=(0,D.f)(),{user:F,hasRole:U}=(0,x.f)(),[R,O]=(0,i.useState)(null),[E,H]=(0,i.useState)(""),Y=(0,i.useRef)(null),K=U("admin"),{control:Q,errors:Z,handleSubmit:X,setValue:ee,watch:et,reset:ei}=(0,s.G)({defaultValues:{...d&&l&&{propertyOwner:{label:d,value:l}}},resolver:(0,n.yupResolver)(v),context:{isAdmin:K}}),{data:{property:er}={property:null}}=(0,a.t)(A,{skip:!m,variables:{id:m},onCompleted:e=>{let{property:t}=e,{primaryCustomer:i}=g(t?.accountLocations??[]);ei({...(e=>{let{property:t,customer:i}=e,r=t?.status==="active"||t?.status==="inactive"?t.status:void 0;return{...t?.access&&{access:t?.access},...t?.contactUser&&{contactUser:{value:t?.contactUser?.id,label:t?.contactUser?.fullName}},...t?.manager&&{manager:{value:t?.manager?.id,label:t?.manager?.fullName}},...t?.name&&{name:t?.name},...i&&{propertyOwner:{value:i?.id,label:i?.name}},...r&&{status:r},...t?.permitsRequired&&{permitsRequired:t?.permitsRequired}}})({property:t,customer:i?.account})})}}),ea=et("users")??[],es=et("propertyOwner"),[en,eo]=(0,i.useState)([]);(0,i.useEffect)(()=>{if(!er)return;let{relatedPartyCustomers:e}=g(er.accountLocations??[]);eo(e.map(e=>({value:e.accountId,label:e.account?.name??""})))},[er]);let{data:{jobs:el}={jobs:[]}}=(0,a.t)(w,{variables:{propertyId:m},skip:!m}),[ed,{isLoading:ec}]=(0,P.f)("/location/create",{queryKey:"location-create",method:"POST",onError:e=>{S.show({content:`Error: ${e.message}`,color:"error"})},onCompleted:e=>{h?.(e),S.show({content:"Location was created"}),y?.(),q?.()}}),[eu,{isLoading:em}]=(0,P.f)("/location/update",{queryKey:"location-update",method:"PUT",onError:e=>{S.show({content:`Error: ${e.message}`,color:"error"})},onCompleted:e=>{h?.(e),S.show({content:"Location was created"}),y?.(),q?.()}}),ef=(0,i.useCallback)(async()=>new Promise((e,i)=>{b.show({title:"Add new address",content:(0,t.jsx)(j.f,{onSubmit:async t=>{e(t),q?.()}}),onClose:()=>i(),submit:!1,xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"75vw",lg:"60vw",lg2:"60vw"})}),[q,b]),[ey,{loading:e$,data:{items:ep}={items:[]}}]=(0,r.f)(G.P,{variables:{limit:50,accountId:F.adminId,q:""!==E?`%${E}%`:null}}),e_=async e=>{O(null);let t=e.users??[],i=es?.value,r=t.filter(e=>eg.find(t=>t.id===e)?.account?.id===i),a=en.map(e=>({accountId:e.value,userAccountIds:t.filter(t=>eg.find(e=>e.id===t)?.account?.id===e.value)}));if(m){if("inactive"===e.status&&el.length>0)return void O("This location cannot be made inactive, it has active jobs.");let t=(e=>{let{locationId:t,propertyForm:i,primaryUserAccountIds:r,relatedParties:a}=e;return{locationId:t,access:i.access,primaryUserAccountIds:r,relatedParties:a??[],name:i.name,status:i.status??"active",permitsRequired:!!i.permitsRequired,contactUserId:i.contactUser.value,managerId:i.manager.value,accountId:i.propertyOwner.value}})({locationId:m,propertyForm:e,primaryUserAccountIds:r,relatedParties:a});await eu({body:t})}else{Y.current||(Y.current=await ef());let t=(e=>{let{propertyForm:t,addressForm:i,primaryUserAccountIds:r,relatedParties:a}=e;return{access:t.access,primaryUserAccountIds:r,relatedParties:a??[],name:t.name,status:t.status??"active",permitsRequired:!!t.permitsRequired,contactUserId:t.contactUser.value,managerId:t.manager.value,accountId:t.propertyOwner.value,address:{name:i.name,addressLine2:i.addressLine2,addressLine3:i.addressLine3,county:i.county,addressLine1:i.addressLine1,city:i.city,postCode:i.postCode,countryId:i.countryId}}})({propertyForm:e,addressForm:Y.current,primaryUserAccountIds:r,relatedParties:a});await ed({body:t})}},eh=[...es?.value?[es.value]:[],...en.map(e=>e.value)],{data:{users:eg}={users:[]},loading:eq}=(0,a.t)(C,{variables:{accountIds:eh,role:"user"},skip:!Array.isArray(eh)||eh.length<0||!K,onCompleted:e=>{let{users:t}=e;ee("users",(t?.map?.(e=>({id:e.id,locations:e?.userAccountLocations?.map(e=>e?.location?.locationId)||[]}))||[]).filter(e=>m&&e.locations.includes(m)).map(e=>e?.id)||[])}}),eb=[{sortable:!1,flex:1,field:"account",headerName:"Company name",minWidth:160,renderCell:e=>{let{row:t}=e;return t.account.name}},{sortable:!1,flex:1,field:"fullName",headerName:"Name",minWidth:160},{sortable:!1,flex:1,field:"email",headerName:"Email address",minWidth:260},{sortable:!1,flex:1,field:"contact",headerName:"Contact user",minWidth:160,renderCell:e=>{let{row:i}=e;if(i.isContact)return(0,t.jsx)(f.f,{direction:"row",width:"100%",alignItems:"center",justifyContent:"flex-start",children:(0,t.jsx)(B.default,{color:"error"})})}},{sortable:!1,flex:1,field:"phone",minWidth:160,headerName:"Phone"},{sortable:!1,flex:1,field:"position",minWidth:160,headerName:"Position"},{sortable:!1,flex:1,width:15,field:"role",minWidth:160,headerName:"Role"}],ev=(0,i.useMemo)(()=>eg.map(e=>({...e.user,id:e.id,position:e.position,isContact:e?.isContact,role:e?.role,locations:e?.userAccountLocations?.map(e=>e?.location?.locationId)||[],account:e.account})),[eg]);return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:X(e_),children:[(0,t.jsx)(J.f,{sx:{zIndex:1e5},open:ec||em,children:(0,t.jsx)(z.f,{color:"secondary"})}),!!R&&(0,t.jsx)(T.f,{variant:"filled",severity:"info",color:"info",sx:{marginBottom:2},children:R}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(_,{control:Q,errors:Z,propertyOwner:es,canSelectAccount:!l,setValue:ee})}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(s.e,{defaultValue:null,name:"manager",control:Q,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)($.f,{value:i,onChange:(e,t)=>r(t),label:"Select manager",loading:e$,onOpen:()=>ey(),onSearchChange:H,options:ep,error:!!Z?.manager,helperText:Z?.manager?.message,variant:"standard",color:"secondary"})}})}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(s.e,{defaultValue:null,name:"name",control:Q,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(k.f,{fullWidth:!0,label:"Name",variant:"standard",color:"secondary",value:i,onChange:r,error:!!Z.name,helperText:Z.name?.message,InputLabelProps:{shrink:!!i}})}})}),(0,t.jsx)(f.f,{mb:3,children:(0,t.jsx)(s.e,{defaultValue:null,name:"access",control:Q,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(k.f,{fullWidth:!0,multiline:!0,rows:4,variant:"filled",color:"secondary",placeholder:"Access information",sx:{"& .MuiFilledInput-root":{paddingTop:1}},value:i,onChange:r,error:!!Z.access,helperText:Z.access?.message})}})}),K&&(0,t.jsx)(f.f,{mb:2,children:(0,t.jsx)(s.e,{name:"status",control:Q,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(N.f,{value:i||"",onChange:r,options:L.f,label:"Status",fullWidth:!0,error:!!Z.status,helperText:Z.status?.message,variant:"standard",color:"secondary"})}})}),(0,t.jsxs)(f.f,{children:[(0,t.jsx)(s.e,{name:"permitsRequired",control:Q,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(c.f,{control:(0,t.jsx)(o.f,{color:"secondary",checked:i||!1,onChange:e=>r(e.target.checked)}),label:"Permits required"})}}),(0,t.jsx)(T.f,{severity:"info",sx:{marginY:1,backgroundColor:"rgba(30, 136, 229, 0.1)","& .MuiAlert-icon":{color:"secondary.main"},"& .MuiAlert-message":{color:"secondary.main"}},children:"Please indicate whether permits are required for this site. This can then be used to prompt reminders to upload permits for work orders at this site."})]}),K&&(0,t.jsx)(f.f,{mt:3,children:(0,t.jsx)(W,{value:en,onChange:eo,excludeAccountIds:es?.value?[es?.value]:void 0})}),K&&eg.length>0&&(0,t.jsxs)(f.f,{mb:2,mt:2,children:[(0,t.jsxs)(f.f,{direction:"row",alignItems:"center",mb:1,children:[(0,t.jsx)(p.f,{sx:{fontSize:18,fontWeight:300,color:"gray"},children:"Customer users"}),(0,t.jsx)(V,{title:"Please select the users you would like to link to this site by checking\n                the box beside their name. This will then allow you to assign work\n                orders to them for this site.",children:(0,t.jsx)(u.default,{sx:{fontSize:22,marginLeft:1,color:"gray"}})})]}),(0,t.jsx)(M.s,{columns:eb,loading:eq,rows:ev,checkboxSelection:!0,rowSelectionModel:ea,onRowSelectionModelChange:e=>{ee("users",e)},sx:{"& .MuiCheckbox-root":{"&.Mui-checked":{color:"secondary.main"}}}}),(0,t.jsx)(s.e,{name:"users",control:Q,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}})]})]})}],359786)},920475,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var a=r(e.r(421506)),s=e.r(391398);i.default=(0,a.default)((0,s.jsx)("circle",{cx:"12",cy:"12",r:"10"}),"Brightness1")},28980,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var a=r(e.r(421506)),s=e.r(391398);i.default=(0,a.default)((0,s.jsx)("path",{d:"M16.59 9H15V4c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v5H7.41c-.89 0-1.34 1.08-.71 1.71l4.59 4.59c.39.39 1.02.39 1.41 0l4.59-4.59c.63-.63.19-1.71-.7-1.71M5 19c0 .55.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1H6c-.55 0-1 .45-1 1"}),"DownloadRounded")},849091,e=>{"use strict";var t=e.i(799083);e.s(["f",()=>t.f])},345837,e=>{"use strict";var t=e.i(152078);e.s(["f",()=>t.f])},720676,e=>{"use strict";var t=e.i(172694);e.s(["f",()=>t.U])}]);