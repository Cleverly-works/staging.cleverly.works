(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,960606,(e,t,a)=>{let r="/dashboard/data/business";(window.__NEXT_P=window.__NEXT_P||[]).push([r,()=>e.r(459971)]),t.hot&&t.hot.dispose(function(){window.__NEXT_P.push([r])})},332793,(e,t,a)=>{"use strict";var r=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=r(e.r(421506)),i=e.r(391398);a.default=(0,n.default)((0,i.jsx)("path",{d:"M4.25 5.61C6.27 8.2 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.72-4.8 5.74-7.39c.51-.66.04-1.61-.79-1.61H5.04c-.83 0-1.3.95-.79 1.61"}),"FilterAlt")},37463,(e,t,a)=>{"use strict";var r=e.r(978509);Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=r(e.r(421506)),i=e.r(391398);a.default=(0,n.default)((0,i.jsx)("path",{d:"M10 9h4V6h3l-5-5-5 5h3zm-1 1H6V7l-5 5 5 5v-3h3zm14 2-5-5v3h-3v4h3v3zm-9 3h-4v3H7l5 5 5-5h-3z"}),"OpenWith")},753892,e=>{"use strict";function t(){for(var e,t,a=0,r="";a<arguments.length;)(e=arguments[a++])&&(t=function e(t){var a,r,n="";if("string"==typeof t||"number"==typeof t)n+=t;else if("object"==typeof t)if(Array.isArray(t))for(a=0;a<t.length;a++)t[a]&&(r=e(t[a]))&&(n&&(n+=" "),n+=r);else for(a in t)t[a]&&(n&&(n+=" "),n+=a);return n}(e))&&(r&&(r+=" "),r+=t);return r}e.s(["clsx",0,t,"default",0,t])},899164,(e,t,a)=>{"u">typeof self?self:e.e,t.exports=function(e,t){var a=[function(e,t,a){"use strict";function r(){return(r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e}).apply(this,arguments)}Object.defineProperty(t,"__esModule",{value:!0});var n=a(1),i=a.n(n),o=a(2),s=a.n(o),d="u">typeof window?n.useLayoutEffect:n.useEffect,l=Object(n.forwardRef)(function(e,t){var a=Object(n.useRef)(),o=Object(n.useRef)();return d(function(){function t(){var t=e.highcharts||s.a,r=e.constructorType||"chart";t?t[r]?e.options?o.current=t[r](a.current,e.options,e.callback?e.callback:void 0):console.warn('The "options" property was not passed.'):console.warn('The "constructorType" property is incorrect or some required module is not imported.'):console.warn('The "highcharts" property was not passed.')}if(o.current){if(!1!==e.allowChartUpdate)if(!e.immutable&&o.current){var r,n;(r=o.current).update.apply(r,[e.options].concat(function(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}}(n=e.updateArgs||[!0,!0])||function(e){if(Symbol.iterator in Object(e)||"[object Arguments]"===Object.prototype.toString.call(e))return Array.from(e)}(n)||function(){throw TypeError("Invalid attempt to spread non-iterable instance")}()))}else t()}else t()}),d(function(){return function(){o.current&&(o.current.destroy(),o.current=null)}},[]),Object(n.useImperativeHandle)(t,function(){return{get chart(){return o.current},container:a}},[]),i.a.createElement("div",r({},e.containerProps,{ref:a}))});t.default=Object(n.memo)(l)},function(t,a){t.exports=e},function(e,a){e.exports=t}];function r(e){if(n[e])return n[e].exports;var t=n[e]={i:e,l:!1,exports:{}};return a[e].call(t.exports,t,t.exports,r),t.l=!0,t.exports}var n={};return r.m=a,r.c=n,r.d=function(e,t,a){r.o(e,t)||Object.defineProperty(e,t,{configurable:!1,enumerable:!0,get:a})},r.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return r.d(t,"a",t),t},r.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},r.p="",r(r.s=0)}(e.r(191788),e.r(498981))},712663,(e,t,a)=>{var r,n;r=function(e){"use strict";var t=e?e._modules:{};function a(t,a,r,n){t.hasOwnProperty(a)||(t[a]=n.apply(null,r),"function"==typeof CustomEvent&&e.win.dispatchEvent(new CustomEvent("HighchartsModuleLoaded",{detail:{path:a,module:t[a]}})))}a(t,"Core/Chart/ChartNavigationComposition.js",[],function(){var e;return function(e){e.compose=function(e){return e.navigation||(e.navigation=new t(e)),e};class t{constructor(e){this.updates=[],this.chart=e}addUpdate(e){this.chart.navigation.updates.push(e)}update(e,t){this.updates.forEach(a=>{a.call(this.chart,e,t)})}}e.Additions=t}(e||(e={})),e}),a(t,"Extensions/Exporting/ExportingDefaults.js",[t["Core/Globals.js"]],function(e){let{isTouchDevice:t}=e;return{exporting:{allowTableSorting:!0,type:"image/png",url:"https://export.highcharts.com/",pdfFont:{normal:void 0,bold:void 0,bolditalic:void 0,italic:void 0},printMaxWidth:780,scale:2,buttons:{contextButton:{className:"highcharts-contextbutton",menuClassName:"highcharts-contextmenu",symbol:"menu",titleKey:"contextButtonTitle",menuItems:["viewFullscreen","printChart","separator","downloadPNG","downloadJPEG","downloadPDF","downloadSVG"]}},menuItemDefinitions:{viewFullscreen:{textKey:"viewFullscreen",onclick:function(){this.fullscreen&&this.fullscreen.toggle()}},printChart:{textKey:"printChart",onclick:function(){this.print()}},separator:{separator:!0},downloadPNG:{textKey:"downloadPNG",onclick:function(){this.exportChart()}},downloadJPEG:{textKey:"downloadJPEG",onclick:function(){this.exportChart({type:"image/jpeg"})}},downloadPDF:{textKey:"downloadPDF",onclick:function(){this.exportChart({type:"application/pdf"})}},downloadSVG:{textKey:"downloadSVG",onclick:function(){this.exportChart({type:"image/svg+xml"})}}}},lang:{viewFullscreen:"View in full screen",exitFullscreen:"Exit from full screen",printChart:"Print chart",downloadPNG:"Download PNG image",downloadJPEG:"Download JPEG image",downloadPDF:"Download PDF document",downloadSVG:"Download SVG vector image",contextButtonTitle:"Chart context menu"},navigation:{buttonOptions:{symbolSize:14,symbolX:14.5,symbolY:13.5,align:"right",buttonSpacing:3,height:28,verticalAlign:"top",width:28,symbolFill:"#666666",symbolStroke:"#666666",symbolStrokeWidth:3,theme:{fill:"#ffffff",padding:5,stroke:"none","stroke-linecap":"round"}},menuStyle:{border:"none",borderRadius:"3px",background:"#ffffff",padding:"0.5em"},menuItemStyle:{background:"none",borderRadius:"3px",color:"#333333",padding:"0.5em",fontSize:t?"0.9em":"0.8em",transition:"background 250ms, color 250ms"},menuItemHoverStyle:{background:"#f2f2f2"}}}}),a(t,"Extensions/Exporting/ExportingSymbols.js",[],function(){var e;return function(e){let t=[];function a(e,t,a,r){return[["M",e,t+2.5],["L",e+a,t+2.5],["M",e,t+r/2+.5],["L",e+a,t+r/2+.5],["M",e,t+r-1.5],["L",e+a,t+r-1.5]]}function r(e,t,a,r){let n=r/3-2;return[].concat(this.circle(a-n,t,n,n),this.circle(a-n,t+n+4,n,n),this.circle(a-n,t+2*(n+4),n,n))}e.compose=function(e){if(-1===t.indexOf(e)){t.push(e);let n=e.prototype.symbols;n.menu=a,n.menuball=r.bind(n)}}}(e||(e={})),e}),a(t,"Extensions/Exporting/Fullscreen.js",[t["Core/Renderer/HTML/AST.js"],t["Core/Globals.js"],t["Core/Utilities.js"]],function(e,t,a){let{composed:r}=t,{addEvent:n,fireEvent:i,pushUnique:o}=a;function s(){this.fullscreen=new d(this)}class d{static compose(e){o(r,"Fullscreen")&&n(e,"beforeRender",s)}constructor(e){this.chart=e,this.isOpen=!1;let t=e.renderTo;!this.browserProps&&("function"==typeof t.requestFullscreen?this.browserProps={fullscreenChange:"fullscreenchange",requestFullscreen:"requestFullscreen",exitFullscreen:"exitFullscreen"}:t.mozRequestFullScreen?this.browserProps={fullscreenChange:"mozfullscreenchange",requestFullscreen:"mozRequestFullScreen",exitFullscreen:"mozCancelFullScreen"}:t.webkitRequestFullScreen?this.browserProps={fullscreenChange:"webkitfullscreenchange",requestFullscreen:"webkitRequestFullScreen",exitFullscreen:"webkitExitFullscreen"}:t.msRequestFullscreen&&(this.browserProps={fullscreenChange:"MSFullscreenChange",requestFullscreen:"msRequestFullscreen",exitFullscreen:"msExitFullscreen"}))}close(){let e=this,t=e.chart,a=t.options.chart;i(t,"fullscreenClose",null,function(){e.isOpen&&e.browserProps&&t.container.ownerDocument instanceof Document&&t.container.ownerDocument[e.browserProps.exitFullscreen](),e.unbindFullscreenEvent&&(e.unbindFullscreenEvent=e.unbindFullscreenEvent()),t.setSize(e.origWidth,e.origHeight,!1),e.origWidth=void 0,e.origHeight=void 0,a.width=e.origWidthOption,a.height=e.origHeightOption,e.origWidthOption=void 0,e.origHeightOption=void 0,e.isOpen=!1,e.setButtonText()})}open(){let e=this,t=e.chart,a=t.options.chart;i(t,"fullscreenOpen",null,function(){if(a&&(e.origWidthOption=a.width,e.origHeightOption=a.height),e.origWidth=t.chartWidth,e.origHeight=t.chartHeight,e.browserProps){let a=n(t.container.ownerDocument,e.browserProps.fullscreenChange,function(){e.isOpen?(e.isOpen=!1,e.close()):(t.setSize(null,null,!1),e.isOpen=!0,e.setButtonText())}),r=n(t,"destroy",a);e.unbindFullscreenEvent=()=>{a(),r()};let i=t.renderTo[e.browserProps.requestFullscreen]();i&&i.catch(function(){alert("Full screen is not supported inside a frame.")})}})}setButtonText(){let t=this.chart,a=t.exportDivElements,r=t.options.exporting,n=r&&r.buttons&&r.buttons.contextButton.menuItems,i=t.options.lang;if(r&&r.menuItemDefinitions&&i&&i.exitFullscreen&&i.viewFullscreen&&n&&a){let t=a[n.indexOf("viewFullscreen")];t&&e.setElementHTML(t,this.isOpen?i.exitFullscreen:r.menuItemDefinitions.viewFullscreen.text||i.viewFullscreen)}}toggle(){this.isOpen?this.close():this.open()}}return d}),a(t,"Core/HttpUtilities.js",[t["Core/Globals.js"],t["Core/Utilities.js"]],function(e,t){let{win:a}=e,{discardElement:r,objectEach:n}=t,i={ajax:function(e){let t={json:"application/json",xml:"application/xml",text:"text/plain",octet:"application/octet-stream"},a=new XMLHttpRequest;function r(t,a){e.error&&e.error(t,a)}if(!e.url)return!1;a.open((e.type||"get").toUpperCase(),e.url,!0),e.headers&&e.headers["Content-Type"]||a.setRequestHeader("Content-Type",t[e.dataType||"json"]||t.text),n(e.headers,function(e,t){a.setRequestHeader(t,e)}),e.responseType&&(a.responseType=e.responseType),a.onreadystatechange=function(){let t;if(4===a.readyState){if(200===a.status){if("blob"!==e.responseType&&(t=a.responseText,"json"===e.dataType))try{t=JSON.parse(t)}catch(e){if(e instanceof Error)return r(a,e)}return e.success&&e.success(t,a)}r(a,a.responseText)}},e.data&&"string"!=typeof e.data&&(e.data=JSON.stringify(e.data)),a.send(e.data)},getJSON:function(e,t){i.ajax({url:e,success:t,dataType:"json",headers:{"Content-Type":"text/plain"}})},post:function(e,t,i){let o=new a.FormData;n(t,function(e,t){o.append(t,e)}),o.append("b64","true");let{filename:s,type:d}=t;return a.fetch(e,{method:"POST",body:o,...i}).then(e=>{e.ok&&e.text().then(e=>{let t=document.createElement("a");t.href=`data:${d};base64,${e}`,t.download=s,t.click(),r(t)})})}};return i}),a(t,"Extensions/Exporting/Exporting.js",[t["Core/Renderer/HTML/AST.js"],t["Core/Chart/Chart.js"],t["Core/Chart/ChartNavigationComposition.js"],t["Core/Defaults.js"],t["Extensions/Exporting/ExportingDefaults.js"],t["Extensions/Exporting/ExportingSymbols.js"],t["Extensions/Exporting/Fullscreen.js"],t["Core/Globals.js"],t["Core/HttpUtilities.js"],t["Core/Utilities.js"]],function(e,t,a,r,n,i,o,s,d,l){var c;let{defaultOptions:u}=r,{doc:p,SVG_NS:m,win:I}=s,{addEvent:f,css:g,createElement:h,discardElement:y,extend:v,find:$,fireEvent:b,isObject:x,merge:T,objectEach:C,pick:_,removeEvent:w,uniqueKey:A}=l;return function(t){let r,c=[/-/,/^(clipPath|cssText|d|height|width)$/,/^font$/,/[lL]ogical(Width|Height)$/,/^parentRule$/,/^(cssRules|ownerRules)$/,/perspective/,/TapHighlightColor/,/^transition/,/^length$/,/^\d+$/],j=["fill","stroke","strokeLinecap","strokeLinejoin","strokeWidth","textAnchor","x","y"];t.inlineAllowlist=[];let S=["clipPath","defs","desc"];function P(e){let t,a,r=this,n=r.renderer,i=T(r.options.navigation.buttonOptions,e),o=i.onclick,s=i.menuItems,d=i.symbolSize||12;if(r.btnCount||(r.btnCount=0),r.exportDivElements||(r.exportDivElements=[],r.exportSVGElements=[]),!1===i.enabled||!i.theme)return;let l=r.styledMode?{}:i.theme;o?a=function(e){e&&e.stopPropagation(),o.call(r,e)}:s&&(a=function(e){e&&e.stopPropagation(),r.contextMenu(c.menuClassName,s,c.translateX||0,c.translateY||0,c.width||0,c.height||0,c),c.setState(2)}),i.text&&i.symbol?l.paddingLeft=_(l.paddingLeft,30):i.text||v(l,{width:i.width,height:i.height,padding:0});let c=n.button(i.text,0,0,a,l,void 0,void 0,void 0,void 0,i.useHTML).addClass(e.className).attr({title:_(r.options.lang[i._titleKey||i.titleKey],"")});c.menuClassName=e.menuClassName||"highcharts-menu-"+r.btnCount++,i.symbol&&(t=n.symbol(i.symbol,Math.round((i.symbolX||0)-d/2),Math.round((i.symbolY||0)-d/2),d,d,{width:d,height:d}).addClass("highcharts-button-symbol").attr({zIndex:1}).add(c),r.styledMode||t.attr({stroke:i.symbolStroke,fill:i.symbolFill,"stroke-width":i.symbolStrokeWidth||1})),c.add(r.exportingGroup).align(v(i,{width:c.width,x:_(i.x,r.buttonOffset)}),!0,"spacingBox"),r.buttonOffset+=((c.width||0)+i.buttonSpacing)*("right"===i.align?-1:1),r.exportSVGElements.push(c,t)}function D(){if(!this.printReverseInfo)return;let{childNodes:e,origDisplay:t,resetParams:a}=this.printReverseInfo;this.moveContainers(this.renderTo),[].forEach.call(e,function(e,a){1===e.nodeType&&(e.style.display=t[a]||"")}),this.isPrinting=!1,a&&this.setSize.apply(this,a),delete this.printReverseInfo,r=void 0,b(this,"afterPrint")}function O(){let e=p.body,t=this.options.exporting.printMaxWidth,a={childNodes:e.childNodes,origDisplay:[],resetParams:void 0};this.isPrinting=!0,this.pointer?.reset(void 0,0),b(this,"beforePrint"),t&&this.chartWidth>t&&(a.resetParams=[this.options.chart.width,void 0,!1],this.setSize(t,void 0,!1)),[].forEach.call(a.childNodes,function(e,t){1===e.nodeType&&(a.origDisplay[t]=e.style.display,e.style.display="none")}),this.moveContainers(e),this.printReverseInfo=a}function F(e){e.renderExporting(),f(e,"redraw",e.renderExporting),f(e,"destroy",e.destroyExport)}function R(t,a,r,n,i,o,s){let d=this,c=d.options.navigation,u=d.chartWidth,m=d.chartHeight,y="cache-"+t,$=Math.max(i,o),T,C=d[y];C||(d.exportContextMenu=d[y]=C=h("div",{className:t},{position:"absolute",zIndex:1e3,padding:$+"px",pointerEvents:"auto",...d.renderer.style},d.scrollablePlotArea?.fixedDiv||d.container),T=h("ul",{className:"highcharts-menu"},d.styledMode?{}:{listStyle:"none",margin:0,padding:0},C),d.styledMode||g(T,v({MozBoxShadow:"3px 3px 10px #888",WebkitBoxShadow:"3px 3px 10px #888",boxShadow:"3px 3px 10px #888"},c.menuStyle)),C.hideMenu=function(){g(C,{display:"none"}),s&&s.setState(0),d.openMenu=!1,g(d.renderTo,{overflow:"hidden"}),g(d.container,{overflow:"hidden"}),l.clearTimeout(C.hideTimer),b(d,"exportMenuHidden")},d.exportEvents.push(f(C,"mouseleave",function(){C.hideTimer=I.setTimeout(C.hideMenu,500)}),f(C,"mouseenter",function(){l.clearTimeout(C.hideTimer)}),f(p,"mouseup",function(e){d.pointer?.inClass(e.target,t)||C.hideMenu()}),f(C,"click",function(){d.openMenu&&C.hideMenu()})),a.forEach(function(t){if("string"==typeof t&&(t=d.options.exporting.menuItemDefinitions[t]),x(t,!0)){let a;t.separator?a=h("hr",void 0,void 0,T):("viewData"===t.textKey&&d.isDataTableVisible&&(t.textKey="hideData"),a=h("li",{className:"highcharts-menu-item",onclick:function(e){e&&e.stopPropagation(),C.hideMenu(),"string"!=typeof t&&t.onclick&&t.onclick.apply(d,arguments)}},void 0,T),e.setElementHTML(a,t.text||d.options.lang[t.textKey]),d.styledMode||(a.onmouseover=function(){g(this,c.menuItemHoverStyle)},a.onmouseout=function(){g(this,c.menuItemStyle)},g(a,v({cursor:"pointer"},c.menuItemStyle||{})))),d.exportDivElements.push(a)}}),d.exportDivElements.push(T,C),d.exportMenuWidth=C.offsetWidth,d.exportMenuHeight=C.offsetHeight);let _={display:"block"};r+(d.exportMenuWidth||0)>u?_.right=u-r-i-$+"px":_.left=r-$+"px",n+o+(d.exportMenuHeight||0)>m&&s.alignOptions?.verticalAlign!=="top"?_.bottom=m-n-$+"px":_.top=n+o-$+"px",g(C,_),g(d.renderTo,{overflow:""}),g(d.container,{overflow:""}),d.openMenu=!0,b(d,"exportMenuShown")}function B(e){let t,a=e?e.target:this,r=a.exportSVGElements,n=a.exportDivElements,i=a.exportEvents;r&&(r.forEach((e,n)=>{e&&(e.onclick=e.ontouchstart=null,a[t="cache-"+e.menuClassName]&&delete a[t],r[n]=e.destroy())}),r.length=0),a.exportingGroup&&(a.exportingGroup.destroy(),delete a.exportingGroup),n&&(n.forEach(function(e,t){e&&(l.clearTimeout(e.hideTimer),w(e,"mouseleave"),n[t]=e.onmouseout=e.onmouseover=e.ontouchstart=e.onclick=null,y(e))}),n.length=0),i&&(i.forEach(function(e){e()}),i.length=0)}function L(e,t){let a=this.getSVGForExport(e,t);e=T(this.options.exporting,e),d.post(e.url,{filename:e.filename?e.filename.replace(/\//g,"-"):this.getFilename(),type:e.type,width:e.width,scale:e.scale,svg:a},e.fetchOptions)}function z(){return this.styledMode&&this.inlineStyles(),this.container.innerHTML}function M(){let e=this.userOptions.title&&this.userOptions.title.text,t=this.options.exporting.filename;return t?t.replace(/\//g,"-"):("string"==typeof e&&(t=e.toLowerCase().replace(/<\/?[^>]+(>|$)/g,"").replace(/[\s_]+/g,"-").replace(/[^a-z\d\-]/g,"").replace(/^[\-]+/g,"").replace(/[\-]+/g,"-").substr(0,24).replace(/[\-]+$/g,"")),(!t||t.length<5)&&(t="chart"),t)}function k(e){let t,a,r=T(this.options,e);r.plotOptions=T(this.userOptions.plotOptions,e&&e.plotOptions),r.time=T(this.userOptions.time,e&&e.time);let n=h("div",null,{position:"absolute",top:"-9999em",width:this.chartWidth+"px",height:this.chartHeight+"px"},p.body),i=this.renderTo.style.width,o=this.renderTo.style.height,s=r.exporting.sourceWidth||r.chart.width||/px$/.test(i)&&parseInt(i,10)||(r.isGantt?800:600),d=r.exporting.sourceHeight||r.chart.height||/px$/.test(o)&&parseInt(o,10)||400;v(r.chart,{animation:!1,renderTo:n,forExport:!0,renderer:"SVGRenderer",width:s,height:d}),r.exporting.enabled=!1,delete r.data,r.series=[],this.series.forEach(function(e){(a=T(e.userOptions,{animation:!1,enableMouseTracking:!1,showCheckbox:!1,visible:e.visible})).isInternal||r.series.push(a)});let l={};this.axes.forEach(function(e){e.userOptions.internalKey||(e.userOptions.internalKey=A()),e.options.isInternal||(l[e.coll]||(l[e.coll]=!0,r[e.coll]=[]),r[e.coll].push(T(e.userOptions,{visible:e.visible,type:e.type,uniqueNames:e.uniqueNames})))}),r.colorAxis=this.userOptions.colorAxis;let c=new this.constructor(r,this.callback);return e&&["xAxis","yAxis","series"].forEach(function(t){let a={};e[t]&&(a[t]=e[t],c.update(a))}),this.axes.forEach(function(e){let t=$(c.axes,function(t){return t.options.internalKey===e.userOptions.internalKey}),a=e.getExtremes(),r=a.userMin,n=a.userMax;t&&(void 0!==r&&r!==t.min||void 0!==n&&n!==t.max)&&t.setExtremes(r,n,!0,!1)}),t=c.getChartHTML(),b(this,"getSVG",{chartCopy:c}),t=this.sanitizeSVG(t,r),r=null,c.destroy(),y(n),t}function E(e,t){let a=this.options.exporting;return this.getSVG(T({chart:{borderRadius:0}},a.chartOptions,t,{exporting:{sourceWidth:e&&e.sourceWidth||a.sourceWidth,sourceHeight:e&&e.sourceHeight||a.sourceHeight}}))}function H(){let e,a=t.inlineAllowlist,r={},n=p.createElement("iframe");g(n,{width:"1px",height:"1px",visibility:"hidden"}),p.body.appendChild(n);let i=n.contentWindow&&n.contentWindow.document;i&&i.body.appendChild(i.createElementNS(m,"svg")),function t(n){let o,d,l,u,p,m,f={};if(i&&1===n.nodeType&&-1===S.indexOf(n.nodeName)){if(o=I.getComputedStyle(n,null),d="svg"===n.nodeName?{}:I.getComputedStyle(n.parentNode,null),!r[n.nodeName]){e=i.getElementsByTagName("svg")[0],l=i.createElementNS(n.namespaceURI,n.nodeName),e.appendChild(l);let t=I.getComputedStyle(l,null),a={};for(let e in t)e.length<1e3&&"string"==typeof t[e]&&!/^\d+$/.test(e)&&(a[e]=t[e]);r[n.nodeName]=a,"text"===n.nodeName&&delete r.text.fill,e.removeChild(l)}for(let e in o)(s.isFirefox||s.isMS||s.isSafari||Object.hasOwnProperty.call(o,e))&&function(e,t){if(u=p=!1,a.length){for(m=a.length;m--&&!p;)p=a[m].test(t);u=!p}for("transform"===t&&"none"===e&&(u=!0),m=c.length;m--&&!u;){if(t.length>1e3)throw Error("Input too long");u=c[m].test(t)||"function"==typeof e}!u&&(d[t]!==e||"svg"===n.nodeName)&&r[n.nodeName][t]!==e&&(j&&-1===j.indexOf(t)?f[t]=e:e&&n.setAttribute(t.replace(/[A-Z]/g,function(e){return"-"+e.toLowerCase()}),e))}(o[e],e);if(g(n,f),"svg"===n.nodeName&&n.setAttribute("stroke-width","1px"),"text"===n.nodeName)return;[].forEach.call(n.children||n.childNodes,t)}}(this.container.querySelector("svg")),e.parentNode.removeChild(e),n.parentNode.removeChild(n)}function N(e){let{scrollablePlotArea:t}=this;(t?[t.fixedDiv,t.scrollingContainer]:[this.container]).forEach(function(t){e.appendChild(t)})}function W(){let e=this,t=(t,a,r)=>{e.isDirtyExporting=!0,T(!0,e.options[t],a),_(r,!0)&&e.redraw()};e.exporting={update:function(e,a){t("exporting",e,a)}},a.compose(e).navigation.addUpdate((e,a)=>{t("navigation",e,a)})}function q(){let e=this;e.isPrinting||(r=e,s.isSafari||e.beforePrint(),setTimeout(()=>{I.focus(),I.print(),s.isSafari||setTimeout(()=>{e.afterPrint()},1e3)},1))}function J(){let e=this,t=e.options.exporting,a=t.buttons,r=e.isDirtyExporting||!e.exportSVGElements;e.buttonOffset=0,e.isDirtyExporting&&e.destroyExport(),r&&!1!==t.enabled&&(e.exportEvents=[],e.exportingGroup=e.exportingGroup||e.renderer.g("exporting-group").attr({zIndex:3}).add(),C(a,function(t){e.addButton(t)}),e.isDirtyExporting=!1)}function G(e,t){let a=e.indexOf("</svg>")+6,r=e.substr(a);return e=e.substr(0,a),t&&t.exporting&&t.exporting.allowHTML&&r&&(r='<foreignObject x="0" y="0" width="'+t.chart.width+'" height="'+t.chart.height+'"><body xmlns="http://www.w3.org/1999/xhtml">'+r.replace(/(<(?:img|br).*?(?=\>))>/g,"$1 />")+"</body></foreignObject>",e=e.replace("</svg>",r+"</svg>")),e=e.replace(/zIndex="[^"]+"/g,"").replace(/symbolName="[^"]+"/g,"").replace(/jQuery\d+="[^"]+"/g,"").replace(/url\(("|&quot;)(.*?)("|&quot;)\;?\)/g,"url($2)").replace(/url\([^#]+#/g,"url(#").replace(/<svg /,'<svg xmlns:xlink="http://www.w3.org/1999/xlink" ').replace(/ (NS\d+\:)?href=/g," xlink:href=").replace(/\n+/g," ").replace(/(fill|stroke)="rgba\(([ \d]+,[ \d]+,[ \d]+),([ \d\.]+)\)"/g,'$1="rgb($2)" $1-opacity="$3"').replace(/&nbsp;/g," ").replace(/&shy;/g,"­")}t.compose=function(e,t){i.compose(t),o.compose(e);let a=e.prototype;a.exportChart||(a.afterPrint=D,a.exportChart=L,a.inlineStyles=H,a.print=q,a.sanitizeSVG=G,a.getChartHTML=z,a.getSVG=k,a.getSVGForExport=E,a.getFilename=M,a.moveContainers=N,a.beforePrint=O,a.contextMenu=R,a.addButton=P,a.destroyExport=B,a.renderExporting=J,a.callbacks.push(F),f(e,"init",W),s.isSafari&&I.matchMedia("print").addListener(function(e){r&&(e.matches?r.beforePrint():r.afterPrint())}),u.exporting=T(n.exporting,u.exporting),u.lang=T(n.lang,u.lang),u.navigation=T(n.navigation,u.navigation))}}(c||(c={})),c}),a(t,"masters/modules/exporting.src.js",[t["Core/Globals.js"],t["Extensions/Exporting/Exporting.js"],t["Core/HttpUtilities.js"]],function(e,t,a){return e.HttpUtilities=e.HttpUtilities||a,e.ajax=e.HttpUtilities.ajax,e.getJSON=e.HttpUtilities.getJSON,e.post=e.HttpUtilities.post,t.compose(e.Chart,e.Renderer),e})},t.exports?(r.default=r,t.exports=r):"function"==typeof define&&define.amd?(r(n=e.r(498981)),r.Highcharts=n,void 0!==r&&e.v(r)):r("u">typeof Highcharts?Highcharts:void 0)},119134,(e,t,a)=>{var r,n,i,o="__lodash_hash_undefined__",s="[object Arguments]",d="[object Array]",l="[object Boolean]",c="[object Date]",u="[object Error]",p="[object Function]",m="[object Map]",I="[object Number]",f="[object Object]",g="[object Promise]",h="[object RegExp]",y="[object Set]",v="[object String]",$="[object WeakMap]",b="[object ArrayBuffer]",x="[object DataView]",T=/^\[object .+?Constructor\]$/,C=/^(?:0|[1-9]\d*)$/,_={};_["[object Float32Array]"]=_["[object Float64Array]"]=_["[object Int8Array]"]=_["[object Int16Array]"]=_["[object Int32Array]"]=_["[object Uint8Array]"]=_["[object Uint8ClampedArray]"]=_["[object Uint16Array]"]=_["[object Uint32Array]"]=!0,_[s]=_[d]=_[b]=_[l]=_[x]=_[c]=_[u]=_[p]=_[m]=_[I]=_[f]=_[h]=_[y]=_[v]=_[$]=!1;var w=e.g&&e.g.Object===Object&&e.g,A="object"==typeof self&&self&&self.Object===Object&&self,j=w||A||Function("return this")(),S=a&&!a.nodeType&&a,P=S&&t&&!t.nodeType&&t,D=P&&P.exports===S,O=D&&w.process,F=function(){try{return O&&O.binding&&O.binding("util")}catch(e){}}(),R=F&&F.isTypedArray;function B(e){var t=-1,a=Array(e.size);return e.forEach(function(e,r){a[++t]=[r,e]}),a}function L(e){var t=-1,a=Array(e.size);return e.forEach(function(e){a[++t]=e}),a}var z=Array.prototype,M=Function.prototype,k=Object.prototype,E=j["__core-js_shared__"],H=M.toString,N=k.hasOwnProperty,W=(r=/[^.]+$/.exec(E&&E.keys&&E.keys.IE_PROTO||""))?"Symbol(src)_1."+r:"",q=k.toString,J=RegExp("^"+H.call(N).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),G=D?j.Buffer:void 0,V=j.Symbol,Q=j.Uint8Array,Y=k.propertyIsEnumerable,U=z.splice,X=V?V.toStringTag:void 0,K=Object.getOwnPropertySymbols,Z=G?G.isBuffer:void 0,ee=(n=Object.keys,i=Object,function(e){return n(i(e))}),et=e_(j,"DataView"),ea=e_(j,"Map"),er=e_(j,"Promise"),en=e_(j,"Set"),ei=e_(j,"WeakMap"),eo=e_(Object,"create"),es=ej(et),ed=ej(ea),el=ej(er),ec=ej(en),eu=ej(ei),ep=V?V.prototype:void 0,em=ep?ep.valueOf:void 0;function eI(e){var t=-1,a=null==e?0:e.length;for(this.clear();++t<a;){var r=e[t];this.set(r[0],r[1])}}function ef(e){var t=-1,a=null==e?0:e.length;for(this.clear();++t<a;){var r=e[t];this.set(r[0],r[1])}}function eg(e){var t=-1,a=null==e?0:e.length;for(this.clear();++t<a;){var r=e[t];this.set(r[0],r[1])}}function eh(e){var t=-1,a=null==e?0:e.length;for(this.__data__=new eg;++t<a;)this.add(e[t])}function ey(e){var t=this.__data__=new ef(e);this.size=t.size}function ev(e,t){for(var a=e.length;a--;)if(eS(e[a][0],t))return a;return -1}function e$(e){var t;return null==e?void 0===e?"[object Undefined]":"[object Null]":X&&X in Object(e)?function(e){var t=N.call(e,X),a=e[X];try{e[X]=void 0;var r=!0}catch(e){}var n=q.call(e);return r&&(t?e[X]=a:delete e[X]),n}(e):(t=e,q.call(t))}function eb(e){return eL(e)&&e$(e)==s}function ex(e,t,a,r,n,i){var o=1&a,s=e.length,d=t.length;if(s!=d&&!(o&&d>s))return!1;var l=i.get(e);if(l&&i.get(t))return l==t;var c=-1,u=!0,p=2&a?new eh:void 0;for(i.set(e,t),i.set(t,e);++c<s;){var m=e[c],I=t[c];if(r)var f=o?r(I,m,c,t,e,i):r(m,I,c,e,t,i);if(void 0!==f){if(f)continue;u=!1;break}if(p){if(!function(e,t){for(var a=-1,r=null==e?0:e.length;++a<r;)if(t(e[a],a,e))return!0;return!1}(t,function(e,t){if(!p.has(t)&&(m===e||n(m,e,a,r,i)))return p.push(t)})){u=!1;break}}else if(!(m===I||n(m,I,a,r,i))){u=!1;break}}return i.delete(e),i.delete(t),u}function eT(e){var t;return t=eM(e),eD(e)?t:function(e,t){for(var a=-1,r=t.length,n=e.length;++a<r;)e[n+a]=t[a];return e}(t,ew(e))}function eC(e,t){var a,r,n=e.__data__;return("string"==(r=typeof(a=t))||"number"==r||"symbol"==r||"boolean"==r?"__proto__"!==a:null===a)?n["string"==typeof t?"string":"hash"]:n.map}function e_(e,t){var a,r=null==e?void 0:e[t];return!(!eB(r)||(a=r,W&&W in a))&&(eF(r)?J:T).test(ej(r))?r:void 0}eI.prototype.clear=function(){this.__data__=eo?eo(null):{},this.size=0},eI.prototype.delete=function(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=!!t,t},eI.prototype.get=function(e){var t=this.__data__;if(eo){var a=t[e];return a===o?void 0:a}return N.call(t,e)?t[e]:void 0},eI.prototype.has=function(e){var t=this.__data__;return eo?void 0!==t[e]:N.call(t,e)},eI.prototype.set=function(e,t){var a=this.__data__;return this.size+=+!this.has(e),a[e]=eo&&void 0===t?o:t,this},ef.prototype.clear=function(){this.__data__=[],this.size=0},ef.prototype.delete=function(e){var t=this.__data__,a=ev(t,e);return!(a<0)&&(a==t.length-1?t.pop():U.call(t,a,1),--this.size,!0)},ef.prototype.get=function(e){var t=this.__data__,a=ev(t,e);return a<0?void 0:t[a][1]},ef.prototype.has=function(e){return ev(this.__data__,e)>-1},ef.prototype.set=function(e,t){var a=this.__data__,r=ev(a,e);return r<0?(++this.size,a.push([e,t])):a[r][1]=t,this},eg.prototype.clear=function(){this.size=0,this.__data__={hash:new eI,map:new(ea||ef),string:new eI}},eg.prototype.delete=function(e){var t=eC(this,e).delete(e);return this.size-=!!t,t},eg.prototype.get=function(e){return eC(this,e).get(e)},eg.prototype.has=function(e){return eC(this,e).has(e)},eg.prototype.set=function(e,t){var a=eC(this,e),r=a.size;return a.set(e,t),this.size+=+(a.size!=r),this},eh.prototype.add=eh.prototype.push=function(e){return this.__data__.set(e,o),this},eh.prototype.has=function(e){return this.__data__.has(e)},ey.prototype.clear=function(){this.__data__=new ef,this.size=0},ey.prototype.delete=function(e){var t=this.__data__,a=t.delete(e);return this.size=t.size,a},ey.prototype.get=function(e){return this.__data__.get(e)},ey.prototype.has=function(e){return this.__data__.has(e)},ey.prototype.set=function(e,t){var a=this.__data__;if(a instanceof ef){var r=a.__data__;if(!ea||r.length<199)return r.push([e,t]),this.size=++a.size,this;a=this.__data__=new eg(r)}return a.set(e,t),this.size=a.size,this};var ew=K?function(e){return null==e?[]:function(e,t){for(var a=-1,r=null==e?0:e.length,n=0,i=[];++a<r;){var o=e[a];t(o,a,e)&&(i[n++]=o)}return i}(K(e=Object(e)),function(t){return Y.call(e,t)})}:function(){return[]},eA=e$;function ej(e){if(null!=e){try{return H.call(e)}catch(e){}try{return e+""}catch(e){}}return""}function eS(e,t){return e===t||e!=e&&t!=t}(et&&eA(new et(new ArrayBuffer(1)))!=x||ea&&eA(new ea)!=m||er&&eA(er.resolve())!=g||en&&eA(new en)!=y||ei&&eA(new ei)!=$)&&(eA=function(e){var t=e$(e),a=t==f?e.constructor:void 0,r=a?ej(a):"";if(r)switch(r){case es:return x;case ed:return m;case el:return g;case ec:return y;case eu:return $}return t});var eP=eb(function(){return arguments}())?eb:function(e){return eL(e)&&N.call(e,"callee")&&!Y.call(e,"callee")},eD=Array.isArray,eO=Z||function(){return!1};function eF(e){if(!eB(e))return!1;var t=e$(e);return t==p||"[object GeneratorFunction]"==t||"[object AsyncFunction]"==t||"[object Proxy]"==t}function eR(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=0x1fffffffffffff}function eB(e){var t=typeof e;return null!=e&&("object"==t||"function"==t)}function eL(e){return null!=e&&"object"==typeof e}var ez=R?function(e){return R(e)}:function(e){return eL(e)&&eR(e.length)&&!!_[e$(e)]};function eM(e){return null!=e&&eR(e.length)&&!eF(e)?function(e){var t,a,r=eD(e),n=!r&&eP(e),i=!r&&!n&&eO(e),o=!r&&!n&&!i&&ez(e),s=r||n||i||o,d=s?function(e,t){for(var a=-1,r=Array(e);++a<e;)r[a]=t(a);return r}(e.length,String):[],l=d.length;for(var c in e){N.call(e,c)&&!(s&&("length"==c||i&&("offset"==c||"parent"==c)||o&&("buffer"==c||"byteLength"==c||"byteOffset"==c)||(t=c,(a=null==(a=l)?0x1fffffffffffff:a)&&("number"==typeof t||C.test(t))&&t>-1&&t%1==0&&t<a)))&&d.push(c)}return d}(e):function(e){if(a=(t=e)&&t.constructor,t!==("function"==typeof a&&a.prototype||k))return ee(e);var t,a,r=[];for(var n in Object(e))N.call(e,n)&&"constructor"!=n&&r.push(n);return r}(e)}t.exports=function(e,t){return function e(t,a,r,n,i){return t===a||(null!=t&&null!=a&&(eL(t)||eL(a))?function(e,t,a,r,n,i){var o=eD(e),p=eD(t),g=o?d:eA(e),$=p?d:eA(t);g=g==s?f:g,$=$==s?f:$;var T=g==f,C=$==f,_=g==$;if(_&&eO(e)){if(!eO(t))return!1;o=!0,T=!1}if(_&&!T)return i||(i=new ey),o||ez(e)?ex(e,t,a,r,n,i):function(e,t,a,r,n,i,o){switch(a){case x:if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)break;e=e.buffer,t=t.buffer;case b:if(e.byteLength!=t.byteLength||!i(new Q(e),new Q(t)))break;return!0;case l:case c:case I:return eS(+e,+t);case u:return e.name==t.name&&e.message==t.message;case h:case v:return e==t+"";case m:var s=B;case y:var d=1&r;if(s||(s=L),e.size!=t.size&&!d)break;var p=o.get(e);if(p)return p==t;r|=2,o.set(e,t);var f=ex(s(e),s(t),r,n,i,o);return o.delete(e),f;case"[object Symbol]":if(em)return em.call(e)==em.call(t)}return!1}(e,t,g,a,r,n,i);if(!(1&a)){var w=T&&N.call(e,"__wrapped__"),A=C&&N.call(t,"__wrapped__");if(w||A){var j=w?e.value():e,S=A?t.value():t;return i||(i=new ey),n(j,S,a,r,i)}}return!!_&&(i||(i=new ey),function(e,t,a,r,n,i){var o=1&a,s=eT(e),d=s.length;if(d!=eT(t).length&&!o)return!1;for(var l=d;l--;){var c=s[l];if(!(o?c in t:N.call(t,c)))return!1}var u=i.get(e);if(u&&i.get(t))return u==t;var p=!0;i.set(e,t),i.set(t,e);for(var m=o;++l<d;){var I=e[c=s[l]],f=t[c];if(r)var g=o?r(f,I,c,t,e,i):r(I,f,c,e,t,i);if(!(void 0===g?I===f||n(I,f,a,r,i):g)){p=!1;break}m||(m="constructor"==c)}if(p&&!m){var h=e.constructor,y=t.constructor;h!=y&&"constructor"in e&&"constructor"in t&&!("function"==typeof h&&h instanceof h&&"function"==typeof y&&y instanceof y)&&(p=!1)}return i.delete(e),i.delete(t),p}(e,t,a,r,n,i))}(t,a,r,n,e,i):t!=t&&a!=a)}(e,t)}},978444,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),Object.defineProperty(a,"DraggableCore",{enumerable:!0,get:function(){return c.default}}),a.default=void 0;var r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=m(void 0);if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var i=r?Object.getOwnPropertyDescriptor(e,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=e[n]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),n=p(e.r(691567)),i=p(e.r(730943)),o=p(e.r(753892)),s=e.r(976636),d=e.r(301461),l=e.r(431223),c=p(e.r(497840)),u=p(e.r(62029));function p(e){return e&&e.__esModule?e:{default:e}}function m(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(m=function(e){return e?a:t})(e)}function I(){return(I=Object.assign.bind()).apply(this,arguments)}function f(e,t,a){var r;return(t="symbol"==typeof(r=function(e,t){if("object"!=typeof e||null===e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=typeof r)return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(t,"string"))?r:String(r))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}class g extends r.Component{static getDerivedStateFromProps(e,t){let{position:a}=e,{prevPropsPosition:r}=t;return a&&(!r||a.x!==r.x||a.y!==r.y)?((0,u.default)("Draggable: getDerivedStateFromProps %j",{position:a,prevPropsPosition:r}),{x:a.x,y:a.y,prevPropsPosition:{...a}}):null}constructor(e){super(e),f(this,"onDragStart",(e,t)=>{if((0,u.default)("Draggable: onDragStart: %j",t),!1===this.props.onStart(e,(0,d.createDraggableData)(this,t)))return!1;this.setState({dragging:!0,dragged:!0})}),f(this,"onDrag",(e,t)=>{if(!this.state.dragging)return!1;(0,u.default)("Draggable: onDrag: %j",t);let a=(0,d.createDraggableData)(this,t),r={x:a.x,y:a.y,slackX:0,slackY:0};if(this.props.bounds){let{x:e,y:t}=r;r.x+=this.state.slackX,r.y+=this.state.slackY;let[n,i]=(0,d.getBoundPosition)(this,r.x,r.y);r.x=n,r.y=i,r.slackX=this.state.slackX+(e-r.x),r.slackY=this.state.slackY+(t-r.y),a.x=r.x,a.y=r.y,a.deltaX=r.x-this.state.x,a.deltaY=r.y-this.state.y}if(!1===this.props.onDrag(e,a))return!1;this.setState(r)}),f(this,"onDragStop",(e,t)=>{if(!this.state.dragging||!1===this.props.onStop(e,(0,d.createDraggableData)(this,t)))return!1;(0,u.default)("Draggable: onDragStop: %j",t);let a={dragging:!1,slackX:0,slackY:0};if(this.props.position){let{x:e,y:t}=this.props.position;a.x=e,a.y=t}this.setState(a)}),this.state={dragging:!1,dragged:!1,x:e.position?e.position.x:e.defaultPosition.x,y:e.position?e.position.y:e.defaultPosition.y,prevPropsPosition:{...e.position},slackX:0,slackY:0,isElementSVG:!1},e.position&&!(e.onDrag||e.onStop)&&console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.")}componentDidMount(){void 0!==window.SVGElement&&this.findDOMNode()instanceof window.SVGElement&&this.setState({isElementSVG:!0})}componentWillUnmount(){this.setState({dragging:!1})}findDOMNode(){var e,t;return null!=(e=null==(t=this.props)||null==(t=t.nodeRef)?void 0:t.current)?e:i.default.findDOMNode(this)}render(){let{axis:e,bounds:t,children:a,defaultPosition:n,defaultClassName:i,defaultClassNameDragging:l,defaultClassNameDragged:u,position:p,positionOffset:m,scale:f,...g}=this.props,h={},y=null,v=!p||this.state.dragging,$=p||n,b={x:(0,d.canDragX)(this)&&v?this.state.x:$.x,y:(0,d.canDragY)(this)&&v?this.state.y:$.y};this.state.isElementSVG?y=(0,s.createSVGTransform)(b,m):h=(0,s.createCSSTransform)(b,m);let x=(0,o.default)(a.props.className||"",i,{[l]:this.state.dragging,[u]:this.state.dragged});return r.createElement(c.default,I({},g,{onStart:this.onDragStart,onDrag:this.onDrag,onStop:this.onDragStop}),r.cloneElement(r.Children.only(a),{className:x,style:{...a.props.style,...h},transform:y}))}}a.default=g,f(g,"displayName","Draggable"),f(g,"propTypes",{...c.default.propTypes,axis:n.default.oneOf(["both","x","y","none"]),bounds:n.default.oneOfType([n.default.shape({left:n.default.number,right:n.default.number,top:n.default.number,bottom:n.default.number}),n.default.string,n.default.oneOf([!1])]),defaultClassName:n.default.string,defaultClassNameDragging:n.default.string,defaultClassNameDragged:n.default.string,defaultPosition:n.default.shape({x:n.default.number,y:n.default.number}),positionOffset:n.default.shape({x:n.default.oneOfType([n.default.number,n.default.string]),y:n.default.oneOfType([n.default.number,n.default.string])}),position:n.default.shape({x:n.default.number,y:n.default.number}),className:l.dontSetMe,style:l.dontSetMe,transform:l.dontSetMe}),f(g,"defaultProps",{...c.default.defaultProps,axis:"both",bounds:!1,defaultClassName:"react-draggable",defaultClassNameDragging:"react-draggable-dragging",defaultClassNameDragged:"react-draggable-dragged",defaultPosition:{x:0,y:0},scale:1})},497840,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=u(void 0);if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var i=r?Object.getOwnPropertyDescriptor(e,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=e[n]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),n=c(e.r(691567)),i=c(e.r(730943)),o=e.r(976636),s=e.r(301461),d=e.r(431223),l=c(e.r(62029));function c(e){return e&&e.__esModule?e:{default:e}}function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(u=function(e){return e?a:t})(e)}function p(e,t,a){var r;return(t="symbol"==typeof(r=function(e,t){if("object"!=typeof e||null===e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=typeof r)return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(t,"string"))?r:String(r))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}let m={start:"touchstart",move:"touchmove",stop:"touchend"},I={start:"mousedown",move:"mousemove",stop:"mouseup"},f=I;class g extends r.Component{constructor(){super(...arguments),p(this,"dragging",!1),p(this,"lastX",0/0),p(this,"lastY",0/0),p(this,"touchIdentifier",null),p(this,"mounted",!1),p(this,"handleDragStart",e=>{if(this.props.onMouseDown(e),!this.props.allowAnyClick&&"number"==typeof e.button&&0!==e.button)return!1;let t=this.findDOMNode();if(!t||!t.ownerDocument||!t.ownerDocument.body)throw Error("<DraggableCore> not mounted on DragStart!");let{ownerDocument:a}=t;if(this.props.disabled||!(e.target instanceof a.defaultView.Node)||this.props.handle&&!(0,o.matchesSelectorAndParentsTo)(e.target,this.props.handle,t)||this.props.cancel&&(0,o.matchesSelectorAndParentsTo)(e.target,this.props.cancel,t))return;"touchstart"===e.type&&e.preventDefault();let r=(0,o.getTouchIdentifier)(e);this.touchIdentifier=r;let n=(0,s.getControlPosition)(e,r,this);if(null==n)return;let{x:i,y:d}=n,c=(0,s.createCoreData)(this,i,d);(0,l.default)("DraggableCore: handleDragStart: %j",c),(0,l.default)("calling",this.props.onStart),!1!==this.props.onStart(e,c)&&!1!==this.mounted&&(this.props.enableUserSelectHack&&(0,o.addUserSelectStyles)(a),this.dragging=!0,this.lastX=i,this.lastY=d,(0,o.addEvent)(a,f.move,this.handleDrag),(0,o.addEvent)(a,f.stop,this.handleDragStop))}),p(this,"handleDrag",e=>{let t=(0,s.getControlPosition)(e,this.touchIdentifier,this);if(null==t)return;let{x:a,y:r}=t;if(Array.isArray(this.props.grid)){let e=a-this.lastX,t=r-this.lastY;if([e,t]=(0,s.snapToGrid)(this.props.grid,e,t),!e&&!t)return;a=this.lastX+e,r=this.lastY+t}let n=(0,s.createCoreData)(this,a,r);if((0,l.default)("DraggableCore: handleDrag: %j",n),!1===this.props.onDrag(e,n)||!1===this.mounted){try{this.handleDragStop(new MouseEvent("mouseup"))}catch(t){let e=document.createEvent("MouseEvents");e.initMouseEvent("mouseup",!0,!0,window,0,0,0,0,0,!1,!1,!1,!1,0,null),this.handleDragStop(e)}return}this.lastX=a,this.lastY=r}),p(this,"handleDragStop",e=>{if(!this.dragging)return;let t=(0,s.getControlPosition)(e,this.touchIdentifier,this);if(null==t)return;let{x:a,y:r}=t;if(Array.isArray(this.props.grid)){let e=a-this.lastX||0,t=r-this.lastY||0;[e,t]=(0,s.snapToGrid)(this.props.grid,e,t),a=this.lastX+e,r=this.lastY+t}let n=(0,s.createCoreData)(this,a,r);if(!1===this.props.onStop(e,n)||!1===this.mounted)return!1;let i=this.findDOMNode();i&&this.props.enableUserSelectHack&&(0,o.removeUserSelectStyles)(i.ownerDocument),(0,l.default)("DraggableCore: handleDragStop: %j",n),this.dragging=!1,this.lastX=0/0,this.lastY=0/0,i&&((0,l.default)("DraggableCore: Removing handlers"),(0,o.removeEvent)(i.ownerDocument,f.move,this.handleDrag),(0,o.removeEvent)(i.ownerDocument,f.stop,this.handleDragStop))}),p(this,"onMouseDown",e=>(f=I,this.handleDragStart(e))),p(this,"onMouseUp",e=>(f=I,this.handleDragStop(e))),p(this,"onTouchStart",e=>(f=m,this.handleDragStart(e))),p(this,"onTouchEnd",e=>(f=m,this.handleDragStop(e)))}componentDidMount(){this.mounted=!0;let e=this.findDOMNode();e&&(0,o.addEvent)(e,m.start,this.onTouchStart,{passive:!1})}componentWillUnmount(){this.mounted=!1;let e=this.findDOMNode();if(e){let{ownerDocument:t}=e;(0,o.removeEvent)(t,I.move,this.handleDrag),(0,o.removeEvent)(t,m.move,this.handleDrag),(0,o.removeEvent)(t,I.stop,this.handleDragStop),(0,o.removeEvent)(t,m.stop,this.handleDragStop),(0,o.removeEvent)(e,m.start,this.onTouchStart,{passive:!1}),this.props.enableUserSelectHack&&(0,o.removeUserSelectStyles)(t)}}findDOMNode(){var e,t;return null!=(e=this.props)&&e.nodeRef?null==(t=this.props)||null==(t=t.nodeRef)?void 0:t.current:i.default.findDOMNode(this)}render(){return r.cloneElement(r.Children.only(this.props.children),{onMouseDown:this.onMouseDown,onMouseUp:this.onMouseUp,onTouchEnd:this.onTouchEnd})}}a.default=g,p(g,"displayName","DraggableCore"),p(g,"propTypes",{allowAnyClick:n.default.bool,children:n.default.node.isRequired,disabled:n.default.bool,enableUserSelectHack:n.default.bool,offsetParent:function(e,t){if(e[t]&&1!==e[t].nodeType)throw Error("Draggable's offsetParent must be a DOM Node.")},grid:n.default.arrayOf(n.default.number),handle:n.default.string,cancel:n.default.string,nodeRef:n.default.object,onStart:n.default.func,onDrag:n.default.func,onStop:n.default.func,onMouseDown:n.default.func,scale:n.default.number,className:d.dontSetMe,style:d.dontSetMe,transform:d.dontSetMe}),p(g,"defaultProps",{allowAnyClick:!1,disabled:!1,enableUserSelectHack:!0,onStart:function(){},onDrag:function(){},onStop:function(){},onMouseDown:function(){},scale:1})},161565,(e,t,a)=>{"use strict";let{default:r,DraggableCore:n}=e.r(978444);t.exports=r,t.exports.default=r,t.exports.DraggableCore=n},976636,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.addClassName=l,a.addEvent=function(e,t,a,r){if(!e)return;let n={capture:!0,...r};e.addEventListener?e.addEventListener(t,a,n):e.attachEvent?e.attachEvent("on"+t,a):e["on"+t]=a},a.addUserSelectStyles=function(e){if(!e)return;let t=e.getElementById("react-draggable-style-el");t||((t=e.createElement("style")).type="text/css",t.id="react-draggable-style-el",t.innerHTML=".react-draggable-transparent-selection *::-moz-selection {all: inherit;}\n",t.innerHTML+=".react-draggable-transparent-selection *::selection {all: inherit;}\n",e.getElementsByTagName("head")[0].appendChild(t)),e.body&&l(e.body,"react-draggable-transparent-selection")},a.createCSSTransform=function(e,t){let a=d(e,t,"px");return{[(0,n.browserPrefixToKey)("transform",n.default)]:a}},a.createSVGTransform=function(e,t){return d(e,t,"")},a.getTouch=function(e,t){return e.targetTouches&&(0,r.findInArray)(e.targetTouches,e=>t===e.identifier)||e.changedTouches&&(0,r.findInArray)(e.changedTouches,e=>t===e.identifier)},a.getTouchIdentifier=function(e){return e.targetTouches&&e.targetTouches[0]?e.targetTouches[0].identifier:e.changedTouches&&e.changedTouches[0]?e.changedTouches[0].identifier:void 0},a.getTranslation=d,a.innerHeight=function(e){let t=e.clientHeight,a=e.ownerDocument.defaultView.getComputedStyle(e);return t-=(0,r.int)(a.paddingTop),t-=(0,r.int)(a.paddingBottom)},a.innerWidth=function(e){let t=e.clientWidth,a=e.ownerDocument.defaultView.getComputedStyle(e);return t-=(0,r.int)(a.paddingLeft),t-=(0,r.int)(a.paddingRight)},a.matchesSelector=s,a.matchesSelectorAndParentsTo=function(e,t,a){let r=e;do{if(s(r,t))return!0;if(r===a)break;r=r.parentNode}while(r)return!1},a.offsetXYFromParent=function(e,t,a){let r=t===t.ownerDocument.body?{left:0,top:0}:t.getBoundingClientRect();return{x:(e.clientX+t.scrollLeft-r.left)/a,y:(e.clientY+t.scrollTop-r.top)/a}},a.outerHeight=function(e){let t=e.clientHeight,a=e.ownerDocument.defaultView.getComputedStyle(e);return t+=(0,r.int)(a.borderTopWidth),t+=(0,r.int)(a.borderBottomWidth)},a.outerWidth=function(e){let t=e.clientWidth,a=e.ownerDocument.defaultView.getComputedStyle(e);return t+=(0,r.int)(a.borderLeftWidth),t+=(0,r.int)(a.borderRightWidth)},a.removeClassName=c,a.removeEvent=function(e,t,a,r){if(!e)return;let n={capture:!0,...r};e.removeEventListener?e.removeEventListener(t,a,n):e.detachEvent?e.detachEvent("on"+t,a):e["on"+t]=null},a.removeUserSelectStyles=function(e){if(e)try{if(e.body&&c(e.body,"react-draggable-transparent-selection"),e.selection)e.selection.empty();else{let t=(e.defaultView||window).getSelection();t&&"Caret"!==t.type&&t.removeAllRanges()}}catch(e){}};var r=e.r(431223),n=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=i(void 0);if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var o=r?Object.getOwnPropertyDescriptor(e,n):null;o&&(o.get||o.set)?Object.defineProperty(a,n,o):a[n]=e[n]}return a.default=e,t&&t.set(e,a),a}(e.r(66228));function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(i=function(e){return e?a:t})(e)}let o="";function s(e,t){return o||(o=(0,r.findInArray)(["matches","webkitMatchesSelector","mozMatchesSelector","msMatchesSelector","oMatchesSelector"],function(t){return(0,r.isFunction)(e[t])})),!!(0,r.isFunction)(e[o])&&e[o](t)}function d(e,t,a){let{x:r,y:n}=e,i="translate(".concat(r).concat(a,",").concat(n).concat(a,")");if(t){let e="".concat("string"==typeof t.x?t.x:t.x+a),r="".concat("string"==typeof t.y?t.y:t.y+a);i="translate(".concat(e,", ").concat(r,")")+i}return i}function l(e,t){e.classList?e.classList.add(t):e.className.match(new RegExp("(?:^|\\s)".concat(t,"(?!\\S)")))||(e.className+=" ".concat(t))}function c(e,t){e.classList?e.classList.remove(t):e.className=e.className.replace(RegExp("(?:^|\\s)".concat(t,"(?!\\S)"),"g"),"")}},66228,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.browserPrefixToKey=i,a.browserPrefixToStyle=function(e,t){return t?"-".concat(t.toLowerCase(),"-").concat(e):e},a.default=void 0,a.getPrefix=n;let r=["Moz","Webkit","O","ms"];function n(){var e;let t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"transform";if("u"<typeof window)return"";let a=null==(e=window.document)||null==(e=e.documentElement)?void 0:e.style;if(!a||t in a)return"";for(let e=0;e<r.length;e++)if(i(t,r[e])in a)return r[e];return""}function i(e,t){return t?"".concat(t).concat(function(e){let t="",a=!0;for(let r=0;r<e.length;r++)a?(t+=e[r].toUpperCase(),a=!1):"-"===e[r]?a=!0:t+=e[r];return t}(e)):e}a.default=n()},62029,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.default=function(){}},301461,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.canDragX=function(e){return"both"===e.props.axis||"x"===e.props.axis},a.canDragY=function(e){return"both"===e.props.axis||"y"===e.props.axis},a.createCoreData=function(e,t,a){let n=!(0,r.isNum)(e.lastX),o=i(e);return n?{node:o,deltaX:0,deltaY:0,lastX:t,lastY:a,x:t,y:a}:{node:o,deltaX:t-e.lastX,deltaY:a-e.lastY,lastX:e.lastX,lastY:e.lastY,x:t,y:a}},a.createDraggableData=function(e,t){let a=e.props.scale;return{node:t.node,x:e.state.x+t.deltaX/a,y:e.state.y+t.deltaY/a,deltaX:t.deltaX/a,deltaY:t.deltaY/a,lastX:e.state.x,lastY:e.state.y}},a.getBoundPosition=function(e,t,a){var o;if(!e.props.bounds)return[t,a];let{bounds:s}=e.props;s="string"==typeof s?s:{left:(o=s).left,top:o.top,right:o.right,bottom:o.bottom};let d=i(e);if("string"==typeof s){let e,{ownerDocument:t}=d,a=t.defaultView;if(!((e="parent"===s?d.parentNode:t.querySelector(s))instanceof a.HTMLElement))throw Error('Bounds selector "'+s+'" could not find an element.');let i=a.getComputedStyle(d),o=a.getComputedStyle(e);s={left:-d.offsetLeft+(0,r.int)(o.paddingLeft)+(0,r.int)(i.marginLeft),top:-d.offsetTop+(0,r.int)(o.paddingTop)+(0,r.int)(i.marginTop),right:(0,n.innerWidth)(e)-(0,n.outerWidth)(d)-d.offsetLeft+(0,r.int)(o.paddingRight)-(0,r.int)(i.marginRight),bottom:(0,n.innerHeight)(e)-(0,n.outerHeight)(d)-d.offsetTop+(0,r.int)(o.paddingBottom)-(0,r.int)(i.marginBottom)}}return(0,r.isNum)(s.right)&&(t=Math.min(t,s.right)),(0,r.isNum)(s.bottom)&&(a=Math.min(a,s.bottom)),(0,r.isNum)(s.left)&&(t=Math.max(t,s.left)),(0,r.isNum)(s.top)&&(a=Math.max(a,s.top)),[t,a]},a.getControlPosition=function(e,t,a){let r="number"==typeof t?(0,n.getTouch)(e,t):null;if("number"==typeof t&&!r)return null;let o=i(a),s=a.props.offsetParent||o.offsetParent||o.ownerDocument.body;return(0,n.offsetXYFromParent)(r||e,s,a.props.scale)},a.snapToGrid=function(e,t,a){return[Math.round(t/e[0])*e[0],Math.round(a/e[1])*e[1]]};var r=e.r(431223),n=e.r(976636);function i(e){let t=e.findDOMNode();if(!t)throw Error("<DraggableCore>: Unmounted during event!");return t}},431223,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.dontSetMe=function(e,t,a){if(e[t])return Error("Invalid prop ".concat(t," passed to ").concat(a," - do not set this, set it on the child."))},a.findInArray=function(e,t){for(let a=0,r=e.length;a<r;a++)if(t.apply(t,[e[a],a,e]))return e[a]},a.int=function(e){return parseInt(e,10)},a.isFunction=function(e){return"function"==typeof e||"[object Function]"===Object.prototype.toString.call(e)},a.isNum=function(e){return"number"==typeof e&&!isNaN(e)}},754975,(e,t,a)=>{"use strict";function r(e){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=p(e.r(191788)),i=p(e.r(691567)),o=e.r(161565),s=e.r(250252),d=e.r(535264),l=e.r(439540),c=e.r(579125),u=p(e.r(479936));function p(e){return e&&e.__esModule?e:{default:e}}function m(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function I(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?m(Object(a),!0).forEach(function(t){y(e,t,a[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):m(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function f(e,t){return(f=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function g(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function h(e){return(h=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function y(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var v=function(e){if("function"!=typeof e&&null!==e)throw TypeError("Super expression must either be null or a function");c.prototype=Object.create(e&&e.prototype,{constructor:{value:c,writable:!0,configurable:!0}}),e&&f(c,e);var t,a,i=(t=function(){if("u"<typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}(),function(){var e,a=h(c);return e=t?Reflect.construct(a,arguments,h(this).constructor):a.apply(this,arguments),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");return g(e)}(this,e)});function c(){var e;if(!(this instanceof c))throw TypeError("Cannot call a class as a function");for(var t=arguments.length,a=Array(t),r=0;r<t;r++)a[r]=arguments[r];return y(g(e=i.call.apply(i,[this].concat(a))),"state",{resizing:null,dragging:null,className:""}),y(g(e),"elementRef",n.default.createRef()),y(g(e),"onDragStart",function(t,a){var r=a.node,n=e.props,i=n.onDragStart,o=n.transformScale;if(i){var s={top:0,left:0},d=r.offsetParent;if(d){var c=d.getBoundingClientRect(),u=r.getBoundingClientRect(),p=u.left/o,m=c.left/o,I=u.top/o,f=c.top/o;s.left=p-m+d.scrollLeft,s.top=I-f+d.scrollTop,e.setState({dragging:s});var h=(0,l.calcXY)(e.getPositionParams(),s.top,s.left,e.props.w,e.props.h),y=h.x,v=h.y;return i.call(g(e),e.props.i,y,v,{e:t,node:r,newPosition:s})}}}),y(g(e),"onDrag",function(t,a){var r=a.node,n=a.deltaX,i=a.deltaY,o=e.props.onDrag;if(o){if(!e.state.dragging)throw Error("onDrag called before onDragStart.");var s=e.state.dragging.top+i,d=e.state.dragging.left+n,c=e.props,u=c.isBounded,p=c.i,m=c.w,I=c.h,f=c.containerWidth,h=e.getPositionParams();if(u){var y=r.offsetParent;if(y){var v=e.props,$=v.margin,b=v.rowHeight,x=y.clientHeight-(0,l.calcGridItemWHPx)(I,b,$[1]);s=(0,l.clamp)(s,0,x);var T=(0,l.calcGridColWidth)(h),C=f-(0,l.calcGridItemWHPx)(m,T,$[0]);d=(0,l.clamp)(d,0,C)}}var _={top:s,left:d};e.setState({dragging:_});var w=(0,l.calcXY)(h,s,d,m,I),A=w.x,j=w.y;return o.call(g(e),p,A,j,{e:t,node:r,newPosition:_})}}),y(g(e),"onDragStop",function(t,a){var r=a.node,n=e.props.onDragStop;if(n){if(!e.state.dragging)throw Error("onDragEnd called before onDragStart.");var i=e.props,o=i.w,s=i.h,d=i.i,c=e.state.dragging,u=c.left,p=c.top;e.setState({dragging:null});var m=(0,l.calcXY)(e.getPositionParams(),p,u,o,s),I=m.x,f=m.y;return n.call(g(e),d,I,f,{e:t,node:r,newPosition:{top:p,left:u}})}}),y(g(e),"onResizeStop",function(t,a){e.onResizeHandler(t,a,"onResizeStop")}),y(g(e),"onResizeStart",function(t,a){e.onResizeHandler(t,a,"onResizeStart")}),y(g(e),"onResize",function(t,a){e.onResizeHandler(t,a,"onResize")}),e}return a=[{key:"shouldComponentUpdate",value:function(e,t){if(this.props.children!==e.children||this.props.droppingPosition!==e.droppingPosition)return!0;var a=(0,l.calcGridItemPosition)(this.getPositionParams(this.props),this.props.x,this.props.y,this.props.w,this.props.h,this.state),r=(0,l.calcGridItemPosition)(this.getPositionParams(e),e.x,e.y,e.w,e.h,t);return!(0,d.fastPositionEqual)(a,r)||this.props.useCSSTransforms!==e.useCSSTransforms}},{key:"componentDidMount",value:function(){this.moveDroppingItem({})}},{key:"componentDidUpdate",value:function(e){this.moveDroppingItem(e)}},{key:"moveDroppingItem",value:function(e){var t=this.props.droppingPosition;if(t){var a=this.elementRef.current;if(a){var r=e.droppingPosition||{left:0,top:0},n=this.state.dragging,i=n&&t.left!==r.left||t.top!==r.top;if(n){if(i){var o=t.left-n.left,s=t.top-n.top;this.onDrag(t.e,{node:a,deltaX:o,deltaY:s})}}else this.onDragStart(t.e,{node:a,deltaX:t.left,deltaY:t.top})}}}},{key:"getPositionParams",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props;return{cols:e.cols,containerPadding:e.containerPadding,containerWidth:e.containerWidth,margin:e.margin,maxRows:e.maxRows,rowHeight:e.rowHeight}}},{key:"createStyle",value:function(e){var t,a=this.props,r=a.usePercentages,n=a.containerWidth;return a.useCSSTransforms?t=(0,d.setTransform)(e):(t=(0,d.setTopLeft)(e),r&&(t.left=(0,d.perc)(e.left/n),t.width=(0,d.perc)(e.width/n))),t}},{key:"mixinDraggable",value:function(e,t){return n.default.createElement(o.DraggableCore,{disabled:!t,onStart:this.onDragStart,onDrag:this.onDrag,onStop:this.onDragStop,handle:this.props.handle,cancel:".react-resizable-handle"+(this.props.cancel?","+this.props.cancel:""),scale:this.props.transformScale,nodeRef:this.elementRef},e)}},{key:"mixinResizable",value:function(e,t,a){var r=this.props,i=r.cols,o=r.x,d=r.minW,c=r.minH,u=r.maxW,p=r.maxH,m=r.transformScale,I=r.resizeHandles,f=r.resizeHandle,g=this.getPositionParams(),h=(0,l.calcGridItemPosition)(g,0,0,i-o,0).width,y=(0,l.calcGridItemPosition)(g,0,0,d,c),v=(0,l.calcGridItemPosition)(g,0,0,u,p),$=[y.width,y.height],b=[Math.min(v.width,h),Math.min(v.height,1/0)];return n.default.createElement(s.Resizable,{draggableOpts:{disabled:!a},className:a?void 0:"react-resizable-hide",width:t.width,height:t.height,minConstraints:$,maxConstraints:b,onResizeStop:this.onResizeStop,onResizeStart:this.onResizeStart,onResize:this.onResize,transformScale:m,resizeHandles:I,handle:f},e)}},{key:"onResizeHandler",value:function(e,t,a){var r=t.node,n=t.size,i=this.props[a];if(i){var o=this.props,s=o.cols,d=o.x,c=o.y,u=o.i,p=o.maxH,m=o.minH,I=this.props,f=I.minW,g=I.maxW,h=(0,l.calcWH)(this.getPositionParams(),n.width,n.height,d,c),y=h.w,v=h.h;f=Math.max(f,1),g=Math.min(g,s-d),y=(0,l.clamp)(y,f,g),v=(0,l.clamp)(v,m,p),this.setState({resizing:"onResizeStop"===a?null:n}),i.call(this,u,y,v,{e:e,node:r,size:n})}}},{key:"render",value:function(){var e=this.props,t=e.x,a=e.y,r=e.w,i=e.h,o=e.isDraggable,s=e.isResizable,d=e.droppingPosition,c=e.useCSSTransforms,p=(0,l.calcGridItemPosition)(this.getPositionParams(),t,a,r,i,this.state),m=n.default.Children.only(this.props.children),f=n.default.cloneElement(m,{ref:this.elementRef,className:(0,u.default)("react-grid-item",m.props.className,this.props.className,{static:this.props.static,resizing:!!this.state.resizing,"react-draggable":o,"react-draggable-dragging":!!this.state.dragging,dropping:!!d,cssTransforms:c}),style:I(I(I({},this.props.style),m.props.style),this.createStyle(p))});return f=this.mixinResizable(f,p,s),f=this.mixinDraggable(f,o)}}],function(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(c.prototype,a),c}(n.default.Component);a.default=v,y(v,"propTypes",{children:i.default.element,cols:i.default.number.isRequired,containerWidth:i.default.number.isRequired,rowHeight:i.default.number.isRequired,margin:i.default.array.isRequired,maxRows:i.default.number.isRequired,containerPadding:i.default.array.isRequired,x:i.default.number.isRequired,y:i.default.number.isRequired,w:i.default.number.isRequired,h:i.default.number.isRequired,minW:function(e,t){var a=e[t];return"number"!=typeof a?Error("minWidth not Number"):a>e.w||a>e.maxW?Error("minWidth larger than item width/maxWidth"):void 0},maxW:function(e,t){var a=e[t];return"number"!=typeof a?Error("maxWidth not Number"):a<e.w||a<e.minW?Error("maxWidth smaller than item width/minWidth"):void 0},minH:function(e,t){var a=e[t];return"number"!=typeof a?Error("minHeight not Number"):a>e.h||a>e.maxH?Error("minHeight larger than item height/maxHeight"):void 0},maxH:function(e,t){var a=e[t];return"number"!=typeof a?Error("maxHeight not Number"):a<e.h||a<e.minH?Error("maxHeight smaller than item height/minHeight"):void 0},i:i.default.string.isRequired,resizeHandles:c.resizeHandleAxesType,resizeHandle:c.resizeHandleType,onDragStop:i.default.func,onDragStart:i.default.func,onDrag:i.default.func,onResizeStop:i.default.func,onResizeStart:i.default.func,onResize:i.default.func,isDraggable:i.default.bool.isRequired,isResizable:i.default.bool.isRequired,isBounded:i.default.bool.isRequired,static:i.default.bool,useCSSTransforms:i.default.bool.isRequired,transformScale:i.default.number,className:i.default.string,handle:i.default.string,cancel:i.default.string,droppingPosition:i.default.shape({e:i.default.object.isRequired,left:i.default.number.isRequired,top:i.default.number.isRequired})}),y(v,"defaultProps",{className:"",cancel:"",handle:"",minH:1,minW:1,maxH:1/0,maxW:1/0,transformScale:1})},522579,(e,t,a)=>{"use strict";function r(e){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==r(e)&&"function"!=typeof e)return{default:e};var t=p(void 0);if(t&&t.has(e))return t.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),i=u(e.r(119134)),o=u(e.r(479936)),s=e.r(535264),d=e.r(439540),l=u(e.r(754975)),c=u(e.r(579125));function u(e){return e&&e.__esModule?e:{default:e}}function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(p=function(e){return e?a:t})(e)}function m(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function I(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?m(Object(a),!0).forEach(function(t){b(e,t,a[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):m(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function f(e,t){if(e){if("string"==typeof e)return g(e,t);var a=Object.prototype.toString.call(e).slice(8,-1);if("Object"===a&&e.constructor&&(a=e.constructor.name),"Map"===a||"Set"===a)return Array.from(e);if("Arguments"===a||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a))return g(e,t)}}function g(e,t){(null==t||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function h(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function y(e,t){return(y=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function v(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function $(e){return($=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var x="react-grid-layout",T=!1;try{T=/firefox/i.test(navigator.userAgent)}catch(e){}var C=function(e){if("function"!=typeof e&&null!==e)throw TypeError("Super expression must either be null or a function");p.prototype=Object.create(e&&e.prototype,{constructor:{value:p,writable:!0,configurable:!0}}),e&&y(p,e);var t,a,c,u=(t=function(){if("u"<typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}(),function(){var e,a=$(p);return e=t?Reflect.construct(a,arguments,$(this).constructor):a.apply(this,arguments),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");return v(e)}(this,e)});function p(){var e;if(!(this instanceof p))throw TypeError("Cannot call a class as a function");for(var t=arguments.length,a=Array(t),r=0;r<t;r++)a[r]=arguments[r];return b(v(e=u.call.apply(u,[this].concat(a))),"state",{activeDrag:null,layout:(0,s.synchronizeLayoutWithChildren)(e.props.layout,e.props.children,e.props.cols,(0,s.compactType)(e.props),e.props.allowOverlap),mounted:!1,oldDragItem:null,oldLayout:null,oldResizeItem:null,droppingDOMNode:null,children:[]}),b(v(e),"dragEnterCounter",0),b(v(e),"onDragStart",function(t,a,r,n){var i=n.e,o=n.node,d=e.state.layout,l=(0,s.getLayoutItem)(d,t);if(l)return e.setState({oldDragItem:(0,s.cloneLayoutItem)(l),oldLayout:e.state.layout}),e.props.onDragStart(d,l,l,null,i,o)}),b(v(e),"onDrag",function(t,a,r,n){var i=n.e,o=n.node,d=e.state.oldDragItem,l=e.state.layout,c=e.props,u=c.cols,p=c.allowOverlap,m=(0,s.getLayoutItem)(l,t);if(m){var I={w:m.w,h:m.h,x:m.x,y:m.y,placeholder:!0,i:t};l=(0,s.moveElement)(l,m,a,r,!0,e.props.preventCollision,(0,s.compactType)(e.props),u,p),e.props.onDrag(l,d,m,I,i,o),e.setState({layout:p?l:(0,s.compact)(l,(0,s.compactType)(e.props),u),activeDrag:I})}}),b(v(e),"onDragStop",function(t,a,r,n){var i=n.e,o=n.node;if(e.state.activeDrag){var d=e.state.oldDragItem,l=e.state.layout,c=e.props,u=c.cols,p=c.preventCollision,m=c.allowOverlap,I=(0,s.getLayoutItem)(l,t);if(I){l=(0,s.moveElement)(l,I,a,r,!0,p,(0,s.compactType)(e.props),u,m),e.props.onDragStop(l,d,I,null,i,o);var f=m?l:(0,s.compact)(l,(0,s.compactType)(e.props),u),g=e.state.oldLayout;e.setState({activeDrag:null,layout:f,oldDragItem:null,oldLayout:null}),e.onLayoutMaybeChanged(f,g)}}}),b(v(e),"onResizeStart",function(t,a,r,n){var i=n.e,o=n.node,d=e.state.layout,l=(0,s.getLayoutItem)(d,t);l&&(e.setState({oldResizeItem:(0,s.cloneLayoutItem)(l),oldLayout:e.state.layout}),e.props.onResizeStart(d,l,l,null,i,o))}),b(v(e),"onResize",function(t,a,r,n){var i,o=n.e,d=n.node,l=e.state,c=l.layout,u=l.oldResizeItem,p=e.props,m=p.cols,g=p.preventCollision,h=p.allowOverlap,y=function(e){if(Array.isArray(e))return e}(i=(0,s.withLayoutItem)(c,t,function(e){var t;if(g&&!h){var n=(0,s.getAllCollisions)(c,I(I({},e),{},{w:a,h:r})).filter(function(t){return t.i!==e.i});if(t=n.length>0){var i=1/0,o=1/0;n.forEach(function(t){t.x>e.x&&(i=Math.min(i,t.x)),t.y>e.y&&(o=Math.min(o,t.y))}),Number.isFinite(i)&&(e.w=i-e.x),Number.isFinite(o)&&(e.h=o-e.y)}}return t||(e.w=a,e.h=r),e}))||function(e){var t,a,r=null==e?null:"u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n=[],i=!0,o=!1;try{for(r=r.call(e);!(i=(t=r.next()).done)&&(n.push(t.value),2!==n.length);i=!0);}catch(e){o=!0,a=e}finally{try{i||null==r.return||r.return()}finally{if(o)throw a}}return n}}(i)||f(i,2)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}(),v=y[0],$=y[1];if($){var b={w:$.w,h:$.h,x:$.x,y:$.y,static:!0,i:t};e.props.onResize(v,u,$,b,o,d),e.setState({layout:h?v:(0,s.compact)(v,(0,s.compactType)(e.props),m),activeDrag:b})}}),b(v(e),"onResizeStop",function(t,a,r,n){var i=n.e,o=n.node,d=e.state,l=d.layout,c=d.oldResizeItem,u=e.props,p=u.cols,m=u.allowOverlap,I=(0,s.getLayoutItem)(l,t);e.props.onResizeStop(l,c,I,null,i,o);var f=m?l:(0,s.compact)(l,(0,s.compactType)(e.props),p),g=e.state.oldLayout;e.setState({activeDrag:null,layout:f,oldResizeItem:null,oldLayout:null}),e.onLayoutMaybeChanged(f,g)}),b(v(e),"onDragOver",function(t){if(t.preventDefault(),t.stopPropagation(),T&&!(null!=(a=t.nativeEvent.target)&&a.classList.contains(x)))return!1;var a,r=e.props,i=r.droppingItem,o=r.onDropDragOver,s=r.margin,l=r.cols,c=r.rowHeight,u=r.maxRows,p=r.width,m=r.containerPadding,h=r.transformScale,y=null==o?void 0:o(t);if(!1===y)return e.state.droppingDOMNode&&e.removeDroppingPlaceholder(),!1;var v=I(I({},i),y),$=e.state.layout,b=t.nativeEvent,C=b.layerX,_=b.layerY,w={left:C/h,top:_/h,e:t};if(e.state.droppingDOMNode){if(e.state.droppingPosition){var A=e.state.droppingPosition,j=A.left,S=A.top;(j!=C||S!=_)&&e.setState({droppingPosition:w})}}else{var P=(0,d.calcXY)({cols:l,margin:s,maxRows:u,rowHeight:c,containerWidth:p,containerPadding:m||s},_,C,v.w,v.h);e.setState({droppingDOMNode:n.createElement("div",{key:v.i}),droppingPosition:w,layout:[].concat(function(e){if(Array.isArray(e))return g(e)}($)||function(e){if("u">typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}($)||f($)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}(),[I(I({},v),{},{x:P.x,y:P.y,static:!1,isDraggable:!0})])})}}),b(v(e),"removeDroppingPlaceholder",function(){var t=e.props,a=t.droppingItem,r=t.cols,n=e.state.layout,i=(0,s.compact)(n.filter(function(e){return e.i!==a.i}),(0,s.compactType)(e.props),r);e.setState({layout:i,droppingDOMNode:null,activeDrag:null,droppingPosition:void 0})}),b(v(e),"onDragLeave",function(t){t.preventDefault(),e.dragEnterCounter--,0===e.dragEnterCounter&&e.removeDroppingPlaceholder()}),b(v(e),"onDragEnter",function(t){t.preventDefault(),e.dragEnterCounter++}),b(v(e),"onDrop",function(t){t.preventDefault();var a=e.props.droppingItem,r=e.state.layout,n=r.find(function(e){return e.i===a.i});e.dragEnterCounter=0,e.removeDroppingPlaceholder(),e.props.onDrop(r,n,t)}),e}return a=[{key:"componentDidMount",value:function(){this.setState({mounted:!0}),this.onLayoutMaybeChanged(this.state.layout,this.props.layout)}},{key:"shouldComponentUpdate",value:function(e,t){return this.props.children!==e.children||!(0,s.fastRGLPropsEqual)(this.props,e,i.default)||this.state.activeDrag!==t.activeDrag||this.state.mounted!==t.mounted||this.state.droppingPosition!==t.droppingPosition}},{key:"componentDidUpdate",value:function(e,t){if(!this.state.activeDrag){var a=this.state.layout,r=t.layout;this.onLayoutMaybeChanged(a,r)}}},{key:"containerHeight",value:function(){if(this.props.autoSize){var e=(0,s.bottom)(this.state.layout),t=this.props.containerPadding?this.props.containerPadding[1]:this.props.margin[1];return e*this.props.rowHeight+(e-1)*this.props.margin[1]+2*t+"px"}}},{key:"onLayoutMaybeChanged",value:function(e,t){t||(t=this.state.layout),(0,i.default)(t,e)||this.props.onLayoutChange(e)}},{key:"placeholder",value:function(){var e=this.state.activeDrag;if(!e)return null;var t=this.props,a=t.width,r=t.cols,i=t.margin,o=t.containerPadding,s=t.rowHeight,d=t.maxRows,c=t.useCSSTransforms,u=t.transformScale;return n.createElement(l.default,{w:e.w,h:e.h,x:e.x,y:e.y,i:e.i,className:"react-grid-placeholder",containerWidth:a,cols:r,margin:i,containerPadding:o||i,maxRows:d,rowHeight:s,isDraggable:!1,isResizable:!1,isBounded:!1,useCSSTransforms:c,transformScale:u},n.createElement("div",null))}},{key:"processGridItem",value:function(e,t){if(e&&e.key){var a=(0,s.getLayoutItem)(this.state.layout,String(e.key));if(!a)return null;var r=this.props,i=r.width,o=r.cols,d=r.margin,c=r.containerPadding,u=r.rowHeight,p=r.maxRows,m=r.isDraggable,I=r.isResizable,f=r.isBounded,g=r.useCSSTransforms,h=r.transformScale,y=r.draggableCancel,v=r.draggableHandle,$=r.resizeHandles,b=r.resizeHandle,x=this.state,T=x.mounted,C=x.droppingPosition,_="boolean"==typeof a.isDraggable?a.isDraggable:!a.static&&m,w="boolean"==typeof a.isResizable?a.isResizable:!a.static&&I,A=a.resizeHandles||$,j=_&&f&&!1!==a.isBounded;return n.createElement(l.default,{containerWidth:i,cols:o,margin:d,containerPadding:c||d,maxRows:p,rowHeight:u,cancel:y,handle:v,onDragStop:this.onDragStop,onDragStart:this.onDragStart,onDrag:this.onDrag,onResizeStart:this.onResizeStart,onResize:this.onResize,onResizeStop:this.onResizeStop,isDraggable:_,isResizable:w,isBounded:j,useCSSTransforms:g&&T,usePercentages:!T,transformScale:h,w:a.w,h:a.h,x:a.x,y:a.y,i:a.i,minH:a.minH,minW:a.minW,maxH:a.maxH,maxW:a.maxW,static:a.static,droppingPosition:t?C:void 0,resizeHandles:A,resizeHandle:b},e)}}},{key:"render",value:function(){var e=this,t=this.props,a=t.className,r=t.style,i=t.isDroppable,d=t.innerRef,l=(0,o.default)(x,a),c=I({height:this.containerHeight()},r);return n.createElement("div",{ref:d,className:l,style:c,onDrop:i?this.onDrop:s.noop,onDragLeave:i?this.onDragLeave:s.noop,onDragEnter:i?this.onDragEnter:s.noop,onDragOver:i?this.onDragOver:s.noop},n.Children.map(this.props.children,function(t){return e.processGridItem(t)}),i&&this.state.droppingDOMNode&&this.processGridItem(this.state.droppingDOMNode,!0),this.placeholder())}}],c=[{key:"getDerivedStateFromProps",value:function(e,t){var a;return t.activeDrag?null:((0,i.default)(e.layout,t.propsLayout)&&e.compactType===t.compactType?(0,s.childrenEqual)(e.children,t.children)||(a=t.layout):a=e.layout,a)?{layout:(0,s.synchronizeLayoutWithChildren)(a,e.children,e.cols,(0,s.compactType)(e),e.allowOverlap),compactType:e.compactType,children:e.children,propsLayout:e.layout}:null}}],a&&h(p.prototype,a),c&&h(p,c),p}(n.Component);a.default=C,b(C,"displayName","ReactGridLayout"),b(C,"propTypes",c.default),b(C,"defaultProps",{autoSize:!0,cols:12,className:"",style:{},draggableHandle:"",draggableCancel:"",containerPadding:null,rowHeight:150,maxRows:1/0,layout:[],margin:[10,10],isBounded:!1,isDraggable:!0,isResizable:!0,allowOverlap:!1,isDroppable:!1,useCSSTransforms:!0,transformScale:1,verticalCompact:!0,compactType:"vertical",preventCollision:!1,droppingItem:{i:"__dropping-elem__",h:1,w:1},resizeHandles:["se"],onLayoutChange:s.noop,onDragStart:s.noop,onDrag:s.noop,onDragStop:s.noop,onResizeStart:s.noop,onResize:s.noop,onResizeStop:s.noop,onDrop:s.noop,onDropDragOver:s.noop})},579125,(e,t,a)=>{"use strict";e.i(350461),Object.defineProperty(a,"__esModule",{value:!0}),a.default=a.resizeHandleType=a.resizeHandleAxesType=void 0;var r=i(e.r(691567)),n=i(e.r(191788));function i(e){return e&&e.__esModule?e:{default:e}}var o=r.default.arrayOf(r.default.oneOf(["s","w","e","n","sw","nw","se","ne"]));a.resizeHandleAxesType=o;var s=r.default.oneOfType([r.default.node,r.default.func]);a.resizeHandleType=s,a.default={className:r.default.string,style:r.default.object,width:r.default.number,autoSize:r.default.bool,cols:r.default.number,draggableCancel:r.default.string,draggableHandle:r.default.string,verticalCompact:function(e){},compactType:r.default.oneOf(["vertical","horizontal"]),layout:function(t){var a=t.layout;void 0!==a&&e.r(535264).validateLayout(a,"layout")},margin:r.default.arrayOf(r.default.number),containerPadding:r.default.arrayOf(r.default.number),rowHeight:r.default.number,maxRows:r.default.number,isBounded:r.default.bool,isDraggable:r.default.bool,isResizable:r.default.bool,allowOverlap:r.default.bool,preventCollision:r.default.bool,useCSSTransforms:r.default.bool,transformScale:r.default.number,isDroppable:r.default.bool,resizeHandles:o,resizeHandle:s,onLayoutChange:r.default.func,onDragStart:r.default.func,onDrag:r.default.func,onDragStop:r.default.func,onResizeStart:r.default.func,onResize:r.default.func,onResizeStop:r.default.func,onDrop:r.default.func,droppingItem:r.default.shape({i:r.default.string.isRequired,w:r.default.number.isRequired,h:r.default.number.isRequired}),children:function(e,t){var a=e[t],r={};n.default.Children.forEach(a,function(e){if((null==e?void 0:e.key)!=null){if(r[e.key])throw Error('Duplicate child key "'+e.key+'" found! This will cause problems in ReactGridLayout.');r[e.key]=!0}})},innerRef:r.default.any}},583643,(e,t,a)=>{"use strict";function r(e){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(a,"__esModule",{value:!0}),a.default=void 0;var n=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==r(e)&&"function"!=typeof e)return{default:e};var t=p(void 0);if(t&&t.has(e))return t.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),i=u(e.r(691567)),o=u(e.r(119134)),s=e.r(535264),d=e.r(849853),l=u(e.r(522579)),c=["breakpoint","breakpoints","cols","layouts","margin","containerPadding","onBreakpointChange","onLayoutChange","onWidthChange"];function u(e){return e&&e.__esModule?e:{default:e}}function p(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(p=function(e){return e?a:t})(e)}function m(){return(m=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e}).apply(this,arguments)}function I(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function f(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?I(Object(a),!0).forEach(function(t){$(e,t,a[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):I(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function g(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function h(e,t){return(h=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function y(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function v(e){return(v=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function $(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var b=function(e){return Object.prototype.toString.call(e)};function x(e,t){return null==e?null:Array.isArray(e)?e:e[t]}var T=function(e){if("function"!=typeof e&&null!==e)throw TypeError("Super expression must either be null or a function");p.prototype=Object.create(e&&e.prototype,{constructor:{value:p,writable:!0,configurable:!0}}),e&&h(p,e);var t,a,i,u=(t=function(){if("u"<typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}(),function(){var e,a=v(p);return e=t?Reflect.construct(a,arguments,v(this).constructor):a.apply(this,arguments),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");return y(e)}(this,e)});function p(){var e;if(!(this instanceof p))throw TypeError("Cannot call a class as a function");for(var t=arguments.length,a=Array(t),r=0;r<t;r++)a[r]=arguments[r];return $(y(e=u.call.apply(u,[this].concat(a))),"state",e.generateInitialState()),$(y(e),"onLayoutChange",function(t){e.props.onLayoutChange(t,f(f({},e.props.layouts),{},$({},e.state.breakpoint,t)))}),e}return a=[{key:"generateInitialState",value:function(){var e=this.props,t=e.width,a=e.breakpoints,r=e.layouts,n=e.cols,i=(0,d.getBreakpointFromWidth)(a,t),o=(0,d.getColsFromBreakpoint)(i,n),s=!1===this.props.verticalCompact?null:this.props.compactType;return{layout:(0,d.findOrGenerateResponsiveLayout)(r,a,i,i,o,s),breakpoint:i,cols:o}}},{key:"componentDidUpdate",value:function(e){this.props.width==e.width&&this.props.breakpoint===e.breakpoint&&(0,o.default)(this.props.breakpoints,e.breakpoints)&&(0,o.default)(this.props.cols,e.cols)||this.onWidthChange(e)}},{key:"onWidthChange",value:function(e){var t=this.props,a=t.breakpoints,r=t.cols,n=t.layouts,i=t.compactType,o=this.props.breakpoint||(0,d.getBreakpointFromWidth)(this.props.breakpoints,this.props.width),l=this.state.breakpoint,c=(0,d.getColsFromBreakpoint)(o,r),u=f({},n);if(l!==o||e.breakpoints!==a||e.cols!==r){l in u||(u[l]=(0,s.cloneLayout)(this.state.layout));var p=(0,d.findOrGenerateResponsiveLayout)(u,a,o,l,c,i);p=(0,s.synchronizeLayoutWithChildren)(p,this.props.children,c,i,this.props.allowOverlap),u[o]=p,this.props.onLayoutChange(p,u),this.props.onBreakpointChange(o,c),this.setState({breakpoint:o,layout:p,cols:c})}var m=x(this.props.margin,o),I=x(this.props.containerPadding,o);this.props.onWidthChange(this.props.width,m,c,I)}},{key:"render",value:function(){var e=this.props,t=(e.breakpoint,e.breakpoints,e.cols,e.layouts,e.margin),a=e.containerPadding,r=(e.onBreakpointChange,e.onLayoutChange,e.onWidthChange,function(e,t){if(null==e)return{};var a,r,n=function(e,t){if(null==e)return{};var a,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)a=i[r],t.indexOf(a)>=0||(n[a]=e[a]);return n}(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)a=i[r],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}(e,c));return n.createElement(l.default,m({},r,{margin:x(t,this.state.breakpoint),containerPadding:x(a,this.state.breakpoint),onLayoutChange:this.onLayoutChange,layout:this.state.layout,cols:this.state.cols}))}}],i=[{key:"getDerivedStateFromProps",value:function(e,t){if(!(0,o.default)(e.layouts,t.layouts)){var a=t.breakpoint,r=t.cols;return{layout:(0,d.findOrGenerateResponsiveLayout)(e.layouts,e.breakpoints,a,a,r,e.compactType),layouts:e.layouts}}return null}}],a&&g(p.prototype,a),i&&g(p,i),p}(n.Component);a.default=T,$(T,"propTypes",{breakpoint:i.default.string,breakpoints:i.default.object,allowOverlap:i.default.bool,cols:i.default.object,margin:i.default.oneOfType([i.default.array,i.default.object]),containerPadding:i.default.oneOfType([i.default.array,i.default.object]),layouts:function(e,t){if("[object Object]"!==b(e[t]))throw Error("Layout property must be an object. Received: "+b(e[t]));Object.keys(e[t]).forEach(function(t){if(!(t in e.breakpoints))throw Error("Each key in layouts must align with a key in breakpoints.");(0,s.validateLayout)(e.layouts[t],"layouts."+t)})},width:i.default.number.isRequired,onBreakpointChange:i.default.func,onLayoutChange:i.default.func,onWidthChange:i.default.func}),$(T,"defaultProps",{breakpoints:{lg:1200,md:996,sm:768,xs:480,xxs:0},cols:{lg:12,md:10,sm:6,xs:4,xxs:2},containerPadding:{lg:null,md:null,sm:null,xs:null,xxs:null},layouts:{},margin:[10,10],allowOverlap:!1,onBreakpointChange:s.noop,onLayoutChange:s.noop,onWidthChange:s.noop})},439540,(e,t,a)=>{"use strict";function r(e){var t=e.margin,a=e.containerPadding,r=e.containerWidth,n=e.cols;return(r-t[0]*(n-1)-2*a[0])/n}function n(e,t,a){return Number.isFinite(e)?Math.round(t*e+Math.max(0,e-1)*a):e}function i(e,t,a){return Math.max(Math.min(e,a),t)}Object.defineProperty(a,"__esModule",{value:!0}),a.calcGridColWidth=r,a.calcGridItemWHPx=n,a.calcGridItemPosition=function(e,t,a,i,o,s){var d=e.margin,l=e.containerPadding,c=e.rowHeight,u=r(e),p={};return s&&s.resizing?(p.width=Math.round(s.resizing.width),p.height=Math.round(s.resizing.height)):(p.width=n(i,u,d[0]),p.height=n(o,c,d[1])),s&&s.dragging?(p.top=Math.round(s.dragging.top),p.left=Math.round(s.dragging.left)):(p.top=Math.round((c+d[1])*a+l[1]),p.left=Math.round((u+d[0])*t+l[0])),p},a.calcXY=function(e,t,a,n,o){var s=e.margin,d=e.cols,l=e.rowHeight,c=e.maxRows,u=r(e),p=Math.round((a-s[0])/(u+s[0])),m=Math.round((t-s[1])/(l+s[1]));return{x:p=i(p,0,d-n),y:m=i(m,0,c-o)}},a.calcWH=function(e,t,a,n,o){var s=e.margin,d=e.maxRows,l=e.cols,c=e.rowHeight,u=r(e),p=Math.round((t+s[0])/(u+s[0])),m=Math.round((a+s[1])/(c+s[1]));return{w:p=i(p,0,l-n),h:m=i(m,0,d-o)}},a.clamp=i},787470,(e,t,a)=>{"use strict";function r(e){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}Object.defineProperty(a,"__esModule",{value:!0}),a.default=function(e){var t,a;return a=t=function(t){if("function"!=typeof t&&null!==t)throw TypeError("Super expression must either be null or a function");l.prototype=Object.create(t&&t.prototype,{constructor:{value:l,writable:!0,configurable:!0}}),t&&u(l,t);var a,i,d=(a=function(){if("u"<typeof Reflect||!Reflect.construct||Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}(),function(){var e,t=m(l);return e=a?Reflect.construct(t,arguments,m(this).constructor):t.apply(this,arguments),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");return p(e)}(this,e)});function l(){var e;if(!(this instanceof l))throw TypeError("Cannot call a class as a function");for(var t=arguments.length,a=Array(t),r=0;r<t;r++)a[r]=arguments[r];return I(p(e=d.call.apply(d,[this].concat(a))),"state",{width:1280}),I(p(e),"elementRef",n.createRef()),I(p(e),"mounted",!1),I(p(e),"onWindowResize",function(){if(e.mounted){var t=e.elementRef.current;t instanceof HTMLElement&&t.offsetWidth&&e.setState({width:t.offsetWidth})}}),e}return i=[{key:"componentDidMount",value:function(){this.mounted=!0,window.addEventListener("resize",this.onWindowResize),this.onWindowResize()}},{key:"componentWillUnmount",value:function(){this.mounted=!1,window.removeEventListener("resize",this.onWindowResize)}},{key:"render",value:function(){var t=this.props,a=t.measureBeforeMount,r=function(e,t){if(null==e)return{};var a,r,n=function(e,t){if(null==e)return{};var a,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)a=i[r],t.indexOf(a)>=0||(n[a]=e[a]);return n}(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)a=i[r],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}(t,s);return a&&!this.mounted?n.createElement("div",{className:(0,o.default)(this.props.className,"react-grid-layout"),style:this.props.style,ref:this.elementRef}):n.createElement(e,c({innerRef:this.elementRef},r,this.state))}}],function(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(l.prototype,i),l}(n.Component),I(t,"defaultProps",{measureBeforeMount:!1}),I(t,"propTypes",{measureBeforeMount:i.default.bool}),a};var n=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==r(e)&&"function"!=typeof e)return{default:e};var t=l(void 0);if(t&&t.has(e))return t.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(a,i,o):a[i]=e[i]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),i=d(e.r(691567)),o=d(e.r(479936)),s=["measureBeforeMount"];function d(e){return e&&e.__esModule?e:{default:e}}function l(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(l=function(e){return e?a:t})(e)}function c(){return(c=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e}).apply(this,arguments)}function u(e,t){return(u=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function p(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function m(e){return(m=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function I(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}},793878,(e,t,a)=>{t.exports=function(e,t,a){return e===t||e.className===t.className&&a(e.style,t.style)&&e.width===t.width&&e.autoSize===t.autoSize&&e.cols===t.cols&&e.draggableCancel===t.draggableCancel&&e.draggableHandle===t.draggableHandle&&a(e.verticalCompact,t.verticalCompact)&&a(e.compactType,t.compactType)&&a(e.layout,t.layout)&&a(e.margin,t.margin)&&a(e.containerPadding,t.containerPadding)&&e.rowHeight===t.rowHeight&&e.maxRows===t.maxRows&&e.isBounded===t.isBounded&&e.isDraggable===t.isDraggable&&e.isResizable===t.isResizable&&e.allowOverlap===t.allowOverlap&&e.preventCollision===t.preventCollision&&e.useCSSTransforms===t.useCSSTransforms&&e.transformScale===t.transformScale&&e.isDroppable===t.isDroppable&&a(e.resizeHandles,t.resizeHandles)&&a(e.resizeHandle,t.resizeHandle)&&e.onLayoutChange===t.onLayoutChange&&e.onDragStart===t.onDragStart&&e.onDrag===t.onDrag&&e.onDragStop===t.onDragStop&&e.onResizeStart===t.onResizeStart&&e.onResize===t.onResize&&e.onResizeStop===t.onResizeStop&&e.onDrop===t.onDrop&&a(e.droppingItem,t.droppingItem)&&a(e.innerRef,t.innerRef)}},849853,(e,t,a)=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0}),a.getBreakpointFromWidth=function(e,t){for(var a=n(e),r=a[0],i=1,o=a.length;i<o;i++){var s=a[i];t>e[s]&&(r=s)}return r},a.getColsFromBreakpoint=function(e,t){if(!t[e])throw Error("ResponsiveReactGridLayout: `cols` entry for breakpoint "+e+" is missing!");return t[e]},a.findOrGenerateResponsiveLayout=function(e,t,a,i,o,s){if(e[a])return(0,r.cloneLayout)(e[a]);for(var d=e[i],l=n(t),c=l.slice(l.indexOf(a)),u=0,p=c.length;u<p;u++){var m=c[u];if(e[m]){d=e[m];break}}return d=(0,r.cloneLayout)(d||[]),(0,r.compact)((0,r.correctBounds)(d,{cols:o}),s,o)},a.sortBreakpoints=n;var r=e.r(535264);function n(e){return Object.keys(e).sort(function(t,a){return e[t]-e[a]})}},535264,(e,t,a)=>{"use strict";e.i(350461),Object.defineProperty(a,"__esModule",{value:!0}),a.bottom=d,a.cloneLayout=function(e){for(var t=Array(e.length),a=0,r=e.length;a<r;a++)t[a]=c(e[a]);return t},a.modifyLayout=l,a.withLayoutItem=function(e,t,a){var r=h(e,t);return r?[e=l(e,r=a(c(r))),r]:[e,null]},a.cloneLayoutItem=c,a.childrenEqual=function(e,t){return(0,r.default)(n.default.Children.map(e,function(e){return null==e?void 0:e.key}),n.default.Children.map(t,function(e){return null==e?void 0:e.key}))},a.fastPositionEqual=function(e,t){return e.left===t.left&&e.top===t.top&&e.width===t.width&&e.height===t.height},a.collides=u,a.compact=p,a.compactItem=f,a.correctBounds=g,a.getLayoutItem=h,a.getFirstCollision=y,a.getAllCollisions=v,a.getStatics=$,a.moveElement=b,a.moveElementAwayFromCollision=x,a.perc=function(e){return 100*e+"%"},a.setTransform=function(e){var t=e.top,a=e.left,r=e.width,n=e.height,i="translate(".concat(a,"px,").concat(t,"px)");return{transform:i,WebkitTransform:i,MozTransform:i,msTransform:i,OTransform:i,width:"".concat(r,"px"),height:"".concat(n,"px"),position:"absolute"}},a.setTopLeft=function(e){var t=e.top,a=e.left,r=e.width,n=e.height;return{top:"".concat(t,"px"),left:"".concat(a,"px"),width:"".concat(r,"px"),height:"".concat(n,"px"),position:"absolute"}},a.sortLayoutItems=T,a.sortLayoutItemsByRowCol=C,a.sortLayoutItemsByColRow=_,a.synchronizeLayoutWithChildren=function(e,t,a,r,i){e=e||[];var o=[];n.default.Children.forEach(t,function(t){if((null==t?void 0:t.key)!=null){var a=h(e,String(t.key));if(a)o.push(c(a));else{var r=t.props["data-grid"]||t.props._grid;r?o.push(c(s(s({},r),{},{i:t.key}))):o.push(c({w:1,h:1,x:0,y:d(o),i:String(t.key)}))}}});var l=g(o,{cols:a});return i?l:p(l,r,a)},a.validateLayout=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Layout",a=["x","y","w","h"];if(!Array.isArray(e))throw Error(t+" must be an array!");for(var r=0,n=e.length;r<n;r++){for(var i=e[r],o=0;o<a.length;o++)if("number"!=typeof i[a[o]])throw Error("ReactGridLayout: "+t+"["+r+"]."+a[o]+" must be a number!");if(i.i&&"string"!=typeof i.i)throw Error("ReactGridLayout: "+t+"["+r+"].i must be a string!");if(void 0!==i.static&&"boolean"!=typeof i.static)throw Error("ReactGridLayout: "+t+"["+r+"].static must be a boolean!")}},a.compactType=function(e){var t=e||{},a=t.verticalCompact,r=t.compactType;return!1===a?null:r},a.noop=a.fastRGLPropsEqual=void 0;var r=i(e.r(119134)),n=i(e.r(191788));function i(e){return e&&e.__esModule?e:{default:e}}function o(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function s(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?o(Object(a),!0).forEach(function(t){var r,n,i;r=e,n=t,i=a[t],n in r?Object.defineProperty(r,n,{value:i,enumerable:!0,configurable:!0,writable:!0}):r[n]=i}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):o(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function d(e){for(var t,a=0,r=0,n=e.length;r<n;r++)(t=e[r].y+e[r].h)>a&&(a=t);return a}function l(e,t){for(var a=Array(e.length),r=0,n=e.length;r<n;r++)t.i===e[r].i?a[r]=t:a[r]=e[r];return a}function c(e){return{w:e.w,h:e.h,x:e.x,y:e.y,i:e.i,minW:e.minW,maxW:e.maxW,minH:e.minH,maxH:e.maxH,moved:!!e.moved,static:!!e.static,isDraggable:e.isDraggable,isResizable:e.isResizable,resizeHandles:e.resizeHandles,isBounded:e.isBounded}}function u(e,t){return e.i!==t.i&&!(e.x+e.w<=t.x)&&!(e.x>=t.x+t.w)&&!(e.y+e.h<=t.y)&&!(e.y>=t.y+t.h)}function p(e,t,a){for(var r=$(e),n=T(e,t),i=Array(e.length),o=0,s=n.length;o<s;o++){var d=c(n[o]);d.static||(d=f(r,d,t,a,n),r.push(d)),i[e.indexOf(n[o])]=d,d.moved=!1}return i}a.fastRGLPropsEqual=e.r(793878);var m={x:"w",y:"h"};function I(e,t,a,r){var n=m[r];t[r]+=1;for(var i=e.map(function(e){return e.i}).indexOf(t.i),o=i+1;o<e.length;o++){var s=e[o];if(!s.static){if(s.y>t.y+t.h)break;u(t,s)&&I(e,s,a+t[n],r)}}t[r]=a}function f(e,t,a,r,n){var i,o="horizontal"===a;if("vertical"===a)for(t.y=Math.min(d(e),t.y);t.y>0&&!y(e,t);)t.y--;else if(o)for(;t.x>0&&!y(e,t);)t.x--;for(;i=y(e,t);)o?I(n,t,i.x+i.w,"x"):I(n,t,i.y+i.h,"y"),o&&t.x+t.w>r&&(t.x=r-t.w,t.y++);return t.y=Math.max(t.y,0),t.x=Math.max(t.x,0),t}function g(e,t){for(var a=$(e),r=0,n=e.length;r<n;r++){var i=e[r];if(i.x+i.w>t.cols&&(i.x=t.cols-i.w),i.x<0&&(i.x=0,i.w=t.cols),i.static)for(;y(a,i);)i.y++;else a.push(i)}return e}function h(e,t){for(var a=0,r=e.length;a<r;a++)if(e[a].i===t)return e[a]}function y(e,t){for(var a=0,r=e.length;a<r;a++)if(u(e[a],t))return e[a]}function v(e,t){return e.filter(function(e){return u(e,t)})}function $(e){return e.filter(function(e){return e.static})}function b(e,t,a,r,n,i,o,s,d){if(t.static&&!0!==t.isDraggable||t.y===r&&t.x===a)return e;w("Moving element ".concat(t.i," to [").concat(String(a),",").concat(String(r),"] from [").concat(t.x,",").concat(t.y,"]"));var l=t.x,c=t.y;"number"==typeof a&&(t.x=a),"number"==typeof r&&(t.y=r),t.moved=!0;var u=T(e,o);("vertical"===o&&"number"==typeof r?c>=r:"horizontal"===o&&"number"==typeof a&&l>=a)&&(u=u.reverse());var p=v(u,t);if(i&&p.length)return d||(w("Collision prevented on ".concat(t.i,", reverting.")),t.x=l,t.y=c,t.moved=!1),e;for(var m=0,I=p.length;m<I;m++){var f=p[m];w("Resolving collision between ".concat(t.i," at [").concat(t.x,",").concat(t.y,"] and ").concat(f.i," at [").concat(f.x,",").concat(f.y,"]")),f.moved||(e=f.static?x(e,f,t,n,o,s):x(e,t,f,n,o,s))}return e}function x(e,t,a,r,n,i){var o="horizontal"===n,s="horizontal"!==n,d=t.static;if(r){r=!1;var l={x:o?Math.max(t.x-a.w,0):a.x,y:s?Math.max(t.y-a.h,0):a.y,w:a.w,h:a.h,i:"-1"};if(!y(e,l))return w("Doing reverse collision on ".concat(a.i," up to [").concat(l.x,",").concat(l.y,"].")),b(e,a,o?l.x:void 0,s?l.y:void 0,r,d,n,i)}return b(e,a,o?a.x+1:void 0,s?a.y+1:void 0,r,d,n,i)}function T(e,t){return"horizontal"===t?_(e):"vertical"===t?C(e):e}function C(e){return e.slice(0).sort(function(e,t){return e.y>t.y||e.y===t.y&&e.x>t.x?1:e.y===t.y&&e.x===t.x?0:-1})}function _(e){return e.slice(0).sort(function(e,t){return e.x>t.x||e.x===t.x&&e.y>t.y?1:-1})}function w(){}a.noop=function(){}},84100,(e,t,a)=>{t.exports=e.r(522579).default,t.exports.utils=e.r(535264),t.exports.Responsive=e.r(583643).default,t.exports.Responsive.utils=e.r(849853),t.exports.WidthProvider=e.r(787470).default},479936,(e,t,a)=>{!function(){"use strict";var a={}.hasOwnProperty;function r(){for(var e=[],t=0;t<arguments.length;t++){var n=arguments[t];if(n){var i=typeof n;if("string"===i||"number"===i)e.push(n);else if(Array.isArray(n)){if(n.length){var o=r.apply(null,n);o&&e.push(o)}}else if("object"===i)if(n.toString===Object.prototype.toString)for(var s in n)a.call(n,s)&&n[s]&&e.push(s);else e.push(n.toString())}}return e.join(" ")}if(t.exports)r.default=r,t.exports=r;else if("function"==typeof define&&"object"==typeof define.amd&&define.amd)void 0!==r&&e.v(r);else window.classNames=r}()},716929,(e,t,a)=>{"use strict";a.__esModule=!0,a.default=void 0;var r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=d(void 0);if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var i=r?Object.getOwnPropertyDescriptor(e,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=e[n]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),n=e.r(161565),i=e.r(500036),o=e.r(349687),s=["children","className","draggableOpts","width","height","handle","handleSize","lockAspectRatio","axis","minConstraints","maxConstraints","onResize","onResizeStop","onResizeStart","resizeHandles","transformScale"];function d(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(d=function(e){return e?a:t})(e)}function l(){return(l=Object.assign.bind()).apply(this,arguments)}function c(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function u(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?c(Object(a),!0).forEach(function(t){var r,n,i;r=e,n=t,i=a[t],(n=function(e){var t=function(e,t){if("object"!=typeof e||null===e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=typeof r)return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:String(t)}(n))in r?Object.defineProperty(r,n,{value:i,enumerable:!0,configurable:!0,writable:!0}):r[n]=i}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function p(e,t){return(p=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=function(e){function t(){for(var t,a=arguments.length,r=Array(a),n=0;n<a;n++)r[n]=arguments[n];return(t=e.call.apply(e,[this].concat(r))||this).handleRefs={},t.lastHandleRect=null,t.slack=null,t}t.prototype=Object.create(e.prototype),t.prototype.constructor=t,p(t,e);var a=t.prototype;return a.componentWillUnmount=function(){this.resetData()},a.resetData=function(){this.lastHandleRect=this.slack=null},a.runConstraints=function(e,t){var a=this.props,r=a.minConstraints,n=a.maxConstraints,i=a.lockAspectRatio;if(!r&&!n&&!i)return[e,t];if(i){var o=this.props.width/this.props.height;Math.abs(e-this.props.width)>Math.abs((t-this.props.height)*o)?t=e/o:e=t*o}var s=e,d=t,l=this.slack||[0,0],c=l[0],u=l[1];return e+=c,t+=u,r&&(e=Math.max(r[0],e),t=Math.max(r[1],t)),n&&(e=Math.min(n[0],e),t=Math.min(n[1],t)),this.slack=[c+(s-e),u+(d-t)],[e,t]},a.resizeHandler=function(e,t){var a=this;return function(r,n){var i=n.node,o=n.deltaX,s=n.deltaY;"onResizeStart"===e&&a.resetData();var d=("both"===a.props.axis||"x"===a.props.axis)&&"n"!==t&&"s"!==t,l=("both"===a.props.axis||"y"===a.props.axis)&&"e"!==t&&"w"!==t;if(d||l){var c=t[0],u=t[t.length-1],p=i.getBoundingClientRect();null!=a.lastHandleRect&&("w"===u&&(o+=p.left-a.lastHandleRect.left),"n"===c&&(s+=p.top-a.lastHandleRect.top)),a.lastHandleRect=p,"w"===u&&(o=-o),"n"===c&&(s=-s);var m=a.props.width+(d?o/a.props.transformScale:0),I=a.props.height+(l?s/a.props.transformScale:0),f=a.runConstraints(m,I);m=f[0],I=f[1];var g=m!==a.props.width||I!==a.props.height,h="function"==typeof a.props[e]?a.props[e]:null;h&&!("onResize"===e&&!g)&&(null==r.persist||r.persist(),h(r,{node:i,size:{width:m,height:I},handle:t})),"onResizeStop"===e&&a.resetData()}}},a.renderResizeHandle=function(e,t){var a=this.props.handle;if(!a)return r.createElement("span",{className:"react-resizable-handle react-resizable-handle-"+e,ref:t});if("function"==typeof a)return a(e,t);var n=u({ref:t},"string"==typeof a.type?{}:{handleAxis:e});return r.cloneElement(a,n)},a.render=function(){var e=this,t=this.props,a=t.children,o=t.className,d=t.draggableOpts,c=(t.width,t.height,t.handle,t.handleSize,t.lockAspectRatio,t.axis,t.minConstraints,t.maxConstraints,t.onResize,t.onResizeStop,t.onResizeStart,t.resizeHandles),p=(t.transformScale,function(e,t){if(null==e)return{};var a,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)a=i[r],t.indexOf(a)>=0||(n[a]=e[a]);return n}(t,s));return(0,i.cloneElement)(a,u(u({},p),{},{className:(o?o+" ":"")+"react-resizable",children:[].concat(a.props.children,c.map(function(t){var a,i=null!=(a=e.handleRefs[t])?a:e.handleRefs[t]=r.createRef();return r.createElement(n.DraggableCore,l({},d,{nodeRef:i,key:"resizableHandle-"+t,onStop:e.resizeHandler("onResizeStop",t),onStart:e.resizeHandler("onResizeStart",t),onDrag:e.resizeHandler("onResize",t)}),e.renderResizeHandle(t,i))}))}))},t}(r.Component);a.default=m,m.propTypes=o.resizableProps,m.defaultProps={axis:"both",handleSize:[20,20],lockAspectRatio:!1,minConstraints:[20,20],maxConstraints:[1/0,1/0],resizeHandles:["se"],transformScale:1}},353875,(e,t,a)=>{"use strict";a.__esModule=!0,a.default=void 0;var r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=l(void 0);if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var i=r?Object.getOwnPropertyDescriptor(e,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=e[n]}return a.default=e,t&&t.set(e,a),a}(e.r(191788)),n=d(e.r(691567)),i=d(e.r(716929)),o=e.r(349687),s=["handle","handleSize","onResize","onResizeStart","onResizeStop","draggableOpts","minConstraints","maxConstraints","lockAspectRatio","axis","width","height","resizeHandles","style","transformScale"];function d(e){return e&&e.__esModule?e:{default:e}}function l(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(l=function(e){return e?a:t})(e)}function c(){return(c=Object.assign.bind()).apply(this,arguments)}function u(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function p(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?u(Object(a),!0).forEach(function(t){var r,n,i;r=e,n=t,i=a[t],(n=function(e){var t=function(e,t){if("object"!=typeof e||null===e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=typeof r)return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:String(t)}(n))in r?Object.defineProperty(r,n,{value:i,enumerable:!0,configurable:!0,writable:!0}):r[n]=i}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):u(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function m(e,t){return(m=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var I=function(e){function t(){for(var t,a=arguments.length,r=Array(a),n=0;n<a;n++)r[n]=arguments[n];return(t=e.call.apply(e,[this].concat(r))||this).state={width:t.props.width,height:t.props.height,propsWidth:t.props.width,propsHeight:t.props.height},t.onResize=function(e,a){var r=a.size;t.props.onResize?(null==e.persist||e.persist(),t.setState(r,function(){return t.props.onResize&&t.props.onResize(e,a)})):t.setState(r)},t}return t.prototype=Object.create(e.prototype),t.prototype.constructor=t,m(t,e),t.getDerivedStateFromProps=function(e,t){return t.propsWidth!==e.width||t.propsHeight!==e.height?{width:e.width,height:e.height,propsWidth:e.width,propsHeight:e.height}:null},t.prototype.render=function(){var e=this.props,t=e.handle,a=e.handleSize,n=(e.onResize,e.onResizeStart),o=e.onResizeStop,d=e.draggableOpts,l=e.minConstraints,u=e.maxConstraints,m=e.lockAspectRatio,I=e.axis,f=(e.width,e.height,e.resizeHandles),g=e.style,h=e.transformScale,y=function(e,t){if(null==e)return{};var a,r,n={},i=Object.keys(e);for(r=0;r<i.length;r++)a=i[r],t.indexOf(a)>=0||(n[a]=e[a]);return n}(e,s);return r.createElement(i.default,{axis:I,draggableOpts:d,handle:t,handleSize:a,height:this.state.height,lockAspectRatio:m,maxConstraints:u,minConstraints:l,onResizeStart:n,onResize:this.onResize,onResizeStop:o,resizeHandles:f,transformScale:h,width:this.state.width},r.createElement("div",c({},y,{style:p(p({},g),{},{width:this.state.width+"px",height:this.state.height+"px"})})))},t}(r.Component);a.default=I,I.propTypes=p(p({},o.resizableProps),{},{children:n.default.element})},349687,(e,t,a)=>{"use strict";a.__esModule=!0,a.resizableProps=void 0;var r,n=(r=e.r(691567))&&r.__esModule?r:{default:r};e.r(161565),a.resizableProps={axis:n.default.oneOf(["both","x","y","none"]),className:n.default.string,children:n.default.element.isRequired,draggableOpts:n.default.shape({allowAnyClick:n.default.bool,cancel:n.default.string,children:n.default.node,disabled:n.default.bool,enableUserSelectHack:n.default.bool,offsetParent:n.default.node,grid:n.default.arrayOf(n.default.number),handle:n.default.string,nodeRef:n.default.object,onStart:n.default.func,onDrag:n.default.func,onStop:n.default.func,onMouseDown:n.default.func,scale:n.default.number}),height:function(){for(var e,t=arguments.length,a=Array(t),r=0;r<t;r++)a[r]=arguments[r];var i=a[0];return"both"===i.axis||"y"===i.axis?(e=n.default.number).isRequired.apply(e,a):n.default.number.apply(n.default,a)},handle:n.default.oneOfType([n.default.node,n.default.func]),handleSize:n.default.arrayOf(n.default.number),lockAspectRatio:n.default.bool,maxConstraints:n.default.arrayOf(n.default.number),minConstraints:n.default.arrayOf(n.default.number),onResizeStop:n.default.func,onResizeStart:n.default.func,onResize:n.default.func,resizeHandles:n.default.arrayOf(n.default.oneOf(["s","w","e","n","sw","nw","se","ne"])),transformScale:n.default.number,width:function(){for(var e,t=arguments.length,a=Array(t),r=0;r<t;r++)a[r]=arguments[r];var i=a[0];return"both"===i.axis||"x"===i.axis?(e=n.default.number).isRequired.apply(e,a):n.default.number.apply(n.default,a)}}},500036,(e,t,a)=>{"use strict";a.__esModule=!0,a.cloneElement=function(e,t){return t.style&&e.props.style&&(t.style=o(o({},e.props.style),t.style)),t.className&&e.props.className&&(t.className=e.props.className+" "+t.className),n.default.cloneElement(e,t)};var r,n=(r=e.r(191788))&&r.__esModule?r:{default:r};function i(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function o(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?i(Object(a),!0).forEach(function(t){var r,n,i;r=e,n=t,i=a[t],(n=function(e){var t=function(e,t){if("object"!=typeof e||null===e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=typeof r)return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:String(t)}(n))in r?Object.defineProperty(r,n,{value:i,enumerable:!0,configurable:!0,writable:!0}):r[n]=i}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):i(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}},250252,(e,t,a)=>{"use strict";t.exports=function(){throw Error("Don't instantiate Resizable directly! Use require('react-resizable').Resizable")},t.exports.Resizable=e.r(716929).default,t.exports.ResizableBox=e.r(353875).default},459971,e=>{"use strict";var t=e.i(391398),a=e.i(115871),r=e.i(203828);let n={lg:[{i:"ReactiveAmountByMonth",x:0,y:5,w:3,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"NewCustomerAccountsChart",x:3,y:8,w:3,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"SpendFromNewCustomerAccountsChart",x:6,y:8,w:3,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"WorstCustomersByAgedReceivablesTable",x:9,y:8,w:3,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["customer",0,n],166188),e.i(166188);let i={lg:[{i:"JobsByMonth",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"JobsFinancialByDayLineChart",x:4,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["overview",0,i],923373),e.i(923373);let o={lg:[{i:"AverageAllocationTime",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"JobsByService",x:4,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"PercentageOfWorkOrdersByServiceLineTable",x:8,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["service",0,o],385116),e.i(385116);let s={lg:[{i:"jobsBySLA",x:0,y:0,w:4,h:3,minW:2,maxW:6,minH:2,maxH:6}]};e.s(["sla",0,s],168079),e.i(168079);let d={lg:[{i:"JobsByStatusPieChart",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["status",0,d],165035),e.i(165035);let l={lg:[{i:"LateAttendanceBySupplierChart",x:0,y:4,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["supplier",0,l],338400),e.i(338400);let c={lg:[{i:"TopPropertiesBySpendTable",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"TopCustomersByNumberOfPropertiesTable",x:4,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["property",0,c],947478),e.i(947478);let u={lg:[{i:"TopAssetTypesBySpendTable",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"TopAssetsBySpendTable",x:4,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"TopAssetsByNumberOfJobsTable",x:0,y:4,w:12,h:3,minW:2,maxW:6,minH:2,maxH:6}]};e.s(["asset",0,u],428814),e.i(428814);let p={lg:[{i:"SpendByCoverageAreaTable",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["coverage",0,p],309479),e.i(309479);let m={lg:[{i:"TotalQuotesSent",x:0,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"TotalQuotesReportSent",x:4,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"TotalQuoteIvoiceSent",x:8,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"SumQuoteSent",x:0,y:5,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6},{i:"SumQuoteAccepted",x:8,y:0,w:4,h:3,minW:2,maxW:12,minH:2,maxH:6}]};e.s(["quote",0,m],176063),e.i(176063),e.s(["asset",0,u,"coverage",0,p,"customer",0,n,"overview",0,i,"property",0,c,"quote",0,m,"service",0,o,"sla",0,s,"status",0,d,"supplier",0,l],394320);var I=e.i(394320),f=e.i(191788),g=e.i(84100),h=e.i(512527);let y=[{label:"Last Day",value:"-1"},{label:"Last 7 Days",value:"-7"},{label:"Last 30 Days",value:"-30",default:!0},{label:"Last 90 Days",value:"-90"},{label:"Custom",value:"custom"}],v=e=>{let t=new Date;return{startDate:(0,h.f)(t,e),endDate:t,intervals:e}};var $=e.i(443103),b=e.i(712663),x=e.i(432171),T=e.i(159080);let C=T.f`
  query GetDashboard_AllocationTime_By_Service(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    allocationByService: getDashboard_AllocationTime_By_Service(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { value: desc }
    ) {
      serviceId: id
      allocationInMinutes: value
      serviceName: name
    }
    meta: getDashboard_AllocationTime_By_Service_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          value
        }
      }
    }
  }
`;var _=e.i(498981),w=e.i(899164),A=e.i(978319),j=e.i(37463),S=e.i(220490),P=e.i(106850),D=e.i(119209),O=e.i(986351),F=e.i(773831),R=e.i(813843);let B=e=>{let{title:a,children:r,isTable:n,name:i,removeChart:o}=e,s=(0,t.jsxs)(R.f,{direction:"row",alignItems:"center",spacing:.5,children:[(0,t.jsx)(F.f,{onClick:e=>{e.stopPropagation(),o(e,i)},size:"small",title:"Delete",children:(0,t.jsx)(A.default,{color:"error",fontSize:"small"})}),(0,t.jsx)(O.f,{orientation:"vertical",flexItem:!0}),(0,t.jsx)(F.f,{className:"dragHandle",onClick:e=>e.stopPropagation(),size:"small",title:"Move",children:(0,t.jsx)(j.default,{fontSize:"small"})})]});return(0,t.jsxs)(S.f,{sx:{display:"flex",flexDirection:"column",height:"100%"},children:[(0,t.jsx)(D.f,{action:s,title:a,titleTypographyProps:{variant:"h6"}}),(0,t.jsx)(P.f,{sx:{flex:1,minHeight:0,overflowX:n?"hidden":"unset"},children:r})]})},L=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{allocationByService:i,meta:o}={allocationByService:[],meta:{}}}=(0,x.t)(C,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),s=o.aggregate?.avg.allocationInMinutes/60|0,d=o.aggregate?.avg.allocationInMinutes%60|0;return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"AverageAllocationTime",removeChart:n,title:`Average Allocation Time by Service Line (${s}:${d})`,children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column"},title:{text:null},series:[{data:i.map(e=>({name:e.serviceName,y:e.allocationInMinutes})),showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:null}},ref:a})})});e.s(["AverageAllocationTime",0,L],845966);let z=T.f`
  query GetTopLateSuppliers(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    attendanceBySupplier: getDashboard_AttendanceTime_By_Supplier(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { reactive_customer: asc }
      limit: 10
    ) {
      delayedJobs: intval_extra
      delayedJobsPercent: reactive_customer
      jobCount: count
      latencyInMinutes: value
      supplierName: name
    }
    meta: getDashboard_AttendanceTime_By_Supplier_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          latencyInMinutes: value
        }
      }
    }
  }
`,M=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{attendanceBySupplier:i}={attendanceBySupplier:[]}}=(0,x.t)(z,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"LateAttendanceBySupplierChart",removeChart:n,title:"Top 10 Late Suppliers",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column"},xAxis:{type:"category",title:null},yAxis:{stackLabels:{enabled:!0}},plotOptions:{column:{stacking:"normal",pointPadding:0,groupPadding:0,dataLabels:{enabled:!1}}},series:[{data:i.map(e=>({name:e.supplierName,y:-Math.round(e.delayedJobs/e.jobCount*100)})),showInLegend:!1},{data:i.map(e=>({name:e.supplierName,y:100-Math.round(e.delayedJobs/e.jobCount*100)})),showInLegend:!1}]},ref:a})})});e.s(["LateAttendanceBySupplierChart",0,M],581928);let k=T.f`
  query GetAverageOutstandingByDay(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageDaysOutstanding: getDashboard_Average_Outstanding_By_Day(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_Average_Outstanding_By_Day_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`;var E=e.i(886748);let H=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{averageDaysOutstanding:i}={averageDaysOutstanding:[]}}=(0,x.t)(k,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"AverageDaysOutstandingChart",removeChart:n,title:"Average Days Outstanding",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.avg||0})),name:"Avg",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Days"}}},ref:a})})});e.s(["AverageDaysOutstandingChart",0,H],965507);let N=T.f`
  query GetAverageJobLength(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageJobLength: getDashboard_Average_Job_Length(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_Average_Job_Length_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`;var W=e.i(332793),q=e.i(144097),J=e.i(760814),G=e.i(738251),V=e.i(322135),Q=e.i(683125);let Y={position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",width:"40%",minHeight:"40%",bgcolor:"background.paper",border:"2px solid #000",boxShadow:24,p:4};function U(e){let{openModal:r,setOpenModal:n,children:i,title:o}=e;return(0,t.jsx)("div",{children:(0,t.jsx)(Q.f,{open:r,onClose:()=>n(!1),children:(0,t.jsx)(G.f,{sx:Y,children:(0,t.jsxs)(a.f,{variant:"h6",component:"h2",sx:{fontFamily:"Nunito-SemiBold",fontStyle:"normal",fontWeight:600,fontSize:"1rem",letterSpacing:"0.0595px",color:"rgba(0, 0, 0, 0.87)"},children:[o," Filters",i]})})})})}var X=e.i(827010),K=e.i(851123),Z=e.i(362537);function ee(e){let{title:r,children:n,isTable:i,name:o,removeChart:s,filtersComponent:d,activeFiltersComponent:l,setOpenModal:c,openModal:u}=e,p=(e=>{switch(e){case"Average Job Revenue":return"The average revenue per completed job.";case"Average Job Length":return"The average time taken to complete a job.";case"Average Time To Accept Job":return"The average time taken for a job to be accepted once it has been offered. ";case"SLA Breach (Count)":return"The number of jobs where a relevant SLA has been.";case"SLA Breach (Percentage)":return"The percentage of jobs where the relevant SLA has been breached.";case"Average Time To Close Job":return"The average time taken to close down a job once completed.";case"Number Of Quotes":return"Number of quotes submitted during time period.";case"Average Quote Value":return"The average value of quotes submitted during time period. ";case"Quote Acceptance Rate":return"The percentage of quotes submitted that are accepted. ";default:return null}})(r);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(U,{title:r,openModal:u,setOpenModal:c,children:d}),(0,t.jsxs)(S.f,{sx:{minWidth:300,border:"1px solid rgba(211,211,211,0.6)",height:"100%"},children:[(0,t.jsx)(D.f,{title:(0,t.jsxs)(R.f,{direction:"row",children:[(0,t.jsx)(a.f,{sx:{fontFamily:"Nunito-SemiBold",fontStyle:"normal",fontWeight:500,fontSize:"1rem",letterSpacing:"0.0595px",color:"rgba(0, 0, 0, 0.87)"},children:r}),(0,t.jsx)(V.f,{placement:"right-start",title:p,children:(0,t.jsx)(q.default,{fontSize:"medium",sx:{color:"#2196F3",ml:"0.1rem",position:"relative"}})})]}),action:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(F.f,{onClick:()=>c(!0),size:"small",sx:{mr:"20px"},children:(0,t.jsx)(W.default,{sx:{color:"rgba(39, 39, 39, 0.7)"}})}),(0,t.jsx)(F.f,{onClick:e=>{e.stopPropagation(),s(e,o)},size:"small",sx:{mr:"20px"},children:(0,t.jsx)(A.default,{sx:{color:"rgba(39, 39, 39, 0.7)"}})}),(0,t.jsx)(F.f,{className:"dragHandle",onClick:e=>e.stopPropagation(),size:"small",sx:{mr:"20px"},children:(0,t.jsx)(j.default,{sx:{color:"rgba(39, 39, 39, 0.7)"}})})]})}),(0,t.jsxs)("div",{style:{backgroundColor:"white"},children:[(0,t.jsx)(P.f,{sx:{borderBottom:"1px solid #E4E7EB"},children:(0,t.jsx)(et,{overflow:i,children:n})}),(0,t.jsx)(G.f,{children:l})]})]})]})}let et=(0,J.U)(G.f).withConfig({displayName:"chartWrapper__StyledChildren",componentId:"sc-44bd05c3-0"})`
  overflow-x: ${e=>{let{overflow:t}=e;return t?"hidden":"unset"}};
`;var ea=e.i(594301),er=e.i(422411),en=e.i(755548),ei=e.i(98926),eo=e.i(691567),es=e.i(652148),ed=e.i(515523);let el=(0,f.memo)(e=>{let{AddForm:a,accountId:r,area:n,assetCategoryId:i,entity:o,entityId:s,errors:d,id:l,isClearable:c=!0,isDisabled:u,label:p="Account",locationId:m,name:I="account",serviceId:g,taxonomyGroupType:h,customerId:y,customerRole:v,type:$="account",userId:b,onChange:x,control:T,filters:C,..._}=e,w=(0,ei.f)(),[A,j]=(0,f.useState)(!1),[S,P]=(0,f.useState)([]),[D,O]=(0,f.useState)(!1),{hasRole:F}=(0,ea.f)(),[,R]=(0,f.useState)(!1);(0,f.useEffect)(()=>(R(!1),O(!1),()=>{}),[r,i,o,s,m,g,$,y,v,b]);let B=async()=>{if(D)return R(!0),null;j(!0);let{query:e,variables:t={}}=(e=>{let{accountId:t,area:a,assetCategoryId:r,entity:n,entityId:i,hasRole:o,id:s,locationId:d,serviceId:l,taxonomyGroupType:c,customerId:u,customerRole:p,type:m,userId:I}=e,f=m;switch(p&&(f=`${m}_${p}`),f){case"address":return{query:X.i,variables:{entity:n,entityId:i}};case"asset":return{query:X.B,variables:{categoryId:r,locationId:d}};case"assetBookable":return{query:X.B,variables:{categoryId:r,locationId:d,bookable:"yes"}};case"assetCategory":return{query:X.v,variables:{id:s}};case"coverage":return{query:X.q};case"customer":return{query:X.r};case"job":return{query:X.$,variables:{locationId:d}};case"manager":return{query:X.C,variables:{accountId:t}};case"product":return{query:X.B,variables:{category:"product",locationId:d}};case"property":return{query:K.j,variables:{where:{status:{_eq:"active"},Account_Locations:{accountId:{_eq:t}}}}};case"property_user":return{query:K.j,variables:{where:{status:{_eq:"active"},Account_Locations:{accountId:{_eq:t},Account:{type:{_eq:"customer"},Account_Users:{role:{_eq:"user"},userId:{_eq:u}}},User_Account_Locations:{Account_User:{userId:{_eq:u},accountId:{_eq:t}}}}}}};case"sensor":return{query:X.B,variables:{category:"sensor",locationId:d}};case"service":return{query:X.Z};case"sla":return{query:X.k,variables:{type:"priority",adminId:t}};case"sublocation":return{query:X.B,variables:{category:"sublocation",adminId:t,locationId:d}};case"supplier":{let e={type:{_eq:"supplier"}};return a&&(e.PostcodeAreas={PostcodeArea:{area:{_eq:a}},entity:{_eq:"Account"},status:{_eq:"active"}}),l&&(e.ServiceSchedule={entity:{_eq:"Supplier"},serviceId:{_eq:l},status:{_eq:"active"}}),{query:X.U,variables:{where:e}}}case"user":return{query:X.Q,variables:{accountId:t}};case"usersForBookings":return{query:X.Q,variables:{accountId:I}};case"tenant":return{query:X.p};case"taxonomyGroup":return{query:X.J,variables:{type:c}};case"expenseCategory":return{query:X.f};default:return{query:X.V}}})({accountId:r,area:n,assetCategoryId:i,entity:o,entityId:s,hasRole:F,id:l,locationId:m,serviceId:g,taxonomyGroupType:h,customerId:y,customerRole:v,type:$,userId:b}),{data:{items:a}={items:[]}}=await w.query({query:e,variables:{...t}});P(a),j(!1),O(!0),R(!0)};return(0,t.jsx)(er.e,{render:e=>(0,t.jsx)(ed.f,{...e,options:S,value:C[I],getOptionLabel:e=>e.label,sx:{width:"45%",mb:2,"& .MuiInputLabel-root":{lineHeight:"1.4375em",fontFamily:"Nunito-SemiBold",fontStyle:"normal",fontWeight:700,fontSize:"0.875rem",letterSpacing:"0.0595px",color:"rgba(0, 0, 0, 0.54)"}},onOpen:B,loading:A,renderInput:e=>(0,t.jsx)(es.f,{...e,label:(e=>{switch(e){case"supplier":return"Select supplier";case"customer":return"Select customer";case"property":return"Select property";case"service":return"Select service";case"coverage":return"Select postcodes";case"sla":return"SLA";case"user":return"Assigned to";default:return""}})($),variant:"standard",inputProps:{...e.inputProps,style:{lineHeight:"1.4375em",fontFamily:"Nunito-SemiBold",fontStyle:"normal",fontWeight:700,fontSize:"0.875rem",letterSpacing:"0.07875px",color:"rgba(0, 0, 0, 0.54)"}}}),onChange:(t,a)=>{e.onChange(a)}}),name:I,control:T})},(e,t)=>{let a=!0;return e.errors[e.name]?.message!==t.errors[t.name]?.message&&(a=!1),["accountId","assetCategoryId","entity","entityId","locationId","serviceId","type","value","customerId","customerRole"].forEach(r=>{e[r]!==t[r]&&(a=!1)}),a});el.propTypes={AddForm:eo.object,area:eo.string,accountId:eo.number,assetCategoryId:eo.number,control:eo.object.isRequired,errors:eo.object.isRequired,entity:eo.string,entityId:eo.number,id:eo.number,isClearable:eo.bool,label:eo.string,locationId:eo.number,name:eo.string,serviceId:eo.number,taxonomyGroupType:(0,eo.oneOf)(["expenseCategory","costCategory","jobTags"]),type:eo.string};var ec=e.i(130325),eu=e.i(668921),ep=e.i(901004),em=e.i(539117),eI=e.i(231637);let ef=e=>{let{name:a,label:r,control:n,defaultValue:i,children:o,options:s,variant:d,...l}=e;return(0,t.jsxs)(eu.f,{sx:{width:r?"45%":"100%"},fullWidth:!0,children:[r&&(0,t.jsx)(eI.f,{sx:{"&.MuiInputLabel-root	":{lineHeight:"1.4375em",fontFamily:"Nunito-SemiBold",fontStyle:"normal",fontWeight:700,fontSize:"0.875rem",letterSpacing:"0.07875px",color:"rgba(0, 0, 0, 0.54)"},"&.MuiInputLabel-formControl":{left:"-13px",top:"5px"}},htmlFor:"select",children:r}),(0,t.jsx)(er.e,{as:(0,t.jsx)(em.f,{id:"select",...l,variant:d,sx:{mt:2,lineHeight:"1.4375em",fontFamily:"Nunito-SemiBold",fontStyle:"normal",fontWeight:700,fontSize:"0.875rem",letterSpacing:"0.0595px",color:"rgba(0, 0, 0, 0.54)"},children:s.map(e=>(0,t.jsx)(ep.f,{value:e.value,sx:{fontFamily:"Nunito-Regular",fontStyle:"normal",fontWeight:400,fontSize:"0.875rem",lineHeight:"24px",letterSpacing:"0.0595px",color:"rgba(0, 0, 0, 0.54)"},children:e.label},e.value))}),name:a,control:n,defaultValue:i})]})},eg=ec.f,eh=[{label:"All",value:"All"},{label:"PPM",value:1},{label:"Reactive",value:0}],ey=[{label:"All",value:"All"},{label:"Fixed",value:1},{label:"Time and material",value:0}],ev=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId,isPlanned:e.isPlanned,isFixed:e.isFixed}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(eg,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(eg,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o}),(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(ef,{control:o,name:"isPlanned",options:eh,variant:"standard",label:"Schedule"}),(0,t.jsx)(ef,{control:o,name:"isFixed",options:ey,variant:"standard",label:"Price"})]}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})};var e$=e.i(740790);let eb=e=>{let{filters:a}=e,r=Object.keys(a).map(e=>{switch(e){case"managerId":return{label:"Assigned to",value:a[e]?.label||null};case"customerId":return{label:"Customer",value:a[e]?.label||null};case"isFixed":return{label:"Price",value:(e=>{switch(e){case 0:return"Time and materials";case 1:return"Fixed";case"All":return"All";default:return null}})(a[e])};case"isPlanned":return{label:"Schedule",value:(e=>{switch(e){case 0:return"Reactive";case 1:return"PPM";case"All":return"All";default:return null}})(a[e])};case"locationId":return{label:"Location",value:a[e]?.label||null};case"serviceId":return{label:"Service",value:a[e]?.label||null};case"slaId":return{label:"SLA",value:a[e]?.label||null};case"supplierId":return{label:"Supplier",value:a[e]?.label||null};case"intervals":return{label:"Time Slot",value:(e=>{switch(e){case"-1":return"Today";case"-30":return"Last 30 Days";case"-7":return"Last Week";case"custom":return"Custom";default:return null}})(a[e])};case"endDate":return{label:"End Date",value:(0,Z.default)(a[e]).format("DD MMM YYYY")};case"startDate":return{label:"Start Date",value:(0,Z.default)(a[e]).format("DD MMM YYYY")};default:return null}});return(0,t.jsx)(G.f,{sx:{flexGrow:2,ml:6,mr:6,mb:4,mt:1},children:(0,t.jsx)(e$.f,{container:!0,rowSpacing:1,columnSpacing:{xs:1,sm:2,md:3},children:r.map(e=>e&&e.value&&(0,t.jsx)(ex,{label:e.label,value:e.value},e.label))})})},ex=e=>{let{label:r,value:n}=e;return(0,t.jsxs)(e$.f,{item:!0,xs:3,children:[(0,t.jsx)(R.f,{direction:"row",children:(0,t.jsxs)(a.f,{sx:{fontFamily:"Nunito-Regular",fontSize:"0.625rem",fontStyle:"normal",fontWeight:400,lineHeight:"21px",color:"rgba(0, 0, 0, 0.87)",letterSpacing:"0.07875px",mr:"5px"},children:[r," :"]})}),(0,t.jsx)(R.f,{children:(0,t.jsx)(a.f,{sx:{fontFamily:"Nunito-Regular",fontSize:"0.75rem",fontStyle:"normal",fontWeight:400,lineHeight:"21px",color:"#2196F3",letterSpacing:"0.07875px"},children:n})})]})},eT=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null,isPlanned:null,isFixed:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{averageJobLength:c}={averageJobLength:[]}}=(0,x.t)(N,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,startTime:o.startDate,isFixed:o.isFixed,isPlanned:o.isPlanned,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,slaId:o.slaId?.value,supplierId:o.supplierId?.value}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"AverageJobLengthChart",removeChart:r,title:"Average Job Length",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(ev,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline",zoomType:"x"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{name:"AVG, hours",data:c.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.avg||0})),showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Hours"}}},ref:a})})});e.s(["AverageJobLengthChart",0,eT],134800);let eC=T.f`
  query GetJobsFinancialByDay(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageJobRevenue: getDashboard_Financial_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      jobDate: date_val1_extra
      jobRevenue: ppm_revenue
    }
    meta: getDashboard_Financial_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          sumJobRevenue: ppm_revenue
        }
      }
    }
  }
`,e_=ec.f,ew=[{label:"All",value:"All"},{label:"PPM",value:1},{label:"Reactive",value:0}],eA=[{label:"All",value:"All"},{label:"Fixed",value:1},{label:"Time and material",value:0}],ej=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId,isPlanned:e.isPlanned,isFixed:e.isFixed}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(e_,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(e_,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o}),(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(ef,{control:o,name:"isPlanned",options:ew,variant:"standard",label:"Schedule"}),(0,t.jsx)(ef,{control:o,name:"isFixed",options:eA,variant:"standard",label:"Price"})]}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",children:"Apply"})]})]})})})},eS=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null,isPlanned:null,isFixed:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{averageJobRevenue:c}={averageJobRevenue:[]}}=(0,x.t)(eC,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,startTime:o.startDate,endTime:o.endDate,customerId:o.customerId?.value,locationId:o.locationId?.value,managerId:o.managerId?.value,postCodeAreaId:o.postCodeAreaId?.value,serviceId:o.serviceId?.value,slaId:o.slaId?.value,supplierId:o.supplierId?.value,isFixed:"All"===o.isFixed?null:o.isFixed,isPlanned:"All"===o.isPlanned?null:o.isPlanned}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"AverageJobRevenueChart",removeChart:r,title:"Average Job Revenue",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(ej,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),tooltip:"",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline",zoomType:"x"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{name:"Revenue, £",data:c.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.jobRevenue})),showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}}},ref:a})})});e.s(["AverageJobRevenueChart",0,eS],240033);let eP=T.f`
  query GetAvgPriceByMonth(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    priceByMonth: getDashboard_AvgPrice_By_Month(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { strval_extra: asc }
    ) {
      month: strval_extra
      avg: value
    }
    meta: getDashboard_AvgPrice_By_Month_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,eD=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{priceByMonth:i}={priceByMonth:[]}}=(0,x.t)(eP,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"AvgPriceChart",removeChart:n,title:"Average Job Price By Month ",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}},series:[{name:"Ave",data:i.map(e=>({name:(0,Z.default)(e.month,"YYYY-M").format("MMM YYYY"),y:e.avg||0})),showInLegend:!1}]},ref:a})})});e.s(["AvgPriceChart",0,eD],545741);let eO=T.f`
  query GetAverageProfit(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageProfit: getDashboard_Customer_Profit(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: ppm_customer
    }
    meta: getDashboard_Customer_Profit_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,eF=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{averageProfit:i}={averageProfit:[]}}=(0,x.t)(eO,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"AverageProfitChart",removeChart:n,title:"Average Profit Margin",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.avg||0})),name:"average margin profit",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}}},ref:a})})});e.s(["AverageProfitChart",0,eF],96722);let eR=T.f`
  query GetAverageQuoteValue(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageQuoteValue: getDashboard_Average_Quote(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      amount: reactive_customer
      date: date_val1_extra
    }
    meta: getDashboard_Average_Quote_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          sumJobRevenue: ppm_revenue
        }
      }
    }
  }
