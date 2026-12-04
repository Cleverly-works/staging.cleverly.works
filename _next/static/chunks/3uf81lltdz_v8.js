(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,795640,t=>{t.v(e=>Promise.all(["static/chunks/2_orui8n79wed.js"].map(e=>t.l(e))).then(()=>e(594366)))},955811,t=>{"use strict";var e=t.i(159080);t.i(865568);let o=e.f`
  query GetTaxonomy($id: Int!) {
    taxonomy: Taxonomy_by_pk(id: $id) {
      id
      name
      type
      status
      parentId
      createdAt
      meta
    }
  }
`,n=e.f`
  query GeTaxonomyWithEntities($type: String!, $entity: String!, $entityId: Int!) {
    questions: Taxonomy(where: { type: { _eq: $type } }) {
      id
      meta: clientMeta
      name
      status
      taxonomy_entity: Taxonomy_Entities(
        where: { entityId: { _eq: $entityId }, entity: { _eq: $entity } }
      ) {
        comments
      }
    }
  }
`;e.f`
  query GetSlasForTemplate($where: SLA_bool_exp, $limit: Int, $offset: Int) {
    slas: SLA(where: $where, order_by: { name: asc }, limit: $limit, offset: $offset) {
      id
      label: name
      subtype
      notes
      onSite
      onSiteUnit
      quoteReturned
      quoteReturnedUnit
    }
  }
`,t.s(["v",0,o,"o",0,n])},450340,t=>{"use strict";var e=t.i(159080);let o=e.f`
  query GetPostcodeAreas(
    $countryId: Int
    $limit: Int
    $offset: Int
    $q: String
    $order: [PostcodeArea_order_by!]
  ) {
    postcodeAreas: PostcodeArea(
      limit: $limit
      offset: $offset
      where: { countryId: { _eq: $countryId }, name: { _ilike: $q } }
      order_by: $order
    ) {
      id
      area
      name
      status
      country: Country {
        id
        name
        code
      }
    }
    meta: PostcodeArea_aggregate(where: { countryId: { _eq: $countryId }, name: { _ilike: $q } }) {
      aggregate {
        totalCount: count
      }
    }
  }
`,n=e.f`
  query GetPostcodeArea($id: Int!) {
    postcodeArea: PostcodeArea_by_pk(id: $id) {
      id
      area
      name
      status
      country: Country {
        id
        name
        code
      }
    }
  }
`,i=e.f`
  mutation InsertPostCodeArea($objects: [PostcodeArea_Entity_insert_input!]!) {
    insert_PostcodeArea_Entity(
      objects: $objects
      on_conflict: {
        constraint: PostcodeArea_Entity_postcodeAreaId_entityId_entity_key
        update_columns: status
      }
    ) {
      returning {
        id
        status
      }
    }
  }
`,s=e.f`
  mutation UpdateEntityAssign($id: Int!, $changes: PostcodeArea_Entity_set_input) {
    update_PostcodeArea_Entity_by_pk(pk_columns: { id: $id }, _set: $changes) {
      id
      status
    }
  }
`;t.s(["G",0,n,"y",0,o,"R",0,i,"Z",0,s])}]);