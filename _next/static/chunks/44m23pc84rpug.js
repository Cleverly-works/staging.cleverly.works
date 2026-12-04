(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,122989,e=>{"use strict";var t=e.i(391398),i=e.i(280445),s=e.i(668921),r=e.i(231637),a=e.i(901004),n=e.i(539117),o=e.i(471973);let d=(0,i.f)(s.f)(()=>({"&.MuiFormControl-root":{display:"flex",flexDirection:"column",alignItems:"flex-start"}})),l=(0,i.f)(r.f)(e=>{let{theme:t,variant:i}=e;return{"&.MuiFormLabel-root.MuiInputLabel-root.Mui-focused":{color:t.palette.secondary.main},..."outlined"===i&&{backgroundColor:"#fff",padding:"2px 6px 0",marginLeft:"-5px"}}});e.s(["f",0,e=>{let{fullWidth:i,variant:s,label:r,options:c,value:u,onChange:m,helperText:f,error:y,hideLabel:$,renderOption:p,...h}=e;return(0,t.jsxs)(d,{variant:s,fullWidth:i,error:y,hiddenLabel:$,children:[!$&&(0,t.jsx)(l,{variant:s,children:r}),(0,t.jsx)(n.f,{fullWidth:i,displayEmpty:!0,value:u||"",onChange:m,sx:{position:"relative"},renderValue:()=>{let e=c.find(e=>e.value===u);return e?e.label:""},error:y,...h,children:c.length?c.map(e=>(0,t.jsx)(a.f,{value:e.value,disabled:e.disabled,children:p?p(e):e.label},e.value)):(0,t.jsx)(a.f,{disabled:!0,value:"",children:"No options"})}),f&&(0,t.jsx)(o.f,{error:y,children:f})]})}])},851123,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`,s=t.f`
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
`,a=t.f`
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
`,d=t.f`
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
`,l=t.f`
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
`,h=t.f`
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
`,_=t.f`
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
`,v=t.f`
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
`,A=t.f`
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
`,w=t.f`
  query GetSlasForSelectNew($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    items: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      label: name
      value: id
    }
  }
