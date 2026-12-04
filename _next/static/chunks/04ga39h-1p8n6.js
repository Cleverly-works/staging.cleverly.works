(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,600744,631635,444158,300052,793391,284699,e=>{"use strict";var t=e.i(391398),i=e.i(810142),l=e.i(280445),r=e.i(755548),a=e.i(76381),n=e.i(322135),o=e.i(587369),s=e.i(451221);let u=(0,l.f)(r.f)({"& .MuiSvgIcon-root":{fontSize:20}}),d=e=>{let{label:i,icon:l,loading:d=!1,disabled:c,startIcon:f,children:m,...p}=e,v=(0,s.f)(),h=(0,o.f)(v.breakpoints.down("sm")),b=(0,t.jsx)(a.f,{size:20,color:"secondary"}),y=c||d;if(!h)return(0,t.jsx)(r.f,{...p,disabled:y,startIcon:d?void 0:f,children:d?b:m??i});let g=(0,t.jsx)(u,{...p,disabled:y,"aria-label":i,children:d?b:l});return y?g:(0,t.jsx)(n.f,{title:i,children:g})};e.s(["f",0,d],631635);let c=(0,l.f)(d)(e=>{let{theme:t}=e;return{backgroundColor:t.palette.common.white,color:t.palette.primary.main,borderColor:t.palette.primary.main,"&:hover":{backgroundColor:t.palette.common.white,borderColor:t.palette.primary.dark,color:t.palette.primary.dark}}}),f=(0,l.f)("span")({opacity:.75,marginLeft:"0.35em",fontWeight:"inherit"});e.s(["f",0,e=>{let{count:l,disabled:r,onClick:a}=e,n=null!=l;return(0,t.jsxs)(c,{variant:"outlined",label:n?`Columns \xb7 ${l}`:"Columns",icon:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(i.default,{}),n&&(0,t.jsx)(f,{children:l})]}),startIcon:(0,t.jsx)(i.default,{}),disabled:r,onClick:a,children:["Columns",n&&(0,t.jsxs)(f,{children:["· ",l]})]})}],600744);let m=(0,l.f)("div")(e=>{let{theme:t}=e;return{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:t.spacing(2),width:"100%","& > :not(:first-child)":{marginLeft:"auto"}}});e.s(["f",0,m],444158);var p=e.i(724128);e.s(["f",0,e=>{let{onClick:i}=e;return(0,t.jsx)(d,{variant:"contained",label:"Filters",icon:(0,t.jsx)(p.default,{}),startIcon:(0,t.jsx)(p.default,{}),onClick:i})}],300052);var v=e.i(49077);e.s(["f",0,e=>{let{label:i,onClick:l}=e;return(0,t.jsx)(d,{variant:"contained",color:"secondary",label:i,icon:(0,t.jsx)(v.default,{}),onClick:l})}],793391);var h=e.i(191788),b=e.i(10945);let y=[];var g=e.i(21557),w=e.i(432171),x=e.i(594301),j=e.i(569373),C=e.i(881128),I=e.i(52796),S=e.i(25246),$=e.i(159080);let k=$.f`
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
`,_=$.f`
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
`,q=I.I,O=["actions"],M=new Set;e.s(["f",0,e=>{let{stateKey:t,columns:i,defaultFields:l,lockedFields:r=O,hiddenFields:a=M,customFields:n}=e,[o,s]=(0,h.useState)(!1),u=(0,g.f)(),{definitions:d,columns:c,truncated:f}=(e=>{let{dataOwner:t,skip:i}=e,{user:l}=(0,x.f)(),{data:r,loading:a}=(0,w.t)(k,{variables:{accountId:l?.accountId,dataOwner:t,limit:200,optionsLimit:200},skip:i||!l?.accountId});return(0,h.useMemo)(()=>{let e=(r?.fields??[]).slice().sort((e,t)=>(e.internalName||e.name).localeCompare(t.internalName||t.name,void 0,{sensitivity:"base"})),t=e.map(e=>({field:(0,I.a)(e.id),headerName:e.internalName||e.name,width:160,sortable:!1})),i=t.map(e=>({value:e.field,label:e.headerName||"",width:e.width||160}));return{definitions:e,columns:t,options:i,loading:a,truncated:(r?.fields?.length??0)>=200}},[r,a])})({dataOwner:n.dataOwner,skip:n.skip}),{visibleColumns:m,pickerOptions:p,selectedOptions:v,applySelection:$,canPersist:A,isCustomized:N,visibleCount:L}=(e=>{let{stateKey:t,catalog:i,defaultFields:l,lockedFields:r=y}=e,a=!!t,[n,o,s]=(0,b.f)({key:t?`table-columns-${t}`:"table-columns-inactive",initialValue:{fields:l},storageType:a?"network":"state"}),u=!a||s,d=Array.isArray(n?.fields)&&n.fields.every(e=>"string"==typeof e)?n.fields:l,{visibleColumns:c,selectedOptions:f,pickerOptions:m,visibleCount:p,isCustomized:v}=(0,h.useMemo)(()=>{let e=new Set(r),t=new Set(d),a=i.filter(i=>e.has(i.field)||t.has(i.field)),n=e=>({value:e.field,label:e.headerName||"",width:e.width||100}),o=i.filter(t=>!e.has(t.field)),s=o.filter(e=>t.has(e.field)),u=new Set(l),c=d.length!==l.length||d.some(e=>!u.has(e));return{visibleColumns:a,selectedOptions:s.map(n),pickerOptions:o.map(n),visibleCount:s.length,isCustomized:c}},[i,d,l,r]);return{visibleColumns:c,pickerOptions:m,selectedOptions:f,applySelection:(0,h.useCallback)(e=>{if(!u)return;let t=new Set(i.map(e=>e.field));o({fields:[...d.filter(e=>!t.has(e)),...e.map(e=>e.value)]})},[u,i,d,o]),canPersist:u,isCustomized:v,visibleCount:p}})({stateKey:t,catalog:(0,h.useMemo)(()=>{let e=i.filter(e=>!a.has(e.field));return[...e.filter(e=>!r.includes(e.field)),...c,...e.filter(e=>r.includes(e.field))]},[i,c,a,r]),defaultFields:l,lockedFields:r}),Q=(0,h.useMemo)(()=>m.map(e=>e.field),[m]),{columns:R,error:T}=(e=>{let{dataOwner:t,definitions:i,rowIds:l,visibleFields:r,ownerIdsByRow:a,skip:n}=e,{user:o}=(0,x.f)(),s=(0,C.f)(),u=(0,h.useMemo)(()=>{let e=new Set(r.filter(q));return i.filter(t=>e.has((0,I.a)(t.id)))},[i,r]),{data:d,loading:c,error:f}=(0,w.t)(_,{fetchPolicy:"cache-and-network",variables:{accountId:o?.accountId,dataOwner:t,rowIds:l,definitionIds:u.map(e=>e.id),limit:l.length*u.length},skip:n||!o?.accountId||0===u.length||0===l.length});return(0,h.useMemo)(()=>{let e=new Map((d?.values??[]).map(e=>[`${e.definitionId}:${e.dataOwnerId}`,e.value])),t=!d&&!f;return{columns:u.map(i=>{let l=(0,I.K)(i);return{field:(0,I.a)(i.id),headerName:i.internalName||i.name,width:160,sortable:!1,renderCell:r=>{let{row:n}=r;if(t||f)return"";let o=(a?a[n.id]??[]:[n.id]).map(t=>(0,j.r)(e.get(`${i.id}:${t}`),l,{currencySymbol:s})).filter(e=>e!==j.W);return o.length?1===o.length?o[0]:`${S.a}${S.B}${o.join(S.B)}`:j.W}}}),loading:c,error:f}},[u,d,c,f,s,a])})({...n,definitions:d,visibleFields:Q});(0,h.useEffect)(()=>{T&&u.show({content:"Custom field values could not be loaded",severity:"error"})},[T,u]);let F=(0,h.useMemo)(()=>{let e=new Map(R.map(e=>[e.field,e.renderCell]));return m.map(t=>{let i=e.get(t.field);return i?{...t,renderCell:i}:t})},[m,R]),{nativeOptions:P,customFieldOptions:z}=(0,h.useMemo)(()=>({nativeOptions:p.filter(e=>!q(e.value)),customFieldOptions:p.filter(e=>q(e.value))}),[p]);return{gridColumns:F,visibleFields:Q,modalProps:{open:o,onClose:()=>s(!1),options:P,customFieldOptions:z,isCustomOption:q,value:v,onApply:$,notice:f&&z.length>0?"Showing the first 200 custom fields.":void 0},buttonProps:{count:N?L:null,disabled:!A,onClick:()=>s(!0)}}}],284699)},772937,e=>{"use strict";var t=e.i(391398),i=e.i(821627),l=e.i(849091),r=e.i(717803),a=e.i(605224),n=e.i(477882),o=e.i(886779),s=e.i(356119),u=e.i(706692),d=e.i(393172),c=e.i(586741),f=e.i(191788),m=e.i(280445),p=e.i(824451),v=e.i(917563),h=e.i(345837);let b=(0,f.createContext)({selectAll:!1,onToggleSelectAll:()=>{}}),y=e=>{let{children:i,...a}=e,{selectAll:o,onToggleSelectAll:s}=(0,f.useContext)(b);return(0,t.jsxs)(n.f,{...a,children:[(0,t.jsx)(v.f,{onMouseDown:e=>e.preventDefault(),pl:"25px",py:1,children:(0,t.jsx)(h.f,{label:"Select all",control:(0,t.jsx)(l.f,{color:"secondary",checked:o,onClick:e=>{e.preventDefault(),s()},style:{height:10,marginRight:8}})})}),(0,t.jsx)(r.f,{}),i]})},g="__customFieldsGroup__",w={value:g,label:"Custom fields",width:0},x=(0,m.f)(n.f)(e=>{let{theme:t,isScreen600pxOrLess:i}=e;return{maxWidth:"100vw",minWidth:i?"100%":500,position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",padding:`${t.spacing(2)} !important`}});e.s(["f",0,e=>{let{open:n,onClose:m,options:v,customFieldOptions:h=[],isCustomOption:j,value:C,onApply:I,notice:S}=e,$=(0,u.f)("(max-width: 600px)"),[k,_]=(0,f.useState)([]),[q,O]=(0,f.useState)(!1),[M,A]=(0,f.useState)(!1),[N,L]=(0,f.useState)(""),Q=(0,f.useMemo)(()=>{if(j)return j;let e=new Set(h.map(e=>e.value));return t=>e.has(t)},[h,j]),R=(0,f.useCallback)(e=>v.length>0&&v.every(t=>e.some(e=>e.value===t.value)),[v]),T=(0,f.useMemo)(()=>h.length>0?[...v,w,...h]:v,[v,h]),F=(0,f.useCallback)(e=>{if(e.value===g)return!1;let t=N.trim().toLowerCase();return""!==t?e.label.toLowerCase().includes(t):M||!Q(e.value)},[N,M,Q]),P=(0,f.useMemo)(()=>k.filter(e=>Q(e.value)),[k,Q]),z=h.length>0&&h.every(e=>k.some(t=>t.value===e.value)),D=(0,f.useCallback)(()=>{_(e=>{let t=e.filter(e=>!v.some(t=>t.value===e.value));return q?t:[...v,...t]}),O(!q)},[q,v]),U=(0,f.useMemo)(()=>({selectAll:q,onToggleSelectAll:D}),[q,D]),E=(0,f.useRef)(!1),G=(0,f.useRef)(new Set);return(0,f.useEffect)(()=>{if(!n){E.current=!1,L(""),A(!1);return}E.current||(E.current=!0,G.current=new Set([...T.filter(e=>e.value!==g&&!Q(e.value)),...C].map(e=>e.value)),_(C),O(R(C)))},[C,n,R,T,Q]),(0,f.useEffect)(()=>{if(!n||!E.current)return;let e=G.current,t=C.filter(t=>!e.has(t.value));t.length&&(t.forEach(t=>e.add(t.value)),_(e=>[...e,...t.filter(t=>!e.some(e=>e.value===t.value))]))},[n,C]),(0,f.useEffect)(()=>{n&&E.current&&T.filter(F).forEach(e=>G.current.add(e.value))},[n,T,F]),(0,t.jsx)(a.f,{open:n,onClose:m,children:(0,t.jsxs)(x,{isScreen600pxOrLess:$,children:[(0,t.jsx)(s.f,{variant:"h6",component:"h2",children:"Columns"}),(0,t.jsx)(s.f,{variant:"body2",sx:{fontSize:12,color:"text.secondary",mt:1},children:"Select the columns you would like to see in the table."}),S&&(0,t.jsx)(s.f,{variant:"caption",sx:{display:"block",color:"text.secondary",mt:.5},children:S}),(0,t.jsx)(r.f,{sx:{mt:2}}),(0,t.jsx)(b.Provider,{value:U,children:(0,t.jsx)(p.f,{multiple:!0,disableCloseOnSelect:!0,label:"Columns",variant:"standard",color:"secondary",options:T,value:k,onInputChange:(e,t)=>L(t),filterOptions:(e,t)=>{let i=t.inputValue.trim().toLowerCase(),l=e=>e.label.toLowerCase().includes(i),r=e.filter(e=>!Q(e.value)&&e.value!==g),a=e.filter(e=>Q(e.value)),n=r.filter(l);if(0===h.length)return n;if(""!==i){let e=a.filter(l);return e.length>0?[...n,w,...e]:n}return M?[...r,w,...a]:[...r,w]},onChange:(e,t,i)=>{"selectOption"===i&&t.some(e=>e.value===g)?A(e=>!e):(O(R(t)),_(t))},renderOption:(e,i)=>i.value===g?(0,t.jsxs)("li",{...e,"aria-label":`Custom fields, ${M?"expanded":"collapsed"}`,onMouseDown:e=>e.preventDefault(),onClick:e=>{e.preventDefault(),e.stopPropagation(),A(e=>!e)},children:[(0,t.jsx)(l.f,{color:"secondary",checked:z,indeterminate:P.length>0&&!z,onClick:e=>{e.preventDefault(),e.stopPropagation(),_(e=>{if(h.every(t=>e.some(e=>e.value===t.value))){let t=new Set(h.map(e=>e.value));return e.filter(e=>!t.has(e.value))}let t=h.filter(t=>!e.some(e=>e.value===t.value));return[...e,...t]})},style:{height:10,marginRight:8}}),(0,t.jsx)("span",{style:{flexGrow:1},children:i.label}),M?(0,t.jsx)(c.default,{fontSize:"small"}):(0,t.jsx)(d.default,{fontSize:"small"})]}):(0,t.jsxs)("li",{...e,style:Q(i.value)?{paddingLeft:32}:void 0,children:[(0,t.jsx)(l.f,{color:"secondary",checked:k.some(e=>e.value===i.value),style:{height:10,marginRight:8}}),i.label]}),sx:{mt:1,mb:1},PaperComponent:y})}),(0,t.jsxs)(o.f,{direction:"row",justifyContent:"flex-end",gap:2,mt:2,children:[(0,t.jsx)(i.f,{variant:"contained",color:"danger",onClick:m,children:"Cancel"}),(0,t.jsx)(i.f,{variant:"contained",color:"secondary",onClick:()=>{I(k),m()},children:"Apply"})]})]})})}],772937)},60450,e=>{"use strict";var t=e.i(391398),i=e.i(28980),l=e.i(631635);e.s(["f",0,e=>{let{label:r="Export",loading:a,onClick:n}=e;return(0,t.jsx)(l.f,{variant:"contained",color:"success",label:r,icon:(0,t.jsx)(i.default,{}),startIcon:(0,t.jsx)("img",{src:"/static/icons/csv.svg",alt:"",width:20,height:20}),loading:a,onClick:n})}])},413452,e=>{"use strict";e.s(["f",0,function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t=>!0===e[t]}])},668056,247300,e=>{"use strict";let t=e=>e?.value??null;e.s(["_",0,t,"o",0,e=>Array.isArray(e)?e.map(t):null],668056);let i=e=>{if(void 0===e)return;let t=Array.isArray(e)?e[0]:e;return"string"==typeof t?t:""};e.s(["f",0,(e,t,l)=>{let r=i(l.show),a=i(l.tileName);return[e,t,void 0!==r&&`show:${encodeURIComponent(r)}`,void 0!==a&&`tile:${encodeURIComponent(a)}`].filter(Boolean).join("-")}],247300)},52796,25246,e=>{"use strict";let t="customField_",i=e=>e.startsWith(t);e.s(["a",0,e=>`${t}${e}`,"$",0,e=>{if(!i(e))return null;let l=e.slice(t.length);if(!/^\d+$/.test(l))return null;let r=Number(l);return r>0?r:null},"K",0,e=>({id:e.id,name:e.name,helpText:null,fieldSubtype:e.fieldSubtype??null,dataOwner:null,required:!1,defaultValue:null,config:null,options:(e.options??[]).map(e=>({...e,active:!0}))}),"I",0,i],52796);let l="Multiple",r=e=>null==e?[]:Array.isArray(e)?[...e]:[e];e.s(["R",0,"-","a",0,l,"B",0," / ","$",0,(e,t)=>{let i=r(e);if(!i.length)return"-";let a=[...new Set(i.map(e=>null==e?"-":t(e)))],[n]=a;return 1===a.length&&void 0!==n?n:[l,...a].join(" / ")},"j",0,e=>"object"==typeof e&&null!==e&&Array.isArray(e.__multiOwner),"L",0,r],25246)},413696,e=>{"use strict";var t=e.i(234383),i=e.i(190871);let l=async(e,l,r)=>{try{await (0,i.k)(e.query({query:t.m,variables:{id:r}}).then(e=>{let{data:{quote:t}}=e;return t?.quoteNumber?{type:"quote",number:t.quoteNumber,id:t.id}:null}))}catch(e){l.show({content:"Error downloading job quote",severity:"error"})}};e.s(["f",0,l])},234383,e=>{"use strict";var t=e.i(159080);let i=t.f`
  fragment QuotationFields on SupplierQuote {
    id
    createdAt
    jobId
    methodStatement
    notes
    quoteNumber
    startDate
    status
    totalDuration
    totalDurationUnit
    durationPrefix
    noticePeriod
    noticePeriodUnit
    updatedAt
    siteVisitAt
    job: Job {
      id
      status
      type
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        notes
        userId
        quoteId
        createdAt
      }
    }
    lineItems: SupplierQuoteLineItems {
      id
      description
      item
      qty
      qtyUnit
      quoteId
      type
    }
    supplier: Supplier {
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
`,l=t.f`
  query GetQuotation($id: Int!) {
    quotation: SupplierQuote_by_pk(id: $id) {
      ...QuotationFields
      meta
      rebate
      job: Job {
        customer: Customer {
          id
          meta
        }
      }
      lineItems: SupplierQuoteLineItems {
        id
        supplierTotal
        customerTotal
        unitRate
        customerUnitRate
      }
    }
  }
  ${i}
`,r=t.f`
  query GetQuotationCustomer($id: Int!) {
    quotation: SupplierQuote_by_pk(id: $id) {
      ...QuotationFields
      job: Job {
        customer: Customer {
          id
          meta
        }
      }
      lineItems: SupplierQuoteLineItems {
        id
        customerTotal
        customerUnitRate
      }
    }
  }
  ${i}
`,a=t.f`
  query GetQuotationSupplier($id: Int!) {
    quotation: SupplierQuote_by_pk(id: $id) {
      ...QuotationFields
      rebate
      lineItems: SupplierQuoteLineItems {
        id
        supplierTotal
        unitRate
      }
    }
  }
  ${i}
`,n=t.f`
  query GetQuoteNumber($id: Int!) {
    quote: SupplierQuote_by_pk(id: $id) {
      id
      quoteNumber
    }
  }
`;e.s(["w",0,l,"J",0,r,"E",0,a,"m",0,n])},724128,(e,t,i)=>{"use strict";var l=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=l(e.r(421506)),a=e.r(391398);i.default=(0,r.default)((0,a.jsx)("path",{d:"M4.25 5.61C6.57 8.59 10 13 10 13v5c0 1.1.9 2 2 2s2-.9 2-2v-5s3.43-4.41 5.75-7.39c.51-.66.04-1.61-.8-1.61H5.04c-.83 0-1.3.95-.79 1.61"}),"FilterAltRounded")},586741,(e,t,i)=>{"use strict";var l=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=l(e.r(421506)),a=e.r(391398);i.default=(0,r.default)((0,a.jsx)("path",{d:"M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"}),"KeyboardArrowUp")},810142,(e,t,i)=>{"use strict";var l=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=l(e.r(421506)),a=e.r(391398);i.default=(0,r.default)((0,a.jsx)("path",{d:"M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z"}),"StorageOutlined")},717803,e=>{"use strict";var t=e.i(986351);e.s(["f",()=>t.f])}]);