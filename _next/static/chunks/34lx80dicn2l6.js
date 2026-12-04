(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,218659,e=>{"use strict";var t=e.i(391398),i=e.i(280445),a=e.i(115871),r=e.i(813843),n=e.i(755548),s=e.i(587369);let o=(0,i.f)("img")({width:"300px",height:"250px"});e.s(["f",0,e=>{let{imageSrc:i,sx:l={},imageSx:c={},title:u,titleSx:d={},subtitleFirstLine:m,subtitleFirstLineSx:f={},subtitleSecondLine:$,subtitleSecondLineSx:y={},buttonText:_,onAction:q}=e,p=(0,s.f)("(max-width: 400px)");return(0,t.jsxs)(r.f,{sx:{...l,width:"100%",height:"100%"},justifyContent:"center",alignItems:"center",spacing:2,color:"#757575",children:[(0,t.jsx)(o,{src:i,sx:{...c,width:p?"250px":"300px"}}),(0,t.jsx)(a.f,{typography:"h5",sx:{...d},children:u}),(0,t.jsxs)(r.f,{alignItems:"center",sx:{padding:"0px 10px",textAlign:"center"},children:[(0,t.jsx)(a.f,{sx:{...f},children:m}),(0,t.jsx)(a.f,{sx:{...y},children:$})]}),_&&q&&(0,t.jsx)(n.f,{variant:"contained",color:"secondary",onClick:q,children:_})]})}])},526374,e=>{"use strict";var t=e.i(391398),i=e.i(443103),a=e.i(432171),r=e.i(247297),n=e.i(515523),s=e.i(987171),o=e.i(738251),l=e.i(76381),c=e.i(773831),u=e.i(388866),d=e.i(901004),m=e.i(522507),f=e.i(813843),$=e.i(652148),y=e.i(191788),_=e.i(514707),q=e.i(498681),p=e.i(21557),I=e.i(190844),g=e.i(886292),b=e.i(59626),h=e.i(552987),v=e.i(731349),S=e.i(330774);let x=(0,s.t)({trim:!0}),T=(0,_.f)(m.U)({"& .MuiPaper-root":{borderRadius:"12px"}});e.s(["f",0,e=>{let{hideTagsList:s=!1,entityId:m,entity:_,values:w=[],name:A="tags",setValue:k=()=>{},refetchQueries:C=[],showAllTags:F=!1,preloadTags:j=!1,slaJobTimings:G=null,removeTagTarget:U}=e,[L,E]=(0,y.useState)(null),[N,P]=(0,y.useState)(""),[M,O]=(0,y.useState)(""),R=(0,y.useRef)(null),D=!!L,B=(0,y.useCallback)(()=>{null!==R.current&&(clearTimeout(R.current),R.current=null)},[]),J=(0,y.useCallback)(e=>{B(),R.current=setTimeout(()=>{R.current=null,P(e.trim())},500)},[B]);(0,y.useEffect)(()=>()=>B(),[B]);let V=(0,p.f)(),K=(0,q.f)().can("taxonomy.manage"),{data:{tags:W}={tags:[]},loading:z}=(0,a.t)(g.J,{skip:!m||!D&&!j,variables:{entityId:m,entity:_},onCompleted:e=>{let{tags:t}=e;k(A,t)}}),{data:{tags:H}={tags:[]},loading:Q}=(0,a.t)(g.r,{skip:!L,variables:{entityId:m??-1,entity:_,q:""!==N?`%${N}%`:null}}),{createTag:Y,updateTag:Z,attachTag:X,removeLink:ee,creating:et,updating:ei,attaching:ea,removing:er}=(0,b.f)({onError:e=>{V.show({content:`Error: ${e.message}`,severity:"error"})},refetchQueries:["GetEntityTags","GetTagsForEntity",...C]}),en=async(e,t)=>{if("string"==typeof t)return;let a=new Set(i.uniqBy([...W,...w],e=>e.tag?.id).map(e=>e.tag.id));if(t&&"inputValue"in t&&m){let e=await Y(t.inputValue??"");e&&await X(e.id,[{entity:_,entityId:m}])}else if(t&&"value"in t&&m){if(a.has(Number(t.value)))return;await X(Number(t.value),[{entity:_,entityId:m}])}else if(t&&"inputValue"in t){let e=await Y(t.inputValue??"");if(!e)return;k(A,i.uniqBy([...w,{id:null,tag:e}],e=>e.tag.id))}else t&&"value"in t&&t.value&&"label"in t&&t.label&&"meta"in t&&t.meta&&k(A,i.uniqBy([...w,{id:null,tag:{id:Number(t.value),name:t.label,meta:t.meta}}],e=>e.tag.id))},es=(0,y.useCallback)((e,t)=>{let i=x(e,t),a=t.inputValue.trim(),r=e.some(e=>"label"in e&&a===e.label);return""===a||r||i.push({inputValue:a,label:`Add "${a}"`,value:a}),i},[]),eo=(0,y.useCallback)(e=>"string"==typeof e?e:e.inputValue?e.inputValue:e.label,[]),el=async(e,t)=>{let i=await Z(e,t);i&&k(A,w.map(t=>t.tag.id===e?{...t,tag:i}:t))},ec=e=>{let{tagId:t,color:i}=e;return el(t,{meta:{color:i}})},eu=e=>{let{tagId:t,name:i}=e;return el(t,{name:i})},ed=(0,y.useMemo)(()=>i.uniqBy([...W,...w],e=>e.tag?.id),[W,w]),em=(0,y.useMemo)(()=>H.filter(e=>!(0,S.f)(e)).filter(e=>!ed.some(t=>t.tag.id===e.id)).map(e=>({label:e.name,value:e.id,meta:e.meta})),[H,ed]),ef=(0,y.useMemo)(()=>(0,v.R)(ed),[ed]);return(0,t.jsxs)(f.f,{direction:"row",alignItems:"center",children:[!s&&(0,t.jsx)(h.f,{tags:ed,handleDeleteTagEntity:e=>{if(m)return ee(e);k(A,w.filter((t,i)=>i!==e))},showAllTags:F,slaJobTimings:G,removeTagTarget:U}),(0,t.jsx)(T,{id:D?"tags-popover":void 0,open:D,anchorEl:L,onClose:()=>{B(),P(""),O(""),E(null)},anchorOrigin:{vertical:"top",horizontal:"right"},children:(0,t.jsxs)(o.f,{sx:{maxHeight:"80vh",width:"280px",p:"10px",pt:"5px"},children:[(0,t.jsx)(n.f,{freeSolo:!0,selectOnFocus:!0,clearOnBlur:!0,handleHomeEndKeys:!0,clearOnEscape:!0,disabled:z,inputValue:M,options:[...em],onChange:(e,t)=>{if(null===t){B(),P(""),O("");return}"string"==typeof t||(B(),P(""),O("")),en(e,t)},onInputChange:(e,t,i)=>{if("input"===i){O(t),J(t);return}B(),P(""),"clear"===i||"reset"===i?O(""):O(t)},filterOptions:K?es:x,getOptionLabel:eo,renderOption:(e,i)=>(0,t.jsx)(d.f,{...e,children:i.label}),renderInput:e=>(0,t.jsx)($.f,{...e,variant:"standard",color:"secondary",label:"Search tag",InputProps:{...e.InputProps,endAdornment:(0,t.jsxs)(t.Fragment,{children:[Q||et||ea?(0,t.jsx)(l.f,{color:"inherit",size:20}):null,e.InputProps.endAdornment]})}}),sx:{pl:"16px",pr:"16px"}}),z||er||ei?(0,t.jsx)(f.f,{width:"100%",alignItems:"center",p:4,children:(0,t.jsx)(l.f,{color:"secondary"})}):(0,t.jsx)(u.f,{children:ef?.map(e=>{let i=(0,S.f)(e.tag);return(0,t.jsx)(I.f,{tagEntityId:e.id??e.tag.id,tagId:e.tag.id,name:e.tag.name,color:(0,v.f)(e.tag.meta),editable:!i,onDelete:s||i?void 0:()=>(e=>{if(m&&null!=e.id)return ee(e.id);k(A,w.filter(t=>t.tag.id!==e.tag.id))})(e),onColorChange:ec,onNameChange:eu},e.tag.id)})})]})}),(0,t.jsx)(c.f,{color:"black",onClick:e=>{e.stopPropagation(),B(),P(""),O(""),E(e.currentTarget)},children:(0,t.jsx)(r.default,{sx:{height:"16px",width:"16px"}})})]})}])},59626,694426,e=>{"use strict";var t=e.i(159080),i=e.i(98926),a=e.i(511667);let r=function(){let{onError:e,refetchQueries:t}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=(0,i.f)(),[n,{isLoading:s}]=(0,a.f)("/taxonomy",{queryKey:"taxonomy-create",method:"POST",onError:e}),[o,{isLoading:l}]=(0,a.f)("/taxonomy/:taxonomyId",{queryKey:"taxonomy-update",method:"PUT",onError:e}),c=async e=>(e&&t?.length&&await r.refetchQueries({include:t}),e);return{createTaxonomy:async e=>c(await n({body:e})),updateTaxonomy:async(e,t)=>c(await o({body:t,pathParams:{taxonomyId:e}})),creating:s,updating:l}};e.s(["f",0,r],694426);let n=t.f`
  fragment TagWriteFields on Taxonomy {
    name
    meta
    clientMeta
  }
`,s=e=>{let{id:t,name:i,meta:a}=e;return{id:t,name:i,meta:a}};e.s(["f",0,function(){let{onError:e,refetchQueries:t}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=(0,i.f)(),{createTaxonomy:l,updateTaxonomy:c,creating:u,updating:d}=r({onError:e,refetchQueries:t}),[m,{isLoading:f}]=(0,a.f)("/taxonomy/tags/attach",{queryKey:"tag-attach",method:"POST",onError:e}),[$]=(0,a.f)("/taxonomy/tags/detach",{queryKey:"tag-detach",method:"POST",onError:e}),[y,{isLoading:_}]=(0,a.f)("/taxonomy/tags/links/:linkId",{queryKey:"tag-link-remove",method:"DELETE",onError:e}),q=async e=>(e&&t?.length&&await o.refetchQueries({include:t}),e);return{createTag:async e=>{let t=await l({type:"tags",status:"active",name:e,meta:{color:"#0679d8"},isGroup:!1});return t&&s(t)},updateTag:async(e,t)=>{let i=await c(e,t);if(i)return o.writeFragment({id:o.cache.identify({__typename:"Taxonomy",id:e}),fragment:n,data:{name:i.name,meta:i.meta,clientMeta:i.meta}}),s(i)},attachTag:async(e,t)=>q(await m({body:{taxonomyId:e,targets:t}})),detachTag:async(e,t)=>q(await $({body:{taxonomyId:e,targets:t}})),removeLink:async e=>q(await y({pathParams:{linkId:e}})),creating:u,updating:d,attaching:f,removing:_}}],59626)},886292,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetTagsForEntity(
    $entityId: Int!
    $entity: String!
    $q: String
    $limit: Int = 50
    $offset: Int = 0
  ) {
    tags: Taxonomy(
      where: {
        name: { _ilike: $q }
        status: { _eq: "active" }
        type: { _eq: "tags" }
        _not: {
          _or: [
            { clientMeta: { _contains: { isSystemTag: true } } }
            { name: { _eq: "Follow on job" } }
            { name: { _eq: "Remedial quote" } }
            { name: { _eq: "On hold" } }
            { name: { _eq: "Time held" } }
            { clientMeta: { _has_key: "systemTagKey" } }
            { Taxonomy_Entities: { entity: { _eq: $entity }, entityId: { _eq: $entityId } } }
          ]
        }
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
`,a=t.f`
  query GetEntityTags($entityId: Int!, $entity: String!) {
    tags: Taxonomy_Entity(
      where: {
        entity: { _eq: $entity }
        entityId: { _eq: $entityId }
        Taxonomy: { status: { _eq: "active" }, type: { _eq: "tags" } }
      }
      order_by: { id: desc }
    ) {
      id
      createdAt
      meta
      tag: Taxonomy {
        id
        name
        meta: clientMeta
      }
    }
  }
`,r=t.f`
  query GetTagsForSelect($q: String, $limit: Int = 50, $offset: Int = 0) {
    items: Taxonomy(
      where: { name: { _ilike: $q }, status: { _eq: "active" }, type: { _eq: "tags" } }
      limit: $limit
      offset: $offset
      order_by: { id: desc }
    ) {
      value: id
      label: name
    }
  }
`;e.s(["J",0,a,"r",0,i,"T",0,r])},360364,e=>{"use strict";var t=e.i(391398),i=e.i(738251),a=e.i(813843),r=e.i(59626),n=e.i(552987),s=e.i(526374),o=e.i(879572);e.s(["f",0,e=>{let{row:l,refetchQueries:c,entity:u,removeTagTarget:d}=e,{removeLink:m}=(0,r.f)({refetchQueries:["GetTaskTags",...c]}),f=async e=>{if(!await m(e))throw Error("Tag could not be removed")},$={onSiteTimingEnd:l.onSiteTimingEnd,jobReportTimingEnd:l.jobReportTimingEnd,quoteReturnedTimingEnd:l.quoteReturnedTimingEnd},y=null!=l.parentJobNumber&&""!==l.parentJobNumber?{parentJobType:l.parentJobType??null,parentJobNumber:l.parentJobNumber}:null,_=null!=d?d:"Task"===u?"task":"Workflow"===u?"workflow":"Asset"===u?"asset":(0,o.p)(l.type);return(0,t.jsxs)(a.f,{direction:"row",alignItems:"center",sx:{minWidth:0,width:"100%",columnGap:2},children:[(0,t.jsx)(i.f,{sx:{flex:"1 1 0%",minWidth:0,overflow:"hidden",pr:.5,direction:"ltr"},children:(0,t.jsx)(n.f,{expandToContainer:!0,tags:l.tags||[],handleDeleteTagEntity:f,slaJobTimings:$,ppmLinkRowFallback:y,removeTagTarget:_,listSx:{whiteSpace:"nowrap"}})}),(0,t.jsx)(i.f,{sx:{flexShrink:0,display:"flex",alignItems:"center",direction:"ltr"},children:(0,t.jsx)(s.f,{hideTagsList:!0,entityId:l.id,refetchQueries:c,entity:u})})]})}])},655477,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(422411),r=e.i(877341),n=e.i(515523),s=e.i(76381),o=e.i(652148),l=e.i(800884),c=e.i(886292),u=e.i(175872);let d=[];e.s(["f",0,e=>{let{control:m}=e,[f,$]=(0,i.useState)(""),[y,{loading:_,data:{items:q}={items:[]}}]=(0,r.f)(c.T,{variables:{q:""!==f?`%${f}%`:null}}),p=(0,u.f)(e=>$(e),500);return(0,t.jsx)(a.e,{control:m,name:"tags",render:e=>{let{value:i,onChange:a}=e;return(0,t.jsx)(n.f,{multiple:!0,limitTags:6,color:"secondary",onOpen:()=>y(),options:q,value:i||d,onChange:(e,t)=>{a(t)},onInputChange:(e,t)=>{p(t)},getOptionLabel:e=>e.label,renderTags:(e,i)=>e.map((e,a)=>(0,t.jsx)(l.f,{size:"small",label:e.label,...i({index:a})})),isOptionEqualToValue:(e,t)=>e.value===t.value,renderInput:e=>(0,t.jsx)(o.f,{...e,variant:"standard",color:"secondary",label:"Select tags",InputProps:{...e.InputProps,endAdornment:(0,t.jsxs)(t.Fragment,{children:[_?(0,t.jsx)(s.f,{color:"inherit",size:20}):null,e.InputProps.endAdornment]})}})})}})}])},890350,e=>{"use strict";var t,i,a,r=((t={}).SUPER_ADMIN="superadmin",t.ADMIN="admin",t.CUSTOMER="customer",t.SUPPLIER="supplier",t.TENANT="tenant",t),n=((i={}).VERIFIED="verified",i.UNVERIFIED="unverified",i),s=((a={}).CLEVERLY="cleverly",a.XERO="xero",a.BIDIRECTIONAL="bidirectional",a.NONE="none",a);e.s(["d",()=>r,"T",()=>n,"$",()=>s])},851123,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`;let u=t.f`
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
`,I=t.f`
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
`,h=t.f`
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
`,S=t.f`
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
`,x=t.f`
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
`,C=t.f`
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
`,F=t.f`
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
`;e.s(["V",0,m,"M",0,f,"J",0,C,"c",0,q,"m",0,l,"_",0,n,"W",0,s,"B",0,o,"a",0,F,"v",0,S,"S",0,k,"Z",0,A,"X",0,i,"D",0,h,"Y",0,u,"g",0,p,"b",0,y,"h",0,$,"o",0,_,"j",0,T,"O",0,g,"d",0,b,"T",0,I,"U",0,w,"i",0,a,"e",0,r,"z",0,v,"A",0,x,"p",0,d,"P",0,c])},911383,e=>{"use strict";var t=e.i(220303);let i=async function(e,i){let a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=await t.R.fetchQuery(e,{method:"POST",body:i,...a});if("string"!=typeof r?.url||!r.url||"string"!=typeof r.key||!r.key)throw Error("The server did not return a PDF");return r};e.s(["G",0,e=>{let{refused:t=[],unavailable:i=[]}=e;return t.length>0||i.length>0},"g",0,i])},175872,e=>{"use strict";var t=e.i(191788);e.s(["f",0,(e,i)=>{let a=(0,t.useRef)(null),r=(0,t.useRef)(e),n=(0,t.useRef)(i);return(0,t.useEffect)(()=>{r.current=e},[e]),(0,t.useEffect)(()=>{n.current=i,a.current&&(clearTimeout(a.current),a.current=null)},[i]),(0,t.useEffect)(()=>()=>{a.current&&clearTimeout(a.current)},[]),(0,t.useCallback)(function(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];a.current&&clearTimeout(a.current),a.current=setTimeout(()=>{r.current(...t)},n.current)},[])}])},239964,e=>{"use strict";var t=e.i(391398),i=e.i(191788),a=e.i(691567),r=e.i(773831),n=e.i(33670),s=e.i(901004),o=e.i(509790),l=e.i(692113),c=e.i(137995),u=e.i(817581),d=e.i(420),m=e.i(870307),f=e.i(407329),$=e.i(390536),y=e.i(978319),_=e.i(376733),q=e.i(13558),p=e.i(562673),I=e.i(339909),g=e.i(89029),b=e.i(129503),h=e.i(213419),v=e.i(12028),S=e.i(813843),x=e.i(115871);let T={add:(0,t.jsx)(u.default,{}),archive:(0,t.jsx)(l.default,{}),avatar:(0,t.jsx)(v.default,{}),check:(0,t.jsx)(d.default,{}),clock:(0,t.jsx)(m.default,{}),delete:(0,t.jsx)(y.default,{}),description:(0,t.jsx)(f.default,{}),download:(0,t.jsx)($.default,{}),info:(0,t.jsx)(q.default,{}),edit:(0,t.jsx)(_.default,{}),location:(0,t.jsx)(g.default,{}),unarchive:(0,t.jsx)(c.default,{}),uploadFile:(0,t.jsx)(p.default,{}),receipt:(0,t.jsx)(I.default,{}),visibility:(0,t.jsx)(h.default,{})},w={default:(0,t.jsx)(o.default,{}),defaultHoriz:(0,t.jsx)(b.default,{}),description:(0,t.jsx)(f.default,{})},A=()=>[{disabled:!1,onClick:()=>{},icon:"edit",tooltip:"Edit"}],k=e=>{let{actionsData:a=A,icon:o="default",row:l,disabled:c=!1}=e,[u,d]=(0,i.useState)(null),m=()=>{d(null)};return(0,t.jsxs)("div",{children:[(0,t.jsx)(r.f,{sx:{":hover":{backgroundColor:"#DDDDDD"}},disabled:c,"aria-controls":"simple-menu","aria-haspopup":"true",onClick:e=>{e.stopPropagation(),d(e.currentTarget)},children:w[o]}),(0,t.jsx)(n.f,{id:"simple-menu",anchorEl:u,keepMounted:!0,open:!!u,onClose:m,onClick:e=>e.stopPropagation(),slotProps:{paper:{sx:{borderRadius:2,margin:"0 !important",padding:"0 !important"}}},children:a(l).map((e,i)=>(0,t.jsx)(s.f,{disabled:e.disabled,onClick:t=>{e.onClick(t),m()},sx:{pl:3,pr:4},children:(0,t.jsxs)(S.f,{direction:"row",alignItems:"center",spacing:2,children:[T?.[e.icon]||null,(0,t.jsx)(x.f,{children:e.tooltip})]})},i))})]})};k.propTypes={actionsData:a.default.func,icon:a.default.oneOf(["default","description"]),row:a.default.any.isRequired,disabled:a.default.bool},e.s(["f",0,k])},951510,e=>{"use strict";var t=e.i(48441);e.s(["D",0,e=>{let i=["completed","inDispute","disputeResolved","reportSent","invoiceSent","customerPaid","supplierPaid","closed"],a=["offered","completed","reportSent","invoiceSent","customerPaid","supplierPaid","closed","raised","paused","continued","accepted","onMyWay","inProgress","pending","onHold"];switch(e){case"offered":return t.e.filter(e=>"offered"===e.value);case"current":return t.e.filter(e=>{let{value:t}=e;return a.includes(t)});case"openJobs":return t.e.filter(e=>{let{value:t}=e;return"raised"===t||"pending"===t});case"raised":return t.e.filter(e=>{let{value:t}=e;return"raised"===t});case"pending":return t.e.filter(e=>{let{value:t}=e;return"pending"===t});case"past":return t.e.filter(e=>{let{value:t}=e;return i.includes(t)});default:return t.e}},"W",0,e=>{let t=["locationId","sublocationId","customerId","assetId"],i="";return e&&e.constructor===Object&&Object.keys(e).length>0&&(i="?",Object.entries(e).map(e=>{let[a,r]=e;return r&&t.includes(a)&&(i+=`${[a]}=${r}&`),0}),i=i.substring(0,i.length-1)),i}])},827010,e=>{"use strict";var t=e.i(159080);e.i(851123);let i=t.f`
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
`,u=t.f`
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
`,d=t.f`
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
`,I=t.f`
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
`,g=t.f`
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
`,h=t.f`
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
`,S=t.f`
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
`,x=t.f`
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
`;e.s(["V",0,a,"i",0,i,"_",0,h,"B",0,n,"v",0,r,"d",0,T,"r",0,s,"O",0,v,"f",0,g,"$",0,o,"C",0,l,"o",0,c,"q",0,u,"g",0,x,"Z",0,d,"Y",0,S,"k",0,m,"j",0,b,"U",0,f,"N",0,q,"T",0,y,"P",0,_,"h",0,w,"J",0,I,"p",0,p,"Q",0,$])},60903,e=>{"use strict";e.s(["f",0,(e,t)=>{let i=document.createElement("a");"string"==typeof i.download?(document.body.appendChild(i),i.download=t,i.href=e,i.click(),document.body.removeChild(i)):location.replace(e)}])},881128,e=>{"use strict";e.s(["f",0,()=>"£"])},569373,e=>{"use strict";e.s(["W",0,"—","r",0,function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(null==e||""===e)return"—";switch(t.fieldSubtype){case"currency":{let t=i.currencySymbol??"£",a="number"==typeof e?e.toFixed(2):String(e);return`${t}${a}`}case"time_range":if(!e?.start&&!e?.end)return"—";return`${e.start??"—"} → ${e.end??"—"}`;case"dropdown":case"radio":{let i=t.options.find(t=>t.value===e);return i?.label??String(e)}case"checkboxes":case"multi_select":if(!Array.isArray(e)||0===e.length)return"—";return e.map(e=>{let i=t.options.find(t=>t.value===e);return i?.label??e}).join(", ");default:return String(e)}}])},190871,179319,e=>{"use strict";var t=e.i(203828),i=e.i(220303),a=e.i(93198),r=e.i(262887);let n=e=>{let{type:t,number:i,id:a}=e;return`/dashboard/documents/${t}?${new URLSearchParams({number:i,...a&&"job-report"!==t&&{id:String(a)}})}`};e.s(["$",0,n,"k",0,e=>{let t="string"==typeof e.number?e.number.trim():"";if(!t)return null;let i=Number(e.id);return{number:t,...Number.isSafeInteger(i)&&i>0&&{id:i}}}],179319);let s="This document could not be found",o="documentOpenedFromPortal",l=async e=>{let l=await e;if(!l)throw Error(s);if((0,a.Z)()&&"job-report"!==l.type){let e=await i.R.fetchQuery("/documents/:type/:number",{pathParams:{type:l.type,number:l.number},params:{id:l.id}});if(!("url"in e))throw Error(s);await (0,r.f)(e.url);return}let c=n(l);(e=>{try{return sessionStorage.setItem(o,e),!0}catch{return!1}})(c),await t.default.push(c)};e.s(["W",0,e=>{try{return sessionStorage.getItem(o)===n(e)}catch{return!1}},"k",0,l],190871)},28980,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M16.59 9H15V4c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v5H7.41c-.89 0-1.34 1.08-.71 1.71l4.59 4.59c.39.39 1.02.39 1.41 0l4.59-4.59c.63-.63.19-1.71-.7-1.71M5 19c0 .55.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1H6c-.55 0-1 .45-1 1"}),"DownloadRounded")},393172,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)((0,n.jsx)("path",{d:"M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"}),"KeyboardArrowDown")},247297,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)([(0,n.jsx)("path",{d:"m21.41 11.58-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42M13 20.01 4 11V4h7v-.01l9 9z"},"0"),(0,n.jsx)("circle",{cx:"6.5",cy:"6.5",r:"1.5"},"1")],"LocalOfferOutlined")},870307,(e,t,i)=>{"use strict";var a=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=a(e.r(421506)),n=e.r(391398);i.default=(0,r.default)([(0,n.jsx)("path",{d:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"},"0"),(0,n.jsx)("path",{d:"M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"},"1")],"Schedule")},849091,e=>{"use strict";var t=e.i(799083);e.s(["f",()=>t.f])},345837,e=>{"use strict";var t=e.i(152078);e.s(["f",()=>t.f])},706692,e=>{"use strict";var t=e.i(587369);e.s(["f",()=>t.f])}]);