`,k=t.f`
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
`,L=t.f`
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
`,j=t.f`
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
`;e.s(["V",0,m,"M",0,f,"J",0,L,"c",0,h,"m",0,d,"_",0,a,"W",0,n,"B",0,o,"a",0,j,"v",0,x,"S",0,C,"Z",0,k,"X",0,i,"D",0,q,"Y",0,c,"g",0,_,"b",0,$,"h",0,y,"o",0,p,"j",0,S,"O",0,v,"d",0,b,"T",0,g,"U",0,w,"i",0,s,"e",0,r,"z",0,I,"A",0,A,"p",0,u,"P",0,l])},842088,964919,e=>{"use strict";let t=(e,t)=>e?.addresses?.find(e=>!0===e[t])||null,i=e=>!!(e.addressLine1?.trim()||e.city?.trim()||e.postCode?.trim()),s=e=>{let t=e?.address||e;return t&&i(t)?{name:t.name||"",addressLine1:t.addressLine1||"",addressLine2:t.addressLine2||"",addressLine3:t.addressLine3||"",city:t.city||"",county:t.county||"",postCode:t.postCode||"",countryId:t.countryId||t.country?.id||1}:null};e.s(["U",0,e=>[e.addressLine1,e.addressLine2,e.addressLine3,e.city,e.county,e.postCode].map(e=>e?.trim()).filter(Boolean).join(", "),"S",0,e=>t(e,"registered")||t(e,"invoice")||e?.addresses?.[0]||null,"k",0,i,"Q",0,s],964919);var r=e.i(220303);let a=e=>{if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"!=typeof e||""===e.trim())return null;let t=Number(e.trim());return Number.isFinite(t)?t:null},n=e=>{let t=e?.coordinates;if(!Array.isArray(t)||t.length<2)return null;let i=a(t[0]),s=a(t[1]);return null==s||null==i||s<-90||s>90||i<-180||i>180?null:{lat:s,lng:i}},o=e=>n(e?.geo),d=async e=>{let t=s(e);if(!t)return null;try{var i=await r.R.fetchQuery("/maps/geocode",{method:"POST",body:{address:t}});if(!i)return null;let e=i.coordinates?.lat??i.lat;return o({geo:{coordinates:[i.coordinates?.lng??i.lng,e]}})}catch{return null}},l=async(e,t)=>{let i=o(e?.address||e);if(i)return i;let[s,r]=t?.coordinates??[],a=o({geo:{coordinates:[s,r]}});return a||d(e)};e.s(["g",0,d,"h",0,n,"Z",0,o,"t",0,l,"l",0,(e,t)=>{let i=o(e?.address||e);if(i)return i;let[s,r]=t?.coordinates??[];return o({geo:{coordinates:[s,r]}})},"a",0,a],842088)},123518,e=>{"use strict";e.s(["f",0,[{label:"United Kingdom",value:1},{label:"Ireland",value:4}]])},410355,e=>{"use strict";var t=e.i(391398),i=e.i(422411),s=e.i(424894),r=e.i(426778);let a=(0,r.t)().shape({id:(0,r.H)().nullable(),name:(0,r.x)(),invoicingEntity:(0,r.x)(),invoicingEmail:(0,r.x)(),addressLine1:(0,r.x)().required(),addressLine2:(0,r.x)(),addressLine3:(0,r.x)(),city:(0,r.x)().required(),postCode:(0,r.x)().required().matches("^([Gg][Ii][Rr] 0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?))))\\s?[0-9][A-Za-z]{2})$|^([AC-FHKNPRTV-Y]\\d{2}|D6W)\\s[0-9AC-FHKNPRTV-Y]{4}$","Invalid Post Code"),county:(0,r.x)(),countryId:(0,r.H)().required()});var n=e.i(123518),o=e.i(755548),d=e.i(813843),l=e.i(652148),c=e.i(115871),u=e.i(122989);let m={fontSize:"20px",fontWeight:300,marginBottom:"15px",color:"gray"};e.s(["f",0,e=>{let{defaultValues:r,onSubmit:f,type:y}=e,{control:$,errors:p,handleSubmit:h,register:_}=(0,i.G)({defaultValues:{...r},resolver:(0,s.yupResolver)(a)});return(0,t.jsxs)("form",{id:"offCanvasForm",onSubmit:h(f),children:[(0,t.jsxs)(d.f,{spacing:2,children:[(0,t.jsx)(c.f,{sx:m,children:"Address Form"}),(0,t.jsx)(l.f,{fullWidth:!0,name:"name",inputRef:_,label:"Address name",variant:"standard",color:"secondary",error:!!p.name}),"invoice"===y&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.f,{fullWidth:!0,name:"invoicingEmail",inputRef:_,label:"Invoicing email",type:"email",variant:"standard",color:"secondary",error:!!p.invoicingEmail}),(0,t.jsx)(l.f,{fullWidth:!0,name:"invoicingEntity",inputRef:_,label:"Invoicing entity",multiline:!0,rows:4,variant:"filled",color:"secondary",error:!!p.invoicingEntity})]}),(0,t.jsxs)(d.f,{direction:"row",spacing:2,children:[(0,t.jsx)(l.f,{fullWidth:!0,name:"addressLine1",inputRef:_,label:"Address Line 1*",variant:"standard",color:"secondary",error:!!p.addressLine1}),(0,t.jsx)(l.f,{fullWidth:!0,name:"addressLine2",inputRef:_,label:"Address Line 2",variant:"standard",color:"secondary",error:!!p.addressLine2})]}),(0,t.jsxs)(d.f,{direction:"row",spacing:2,children:[(0,t.jsx)(l.f,{fullWidth:!0,name:"addressLine3",inputRef:_,label:"Address Line 3",variant:"standard",color:"secondary",error:!!p.addressLine3}),(0,t.jsx)(l.f,{fullWidth:!0,name:"city",inputRef:_,label:"City*",variant:"standard",color:"secondary",error:!!p.city})]}),(0,t.jsxs)(d.f,{direction:"row",spacing:2,children:[(0,t.jsx)(l.f,{fullWidth:!0,name:"postCode",inputRef:_,label:"Post Code*",variant:"standard",color:"secondary",error:!!p.postCode}),(0,t.jsx)(l.f,{fullWidth:!0,name:"county",inputRef:_,label:"County",variant:"standard",color:"secondary",error:!!p.county})]}),(0,t.jsx)(d.f,{marginBottom:4,children:(0,t.jsx)(i.e,{name:"countryId",control:$,render:e=>{let{value:i,onChange:s}=e;return(0,t.jsx)(u.f,{value:i,onChange:s,options:n.f,label:"Country*",fullWidth:!0,error:!!p.countryId,variant:"standard",color:"secondary"})}})})]}),(0,t.jsx)(d.f,{direction:"row",justifyContent:"flex-end",marginTop:3,spacing:2,children:(0,t.jsx)(o.f,{variant:"contained",color:"secondary",type:"submit",children:"Submit"})}),r?.id&&(0,t.jsx)("input",{ref:_,name:"id",type:"hidden"})]})}],410355)},362407,e=>{"use strict";var t=e.i(391398),i=e.i(191788),s=e.i(776204),r=e.i(432171),a=e.i(990071),n=e.i(410355),o=e.i(74633),d=e.i(411331),l=e.i(842088),c=e.i(755548),u=e.i(813843),m=e.i(4142),f=e.i(115871),y=e.i(497844);let $=e=>{let{addresses:i=[],entity:r,entityId:$,loading:p,onSelected:h,refetch:_,selectable:g=!1,selected:v,type:b,editable:q}=e,I=(0,d.f)(),[x]=(0,s.f)(a.g,{onCompleted:()=>{I.close(),_()}}),[A]=(0,s.f)(a.h,{onCompleted:()=>{I.close(),_()}}),S=async e=>{e.countryId||(e.countryId=1);let t=await (0,l.g)(e);if(e.id?e.meta={invoicingEmail:e.invoicingEmail,...e.meta}:e.meta={invoicingEmail:e.invoicingEmail},delete e.invoicingEmail,e.geo=t?{type:"Point",coordinates:[t.lng,t.lat]}:null,e.id){let t=parseInt(e.id);await A({variables:{id:t,changes:e}})}else e.Address_Entities={data:{entity:r,entityId:$,status:"active"}},await x({variables:{objects:[e]}})},w=e=>{let s=i.find(t=>t.id===e.id),r=s?s.address:null,a=r&&{id:r.id,invoicingEmail:r.meta?.invoicingEmail,invoicingEntity:r.invoicingEntity,name:r.name,addressLine1:r.addressLine1,addressLine2:r.addressLine2,addressLine3:r.addressLine3,city:r.city,postCode:r.postCode,county:r.county,countryId:r.country?.id};I.show({content:(0,t.jsx)(n.f,{defaultValues:a,onSubmit:S,type:b}),title:r?"Edit address":"invoice"===b?"Add new invoice address":"Add new address",submit:!1})},k=[{field:"id",headerName:"ID",sortable:!1},{field:"select",headerName:"Select",sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsx)(m.f,{checked:Number(v)===i.select,onChange:e=>{h(i.select,e.target.checked)},size:"small",color:"secondary"})},maxWidth:65},{field:"address",headerName:"Address",flex:1,sortable:!1,renderCell:e=>{let{row:i}=e;return(0,t.jsxs)(u.f,{children:[(0,t.jsx)(f.f,{children:i.address?.name}),(0,t.jsx)(f.f,{children:i.address.country?.name||""}),(0,t.jsx)(f.f,{children:i.address.addressLine1}),(0,t.jsx)(f.f,{children:i.address.city})]})}},{field:"email",headerName:"Email",sortable:!1},{field:"actions",headerName:"Actions",sortable:!1,renderCell(e){let{row:i}=e;return(0,t.jsx)(y.f,{actions:[{icon:"edit",tooltip:"Edit",onClick:()=>{w(i)}}]})}}],C=i?.map(e=>{let t=e.address;return{id:e.id,select:t.id,address:t,email:t.meta?.invoicingEmail||"-",actions:""}})||[];return(0,t.jsxs)(t.Fragment,{children:[q&&(0,t.jsx)(u.f,{marginBottom:3,justifyContent:"flex-start",flexDirection:"row",children:(0,t.jsx)(c.f,{variant:"contained",color:"secondary",onClick:w,children:"Add new address"})}),(0,t.jsx)(o.s,{columns:k,rowHeight:100,columnVisibilityModel:{id:!1,select:g&&!!q,address:!0,email:"invoice"===b,actions:!!q},loading:p,paginationSize:50,rows:C,autoHeight:!0})]})};var p=e.i(795617),h=e.i(594301),_=e.i(936641),g=e.i(652148);let v={fontSize:"20px",fontWeight:300,marginBottom:"15px",color:"gray"};e.s(["f",0,e=>{let{addressId:n,entity:o,entityId:d,id:l,onSubmit:u,type:m,showAccessInformation:y=!1,accessInformation:b}=e,[q,I]=(0,i.useState)(n||null),[x,A]=(0,i.useState)(!1),[S,w]=(0,i.useState)(!1),[k,C]=(0,i.useState)(!1),[L,j]=(0,i.useState)(b??""),F=(0,p.N)(m),T=(0,p.p)(o),{hasRole:E}=(0,h.f)(),G=E("customer"),{loading:R,data:{item:W}={item:null},refetch:U}=(0,r.t)(T,{variables:{id:d}}),[N]=(0,s.f)(a.H,{onCompleted:e=>{u&&u(e)}}),[B]=(0,s.f)(a.I,{onCompleted:e=>{u&&u(e)}}),M=[];if(W){W.addresses&&M.push(...W.addresses);let e=W.accounts?.find(e=>"primary"===e.linkType)?.account;e?.addresses&&e?.addresses.forEach(e=>{M.find(t=>t.address.id===e.address.id)||M.push(e)})}let z=async(e,t)=>{w(!1),A(!1),t?(I(parseInt(e)),await O(parseInt(e))):(I(null),A(!0))},O=async e=>{if(q!==e){let t=null,i=null;if(M.forEach(s=>{s.address.id===e&&(t=s.entity,i=s.id)}),i&&t===o){let e={id:parseInt(i),changes:{[m]:!0},whereOld:{entityId:{_eq:d},[m]:{_eq:!0}},changesOld:{[m]:!1}};await B({variables:e}),w(!0)}else{let t=[{addressId:parseInt(e),entity:o,entityId:d,status:"active",[m]:!0}];await N({variables:{objects:t,whereOld:{entityId:{_eq:d},[m]:{_eq:!0}},changesOld:{[m]:!1}}}),w(!0)}}else u&&u(null)},P=async()=>{C(!1),await u?.({access:L}),C(!0)};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(f.f,{sx:v,children:F}),S&&(0,t.jsx)(_.f,{severity:"success",sx:{marginBottom:3},children:"Selection saved."}),x&&(0,t.jsx)(_.f,{severity:"info",sx:{marginBottom:3},children:"You should select at least one address."}),k&&(0,t.jsx)(_.f,{severity:"success",sx:{marginBottom:3},children:"Access information saved."}),(0,t.jsx)($,{addresses:M,entity:o,entityId:d,id:l,loading:R,refetch:U,selectable:!0,selected:q,type:m,onSelected:z,editable:!G}),y&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(g.f,{fullWidth:!0,multiline:!0,rows:4,variant:"filled",color:"secondary",label:"Access information",value:L,onChange:e=>j(e.target.value),sx:{mt:2}}),(0,t.jsx)(c.f,{variant:"contained",color:"secondary",sx:{mt:2},onClick:P,children:"Save"})]})]})}],362407)},795617,e=>{"use strict";var t=e.i(990071),i=e.i(842088);let s=(e,t)=>e?.addresses&&e.addresses.length?e.addresses.find(e=>!0===e[t]):null;e.s(["c",0,e=>{let{address:t,sublocation:i,type:s="inline",hideinvoicingEntity:r=!1}=e;if(!t)return"";let a="",n=i?.name?` (${i.name})`:"";return"stacked"===s?(a+=!r&&t.invoicingEntity?t.invoicingEntity+"\n":"",a+=t.addressLine1?t.addressLine1+n+"\n":n,a+=t.addressLine2?t.addressLine2+"\n":"",a+=t.addressLine3?t.addressLine3+"\n":"",a+=t.city?t.city+"\n":"",a+=t.county?t.county+"\n":""):(a+=!r&&t.invoicingEntity?t.invoicingEntity+" ":"",a+=t.addressLine1?t.addressLine1+n+" ":n,a+=t.addressLine2?t.addressLine2+" ":"",a+=t.addressLine3?t.addressLine3+" ":"",a+=t.city?t.city+" ":"",a+=t.county?t.county+" ":""),(a+=t.postCode?t.postCode.trim():"").trim()},"H",0,e=>[e?.name?.trim(),e?.addressLine1?.trim()].filter(Boolean).join(", ")||"-","w",0,s,"N",0,e=>{let t="Select address";switch(e){case"registered":t="Select address";break;case"operating":t="Select operating address";break;case"trading":t="Select trading address";break;case"invoice":t="Select invoice address"}return t},"p",0,e=>{let i=null;switch(e){case"Account":i=t.A;break;case"Location":i=t.R;break;default:throw Error(`Unsupported entity type: ${e}`)}if(!i)throw Error("Query cannot be null");return i},"u",0,(e,t)=>{let i=null;return"customer"===t?i=s(e.location,"invoice")||s(e.customer,"invoice")||s(e.location,"registered"):"supplier"===t&&(i=s(e.supplier,"invoice")||s(e.supplier,"registered")),i},"D",0,e=>{let t=(0,i.h)(e?.geo);return t?`${t.lat},${t.lng}`:`${e.addressLine1} ${e.city} ${e.postCode}`}])},990071,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`,s=t.f`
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
`,r=t.f`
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
  ${s}
`,a=t.f`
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
  ${s}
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
`,d=t.f`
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
`,l=t.f`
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
`;e.s(["S",0,s,"a",0,i,"g",0,n,"H",0,d,"A",0,r,"R",0,a,"h",0,o,"I",0,l])},834744,e=>{"use strict";var t=e.i(460997),i=e.i(75907),s=e.i(191788),r=e.i(954624),a=e.i(46739),n=e.i(600961),o=e.i(70376),d=e.i(806830),l=e.i(332330),c=e.i(347539),u=e.i(391398);let m=["className","component","disableGutters","fixed","maxWidth","classes"],f=(0,c.f)(),y=(0,l.f)("div",{name:"MuiContainer",slot:"Root",overridesResolver:(e,t)=>{let{ownerState:i}=e;return[t.root,t[`maxWidth${(0,o.f)(String(i.maxWidth))}`],i.fixed&&t.fixed,i.disableGutters&&t.disableGutters]}}),$=e=>(0,d.f)({props:e,name:"MuiContainer",defaultTheme:f});var p=e.i(464107),h=e.i(396851),_=e.i(395724);let g=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{createStyledComponent:d=y,useThemeProps:l=$,componentName:c="MuiContainer"}=e,f=d(e=>{let{theme:t,ownerState:s}=e;return(0,i.f)({width:"100%",marginLeft:"auto",boxSizing:"border-box",marginRight:"auto",display:"block"},!s.disableGutters&&{paddingLeft:t.spacing(2),paddingRight:t.spacing(2),[t.breakpoints.up("sm")]:{paddingLeft:t.spacing(3),paddingRight:t.spacing(3)}})},e=>{let{theme:t,ownerState:i}=e;return i.fixed&&Object.keys(t.breakpoints.values).reduce((e,i)=>{let s=t.breakpoints.values[i];return 0!==s&&(e[t.breakpoints.up(i)]={maxWidth:`${s}${t.breakpoints.unit}`}),e},{})},e=>{let{theme:t,ownerState:s}=e;return(0,i.f)({},"xs"===s.maxWidth&&{[t.breakpoints.up("xs")]:{maxWidth:Math.max(t.breakpoints.values.xs,444)}},s.maxWidth&&"xs"!==s.maxWidth&&{[t.breakpoints.up(s.maxWidth)]:{maxWidth:`${t.breakpoints.values[s.maxWidth]}${t.breakpoints.unit}`}})});return s.forwardRef(function(e,s){let d=l(e),{className:y,component:$="div",disableGutters:p=!1,fixed:h=!1,maxWidth:_="lg"}=d,g=(0,t.f)(d,m),v=(0,i.f)({},d,{component:$,disableGutters:p,fixed:h,maxWidth:_}),b=((e,t)=>{let{classes:i,fixed:s,disableGutters:r,maxWidth:d}=e,l={root:["root",d&&`maxWidth${(0,o.f)(String(d))}`,s&&"fixed",r&&"disableGutters"]};return(0,n.f)(l,e=>(0,a.f)(t,e),i)})(v,c);return(0,u.jsx)(f,(0,i.f)({as:$,ownerState:v,className:(0,r.f)(b.root,y),ref:s},g))})}({createStyledComponent:(0,h.f)("div",{name:"MuiContainer",slot:"Root",overridesResolver:(e,t)=>{let{ownerState:i}=e;return[t.root,t[`maxWidth${(0,p.f)(String(i.maxWidth))}`],i.fixed&&t.fixed,i.disableGutters&&t.disableGutters]}}),useThemeProps:e=>(0,_.f)({props:e,name:"MuiContainer"})});e.s(["f",0,g],834744)},4142,e=>{"use strict";var t=e.i(460997),i=e.i(75907),s=e.i(191788),r=e.i(889878),a=e.i(600961),n=e.i(477366),o=e.i(464107),d=e.i(272932),l=e.i(280445),c=e.i(395724),u=e.i(713149),m=e.i(46739);function f(e){return(0,m.f)("MuiSwitch",e)}let y=(0,u.f)("MuiSwitch",["root","edgeStart","edgeEnd","switchBase","colorPrimary","colorSecondary","sizeSmall","sizeMedium","checked","disabled","input","thumb","track"]);var $=e.i(391398);let p=["className","color","edge","size","sx"],h=(0,l.f)("span",{name:"MuiSwitch",slot:"Root",overridesResolver:(e,t)=>{let{ownerState:i}=e;return[t.root,i.edge&&t[`edge${(0,o.f)(i.edge)}`],t[`size${(0,o.f)(i.size)}`]]}})({display:"inline-flex",width:58,height:38,overflow:"hidden",padding:12,boxSizing:"border-box",position:"relative",flexShrink:0,zIndex:0,verticalAlign:"middle","@media print":{colorAdjust:"exact"},variants:[{props:{edge:"start"},style:{marginLeft:-8}},{props:{edge:"end"},style:{marginRight:-8}},{props:{size:"small"},style:{width:40,height:24,padding:7,[`& .${y.thumb}`]:{width:16,height:16},[`& .${y.switchBase}`]:{padding:4,[`&.${y.checked}`]:{transform:"translateX(16px)"}}}}]}),_=(0,l.f)(d.f,{name:"MuiSwitch",slot:"SwitchBase",overridesResolver:(e,t)=>{let{ownerState:i}=e;return[t.switchBase,{[`& .${y.input}`]:t.input},"default"!==i.color&&t[`color${(0,o.f)(i.color)}`]]}})(e=>{let{theme:t}=e;return{position:"absolute",top:0,left:0,zIndex:1,color:t.vars?t.vars.palette.Switch.defaultColor:`${"light"===t.palette.mode?t.palette.common.white:t.palette.grey[300]}`,transition:t.transitions.create(["left","transform"],{duration:t.transitions.duration.shortest}),[`&.${y.checked}`]:{transform:"translateX(20px)"},[`&.${y.disabled}`]:{color:t.vars?t.vars.palette.Switch.defaultDisabledColor:`${"light"===t.palette.mode?t.palette.grey[100]:t.palette.grey[600]}`},[`&.${y.checked} + .${y.track}`]:{opacity:.5},[`&.${y.disabled} + .${y.track}`]:{opacity:t.vars?t.vars.opacity.switchTrackDisabled:`${"light"===t.palette.mode?.12:.2}`},[`& .${y.input}`]:{left:"-100%",width:"300%"}}},e=>{let{theme:t}=e;return{"&:hover":{backgroundColor:t.vars?`rgba(${t.vars.palette.action.activeChannel} / ${t.vars.palette.action.hoverOpacity})`:(0,n.alpha)(t.palette.action.active,t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}},variants:[...Object.entries(t.palette).filter(e=>{let[,t]=e;return t.main&&t.light}).map(e=>{let[i]=e;return{props:{color:i},style:{[`&.${y.checked}`]:{color:(t.vars||t).palette[i].main,"&:hover":{backgroundColor:t.vars?`rgba(${t.vars.palette[i].mainChannel} / ${t.vars.palette.action.hoverOpacity})`:(0,n.alpha)(t.palette[i].main,t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}},[`&.${y.disabled}`]:{color:t.vars?t.vars.palette.Switch[`${i}DisabledColor`]:`${"light"===t.palette.mode?(0,n.lighten)(t.palette[i].main,.62):(0,n.darken)(t.palette[i].main,.55)}`}},[`&.${y.checked} + .${y.track}`]:{backgroundColor:(t.vars||t).palette[i].main}}}})]}}),g=(0,l.f)("span",{name:"MuiSwitch",slot:"Track",overridesResolver:(e,t)=>t.track})(e=>{let{theme:t}=e;return{height:"100%",width:"100%",borderRadius:7,zIndex:-1,transition:t.transitions.create(["opacity","background-color"],{duration:t.transitions.duration.shortest}),backgroundColor:t.vars?t.vars.palette.common.onBackground:`${"light"===t.palette.mode?t.palette.common.black:t.palette.common.white}`,opacity:t.vars?t.vars.opacity.switchTrack:`${"light"===t.palette.mode?.38:.3}`}}),v=(0,l.f)("span",{name:"MuiSwitch",slot:"Thumb",overridesResolver:(e,t)=>t.thumb})(e=>{let{theme:t}=e;return{boxShadow:(t.vars||t).shadows[1],backgroundColor:"currentColor",width:20,height:20,borderRadius:"50%"}}),b=s.forwardRef(function(e,s){let n=(0,c.f)({props:e,name:"MuiSwitch"}),{className:d,color:l="primary",edge:u=!1,size:m="medium",sx:y}=n,b=(0,t.f)(n,p),q=(0,i.f)({},n,{color:l,edge:u,size:m}),I=(e=>{let{classes:t,edge:s,size:r,color:n,checked:d,disabled:l}=e,c={root:["root",s&&`edge${(0,o.f)(s)}`,`size${(0,o.f)(r)}`],switchBase:["switchBase",`color${(0,o.f)(n)}`,d&&"checked",l&&"disabled"],thumb:["thumb"],track:["track"],input:["input"]},u=(0,a.f)(c,f,t);return(0,i.f)({},t,u)})(q),x=(0,$.jsx)(v,{className:I.thumb,ownerState:q});return(0,$.jsxs)(h,{className:(0,r.f)(I.root,d),sx:y,ownerState:q,children:[(0,$.jsx)(_,(0,i.f)({type:"checkbox",icon:x,checkedIcon:x,ref:s,ownerState:q},b,{classes:(0,i.f)({},I,{root:I.switchBase})})),(0,$.jsx)(g,{className:I.track,ownerState:q})]})});e.s(["f",0,b],4142)}]);