(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,482384,e=>{"use strict";var t=e.i(391398),i=e.i(974261),r=e.i(191788);class s{apiKey=i.e.map||"";channel;center;client;format;language;location;maptype;markers;paths;region;rootURL;scale;signature;size;style;visible;zoom;constructor({center:e,channel:t,client:i,format:r="png",language:s,location:a="",maptype:n="roadmap",markers:o=[],paths:d=[],region:l,rootURL:u="https://maps.googleapis.com/maps/api/staticmap",scale:c=1,signature:m,size:p="400x400",style:h,visible:f,zoom:y=15}){this.channel=t,this.center=e,this.client=i,this.format=r,this.language=s,this.location=a,this.maptype=n,this.markers=o,this.paths=d,this.region=l,this.rootURL=u,this.scale=c,this.signature=m,this.size=p,this.style=h,this.visible=f,this.zoom=y}urlBuilder(e,t,i){return t?"object"==typeof t?`${e}${i}${JSON.stringify(t)}`:`${e}${i}${t}`:null}renderBaseMap(){let e=[];e.push(this.urlBuilder("key",this.apiKey,"=")),e.push(this.urlBuilder("center",this.center,"=")),e.push(this.urlBuilder("channel",this.channel,"=")),e.push(this.urlBuilder("client",this.client,"=")),e.push(this.urlBuilder("format",this.format,"=")),e.push(this.urlBuilder("language",this.language,"=")),e.push(this.urlBuilder("maptype",this.maptype,"=")),e.push(this.urlBuilder("region",this.region,"=")),e.push(this.urlBuilder("scale",this.scale,"=")),e.push(this.urlBuilder("signature",this.signature,"=")),e.push(this.urlBuilder("size",this.size,"=")),e.push(this.urlBuilder("style",this.style,"=")),e.push(this.urlBuilder("visible",this.visible,"=")),e.push(this.urlBuilder("zoom",this.zoom,"="));let t=e.filter(e=>e).join("&");return`${this.rootURL}?${t}`}locationBuilder(e){let t=[];if(Array.isArray(e)){let i=e.map(e=>this.locationBuilder(e));t.push(...i)}return("string"==typeof e||"number"==typeof e)&&t.push(encodeURI(String(e))),"object"==typeof e&&"lat"in e&&"lng"in e&&t.push(`${e.lat},${e.lng}`),t.join("%7C")}renderPath(e){let t=[];if(e.circle){var i;let r=(i=e.circle.latitude,function(e,t,i){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:8,s=Math.PI,a="",n=e*s/180,o=t*s/180,d=i/1e3/6371;for(let e=0;e<=360;e+=r){let t=e*s/180,i=Math.asin(Math.sin(n)*Math.cos(d)+Math.cos(n)*Math.sin(d)*Math.cos(t)),r=(o+Math.atan2(Math.sin(t)*Math.sin(d)*Math.cos(n),Math.cos(d)-Math.sin(n)*Math.sin(i)))*180/s;a+=function e(t){let i=[];if(Array.isArray(t)){let r=t.map(t=>e(t));i.push(...r)}return("string"==typeof t||"number"==typeof t)&&i.push(String(t)),"object"==typeof t&&"lat"in t&&"lng"in t&&i.push(`${t.lat},${t.lng}`),i.join("%7C")}(180*i/s+","+r)}return encodeURI(a)}(i,e.circle.longitude,e.circle.radius));t.push(this.urlBuilder("",this.locationBuilder(`${r}`),""))}t.push(this.urlBuilder("color",e.color,":")),t.push(this.urlBuilder("weight",e.weight,":")),t.push(this.urlBuilder("fillcolor",e.fillcolor,":")),t.push(this.urlBuilder("geodesic",e.geodesic,":")),e.points&&t.push(this.urlBuilder("",this.locationBuilder(e.points),""));let r=t.filter(e=>e).join("%7C");return`path=${r}`}renderParts(){return this.paths.map(e=>this.renderPath(e))}renderMarkers(){let{markers:e,locationBuilder:t,location:i}=this;return(e.length?e.map(e=>{let i="markers=";switch(typeof e){case"string":i+=t.call(this,e);break;case"object":{let{colour:r,label:s,location:a}=e;i+=(r?`color:${r}|`:"")+(s?`label:${s}|`:"")+(a&&`${t.call(this,a)}|`)}}return i}):[`markers=${t.call(this,i)}`]).join("&")}generateUrl(){let e=this.renderParts()||[],t=this.renderBaseMap(),i=this.renderMarkers();return`${t}&${e}&${i}`}}e.s(["f",0,e=>{let{center:i,channel:a,className:n,client:o,container:d="img",format:l="png",language:u,location:c,maptype:m="roadmap",markers:p,paths:h,region:f,scale:y=1,signature:g,size:x="400x400",style:b,styleMap:I,visible:j,zoom:v=15}=e,[A,w]=x?x.split("x"):["400","400"],[T,S]=(0,r.useState)("");return(0,r.useEffect)(()=>{S(new s({center:i,channel:a,client:o,format:l,language:u,location:c,maptype:m,markers:p,paths:h,region:f,scale:y,signature:g,size:x,style:I,visible:j,zoom:v}).generateUrl())},[i,a,o,l,u,c,m,p,h,f,y,g,x,I,j,v]),(0,t.jsx)(d,{className:n,width:A,height:w,src:T,style:b,alt:"map"})}])},239189,e=>{"use strict";e.s(["N",0,["serviceRate","rebate"],"O",0,{serviceRate:"Service Rate",rebate:"Rebate"},"e",0,["grossPercent","costPlus"]])},209906,e=>{"use strict";var t=e.i(159080),i=e.i(987123);let r=t.f`
  query GetJob($adminId: Int!, $number: String!) {
    job: Job(where: { adminId: { _eq: $adminId }, number: { _eq: $number } }) {
      id
      issueReportedDescription
      number
      invoiceNumber
      adminId
      title
      description
      reference
      referenceSupplier
      access
      aiSummary
      costCategory
      pricing
      supplierPricing
      timing
      timingStart
      timingEnd
      timingNormalHours
      paymentMethod
      customerSpendThreshold
      supplierSpendThreshold
      thresholdInformation
      time
      amount
      amountOutstanding
      invoicedToDate
      reconciledAmount
      amountToBeInvoiced
      amountOutstandingSupplier
      invoicedToDateSupplier
      reconciledAmountSupplier
      amountToBeInvoicedSupplier
      supplierLabourAmount
      supplierMaterialsAmount
      source
      discount
      timingStatus
      correctDuration
      correctStart
      correctEnd
      reportPassFail
      reportPassFailTitle
      requireReportRecommendations
      estimatedDuration
      estimatedDurationUnit
      anyTimeOption
      hourStart
      hourEnd
      onSiteTimingEnd
      jobReportTimingEnd
      quoteReturnedTimingEnd
      issueReportedDescription
      permitsLinks
      relatedLinks
      supplierVatTotal: supplierFinances(path: "amountInfo.vatTotal")
      reverseCharge
      cisPercentage
      assetCategory: AssetCategory {
        name
        id
      }
      assets: Assets(where: { entity: { _eq: "Job" } }) {
        id
        status
        entityId
        asset: Asset {
          id
          name
        }
      }
      issueTypes: Taxonomy(
        where: {
          entity: { _eq: "Job" }
          Taxonomy: { status: { _eq: "active" }, type: { _eq: "issueType" } }
        }
      ) {
        id
        issue: Taxonomy {
          id
          name
        }
      }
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
          meta
          type
        }
      }
      customerCustomVat: meta(path: "customerCustomVat")
      customer: Customer {
        meta
        defaultVatRate
      }
      supplierDeposit
      rebate
      status
      workStatus
      supplierNotes
      ppm
      quoted
      quoteNumber
      quoteDue
      quoteDueSupplier
      statusData
      scheduledAt
      createdAt
      updatedAt
      supplierId
      supplierUserId
      customerId
      customerUserId
      locationId
      managerId
      parentId
      serviceId
      slaId
      siteVisitStart
      siteVisitEnd
      siteVisitWeekends
      tenantId
      quoteCharge
      quoteChargeAmount
      jobScheduleId
      type
      meta
      jobMap
      assetsMap
      customerFinances
      compliance: Compliance {
        id
        name
        complianceCategory: ComplianceCategory {
          id
          name
        }
        parentCompliance: ParentCompliance {
          id
          name
        }
      }

      admin: Admin {
        id
        name
        meta
        bankAccounts: BankAccounts {
          id
          bank
          stripeId
          accountNumber
          routingNumber
          bic
          iban
          status
          default
          createdAt
          meta
        }
        addresses: Addresses {
          id
          registered
          operating
          trading
          invoice
          status
          createdAt
          address: Address {
            id
            name
            addressLine1
            addressLine2
            addressLine3
            city
            county
            geo
            postCode
            country: Country {
              id
              name
            }
          }
        }
      }
      customer: Customer {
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
        defaultVatRate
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
        financial: Financial {
          id
          amountOutstanding
          approvalThreshold
          arrangementFee
          createdAt
          creditLimit
          creditRating
          defaultPaymentMethod
          invoicing
          serviceRate
          spendThreshold
          stripeId
          totalRevenue
          unpaidInvoices
        }
        slas: SLAs(where: { entity: { _eq: "Account" } }) {
          id
          entity
          entityId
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
          sla: SLA {
            id
            name
            notes
            normalRate
            oohRate
            premiumRate
            onSite
            onSiteUnit
            jobReport
            jobReportUnit
            completion
            completionUnit
            minimumInterval
            minimumLength
          }
        }
        addresses: Addresses(where: { entity: { _eq: "Account" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
            country: Country {
              id
              name
            }
          }
        }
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
      }
      customerUser: CustomerUser {
        id
        name: nameFirst
        nameFirst
        nameLast
        phone
        status
        email
        createdAt
        fullName
        meta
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
      expenses: Expenses {
        id
        amount
        description
        markup
        total
        unit
        vat
        paid
      }
      sublocation: Sublocation {
        id
        name
      }
      location: Location {
        id
        access
        createdAt
        name
        contactUserId
        permitsRequired
        addresses: Addresses(where: { entity: { _eq: "Location" } }) {
          ...AddressEntityFields
          address: Address {
            ...AddressFields
            countryId
            country: Country {
              id
              name
              code
            }
          }
        }
        slas: SLAs(where: { entity: { _eq: "Location" } }) {
          id
          entity
          entityId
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
          sla: SLA {
            id
            name
            notes
            normalRate
            oohRate
            premiumRate
            onSite
            onSiteUnit
            jobReport
            jobReportUnit
            completion
            completionUnit
            minimumInterval
            minimumLength
          }
        }
      }
      financeLogs: JobFinanceLogs(order_by: { createdAt: desc }) {
        id
        type
        value
        difference
        createdAt
      }
      manager: Manager {
        id
        name: nameFirst
        nameFirst
        nameLast
        phone
        status
        email
        createdAt
        fullName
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
      quotations: SupplierQuotes(
        where: { status: { _neq: "cancelled" } }
        order_by: { quoteNumber: asc }
      ) {
        id
        createdAt
        jobId
        methodStatement
        notes
        quoteNumber
        startDate
        rebate
        recommended
        status
        totalDuration
        totalDurationUnit
        durationPrefix
        noticePeriod
        noticePeriodUnit
        meta
        updatedAt
        siteVisitAt
        type
        accountId
        lineItems: SupplierQuoteLineItems {
          id
          description
          item
          qty
          qtyUnit
          quoteId
          supplierTotal
          customerTotal
          type
          unitRate
          customerUnitRate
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
          accountUsers: Account_Users {
            user: User {
              id
              fullName
              nameFirst
              nameLast
              phone
              email
            }
          }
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
        media: Media(where: { entity: { _eq: "Quotation" } }) {
          id
        }
      }
      report: JobReport {
        id
        completion
        meta
        notes
        timing
        passFailStatus
        recommendations
        comments
        createdAt
        updatedAt
      }
      service: Service {
        id
        name
        countryId
        currencyId
        customerDayRate
        customerDayRateOOH
        customerDayRatePremium
        customerHourRate
        customerHourRateOOH
        customerHourRatePremium
        supplierDayRate
        supplierDayRateOOH
        supplierDayRatePremium
        supplierHourRate
        supplierHourRateOOH
        supplierHourRatePremium
        minimumInterval
        minimumLength
      }
      sla: SLA {
        id
        name
        notes
        normalRate
        oohRate
        premiumRate
        onSite
        onSiteUnit
        jobReport
        jobReportUnit
        completion
        completionUnit
        minimumInterval
        minimumLength
      }
      media: Media(where: { entity: { _eq: "Job" } }) {
        id
        item: Medium {
          id
          name
          type
          filename
          category
          meta
        }
      }
      relatedCustomers: JobRelatedCustomers {
        id
        accountId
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
        reverseCharge
        cisStatus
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
        contactUsers: Account_Users(where: { isContact: { _eq: true } }) {
          role
          position
          isContact
          lastSignInAt
          userId
          user: User {
            id
            name: nameFirst
            nameFirst
            nameLast
            phone
            status
            email
            createdAt
            fullName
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
        addresses: Addresses(where: { entity: { _eq: "Account" } }) {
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
      supplierUser: SupplierUser {
        id
        meta
        name: nameFirst
        nameFirst
        nameLast
        phone
        status
        email
        createdAt
        fullName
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
      supplierOffers: SupplierOffers {
        id
        status
        rate
        dayRate
        meta
        heldSupplierUserId
        heldScheduledAt
        heldAt
        heldByUserId
        notes
        statusLog
        accountId
        account: Supplier {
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
          serviceSchedules: ServiceSchedule(
            where: { status: { _eq: "active" }, entity: { _eq: "Supplier" } }
          ) {
            id
            serviceId
            normal
            ooh
            premium
          }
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
      tenant: Tenant {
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
      tenantUser: TenantUser {
        id
        fullName
        nameFirst
        nameLast
        email
        phone
      }
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        notes
        meta
        quoteId
        createdAt
        user: User {
          id
          fullName
        }
      }
      shortJobDesc: Taxonomy(where: { Taxonomy: { type: { _eq: "jobTags" } } }) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
          meta
        }
      }
      quoteSummary: Taxonomy(where: { Taxonomy: { type: { _eq: "quoteSummary" } } }) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
          meta
        }
      }
      answers: Taxonomy(
        where: { Taxonomy: { type: { _eq: "jobQuestion" } } }
        order_by: { taxonomyId: asc }
      ) {
        id
        taxonomyId
        comments
        taxonomy: Taxonomy {
          name
        }
      }
      costCategoryTaxonomy: CostCategory {
        id
        name
      }
      parentJob: ParentJob {
        createdAt
        id
        number
        reference
        status
        title
        type
      }
      childJobs: Jobs {
        createdAt
        id
        number
        reference
        status
        title
        type
      }
      compliance: Compliance {
        id
      }
      form: FormSubmissions(where: { entity: { _in: ["Job", "Ppm"] } }) {
        id
        formId
        formFields
        submissionData
        entity
        entityId
        type
        pdfGenerationStatus
        pdfGenerationId
        form: FormSubmissionsForm {
          name
          status
          description
          settings
          updatedAt
        }
      }
    }
  }
  ${i.a}
  ${i.S}
`,s=t.f`
  mutation UpdateJob($id: Int!, $changes: Job_set_input) {
    update_Job_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
      status
    }
  }
`;t.f`
  query GetIssueTypesForSelect {
    issueTypes: Taxonomy(where: { type: { _eq: "issueType" } }) {
      value: id
      label: name
    }
  }
`;let a=t.f`
  query GetSLAsForJobManage($customerId: Int!, $locationId: Int!) {
    customerSlas: SLA_Entity(
      where: { entityId: { _eq: $customerId }, entity: { _eq: "Account" } }
    ) {
      sla: SLA {
        name
      }
      id
      inUse
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      notes
      slaId
    }
    locationSlas: SLA_Entity(
      where: { entityId: { _eq: $locationId }, entity: { _eq: "Location" } }
    ) {
      sla: SLA {
        name
      }
      id
      inUse
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      notes
      slaId
      entity
    }
    slas: SLA(where: { status: { _eq: "active" } }, order_by: { name: asc }) {
      id
      label: name
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
      jobReport
      jobReportUnit
      createdAt
      updatedAt
      type
      subtype
    }
  }
`,n=t.f`
  query GetJobFinanceLogs($jobId: Int!) {
    logs: JobFinanceLog(where: { jobId: { _eq: $jobId } }, order_by: { createdAt: desc }) {
      id
      type
      value
      difference
      createdAt
      meta
    }
    jobInfo: Job_by_pk(id: $jobId) {
      id
      type
      statusData
      pricing
      supplierPricing
      invoiceAmountCustomer
      invoiceAmountSupplier
      markupSupplierCost: meta(path: "markupSupplierCost")
      invoices: Invoices(where: { entity: { _eq: "Job" } }) {
        invoiceType
      }
      customerCustomVat: meta(path: "customerCustomVat")
      jobSchedule: JobSchedule {
        invoiceBasis
      }
      customer: Customer {
        rateType: meta(path: "$.finance.rateType")
        serviceRateType: meta(path: "$.finance.serviceRateType")
        serviceRateLabour: meta(path: "$.finance.serviceRateLabour")
        serviceRateExpenses: meta(path: "$.finance.serviceRateExpenses")
        defaultVatRate
      }
      timings: JobTimings(order_by: { id: desc }) {
        id
        status
        createdAt
      }
    }
  }
`,o=t.f`
  mutation calculateJobFinance(
    $jobId: Int
    $invoiceType: String
    $customerId: Int
    $scheduleId: Int
    $locationId: Int
    $skipErrors: Boolean
  ) {
    calculateJobFinance(
      jobId: $jobId
      invoiceType: $invoiceType
      customerId: $customerId
      scheduleId: $scheduleId
      locationId: $locationId
      skipErrors: $skipErrors
    ) {
      data
    }
  }
`,d=t.f`
  subscription GetJobTimings($adminId: Int!, $number: String!) {
    timings: JobTiming(
      where: { Job: { adminId: { _eq: $adminId }, number: { _eq: $number } } }
      order_by: { id: desc }
    ) {
      id
      status
      notes
      quoteId
      createdAt
      user: User {
        id
        fullName
      }
    }
  }
`;e.s(["T",0,o,"D",0,r,"E",0,n,"W",0,a,"U",0,d,"x",0,s])},510123,e=>{"use strict";var t=e.i(391398),i=e.i(191788),r=e.i(362537),s=e.i(432171),a=e.i(773412),n=e.i(159080);let o=n.f`
  fragment TaskFields on Task {
    id
    status
    priority
    title
    content
    dueDate
    assignedUser: AssignedUser {
      id
      fullName
    }
  }
`,d=n.f`
  query GetTasks(
    $jobId: Int
    $customerId: Int
    $supplierId: Int
    $locationId: Int
    $assignedUserId: Int
    $limit: Int
    $offset: Int
    $orderBy: Task_order_by!
  ) {
    tasks: Task(
      where: {
        jobId: { _eq: $jobId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        locationId: { _eq: $locationId }
        assignedUserId: { _eq: $assignedUserId }
      }
      limit: $limit
      offset: $offset
      order_by: [$orderBy]
    ) {
      ...TaskFields
    }
    meta: Task_aggregate(
      where: {
        jobId: { _eq: $jobId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        locationId: { _eq: $locationId }
        assignedUserId: { _eq: $assignedUserId }
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }

  ${o}
`,l=n.f`
  subscription GetTasks(
    $jobId: Int
    $customerId: Int
    $supplierId: Int
    $locationId: Int
    $assignedUserId: Int
    $limit: Int
    $offset: Int
    $orderBy: Task_order_by!
  ) {
    tasks: Task(
      where: {
        jobId: { _eq: $jobId }
        customerId: { _eq: $customerId }
        supplierId: { _eq: $supplierId }
        locationId: { _eq: $locationId }
        assignedUserId: { _eq: $assignedUserId }
      }
      limit: $limit
      offset: $offset
      order_by: [$orderBy]
    ) {
      ...TaskFields
    }
  }
  ${o}
`;var u=e.i(498681),c=e.i(594301),m=e.i(98762),p=e.i(871931),h=e.i(760981),f=e.i(302966),y=e.i(738251),g=e.i(755548),x=e.i(799083),b=e.i(76381),I=e.i(152078),j=e.i(813843),v=e.i(115871),A=e.i(747112),w=e.i(220490),T=e.i(101934),S=e.i(106850),C=e.i(280445),k=e.i(529292),$=e.i(885783),_=e.i(337089);let R=e=>{let{title:i="",dueDate:r,priority:s,status:a,content:n,assigned:o,onView:d=()=>{}}=e;return(0,t.jsxs)(U,{variant:"outlined",children:[(0,t.jsxs)(S.f,{sx:{padding:1},children:[(0,t.jsxs)(j.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)($.f,{priority:s}),(0,t.jsx)(_.f,{status:a})]}),(0,t.jsxs)(v.f,{mt:1,variant:"h6",sx:{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[i,"  "]}),(0,t.jsx)(v.f,{mt:1,sx:{height:"63px",overflow:"hidden"},children:n}),o&&(0,t.jsxs)(v.f,{variant:"subtitle2",children:["Assigned by ",o]})]}),(0,t.jsxs)(T.f,{sx:{display:"flex",justifyContent:"space-between",pt:0},children:[(0,t.jsx)(g.f,{variant:"contained",color:"secondary",onClick:d,sx:{height:"30px"},children:"View"}),(0,t.jsx)(q,{variant:"subtitle2",children:r})]})]})},U=(0,C.f)(w.f)(e=>{let{theme:t}=e;return{display:"flex",flexDirection:"column",justifyContent:"space-between",maxHeight:"210px",minWidth:"280px",backgroundColor:t.palette.muiCardGray.main}}),q=(0,C.f)(v.f)(e=>{let{theme:t}=e;return{alignSelf:"flex-end",fontWeight:700,color:(0,k.V)(t.palette.black.main,.46)}});var D=e.i(811179),L=e.i(411331),M=e.i(265387),N=e.i(398038);let F={item:"dueDate",order:"desc"};e.s(["f",0,e=>{let{jobId:n,customerId:o,supplierId:w,locationId:T,subscription:S,accordionSx:C,expanded:k,showMyTaskButton:$=!1,onChangeExpanded:_=()=>{}}=e,U=(0,L.f)(),{user:q}=(0,c.f)(),{can:P}=(0,u.f)(),B=P("task.create"),{initialData:E}=(0,m.Y)({filters:{jobId:n,customerId:o,supplierId:w,locationId:T},initialSort:F}),[J,V]=(0,i.useState)(!1),O={...E,assignedUserId:J?q.id:E.userId},{loading:Y,data:{tasks:H}={tasks:[],meta:{aggregate:{totalCount:0}}}}=(0,s.t)(d,{variables:{...O},skip:S}),{loading:G,data:{tasks:z}={tasks:[]}}=(0,a.f)(l,{variables:{...O},skip:!S}),W=(0,i.useCallback)(e=>{let{id:i}=e;U.show({content:(0,t.jsx)(D.DetailsTaskForm,{id:i}),title:"Task Details",submitForm:"taskDetailsForm",xs3:"100vw",sm:"100vw",sm2:"100vw",sm3:"100vw",md2:"100vw",lg:"90vw",lg2:"80vw",query:{task_id:i.toString()},keepPrevQueryOnOpen:!0})},[U]),{open:Q}=(0,N.f)(W,"task_id"),K=(S?z:H).map(e=>({id:e.id,status:e.status,priority:e.priority,title:e.title,content:e.content,dueDate:(0,r.default)(e.dueDate).format("YYYY-MM-DD"),assignedUser:e.assignedUser?.fullName,item:e,actions:""}));return(0,t.jsx)(y.f,{children:(0,t.jsxs)(p.f,{expanded:k,onChange:_,sx:C,defaultExpanded:!0,children:[(0,t.jsx)(f.f,{expandIcon:(0,t.jsx)(A.f,{}),children:(0,t.jsx)(v.f,{variant:"h6",children:"Tasks"})}),(0,t.jsx)(h.f,{sx:{paddingTop:0},children:(0,t.jsxs)(j.f,{width:"100%",spacing:1,children:[(0,t.jsxs)(j.f,{width:"100%",direction:"row",justifyContent:"space-between",alignItems:"center",children:[(0,t.jsx)(v.f,{children:"Current task in progress"}),$&&(0,t.jsx)(I.f,{control:(0,t.jsx)(x.f,{color:"secondary",checked:J,onChange:e=>{e.stopPropagation(),V(e=>!e)}}),label:"My Tasks"})]}),(0,t.jsx)(j.f,{width:"100%",direction:"row",spacing:2,pb:1,sx:{overflowX:"scroll"},children:Y||G?(0,t.jsx)(j.f,{width:"100%",direction:"row",justifyContent:"center",children:(0,t.jsx)(b.f,{color:"secondary"})}):K.map(e=>(0,t.jsx)(R,{dueDate:e.dueDate,priority:e.priority,status:e.status,title:e.title,content:e.content,assigned:e.assignedUser,onView:t=>Q({id:e.id})}))}),B&&(0,t.jsx)(j.f,{direction:"row",justifyContent:"center",children:(0,t.jsx)(g.f,{variant:"contained",color:"secondary",onClick:e=>{e.preventDefault(),e.stopPropagation(),U.show({content:(0,t.jsx)(M.f,{jobId:n,customerId:o,supplierId:w,locationId:T,close:e=>{U.close(),Q({id:e})}}),title:"Create Task",xs3:"100vw",sm:"100vw",sm2:"80vw",sm3:"70vw",md2:"60vw",lg:"50vw",lg2:"40vw",keepPrevQueryOnOpen:!0})},children:"Add new task"})})]})})]})})}],510123)},265387,398038,e=>{"use strict";var t=e.i(391398),i=e.i(362537),r=e.i(98926),s=e.i(776204),a=e.i(511667),n=e.i(974261),o=e.i(422411),d=e.i(424894),l=e.i(428424),u=e.i(76381),c=e.i(813843),m=e.i(652148),p=e.i(588964),h=e.i(722394),f=e.i(962379),y=e.i(230512),g=e.i(594301),x=e.i(394989),b=e.i(941062);e.i(864980);var I=e.i(790388),j=e.i(856688),v=e.i(640859),A=e.i(191788),w=e.i(54100),T=e.i(21557),S=e.i(202711),C=e.i(280321),k=e.i(738251),$=e.i(341056),_=e.i(498681),R=e.i(620291),U=e.i(867586),q=e.i(593626),D=e.i(885549),L=e.i(116823),M=e.i(877602),N=e.i(271775),F=e.i(144634),P=e.i(441625);async function B(e,t,i,r){if(i.value&&i.formFields){var s;await e.mutate({mutation:P.O,variables:{formId:Number(i.value),userId:i.userId||r,submissionData:(e=>{if(e)return{...e}})(i.submissionData),formFields:(s=i.formFields)?Array.isArray(s)?s:[s]:[],entity:"Task",entityId:t}})}}e.i(604265);let E=A.default.memo(w.f);e.s(["f",0,e=>{let{jobId:w,customerId:P,supplierId:J,locationId:V,close:O}=e,{user:Y}=(0,g.f)(),H=(0,r.f)(),G=(0,_.f)(),z=G?.admin?.modules?.formBuilder||!1,W=(0,T.f)(),Q=(0,v.f)(),{createMediaInput:K,loadingAddMedia:X}=(0,j.t)("Task",Y.adminId,Y.id),{handleSubmit:Z,watch:ee,setValue:et,control:ei,errors:er,register:es,formState:ea,setError:en,clearErrors:eo}=(0,o.G)({defaultValues:{priority:"urgent",relatedLinks:[],customerAccount:null,assignedCustomer:null},resolver:(0,d.yupResolver)(b.f)}),ed=ee("customerAccount"),el=ee("relatedLinks"),eu=ee("attachments"),ec=ee("formSubmission"),em=ee("dueDate"),[ep,eh]=(0,A.useState)(!1),[ef,ey]=(0,A.useState)(!1),[eg,ex]=(0,A.useState)(""),[eb,eI]=(0,A.useState)(""),ej=(0,A.useRef)(eg);(0,A.useEffect)(()=>{ej.current=eg},[eg]);let ev=(0,N.f)(eg),eA=em&&ep?ev?(0,i.default)(em).format("YYYY-MM-DD-HH-mm"):(0,i.default)(em).format("YYYY-MM-DD"):null;(0,A.useEffect)(()=>{P&&et("customerAccount",{value:P,label:""},{shouldDirty:!1})},[P,et]),(0,A.useEffect)(()=>{if(!ep||!em)return;let e=(0,F.v)(em,ej.current,{syncStartToDueDate:!0});e.rruleString&&(ex(e.rruleString),eI(e.rruleText))},[eA,ep,ev,em]);let[ew,{isLoading:eT}]=(0,a.f)("/task",{queryKey:"create-task-rest",method:"POST",baseUrl:n.M,onError:e=>{W.show({content:e.message||M.G,severity:"error"})}}),[eS,{loading:eC}]=(0,s.f)(y.A,{refetchQueries:["GetTasksTable"],onError:()=>{W.show({content:"Failed to create task",severity:"error"})}}),ek=(0,A.useCallback)(e=>{et("content",e.textContent),et("editorState",e.json)},[et]),e$=(0,A.useCallback)((e,t)=>{ex(e),eI(t)},[]),e_=async e=>{let t;if(ep){if(!e.dueDate)return void W.show({content:"Set a due date before enabling recurrence.",severity:"error"});if(ef)return void W.show({content:"Check the recurrence end date.",severity:"error"});if(!eg)return void W.show({content:M.G,severity:"error"})}let i=await K(e.attachments),r=(0,S.f)(e.relatedLinks),s=(0,C.n)(e.relatedLinks),a=(0,C.U)(e.relatedLinks),n=(0,D.D)(e,P||r),o={status:l.k.NEW,priority:e.priority,relatedLinks:e.relatedLinks,title:e.title,content:e.content,editorState:e.editorState,dueDate:e.dueDate,adminId:Y.adminId,userId:Y.id,assignedAccountId:(0,D.E)(e,Y.adminId),assignedUserId:(0,D.w)(e),jobId:w,customerId:n,supplierId:J||s,locationId:V||a},d=ec?.value&&ec?.formFields?{formId:Number(ec.value),userId:ec.userId||Y.id,formFields:Array.isArray(ec.formFields)?ec.formFields:[ec.formFields],submissionData:ec.submissionData??null}:void 0,u=!1;if(ep&&eg){u=!0;let e=await ew({body:{...o,recurrence_rule:eg,recurrence_description:eb,...d?{form:d}:{}}});if(!(t=e?.id))return;await H.refetchQueries({include:["GetTasksTable","GetCustomerTasksTable"]})}else{let{data:e}=await eS({variables:{objects:[o]}});if(!e||!e.insert_Task?.returning?.[0]?.id)return;t=e.insert_Task.returning[0].id}if(!t)return;let c=!0,m=(0,j.w)(i);if(m.length>0)try{await Q({entity:"Task",entityId:t,files:m})}catch{c=!1,W.show({content:"Task created but its files could not be attached.",severity:"warning",color:"info"})}if(!u&&ec?.value&&ec?.formFields)try{await B(H,t,ec,Y.id)}catch{c=!1,W.show({content:"Task created but the form could not be linked.",severity:"warning",color:"info"})}c&&W.show({content:"Task created successfully",severity:"success"}),O?.(t)};return eC||eT||X?(0,t.jsx)(c.f,{width:"100%",direction:"column",justifyContent:"center",alignItems:"center",children:(0,t.jsx)(u.f,{color:"secondary"})}):(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:Z(e_),children:(0,t.jsxs)(c.f,{direction:"column",spacing:3,children:[(0,t.jsx)(o.e,{control:ei,name:"title",render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(m.f,{variant:"standard",color:"secondary",label:"Title",value:i,onChange:r,error:!!er.title,helperText:er.title?.message})}}),(0,t.jsx)(E,{handleChange:ek}),(0,t.jsx)(o.e,{control:ei,name:"priority",render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(p.f,{label:"Priority:",labelLeft:!0,stackProps:{direction:"row",flexWrap:"wrap"},options:l.s,value:i,onChange:r,error:er.priority,helperText:er.priority?.message})}}),(0,t.jsx)(o.e,{control:ei,name:"dueDate",defaultValue:null,render:e=>{let{value:r,onChange:s}=e;return ev?(0,t.jsx)(f.f,{label:"Due date",format:"Do MMM YYYY HH:mm",ampm:!1,minutesStep:15,minDateTime:(0,i.default)(),value:r?(0,i.default)(r):null,onChange:e=>{s(e&&(0,i.default)(e).isValid()?(0,i.default)(e).toDate():null)},slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary",error:!!er.dueDate,helperText:er.dueDate?.message}}}):(0,t.jsx)(h.f,{label:"Due date",format:"Do MMM YYYY",minDate:(0,i.default)().startOf("day"),value:r?(0,i.default)(r):null,onChange:e=>{let t=(0,F.p)(e);s(t?t.toDate():null)},slotProps:{textField:{fullWidth:!0,variant:"standard",color:"secondary",error:!!er.dueDate,helperText:er.dueDate?.message}}})}}),(0,t.jsx)(o.e,{name:"assignedUser",control:ei,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(R.f,{value:i,onChange:r,error:!!er.assignedUser,helperText:er.assignedUser?.value?.message})}}),(0,t.jsx)(o.e,{name:"customerAccount",control:ei,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(U.f,{value:i,onChange:e=>{r(e),et("assignedCustomer",null)},error:!!er.customerAccount,helperText:er.customerAccount?.message})}}),(0,t.jsx)(o.e,{name:"assignedCustomer",control:ei,defaultValue:null,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)(q.f,{customerAccountId:ed?.value??null,value:i,onChange:r,error:!!er.assignedCustomer,helperText:er.assignedCustomer?.message})}}),(0,t.jsx)(x.f,{values:el,setValue:et,name:"relatedLinks"}),(0,t.jsx)(L.f,{dueDate:em?(0,i.default)(em):null,frequency:eg,onRecurrenceEnabledChange:eh,onFrequencyChange:e$,onFrequencyErrorChange:ey,setValue:et}),(0,t.jsx)(I.f,{values:eu,setValue:et}),(0,t.jsx)(o.e,{name:"content",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),(0,t.jsx)(o.e,{name:"editorState",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),(0,t.jsx)(o.e,{name:"relatedLinks",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),(0,t.jsx)(o.e,{name:"attachments",control:ei,render:e=>{let{value:i,onChange:r}=e;return(0,t.jsx)("input",{value:i,onChange:r,type:"hidden"})}}),z&&(0,t.jsx)(k.f,{children:(0,t.jsx)($.f,{control:ei,errors:er,register:es,setValue:et,formState:ea,setError:en,clearErrors:eo,hasPreview:!0,entity:"Task",entityId:null})})]})})}],265387);var J=e.i(203828);e.s(["f",0,function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"id",{query:i}=(0,J.useRouter)(),r=(0,A.useRef)(!1);return(0,A.useEffect)(()=>{let s=i[t],a=Number(s);r.current||!s||isNaN(a)||e({id:a}),r.current=!0},[e,i,t]),{open:(0,A.useCallback)(t=>{let{id:i}=t;e({id:i})},[e])}}],398038)},520561,e=>{"use strict";var t=e.i(209906);let i=async(e,i,r)=>{let s=null,a=null,n=null,o=null,d=[];return r&&"supplier"!==r||d.push(e.mutate({mutation:t.T,variables:{jobId:i,invoiceType:"supplier"}}).then(e=>{s=e?.data?.calculateJobFinance?.data?.persistentData||null}).catch(e=>{n=e})),r&&"supplier"===r||d.push(e.mutate({mutation:t.T,variables:{jobId:i,invoiceType:"customerVat"}}).then(e=>{a=e?.data?.calculateJobFinance?.data?.persistentData||null}).catch(e=>{o=e})),await Promise.all(d),{financeSupplier:s,financeCustomer:a,supplierError:n,customerError:o}},r=async e=>{let{client:i,customerId:r,scheduleId:s,locationId:a,skipErrors:n=!1}=e;return i.mutate({mutation:t.T,variables:{customerId:r,scheduleId:s,locationId:a,skipErrors:n}})};e.s(["L",0,r,"f",0,i])},63886,e=>{"use strict";e.s(["f",()=>I],63886);var t=e.i(391398),i=e.i(871931),r=e.i(760981),s=e.i(302966),a=e.i(482384),n=e.i(795617),o=e.i(362407),d=e.i(411331),l=e.i(280445),u=e.i(760814),c=e.i(489129);let m=e=>{let{propertyId:i,propertyName:r}=e,s=(0,d.f)();return(0,t.jsx)(p,{onClick:()=>{s.show({title:"Property information",content:(0,t.jsx)(c.f,{propertyId:i,toggleShow:s.close})})},children:r})},p=u.U.a.withConfig({displayName:"property-link__StyledLink",componentId:"sc-d818312b-0"})`
  cursor: pointer;
  text-decoration: none;
`;var h=e.i(115871),f=e.i(747112),y=e.i(813843),g=e.i(740790),x=e.i(773831),b=e.i(376733);let I=e=>{let{access:i,address:a,edit:l=!1,entity:u,entityId:c,id:p,name:I,refetch:A,showMap:w=!1,showLink:T=!0,title:S="Address",type:C}=e,k=(0,d.f)(),$=e=>{e&&A&&A()},_=(0,n.D)(a);return(0,t.jsxs)(v,{defaultExpanded:!0,children:[(0,t.jsx)(s.f,{expandIcon:(0,t.jsx)(f.f,{}),children:(0,t.jsxs)(y.f,{direction:"row",alignItems:"center",spacing:1,children:[(0,t.jsx)(h.f,{typography:"h6",children:S}),l&&(0,t.jsx)(x.f,{onClick:e=>{e.stopPropagation(),k.show({content:(0,t.jsx)(o.f,{entity:u,entityId:c,id:p,onSubmit:$,addressId:a.id,type:C}),submit:!1,title:"Manage addresses"})},size:"small",children:(0,t.jsx)(b.default,{sx:{height:"17px",width:"17px"}})})]})}),(0,t.jsx)(r.f,{sx:{pt:0},children:(0,t.jsxs)(g.f,{container:!0,children:[(0,t.jsxs)(g.f,{item:!0,xs:6,children:[I&&(0,t.jsxs)(y.f,{mb:1,children:[(0,t.jsx)(h.f,{color:"text.secondary",children:"Property"}),(0,t.jsx)(h.f,{variant:"body2",children:T?(0,t.jsx)(m,{propertyId:c,propertyName:I}):I})]}),"invoice"===C&&a.invoicingEntity&&(0,t.jsxs)(y.f,{mb:1,children:[(0,t.jsx)(h.f,{color:"text.secondary",children:"Invoicing Entity"}),(0,t.jsx)(h.f,{variant:"body2",children:a.invoicingEntity})]}),a.name&&"invoice"!==C&&(0,t.jsxs)(y.f,{mb:1,children:[(0,t.jsx)(h.f,{color:"text.secondary",children:"Name"}),(0,t.jsx)(h.f,{variant:"body2",children:a.name})]}),(0,t.jsx)(h.f,{color:"text.secondary",children:"Address"}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:a.addressLine1}),a.addressLine2&&(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:a.addressLine2}),a.addressLine3&&(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:a.addressLine3}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:a.city}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:a.postCode}),(0,t.jsx)(h.f,{variant:"body2",sx:{mb:.5},children:a.county}),i&&(0,t.jsxs)(y.f,{spacing:.5,children:[(0,t.jsx)(h.f,{variant:"subtitle2",children:"Access"}),(0,t.jsx)(h.f,{variant:"body2",children:i})]})]}),(0,t.jsx)(g.f,{item:!0,xs:6,children:w&&(0,t.jsx)(j,{center:_,location:_,markers:[_],style:{width:"100%",height:"auto"}})})]})})]})},j=(0,l.f)(a.f)(e=>{let{theme:t}=e;return{display:"block",maxWidth:"250px",width:"100%",height:"auto",marginLeft:"4px",border:`1px solid ${t.palette.secondary.main}`,borderRadius:"10px"}}),v=(0,l.f)(i.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`},785744,581384,e=>{"use strict";e.s(["f",0,20],581384);let t=e=>{if(null==e||"string"==typeof e&&""===e.trim())return null;let t="string"==typeof e?Number(e):e;return"number"!=typeof t||!Number.isFinite(t)||t<0||t>100?null:t};e.s(["u",0,e=>{if(e.jobCustomVat?.enabled){let i=t(e.jobCustomVat.rate);if(null!==i)return i}let i=t(e.customerDefaultVatRate);return null!==i?i:20},"H",0,t],785744)},995070,e=>{"use strict";e.s(["i",0,"VAT rate must be between 0 and 100, to a maximum of 2 decimal places.","r",0,"Enter a VAT rate.","b",0,e=>{if(null==e||Number.isNaN(e))return!0;let t=100*e;return Math.abs(t-Math.round(t))<=1e-9*Math.max(1,Math.abs(t))},"H",0,e=>{let{value:t,validity:i}=e.target;return i.badInput?0/0:""===t?null:Number(t)}])},489129,e=>{"use strict";e.s(["f",()=>p]);var t=e.i(391398),i=e.i(191788),r=e.i(432171),s=e.i(203828),a=e.i(553875),n=e.i(76381),o=e.i(436703),d=e.i(847474),l=e.i(946894),u=e.i(443919),c=e.i(757157),m=e.i(63886);let p=e=>{let{propertyId:p,toggleShow:h}=e,f=(0,s.useRouter)();(0,i.useEffect)(()=>{let e=()=>{h()};return f.events.on("routeChangeComplete",e),()=>{f.events.off("routeChangeComplete",e)}},[f.events,h]);let{loading:y,data:{location:g}={location:null}}=(0,r.t)(l.f,{variables:{id:p}}),x=(0,i.useMemo)(()=>g?.customer.find(e=>"primary"===e.linkType)?.account,[g]),b=(0,d.w)(g,"registered"),I=(0,d.w)(g,"invoice"),j=(0,i.useMemo)(()=>({accountName:x?.name,country:b?.address?.country?.name,createdAt:g?.createdAt,fullName:g?.user?.fullName,phone:g?.user?.phone}),[x?.name,g,b]);return y?(0,t.jsx)(a.f,{sx:{zIndex:1e5},open:!0,children:(0,t.jsx)(n.f,{color:"secondary"})}):g?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u.f,{avatar:(0,o.f)(x?.media),editable:!1,entity:{id:g.id,description:x?.name,name:g.name},entityName:"Location",linkTitleTo:`/dashboard/properties/view?id=${g.id}`}),(0,t.jsx)(c.f,{contactUser:j}),b&&(0,t.jsx)(m.f,{address:b.address,edit:!1,entity:"Location",entityId:g.id,id:b.id,showMap:!0,title:"Address",type:"registered"}),I&&(0,t.jsx)(m.f,{address:I.address,edit:!1,entity:"Location",entityId:g.id,id:I.id,title:"Invoice address",type:"invoice"})]}):null}},946894,757157,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetProperty($id: Int!) {
    location: Location_by_pk(id: $id) {
      id
      createdAt
      name
      addresses: Addresses(order_by: { id: asc }, where: { entity: { _eq: "Location" } }) {
        id
        registered
        invoice
        address: Address {
          id
          name
          addressLine1
          addressLine2
          addressLine3
          city
          county
          geo
          postCode
          country: Country {
            id
            name
            code
          }
        }
      }
      customer: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
        linkType
        account: Account {
          id
          name
          media: Media {
            id
            medium: Medium {
              id
              category
              filename
              meta
            }
          }
        }
      }
      user: User {
        id
        fullName
        phone
      }
    }
  }
`;e.s(["f",0,i],946894);var r=e.i(391398),s=e.i(871931),a=e.i(760981),n=e.i(302966),o=e.i(280445),d=e.i(115871),l=e.i(747112),u=e.i(813843),c=e.i(740790),m=e.i(65295);let p=(0,o.f)(s.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;e.s(["f",0,e=>{let{contactUser:t}=e;return(0,r.jsxs)(p,{defaultExpanded:!0,children:[(0,r.jsx)(n.f,{expandIcon:(0,r.jsx)(l.f,{}),children:(0,r.jsx)(u.f,{direction:"row",alignItems:"center",spacing:1,children:(0,r.jsx)(d.f,{typography:"h6",children:"Contact"})})}),(0,r.jsx)(a.f,{sx:{pt:0},children:(0,r.jsxs)(c.f,{container:!0,spacing:1,children:[(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Account"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.accountName||"Not Specified"})]}),(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Name"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.fullName||"Not Specified"})]}),(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Position"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.position||"Not Specified"})]}),(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Phone number"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.phone||"Not Specified"})]}),(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Country"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.country||"Not Specified"})]}),(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Date added"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.createdAt?(0,m.f)(t?.createdAt):"Not Specified"})]}),(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Permits required"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.permitsRequired?"Yes":"No"})]}),t?.xeroContactId&&(0,r.jsxs)(c.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(d.f,{color:"text.secondary",children:"Xero contact ID"}),(0,r.jsx)(d.f,{color:"text.primary",children:t?.xeroContactId})]})]})})]})}],757157)}]);