`,eB=ec.f,eL=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(eB,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(eB,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o}),(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})]}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",children:"Apply"})]})]})})})},ez=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{averageQuoteValue:c}={averageQuoteValue:[]}}=(0,x.t)(eR,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,slaId:o.slaId,startTime:o.startDate,supplierId:o.supplierId}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"AverageQuoteValueChart",removeChart:r,title:"Average Quote Value",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(eL,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline",zoomType:"x"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{name:"AVG, £",data:c.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.amount})),showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}}},ref:a})})});e.s(["AverageQuoteValueChart",0,ez],277431);let eM=T.f`
  query GetAverageTimeToAcceptByMinute(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageTimeToAcceptByMinute: getDashboard_Average_Time_To_Accept_By_minute(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_Average_Time_To_Accept_By_minute_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,ek=ec.f,eE=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(ek,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(ek,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsx)(R.f,{direction:"row",justifyContent:"space-between",children:(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o})}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})},eH=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i=y.find(e=>e.default),o={...v(i.value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null})},[s,d]=(0,f.useState)(o),[l,c]=(0,f.useState)(!1),{data:{averageTimeToAcceptByMinute:u}={averageTimeToAcceptByMinute:[]}}=(0,x.t)(eM,{onCompleted:()=>{c(!1)},variables:{adminId:s.adminId,endTime:s.endDate,startTime:s.startDate,customerId:s.customerId?.value,locationId:s.locationId?.value,serviceId:s.serviceId?.value,slaId:s.slaId?.value,supplierId:s.supplierId?.value}});return(0,b.default)(_.default),u&&(0,t.jsx)(ee,{name:"AverageTimeToAcceptByMinuteChart",removeChart:r,title:"Average Time To Accept Job",openModal:l,setOpenModal:c,filtersComponent:(0,t.jsx)(eE,{filters:s,initialFilters:o,setFilters:d,defaultInterval:i}),activeFiltersComponent:(0,t.jsx)(eb,{filters:s}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline",zoomType:"x"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{name:"Avg, minutes",data:u.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.avg||0})),showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Minutes"}}},ref:a})})});e.s(["AverageTimeToAcceptByMinuteChart",0,eH],777390);let eN=T.f`
  query GetAverageTimeToAttendance(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageTimeToAttendance: getDashboard_Average_Time_To_Attendance(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_Average_Time_To_Attendance_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,eW=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{averageTimeToAttendance:i}={averageTimeToAttendance:[]}}=(0,x.t)(eN,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"AverageTimeToAttendanceChart",removeChart:n,title:"Average Time To Attendance",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.avg||0})),name:"Attendance",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Hours"}}},ref:a})})});e.s(["AverageTimeToAttendanceChart",0,eW],738056);let eq=T.f`
  query GetAverageTimeToSubmitJobReport(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageTimeToSubmitJobReport: getDashboard_Average_Time_To_Compelete_By_Hour(
      order_by: { date_val1_extra: asc }
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      count: value
      date: date_val1_extra
    }
    meta: getDashboard_Average_Time_To_Compelete_By_Hour_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,eJ=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{averageTimeToSubmitJobReport:i}={averageTimeToSubmitJobReport:[]}}=(0,x.t)(eq,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"AverageTimeToSubmitJobReportChart",removeChart:n,title:"Average Time To Submit Job",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.count})),name:"Avg",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Hours"}}},ref:a})})});e.s(["AverageTimeToSubmitJobReportChart",0,eJ],163396);let eG=T.f`
  query GetAverageToCloseByHour(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageToCloseByHour: getDashboard_Average_To_Close_By_Hour(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_Average_To_Close_By_Hour_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,eV=ec.f,eQ=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(eV,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(eV,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o}),(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})]}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})},eY=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{averageToCloseByHour:c}={averageToCloseByHour:[]}}=(0,x.t)(eG,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,slaId:o.slaId,startTime:o.startDate,supplierId:o.supplierId}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"AverageToCloseByHourChart",removeChart:r,title:"Average Time To Close Job",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(eQ,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline",zoomType:"x"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{data:c.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.avg||0})),name:"AVG, days",showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Days"}}},ref:a})})});e.s(["AverageToCloseByHourChart",0,eY],932347);let eU=T.f`
  query GetCountByActiveAccount(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $postCodeAreaId: Int
    $serviceId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    countByActiveAccount: getDashboard_Count_By_Active_Account(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      count: count
      date: date_val1_extra
    }
    meta: getDashboard_Count_By_Active_Account_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,eX=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{countByActiveAccount:i}={countByActiveAccount:[]}}=(0,x.t)(eU,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"CountByActiveAccountChart",removeChart:n,title:"Count By Active Account",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.count})),name:"Active account",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}}},ref:a})})});e.s(["CountByActiveAccountChart",0,eX],34831);let eK=T.f`
  query GetCountJobsEngagementRate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    CountJobsEngagementRate: getDashboard_Count_Jobs_Engagement_Rate(
      order_by: { date_val1_extra: asc }
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      count: count
      date: date_val1_extra
    }
    meta: getDashboard_Count_Jobs_Engagement_Rate_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,eZ=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{CountJobsEngagementRate:i}={CountJobsEngagementRate:[]}}=(0,x.t)(eK,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"CountJobsEngagementRateChart",removeChart:n,title:"Engagement Rate",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.count})),name:"Count",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}}},ref:a})})});e.s(["CountJobsEngagementRateChart",0,eZ],607499);let e0=T.f`
  query GetCountOpenJobByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    countOpenJobsByDate: getDashboard_Count_Open_Jobs_By_Date(
      order_by: { date_val1_extra: desc }
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      count: count
      date: date_val1_extra
    }
    meta: getDashboard_Count_Open_Jobs_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        count: count
      }
    }
  }
`,e1=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{countOpenJobsByDate:i}={countOpenJobsByDate:[]}}=(0,x.t)(e0,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"CountOpenJobsByDateChart",removeChart:n,title:"Number Of Open Jobs",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({type:"line",name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.count})),name:"Count",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}}},ref:a})})});e.s(["CountOpenJobsByDateChart",0,e1],929147);let e2=T.f`
  query getDashboard_Financial_By_Month(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    financebymonth: getDashboard_Financial_By_Month(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { name: asc }
    ) {
      month: name
      ppm_supplier
      ppm_revenue
      ppm_customer
      reactive_customer
      reactive_revenue
      reactive_supplier
    }
  }
`,e5=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{financebymonth:i}={financebymonth:[]}}=(0,x.t)(e2,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"CustomerAndSupplierAmounts",removeChart:n,title:"Customer \\ Supplier Amounts By Month",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{title:{text:null},xAxis:{type:"category"},yAxis:{title:{text:"Amounts(£)"}},tooltip:{formatter:function(){return"<b>"+this.x+"</b><br/>"+this.series.name+": "+this.y+"<br/>Total: "+this.point.stackTotal}},plotOptions:{column:{stacking:"normal"}},series:[{type:"column",name:"Customer Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.ppm_customer,stack:"customer"})),showInLegend:!1},{type:"column",name:"Customer Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.reactive_customer,stack:"customer"})),showInLegend:!1},{type:"column",name:"PPM Supplier Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.ppm_supplier,stack:"supplier"})),showInLegend:!1},{type:"column",name:"Supplier Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.reactive_supplier,stack:"supplier"})),showInLegend:!1},{type:"spline",marker:{radius:4,lineWidth:1,symbol:"square"},name:"Revenue Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.reactive_revenue})),showInLegend:!1},{type:"spline",marker:{radius:4,lineWidth:1,symbol:"diamond"},name:"Revenue Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.ppm_revenue})),showInLegend:!1}]},ref:a})})});e.s(["CustomerAndSupplierAmounts",0,e5],368557);let e3=T.f`
  query GetJobsByDay(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    jobsByDay: getDashboard_Count_By_Date(
      order_by: { date_val1_extra: asc }
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      count: count
      jobDate: date_val1_extra
    }
    meta: getDashboard_Count_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        count
      }
    }
  }
`,e6=(0,f.forwardRef)((e,a)=>{let{filters:r}=e,{data:{jobsByDay:n}={jobsByDay:[]}}=(0,x.t)(e3,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),n&&(0,t.jsx)(B,{title:"Total bookings by Day",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}},series:[{name:"count",data:n.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.count})),showInLegend:!1}]},ref:a})})});e.s(["JobsByDayLineChart",0,e6],108603);let e4=T.f`
  query GetJobsByMonth(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    meta: getDashboard_Count_By_Month_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
    jobsByMonth: getDashboard_Count_By_Month(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { strval_extra: asc }
    ) {
      count: count
      month: strval_extra
    }
  }
`,e8=(0,f.forwardRef)((e,a)=>{let r,{filters:n,removeChart:i}=e,{data:{meta:o,jobsByMonth:s}={meta:{},jobsByMonth:[]}}=(0,x.t)(e4,{variables:{adminId:n.adminId,customerId:n.customerId,endTime:n.endDate,isFixed:n.isFixed,isPlanned:n.isPlanned,locationId:n.locationId,managerId:n.managerId,postCodeAreaId:n.postCodeAreaId,serviceId:n.serviceId,slaId:n.slaId,startTime:n.startDate,supplierId:n.supplierId}});return(0,b.default)(_.default),(0,t.jsx)(B,{name:"JobsByMonth",removeChart:i,title:`Total bookings by Month (${o.aggregate?.sum.count})`,children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{min:0,title:{text:"Counts"}},tooltip:{headerFormat:'<span style="font-size:11px">{series.name}</span><br>',pointFormat:"{point.name}</span>: <b>{point.y}</b> "},series:[{name:"Month",data:(r=[],s.forEach(e=>{try{r.push({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.count})}catch(e){}}),r),showInLegend:!1}]},ref:a})})});e.s(["JobsByMonth",0,e8],810483);let e9=T.f`
  query GetJobsByService(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    jobsByService: getDashboard_Service(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { count: desc }
    ) {
      servicename: name
      count: count
      serviceid: id
    }
    meta: getDashboard_Service_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
  }
`,e7=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{meta:i,jobsByService:o}={meta:{},jobsByService:[]}}=(0,x.t)(e9,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),(0,t.jsx)(B,{name:"JobsByService",removeChart:n,title:`Total bookings by Service (${i.aggregate?.sum.count})`,children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"pie"},title:{text:null},series:[{data:o.map(e=>({name:e.servicename,y:e.count})),showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:null}},ref:a})})});e.s(["JobsByService",0,e7],9762);let te=T.f`
  query GetDashboard_SlA(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    jobsla: getDashboard_SLA(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { name: asc }
    ) {
      count
      sla_name: name
    }
  }
`,tt=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{jobsla:i}={jobsla:[]}}=(0,x.t)(te,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"jobsBySLA",removeChart:n,title:"Bookings By SLAs",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{plotBackgroundColor:null,plotBorderWidth:0,plotShadow:!1},title:{text:"SLAs",align:"center",verticalAlign:"middle",y:60},tooltip:{pointFormat:"{series.name}: <b>{point.percentage:.1f}%</b>"},accessibility:{point:{valueSuffix:"%"}},plotOptions:{pie:{dataLabels:{enabled:!0,distance:-50,style:{fontWeight:"bold",color:"white"}},startAngle:-90,endAngle:90,center:["50%","75%"],size:"110%"}},series:[{type:"pie",name:"SLA",innerSize:"50%",data:i.map(e=>({name:e.sla_name,y:e.count})),showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:null}},ref:a})})});e.s(["jobsBySLA",0,tt],90670);let ta=T.f`
  query GetJobsByStatus(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    jobsByStatus: getDashboard_Count_By_Status(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: {}
    ) {
      statusname: name
      count: count
    }
    meta: getDashboard_Count_By_Status_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { count: desc }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
  }
`,tr=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{meta:i,jobsByStatus:o}={meta:{},jobsByStatus:[]}}=(0,x.t)(ta,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),o&&(0,t.jsx)(B,{name:"JobsByStatusPieChart",removeChart:n,title:`Total bookings by Status (${i.aggregate?.sum.count})`,children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"pie"},title:{text:null},tooltip:{formatter:function(){return"<b>"+this.x+"</b><br/>"+this.series.name+": "+this.y}},series:[{data:o.map(e=>({name:e.statusname,y:e.count})),showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:null}},ref:a})})});e.s(["JobsByStatusPieChart",0,tr],408233);let tn=T.f`
  query GetJobsFinancialByDay(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    jobsFinancialByDay: getDashboard_Financial_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      customerAmount: reactive_customer
      supplierAmount: reactive_supplier
      jobDate: date_val1_extra
      jobRevenue: reactive_revenue
    }
    meta: getDashboard_Financial_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          sumJobRevenue: reactive_revenue
        }
      }
    }
  }
`,ti=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{jobsFinancialByDay:i}={jobsFinancialByDay:[]}}=(0,x.t)(tn,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"JobsFinancialByDayLineChart",removeChart:n,title:"Total Revenue by Day",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}},series:[{type:"column",name:"Job Amount",data:i.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.customerAmount})),showInLegend:!1},{type:"column",name:"Revenu",data:i.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.jobRevenue})),showInLegend:!1}]},ref:a})})});e.s(["JobsFinancialByDayLineChart",0,ti],97806);let to=T.f`
  query GetSLAJobsByMonth(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    jobSLAByMonth: getDashboard_SLA_By_Month(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { strval_extra: desc }
    ) {
      slaname: name
      count
      month: strval_extra
      p1: value
      p5: intval_extra
      p2: reactive_customer
      P3: ppm_customer
      P4: reactive_supplier
    }
  }
`,ts=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{jobSLAByMonth:i}={jobSLAByMonth:[]}}=(0,x.t)(to,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"JobSLAByMonth",removeChart:n,title:"Monthly SLAs ",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:null},tooltip:{headerFormat:"<b>{series.slaname}</b><br>",pointFormat:"{series.count}"},plotOptions:{series:{marker:{enabled:!0}}},series:[{name:"P1",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.P1}))},{name:"P2",data:i.map(e=>({nam:(0,E.f)(new Date(e.month),"LLL yyyy"),name:e.month,y:e.P2}))},{name:"P3",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.P3}))},{name:"P4",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.P4}))},{name:"P5",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.P5}))}]},ref:a})})});e.s(["JobSLAByMonth",0,ts],310791);let td=T.f`
  query GetNewCustomerAccounts(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    newCustomerAccounts: getDashboard_Count_New_Customer_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: desc }
    ) {
      date: date_val1_extra
      count
    }
    meta: getDashboard_Count_New_Customer_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,tl=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{newCustomerAccounts:i}={newCustomerAccounts:[]}}=(0,x.t)(td,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"NewCustomerAccountsChart",removeChart:n,title:"New Customer Accounts",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.count||0})),name:"Active Customer",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}}},ref:a})})});e.s(["NewCustomerAccountsChart",0,tl],35348);let tc=T.f`
  query GetAverageProfit(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    quoteAcceptanceRate: getDashboard_Quote_Acceptance_Rate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      count: value
      date: date_val1_extra
    }
    meta: getDashboard_Quote_Acceptance_Rate_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,tu=ec.f,tp=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(tu,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(tu,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsx)(R.f,{direction:"row",justifyContent:"space-between",children:(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})},tm=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{quoteAcceptanceRate:c}={quoteAcceptanceRate:[]}}=(0,x.t)(tc,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,startTime:o.startDate,supplierId:o.supplierId?.value}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"QuoteAcceptanceRateChart",removeChart:r,title:"Quote Acceptance Rate",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(tp,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"spline",zoomType:"x"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{data:c.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.count||0})),name:"%",showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"%"}}},ref:a})})});e.s(["QuoteAcceptanceRateChart",0,tm],711835);let tI=T.f`
  query GetNewCustomerAccounts(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    newSupplierAccounts: getDashboard_Count_New_Supplier_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: desc }
    ) {
      date: date_val1_extra
      count
    }
    meta: getDashboard_Count_New_Supplier_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,tf=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{newSupplierAccounts:i}={newSupplierAccounts:[]}}=(0,x.t)(tI,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"NewSupplierAccountsChart",removeChart:n,title:"New Supplier Accounts",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.count||0})),name:"Active Supplier",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}}},ref:a})})});e.s(["NewSupplierAccountsChart",0,tf],469845);let tg=T.f`
  query GetPercentageOfSpendByServiceLine(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    percentageOfSpendByServiceLine: getDashboard_Count_All_Job_by_Service(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      serviceName: strval_extra
      currentAmount: reactive_customer
      lastAmount: ppm_customer
    }
    meta: getDashboard_Count_All_Job_by_Service_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`;var th=e.i(836072),ty=e.i(98762);let tv={item:"reactive_customer",order:"desc"},t$=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tv}),{data:{percentageOfSpendByServiceLine:s,meta:d}={percentageOfSpendByServiceLine:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tg,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,t.jsx)(B,{isTable:!0,name:"PercentageOfSpendByServiceLineTable",removeChart:n,title:"% Of Spend By Service Line",children:(0,t.jsx)(th.f,{columns:[{text:"Service Name"},{sortable:!0,sortName:"reactive_customer",text:"Current Amount"},{sortable:!0,sortName:"last_amount",text:"Last Amount"}],history:!1,initialSort:tv,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({serviceName:e.serviceName,currentAmount:e.currentAmount,lastAmount:e.lastAmount}))})})});t$.propTypes={filters:eo.object},e.s(["PercentageOfSpendByServiceLineTable",0,t$],366964);let tb=T.f`
  query GetPercentageOfWorkOrdersByServiceLine(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    percentageOfWorkOrdersByServiceLine: getDashboard_Count_Job_by_Service(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      countLastYear: value
      countJobIdCurrentYear: intval_extra
      serviceName: strval_extra
    }
    meta: getDashboard_Count_Job_by_Service_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { intval_extra: desc }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,tx={item:"intval_extra",order:"desc"},tT=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tx}),{data:{percentageOfWorkOrdersByServiceLine:s,meta:d}={percentageOfWorkOrdersByServiceLine:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tb,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,t.jsx)(B,{isTable:!0,name:"PercentageOfWorkOrdersByServiceLineTable",removeChart:n,title:"% Of Work Orders By Service Line",children:(0,t.jsx)(th.f,{columns:[{text:"Service name"},{sortable:!0,sortName:"intval_extra",text:"current year"},{sortable:!0,sortName:"value",text:" last year"}],history:!1,initialSort:tx,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({serviceName:e.serviceName,countJobIdCurrentYear:e.countJobIdCurrentYear,countLastYear:e.countLastYear}))})})});tT.propTypes={filters:eo.object},e.s(["PercentageOfWorkOrdersByServiceLineTable",0,tT],175417);let tC=T.f`
  query getDashboard_Financial_By_Month(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    financebymonth: getDashboard_Financial_By_Month(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      month: name
      reactive_customer
      reactive_revenue
      reactive_supplier
    }
  }
`,t_=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{financebymonth:i}={financebymonth:[]}}=(0,x.t)(tC,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"ReactiveAmountByMonth",removeChart:n,title:"Supplier/Customer Amounts By Month",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Amount(£)"}},labels:{items:[{style:{fontSize:"15px",left:"50px",top:"18px"}}]},series:[{type:"column",name:"Customer",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.reactive_customer}))},{type:"column",name:"supplier",data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.reactive_supplier}))},{type:"spline",name:"Revenue",marker:{lineWidth:2,fillColor:"white"},data:i.map(e=>({name:(0,E.f)(new Date(e.month),"LLL yyyy"),y:e.reactive_revenue}))}]},ref:a})})});e.s(["ReactiveAmountByMonth",0,t_],120247);let tw=T.f`
  query GetDashboard_SlA(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    sla: getDashboard_SLA(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { name: asc }
    ) {
      count
      sla_name: name
      Breached_Count: ppm_customer
      Live_Count: reactive_customer
    }
  }
`,tA=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{sla:i}={sla:[]}}=(0,x.t)(tw,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"ReactiveBySLA",removeChart:n,title:"Reactive By SLA",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"bar"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{min:0,labels:{overflow:"justify"}},plotOptions:{bar:{dataLabels:{enabled:!0}}},legend:{layout:"vertical",align:"right",verticalAlign:"top",x:-40,y:80,floating:!0,borderWidth:1,shadow:!0},credits:{enabled:!1},series:[{name:"live jobs",data:i.map(e=>({name:e.sla_name,y:e.Live_Count})),showInLegend:!1},{name:"Breached jobs",data:i.map(e=>({name:e.sla_name,y:e.Breached_Count})),showInLegend:!1}]},ref:a})})});e.s(["ReactiveBySLA",0,tA],313910);let tj=T.f`
  query GetSpendByCoverageArea(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    spendByCoverageArea: getDashboard_Sum_CustomerAmount_By_Coverage(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      coverage: strval_extra
      total: reactive_customer
    }
    meta: getDashboard_Sum_CustomerAmount_By_Coverage_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,tS={item:"reactive_customer",order:"desc"},tP=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tS}),{data:{spendByCoverageArea:s,meta:d}={spendByCoverageArea:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tj,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,t.jsx)(B,{isTable:!0,name:"SpendByCoverageAreaTable",removeChart:n,title:"Spend By Coverage Area",children:(0,t.jsx)(th.f,{columns:[{text:"coverage"},{sortable:!0,sortName:"reactive_customer",text:"Total"}],history:!1,initialSort:tS,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({coverage:e.coverage,total:e.total}))})})});tP.propTypes={filters:eo.object},e.s(["SpendByCoverageAreaTable",0,tP],220690);let tD=T.f`
  query GetNewCustomerAccounts(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    spendFromNewCustomerAccounts: getDashboard_Count_New_Customer_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      count: count
    }
    meta: getDashboard_Count_New_Customer_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,tO=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{spendFromNewCustomerAccounts:i}={spendFromNewCustomerAccounts:[]}}=(0,x.t)(tD,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"SpendFromNewCustomerAccountsChart",removeChart:n,title:"Spend From New Customer Accounts",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.count||0})),name:"Active Customer",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}}},ref:a})})});e.s(["SpendFromNewCustomerAccountsChart",0,tO],495466);let tF=T.f`
  query GetSumQuoteAcceptedByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    meta: getDashboard_Sum_Quote_Accepted_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
    sumQuoteAccepted: getDashboard_Sum_Quote_Accepted_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      sum: reactive_customer
      jobDate: date_val1_extra
    }
  }
