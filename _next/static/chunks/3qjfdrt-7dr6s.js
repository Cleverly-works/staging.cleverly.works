(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,146327,(e,t,n)=>{let i="/dashboard/slas";(window.__NEXT_P=window.__NEXT_P||[]).push([i,()=>e.r(102e3)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([i])})},122989,e=>{"use strict";var t=e.i(391398),n=e.i(280445),i=e.i(668921),o=e.i(231637),r=e.i(901004),a=e.i(539117),s=e.i(471973);let l=(0,n.f)(i.f)(()=>({"&.MuiFormControl-root":{display:"flex",flexDirection:"column",alignItems:"flex-start"}})),u=(0,n.f)(o.f)(e=>{let{theme:t,variant:n}=e;return{"&.MuiFormLabel-root.MuiInputLabel-root.Mui-focused":{color:t.palette.secondary.main},..."outlined"===n&&{backgroundColor:"#fff",padding:"2px 6px 0",marginLeft:"-5px"}}});e.s(["f",0,e=>{let{fullWidth:n,variant:i,label:o,options:d,value:c,onChange:m,helperText:p,error:f,hideLabel:h,renderOption:b,...j}=e;return(0,t.jsxs)(l,{variant:i,fullWidth:n,error:f,hiddenLabel:h,children:[!h&&(0,t.jsx)(u,{variant:i,children:o}),(0,t.jsx)(a.f,{fullWidth:n,displayEmpty:!0,value:c||"",onChange:m,sx:{position:"relative"},renderValue:()=>{let e=d.find(e=>e.value===c);return e?e.label:""},error:f,...j,children:d.length?d.map(e=>(0,t.jsx)(r.f,{value:e.value,disabled:e.disabled,children:b?b(e):e.label},e.value)):(0,t.jsx)(r.f,{disabled:!0,value:"",children:"No options"})}),p&&(0,t.jsx)(s.f,{error:f,children:p})]})}])},207646,e=>{"use strict";e.s(["f",0,[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"}]])},765099,e=>{"use strict";var t=e.i(391398),n=e.i(191788),i=e.i(432171),o=e.i(776204),r=e.i(159080);let a=r.f`
  query GetSlas(
    $subtype: sla_subtype
    $entity: String
    $entityId: Int
    $isEntity: Boolean!
    $isLocation: Boolean!
    $customerId: Int
    $limit: Int
    $offset: Int
    $q: String
    $orderBy: SLA_order_by!
  ) {
    slas: SLA(
      limit: $limit
      offset: $offset
      where: { subtype: { _eq: $subtype }, name: { _ilike: $q } }
      order_by: [$orderBy]
    ) {
      id
      subtype
      name
      notes
      normalRate
      oohRate
      premiumRate
      minimumInterval
      minimumLength
      quoteReturned
      quoteReturnedUnit
      onSite
      onSiteUnit
      jobReport
      jobReportUnit
      completion
      completionUnit
      status
      isDefault
      customerSla: SLA_Entities(
        where: { entity: { _eq: "Account" }, entityId: { _eq: $customerId } }
      ) @include(if: $isLocation) {
        status
        id
        entity
        entityId
        quoteReturned
        quoteReturnedUnit
        onSite
        onSiteUnit
        jobReport
        jobReportUnit
        completion
        completionUnit
        notes
        inUse
        normalRate
        oohRate
        premiumRate
        minimumInterval
        minimumLength
        slaId
      }
      entities: SLA_Entities(
        where: { entity: { _eq: $entity }, entityId: { _eq: $entityId } }
        order_by: { slaId: asc }
      ) @include(if: $isEntity) {
        status
        id
        entity
        entityId
        quoteReturned
        quoteReturnedUnit
        onSite
        onSiteUnit
        jobReport
        jobReportUnit
        completion
        completionUnit
        notes
        inUse
        normalRate
        oohRate
        premiumRate
        minimumInterval
        minimumLength
        slaId
      }
    }
    meta: SLA_aggregate(where: { subtype: { _eq: $subtype }, name: { _ilike: $q } }) {
      aggregate {
        totalCount: count
      }
    }
  }
`,s=r.f`
  query GetSla($id: Int!) {
    sla: SLA_by_pk(id: $id) {
      id
      subtype
      name
      notes
      normalRate
      oohRate
      premiumRate
      minimumInterval
      minimumLength
      quoteReturned
      quoteReturnedUnit
      onSite
      onSiteUnit
      jobReport
      jobReportUnit
      completion
      completionUnit
      status
      isDefault
    }
  }
`,l=r.f`
  mutation AddSla($objects: [SLA_insert_input!]!) {
    insert_SLA(objects: $objects) {
      returning {
        id
      }
    }
  }
`,u=r.f`
  mutation UpdateSla($id: Int!, $changes: SLA_set_input) {
    update_SLA_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`,d=r.f`
  query GetSlaEntity($id: Int!, $slaEntityId: Int, $hasEntity: Boolean!) {
    sla: SLA_by_pk(id: $id) {
      id
      subtype
      name
      notes
      normalRate
      oohRate
      premiumRate
      minimumInterval
      minimumLength
      quoteReturned
      quoteReturnedUnit
      onSite
      onSiteUnit
      jobReport
      jobReportUnit
      completion
      completionUnit
      status
      slaEntity: SLA_Entities(where: { id: { _eq: $slaEntityId } }) @include(if: $hasEntity) {
        id
        notes
        normalRate
        oohRate
        premiumRate
        minimumInterval
        minimumLength
        quoteReturned
        quoteReturnedUnit
        onSite
        onSiteUnit
        jobReport
        jobReportUnit
        completion
        completionUnit
        status
      }
    }
  }
`,c=r.f`
  mutation addSla($objects: [SLA_Entity_insert_input!]!) {
    insert_SLA_Entity(objects: $objects) {
      returning {
        id
      }
    }
  }
`,m=r.f`
  mutation UpdateSla($id: Int!, $changes: SLA_Entity_set_input) {
    update_SLA_Entity_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
    }
  }
`;var p=e.i(98762),f=e.i(936641),h=e.i(755548),b=e.i(88152),j=e.i(813843),x=e.i(4142),v=e.i(115871),R=e.i(890854),y=e.i(411331),S=e.i(239964),g=e.i(594301),U=e.i(320861),q=e.i(21557),w=e.i(422411),_=e.i(424894),$=e.i(426778);let L=[...U.b,U.F],I=(e,t)=>(0,$.H)().nullable().transform((e,t)=>""===t||Number.isNaN(e)?null:e).when(["$subtype",t],(t,n)=>{let i=t[0],o=t[1];return i!==e||o===U.F?n.nullable():n.min(0).required()}),E=e=>(0,$.x)().nullable().when("$subtype",{is:t=>t===e,then:e=>e.oneOf([...L]).required(),otherwise:e=>e.nullable()}),A=(0,$.t)().shape({name:(0,$.x)().required(),status:(0,$.x)().oneOf(["active","inactive"]).required(),isDefault:(0,$.g)(),notes:(0,$.x)(),onSite:I("reactive","onSiteUnit"),onSiteUnit:E("reactive"),jobReport:I("reactive","jobReportUnit"),jobReportUnit:E("reactive"),completion:I("reactive","completionUnit"),completionUnit:E("reactive"),quoteReturned:I("quote","quoteReturnedUnit"),quoteReturnedUnit:E("quote")}),C=(0,$.t)().shape({status:(0,$.x)().oneOf(["active","inactive"]).required(),notes:(0,$.x)(),onSite:I("reactive","onSiteUnit"),onSiteUnit:E("reactive"),jobReport:I("reactive","jobReportUnit"),jobReportUnit:E("reactive"),completion:I("reactive","completionUnit"),completionUnit:E("reactive"),quoteReturned:I("quote","quoteReturnedUnit"),quoteReturnedUnit:E("quote")}),k=(e,t,n)=>{if("quote"===t){let i=(0,U.r)(e.quoteReturned,e.quoteReturnedUnit);return{type:"priority",subtype:t,name:e.name,status:e.status,notes:e.notes,quoteReturned:i.time,quoteReturnedUnit:i.unit,adminId:n}}let i=(0,U.r)(e.onSite,e.onSiteUnit),o=(0,U.r)(e.jobReport,e.jobReportUnit),r=(0,U.r)(e.completion,e.completionUnit);return{type:"priority",subtype:t,name:e.name,status:e.status,notes:e.notes,isDefault:e.isDefault,normalRate:0,oohRate:0,premiumRate:0,onSite:i.time,onSiteUnit:i.unit,jobReport:o.time,jobReportUnit:o.unit,completion:r.time,completionUnit:r.unit,adminId:n}};var N=e.i(207646),T=e.i(76381),W=e.i(652148),P=e.i(152078),F=e.i(122989),G=e.i(740790),D=e.i(799083),H=e.i(587369);let Q="The deadline for the job to be marked as in progress, either by starting the timer or manually updating the job’s start time.",B="The deadline for the job report to be sent to the customer after the job has been marked as completed.";var O=e.i(471973),M=e.i(813762);let V=e=>{let{name:n,nameUnit:i,label:o,tooltip:r,control:a,register:s,errors:l,setValue:u,watch:d}=e,c=d(i),m=d(n),p=c===U.F,f=!p&&""!==m&&null!=m&&0===Number(m);return(0,t.jsxs)(j.f,{children:[(0,t.jsxs)(v.f,{sx:z.title,children:[o,r&&(0,t.jsx)(M.p,{title:r,iconSx:{fontSize:16}})]}),(0,t.jsxs)(j.f,{direction:"row",spacing:1,alignItems:"flex-end",children:[(0,t.jsx)(j.f,{marginBottom:1,children:(0,t.jsx)(W.f,{name:n,inputRef:s,type:"number",variant:"standard",color:"secondary",disabled:p,inputProps:{min:0},error:!!l[n]})}),(0,t.jsx)(w.e,{name:i,control:a,render:e=>{let{value:o,onChange:r}=e;return(0,t.jsx)(F.f,{value:o||"",onChange:e=>{let t=e.target.value;r(t),t===U.F&&u(n,null)},options:[...U.c],label:"Unit",fullWidth:!0,variant:"standard",color:"secondary",error:!!l[i]})}})]}),f&&(0,t.jsx)(O.f,{children:"Choosing 0 means that action must be taken immediately or the SLA is breached. If you would like there to be no time limits associated with SLA breaches, please choose N/A."})]})},z={title:{fontSize:"16px",fontWeight:300,marginBottom:"5px",color:"gray",display:"flex",alignItems:"center",gap:1}},J=e=>{let{id:n,subtype:r,isEntity:a,close:d=()=>{},slas:c}=e,{user:m}=(0,g.f)(),p=(0,q.f)(),f=(0,H.f)("(max-width: 1200px)"),{control:h,handleSubmit:b,reset:x,register:R,errors:y,watch:S,setValue:U}=(0,w.G)({defaultValues:{status:"active"},context:{subtype:r},resolver:(0,_.yupResolver)(A)}),{loading:$}=(0,i.t)(s,{skip:!n,variables:{id:n},onCompleted:function(){let{sla:e}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{sla:null};e&&x(e)}}),[L,{loading:I}]=(0,o.f)(l,{refetchQueries:["GetSla","GetSlas"],onCompleted:()=>{p.show({content:"SLA created successfully."}),d&&d()},onError:e=>{p.show({content:`Error:${e.message}`})}}),[E,{loading:C}]=(0,o.f)(u,{refetchQueries:["GetSla","GetSlas"],onCompleted:()=>{p.show({content:"SLA updated successfully."}),d&&d()},onError:e=>{p.show({content:`Error:${e.message}`})}}),O=async e=>{let t=c.find(e=>{let{isDefault:t}=e;return t})??null;t&&E({variables:{id:t.id,changes:{...k(t,"reactive",m.adminId),isDefault:!1}}}),n?await E({variables:{id:n,changes:k(e,r,m.adminId)}}):await L({variables:{objects:[k(e,r,m.adminId)]}})};if($||I||C)return(0,t.jsx)(j.f,{alignItems:"center",children:(0,t.jsx)(T.f,{color:"secondary"})});let M=(e,n,i,o)=>(0,t.jsx)(V,{name:e,nameUnit:n,label:i,tooltip:o,control:h,register:R,errors:y,setValue:U,watch:S});return"quote"===r?(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:b(O),children:(0,t.jsxs)(j.f,{gap:3,children:[(0,t.jsxs)(G.f,{container:!0,alignItems:"flex-start",spacing:2,children:[(0,t.jsx)(G.f,{item:!0,xs:12,md:4,children:(0,t.jsx)(j.f,{spacing:2,children:(0,t.jsx)(W.f,{inputRef:R,name:"name",label:"Priority name",variant:"standard",color:"secondary",fullWidth:!0,error:!!y.name})})}),(0,t.jsx)(G.f,{item:!0,xs:12,md:8,children:(0,t.jsx)(j.f,{spacing:2,children:(0,t.jsx)(W.f,{inputRef:R,name:"notes",label:"Text description",variant:"standard",color:"secondary",fullWidth:!0})})})]}),(0,t.jsx)(v.f,{variant:"h6",children:"Timings"}),M("quoteReturned","quoteReturnedUnit","Quote returned","This is the time by which the quote should have been completed and sent to the customer."),(0,t.jsx)(w.e,{name:"status",control:h,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(F.f,{value:n||"",onChange:i,options:N.f,label:"Status",fullWidth:!0,variant:"standard",color:"secondary"})}})]})}):(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:b(O),children:(0,t.jsxs)(j.f,{gap:3,children:[(0,t.jsxs)(G.f,{container:!0,alignItems:"flex-start",spacing:2,children:[(0,t.jsx)(G.f,{item:!0,xs:12,md:4,height:"100%",children:(0,t.jsx)(j.f,{children:(0,t.jsx)(W.f,{inputRef:R,name:"name",label:"Priority name",variant:"standard",color:"secondary",fullWidth:!0,error:!!y.name,InputLabelProps:{shrink:!0}})})}),(0,t.jsx)(G.f,{item:!0,xs:12,md:8,children:(0,t.jsx)(j.f,{spacing:2,children:(0,t.jsx)(W.f,{inputRef:R,name:"notes",label:"Text description",variant:"standard",color:"secondary",fullWidth:!0,InputLabelProps:{shrink:!0}})})})]}),!a&&(0,t.jsx)(w.e,{control:h,name:"isDefault",render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(P.f,{label:"Select as default SLA",sx:{userSelect:"none"},control:(0,t.jsx)(D.f,{checked:!!n,color:"secondary",onChange:e=>i(e.target?.checked)})})}}),(0,t.jsx)(v.f,{variant:"h6",children:"Timings"}),(0,t.jsxs)(j.f,{gap:f?3:1,direction:f?"column":"row",justifyContent:f?"flex-start":"space-between",children:[M("onSite","onSiteUnit","On site",Q),M("jobReport","jobReportUnit","Job report",B),M("completion","completionUnit","Completion",`This is the time by which the job should be completed,
              defined as the report having been sent & the job is currently not
              in progress or on hold.`)]}),(0,t.jsx)(w.e,{name:"status",control:h,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(F.f,{value:n||"",onChange:i,options:N.f,label:"Status",fullWidth:!0,variant:"standard",color:"secondary"})}})]})})};var X=e.i(706692);let K=e=>{let{subtype:r,id:a,slaEntityId:s,entity:l,entityId:u,close:p=()=>{}}=e,f=(0,q.f)(),h=(0,X.f)("(max-width: 1200px)"),{control:b,handleSubmit:x,reset:R,register:y,errors:S,watch:g,setValue:$}=(0,w.G)({defaultValues:{status:"active"},context:{subtype:r},resolver:(0,_.yupResolver)(C)}),{data:{sla:L}={sla:{}},loading:I}=(0,i.t)(d,{variables:{id:a,slaEntityId:s,hasEntity:!!s}});(0,n.useEffect)(()=>{s&&L.slaEntity?.[0]&&R(L.slaEntity[0])},[R,L,s]);let[E,{loading:A}]=(0,o.f)(c,{refetchQueries:["GetSlaEntity","GetSlas"],onCompleted:()=>{f.show({content:"SLA entity created successfully."}),p&&p()},onError:e=>{f.show({content:`Error:${e.message}`})}}),[k,{loading:P}]=(0,o.f)(m,{refetchQueries:["GetSlaEntity","GetSlas"],onCompleted:()=>{f.show({content:"SLA entity updated successfully."}),p&&p()},onError:e=>{f.show({content:`Error:${e.message}`})}}),G=async e=>{let t=((e,t)=>{if("quote"===t){let t=(0,U.r)(e.quoteReturned,e.quoteReturnedUnit);return{inUse:"active"===e.status,status:e.status,notes:e.notes,quoteReturned:t.time,quoteReturnedUnit:t.unit}}let n=(0,U.r)(e.onSite,e.onSiteUnit),i=(0,U.r)(e.jobReport,e.jobReportUnit),o=(0,U.r)(e.completion,e.completionUnit);return{inUse:"active"===e.status,status:e.status,notes:e.notes,normalRate:0,oohRate:0,premiumRate:0,onSite:n.time,onSiteUnit:n.unit,jobReport:i.time,jobReportUnit:i.unit,completion:o.time,completionUnit:o.unit}})(e,r);s?await k({variables:{id:s,changes:t}}):await E({variables:{objects:[{...t,slaId:a,entity:l,entityId:u}]}})};if(I||A||P)return(0,t.jsx)(j.f,{alignItems:"center",children:(0,t.jsx)(T.f,{color:"secondary"})});let D=(e,n,i,o)=>(0,t.jsx)(V,{name:e,nameUnit:n,label:i,tooltip:o,control:b,register:y,errors:S,setValue:$,watch:g});return"quote"===r?(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:x(G),children:(0,t.jsxs)(j.f,{spacing:3,children:[(0,t.jsx)(v.f,{variant:"h5",children:`SLA: ${L.name}`}),(0,t.jsx)(W.f,{inputRef:y,name:"notes",label:"Text description",variant:"standard",color:"secondary",fullWidth:!0}),(0,t.jsx)(v.f,{variant:"h6",children:"Timings"}),D("quoteReturned","quoteReturnedUnit","Quote returned","This is the time by which the quote should have been completed and sent to the customer."),(0,t.jsx)(w.e,{name:"status",control:b,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(F.f,{value:n||"",onChange:i,options:N.f,label:"Status",fullWidth:!0,variant:"standard",color:"secondary"})}})]})}):(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:x(G),children:(0,t.jsxs)(j.f,{spacing:3,children:[(0,t.jsx)(v.f,{variant:"h5",children:`SLA: ${L.name}`}),(0,t.jsx)(W.f,{inputRef:y,name:"notes",label:"Text description",variant:"standard",color:"secondary",fullWidth:!0}),(0,t.jsx)(v.f,{variant:"h6",children:"Timings"}),(0,t.jsxs)(j.f,{gap:h?3:1,direction:h?"column":"row",justifyContent:h?"flex-start":"space-between",children:[D("onSite","onSiteUnit","On site",Q),D("jobReport","jobReportUnit","Job report",B),D("completion","completionUnit","Completion",`This is the time by which the job should be completed,
              defined as the report having been sent & the job is currently not
              in progress or on hold.`)]}),(0,t.jsx)(w.e,{name:"status",control:b,render:e=>{let{value:n,onChange:i}=e;return(0,t.jsx)(F.f,{value:n||"",onChange:i,options:N.f,label:"Status",fullWidth:!0,variant:"standard",color:"secondary"})}})]})})},Y={item:"name",order:"asc"};e.s(["f",0,e=>{let{title:r,subtype:s,isEntity:l=!1,isLocation:u=!1,customerId:d,entity:w,entityId:_,tableHeight:$="calc(100% - 32px)",containerHeight:L="calc(100vh - 100px)"}=e,I=(0,q.f)(),E=(0,y.f)(),{hasRole:A}=(0,g.f)(),C=A("admin"),{initialData:k,ref:N}=(0,p.Y)({filters:{},initialSort:Y}),{data:{slas:T,meta:W}={slas:[],meta:{aggregate:{totalCount:0}}},loading:P,refetch:F}=(0,i.t)(a,{variables:{...k,subtype:s,isEntity:l,isLocation:u,customerId:d,entity:w,entityId:_}}),[G,{loading:D}]=(0,o.f)(c,{refetchQueries:["GetSlas"],onError:e=>{I.show({content:`Error:${e.message}`})}}),[H,{loading:O}]=(0,o.f)(m,{refetchQueries:["GetSlas"],onError:e=>{I.show({content:`Error:${e.message}`})}}),V=(0,n.useCallback)((e,n)=>{n&&n.stopPropagation(),l&&w&&_?E.show({content:(0,t.jsx)(K,{subtype:s,id:e.id,slaEntityId:e.entity?.id,entity:w,entityId:_,close:E.close}),title:"Edit SLA & Priority level",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"50vw",md2:"50vw",lg:"50vw",lg2:"50vw"}):E.show({content:(0,t.jsx)(J,{subtype:s,id:e.id,isEntity:l,close:E.close,slas:T}),title:"Edit SLA & Priority level",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"50vw",md2:"50vw",lg:"50vw",lg2:"50vw"})},[w,_,l,E,s,T]),z=(0,n.useCallback)(e=>[{icon:"edit",onClick:t=>{t.stopPropagation(),V(e)},tooltip:"Edit"}],[V]),X=(0,n.useCallback)(async(e,t,n)=>{e.stopPropagation();let i=n.entity,o=(e=>{let{row:t,item:n,subtype:i,checked:o}=e;if("quote"===i){let e=(0,U.r)(n?.quoteReturnedUnit===U.F?null:n?.quoteReturned??t.quoteReturned,n?.quoteReturnedUnit||t.quoteReturnedUnit);return{inUse:o,status:o?"active":"inactive",notes:n?.notes||t.notes,quoteReturned:e.time,quoteReturnedUnit:e.unit}}let r=(0,U.r)(n?.onSiteUnit===U.F?null:n?.onSite??t.onSite,n?.onSiteUnit||t.onSiteUnit),a=(0,U.r)(n?.jobReportUnit===U.F?null:n?.jobReport??t.jobReport,n?.jobReportUnit||t.jobReportUnit),s=(0,U.r)(n?.completionUnit===U.F?null:n?.completion??t.completion,n?.completionUnit||t.completionUnit);return{inUse:o,status:o?"active":"inactive",notes:n?.notes||t.notes,normalRate:0,oohRate:0,premiumRate:0,onSite:r.time,onSiteUnit:r.unit,jobReport:a.time,jobReportUnit:a.unit,completion:s.time,completionUnit:s.unit}})({row:n,item:i,subtype:s,entity:w,entityId:_,checked:t});i?await H({variables:{id:i.id,changes:o}}):await G({variables:{objects:[{...o,slaId:n.id,entity:w,entityId:_}]}})},[G,w,_,s,H]),Z=(0,n.useCallback)(e=>{let{row:n}=e,i="boolean"!=typeof n.entity?.inUse||n.entity?.inUse,o=!!u&&!n.customerEntity?.[0]?.inUse;return(0,t.jsx)(x.f,{color:"secondary",disabled:o,checked:i,onChange:(e,t)=>X(e,t,n)})},[X,u]),ee=(0,n.useMemo)(()=>[{flex:1,field:"name",headerName:"Name"},{flex:1,headerName:"Is default SLA",field:"isDefault",valueFormatter:e=>e?"Yes":"No"},{flex:1,field:"inUse",headerName:"In use",renderCell:Z},{flex:1,field:"quoteReturned",headerName:"Quote returned",renderCell:e=>{let{row:t}=e;return(0,U.u)(t.quoteReturned,t.quoteReturnedUnit)}},{flex:1,minWidth:140,field:"onSite",headerName:"On site",sortable:!1,renderHeader:e=>{let{colDef:n}=e;return(0,t.jsxs)(j.f,{direction:"row",alignItems:"center",spacing:.5,children:[(0,t.jsx)(v.f,{fontWeight:"bold",children:n.headerName}),(0,t.jsx)(M.p,{title:Q,iconSx:{fontSize:16,color:"action.active"}})]})},renderCell:e=>{let{row:t}=e;return(0,U.u)(t.onSite,t.onSiteUnit)}},{flex:1,minWidth:140,field:"jobReport",headerName:"Job report",sortable:!1,renderHeader:e=>{let{colDef:n}=e;return(0,t.jsxs)(j.f,{direction:"row",alignItems:"center",spacing:.5,children:[(0,t.jsx)(v.f,{fontWeight:"bold",children:n.headerName}),(0,t.jsx)(M.p,{title:B,iconSx:{fontSize:16,color:"action.active"}})]})},renderCell:e=>{let{row:t}=e;return(0,U.u)(t.jobReport,t.jobReportUnit)}},{flex:1,field:"completion",headerName:"Completion",sortable:!1,renderCell:e=>{let{row:t}=e;return(0,U.u)(t.completion,t.completionUnit)}},{flex:1,field:"status",headerName:"Status",sortable:!1},{flex:1,field:"notes",headerName:"Notes",sortable:!1},{width:80,field:"actions",headerName:"Actions",sortable:!1,renderCell:e=>{let{row:n}=e,i=!!u&&!n.customerEntity?.[0]?.inUse;return(0,t.jsx)(S.f,{disabled:i,row:n,actionsData:z})}}],[z,u,Z]),et=(0,n.useMemo)(()=>T.map(e=>{if(l&&e.entities?.[0]){let t=e.entities[0];return{id:e.id,name:e.name,quoteReturned:t.quoteReturned,quoteReturnedUnit:t.quoteReturnedUnit,onSite:t.onSite,onSiteUnit:t.onSiteUnit,jobReport:t.jobReport,jobReportUnit:t.jobReportUnit,completion:t.completion,completionUnit:t.completionUnit,status:t.status,notes:t.notes||"-",entity:t,customerEntity:e.customerSla,actions:""}}let t=e.customerSla?.[0],n=(0,U.H)(void 0,{time:t?.quoteReturned,unit:t?.quoteReturnedUnit},{time:e.quoteReturned,unit:e.quoteReturnedUnit}),i=(0,U.H)(void 0,{time:t?.onSite,unit:t?.onSiteUnit},{time:e.onSite,unit:e.onSiteUnit}),o=(0,U.H)(void 0,{time:t?.jobReport,unit:t?.jobReportUnit},{time:e.jobReport,unit:e.jobReportUnit}),r=(0,U.H)(void 0,{time:t?.completion,unit:t?.completionUnit},{time:e.completion,unit:e.completionUnit});return{id:e.id,name:e.name,quoteReturned:n.time,quoteReturnedUnit:n.unit,onSite:i.time,onSiteUnit:i.unit,jobReport:o.time,jobReportUnit:o.unit,completion:r.time,completionUnit:r.unit,status:t?.status||e.status,notes:t?.notes||e.notes||"-",entity:null,customerEntity:e.customerSla,actions:"",isDefault:e.isDefault}}),[l,T]);return(0,t.jsxs)(b.f,{sx:{paddingTop:"16px",paddingBottom:"16px",height:L},children:[u&&(0,t.jsx)(f.f,{color:"info",variant:"filled",sx:{ml:2,mr:2,mb:2},children:"In order to set up location SLAs, you must first add or confirm the appropriate customer SLA for that priority level."}),(0,t.jsxs)(j.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(v.f,{ml:2,variant:"h5",sx:{fontWeight:600},children:r}),!l&&(0,t.jsx)(h.f,{sx:{mr:2},variant:"contained",color:"secondary",onClick:e=>{e.stopPropagation(),E.show({content:(0,t.jsx)(J,{subtype:s,close:E.close,slas:T}),title:"Create priority level & SLA",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"50vw",md2:"50vw",lg:"50vw",lg2:"50vw"})},children:"Create SLA"})]}),(0,t.jsx)(R.f,{autoHeight:!1,loading:P||D||O,ref:N,columns:ee,rows:et,meta:W,refetch:F,initialSort:Y,containerHeight:$,columnVisibilityModel:{name:!0,isDefault:!l&&"reactive"===s,inUse:C&&l,quoteReturned:"quote"===s,onSite:"reactive"===s,jobReport:"reactive"===s,completion:"reactive"===s,status:l,notes:!0,actions:C}})]})}],765099)},320861,e=>{"use strict";let t=["minutes","hours","days"],n=e=>e?"n/a"===e.unit?{time:null,unit:"n/a"}:null!=e.time||e.unit?{time:e.time??null,unit:e.unit??null}:null:null;e.s(["b",0,t,"F",0,"n/a","u",0,(e,t)=>"n/a"===t?"N/A":null!=e&&t?`${e} ${t}`:"-","p",0,e=>t.some(t=>t===e),"L",0,e=>"n/a"===e,"r",0,(e,t)=>"n/a"===t?{time:null,unit:"n/a"}:{time:e??null,unit:t??null},"H",0,(e,t,i)=>n(e)??n(t)??n(i)??{time:null,unit:null},"c",0,[{label:"Minutes",value:"minutes"},{label:"Hours",value:"hours"},{label:"Days",value:"days"},{label:"N/A",value:"n/a"}]])},102e3,e=>{"use strict";var t=e.i(391398),n=e.i(738251),i=e.i(191788),o=e.i(995197),r=e.i(891962),a=e.i(570112),s=e.i(765099);let l=()=>{let[e,l]=(0,i.useState)(0);return(0,t.jsxs)(n.f,{sx:{width:"100%"},children:[(0,t.jsx)(n.f,{children:(0,t.jsxs)(r.f,{value:e,onChange:(e,t)=>{l(Number(t))},children:[(0,t.jsx)(a.f,{label:"Work Order SLAs"}),(0,t.jsx)(a.f,{label:"Quote SLAs"})]})}),(0,t.jsx)(o.f,{value:e,index:0,children:(0,t.jsx)(s.f,{title:"Work order SLAs & Priority levels",subtype:"reactive"})}),(0,t.jsx)(o.f,{value:e,index:1,children:(0,t.jsx)(s.f,{title:"Quote SLAs & Priority levels",subtype:"quote"})})]})};var u=e.i(293965);let d=()=>(0,t.jsx)(n.f,{sx:{flex:1,overflow:"auto",p:2,marginLeft:{xs:0,sm:"var(--system-settings-sidebar-width, 210px)"},transition:"margin-left 0.5s ease"},children:(0,t.jsx)(l,{})});d.getLayout=function(e){return(0,t.jsx)(u.f,{children:e})},e.s(["default",0,d],102e3)}]);