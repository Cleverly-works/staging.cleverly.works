(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98395,(e,t,i)=>{let r="/dashboard/tenant/view";(window.__NEXT_P=window.__NEXT_P||[]).push([r,()=>e.r(469106)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([r])})},482384,e=>{"use strict";var t=e.i(391398),i=e.i(974261),r=e.i(191788);class n{apiKey=i.e.map||"";channel;center;client;format;language;location;maptype;markers;paths;region;rootURL;scale;signature;size;style;visible;zoom;constructor({center:e,channel:t,client:i,format:r="png",language:n,location:s="",maptype:a="roadmap",markers:o=[],paths:l=[],region:d,rootURL:c="https://maps.googleapis.com/maps/api/staticmap",scale:u=1,signature:h,size:f="400x400",style:p,visible:m,zoom:x=15}){this.channel=t,this.center=e,this.client=i,this.format=r,this.language=n,this.location=s,this.maptype=a,this.markers=o,this.paths=l,this.region=d,this.rootURL=c,this.scale=u,this.signature=h,this.size=f,this.style=p,this.visible=m,this.zoom=x}urlBuilder(e,t,i){return t?"object"==typeof t?`${e}${i}${JSON.stringify(t)}`:`${e}${i}${t}`:null}renderBaseMap(){let e=[];e.push(this.urlBuilder("key",this.apiKey,"=")),e.push(this.urlBuilder("center",this.center,"=")),e.push(this.urlBuilder("channel",this.channel,"=")),e.push(this.urlBuilder("client",this.client,"=")),e.push(this.urlBuilder("format",this.format,"=")),e.push(this.urlBuilder("language",this.language,"=")),e.push(this.urlBuilder("maptype",this.maptype,"=")),e.push(this.urlBuilder("region",this.region,"=")),e.push(this.urlBuilder("scale",this.scale,"=")),e.push(this.urlBuilder("signature",this.signature,"=")),e.push(this.urlBuilder("size",this.size,"=")),e.push(this.urlBuilder("style",this.style,"=")),e.push(this.urlBuilder("visible",this.visible,"=")),e.push(this.urlBuilder("zoom",this.zoom,"="));let t=e.filter(e=>e).join("&");return`${this.rootURL}?${t}`}locationBuilder(e){let t=[];if(Array.isArray(e)){let i=e.map(e=>this.locationBuilder(e));t.push(...i)}return("string"==typeof e||"number"==typeof e)&&t.push(encodeURI(String(e))),"object"==typeof e&&"lat"in e&&"lng"in e&&t.push(`${e.lat},${e.lng}`),t.join("%7C")}renderPath(e){let t=[];if(e.circle){var i;let r=(i=e.circle.latitude,function(e,t,i){let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:8,n=Math.PI,s="",a=e*n/180,o=t*n/180,l=i/1e3/6371;for(let e=0;e<=360;e+=r){let t=e*n/180,i=Math.asin(Math.sin(a)*Math.cos(l)+Math.cos(a)*Math.sin(l)*Math.cos(t)),r=(o+Math.atan2(Math.sin(t)*Math.sin(l)*Math.cos(a),Math.cos(l)-Math.sin(a)*Math.sin(i)))*180/n;s+=function e(t){let i=[];if(Array.isArray(t)){let r=t.map(t=>e(t));i.push(...r)}return("string"==typeof t||"number"==typeof t)&&i.push(String(t)),"object"==typeof t&&"lat"in t&&"lng"in t&&i.push(`${t.lat},${t.lng}`),i.join("%7C")}(180*i/n+","+r)}return encodeURI(s)}(i,e.circle.longitude,e.circle.radius));t.push(this.urlBuilder("",this.locationBuilder(`${r}`),""))}t.push(this.urlBuilder("color",e.color,":")),t.push(this.urlBuilder("weight",e.weight,":")),t.push(this.urlBuilder("fillcolor",e.fillcolor,":")),t.push(this.urlBuilder("geodesic",e.geodesic,":")),e.points&&t.push(this.urlBuilder("",this.locationBuilder(e.points),""));let r=t.filter(e=>e).join("%7C");return`path=${r}`}renderParts(){return this.paths.map(e=>this.renderPath(e))}renderMarkers(){let{markers:e,locationBuilder:t,location:i}=this;return(e.length?e.map(e=>{let i="markers=";switch(typeof e){case"string":i+=t.call(this,e);break;case"object":{let{colour:r,label:n,location:s}=e;i+=(r?`color:${r}|`:"")+(n?`label:${n}|`:"")+(s&&`${t.call(this,s)}|`)}}return i}):[`markers=${t.call(this,i)}`]).join("&")}generateUrl(){let e=this.renderParts()||[],t=this.renderBaseMap(),i=this.renderMarkers();return`${t}&${e}&${i}`}}e.s(["f",0,e=>{let{center:i,channel:s,className:a,client:o,container:l="img",format:d="png",language:c,location:u,maptype:h="roadmap",markers:f,paths:p,region:m,scale:x=1,signature:y,size:j="400x400",style:g,styleMap:b,visible:v,zoom:I=15}=e,[k,N]=j?j.split("x"):["400","400"],[w,A]=(0,r.useState)("");return(0,r.useEffect)(()=>{A(new n({center:i,channel:s,client:o,format:d,language:c,location:u,maptype:h,markers:f,paths:p,region:m,scale:x,signature:y,size:j,style:b,visible:v,zoom:I}).generateUrl())},[i,s,o,d,c,u,h,f,p,m,x,y,j,b,v,I]),(0,t.jsx)(l,{className:a,width:k,height:N,src:w,style:g,alt:"map"})}])},170398,e=>{"use strict";var t=e.i(391398),i=e.i(813843),r=e.i(115871),n=e.i(191788),s=e.i(280445),a=e.i(64134),o=e.i(39345),l=e.i(451221);let d=(0,s.f)("div")`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: 1rem;
`,c=(0,s.f)("div")`
  display: flex;
  align-items: center;
`,u=(0,s.f)("span")`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${e=>{let{active:t}=e;return t?"#333":"transparent"}};
  border: 1px solid #333;
  margin: 0 4px;
  display: inline-block;
`;e.s(["f",0,e=>{let{contactUsers:s}=e,[h,f]=(0,n.useState)(0),p=s.length,m=(0,l.f)(),x=(0,n.useMemo)(()=>s[h],[s,h]);return 0===p?null:(0,t.jsxs)("div",{children:[(0,t.jsxs)(i.f,{children:[(0,t.jsx)(r.f,{color:"text.primary",children:"Name"}),(0,t.jsxs)(r.f,{color:"text.primary",children:[x?.user?.nameFirst," ",x?.user?.nameLast]}),(0,t.jsx)(r.f,{color:"text.primary",children:"Phone"}),(0,t.jsx)(r.f,{color:"text.primary",children:x?.user?.phone}),(0,t.jsx)(r.f,{color:"text.primary",children:"Email"}),(0,t.jsx)(r.f,{color:"text.primary",children:x?.user?.email})]}),p>1&&(0,t.jsxs)(d,{children:[(0,t.jsx)(a.default,{onClick:()=>{f(e=>0===e?p-1:e-1)},sx:{color:m.palette.text.primary,cursor:"pointer"}}),(0,t.jsx)(c,{children:(()=>{if(p<=5)return s.map((e,i)=>(0,t.jsx)(u,{active:i===h},i));let e=0,i=h;return h<5?(e=0,i=h):(i=4,p-(e=h-4)<5&&(i=h-(e=p-5))),Array.from({length:5}).map((r,n)=>{let s=e+n;return(0,t.jsx)(u,{active:n===i},s)})})()}),(0,t.jsx)(o.default,{onClick:()=>{f(e=>e===p-1?0:e+1)},sx:{color:m.palette.text.primary,cursor:"pointer"}})]})]})}])},890350,e=>{"use strict";var t,i,r,n=((t={}).SUPER_ADMIN="superadmin",t.ADMIN="admin",t.CUSTOMER="customer",t.SUPPLIER="supplier",t.TENANT="tenant",t),s=((i={}).VERIFIED="verified",i.UNVERIFIED="unverified",i),a=((r={}).CLEVERLY="cleverly",r.XERO="xero",r.BIDIRECTIONAL="bidirectional",r.NONE="none",r);e.s(["d",()=>n,"T",()=>s,"$",()=>a])},63886,e=>{"use strict";e.s(["f",()=>b],63886);var t=e.i(391398),i=e.i(871931),r=e.i(760981),n=e.i(302966),s=e.i(482384),a=e.i(795617),o=e.i(362407),l=e.i(411331),d=e.i(280445),c=e.i(760814),u=e.i(489129);let h=e=>{let{propertyId:i,propertyName:r}=e,n=(0,l.f)();return(0,t.jsx)(f,{onClick:()=>{n.show({title:"Property information",content:(0,t.jsx)(u.f,{propertyId:i,toggleShow:n.close})})},children:r})},f=c.U.a.withConfig({displayName:"property-link__StyledLink",componentId:"sc-d818312b-0"})`
  cursor: pointer;
  text-decoration: none;
`;var p=e.i(115871),m=e.i(747112),x=e.i(813843),y=e.i(740790),j=e.i(773831),g=e.i(376733);let b=e=>{let{access:i,address:s,edit:d=!1,entity:c,entityId:u,id:f,name:b,refetch:k,showMap:N=!1,showLink:w=!0,title:A="Address",type:C}=e,L=(0,l.f)(),S=e=>{e&&k&&k()},$=(0,a.D)(s);return(0,t.jsxs)(I,{defaultExpanded:!0,children:[(0,t.jsx)(n.f,{expandIcon:(0,t.jsx)(m.f,{}),children:(0,t.jsxs)(x.f,{direction:"row",alignItems:"center",spacing:1,children:[(0,t.jsx)(p.f,{typography:"h6",children:A}),d&&(0,t.jsx)(j.f,{onClick:e=>{e.stopPropagation(),L.show({content:(0,t.jsx)(o.f,{entity:c,entityId:u,id:f,onSubmit:S,addressId:s.id,type:C}),submit:!1,title:"Manage addresses"})},size:"small",children:(0,t.jsx)(g.default,{sx:{height:"17px",width:"17px"}})})]})}),(0,t.jsx)(r.f,{sx:{pt:0},children:(0,t.jsxs)(y.f,{container:!0,children:[(0,t.jsxs)(y.f,{item:!0,xs:6,children:[b&&(0,t.jsxs)(x.f,{mb:1,children:[(0,t.jsx)(p.f,{color:"text.secondary",children:"Property"}),(0,t.jsx)(p.f,{variant:"body2",children:w?(0,t.jsx)(h,{propertyId:u,propertyName:b}):b})]}),"invoice"===C&&s.invoicingEntity&&(0,t.jsxs)(x.f,{mb:1,children:[(0,t.jsx)(p.f,{color:"text.secondary",children:"Invoicing Entity"}),(0,t.jsx)(p.f,{variant:"body2",children:s.invoicingEntity})]}),s.name&&"invoice"!==C&&(0,t.jsxs)(x.f,{mb:1,children:[(0,t.jsx)(p.f,{color:"text.secondary",children:"Name"}),(0,t.jsx)(p.f,{variant:"body2",children:s.name})]}),(0,t.jsx)(p.f,{color:"text.secondary",children:"Address"}),(0,t.jsx)(p.f,{variant:"body2",sx:{mb:.5},children:s.addressLine1}),s.addressLine2&&(0,t.jsx)(p.f,{variant:"body2",sx:{mb:.5},children:s.addressLine2}),s.addressLine3&&(0,t.jsx)(p.f,{variant:"body2",sx:{mb:.5},children:s.addressLine3}),(0,t.jsx)(p.f,{variant:"body2",sx:{mb:.5},children:s.city}),(0,t.jsx)(p.f,{variant:"body2",sx:{mb:.5},children:s.postCode}),(0,t.jsx)(p.f,{variant:"body2",sx:{mb:.5},children:s.county}),i&&(0,t.jsxs)(x.f,{spacing:.5,children:[(0,t.jsx)(p.f,{variant:"subtitle2",children:"Access"}),(0,t.jsx)(p.f,{variant:"body2",children:i})]})]}),(0,t.jsx)(y.f,{item:!0,xs:6,children:N&&(0,t.jsx)(v,{center:$,location:$,markers:[$],style:{width:"100%",height:"auto"}})})]})})]})},v=(0,d.f)(s.f)(e=>{let{theme:t}=e;return{display:"block",maxWidth:"250px",width:"100%",height:"auto",marginLeft:"4px",border:`1px solid ${t.palette.secondary.main}`,borderRadius:"10px"}}),I=(0,d.f)(i.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`},190871,179319,e=>{"use strict";var t=e.i(203828),i=e.i(220303),r=e.i(93198),n=e.i(262887);let s=e=>{let{type:t,number:i,id:r}=e;return`/dashboard/documents/${t}?${new URLSearchParams({number:i,...r&&"job-report"!==t&&{id:String(r)}})}`};e.s(["$",0,s,"k",0,e=>{let t="string"==typeof e.number?e.number.trim():"";if(!t)return null;let i=Number(e.id);return{number:t,...Number.isSafeInteger(i)&&i>0&&{id:i}}}],179319);let a="This document could not be found",o="documentOpenedFromPortal",l=async e=>{let l=await e;if(!l)throw Error(a);if((0,r.Z)()&&"job-report"!==l.type){let e=await i.R.fetchQuery("/documents/:type/:number",{pathParams:{type:l.type,number:l.number},params:{id:l.id}});if(!("url"in e))throw Error(a);await (0,n.f)(e.url);return}let d=s(l);(e=>{try{return sessionStorage.setItem(o,e),!0}catch{return!1}})(d),await t.default.push(d)};e.s(["W",0,e=>{try{return sessionStorage.getItem(o)===s(e)}catch{return!1}},"k",0,l],190871)},489129,e=>{"use strict";e.s(["f",()=>f]);var t=e.i(391398),i=e.i(191788),r=e.i(432171),n=e.i(203828),s=e.i(553875),a=e.i(76381),o=e.i(436703),l=e.i(847474),d=e.i(946894),c=e.i(443919),u=e.i(757157),h=e.i(63886);let f=e=>{let{propertyId:f,toggleShow:p}=e,m=(0,n.useRouter)();(0,i.useEffect)(()=>{let e=()=>{p()};return m.events.on("routeChangeComplete",e),()=>{m.events.off("routeChangeComplete",e)}},[m.events,p]);let{loading:x,data:{location:y}={location:null}}=(0,r.t)(d.f,{variables:{id:f}}),j=(0,i.useMemo)(()=>y?.customer.find(e=>"primary"===e.linkType)?.account,[y]),g=(0,l.w)(y,"registered"),b=(0,l.w)(y,"invoice"),v=(0,i.useMemo)(()=>({accountName:j?.name,country:g?.address?.country?.name,createdAt:y?.createdAt,fullName:y?.user?.fullName,phone:y?.user?.phone}),[j?.name,y,g]);return x?(0,t.jsx)(s.f,{sx:{zIndex:1e5},open:!0,children:(0,t.jsx)(a.f,{color:"secondary"})}):y?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c.f,{avatar:(0,o.f)(j?.media),editable:!1,entity:{id:y.id,description:j?.name,name:y.name},entityName:"Location",linkTitleTo:`/dashboard/properties/view?id=${y.id}`}),(0,t.jsx)(u.f,{contactUser:v}),g&&(0,t.jsx)(h.f,{address:g.address,edit:!1,entity:"Location",entityId:y.id,id:g.id,showMap:!0,title:"Address",type:"registered"}),b&&(0,t.jsx)(h.f,{address:b.address,edit:!1,entity:"Location",entityId:y.id,id:b.id,title:"Invoice address",type:"invoice"})]}):null}},946894,757157,e=>{"use strict";var t=e.i(159080);let i=t.f`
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
`;e.s(["f",0,i],946894);var r=e.i(391398),n=e.i(871931),s=e.i(760981),a=e.i(302966),o=e.i(280445),l=e.i(115871),d=e.i(747112),c=e.i(813843),u=e.i(740790),h=e.i(65295);let f=(0,o.f)(n.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;e.s(["f",0,e=>{let{contactUser:t}=e;return(0,r.jsxs)(f,{defaultExpanded:!0,children:[(0,r.jsx)(a.f,{expandIcon:(0,r.jsx)(d.f,{}),children:(0,r.jsx)(c.f,{direction:"row",alignItems:"center",spacing:1,children:(0,r.jsx)(l.f,{typography:"h6",children:"Contact"})})}),(0,r.jsx)(s.f,{sx:{pt:0},children:(0,r.jsxs)(u.f,{container:!0,spacing:1,children:[(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Account"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.accountName||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Name"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.fullName||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Position"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.position||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Phone number"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.phone||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Country"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.country||"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Date added"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.createdAt?(0,h.f)(t?.createdAt):"Not Specified"})]}),(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Permits required"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.permitsRequired?"Yes":"No"})]}),t?.xeroContactId&&(0,r.jsxs)(u.f,{item:!0,xs:12,sm:6,children:[(0,r.jsx)(l.f,{color:"text.secondary",children:"Xero contact ID"}),(0,r.jsx)(l.f,{color:"text.primary",children:t?.xeroContactId})]})]})})]})}],757157)},64134,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=r(e.r(421506)),s=e.r(391398);i.default=(0,n.default)((0,s.jsx)("path",{d:"M14.71 6.71a.9959.9959 0 0 0-1.41 0L8.71 11.3c-.39.39-.39 1.02 0 1.41l4.59 4.59c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L10.83 12l3.88-3.88c.39-.39.38-1.03 0-1.41"}),"ChevronLeftRounded")},39345,(e,t,i)=>{"use strict";var r=e.r(978509);Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var n=r(e.r(421506)),s=e.r(391398);i.default=(0,n.default)((0,s.jsx)("path",{d:"M9.29 6.71c-.39.39-.39 1.02 0 1.41L13.17 12l-3.88 3.88c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l4.59-4.59c.39-.39.39-1.02 0-1.41L10.7 6.7c-.38-.38-1.02-.38-1.41.01"}),"ChevronRightRounded")},469106,e=>{"use strict";var t=e.i(391398),i=e.i(203828),r=e.i(191788),n=e.i(432171),s=e.i(891962),a=e.i(570112),o=e.i(995197),l=e.i(436703),d=e.i(594301),c=e.i(443919),u=e.i(280445),h=e.i(115871),f=e.i(170398),p=e.i(871931),m=e.i(760981),x=e.i(302966),y=e.i(813843),j=e.i(747112),g=e.i(65295);let b=e=>{let{tenant:i}=e;return(0,t.jsxs)(v,{defaultExpanded:!0,children:[(0,t.jsx)(x.f,{expandIcon:(0,t.jsx)(j.f,{}),children:(0,t.jsx)(y.f,{direction:"row",alignItems:"center",justifyContent:"space-between",width:"100%",children:(0,t.jsx)(h.f,{typography:"h6",children:"Contact"})})}),(0,t.jsx)(m.f,{sx:{pt:0},children:(0,t.jsxs)(y.f,{spacing:2,sx:{width:"100%"},children:[i?.accountName&&(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Account"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:i?.accountName})]}),i?.fullName&&(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Name"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:i?.fullName})]}),(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Phone"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:i?.phone})]}),(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Country"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:i?.country||"N/A"})]}),(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Date Added"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:(0,g.f)(i?.createdAt)})]}),(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Permits required"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:i?.permitsRequired?"Yes":"No"})]}),i?.xeroContactId&&(0,t.jsxs)(y.f,{children:[(0,t.jsx)(h.f,{color:"text.secondary",fontSize:"0.875rem",children:"Xero Contact ID"}),(0,t.jsx)(h.f,{fontSize:"0.875rem",children:i?.xeroContactId})]})]})})]})},v=(0,u.f)(p.f)`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  border: none;
  margin-bottom: 0.5rem;

  & {
    border: none !important;
  }
`;var I=e.i(63886),k=e.i(740790),N=e.i(681700);let w=e=>{let{tenant:i,refetch:r,location:n}=e,{hasRole:s}=(0,d.f)(),a=s("admin"),o=n?.accountLocations?.find(e=>"primary"===e.linkType)?.account,u=i?.bookings?.[0]?.location?.addresses?.[0]?.address;return n?(0,t.jsx)(k.f,{container:!0,spacing:2,children:(0,t.jsxs)(k.f,{item:!0,xs:12,md:6,children:[(0,t.jsx)(c.f,{avatar:(0,l.f)(o?.media),editable:a,entity:{id:n.id,description:o?.name,name:i.fullName||"Not Specified"},entityName:"Account",refetch:r}),(0,t.jsx)(b,{tenant:{accountName:null,country:u?.country?.name||"",createdAt:i?.createdAt?(0,g.f)(i?.createdAt):null,fullName:i?.fullName,position:i?.accountUsers?.[0]?.position||null,phone:i?.phone||null,permitsRequired:null,xeroContactId:o?.meta?.xeroContactId??null}}),(0,t.jsxs)(A,{children:[(0,t.jsx)(h.f,{variant:"h6",color:"text.primary",mb:1,children:"Contact"}),(0,t.jsx)(f.f,{contactUsers:[{user:i}]})]}),u&&(0,t.jsx)(I.f,{address:u,entity:"Account",entityId:n.id,id:u.id,refetch:r,title:"Registered Address",type:"registered"}),a&&(0,t.jsx)(N.f,{entity:"Account",entityId:n.id,title:"Notes"})]})}):null},A=(0,u.f)("div")`
  background-color: ${e=>{let{theme:t}=e;return t.palette.background.paper}};
  box-shadow: rgba(53, 64, 82, 0.05) 0 0 14px 0;
  border-radius: 5px;
  margin-bottom: 0.5rem;
  padding: 1rem 1.25rem;
`;var C=e.i(159080);let L=C.f`
  query GetTenant($id: Int!) {
    tenant: User_by_pk(id: $id) {
      email
      fullName
      id
      phone
      invoiceThreshold
      meta
      nameFirst
      nameLast
      createdAt
      bookings: TenantBookings {
        id
        location: Location {
          name
          id
          addresses: Addresses {
            address: Address {
              geo
              id
              invoicingEntity
              name
              county
              country: Country {
                id
                name
              }
              addressLine1
              addressLine2
              addressLine3
              postCode
              city
            }
          }
          accountLocations: Account_Locations(where: { Account: { type: { _eq: "customer" } } }) {
            linkType
            account: Account {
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
        }
      }
    }
  }
`;var S=e.i(76381),$=e.i(738251),M=e.i(445011),_=e.i(642546),B=e.i(201609);let P=e=>{let{id:l}=e,{hasRole:c}=(0,d.f)(),[u,h]=(0,r.useState)("details"),{loading:f,data:p,error:m,refetch:x}=(0,n.t)(L,{fetchPolicy:"no-cache",variables:{id:l}});return m?(i.default.push("/404"),!1):f?(0,t.jsx)(y.f,{height:"100%",width:"100%",justifyContent:"center",alignItems:"center",children:(0,t.jsx)(S.f,{color:"secondary"})}):(0,t.jsxs)($.f,{sx:{width:"100%",height:"100%"},children:[(0,t.jsxs)(s.f,{value:u,onChange:(e,t)=>{h(t)},changeQuery:!0,defaultValue:"details",queryKey:"tab",children:[(0,t.jsx)(a.f,{label:"Details",value:"details"}),(0,t.jsx)(a.f,{label:"Work Orders",value:"work-orders"}),(0,t.jsx)(a.f,{label:"Planned Maintenance",value:"planned-maintenance"})]}),(0,t.jsx)(o.f,{value:u,index:"details",children:(0,t.jsx)(w,{tenant:p.tenant,refetch:x,location:p.tenant.bookings?.[0]?.location??null})}),(0,t.jsx)(o.f,{value:u,index:"work-orders",children:(0,t.jsx)(_.f,{filtersVisibilityModel:{customer:c("admin"),location:c(["admin","supplier"]),user:c("supplier"),manager:!1,customerManager:!1},defaultFilters:{locationId:p?.tenant?.bookings[0]?.location?.id},initialFilters:{...B.P,filterType:"tenants_work_orders_tab"}})}),(0,t.jsx)(o.f,{value:u,index:"planned-maintenance",children:(0,t.jsx)(M.f,{locationId:p?.tenant?.bookings[0]?.location?.id,locationName:p?.tenant?.bookings[0]?.location?.name,calendarInitialFilters:{filterType:`tenant_${p?.tenant?.bookings[0]?.location?.id}`,locationId:p?.tenant?.bookings[0]?.location?.id},hideCalendarFilters:["location"],tableInitialFilters:{filterType:`tenant_${p?.tenant?.bookings[0]?.location?.id}`,locationId:p?.tenant?.bookings[0]?.location?.id},hideTableFilters:["location"],itemsInitialFilters:{locationId:p?.tenant?.bookings[0]?.location?.id,filterType:`tenant_${p?.tenant?.bookings[0]?.location?.id}`},hideItemsFilters:["location","complianceCategory"],hideFinances:!0,hideItems:!0})})]})},T=()=>{let{query:e}=(0,i.useRouter)(),{hasRole:r,user:n}=(0,d.f)(),s=r("tenant"),a=s?n.id:e.id;return a?(0,t.jsx)(P,{id:a,isTenant:s,adminId:n?.adminId}):(i.default.push("/404"),null)};var E=e.i(293965);let R=()=>(0,t.jsx)(T,{});R.getLayout=function(e){return(0,t.jsx)(E.f,{children:e})},e.s(["default",0,R],469106)}]);