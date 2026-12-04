(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,732106,e=>{"use strict";e.s(["f",()=>eD],732106);var t=e.i(391398),n=e.i(191788),i=e.i(432171),a=e.i(877341),o=e.i(472552),r=e.i(871931),l=e.i(760981),s=e.i(302966),d=e.i(115871),c=e.i(813843),u=e.i(755548),m=e.i(986351),p=e.i(800884),f=e.i(659587),y=e.i(587369),b=e.i(498681),h=e.i(594301),v=e.i(411331),g=e.i(834862),x=e.i(122965),I=e.i(10945),j=e.i(74633),N=e.i(690374),C=e.i(302876),E=e.i(98926),A=e.i(159080);let P=A.f`
  query GetCreditNoteEntries(
    $where: AccountEntry_bool_exp
    $limit: Int
    $offset: Int
    $accountId: Int
    $locationId: Int
    $orderBy: [AccountEntry_order_by!]
  ) {
    accountEntries: getDashboard_AccountEntry_calculatebalance(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      where: $where
      args: { location_id: $locationId }
    ) {
      id
      type
      locationId
      invoiceNumber
      createdAt
      outstandingdays
      outstandingAmount
      outstandingAmountNet
      meta: clientMeta
      accountId
      invoices: Invoices {
        id
        Job {
          id
          number
          type
        }
      }
    }
    meta: getDashboard_AccountEntry_calculatebalance_aggregate(
      where: $where
      args: { location_id: $locationId }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`;var w=e.i(76381),_=e.i(21557),R=e.i(740790),T=e.i(652148),S=e.i(722394),O=e.i(553875),$=e.i(426778);let D=$.t().shape({dateReceived:$.c().required("Date Received is required").typeError("Date Received is required"),amount:$.H().positive("Amount must be positive").required("Amount is required").typeError("Amount is required").test("more-than-one-payment","Credit notes can only be raised against a single invoice",function(){return!((this.parent.payments||[]).filter(e=>e.amount>0).length>1)}).test("sum-of-payments","The sum of the reconciled amounts does not match the credit note amount",function(e){let t=(this.parent.payments||[]).filter(e=>e.amount>0).reduce((e,t)=>e+t.amount,0);return null==e||e===t}).test("sum-of-outstanding-amounts","Credit amount is greater than the outstanding amount (net)",function(e){return e<=(this.parent.payments||[]).filter(e=>e.amount>0).reduce((e,t)=>e+t.outstandingAmountNet,0)}),reason:$.x().nullable(),payments:$.k().of($.t().shape({outstandingAmount:$.H().required("Outstanding Amount  is required").typeError("Outstanding Amount  is required"),outstandingAmountNet:$.H().required("Outstanding Amount Net is required").typeError("Outstanding Amount Net is required"),accountEntryId:$.H().required("Account Entry ID is required").typeError("Account Entry ID is required"),amount:$.H().nullable().test("sum-of-outstanding-amounts","Credit amount is greater than the outstanding amount (net)",function(e){let t=this.parent.outstandingAmountNet;return null==e||e<=t})})).required("Payments are required")}),M=e=>{var t,n,i;let a,o,r=(i=e.meta,a=i?.amountInfo?.total??i?.amounts?.total,o=i?.amountInfo?.vatAmount??i?.amounts?.vatPDF,!Number.isFinite(a)||!Number.isFinite(o)||a<=0||o<0?null:o/a);if(null===r)return null;let l=(t=e.outstandingAmount,n=e.outstandingAmountNet,t>0&&n>0?Math.min(t/n,1+r):null);return null===l?null:{vatRate:r,grossRatio:l}};var k=e.i(964770),V=e.i(140021),W=e.i(422411),U=e.i(424894),q=e.i(443103),L=e.i(506656),B=e.i(262999),F=e.i(356119),G=e.i(65295),J=e.i(511667),X=e.i(773831),H=e.i(591394),Y=e.i(529422),Q=e.i(879436);let z=[],K=e=>{let{accountId:a,locationId:o,jobId:r,refetchGraphQLQueries:l,refetchFetchQueries:s,close:d}=e,u=(0,E.f)(),m=(0,_.f)(),p=(0,b.f)(),f=p.admin?.jobSetting?.jobNumberPrefix,y=p.admin?.jobSetting?.jobNumberSuffix,[h,v]=(0,n.useState)([]),{errors:g,control:I,watch:N,setValue:C,handleSubmit:A,getValues:$,trigger:K}=(0,W.G)({resolver:(0,U.yupResolver)(D),shouldUnregister:!1,mode:"onChange",reValidateMode:"onChange"}),{append:Z,remove:ee}=(0,W.v)({control:I,name:"payments"}),et=N("amount");N("payments");let en=$("payments")??z,{activeAccountId:ei,isMultiAccount:ea}=(e=>{let{accountId:t,rowItems:n,payments:i}=e,a=Array.isArray(t)&&t.length>1;return{activeAccountId:(()=>{if(Array.isArray(t)&&1===t.length)return t[0]??null;if(!Array.isArray(t))return t;let e=i.findIndex(e=>e?.amount!=null&&!Number.isNaN(Number(e.amount))&&Number(e.amount)>0);return -1===e?null:n[e]?.accountId??null})(),isMultiAccount:a}})({accountId:a,rowItems:h,payments:en}),eo=en.filter(e=>Number(e?.amount)>0).length>1,{reference:er,pagination:el,order:es}=(0,x.f)({options:{orderType:"nulls_last"}}),ed=(0,n.useMemo)(()=>(e=>{let{accountId:t,locationId:n,jobId:i}=e,a=[];a.push(n?{locationId:{_eq:n}}:{}),a.push(Array.isArray(t)?t.length>0?{accountId:{_in:t}}:{}:t?{accountId:{_eq:t}}:{}),a.push(i?{Invoices:{entityId:{_eq:i}}}:{}),a.push({type:{_in:["proformaInvoice","customerPpmInvoice","supplierPpmInvoice","invoice","customerGroupInvoice"]},paymentStatus:{_in:["unpaid","partial"]}});let o=a.filter(e=>!q.isEmpty(e));return{...o.length>0&&{_and:o}}})({accountId:a,locationId:o,jobId:r}),[a,r,o]),{data:{meta:ec}={meta:{aggregate:{totalCount:0,debitTotal:{debit:0},creditTotal:{credit:0}}}},loading:eu}=(0,i.t)(P,{variables:{...el,accountId:a,locationId:o,orderBy:es,where:ed},onCompleted:e=>{let t=e?.accountEntries?.map((e,t)=>{let n=e.invoices?.[0];return{index:t,id:e.id,type:e.type,jobId:n?.Job?.id,locationId:e.locationId,jobNumber:n?.Job?.number,jobType:n?.Job?.type,invoiceNumber:e.invoiceNumber,createdAt:(0,G.f)(e.createdAt),outstandingdays:e.outstandingdays,outstandingAmount:e.outstandingAmount,outstandingAmountNet:e.outstandingAmountNet,amount:0,invoiceId:n?.id,meta:e.meta,accountId:e.accountId}});ee(),Z(t.map(e=>({outstandingAmount:e.outstandingAmount,outstandingAmountNet:e.outstandingAmountNet,accountEntryId:e.id,amount:0}))),v(t)}}),[em,{isLoading:ep}]=(0,J.f)("/account-entry/credit-note/create",{queryKey:"account-entry-credit-note-create",method:"POST",refetchQueries:s,onCompleted:()=>{m.show({severity:"success",content:"Credit note was added successfully."}),d(),u.refetchQueries({include:l})},onError:e=>{m.show({severity:"error",content:`Error: ${e.message}`})}}),ef=(0,n.useCallback)(e=>{let t=$("payments")[e]?.outstandingAmountNet??null;C(`payments.${e}.amount`,t),K("amount"),K("payments")},[$,C,K]),ey=(0,n.useMemo)(()=>(e=>{let{numberPrefix:n,numberSuffix:i,control:a,errors:o,isMultiAccount:r,activeAccountId:l,moreThanOnePayment:s,handleAmountChange:d,trigger:u}=e;return[{minWidth:140,sortable:!1,headerName:"Number",field:"number",renderCell:e=>{let{row:a}=e;return["customerPpmInvoice","supplierPpmInvoice"].includes(a.type)?`PM ${a.invoiceNumber}`:["customerGroupInvoice"].includes(a.type)?`Multiple / ${a.invoiceNumber}`:a.jobId&&a.jobNumber&&a.jobType?(0,t.jsx)(Y.f,{id:a.jobId,number:a.jobNumber,invoiceNumber:a.invoiceNumber,numberPrefix:n,numberSuffix:i,openCanvas:!0,type:a.jobType}):a.invoiceNumber??"N/A"}},{minWidth:120,sortable:!0,headerName:"Date",field:"createdAt"},{flex:1,sortable:!0,headerName:"Days Outstanding",field:"outstandingdays"},{flex:1,minWidth:160,sortable:!0,headerName:"Amount Outstanding (Vat)",field:"outstandingAmount",renderCell:e=>{let{row:t}=e;return(0,Q.f)(t.outstandingAmount)}},{flex:1,minWidth:160,sortable:!0,headerName:"Amount Outstanding (Net)",field:"outstandingAmountNet",renderCell:e=>{let{row:t}=e;return(0,Q.f)(t.outstandingAmountNet)}},{flex:1,minWidth:250,sortable:!1,headerName:"Reconciled Amount",field:"amount",renderCell:e=>{let{row:n}=e,i=r&&null!==l&&n.accountId!==l;return(0,t.jsxs)(c.f,{direction:"row",sx:i?{opacity:.4}:void 0,children:[(0,t.jsx)(W.e,{control:a,defaultValue:n.id,name:`payments.${n.index}.accountEntryId`,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)("input",{type:"hidden",value:n,onChange:i})}}),(0,t.jsx)(W.e,{control:a,defaultValue:n.outstandingAmount,name:`payments.${n.index}.outstandingAmount`,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)("input",{type:"hidden",value:n,onChange:i})}}),(0,t.jsx)(W.e,{control:a,defaultValue:n.outstandingAmountNet,name:`payments.${n.index}.outstandingAmountNet`,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)("input",{type:"hidden",value:n,onChange:i})}}),(0,t.jsx)(W.e,{control:a,defaultValue:null,name:`payments.${n.index}.amount`,render:e=>{let{value:a,onChange:r}=e;return(0,t.jsx)(k.f,{disabled:i,leftLabel:(0,t.jsx)(V.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",type:"number",inputProps:{min:0,step:.01},value:a,onChange:e=>{""===e.target.value?r(null):r(e),u("amount")},fullWidth:!0,error:!!o?.payments?.[n.index]?.amount||a>0&&s})}}),(0,t.jsx)(X.f,{onClick:()=>d(n.index),disabled:i,children:(0,t.jsx)(H.default,{})})]})}}]})({numberPrefix:f,numberSuffix:y,control:I,errors:g,isMultiAccount:ea,activeAccountId:ei,moreThanOnePayment:eo,handleAmountChange:ef,trigger:K}),[f,y,I,g,ea,ei,eo,ef,K]),eb=en.findIndex(e=>Number(e?.amount)>0),eh=-1===eb?null:h[eb]??null,ev=(0,n.useMemo)(()=>((e,t,n)=>{if(null!==t)return M(t);if(0===e.length||e.length!==n)return null;let[i,...a]=e.map(M);return i&&a.every(e=>null!==e&&1e-9>Math.abs(i.vatRate-e.vatRate)&&1e-9>Math.abs(i.grossRatio-e.grossRatio))?i:null})(h,eh,ec.aggregate.totalCount),[h,eh,ec.aggregate.totalCount]),eg=null===ev?null:{vatRate:ev.vatRate,vatTotal:Number(et)*ev.vatRate,grossTotal:Number(et)*ev.grossRatio},ex=eg?Number(et)+eg.vatTotal-eg.grossTotal:0;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(O.f,{sx:{zIndex:1e5},open:ep,children:(0,t.jsx)(w.f,{color:"secondary"})}),(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:A(e=>{ei&&em({body:((e,t)=>{let n=e.payments.find(e=>e.amount&&e.amount>0);if(!n||!n.amount||!n.accountEntryId)throw Error("Payment is required");return{dateReceived:e.dateReceived,amount:e.amount,reason:e.reason,payment:{amount:n.amount,accountEntryId:n.accountEntryId},accountId:t}})(e,ei)})}),children:(0,t.jsxs)(c.f,{width:"100%",children:[(0,t.jsx)(B.f,{color:"info",severity:"info",variant:"filled",sx:{color:"text.primary",mb:2},children:"Credit notes can only be raised against a single invoice. If a credit amount needs to be applied across multiple invoices, you will need to create a credit note for each invoice for the relevant amount."}),(0,t.jsxs)(R.f,{container:!0,columnSpacing:2,rowSpacing:2,children:[(0,t.jsx)(R.f,{item:!0,xs:12,children:(0,t.jsx)(W.e,{control:I,defaultValue:null,name:"dateReceived",render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(S.f,{format:"DD/MM/YYYY",value:n,onChange:e=>i(e),label:"Date Created",slotProps:{textField:{variant:"outlined",color:"secondary",fullWidth:!0,error:!!g?.dateReceived,helperText:g?.dateReceived?.message}}})}})}),(0,t.jsx)(R.f,{item:!0,xs:12,children:(0,t.jsx)(W.e,{control:I,name:"reason",render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(T.f,{multiline:!0,rows:4,label:"Reason",variant:"filled",color:"secondary",value:n,onChange:i,sx:{width:"100%"},error:!!g?.reason,helperText:g?.reason?.message})}})}),(0,t.jsx)(R.f,{item:!0,xs:12,mb:0,mt:2,children:(0,t.jsx)(W.e,{control:I,defaultValue:null,name:"amount",render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(k.f,{height:"53px",leftLabel:(0,t.jsx)(V.default,{sx:{height:"18px"}}),rightLabel:"Ex VAT",type:"number",label:"Amount",inputProps:{min:0,step:.01},value:n,onChange:i,fullWidth:!0,error:!!g?.amount})}})}),(0,t.jsx)(R.f,{item:!0,xs:12,children:(0,t.jsxs)(c.f,{alignItems:"flex-end",children:[(0,t.jsxs)(F.f,{children:["Net total: ",(0,Q.f)(et)]}),eg&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(F.f,{children:["VAT total",` (${(0,L.f)(100*eg.vatRate,2)}%)`,":"," ",(0,Q.f)(eg.vatTotal)]}),(0,L.f)(ex,2)>0&&(0,t.jsxs)(F.f,{children:["less: CIS deduction: ",(0,Q.f)(ex)]}),(0,t.jsxs)(F.f,{children:["Gross: ",(0,Q.f)(eg.grossTotal)]})]})]})}),g?.amount&&(0,t.jsx)(R.f,{item:!0,xs:12,mb:2,children:(0,t.jsx)(B.f,{severity:"error",variant:"filled",children:g?.amount?.message})})]}),(0,t.jsx)(j.s,{...er,columns:ey,loading:eu,history:!1,totalCount:ec.aggregate.totalCount,rows:h})]})})]})};var Z=e.i(54348),ee=e.i(152078),et=e.i(4142),en=e.i(122989),ei=e.i(824451);let ea=(0,$.t)().shape({startDate:(0,$.c)().nullable(),endDate:(0,$.c)().nullable().when("startDate",(e,t)=>{let[n]=e;return n?t.min(n,"End date must be on or after start date"):t}),invoiceNumber:(0,$.x)().nullable(),outstandingLevel:(0,$.x)().nullable(),dateType:(0,$.x)().nullable(),creditNote:(0,$.g)(),paymentReceipt:(0,$.g)(),proformaInvoice:(0,$.g)(),unpaid:(0,$.g)(),partiallyPaid:(0,$.g)(),paid:(0,$.g)(),synced:(0,$.g)()}),eo=[{text:"All work orders",value:null,label:"All work orders"},{text:"All outstanding invoices",value:"0-",label:"All outstanding invoices"},{text:"1 - 30",value:"1-30",label:"1 - 30"},{text:"31 - 60",value:"31-60",label:"31 - 60"},{text:"61 - 90",value:"61-90",label:"61 - 90"},{text:"> 90",value:"90-",label:"> 90"}],er={startDate:null,endDate:null,invoiceNumber:"",outstandingLevel:null,creditNote:!0,paymentReceipt:!0,proformaInvoice:!0,unpaid:!0,partiallyPaid:!0,paid:!0,synced:!1,dateType:"created"},el=e=>e?new Date(e):null,es=[{value:"created",label:"Created date"},{value:"issued",label:"Issue date"}],ed=e=>{let{visibility:i,filters:a,setFilters:o}=e,r=(0,y.f)("(max-width:800px)"),{control:l,handleSubmit:s,watch:d}=(0,W.G)({resolver:(0,U.yupResolver)(ea),defaultValues:{...er,...a,startDate:el(a.startDate),endDate:el(a.endDate)}}),m=d("creditNote"),p=d("paymentReceipt"),f=d("proformaInvoice"),b=d("unpaid"),h=d("partiallyPaid"),v=d("paid"),g=d("synced");return(0,n.useEffect)(()=>{o(e=>({...e,creditNote:m,paymentReceipt:p,proformaInvoice:f,unpaid:b,partiallyPaid:h,paid:v,synced:g}))},[m,v,h,p,f,o,g,b]),(0,t.jsx)("form",{onSubmit:s(e=>{o(e)}),children:(0,t.jsxs)(c.f,{width:"100%",spacing:1,children:[(0,t.jsxs)(c.f,{direction:r?"column":"row",alignItems:"center",width:"100%",spacing:2,children:[(0,t.jsx)(W.e,{name:"startDate",control:l,render:e=>(0,t.jsx)(S.f,{...e,label:"Start date",slotProps:{textField:{variant:"outlined",color:"secondary",fullWidth:!0}}})}),(0,t.jsx)(W.e,{name:"endDate",control:l,render:e=>(0,t.jsx)(S.f,{...e,label:"End date",slotProps:{textField:{variant:"outlined",color:"secondary",fullWidth:!0}}})}),i?.dateType&&(0,t.jsx)(W.e,{name:"dateType",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(ei.f,{options:es,value:es.find(e=>e.value===n)??es[0],onChange:(e,t)=>i(t?.value??"created"),disableClearable:!0,label:"Filter dates by",fullWidth:!0,variant:"outlined",color:"secondary"})}}),(0,t.jsx)(W.e,{name:"invoiceNumber",control:l,render:e=>(0,t.jsx)(T.f,{...e,fullWidth:!0,label:"Id / Invoice",variant:"outlined",color:"secondary"})}),(0,t.jsx)(W.e,{name:"outstandingLevel",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(en.f,{label:"Outstanding Level",value:n,onChange:i,options:eo.map(e=>({value:null===e.value?"":e.value,label:e.label})),fullWidth:!0,variant:"outlined",color:"secondary"})}}),(0,t.jsx)(u.f,{variant:"contained",color:"secondary",type:"submit",size:"medium",sx:{height:"36px",minWidth:"auto",width:"100%",maxWidth:"120px"},children:"Filter"})]}),(0,t.jsxs)(c.f,{direction:"row",width:"100%",justifyContent:"space-between",flexWrap:"wrap",children:[(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"creditNote",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"dark"})}}),label:"Credit Note"}),(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"paymentReceipt",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"black"})}}),label:"Payment"}),(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"proformaInvoice",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"danger"})}}),label:"Proforma Invoice"}),(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"unpaid",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"danger"})}}),label:"Unpaid"}),(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"partiallyPaid",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"pink"})}}),label:"Partially Paid"}),(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"paid",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"success"})}}),label:"Paid"}),(0,t.jsx)(ee.f,{control:(0,t.jsx)(W.e,{name:"synced",control:l,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(et.f,{checked:n,onChange:(e,t)=>i(t),color:"success"})}}),sx:{...!i?.synced&&{display:"none"}},label:"Synced"})]})]})})};var ec=e.i(28980),eu=e.i(93198);let em=e=>{let{showCSVdownload:n,showXeroBulkSync:i,downloadCsv:a,csvDownloading:o,xeroBulkSync:r}=e,l=(0,eu.r)();return(0,t.jsxs)(c.f,{direction:"row",alignItems:"center",spacing:2,children:[i&&(0,t.jsx)(u.f,{disableMinWidth:!0,variant:"contained",color:"info",onClick:e=>{e.stopPropagation(),r()},children:"Xero Bulk Sync"}),!l&&n&&(0,t.jsx)(u.f,{disabled:o,disableMinWidth:!0,variant:"contained",color:"success",onClick:e=>{e.stopPropagation(),a()},children:o?(0,t.jsx)(w.f,{size:30,color:"success"}):(0,t.jsx)(ec.default,{})})]})};var ep=e.i(624841),ef=e.i(277984),ey=e.i(890350),eb=e.i(497844),eh=e.i(529069),ev=e.i(841879),eg=e.i(190871);let ex=async e=>{let t=(0,ev.f)(e,e.invoiceType);if(!t)throw Error("This entry has no PDF to download");await (0,eg.k)(t)};var eI=e.i(362537),ej=e.i(766413);class eN{filters;constructor(e){this.filters=e}getLocation(){let{locationId:e}=this.filters;return e?{_or:[{locationId:{_eq:e}},{PaymentReconciliations:{locationId:{_eq:e}}}]}:null}getAccount(){let{accountId:e}=this.filters;return e?Array.isArray(e)?e.length>0?{accountId:{_in:e}}:null:{accountId:{_eq:e}}:null}getType(){let{creditNote:e,paymentReceipt:t,invoice:n,proformaInvoice:i,customerPpmInvoice:a,supplierPpmInvoice:o,unpaid:r,partiallyPaid:l,paid:s}=this.filters.type,d=[],c=[];return(e&&(d.push("creditNote"),c.push("creditNote")),t&&(d.push("paymentReceipt"),c.push("paymentReceipt")),n&&d.push("invoice","customerGroupInvoice"),i&&d.push("proformaInvoice"),a&&d.push("customerPpmInvoice"),o&&d.push("supplierPpmInvoice"),r&&c.push("unpaid"),l&&c.push("partial"),s&&c.push("paid"),(r||l||s)&&(1!==d.length||"proformaInvoice"!==d[0])&&d.push("customerPpmInvoice","supplierPpmInvoice","invoice","customerGroupInvoice"),0===d.length)?{type:{_in:[]},paymentStatus:{_in:[]}}:{type:{_in:[...d]},paymentStatus:{_in:[...c]}}}getOutstandingLevel(){let{outstandingLevel:e}=this.filters;return e?{outstandingdays:{_gte:e.split("-")[0]||null,_lte:e.split("-")[1]||null}}:null}getTime(){let{startDate:e,endDate:t,dateField:n}=this.filters;if(!e&&!t)return null;let i={...e&&{_gte:e},...t&&{_lt:(0,eI.default)(t).add(1,"day").startOf("day").toISOString()}};return"issueDate"!==n?{createdAt:i}:{_or:[{invoicedDate:i},{dateReceived:i}]}}getInvoiceNumber(){let{invoiceNumber:e}=this.filters;return e?{_or:[{Invoices:{invoiceNumber:{_ilike:`%${e}%`}}},{Invoices:{Job:{number:{_ilike:`%${e}%`}}}},{PaymentReconciliations:{InvoiceEntry:{Invoices:{invoiceNumber:{_ilike:`%${e}%`}}}}},{PaymentReconciliations:{InvoiceEntry:{Invoices:{Job:{number:{_ilike:`%${e}%`}}}}}}]}:null}build(){let e=[this.getLocation(),this.getAccount(),this.getType(),this.getOutstandingLevel(),this.getTime(),this.getInvoiceNumber()].filter(e=>null!==e);return e.length>0?{_and:e}:{}}}var eC=e.i(299796),eE=e.i(252647);let eA=A.f`
  query GetAccountEntries(
    $where: AccountEntry_bool_exp
    $limit: Int
    $offset: Int
    $accountId: Int
    $locationId: Int
    $orderBy: [AccountEntry_order_by!]
    $showTotalChips: Boolean = false
    $showBalance: Boolean = false
    $xeroSync: Boolean = false
  ) {
    accountEntries: getDashboard_AccountEntry_calculatebalance(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      where: $where
      args: { location_id: $locationId, show_balance: $showBalance, xero_sync: $xeroSync }
    ) {
      id
      outstandingAmount
      outstandingdays
      type
      entryId
      locationId
      currencyId
      createdAt
      dateReceived
      invoicedDate
      balance: balance @include(if: $showBalance)
      debit
      credit
      accountId
      updatedAt
      status
      paymentStatus
      meta: clientMeta
      invoiceNumber
      account: Account {
        id
        name
        type
      }
      invoices: Invoices {
        id
        invoiceType
        invoiceNumber

        job: Job {
          id
          number
          type
          status

          location: Location {
            id
            name
          }
          service: Service {
            id
            name
          }
        }
      }
      paymentReconciliations: PaymentReconciliations {
        id
        creditEntity
        meta
        accountEntry: InvoiceEntry {
          type
          invoices: Invoices {
            job: Job {
              id
              type
              number
              quoted
            }
          }
        }
      }
    }
    meta: getDashboard_AccountEntry_calculatebalance_aggregate(
      where: $where
      args: { location_id: $locationId, show_balance: $showBalance, xero_sync: $xeroSync }
    ) {
      aggregate {
        debitTotal: sum @include(if: $showTotalChips) {
          debit
        }
        creditTotal: sum @include(if: $showTotalChips) {
          credit
        }
        totalCount: count
      }
    }
  }
`,eP=e=>A.f`
  query GetAccountEntriesCsv($where: AccountEntry_bool_exp, $accountId: Int, $locationId: Int) {
    accountEntries: getDashboard_AccountEntry_calculatebalance(
      where: $where
      args: { location_id: $locationId }
      order_by: { createdAt: desc }
    ) {
      id
      outstandingAmount
      outstandingdays
      type
      entryId
      locationId
      currencyId
      createdAt
      dateReceived
      invoicedDate
      balance
      debit
      credit
      accountId
      updatedAt
      status
      paymentStatus
      ${e}
      invoiceNumber
      invoices: Invoices {
        id
        invoiceType
        invoiceNumber

        job: Job {
          id
          reference
          type
          number
          status

          location: Location {
            id
            name
          }
          sublocation: Sublocation {
            id
            name
          }
          service: Service {
            id
            name
          }
        }
      }
      reconciliations: InvoiceReconciliations_aggregate {
        aggregate {
          sum {
            amount
          }
        }
      }
    }
  }
`,ew=eP("meta"),e_=eP("meta: clientMeta");var eR=e.i(684779),eT=e.i(974266);let eS=e=>{let{type:n,accountId:i,locationId:a}=e;return(0,t.jsx)(eD,{title:"Xero",type:n,accountId:i,locationId:a,showXeroBulkSyncColumnHeader:!0,columnVisibility:{balance:!1},defaultFilters:{creditNote:!1,paymentReceipt:!1,invoice:!0,proformaInvoice:!0,customerPpmInvoice:!0,supplierPpmInvoice:!0,unpaid:!0,partiallyPaid:!0,paid:!0},filterVisibility:{synced:!0},tableContainerHeight:"calc(100vh - 210px)",tableContainerMaxHeight:"calc(100vh - 210px)"})};var eO=e.i(948574);let e$={aggregate:{totalCount:0,debitTotal:{debit:0},creditTotal:{credit:0},balance:{balance:0}}},eD=e=>{let E,{title:A="Account Entries",type:P,accountId:w,locationId:R=null,showTotalChips:T,showAddButtons:S,showCSVdownload:O,showXeroBulkSync:$,showXeroBulkSyncColumnHeader:D,showFilters:M,defaultFilters:k,filterVisibility:V,columnVisibility:W,tableContainerHeight:U,tableContainerMaxHeight:q,tableHistory:L}=e,B=(0,b.f)(),F=(0,_.f)(),{hasRole:J}=(0,h.f)(),X=J([...eO.d]),H=!!S&&B.can("paymentReceived.create"),z=!!S&&"customer"===P&&B.can("creditNote.create"),ee=(0,v.f)(),{sendEntitiesToXero:et}=(0,g.f)(),en=(0,y.f)("(max-width:600px)"),[ei,ea]=(0,n.useState)(!1),[eo,er]=(0,n.useState)([]),el=Array.isArray(w)?[...w].sort().join("_"):w,es=["filter-form-xero-account-entries",P,null!=R?`loc-${R}`:"",null!=el?String(el):""].filter(Boolean).join("-"),[ec,eu]=(0,I.f)({key:es,initialValue:{},storageType:M?"sessionStorage":"state"}),ev=B.admin?.jobSetting?.jobNumberPrefix,eg=B.admin?.jobSetting?.jobNumberSuffix,{reference:eP,pagination:eD,order:eM}=(0,x.f)(),ek=!!W?.balance,eV=(0,n.useMemo)(()=>X?W:{...W,date:!1},[W,X]),{getActions:eW}=(E=(0,_.f)(),{getActions:(0,n.useCallback)(e=>[{icon:"download",onClick:async t=>{t.preventDefault(),t.stopPropagation();try{await ex(e)}catch(e){E.show({content:`Error: ${e instanceof Error?e.message:"Error downloading invoice"}`,severity:"error"})}},tooltip:"Download",disabled:e.type===ef.f.PAYMENT_RECEIPT}],[E])}),eU=(0,n.useMemo)(()=>new eN({accountId:w,locationId:R,startDate:ec?.startDate,endDate:ec?.endDate,dateField:X&&ec?.dateType!=="issued"?"createdAt":"issueDate",invoiceNumber:ec?.invoiceNumber,outstandingLevel:ec?.outstandingLevel,type:{creditNote:k?.creditNote??ec?.creditNote,paymentReceipt:k?.paymentReceipt??ec?.paymentReceipt,invoice:k?.invoice,proformaInvoice:k?.proformaInvoice??ec?.proformaInvoice,customerPpmInvoice:k?.customerPpmInvoice,supplierPpmInvoice:k?.supplierPpmInvoice,unpaid:k?.unpaid??ec?.unpaid,partiallyPaid:k?.partiallyPaid??ec?.partiallyPaid,paid:k?.paid??ec?.paid}}).build(),[w,R,ec?.startDate,ec?.endDate,ec?.dateType,X,ec?.invoiceNumber,ec?.outstandingLevel,ec?.creditNote,ec?.paymentReceipt,ec?.proformaInvoice,ec?.unpaid,ec?.partiallyPaid,ec?.paid,k?.creditNote,k?.paymentReceipt,k?.invoice,k?.proformaInvoice,k?.customerPpmInvoice,k?.supplierPpmInvoice,k?.unpaid,k?.partiallyPaid,k?.paid]),{data:{accountEntries:eq=[],meta:eL=e$}={},loading:eB,refetch:eF}=(0,i.t)(eA,{variables:{...eD,accountId:w,locationId:R,orderBy:eM,where:eU,showTotalChips:T,showBalance:ek,xeroSync:!!ec.synced}}),[eG,{loading:eJ}]=(0,a.f)(J("admin")?ew:e_),eX=async()=>{let{data:e,error:t}=await eG({variables:{limit:null,offset:0,accountId:w,locationId:R,orderBy:eM,where:eU}});if(t||!e)return void F.show({content:"Error exporting account entries",severity:"error"});let n=((e,t)=>{let{numberPrefix:n="",numberSuffix:i="",seesCreatedDate:a}=t;return e.map(e=>{let t=e?.reconciliations?.aggregate?.sum?.amount||null,o=e.invoices?.[0],r=null;return e.type===ef.f.CUSTOMER_GROUP_INVOICE?r=`Multiple / ${e.invoiceNumber??""}`:o?.job?.type&&["invoice","proformaInvoice"].includes(e.type)?r=`${(0,eC.f)(o?.job?.type)} ${n} ${o?.job?.number} ${i} / ${o?.invoiceNumber}`:o?.invoiceType&&eE._.includes(o?.invoiceType)&&(r=`PM / ${o?.invoiceNumber||""}`),{itemType:String(e.type).toLocaleUpperCase(),invoice:r,reference:"paymentReference"in e.meta?e.meta.paymentReference:"reference"in e.meta?e.meta.reference:o?.job?.reference,...a&&{date:(0,G.f)(e.createdAt)},issueDate:(0,G.f)((0,ej.l)(e)),daysOutstanding:e?.outstandingdays,status:o?.job?.status,service:o?.job?.service?.name,address:o?.job?.location?.name,sublocation:o?.job?.sublocation?.name,debit:e.debit,credit:e.credit,balance:e.balance,reconciledAmount:t??0,amountOutstanding:e.outstandingAmount,paymentStatus:e.paymentStatus,comment:"comment"in e.meta?e.meta.comment:""}})})(e.accountEntries,{numberPrefix:ev,numberSuffix:eg,seesCreatedDate:X}),i="data:application/octet-stream,"+encodeURIComponent(o.default.unparse(n,{escapeFormulae:/^[=+@\t\r]/}));(0,N.f)(i,"account-entries.csv")},eH=eL.aggregate.debitTotal?.debit??0,eY=eL.aggregate.creditTotal?.credit??0,eQ=eH-eY,ez=(0,n.useMemo)(()=>eq.map(e=>{let t="creditNote"!==e.type&&"paymentReceipt"!==e.type?e.outstandingdays:"-",n=e.invoices?.[0],i=e.paymentReconciliations?.[0]?.accountEntry,a=i?.invoices?.[0]?.job,o=e.type===ef.f.CUSTOMER_GROUP_INVOICE,r=e.type===ef.f.CREDIT_NOTE&&i?.type===ef.f.CUSTOMER_GROUP_INVOICE,l=(e.paymentReconciliations??[]).filter(e=>"CreditNote"===e.creditEntity),s=(e.paymentReconciliations??[]).filter(e=>"PaymentReceipt"===e.creditEntity),d=l.map(e=>e.meta&&"xeroCreditNoteId"in e.meta?e.meta?.xeroCreditNoteId:null).filter(e=>!!e),c=s.map(e=>e.meta&&"xeroPaymentId"in e.meta?e.meta?.xeroPaymentId:null).filter(e=>!!e);return{id:e.id,type:e.type,account:e.account,jobId:n?.job?.id,jobNumber:n?.job?.number,jobType:n?.job?.type,isGrouped:o,invoiceNumber:e.invoiceNumber,invoiceType:n?.invoiceType,reference:"reference"in e.meta?e.meta.reference:"",comment:"comment"in e.meta?e.meta.comment:"",date:(0,eI.default)(e.createdAt).format("YYYY-MM-DD"),issueDate:(0,ej.p)((0,ej.l)(e)),outstandingDays:t??"-",outstandingAmount:e.outstandingAmount,status:n?.job?.status,debit:e.debit,credit:e.credit,balance:e.balance,paymentStatus:e.paymentStatus,meta:e.meta,creditNodeJob:a,creditsGroupedInvoice:r,syncedWithXero:"syncedWithXero"in e.meta?e.meta.syncedWithXero:null,xeroInvoiceId:"xeroInvoiceId"in e.meta?e.meta.xeroInvoiceId:null,xeroCreditNoteIds:d,xeroPaymentIds:c,actions:""}}),[eq]),eK=(0,n.useMemo)(()=>{let e=ez.filter(e=>[ef.f.INVOICE,ef.f.PROFORMA_INVOICE,ef.f.CUSTOMER_PPM_INVOICE,ef.f.SUPPLIER_PPM_INVOICE,ef.f.CUSTOMER_GROUP_INVOICE].includes(e.type)&&e.xeroInvoiceId);return eo.length+e.length===ez.length},[eo.length,ez]),eZ=(0,n.useCallback)(async()=>{try{if(!eo.length)return void F.show({content:"All visible items are synced. Check your filters or other pages.",severity:"success"});ea(!0),await et({entities:eo}),er([]),eF()}finally{ea(!1)}},[eF,eo,et,F]),e0=(0,n.useCallback)(async e=>{try{ea(!0),await et(e),eF()}finally{ea(!1)}},[eF,et]),e1=(0,n.useCallback)((e,t)=>{t?er(t=>[...t,e]):er(t=>[...t].filter(t=>t!==e))},[er]),e2=(0,n.useCallback)(e=>{e?er(ez.filter(e=>[ef.f.INVOICE,ef.f.PROFORMA_INVOICE,ef.f.CUSTOMER_PPM_INVOICE,ef.f.SUPPLIER_PPM_INVOICE,ef.f.CUSTOMER_GROUP_INVOICE].includes(e.type)&&!e.xeroInvoiceId).map(e=>e.id)):er([])},[er,ez]),e8=(0,n.useMemo)(()=>(e=>{let{numberPrefix:n,numberSuffix:i,showXeroBulkSyncColumnHeader:a,getActions:o,xeroSyncedAllItems:r,sendEntitiesToXero:l,checkedIds:s,handleSetCheckedIds:d,handleSetCheckedIdsAll:c}=e;return[{sortable:!1,flex:1,minWidth:100,headerName:"Xero Sync",field:"xeroSync",...a&&{renderHeader:()=>(0,t.jsx)(eh.f,{checked:r,onClick:e=>{e.stopPropagation()},onChange:async(e,t)=>{e.stopPropagation(),c(t)},color:"success"})},renderCell:e=>{let{row:n}=e;return[ef.f.INVOICE,ef.f.PROFORMA_INVOICE,ef.f.CUSTOMER_PPM_INVOICE,ef.f.SUPPLIER_PPM_INVOICE,ef.f.CUSTOMER_GROUP_INVOICE].includes(n.type)&&(0,t.jsx)(eh.f,{disabled:!!n.xeroInvoiceId,checked:!!n.xeroInvoiceId||s.includes(n.id),onClick:e=>{e.stopPropagation()},onChange:async(e,t)=>{(e.stopPropagation(),!a&&t)?await l({entities:[n.id]}):d(n.id,t)},color:"success"})}},{sortable:!1,flex:1,minWidth:180,headerName:"Type",field:"type",renderCell:e=>{let{row:n}=e;return(0,t.jsx)(p.f,{label:n.type,color:(e=>{let{type:t,paymentStatus:n}=e;return"paymentReceipt"===t?"black":"creditNote"===t?"dark":"paid"===n?"success":"partial"===n?"pink":"warning"})({type:n.type,paymentStatus:n.paymentStatus}),size:"small",sx:{borderRadius:1}})}},{sortable:!1,flex:1,minWidth:180,headerName:"Account",field:"accountName",renderCell:e=>{let{row:t}=e;return t.account.name}},{sortable:!1,flex:1,minWidth:180,headerName:"Account Type",field:"accountType",renderCell:e=>{let{row:t}=e;return t.account.type===ey.d.SUPPLIER?"supplier":"customer"}},{sortable:!1,flex:1,minWidth:180,headerName:"Number",field:"number",renderCell:e=>{let{row:a}=e;return a.type===ef.f.CREDIT_NOTE&&a.creditsGroupedInvoice?`Multiple / ${a.id}`:a.type===ef.f.CREDIT_NOTE&&a.creditNodeJob?(0,t.jsx)(Y.f,{id:a.creditNodeJob?.id,number:a.creditNodeJob?.number,invoiceNumber:a?.id,numberPrefix:n,numberSuffix:i,openCanvas:!!a.creditNodeJob?.id,type:a.creditNodeJob?.type}):ef.f.CUSTOMER_PPM_INVOICE===a.type||ef.f.SUPPLIER_PPM_INVOICE===a.type?`PM ${a?.invoiceNumber}`:a.isGrouped?`Multiple / ${a.invoiceNumber}`:a.jobId&&a.jobNumber&&a?.invoiceNumber&&a.jobType?(0,t.jsx)(Y.f,{id:a.jobId,number:a.jobNumber,invoiceNumber:a?.invoiceNumber,numberPrefix:n,numberSuffix:i,openCanvas:!!a.jobId,type:a.jobType}):"-"}},{sortable:!1,flex:1,minWidth:180,headerName:"Reference",field:"reference"},{sortable:!1,flex:1,minWidth:180,headerName:"Date",field:"date"},{sortable:!1,flex:1,minWidth:180,headerName:"Issue date",field:"issueDate"},{sortable:!1,flex:1,minWidth:120,headerName:"Days Outstanding",field:"outstandingDays"},{sortable:!1,flex:1,minWidth:120,headerName:"Amount Outstanding",field:"outstandingAmount",renderCell:e=>{let{row:t}=e;return t.type===ef.f.CREDIT_NOTE||t.type===ef.f.PAYMENT_RECEIPT?"-":(0,Q.f)(t.outstandingAmount)}},{sortable:!1,flex:1,minWidth:140,headerName:"Status",field:"status",renderCell:e=>{let{row:n}=e;return n.status?(0,t.jsx)(ep.f,{value:n.status}):""}},{sortable:!1,flex:1,minWidth:120,headerName:"Debit",field:"debit",renderCell:e=>{let{row:t}=e;return t.debit?(0,Q.f)(t.debit):"-"}},{sortable:!1,flex:1,minWidth:120,headerName:"Credit",field:"credit",renderCell:e=>{let{row:t}=e;return t.credit?(0,Q.f)(t.credit):"-"}},{sortable:!1,flex:1,minWidth:120,headerName:"Balance",field:"balance",renderCell:e=>{let{row:t}=e;return(0,Q.f)(t.balance)}},{sortable:!1,flex:1,minWidth:120,headerName:"Xero status",field:"xeroStatus",renderCell:e=>{let{row:t}=e;return ef.f.CREDIT_NOTE===t.type||ef.f.PAYMENT_RECEIPT===t.type?"-":t.syncedWithXero?"Synced":"Not synced"}},{sortable:!1,flex:1,minWidth:210,headerName:"Xero reference",field:"xeroReference",renderCell:e=>{let{row:t}=e;return[ef.f.INVOICE,ef.f.PROFORMA_INVOICE,ef.f.CUSTOMER_PPM_INVOICE,ef.f.SUPPLIER_PPM_INVOICE,ef.f.CUSTOMER_GROUP_INVOICE].includes(t.type)?t.xeroInvoiceId:ef.f.CREDIT_NOTE===t.type?t.xeroCreditNoteIds.join(", "):ef.f.PAYMENT_RECEIPT===t.type?t.xeroPaymentIds.join(", "):"-"}},{sortable:!1,minWidth:120,headerName:"Actions",field:"actions",renderCell:e=>{let{row:n}=e;return(0,t.jsx)(eb.f,{actions:o(n)})}}]})({numberPrefix:ev??"",numberSuffix:eg??"",getActions:eW,showXeroBulkSyncColumnHeader:D,xeroSyncedAllItems:eK,sendEntitiesToXero:e0,checkedIds:eo,handleSetCheckedIds:e1,handleSetCheckedIdsAll:e2}),[eo,eW,e0,e1,e2,ev,eg,D,eK]),e4=(0,n.useCallback)(()=>{w&&ee.show({content:(0,t.jsx)(Z.f,{accountId:w,locationId:R,refetchGraphQLQueries:["GetAccountEntries"],close:ee.close}),title:"Add Payment Received",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"80vw",md2:"80vw",lg:"80vw",lg2:"80vw"})},[w,R,ee]),e9=(0,n.useCallback)(()=>{w&&ee.show({content:(0,t.jsx)(K,{accountId:w,locationId:R,refetchGraphQLQueries:["GetAccountEntries"],close:ee.close}),title:"Add credit note",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"80vw",md2:"80vw",lg:"80vw",lg2:"80vw"})},[w,R,ee]),e3=(0,n.useCallback)(()=>{ee.show({content:(0,t.jsx)(eS,{type:P,accountId:w,locationId:R}),title:"Xero Bulk Sync",xs3:"100vw",sm:"90vw",sm2:"80vw",sm3:"40vw",md2:"40vw",lg:"40vw",lg2:"40vw"})},[w,P,R,ee]),e6=(0,n.useCallback)(e=>{let{row:n}=e;ee.show({content:(0,t.jsx)(C.f,{accountEntryId:n.id,close:ee.close}),title:"Account Entry Details",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"40vw",md2:"40vw",lg:"40vw",lg2:"40vw"})},[ee]);return(0,t.jsxs)(t.Fragment,{children:[D&&(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:e=>{e.preventDefault(),eZ()}}),(0,t.jsx)(eR.f,{sx:{zIndex:1e5},open:ei,children:(0,t.jsx)(eT.f,{color:"secondary"})}),(0,t.jsxs)(r.f,{defaultExpanded:!0,children:[(0,t.jsx)(s.f,{expandIcon:(0,t.jsx)(f.default,{}),children:(0,t.jsxs)(c.f,{direction:"row",justifyContent:"space-between",width:"100%",pr:2,children:[(0,t.jsx)(d.f,{variant:"h6",children:A}),(0,t.jsx)(em,{showCSVdownload:O,showXeroBulkSync:$,downloadCsv:eX,csvDownloading:eJ,xeroBulkSync:e3})]})}),(0,t.jsxs)(l.f,{children:[M&&(0,t.jsx)(ed,{visibility:V,filters:ec,setFilters:eu},es),(0,t.jsx)(j.s,{...eP,stateKey:`xero-account-entries-${P??"all"}${M?"":"-embedded"}`,history:L,autoHeight:!1,columns:e8,rows:ez,totalCount:eL?.aggregate?.totalCount??0,loading:eB,onRowClick:e6,columnVisibilityModel:eV,containerHeight:U,containerMaxHeight:q}),(T||H||z)&&(0,t.jsxs)(c.f,{width:"100%",mt:2,spacing:2,children:[T&&(0,t.jsxs)(c.f,{direction:en?"column":"row",width:"100%",justifyContent:"flex-end",spacing:1,children:[(0,t.jsx)(p.f,{label:`Total Debit: ${(0,Q.f)(eH)}`,color:"info"}),(0,t.jsx)(p.f,{label:`Total Credit: ${(0,Q.f)(eY)}`,color:"info"}),(0,t.jsx)(p.f,{label:`Balance: ${(0,Q.f)(eQ)}`,color:eQ<0?"warning":"success"})]}),(H||z)&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(m.f,{}),(0,t.jsxs)(c.f,{width:"100%",direction:"row",justifyContent:"flex-end",spacing:2,children:[H&&(0,t.jsx)(u.f,{variant:"contained",color:"secondary",onClick:e4,children:"Add Payment Received"}),z&&(0,t.jsx)(u.f,{variant:"contained",color:"secondary",onClick:e9,children:"Add Credit note"})]})]})]})]})]})]})}}]);