`,tR=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{sumQuoteAccepted:i}={sumQuoteAccepted:[]}}=(0,x.t)(tF,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"SumQuoteAccepted",removeChart:n,title:"Value of Quotes Accepted By Date",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}},series:[{name:"sum",data:i.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.sum})),showInLegend:!1}]},ref:a})})});e.s(["SumQuoteAccepted",0,tR],822015);let tB=T.f`
  query GetSumQuoteSendByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    meta: getDashboard_Sum_Quote_Quotations_Sent_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
    sumQuoteSent: getDashboard_Sum_Quote_Quotations_Sent_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      sum: reactive_customer
      jobDate: date_val1_extra
    }
  }
`,tL=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{sumQuoteSent:i}={sumQuoteSent:[]}}=(0,x.t)(tB,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"SumQuoteSent",removeChart:n,title:"Value Of Quotations Sent By Date",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}},series:[{name:"sum",data:i.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.sum})),showInLegend:!1}]},ref:a})})});e.s(["SumQuoteSent",0,tL],806897);let tz=T.f`
  query GetTopAssetsByNumberOfJobs(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topAssetsByNumberOfJobs: getDashboard_Asset(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      assetName: strval_extra
      amount: ppm_customer
      countOfferedJob: count
    }
    meta: getDashboard_Asset_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`;var tM=e.i(879436);let tk={item:"ppm_customer",order:"desc"},tE=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tk}),{data:{topAssetsByNumberOfJobs:s,meta:d}={topAssetsByNumberOfJobs:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tz,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Name"},{sortable:!0,sortName:"ppm_customer",text:"Amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amount)}},{sortable:!0,sortName:"count",text:"Count Offered Job"}];return(0,t.jsx)(B,{isTable:!0,name:"TopAssetsByNumberOfJobsTable",removeChart:n,title:"Top Assets By Number Of Jobs",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:tk,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({assetName:e.assetName,amount:e.amount,countOfferedJob:e.countOfferedJob}))})})});tE.propTypes={filters:eo.object},e.s(["TopAssetsByNumberOfJobsTable",0,tE],255787);let tH=T.f`
  query GetTopAssetsBySpend(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topAssetsBySpend: getDashboard_Asset(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      assetName: strval_extra
      asset_id: intval_extra
      amount: reactive_customer
    }
    meta: getDashboard_Asset_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,tN={item:"reactive_customer",order:"desc"},tW=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tN}),{data:{topAssetsBySpend:s,meta:d}={topAssetsBySpend:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tH,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Name"},{sortable:!0,sortName:"reactive_customer",text:"Amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amount)}}];return(0,t.jsx)(B,{isTable:!0,name:"TopAssetsBySpendTable",removeChart:n,title:"Top Assets By Spend",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:tN,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({assetName:e.assetName,amount:e.amount}))})})});tW.propTypes={filters:eo.object},e.s(["TopAssetsBySpendTable",0,tW],657830);let tq=T.f`
  query GetTopAssetTypesBySpend(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topAssetTypesBySpend: getDashboard_AssetTypes(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      amount: reactive_customer
      assetTypeName: strval_extra
      assetTypeID: intval_extra
    }
    meta: getDashboard_AssetTypes_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,tJ={item:"reactive_customer",order:"desc"},tG=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tJ}),{data:{topAssetTypesBySpend:s,meta:d}={topAssetTypesBySpend:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tq,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Name"},{sortable:!0,sortName:"reactive_customer",text:"Amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amount)}}];return(0,t.jsx)(B,{isTable:!0,name:"TopAssetTypesBySpendTable",removeChart:n,title:"Top Asset Types By Spend",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:tJ,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({assetTypeName:e.assetTypeName,amount:e.amount}))})})});tG.propTypes={filters:eo.object},e.s(["TopAssetTypesBySpendTable",0,tG],897568);let tV=T.f`
  query GetTopCustomersByNumberOfProperties(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topCustomersByNumberOfProperties: getDashboard_Customers_By_Location(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      countLocationId: value
      accountName: strval_extra
      customerAmount: reactive_amount
    }

    meta: getDashboard_Customers_By_Location_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,tQ={item:"reactive_customer",order:"desc"},tY=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tQ}),{data:{topCustomersByNumberOfProperties:s,meta:d}={topCustomersByNumberOfProperties:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tV,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Account name"},{sortable:!0,sortName:"reactive_customer",text:"Count Location"},{text:"Customer amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.customerAmount)}}];return(0,t.jsx)(B,{isTable:!0,name:"TopCustomersByNumberOfPropertiesTable",removeChart:n,title:"Top Customers By Number Of Properties",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:tQ,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({accountName:e.accountName,countLocationId:e.countLocationId,customerAmount:e.customerAmount}))})})});tY.propTypes={filters:eo.object},e.s(["TopCustomersByNumberOfPropertiesTable",0,tY],654063);let tU=T.f`
  query GetTopCustomersByProfit(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topCustomersByProfit: getDashboard_Customer_Profit(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: reactive_customer
    }
    meta: getDashboard_Customer_Profit_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,tX=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{topCustomersByProfit:i}={topCustomersByProfit:[]}}=(0,x.t)(tU,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"TopCustomersByProfitChart",removeChart:n,title:"Top Customers By Profit",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.avg||0})),name:"Amount",showInLegend:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Amount(£)"}}},ref:a})})});e.s(["TopCustomersByProfitChart",0,tX],465607);let tK=T.f`
  query GetTopPropertiesBySpend(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topPropertiesBySpend: getDashboard_Location(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      locationName: strval_extra
      locationId: intval_extra
      amount: reactive_customer
    }
    meta: getDashboard_Location_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,tZ={item:"reactive_customer",order:"desc"},t0=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:tZ}),{data:{topPropertiesBySpend:s,meta:d}={topPropertiesBySpend:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(tK,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Name"},{sortable:!0,sortName:"reactive_customer",text:"Amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amount)}}];return(0,t.jsx)(B,{isTable:!0,name:"TopPropertiesBySpendTable",removeChart:n,title:"Top Properties By Spend",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:tZ,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({locationName:e.locationName,amount:e.amount}))})})});t0.propTypes={filters:eo.object},e.s(["TopPropertiesBySpendTable",0,t0],451508);let t1=T.f`
  query GetTopSuppliersByNumberOfJobs(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topSuppliersByNumberOfJobs: getDashboard_Supplier_To_Accept_Job(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      countAcceptedJob: count
      amountAcceptedJob: reactive_customer
      supplierName: strval_extra
    }
    meta: getDashboard_Supplier_To_Accept_Job_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,t2={item:"reactive_customer",order:"desc"},t5=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:t2}),{data:{topSuppliersByNumberOfJobs:s,meta:d}={topSuppliersByNumberOfJobs:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(t1,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Supplier Name"},{sortable:!0,sortName:"count",text:"Count Accepted Job"},{sortable:!0,sortName:"reactive_customer",text:"Amount Accepted Job",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amountAcceptedJob)}}];return(0,t.jsx)(B,{isTable:!0,name:"TopSuppliersByNumberOfJobsTable",removeChart:n,title:"Top Suppliers By Number Of Jobs and Earnings",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:t2,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({supplierName:e.supplierName,countAcceptedJob:e.countAcceptedJob,amountAcceptedJob:e.amountAcceptedJob}))})})});t5.propTypes={filters:eo.object},e.s(["TopSuppliersByNumberOfJobsTable",0,t5],533010);let t3=T.f`
  query GetTopSuppliersByQuoteReturn(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topSuppliersByQuoteReturn: getDashboard_Suppliers_By_Quote_Return(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      reactiveAmount: reactive_supplier
      dayDifference: count
      supplierName: strval_extra
    }
    meta: getDashboard_Suppliers_By_Quote_Return_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,t6={item:"reactive_supplier",order:"desc"},t4=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:t6}),{data:{topSuppliersByQuoteReturn:s,meta:d}={topSuppliersByQuoteReturn:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(t3,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,t.jsx)(B,{isTable:!0,name:"TopSuppliersByQuoteReturnTable",removeChart:n,title:"Top Suppliers By Quote Return",children:(0,t.jsx)(th.f,{columns:[{text:"Supplier Name"},{sortable:!0,sortName:"reactive_suppliers",text:"Reactive Amount"},{text:"Day Difference"}],history:!1,initialSort:t6,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({supplierName:e.supplierName,reactiveAmount:e.reactiveAmount,dayDifference:e.dayDifference}))})})});t4.propTypes={filters:eo.object},e.s(["TopSuppliersByQuoteReturnTable",0,t4],467558);let t8=T.f`
  query GetTopSuppliersByTimeToSubmitJobReport(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    topSuppliersByTimeToSubmitJobReport: getDashboard_Supplier_To_Submit_Job(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      supplier_name: strval_extra
      supplier_id: value
      amount: reactive_customer
    }
    meta: getDashboard_Supplier_To_Submit_Job_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,t9={item:"reactive_customer",order:"desc"},t7=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:t9}),{data:{topSuppliersByTimeToSubmitJobReport:s,meta:d}={topSuppliersByTimeToSubmitJobReport:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(t8,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Supplier Name"},{sortable:!0,sortName:"reactive_customer",text:"Amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amount)}}];return(0,t.jsx)(B,{isTable:!0,name:"TopSuppliersByTimeToSubmitJobReportTable",removeChart:n,title:"Top Suppliers By Time To Submit Job",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:t9,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({supplier_name:e.supplier_name,amount:e.amount}))})})});t7.propTypes={filters:eo.object},e.s(["TopSuppliersByTimeToSubmitJobReportTable",0,t7],548068);var ae=e.i(615198),at=e.i(506656),aa=e.i(659587),ar=e.i(871931),an=e.i(760981),ai=e.i(302966);let ao=(0,f.forwardRef)((e,a)=>{let r,n,{initialData:i,jobs:o=[]}=e;return(0,b.default)(_.default),(0,t.jsxs)(ar.f,{children:[(0,t.jsx)(ai.f,{expandIcon:(0,t.jsx)(aa.default,{}),children:"Total cost of ownership"}),(0,t.jsx)(an.f,{children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:(n=(e=>{let{acquisitionCost:t,datePutInService:a,maintenanceSpend:r,residualValue:n,usefulLife:i}=e,o=parseInt(r)/12,s=(0,E.f)(new Date(a),"MMMM yyyy");return Array(parseInt(i)+1).fill({}).map((e,r)=>0===r?{name:s,y:(0,at.f)(parseInt(t),2)}:r+1===parseInt(i)+1?{name:(0,E.f)((0,ae.f)(new Date(a),r),"MMMM yyyy"),y:(0,at.f)(r*o+parseInt(t)-parseInt(n),2)}:{name:(0,E.f)((0,ae.f)(new Date(a),r),"MMMM yyyy"),y:(0,at.f)(r*o+parseInt(t),2)})})(i),r=[],o.map(async e=>{let t=(0,E.f)(new Date(e.scheduledAt?e.scheduledAt:e.timingStart),"yyyy dd MMM");e.meta?.customerVATInvoice&&r.push({name:t,y:e.meta?.customerVATInvoice.expensesInfo.expensesTotal})}),{chart:{type:"line",zoomType:"x"},title:{text:"TCO"},series:[{data:n,showInLegend:!1},{data:Object.keys(r).map(e=>({name:e,y:r[e]})),name:"Total Costs ",showInLegend:!1,type:"column",visible:!1}],xAxis:{type:"category",title:null},yAxis:{title:{text:"£"}}}),ref:a})})]})});e.s(["TotalCostOfOwnershipChart",0,ao],396753);let as=T.f`
  query GetFinancialByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    averageJobLength: getDashboard_Financial_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: reactive_revenue
    }
    meta: getDashboard_Financial_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,ad=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{averageJobLength:i}={averageJobLength:[]}}=(0,x.t)(as,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"TotalJobRevenueChart",removeChart:n,title:"Total Job Revenue",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Amounts(£)"}},series:[{data:i.map(e=>({name:(0,E.f)(new Date(e.date),"yyyy dd MMM"),y:e.avg||0})),name:"Revenue",showInLegend:!1}]},ref:a})})});e.s(["TotalJobRevenueChart",0,ad],180779);let al=T.f`
  query GetTotalQuotInvoiceSendByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    meta: getDashboard_Count_Quote_InvoiceSent_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
    totalQuoteInvoiceSent: getDashboard_Count_Quote_InvoiceSent_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      count: count
      jobDate: date_val1_extra
    }
  }
