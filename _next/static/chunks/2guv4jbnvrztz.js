(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,358369,e=>{"use strict";e.s(["d",0,[{id:"time-materials",label:"Time & Materials",value:"time-materials"},{id:"fixed",label:"Fixed",value:"fixed"}],"v",0,[{id:"complete",label:"Job complete",value:"complete"},{id:"completeCertificate",label:"Job complete, certificate to follow",value:"completeCertificate"},{id:"returnVisit",label:"Return visit required",value:"returnVisit"},{id:"returnVisitByAnother",label:"Visit required by another supplier",value:"returnVisitByAnother"},{id:"couldNotDo",label:"Could not do",value:"couldNotDo"}],"z",0,[{id:"at",label:"At",value:"at"},{id:"between",label:"Between",value:"between"}]])},100576,e=>{"use strict";let t=[{op:"is_empty",label:"is empty",input:"none"},{op:"is_not_empty",label:"is not empty",input:"none"},{op:"contains",label:"contains",input:"text"},{op:"is_exactly",label:"is exactly",input:"text"},{op:"starts_with",label:"starts with",input:"text"}],i=[{op:"is_empty",label:"is empty",input:"none"},{op:"is_not_empty",label:"is not empty",input:"none"},{op:"equals",label:"equals",input:"number"},{op:"greater_than",label:"greater than",input:"number"},{op:"less_than",label:"less than",input:"number"},{op:"between",label:"between",input:"numberRange"}],o=[{op:"is_checked",label:"is checked",input:"none"},{op:"is_not_checked",label:"is not checked",input:"none"}],a={short_text:t,long_text:t,link:t,number:i,currency:i,range:i,date:[{op:"before",label:"before",input:"date"},{op:"after",label:"after",input:"date"},{op:"between",label:"between",input:"dateRange"},{op:"in_next_30_days",label:"in next 30 days",input:"none"}],dropdown:[{op:"is",label:"is",input:"optionSingle"},{op:"is_not",label:"is not",input:"optionSingle"},{op:"is_one_of",label:"is one of",input:"optionMulti"}],radio:[{op:"is",label:"is",input:"optionSingle"},{op:"is_not",label:"is not",input:"optionSingle"}],checkboxes:o,multi_select:o},n=e=>e?a[e]??[]:[],r=new Set(["is_empty","is_not_empty","in_next_30_days","is_checked","is_not_checked"]),s=e=>Array.isArray(e)?e.length>0:null!=e&&""!==e;e.s(["I",0,a,"_",0,e=>Object.values(e).filter(e=>e.active).length,"e",0,(e,t)=>n(e).find(e=>e.op===t),"p",0,n,"f",0,e=>Object.entries(e).filter(e=>{let[,t]=e;return t.active&&(r.has(t.op)||("between"===t.op?s(t.value)&&s(t.value2):s(t.value)))}).map(e=>{let[t,i]=e,o=Number(t);return"between"===i.op?{definitionId:o,op:i.op,value:[i.value,i.value2]}:{definitionId:o,op:i.op,value:i.value}})])},413696,e=>{"use strict";var t=e.i(234383),i=e.i(190871);let o=async(e,o,a)=>{try{await (0,i.k)(e.query({query:t.m,variables:{id:a}}).then(e=>{let{data:{quote:t}}=e;return t?.quoteNumber?{type:"quote",number:t.quoteNumber,id:t.id}:null}))}catch(e){o.show({content:"Error downloading job quote",severity:"error"})}};e.s(["f",0,o])},675112,478940,77280,e=>{"use strict";let t={jobNumber:"Job ID",jobType:"Job type",customerName:"Customer",supplierName:"Supplier",locationName:"Location",jobStatus:"Status",jobTotal:"Job total",supplierAmount:"Supplier total",jobServiceName:"Service line",jobDate:"Job date",jobTravelTime:"Travel time (minutes)",jobDescription:"Job description",jobTags:"Tags",invoiceNumber:"Invoice number",accountName:"Account name",numberOfJobs:"Number of jobs",numberOfQuotes:"Number of quotes",numberOfInvoices:"Number of invoices",numberOfLocations:"Number of locations",numberOfUsers:"Number of users",totalSpend:"Total spend",totalRevenues:"Total revenues",dateAccountCreated:"Date account created",coverageAreas:"Coverage areas",operatingAddress:"Operating address",registeredAddress:"Registered address",invoiceAddress:"Invoice address",assetName:"Asset name",sublocationName:"Sublocation",customerManagerFullName:"Account Manager",model:"Model",serialNumber:"Serial number",categoryName:"Category",datePutInService:"Date put in service",initialCost:"Initial cost",estimatedAnnualMaintenance:"Estimated annual maintenance",estimatedEndDate:"Estimated end date",residualValue:"Residual value",purchaseDate:"Purchase date",warrantyExpiry:"Warranty expiry",type:"Type",nextJobDate:"Next job date",lastJobDate:"Last job date"};e.s(["f",0,t],478940);let i=(e,i)=>({value:e,label:t[e],width:i}),o={workOrdersAndQuotes:[i("jobNumber",130),i("jobType",100),i("customerName",100),i("supplierName",100),i("locationName",100),i("jobStatus",100),i("jobTotal",100),i("supplierAmount",100),i("jobServiceName",100),i("jobDate",100),i("jobTravelTime",140),i("jobDescription",100),i("jobTags",180)],invoices:[i("invoiceNumber",100),i("jobNumber",100),i("jobType",100),i("customerName",100),i("supplierName",100),i("locationName",100),i("jobStatus",100),i("jobTotal",100),i("supplierAmount",100),i("jobServiceName",100),i("jobDate",100),i("jobTravelTime",140),i("jobDescription",100),i("jobTags",180)],customersAndSuppliers:[i("accountName",100),i("numberOfJobs",100),i("numberOfQuotes",100),i("numberOfInvoices",100),i("numberOfLocations",100),i("numberOfUsers",100),i("totalSpend",100),i("totalRevenues",100),i("dateAccountCreated",100),i("coverageAreas",100),i("operatingAddress",100),i("registeredAddress",100),i("invoiceAddress",100)],assets:[i("assetName",150),i("locationName",150),i("sublocationName",150),i("customerName",150),i("customerManagerFullName",150),i("model",100),i("serialNumber",100),i("categoryName",100),i("datePutInService",100),i("initialCost",100),i("estimatedAnnualMaintenance",100),i("estimatedEndDate",100),i("residualValue",100),i("purchaseDate",100),i("warrantyExpiry",100),i("type",100),i("nextJobDate",100),i("lastJobDate",100)]};e.s(["A",0,o,"k",0,e=>o[e]??[]],675112);var a=e.i(191788),n=e.i(185242);let r="saved-reports";e.s(["m",0,r,"K",0,function(){let{skip:e=!1,onError:t}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{data:i,isLoading:o,refetch:s}=(0,n.f)("/data/reports/saved",{queryKey:r,skip:e,onError:t});return{savedReports:(0,a.useMemo)(()=>i?{account:{dataReports:i.reports}}:void 0,[i]),loading:o,refetch:s}}],77280)},442600,936509,76698,e=>{"use strict";var t=e.i(159080);let i=t.f`
  query GetJobForAddInvoiceForm($jobId: Int!) {
    job: Job_by_pk(id: $jobId) {
      id
      locationId
      customerId
      supplierId
      reverseCharge
      cisPercentage
      customerReverseCharge
      customerCisPercentage
      customerCustomVat: meta(path: "customerCustomVat")
      supplier: Supplier {
        reverseCharge
        cisStatus
        vatId
      }
      customer: Customer {
        id
        vatId
        reverseCharge
        cisPercentage
        defaultVatRate
        meta
      }
      relatedCustomers: JobRelatedCustomers {
        accountId
        account: Account {
          id
          defaultVatRate
        }
      }
      admin: Admin {
        meta
      }
    }
  }
`;e.s(["f",0,i],936509);let o=t.f`
  query getInvoiceForPdf($id: Int!) {
    invoice: Invoice_by_pk(id: $id) {
      id
      entityId
      invoiceType
      accountEntry: AccountEntry {
        id
        type
        invoiceNumber
      }
      amountPaid: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "PaymentReceipt" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      amountDeducted: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "CreditNote" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      reconciledAmount: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
    }
  }
`,a=t.f`
  query getInvoiceForPdfByTypes($jobId: Int!, $invoiceTypes: [String!]!) {
    invoices: Invoice(
      where: {
        entityId: { _eq: $jobId }
        entity: { _eq: "Job" }
        invoiceType: { _in: $invoiceTypes }
      }
      order_by: { createdAt: desc }
    ) {
      id
      invoiceType
      accountEntry: AccountEntry {
        id
        type
        invoiceNumber
      }
      amountPaid: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "PaymentReceipt" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      amountDeducted: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "CreditNote" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      reconciledAmount: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
    }
  }
`,n=t.f`
  query getInvoiceForPdfByType($jobId: Int!, $invoiceType: String!) {
    invoices: Invoice(
      where: {
        entityId: { _eq: $jobId }
        entity: { _eq: "Job" }
        invoiceType: { _eq: $invoiceType }
      }
      order_by: { createdAt: desc }
    ) {
      id
      invoiceType
      accountEntry: AccountEntry {
        id
        type
        invoiceNumber
      }
      amountPaid: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "PaymentReceipt" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      amountDeducted: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate(
          where: { creditEntity: { _eq: "CreditNote" } }
        ) {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
      reconciledAmount: AccountEntry {
        reconciliations: InvoiceReconciliations_aggregate {
          aggregate {
            sum {
              amount
            }
          }
        }
      }
    }
  }
`;e.s(["U",0,o,"I",0,n,"g",0,a],76698),e.s([],442600)},48534,e=>{"use strict";e.i(350461);var t=e.i(911383);let i={content:"Job report custom fields could not be loaded",severity:"warning"},o={content:"Some photos could not be added to the job report",severity:"warning"},a=async e=>{let{jobId:a,showSnackbar:n}=e,r=await (0,t.g)("/pdf/job-report/create",{job:{id:a}},{timeoutMs:18e4}),s=`https://cleverly-staging-media.s3.eu-west-2.amazonaws.com/${r.key}`;return r.customFieldsLeftOut&&n(i),(0,t.G)(r)&&n(o),{blob:r,link:s}};e.s(["u",0,i,"q",0,{content:"Error downloading job report",severity:"error"},"a",0,o,"k",0,a])},234383,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`,o=t.f`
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
`,a=t.f`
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
`,n=t.f`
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
`,r=t.f`
  query GetQuoteNumber($id: Int!) {
    quote: SupplierQuote_by_pk(id: $id) {
      id
      quoteNumber
    }
  }
`;e.s(["w",0,o,"J",0,a,"E",0,n,"m",0,r])},858564,(e,t,i)=>{"use strict";var o=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var a=o(e.r(421506)),n=e.r(391398);i.default=(0,a.default)([(0,n.jsx)("path",{d:"M5 5h2v3h10V5h2v5h2V5c0-1.1-.9-2-2-2h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h5v-2H5zm7-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1"},"0"),(0,n.jsx)("path",{d:"M20.3 18.9c.4-.7.7-1.5.7-2.4 0-2.5-2-4.5-4.5-4.5S12 14 12 16.5s2 4.5 4.5 4.5c.9 0 1.7-.3 2.4-.7l2.7 2.7 1.4-1.4zm-3.8.1c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5"},"1")],"ContentPasteSearchOutlined")},246896,680596,751107,e=>{"use strict";var t=e.i(382161);e.s(["f",()=>t.f],246896);var i=e.i(77052);e.s(["f",()=>i.f],680596);var o=e.i(185758);e.s(["f",()=>o.f],751107)}]);