`,ac=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{totalQuoteInvoiceSent:i}={totalQuoteInvoiceSent:[]}}=(0,x.t)(al,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"totalQuoteInvoiceSent",removeChart:n,title:"Total Quote Invoice Sent By Date",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}},series:[{name:"count",data:i.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.count})),showInLegend:!1}]},ref:a})})});e.s(["TotalQuoteInvoiceSent",0,ac],692976);let au=T.f`
  query GetTotalQuoteReportSendByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    meta: getDashboard_Count_Quote_ReportSent_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
    totalQuoteReportSend: getDashboard_Count_Quote_ReportSent_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      count: count
      jobDate: date_val1_extra
    }
  }
`,ap=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{data:{totalQuoteReportSend:i}={totalQuoteReportSend:[]}}=(0,x.t)(au,{variables:{adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}});return(0,b.default)(_.default),i&&(0,t.jsx)(B,{name:"TotalQuoteReportSent",removeChart:n,title:"Total Quote Report Sent by Date",children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"line",zoomType:"x"},title:{text:null},xAxis:{type:"category",title:null},yAxis:{title:{text:"Counts"}},series:[{name:"count",data:i.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.count})),showInLegend:!1}]},ref:a})})});e.s(["TotalQuoteReportSend",0,ap],775991);let am=T.f`
  query GetTotalQuoteSendByDate(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    totalQuoteSent: getDashboard_Count_QuoteSent_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      count: count
      jobDate: date_val1_extra
    }
    meta: getDashboard_Count_QuoteSent_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        sum {
          count: count
        }
      }
    }
  }
`,aI=ec.f,af=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(aI,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(aI,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsx)(R.f,{direction:"row",justifyContent:"space-between",children:(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})},ag=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{totalQuoteSent:c}={totalQuoteSent:[]}}=(0,x.t)(am,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,startTime:o.startDate,supplierId:o.supplierId?.value}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"TotalQuoteSentChart",removeChart:r,title:"Number Of Quotes",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(af,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},xAxis:{type:"category",title:null},yAxis:{title:{text:"Count"}},series:[{name:"Count, quotes",data:c.map(e=>({name:(0,E.f)(new Date(e.jobDate),"dd LLL yyyy"),y:e.count})),showInLegend:!1,color:"#1E88E5"}]},ref:a})})});e.s(["TotalQuoteSentChart",0,ag],947082);let ah=T.f`
  query GetWorstCustomersByAgedReceivables(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $limit: Int
    $locationId: Int
    $managerId: Int
    $offset: Int
    $orderBy: [dashboard_main_order_by!]
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    worstCustomersByAgedReceivables: getDashboard_Customer_Aged_Receivables(
      limit: $limit
      offset: $offset
      order_by: $orderBy
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      customer_name: strval_extra
      amount: reactive_customer
      customer_id: value
    }
    meta: getDashboard_Customer_Aged_Receivables_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        totalCount: count
      }
    }
  }
`,ay={item:"reactive_customer",order:"desc"},av=(0,f.forwardRef)((e,a)=>{let{filters:r,removeChart:n}=e,{initialData:i,ref:o}=(0,ty.Y)({filters:r,initialSort:ay}),{data:{worstCustomersByAgedReceivables:s,meta:d}={worstCustomersByAgedReceivables:[],meta:{aggregate:{}}},loading:l,refetch:c}=(0,x.t)(ah,{variables:{...i,adminId:r.adminId,customerId:r.customerId,endTime:r.endDate,isFixed:r.isFixed,isPlanned:r.isPlanned,locationId:r.locationId,managerId:r.managerId,postCodeAreaId:r.postCodeAreaId,serviceId:r.serviceId,slaId:r.slaId,startTime:r.startDate,supplierId:r.supplierId}}),u=[{text:"Customer Name"},{sortable:!0,sortName:"reactive_customer",text:"Amount",formatter:e=>{let{row:t}=e;return(0,tM.f)(t.amount)}}];return(0,t.jsx)(B,{isTable:!0,name:"WorstCustomersByAgedReceivablesTable",removeChart:n,title:"Worst Customers By Aged Receivables",children:(0,t.jsx)(th.f,{columns:u,history:!1,initialSort:ay,loading:l,meta:d,ref:o,refetch:c,rows:s.map(e=>({customer_name:e.customer_name,amount:e.amount}))})})});av.propTypes={filters:eo.object},e.s(["WorstCustomersByAgedReceivablesTable",0,av],224832);let a$=T.f`
  query GetSlaBreachCount(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    slaBreachCount: getDashboard_Count_SLA_Breach_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_Count_SLA_Breach_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,ab=ec.f,ax=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(ab,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(ab,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o}),(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})]}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})},aT=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{slaBreachCount:c}={slaBreachCount:[]}}=(0,x.t)(a$,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,slaId:o.slaId?.value,startTime:o.startDate,supplierId:o.supplierId?.value}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"SlaBreachCountChart",removeChart:r,title:"SLA Breach (Count)",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(ax,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column"},title:{text:null},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},series:[{name:"Count, jobs",data:c.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.avg||0})),showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Count"}}},ref:a})})});e.s(["SlaBreachCountChart",0,aT],747800);let aC=T.f`
  query GetSlaBreachPercentage(
    $adminId: Int
    $customerId: Int
    $endTime: timestamptz
    $isFixed: Int
    $isPlanned: Int
    $locationId: Int
    $managerId: Int
    $postCodeAreaId: Int
    $serviceId: Int
    $slaId: Int
    $startTime: timestamptz
    $supplierId: Int
  ) {
    slaBreachPercentage: getDashboard_SLA_Breach_Percentage_By_Date(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
      order_by: { date_val1_extra: asc }
    ) {
      date: date_val1_extra
      avg: value
    }
    meta: getDashboard_SLA_Breach_Percentage_By_Date_aggregate(
      args: {
        adminId: $adminId
        customerId: $customerId
        endTime: $endTime
        isFixed: $isFixed
        isPlanned: $isPlanned
        locationId: $locationId
        managerId: $managerId
        postCodeAreaId: $postCodeAreaId
        serviceId: $serviceId
        slaId: $slaId
        startTime: $startTime
        supplierId: $supplierId
      }
    ) {
      aggregate {
        avg {
          avg: value
        }
      }
    }
  }
`,a_=ec.f,aw=e=>{let{setFilters:a,initialFilters:r,filters:n}=e,{user:i}=(0,ea.f)(),{control:o,errors:s,handleSubmit:d,register:l,reset:c,watch:u}=(0,er.G)({defaultValues:{...n}}),p={errors:s,register:l,control:o,reset:c,filters:n},m=u("intervals");return(0,t.jsx)(t.Fragment,{children:(0,t.jsx)("form",{onSubmit:d(e=>{let t="custom"===e.intervals?{startDate:e.startDate,endDate:e.endDate,intervals:e.intervals}:v(e.intervals),r=i.accountId,n=i.accountType;a({...t,...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:r,accountType:n}),...{customerId:e.customerId,locationId:e.locationId,serviceId:e.serviceId,slaId:e.slaId,supplierId:e.supplierId,managerId:e.managerId}})}),children:(0,t.jsxs)(R.f,{children:[(0,t.jsx)(ef,{sx:{mt:1,mb:.5},control:o,name:"intervals",options:y,variant:"standard"}),"custom"===m&&(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(a_,{...p,name:"startDate",placeholder:"Start Date"})}),(0,t.jsx)(G.f,{sx:{mt:2,width:"45%"},children:(0,t.jsx)(a_,{...p,name:"endDate",placeholder:"End Date"})})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"customerId",type:"customer",control:o,textFieldValue:!0,setTextFieldValue:!0}),(0,t.jsx)(el,{...p,name:"supplierId",type:"supplier",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"locationId",type:"property",control:o}),(0,t.jsx)(el,{...p,name:"serviceId",type:"service",control:o})]}),(0,t.jsxs)(R.f,{direction:"row",justifyContent:"space-between",children:[(0,t.jsx)(el,{...p,name:"slaId",type:"sla",control:o}),(0,t.jsx)(el,{...p,name:"managerId",type:"user",control:o})]}),(0,t.jsxs)(R.f,{mt:10,spacing:2,direction:"row",justifyContent:"flex-end",children:[(0,t.jsx)(en.f,{onClick:()=>{c({initialFilters:r}),a(r)},variant:"outlined",style:{textTransform:"none"},children:"Reset filters"}),(0,t.jsx)(en.f,{type:"submit",variant:"contained",style:{textTransform:"none"},children:"Apply"})]})]})})})},aA=(0,f.forwardRef)((e,a)=>{let{removeChart:r}=e,{user:n}=(0,ea.f)(),i={...v(y.find(e=>e.default).value),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:n.accountId,accountType:n.accountType,customerId:null,supplierId:null,locationId:null,serviceId:null,slaId:null,managerId:null})},[o,s]=(0,f.useState)(i),[d,l]=(0,f.useState)(!1),{data:{slaBreachPercentage:c}={slaBreachPercentage:[]}}=(0,x.t)(aC,{onCompleted:()=>{l(!1)},variables:{adminId:o.adminId,customerId:o.customerId?.value,endTime:o.endDate,locationId:o.locationId?.value,managerId:o.managerId?.value,serviceId:o.serviceId?.value,slaId:o.slaId?.value,startTime:o.startDate,supplierId:o.supplierId?.value}});return(0,b.default)(_.default),c&&(0,t.jsx)(ee,{name:"SlaBreachPercentageChart",removeChart:r,title:"SLA Breach (Percentage)",openModal:d,setOpenModal:l,filtersComponent:(0,t.jsx)(aw,{filters:o,initialFilters:i,setFilters:s}),activeFiltersComponent:(0,t.jsx)(eb,{filters:o}),children:(0,t.jsx)(w.default,{callback:e=>{e.reflow()},constructorType:"chart",Highcharts:_.default,options:{chart:{type:"column"},exporting:{buttons:{contextButton:{align:"right",x:0,y:5,verticalAlign:"top",symbol:"menuball"}}},title:{text:null},series:[{name:"%",data:c.map(e=>({name:(0,E.f)(new Date(e.date),"dd LLL yyyy"),y:e.avg||0})),showInLegend:!1,color:"#1E88E5"}],xAxis:{type:"category",title:null},yAxis:{title:{text:"Percentage"}}},ref:a})})});e.s(["SlaBreachPercentageChart",0,aA],21364),e.i(845966),e.i(581928),e.i(965507),e.i(134800),e.i(240033),e.i(545741),e.i(96722),e.i(277431),e.i(777390),e.i(738056),e.i(163396),e.i(932347),e.i(34831),e.i(607499),e.i(929147),e.i(368557),e.i(108603),e.i(810483),e.i(9762),e.i(90670),e.i(408233),e.i(97806),e.i(310791),e.i(35348),e.i(711835),e.i(469845),e.i(366964),e.i(175417),e.i(120247),e.i(313910),e.i(220690),e.i(495466),e.i(822015),e.i(806897),e.i(255787),e.i(657830),e.i(897568),e.i(654063),e.i(465607),e.i(451508),e.i(533010),e.i(467558),e.i(548068),e.i(396753),e.i(180779),e.i(692976),e.i(775991),e.i(947082),e.i(224832),e.i(747800),e.i(21364),e.s(["SlaBreachPercentageChart",0,aA],520419),e.i(520419),e.s(["AverageAllocationTime",0,L,"AverageDaysOutstandingChart",0,H,"AverageJobLengthChart",0,eT,"AverageJobRevenueChart",0,eS,"AverageProfitChart",0,eF,"AverageQuoteValueChart",0,ez,"AverageTimeToAcceptByMinuteChart",0,eH,"AverageTimeToAttendanceChart",0,eW,"AverageTimeToSubmitJobReportChart",0,eJ,"AverageToCloseByHourChart",0,eY,"AvgPriceChart",0,eD,"CountByActiveAccountChart",0,eX,"CountJobsEngagementRateChart",0,eZ,"CountOpenJobsByDateChart",0,e1,"CustomerAndSupplierAmounts",0,e5,"JobSLAByMonth",0,ts,"JobsByDayLineChart",0,e6,"JobsByMonth",0,e8,"JobsByService",0,e7,"JobsByStatusPieChart",0,tr,"JobsFinancialByDayLineChart",0,ti,"LateAttendanceBySupplierChart",0,M,"NewCustomerAccountsChart",0,tl,"NewSupplierAccountsChart",0,tf,"PercentageOfSpendByServiceLineTable",0,t$,"PercentageOfWorkOrdersByServiceLineTable",0,tT,"QuoteAcceptanceRateChart",0,tm,"ReactiveAmountByMonth",0,t_,"ReactiveBySLA",0,tA,"SlaBreachCountChart",0,aT,"SlaBreachPercentageChart",0,aA,"SpendByCoverageAreaTable",0,tP,"SpendFromNewCustomerAccountsChart",0,tO,"SumQuoteAccepted",0,tR,"SumQuoteSent",0,tL,"TopAssetTypesBySpendTable",0,tG,"TopAssetsByNumberOfJobsTable",0,tE,"TopAssetsBySpendTable",0,tW,"TopCustomersByNumberOfPropertiesTable",0,tY,"TopCustomersByProfitChart",0,tX,"TopPropertiesBySpendTable",0,t0,"TopSuppliersByNumberOfJobsTable",0,t5,"TopSuppliersByQuoteReturnTable",0,t4,"TopSuppliersByTimeToSubmitJobReportTable",0,t7,"TotalCostOfOwnershipChart",0,ao,"TotalJobRevenueChart",0,ad,"TotalQuoteInvoiceSent",0,ac,"TotalQuoteReportSend",0,ap,"TotalQuoteSentChart",0,ag,"WorstCustomersByAgedReceivablesTable",0,av,"jobsBySLA",0,tt],998533);var aj=e.i(998533),aS=e.i(498681),aP=e.i(799083),aD=e.i(152078);let aO=e=>{let a,{layout:r,setLayout:n,onSuccess:i}=e,o=(0,aS.f)(),{control:s,handleSubmit:d}=(0,er.G)({defaultValues:(a={},r?.lg?.map(e=>a={...a,[e.i]:!0}),a)}),l=o.admin?.availableCharts||[];return(0,t.jsx)("form",{id:"offCanvasForm",onSubmit:d(e=>{n({lg:(e=>{let{newLayout:t,preLayout:a}=e,{lg:r=[]}=a,n=r.filter(e=>t[e.i]),i=Object.keys(t).map(e=>({name:e,status:!!t[e]})).filter(e=>!n.find(t=>t.i===e.name)).filter(e=>e.status).map(e=>({i:e.name,w:4,h:4,x:0,y:0,minW:4,maxW:12,minH:4,maxH:4}));return[...n,...i]})({newLayout:e,preLayout:r})}),i()}),children:l.map(e=>(0,t.jsx)(S.f,{variant:"outlined",style:{marginBottom:"5px"},children:(0,t.jsx)(P.f,{children:(0,t.jsx)(R.f,{children:(0,t.jsx)(er.e,{control:s,name:e.value,render:a=>{let{value:r,onChange:n}=a;return(0,t.jsx)(aD.f,{label:e.label,control:(0,t.jsx)(aP.f,{checked:r,color:"secondary",onChange:e=>n(e.target?.checked)})})}})})})},e.value))})};var aF=e.i(411331);let aR=(0,f.memo)(e=>{let a,{category:r,supplierId:n=null,locationId:i=null}=e,o=(0,g.WidthProvider)(g.Responsive),s=(0,aF.f)(),{user:d}=(0,ea.f)(),l=(0,f.useRef)([]),c=y.find(e=>e.default),u={...(a=new Date,{startDate:(0,h.f)(a,c.value),endDate:a}),...(e=>{let{accountId:t,accountType:a}=e;return"admin"===a?{adminId:t}:{accountId:t}})({accountId:d.accountId,accountType:d.accountType}),locationId:i,supplierId:n},[p]=(0,f.useState)(u),[m,v]=(0,f.useState)(()=>{let e=window.localStorage.getItem(`dashboardNewLayout_${r}`)||"";return e?JSON.parse(e):I[r]}),b=async e=>{window.localStorage.setItem(`dashboardNewLayout_${r}`,JSON.stringify(e))},x=e=>{v(e),window.localStorage.setItem(`dashboardNewLayout_${r}`,JSON.stringify(e))},T=()=>{s.close()};return(0,t.jsx)(t.Fragment,{children:(0,t.jsxs)(e$.f,{container:!0,spacing:2,children:[(0,t.jsxs)(e$.f,{item:!0,md:6,p:0,children:[(0,t.jsx)(en.f,{variant:"contained",color:"info",onClick:()=>{window.localStorage.removeItem(`dashboardNewLayout_${r}`),v(I[r])},sx:{alignSelf:"flex-end",marginRight:"10px"},children:"Reset Layout"}),(0,t.jsx)(en.f,{variant:"contained",color:"secondary",onClick:()=>{s.show({content:(0,t.jsx)(aO,{layout:m,setLayout:x,onSuccess:T,category:r}),submit:!0,title:"View charts list"})},sx:{alignSelf:"flex-end"},children:"Add charts"})]}),(0,t.jsx)(e$.f,{item:!0,md:12,children:(0,t.jsx)(o,{breakpoints:{lg:1200,sm:768},cols:{lg:12,sm:6},className:"layout",draggableHandle:".dragHandle",layouts:m,onLayoutChange:(e,t)=>b(t),onResizeStop:(e,t)=>{let a=e.findIndex(e=>e.i===t.i),r=l.current[a]?.chart,n=l.current[a]?.container.current;if(r&&n?.parentElement){let{clientHeight:e,clientWidth:t}=n.parentElement;r.setSize(t,e)}},children:m?.lg?.filter(e=>aj[e.i]).map((e,a)=>{let n=aj[e.i];return(0,t.jsx)("div",{"data-key":e.i,children:(0,t.jsx)(n,{filters:p,ref:e=>l.current[a]=e,removeChart:(e,t)=>{let a;v(a={lg:$.reject(m.lg,{i:t})}),window.localStorage.setItem(`dashboardNewLayout_${r}`,JSON.stringify(a))}})},e.i)})})})]})})},(e,t)=>!0);var aB=e.i(388866),aL=e.i(715007),az=e.i(889231);let aM=()=>{let e=(0,r.useRouter)(),a=e.query?.category?.toString(),n=a&&I[a]?a:"overview";return(0,t.jsxs)(e$.f,{container:!0,spacing:2,children:[(0,t.jsx)(e$.f,{item:!0,md:1,children:(0,t.jsx)(aB.f,{sx:{padding:0},children:(0,t.jsx)(aL.f,{sx:{pl:1,pr:1},children:(0,t.jsx)(az.f,{href:"/dashboard/data/business?category=overview",children:"Overview"})})})}),(0,t.jsx)(e$.f,{item:!0,md:10,children:(0,t.jsx)(aR,{category:n})},n)]})};e.s(["default",0,()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(a.f,{mb:2,variant:"h5",children:"Data - Charts"}),(0,t.jsx)(aM,{})]})],459971)}]);