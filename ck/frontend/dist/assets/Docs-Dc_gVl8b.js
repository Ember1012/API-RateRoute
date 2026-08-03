const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/core-ydTs5uS3.js","assets/rolldown-runtime-QTnfLwEv.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{a as t,t as n}from"./i18n-vendor-DgNviORu.js";import{f as r}from"./react-vendor-DPjT1HvY.js";import{h as i}from"./radix-vendor-DfaOahtL.js";import{At as a,I as o,J as s,Nt as c,Q as l,S as u,g as d,i as f,p,pt as m,vt as h}from"./lucide-vendor-BQ01uNuH.js";import{C as g,S as _,a as v,i as y,m as b,u as x}from"./index-DuIScSc0.js";import{t as S}from"./select-CsNsVPQR.js";import{t as C}from"./badge-tFMVgATw.js";import{n as w,t as ee}from"./dialog-kv1GHpJH.js";import{t as te}from"./modelMapping-CW1VfXwB.js";var T=e(t(),1),E=null,D=new Map,ne=80;function O(){return E||=Promise.all([r(()=>import(`./core-ydTs5uS3.js`),__vite__mapDeps([0,1])),r(()=>import(`./engine-javascript-DshyFdqV.js`),[]),r(()=>import(`./dark-plus-Cs2F2srj.js`),[]),r(()=>import(`./github-light-default-BXViO-2h.js`),[]),r(()=>import(`./json-qhed-kSA.js`),[]),r(()=>import(`./shellscript-CLZ0U2zV.js`),[]),r(()=>import(`./toml-CcmNWLt0.js`),[])]).then(([e,t,n,r,i,a,o])=>e.createHighlighterCore({themes:[r.default,n.default],langs:[i.default,o.default,a.default],engine:t.createJavaScriptRegexEngine()})).catch(e=>{throw E=null,e}),E}function k(e){return e.replace(/#0550AE/gi,`#075985`).replace(/#0969DA/gi,`#075985`).replace(/#1F2328/gi,`#1f2937`).replace(/#953800/gi,`#9a3412`).replace(/#0A3069/gi,`#7c2d12`).replace(/#CF222E/gi,`#b91c1c`)}function re(e,t){let[n,r]=(0,T.useState)(``),[i,a]=(0,T.useState)(()=>document.documentElement.classList.contains(`dark`));return(0,T.useEffect)(()=>{let e=document.documentElement,t=new MutationObserver(()=>{a(e.classList.contains(`dark`))});return t.observe(e,{attributes:!0,attributeFilter:[`class`]}),()=>t.disconnect()},[]),(0,T.useEffect)(()=>{let n=!1,a=t===`bash`||t===`shell`||t===`curl`?`shellscript`:t||`text`;if(!e)return r(``),()=>{n=!0};let o=`${i?`dark`:`light`}:${a}:${e}`,s=D.get(o);return s?(r(s),()=>{n=!0}):(O().then(t=>{if(!n)try{let n=t.codeToHtml(e,{lang:a,theme:i?`dark-plus`:`github-light-default`}),o=`${i?`dark`:`light`}:${a}:${e}`,s=i?n:k(n);if(D.size>=ne){let e=D.keys().next().value;e&&D.delete(e)}D.set(o,s),r(s)}catch(t){console.warn(`highlight failed`,{resolvedLang:a,isDark:i,codeLength:e.length,error:t}),r(``)}}).catch(t=>{n||(console.warn(`highlight failed`,{resolvedLang:a,isDark:i,codeLength:e.length,error:t}),r(``))}),()=>{n=!0})},[e,i,t]),n}var A=i(),j=(0,T.memo)(function({label:e,content:t,lang:r}){let{t:i}=n(),[a,o]=(0,T.useState)(!1),[s,l]=(0,T.useState)(!1),u=(0,T.useRef)(null),d=r||(e?.endsWith(`.toml`)?`toml`:e?.endsWith(`.json`)?`json`:`bash`),f=re(s?t:``,d);(0,T.useEffect)(()=>{let e=u.current;if(!e||s)return;let t=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(l(!0),t.disconnect())},{rootMargin:`360px 0px`});return t.observe(e),()=>t.disconnect()},[s]);let p=async()=>{try{await navigator.clipboard.writeText(t)}catch{let e=document.createElement(`textarea`);e.value=t,e.style.cssText=`position:fixed;left:-9999px`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}o(!0),setTimeout(()=>o(!1),2e3)};return(0,A.jsxs)(`div`,{ref:u,className:`code-panel relative`,children:[e&&(0,A.jsxs)(`div`,{className:`code-panel-header`,children:[(0,A.jsx)(`span`,{className:`code-panel-label`,children:e}),(0,A.jsx)(`button`,{onClick:()=>void p(),className:`code-panel-copy ${a?`bg-emerald-500/20 text-emerald-300`:``}`,"aria-label":i(a?`common.copied`:`common.copy`),children:a?(0,A.jsx)(c,{className:`size-3.5`}):(0,A.jsx)(h,{className:`size-3.5`})})]}),!e&&(0,A.jsx)(`div`,{className:`absolute top-2 right-2 z-10`,children:(0,A.jsx)(`button`,{onClick:()=>void p(),className:`code-panel-copy ${a?`bg-emerald-500/20 text-emerald-300`:``}`,"aria-label":i(a?`common.copied`:`common.copy`),children:a?(0,A.jsx)(c,{className:`size-3`}):(0,A.jsx)(h,{className:`size-3`})})}),f?(0,A.jsx)(`div`,{className:`code-panel-pre shiki-wrapper ${r===`json`?`text-[13px]`:`text-sm`}`,dangerouslySetInnerHTML:{__html:f}}):(0,A.jsx)(`pre`,{className:`code-panel-pre ${r===`json`?`text-[13px]`:`text-sm`}`,children:(0,A.jsx)(`code`,{children:t})})]})});function M({method:e,sm:t}){return(0,A.jsx)(`span`,{className:`inline-flex items-center font-bold border ${t?`px-1.5 py-0.5 rounded text-[10px]`:`px-2.5 py-1 rounded-lg text-xs`} ${{GET:`bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800`,POST:`bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800`,PUT:`bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800`,DELETE:`bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800`}[e]||`bg-muted text-foreground border-border`}`,children:e})}function ie({tabs:e,active:t,onChange:n}){return(0,A.jsx)(`div`,{className:`flex items-center gap-0.5 border-b border-border mb-0`,children:e.map(e=>{let r=t===e.code,i=e.code<300?`text-emerald-600 dark:text-emerald-400`:e.code<400?`text-amber-600 dark:text-amber-400`:`text-red-500 dark:text-red-400`;return(0,A.jsx)(`button`,{onClick:()=>n(e.code),className:`px-3 py-2 text-sm font-semibold border-b-2 transition-colors ${r?`border-foreground ${i}`:`border-transparent text-muted-foreground/60 hover:text-muted-foreground`}`,children:e.code},e.code)})})}function N({open:e,onClose:t,method:r,path:i,defaultBody:a,apiKey:c,baseUrl:l,allKeys:u}){let{t:d}=n(),[f,p]=(0,T.useState)(a),[m,h]=(0,T.useState)(c),[g,_]=(0,T.useState)(``),[v,y]=(0,T.useState)(null),[b,te]=(0,T.useState)(!1),[E,D]=(0,T.useState)(null);(0,T.useEffect)(()=>{e&&(p(a),h(c),_(``),y(null),D(null))},[e,a,c]);let ne=async()=>{te(!0),_(``),y(null),D(null);let e=performance.now();try{let t=i.startsWith(`/api/admin`),n={"Content-Type":`application/json`};t?n[`X-Admin-Key`]=m:i===`/v1/messages`?(n[`x-api-key`]=m,n[`anthropic-version`]=`2023-06-01`):n.Authorization=`Bearer ${m}`;let a=r===`GET`,o=l+i,s=await fetch(o,{method:r,headers:n,body:a?void 0:f.trim()||void 0});y(s.status),D(Math.round(performance.now()-e));let c=await s.text();try{_(JSON.stringify(JSON.parse(c),null,2))}catch{_(c)}}catch(t){D(Math.round(performance.now()-e)),_(`Error: ${t instanceof Error?t.message:String(t)}`)}finally{te(!1)}},O=v===null?``:v<300?`text-emerald-600`:v<400?`text-amber-600`:`text-red-500`,k=v===null?``:v<300?`bg-emerald-50 dark:bg-emerald-900/20`:v<400?`bg-amber-50 dark:bg-amber-900/20`:`bg-red-50 dark:bg-red-900/20`;return(0,A.jsx)(ee,{open:e,onOpenChange:e=>{e||t()},children:(0,A.jsxs)(w,{className:`sm:max-w-3xl max-h-[90vh] overflow-visible flex flex-col gap-0 p-0`,showCloseButton:!1,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-3 px-5 py-3.5 border-b border-border bg-muted/30`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2.5 flex-1 px-3 py-2 rounded-xl border border-border bg-background`,children:[(0,A.jsx)(M,{method:r}),(0,A.jsx)(`code`,{className:`code-inline`,children:i})]}),(0,A.jsxs)(x,{onClick:()=>void ne(),disabled:b,className:`gap-2 bg-emerald-600 px-5 text-white shrink-0 hover:bg-emerald-600/90 dark:bg-emerald-500/90 dark:hover:bg-emerald-500`,children:[b?(0,A.jsx)(s,{className:`size-4 animate-spin`}):(0,A.jsx)(o,{className:`size-4`}),d(b?`apiRef.tryIt.sending`:`apiRef.tryIt.send`)]})]}),(0,A.jsxs)(`div`,{className:`flex flex-1 min-h-0 overflow-hidden`,children:[(0,A.jsxs)(`div`,{className:`flex-1 overflow-visible p-5 space-y-4 border-r border-border`,children:[(0,A.jsxs)(`div`,{className:`rounded-xl border border-border overflow-visible`,children:[(0,A.jsx)(`div`,{className:`px-4 py-2.5 bg-muted/30 border-b border-border`,children:(0,A.jsx)(`span`,{className:`text-sm font-semibold text-foreground`,children:d(`apiRef.tryIt.authTitle`)})}),(0,A.jsxs)(`div`,{className:`p-4 space-y-3`,children:[(0,A.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(`span`,{className:`text-sm font-semibold text-foreground`,children:i===`/v1/messages`?`x-api-key`:i.startsWith(`/api/admin`)?`X-Admin-Key`:`Authorization`}),(0,A.jsx)(`span`,{className:`code-inline text-[11px]`,children:`string`})]}),(0,A.jsx)(C,{variant:`destructive`,className:`mt-1 text-[10px] px-1.5 py-0`,children:d(`apiRef.tryIt.required`)})]}),(0,A.jsx)(`input`,{className:`w-52 px-3 py-1.5 rounded-lg border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30`,placeholder:d(`apiRef.tryIt.keyPlaceholder`),value:m,onChange:e=>h(e.target.value)})]}),u.length>0&&(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(`span`,{className:`text-xs text-muted-foreground shrink-0`,children:d(`apiRef.tryIt.selectKey`)}),(0,A.jsx)(S,{value:m,onValueChange:e=>h(e),options:u.map(e=>({label:`${e.name} — ${e.key.length>20?e.key.slice(0,8)+`...`+e.key.slice(-4):e.key}`,value:e.key}))})]})]})]}),r!==`GET`&&r!==`DELETE`&&(0,A.jsxs)(`div`,{className:`rounded-xl border border-border overflow-hidden`,children:[(0,A.jsx)(`div`,{className:`px-4 py-2.5 bg-muted/30 border-b border-border`,children:(0,A.jsx)(`span`,{className:`text-sm font-semibold text-foreground`,children:d(`apiRef.tryIt.requestBody`)})}),(0,A.jsx)(`textarea`,{className:`w-full h-56 resize-none border-0 bg-background p-4 text-[15px] leading-relaxed outline-none`,style:{fontFamily:`var(--font-mono)`},value:f,onChange:e=>p(e.target.value),spellCheck:!1})]})]}),(0,A.jsx)(`div`,{className:`flex-1 overflow-auto p-5`,children:(0,A.jsxs)(`div`,{className:`rounded-xl border border-border overflow-hidden h-full flex flex-col`,children:[(0,A.jsxs)(`div`,{className:`px-4 py-2.5 bg-muted/30 border-b border-border flex items-center justify-between`,children:[(0,A.jsx)(`span`,{className:`text-sm font-semibold text-foreground`,children:d(`apiRef.tryIt.responseTitle`)}),v!==null&&(0,A.jsxs)(`div`,{className:`flex items-center gap-2.5`,children:[(0,A.jsx)(`span`,{className:`px-2 py-0.5 rounded-md text-xs font-bold ${O} ${k}`,children:v}),E!==null&&(0,A.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[E,`ms`]})]})]}),(0,A.jsx)(`div`,{className:`flex-1 overflow-auto`,children:g?(0,A.jsx)(`pre`,{className:`p-4 text-[15px] text-foreground leading-relaxed whitespace-pre-wrap`,style:{fontFamily:`var(--font-mono)`},children:(0,A.jsx)(`code`,{children:g})}):(0,A.jsx)(`div`,{className:`flex items-center justify-center h-full min-h-[200px] text-sm text-muted-foreground`,children:b?(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(s,{className:`size-4 animate-spin`}),(0,A.jsx)(`span`,{children:d(`apiRef.tryIt.sending`)})]}):(0,A.jsx)(`span`,{children:d(`apiRef.tryIt.placeholder`)})})})]})})]})]})})}var ae=(0,T.memo)(function({id:e,method:t,path:r,title:i,description:a,curlExample:s,responseExamples:c,defaultBody:l,apiKey:u,baseUrl:d,allKeys:f}){let{t:p}=n(),[m,h]=(0,T.useState)(c[0]?.code??200),g=c.find(e=>e.code===m)?.body??``,[_,b]=(0,T.useState)(!1),S=t===`GET`||t===`DELETE`||!l||(()=>{try{return JSON.parse(l),!0}catch{return!1}})(),C=!r.includes(`:`)&&r!==`/api/admin/accounts/import`&&S;return(0,A.jsx)(y,{id:e,className:`mb-4 scroll-mt-20 py-0`,children:(0,A.jsxs)(v,{className:`p-4`,children:[(0,A.jsx)(`div`,{className:`mb-3 flex flex-wrap items-start justify-between gap-3`,children:(0,A.jsxs)(`div`,{className:`min-w-0`,children:[(0,A.jsx)(`h3`,{className:`text-[17px] font-bold text-foreground`,children:i}),(0,A.jsx)(`p`,{className:`mt-0.5 text-[13px] text-muted-foreground`,children:a})]})}),(0,A.jsxs)(`div`,{className:`mb-4 flex items-center gap-2 rounded-lg border border-border bg-muted/30 p-2.5`,children:[(0,A.jsx)(M,{method:t}),(0,A.jsx)(`code`,{className:`code-inline min-w-0 flex-1 truncate`,children:r}),(0,A.jsxs)(x,{size:`sm`,onClick:()=>b(!0),disabled:!C,className:`h-8 gap-1.5 bg-emerald-600 text-white shrink-0 hover:bg-emerald-600/90 dark:bg-emerald-500/90 dark:hover:bg-emerald-500`,children:[(0,A.jsx)(o,{className:`size-3.5`}),p(`apiRef.tryIt.button`)]})]}),C&&_&&(0,A.jsx)(N,{open:_,onClose:()=>b(!1),method:t,path:r,defaultBody:l||``,apiKey:u||``,baseUrl:d||``,allKeys:f||[]}),(0,A.jsx)(`div`,{className:`mb-4`,children:(0,A.jsx)(j,{label:`cURL`,content:s,lang:`bash`})}),(0,A.jsxs)(`div`,{className:`code-panel`,children:[(0,A.jsx)(`div`,{className:`code-panel-header px-4 pt-1.5 pb-0`,children:(0,A.jsx)(ie,{tabs:c.map(e=>({code:e.code})),active:m,onChange:h})}),(0,A.jsx)(`pre`,{className:`code-panel-pre max-h-[340px] bg-transparent text-[13px]`,children:(0,A.jsx)(`code`,{children:g})})]})]})})}),oe={GET:`bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400`,POST:`bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400`,PATCH:`bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300`,PUT:`bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400`,DELETE:`bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400`};function se({items:e,title:t}){let[n,r]=(0,T.useState)(e[0]?.children?.[0]?.id??e[0]?.id??``),[i,o]=(0,T.useState)(e[0]?.id??``),s=(0,T.useRef)(!1);(0,T.useEffect)(()=>{let t=[];e.forEach(e=>{t.push(e.id),e.children?.forEach(e=>t.push(e.id))});let n=new IntersectionObserver(t=>{let n=t.filter(e=>e.isIntersecting).sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top);if(n.length>0){let t=n[0].target.id;if(r(t),!s.current){let n=e.find(e=>e.id===t||e.children?.some(e=>e.id===t));n&&o(n.id)}}},{rootMargin:`-72px 0px -65% 0px`,threshold:.1});for(let e of t){let t=document.getElementById(e);t&&n.observe(t)}return()=>n.disconnect()},[e]);let c=e=>{r(e);let t=document.getElementById(e);t&&t.scrollIntoView({behavior:`smooth`})},l=e=>{s.current=!0,o(t=>t===e?``:e),window.setTimeout(()=>{s.current=!1},600)};return(0,A.jsxs)(`div`,{className:`rounded-lg border border-border bg-card/90 p-3 shadow-sm backdrop-blur-sm`,children:[(0,A.jsx)(`div`,{className:`mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground`,children:t}),(0,A.jsx)(`nav`,{className:`max-h-[calc(100dvh-8rem)] space-y-0.5 overflow-y-auto pr-1`,children:e.map(e=>{let t=i===e.id,r=n===e.id,o=e.children?.some(e=>e.id===n);return(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`button`,{onClick:()=>{e.children&&e.children.length>0?(l(e.id),t||c(e.children[0].id)):c(e.id)},className:`flex w-full items-center gap-1.5 rounded-md border px-2.5 py-2 text-left text-[13px] font-semibold transition-all duration-200 hover:bg-muted/60 ${r||o&&!t?`border-primary/25 bg-primary/10 text-primary`:`border-transparent text-foreground hover:text-foreground`}`,children:[e.children&&e.children.length>0?(0,A.jsx)(a,{className:`size-3.5 shrink-0 text-muted-foreground transition-transform duration-300 ${t?`rotate-90`:`rotate-0`}`}):(0,A.jsx)(`span`,{className:`size-3.5 shrink-0`}),(0,A.jsx)(`span`,{className:`min-w-0 flex-1 truncate`,children:e.label})]}),e.children&&e.children.length>0&&(0,A.jsx)(`div`,{className:`grid transition-[grid-template-rows] duration-300 ease-in-out`,style:{gridTemplateRows:t?`1fr`:`0fr`},children:(0,A.jsx)(`div`,{className:`overflow-hidden`,children:(0,A.jsx)(`div`,{className:`ml-3 mt-0.5 space-y-0.5 border-l border-border pl-2 pb-1`,children:e.children.map(e=>(0,A.jsxs)(`button`,{onClick:()=>c(e.id),className:`flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-[12px] font-medium transition-colors duration-200 hover:bg-muted/60 ${n===e.id?`bg-primary/10 text-primary`:`text-muted-foreground hover:text-foreground`}`,children:[e.method&&(0,A.jsx)(`span`,{className:`inline-flex shrink-0 items-center rounded px-1 py-px text-[9px] font-bold ${oe[e.method]||`bg-muted text-foreground`}`,children:e.method}),(0,A.jsx)(`span`,{className:`min-w-0 truncate`,children:e.label})]},e.id))})})})]},e.id)})})]})}var P=(e,t,n)=>e===`zh`?t:n;function ce(e){return[{id:`claude-code`,name:`Claude Code`,badge:`CLI`,iconHue:`bg-orange-500/12 text-orange-600 dark:text-orange-400`,glyph:`CC`,blurb:P(e,`官方 Anthropic CLI，配置环境变量即可接入。`,`Official Anthropic CLI. Configure environment variables to connect.`),kind:`env`,template:`export ANTHROPIC_BASE_URL="{address}"
export ANTHROPIC_AUTH_TOKEN="{key}"
export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1`,templateLang:`bash`,templateLabel:`shell`},{id:`cc-switch`,name:`CC Switch`,badge:`Desktop`,iconHue:`bg-fuchsia-500/12 text-fuchsia-600 dark:text-fuchsia-400`,glyph:`CS`,blurb:P(e,`Claude Code 多账号切换器，一键唤起并写入配置。`,`Multi-account launcher for Claude Code. Import config with one click.`),kind:`protocol`,url:`ccswitch`},{id:`codex-cli`,name:`Codex CLI`,badge:`CLI`,iconHue:`bg-emerald-500/12 text-emerald-600 dark:text-emerald-400`,glyph:`CX`,blurb:P(e,`官方 OpenAI Responses CLI，写入 config.toml 即可。`,`Official OpenAI Responses CLI. Paste the generated config.toml and go.`),kind:`config`,template:`model_provider = "OpenAI"
model = "gpt-5.5"
review_model = "gpt-5.5"
model_reasoning_effort = "xhigh"
disable_response_storage = true
network_access = "enabled"

[model_providers.OpenAI]
name = "OpenAI"
base_url = "{address}"
wire_api = "responses"
requires_openai_auth = true

[features]
goals = true`,templateLang:`toml`,templateLabel:`~/.codex/config.toml`},{id:`cherry-studio`,name:`Cherry Studio`,badge:`Desktop`,iconHue:`bg-rose-500/12 text-rose-600 dark:text-rose-400`,glyph:`CY`,blurb:P(e,`点击按钮唤起桌面应用并自动导入 OpenAI 凭据。`,`Launch the desktop app and import OpenAI credentials automatically.`),kind:`protocol`,url:`cherrystudio://providers/api-keys?v=1&data={cherryConfig}`},{id:`lobe-chat`,name:`Lobe Chat`,badge:`Web`,iconHue:`bg-sky-500/12 text-sky-600 dark:text-sky-400`,glyph:`LC`,blurb:P(e,`在浏览器中打开 Lobe Chat 并预填 OpenAI 设置。`,`Open Lobe Chat in the browser with OpenAI settings prefilled.`),kind:`protocol`,url:`https://chat-preview.lobehub.com/?settings={"keyVaults":{"openai":{"apiKey":"{key}","baseURL":"{address}/v1"}}}`},{id:`opencat`,name:`OpenCat`,badge:`Mobile`,iconHue:`bg-amber-500/12 text-amber-600 dark:text-amber-400`,glyph:`OC`,blurb:P(e,`唤起 iOS / macOS 客户端并加入服务器配置。`,`Launch the iOS/macOS client and join the server configuration directly.`),kind:`protocol`,url:`opencat://team/join?domain={address}&token={key}`}]}function le(e){return typeof btoa==`function`?btoa(unescape(encodeURIComponent(e))):e}function F(e,t,n){let r=e.kind===`protocol`?e.url:e.template;if(!r)return``;if(e.id===`cc-switch`){let e=new URLSearchParams;return e.set(`resource`,`provider`),e.set(`app`,`claude`),e.set(`name`,`Codex2API Claude`),e.set(`endpoint`,t),e.set(`apiKey`,n),e.set(`model`,`claude-sonnet-4-5-20250514`),e.set(`homepage`,t),e.set(`enabled`,`true`),`ccswitch://v1/import?${e.toString()}`}if(r.includes(`{cherryConfig}`)){let e=encodeURIComponent(le(JSON.stringify({id:`codex2api`,baseUrl:t,apiKey:n})));return r.split(`{cherryConfig}`).join(e)}if(r.includes(`{aionuiConfig}`)){let e=encodeURIComponent(le(JSON.stringify({platform:`codex2api`,baseUrl:t,apiKey:n})));return r.split(`{aionuiConfig}`).join(e)}let i=encodeURIComponent(t),a=encodeURIComponent(n);return r.split(`{address}`).join(e.kind===`protocol`?i:t).split(`{key}`).join(e.kind===`protocol`?a:n)}function I(e,t,n){return e===`zh`?t:n}function ue(e,t=`zh`){return[{id:`api-responses`,method:`POST`,path:`/v1/responses`,title:I(t,`创建 Responses 响应`,`Create Responses output`),description:I(t,`Codex Responses API 原生端点，支持流式响应，直接转发到上游服务。`,`Native Codex Responses endpoint with optional streaming, forwarded directly upstream.`),defaultBody:`{
  "model": "gpt-5.5",
  "input": [{"role": "user", "content": [{"type": "input_text", "text": "Hello"}]}],
  "stream": false
}`,curl:`curl --request POST \\
  --url ${e}/v1/responses \\
  --header 'Authorization: Bearer <token>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "model": "gpt-5.5",
  "input": [
    {"role": "user", "content": [{"type": "input_text", "text": "Hello, what can you do?"}]}
  ],
  "stream": true,
  "reasoning": {"effort": "high"}
}'`,responses:[{code:200,body:`{
  "id": "resp_abc123",
  "object": "response",
  "model": "gpt-5.5",
  "status": "completed",
  "output": [
    {"type": "message", "role": "assistant", "content": [{"type": "output_text", "text": "Hello!"}]}
  ],
  "usage": {"input_tokens": 12, "output_tokens": 45, "total_tokens": 57}
}`},{code:400,body:`{
  "error": {"code": "invalid_request", "message": "model is required", "type": "invalid_request_error"}
}`},{code:401,body:`{
  "error": {"code": "invalid_api_key", "message": "Invalid API key provided", "type": "authentication_error"}
}`},{code:503,body:`{
  "error": {"message": "无可用账号，请稍后重试", "type": "server_error", "code": "no_available_account"}
}`},{code:429,body:`{
  "error": {"message": "Rate limit exceeded", "type": "server_error", "code": "account_pool_usage_limit_reached", "resets_in_seconds": 18000}
}`}]},{id:`api-chat`,method:`POST`,path:`/v1/chat/completions`,title:I(t,`创建 Chat Completions 响应`,`Create Chat Completions output`),description:I(t,`OpenAI Chat Completions 兼容端点，会在 OpenAI 与 Codex Responses 格式之间自动转换。`,`OpenAI Chat Completions compatible endpoint that translates between OpenAI and Codex Responses formats.`),defaultBody:`{
  "model": "gpt-5.5",
  "messages": [{"role": "user", "content": "Hello"}],
  "stream": false
}`,curl:`curl --request POST \\
  --url ${e}/v1/chat/completions \\
  --header 'Authorization: Bearer <token>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "model": "gpt-5.5",
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"}
  ],
  "stream": true,
  "reasoning_effort": "high"
}'`,responses:[{code:200,body:`{
  "id": "chatcmpl-abc123",
  "object": "chat.completion",
  "model": "gpt-5.5",
  "choices": [
    {"index": 0, "message": {"role": "assistant", "content": "Hello! How can I help you today?"}, "finish_reason": "stop"}
  ],
  "usage": {"prompt_tokens": 18, "completion_tokens": 9, "total_tokens": 27}
}`},{code:400,body:`{
  "error": {"code": "invalid_request", "message": "Request validation failed", "type": "invalid_request_error"}
}`},{code:401,body:`{
  "error": {"code": "invalid_api_key", "message": "Invalid API key provided", "type": "authentication_error"}
}`}]},{id:`api-messages`,method:`POST`,path:`/v1/messages`,title:I(t,`创建 Messages 响应`,`Create Messages output`),description:I(t,`Anthropic Messages API 兼容端点，会在 Claude 与 Codex Responses 格式之间自动转换，模型名按系统设置映射。`,`Anthropic Messages compatible endpoint that translates between Claude and Codex Responses formats, with model names mapped from system settings.`),defaultBody:`{
  "model": "claude-sonnet-4-5-20250514",
  "max_tokens": 1024,
  "messages": [{"role": "user", "content": "Hello"}]
}`,curl:`curl --request POST \\
  --url ${e}/v1/messages \\
  --header 'x-api-key: <token>' \\
  --header 'Content-Type: application/json' \\
  --header 'anthropic-version: 2023-06-01' \\
  --data '{
  "model": "claude-sonnet-4-5-20250514",
  "max_tokens": 1024,
  "messages": [{"role": "user", "content": "Hello, Claude!"}]
}'`,responses:[{code:200,body:`{
  "id": "msg_abc123",
  "type": "message",
  "role": "assistant",
  "model": "claude-sonnet-4-5-20250514",
  "content": [{"type": "text", "text": "Hello! How can I assist you today?"}],
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "usage": {"input_tokens": 10, "output_tokens": 12, "cache_creation_input_tokens": 0, "cache_read_input_tokens": 0}
}`},{code:400,body:`{
  "type": "error",
  "error": {"type": "invalid_request_error", "message": "model is required"}
}`},{code:401,body:`{
  "type": "error",
  "error": {"type": "authentication_error", "message": "Invalid API key"}
}`},{code:429,body:`{
  "type": "error",
  "error": {"type": "rate_limit_error", "message": "All accounts rate limited"}
}`}]},{id:`api-images-gen`,method:`POST`,path:`/v1/images/generations`,title:I(t,`生成图片`,`Generate images`),description:I(t,`OpenAI Images 兼容端点，底层使用 Codex Responses 的 image_generation 能力。response_format 默认 b64_json；当系统设置里配置了 S3 兼容云存储后，传 response_format="url" 会把图片上传到对象存储并返回限时（1 小时）预签名直链，否则 url 退回为 base64 data URL。`,`OpenAI Images compatible endpoint backed by Codex Responses image_generation. response_format defaults to b64_json; once an S3-compatible cloud storage is configured in system settings, response_format="url" uploads the image to object storage and returns a time-limited (1h) presigned link, otherwise url falls back to a base64 data URL.`),defaultBody:`{
  "model": "gpt-image-2",
  "prompt": "Draw a small orange cat",
  "size": "1024x1024",
  "quality": "high"
}`,curl:`curl --request POST \\
  --url ${e}/v1/images/generations \\
  --header 'Authorization: Bearer <token>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "model": "gpt-image-2",
  "prompt": "Draw a small orange cat",
  "response_format": "b64_json"
}'`,responses:[{code:200,body:`{
  "created": 1710000000,
  "model": "gpt-image-2",
  "data": [{"b64_json": "..."}],
  "usage": {"images": 1}
}`},{code:200,body:`// response_format="url" + 已配置云存储
{
  "created": 1710000000,
  "model": "gpt-image-2",
  "data": [{"url": "https://<bucket-endpoint>/images/api/...png?X-Amz-Expires=3600&X-Amz-Signature=..."}],
  "usage": {"images": 1}
}`}]},{id:`api-images-edit`,method:`POST`,path:`/v1/images/edits`,title:I(t,`编辑图片`,`Edit images`),description:I(t,`OpenAI Images 编辑兼容端点，支持 JSON image_url 和 multipart 文件上传。`,`OpenAI Images edit compatible endpoint supporting JSON image_url input and multipart uploads.`),defaultBody:`{
  "model": "gpt-image-2",
  "prompt": "Replace the background with aurora lights",
  "images": [{"image_url": "https://example.com/source.png"}],
  "output_format": "png"
}`,curl:`curl --request POST \\
  --url ${e}/v1/images/edits \\
  --header 'Authorization: Bearer <token>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "model": "gpt-image-2",
  "prompt": "Replace the background with aurora lights",
  "images": [{"image_url": "https://example.com/source.png"}]
}'`,responses:[{code:200,body:`{
  "created": 1710000000,
  "model": "gpt-image-2",
  "data": [{"b64_json": "..."}]
}`}]},{id:`api-models`,method:`GET`,path:`/v1/models`,title:I(t,`列出模型`,`List models`),description:I(t,`列出当前代理对外暴露的可用模型。`,`List the models currently exposed by this proxy.`),curl:`curl --request GET \\
  --url ${e}/v1/models \\
  --header 'Authorization: Bearer <token>'`,responses:[{code:200,body:`{
  "object": "list",
  "data": [
    {"id": "gpt-5.5", "object": "model", "owned_by": "openai"},
    {"id": "gpt-5.5", "object": "model", "owned_by": "openai"},
    {"id": "gpt-5.4-mini", "object": "model", "owned_by": "openai"},
    {"id": "gpt-5.3-codex", "object": "model", "owned_by": "openai"},
    {"id": "gpt-5.3-codex-spark", "object": "model", "owned_by": "openai"},
    {"id": "gpt-5.2", "object": "model", "owned_by": "openai"},
    {"id": "gpt-image-2", "object": "model", "owned_by": "openai"}
  ]
}`},{code:401,body:`{
  "error": {"code": "invalid_api_key", "message": "Invalid API key provided", "type": "authentication_error"}
}`}]},{id:`api-health`,method:`GET`,path:`/health`,title:I(t,`健康检查`,`Health check`),description:I(t,`查看服务状态和可用账号数量；该端点不需要认证。`,`Inspect service status and available account count; this endpoint does not require authentication.`),curl:`curl --request GET \\
  --url ${e}/health`,responses:[{code:200,body:`{
  "status": "ok",
  "available": 5,
  "total": 8
}`}]}]}function de(e,t=`zh`){return[{id:`admin-add-rt`,method:`POST`,path:`/api/admin/accounts`,title:I(t,`添加账号（Refresh Token）`,`Add account (Refresh Token)`),description:I(t,`通过 Refresh Token 添加账号，系统会自动刷新 Access Token 并加入号池。`,`Add an account via Refresh Token. The system refreshes its Access Token and adds it to the pool automatically.`),defaultBody:`{
  "name": "my-account",
  "refresh_token": "rt_XPqsKO3Ld...",
  "proxy_url": ""
}`,curl:`curl --request POST \\
  --url ${e}/api/admin/accounts \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "name": "my-account",
  "refresh_token": "rt_XPqsKO3Ld...\\nrt_H2qdhY",
  "proxy_url": ""
}'`,responses:[{code:200,body:`{
  "message": "成功添加 1 个账号",
  "success": 1,
  "failed": 0
}`},{code:400,body:`{"error": "refresh_token 是必填字段"}`},{code:401,body:`{"error": "Unauthorized"}`}]},{id:`admin-add-at`,method:`POST`,path:`/api/admin/accounts/at`,title:I(t,`添加账号（Access Token）`,`Add account (Access Token)`),description:I(t,`添加 AT-only 账号；access_token 字段支持用换行分隔多个 Token。`,`Add AT-only accounts; the access_token field can contain multiple tokens separated by newlines.`),defaultBody:`{
  "name": "at-account",
  "access_token": "eyJhbGciOi...",
  "proxy_url": ""
}`,curl:`curl --request POST \\
  --url ${e}/api/admin/accounts/at \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "name": "at-account",
  "access_token": "eyJhbGciOi...",
  "proxy_url": ""
}'`,responses:[{code:200,body:`{
  "message": "成功添加 1 个 AT-only 账号",
  "success": 1,
  "failed": 0
}`},{code:400,body:`{"error": "access_token 是必填字段"}`}]},{id:`admin-import`,method:`POST`,path:`/api/admin/accounts/import`,title:I(t,`文件批量导入账号`,`Bulk import accounts from file`),description:I(t,`通过文件批量导入账号，支持 txt、CLIProxyAPI 导出的 json、以及每行一个 AT 的 at_txt，文件最大 20MB。`,`Bulk import accounts from file. Supports txt, CLIProxyAPI-exported json, and at_txt with one access token per line; max file size is 20MB.`),curl:`# TXT — one Refresh Token per line
curl --request POST \\
  --url ${e}/api/admin/accounts/import \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --form 'file=@tokens.txt' \\
  --form 'format=txt' \\
  --form 'proxy_url='

# JSON — CLIProxyAPI credential export
curl --request POST \\
  --url ${e}/api/admin/accounts/import \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --form 'file=@credentials.json' \\
  --form 'format=json' \\
  --form 'proxy_url='

# AT TXT — one Access Token per line
curl --request POST \\
  --url ${e}/api/admin/accounts/import \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --form 'file=@access_tokens.txt' \\
  --form 'format=at_txt' \\
  --form 'proxy_url='`,responses:[{code:200,body:`{
  "message": "导入完成：成功 5，失败 0，重复 2",
  "total": 7,
  "success": 5,
  "failed": 0,
  "duplicate": 2
}`},{code:400,body:`{"error": "请上传文件（字段名: file）"}`}]},{id:`admin-delete`,method:`DELETE`,path:`/api/admin/accounts/:id`,title:I(t,`删除账号`,`Delete account`),description:I(t,`按账号 ID 删除账号，并从可用号池中移除。`,`Delete an account by ID and remove it from the active pool.`),curl:`curl --request DELETE \\
  --url ${e}/api/admin/accounts/1 \\
  --header 'X-Admin-Key: <admin_secret>'`,responses:[{code:200,body:`{"message": "账号已删除"}`},{code:404,body:`{"error": "账号不存在"}`}]},{id:`admin-list`,method:`GET`,path:`/api/admin/accounts`,title:I(t,`列出账号`,`List accounts`),description:I(t,`列出所有账号的状态、用量、标签、账号分组和基础元数据。`,`List all accounts with status, usage, tags, account groups, and basic metadata.`),curl:`curl --request GET \\
  --url ${e}/api/admin/accounts \\
  --header 'X-Admin-Key: <admin_secret>'`,responses:[{code:200,body:`{
  "accounts": [
    {
      "id": 1,
      "name": "my-account",
      "email": "user@example.com",
      "plan_type": "team",
      "status": "active",
      "proxy_url": "",
      "tags": ["team"],
      "group_ids": [1],
      "allowed_api_key_ids": [],
      "created_at": "2025-01-01T00:00:00Z",
      "total_requests": 128,
      "success_requests": 125
    }
  ]
}`}]},{id:`admin-update-scheduler`,method:`PATCH`,path:`/api/admin/accounts/:id/scheduler`,title:I(t,`更新账号调度配置`,`Update account scheduler config`),description:I(t,`更新账号代理、标签、账号分组、并发/评分覆盖和 API Key 反向授权。字段省略时保持原值；allowed_api_key_ids 传 null 或空数组表示不限制 API Key。`,`Update account proxy, tags, account groups, concurrency/score overrides, and reverse API key authorization. Omitted fields keep existing values; allowed_api_key_ids set to null or [] means unrestricted API key access.`),defaultBody:`{
  "proxy_url": "",
  "tags": ["team", "paid"],
  "group_ids": [1, 2],
  "allowed_api_key_ids": [],
  "score_bias_override": null,
  "base_concurrency_override": null,
  "skip_warm_tier": true
}`,curl:`curl --request PATCH \\
  --url ${e}/api/admin/accounts/1/scheduler \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "tags": ["team", "paid"],
  "group_ids": [1, 2],
  "allowed_api_key_ids": [],
  "skip_warm_tier": true
}'`,responses:[{code:200,body:`{"message": "账号调度配置已更新"}`},{code:400,body:`{"error": "allowed_api_key_ids 包含不存在的 API Key ID: 99"}`},{code:404,body:`{"error": "账号不存在"}`}]},{id:`admin-list-keys`,method:`GET`,path:`/api/admin/keys`,title:I(t,`列出 API 密钥`,`List API keys`),description:I(t,`列出后台创建的下游调用密钥，包含额度、用量、过期时间、状态和允许账号分组。该接口会在 raw_key 返回完整密钥，只能在受信任后台使用。`,`List downstream API keys created in the admin panel, including quota, usage, expiration, status, and allowed account groups. The raw_key field contains the full secret and must only be used in trusted admin contexts.`),curl:`curl --request GET \\
  --url ${e}/api/admin/keys \\
  --header 'X-Admin-Key: <admin_secret>'`,responses:[{code:200,body:`{
  "keys": [
    {
      "id": 1,
      "name": "Claude Code",
      "key": "sk-****...abcd",
      "raw_key": "sk-live-full-key",
      "quota_limit": 10,
      "quota_used": 1.25,
      "expires_at": "2026-06-01T00:00:00Z",
      "allowed_group_ids": [1],
      "status": "active",
      "created_at": "2026-05-13T00:00:00Z"
    }
  ]
}`}]},{id:`admin-create-key`,method:`POST`,path:`/api/admin/keys`,title:I(t,`创建 API 密钥`,`Create API key`),description:I(t,`创建下游客户端使用的 API Key。key 可省略由系统生成；quota_limit 为 0 或省略表示不限额；allowed_group_ids 为空表示可调度全部账号分组。`,`Create a downstream API key. The key can be generated automatically; quota_limit omitted or set to 0 means unlimited; empty allowed_group_ids means all account groups are allowed.`),defaultBody:`{
  "name": "Claude Code",
  "quota_limit": 10,
  "expires_in_days": 30,
  "allowed_group_ids": [1]
}`,curl:`curl --request POST \\
  --url ${e}/api/admin/keys \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "name": "Claude Code",
  "quota_limit": 10,
  "expires_in_days": 30,
  "allowed_group_ids": [1]
}'`,responses:[{code:200,body:`{
  "id": 2,
  "key": "sk-...",
  "name": "Claude Code",
  "quota_limit": 10,
  "quota_used": 0,
  "expires_at": "2026-06-12T00:00:00Z",
  "allowed_group_ids": [1]
}`},{code:400,body:`{"error": "allowed_group_ids 包含不存在的分组 ID: 99"}`}]},{id:`admin-update-key`,method:`PATCH`,path:`/api/admin/keys/:id`,title:I(t,`编辑 API 密钥`,`Edit API key`),description:I(t,`编辑密钥名称、额度、过期时间和允许账号分组。字段省略时保持原值；quota_limit 传 0/null 清除额度；expires_at 传 null 或 expires_in_days 传 0 清除过期时间。`,`Edit API key name, quota, expiration, and allowed account groups. Omitted fields keep existing values; quota_limit set to 0/null clears the limit; expires_at set to null or expires_in_days set to 0 clears expiration.`),defaultBody:`{
  "name": "Cherry Studio",
  "quota_limit": 25,
  "expires_at": null,
  "allowed_group_ids": []
}`,curl:`curl --request PATCH \\
  --url ${e}/api/admin/keys/2 \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "name": "Cherry Studio",
  "quota_limit": 25,
  "expires_at": null,
  "allowed_group_ids": []
}'`,responses:[{code:200,body:`{"message": "API Key 已更新"}`},{code:400,body:`{"error": "额度限制不能小于 0"}`},{code:404,body:`{"error": "API Key 不存在"}`}]},{id:`admin-delete-key`,method:`DELETE`,path:`/api/admin/keys/:id`,title:I(t,`删除 API 密钥`,`Delete API key`),description:I(t,`删除 API Key 并立即让使用该密钥的客户端失去访问权限。`,`Delete an API key and immediately revoke client access using it.`),curl:`curl --request DELETE \\
  --url ${e}/api/admin/keys/2 \\
  --header 'X-Admin-Key: <admin_secret>'`,responses:[{code:200,body:`{"message": "已删除"}`}]},{id:`admin-list-groups`,method:`GET`,path:`/api/admin/account-groups`,title:I(t,`列出账号分组`,`List account groups`),description:I(t,`列出账号分组、颜色、描述和成员数量。`,`List account groups with color, description, and member count.`),curl:`curl --request GET \\
  --url ${e}/api/admin/account-groups \\
  --header 'X-Admin-Key: <admin_secret>'`,responses:[{code:200,body:`{
  "groups": [
    {"id": 1, "name": "Team", "description": "付费团队账号", "color": "#2563eb", "member_count": 8, "sort_order": 0}
  ]
}`}]},{id:`admin-create-group`,method:`POST`,path:`/api/admin/account-groups`,title:I(t,`创建账号分组`,`Create account group`),description:I(t,`创建账号分组。账号可属于多个分组；API Key 可限制只能调度指定分组。`,`Create an account group. Accounts may belong to multiple groups, and API keys may be restricted to specific groups.`),defaultBody:`{
  "name": "Team",
  "description": "付费团队账号",
  "color": "#2563eb"
}`,curl:`curl --request POST \\
  --url ${e}/api/admin/account-groups \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{"name":"Team","description":"付费团队账号","color":"#2563eb"}'`,responses:[{code:200,body:`{"id": 1, "message": "分组已创建"}`},{code:400,body:`{"error": "分组名称不能为空"}`}]},{id:`admin-update-group`,method:`PATCH`,path:`/api/admin/account-groups/:id`,title:I(t,`编辑账号分组`,`Edit account group`),description:I(t,`编辑账号分组名称、描述、颜色和排序。删除或改名分组后，账号和 API Key 的分组关系会按 ID 继续保持。`,`Edit account group name, description, color, and sort order. Account and API key relations remain bound by group ID after rename operations.`),defaultBody:`{
  "name": "Team Plus",
  "description": "高优先级账号",
  "color": "#16a34a",
  "sort_order": 10
}`,curl:`curl --request PATCH \\
  --url ${e}/api/admin/account-groups/1 \\
  --header 'X-Admin-Key: <admin_secret>' \\
  --header 'Content-Type: application/json' \\
  --data '{"name":"Team Plus","description":"高优先级账号","color":"#16a34a","sort_order":10}'`,responses:[{code:200,body:`{"message": "分组已更新"}`},{code:404,body:`{"error": "分组不存在"}`}]},{id:`admin-delete-group`,method:`DELETE`,path:`/api/admin/account-groups/:id`,title:I(t,`删除账号分组`,`Delete account group`),description:I(t,`删除空分组。若分组仍有成员，需要追加 ?force=true；删除后会从账号关系中移除该 ID，并尽量从 API Key 允许分组中清理。若某个 API Key 仅绑定该分组，为避免权限被意外放大，会保留为缺失分组状态。`,`Delete an empty account group. If the group still has members, append ?force=true; the ID is removed from account memberships and pruned from API key scopes where safe. If an API key only referenced this group, the missing group ID is retained so access does not silently broaden.`),curl:`curl --request DELETE \\
  --url '${e}/api/admin/account-groups/1?force=true' \\
  --header 'X-Admin-Key: <admin_secret>'`,responses:[{code:200,body:`{"message": "分组已删除"}`},{code:409,body:`{"error": "分组仍有账号，确认后可强制删除"}`}]}]}function L(e){let t=e.responses.map(e=>`**${e.code}**\n\n\`\`\`json\n${e.body}\n\`\`\``).join(`

`);return`### ${e.method} ${e.path} — ${e.title}\n\n${e.description}\n\n\`\`\`bash\n${e.curl}\n\`\`\`\n\n${t}`}function fe(e){let{baseUrl:t,quickTools:n,apiKeyExample:r,locale:i=`zh`}=e,a=ue(t,i),o=de(t,i),s=n.map(e=>{let n=F(e,t,r);return e.kind===`protocol`?`- **${e.name}** (${e.badge}) — ${e.blurb}\n\n  \`${n}\``:`- **${e.name}** (${e.badge}) — ${e.blurb}\n\n  \`\`\`${e.templateLang}\n${n}\n\`\`\``}).join(`

`);return`# ${I(i,`Codex2API 使用文档`,`Codex2API Documentation`)}

> ${I(i,`基础地址`,`Base URL`)}：\`${t}\`
> ${I(i,`默认认证`,`Default authentication`)}：\`Authorization: Bearer <api-key>\`

---

## 1. ${I(i,`快速接入`,`Quick Start`)}

${I(i,`挑选你常用的 AI 客户端，复制配置或一键唤起：`,`Pick your preferred AI client, then copy its config or launch it directly:`)}

${s}

### ${I(i,`cURL 快速验证`,`cURL Quick Check`)}

\`\`\`bash
curl -X POST ${t}/v1/responses \\
  -H "Authorization: Bearer ${r}" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"gpt-5.5","input":[{"role":"user","content":[{"type":"input_text","text":"Hello"}]}]}'
\`\`\`

---

## 2. ${I(i,`客户端配置`,`Client Configuration`)}

### Codex CLI

${I(i,`写入`,`Write to`)} \`~/.codex/config.toml\`：

\`\`\`toml
model_provider = "OpenAI"
model = "gpt-5.5"

[model_providers.OpenAI]
name = "OpenAI"
base_url = "${t}"
wire_api = "responses"
requires_openai_auth = true

[features]
goals = true
\`\`\`

\`~/.codex/auth.json\`：

\`\`\`json
{ "OPENAI_API_KEY": "${r}" }
\`\`\`

### Claude Code

${I(i,`环境变量`,`Environment variables`)}（\`~/.bashrc\` / \`~/.zshrc\`）：

\`\`\`bash
export ANTHROPIC_BASE_URL="${t}"
export ANTHROPIC_AUTH_TOKEN="${r}"
export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1
\`\`\`

${I(i,`或`,`Or`)} \`~/.claude/settings.json\`：

\`\`\`json
{
  "env": {
    "ANTHROPIC_BASE_URL": "${t}",
    "ANTHROPIC_AUTH_TOKEN": "${r}",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"
  }
}
\`\`\`

---

## 3. ${I(i,`认证方式`,`Authentication`)}

${I(i,"所有端点（除 `/health` 外）需要密钥，按以下任一方式传入：","All endpoints except `/health` require a key, supplied through one of the following methods:")}

- \`Authorization: Bearer <key>\` — ${I(i,`标准方式（推荐）`,`standard method (recommended)`)}
- \`x-api-key: <key>\` — ${I(i,`Anthropic SDK 默认`,`Anthropic SDK default`)}
- \`anthropic-auth-token: <key>\` — ${I(i,`备用兼容`,`compatibility fallback`)}

${I(i,`管理接口需要`,`Admin endpoints require`)} \`X-Admin-Key: <admin_secret>\`。

---

## 4. ${I(i,`模型 API`,`Model API`)}

${a.map(L).join(`

`)}

---

## 5. ${I(i,`账号管理 API`,`Account Management API`)}

> ${I(i,"所有管理接口需要 `X-Admin-Key` 请求头。","All admin endpoints require the `X-Admin-Key` request header.")}

${o.map(L).join(`

`)}
`}var pe=[`gpt-5.5`,`gpt-5.4`,`gpt-5.4-mini`,`gpt-5.3-codex`,`claude-sonnet-4-5-20250514`],me=`https://ccswitch.io/assets/cc-switch-logo-BPrI77SG.png`,R=`https://unpkg.com/@lobehub/icons-static-svg@latest/icons`,he={"codex-cli":`${R}/codex-color.svg`,"claude-code":`${R}/claudecode-color.svg`,"cc-switch":me,"cherry-studio":`${R}/cherrystudio-color.svg`},ge={claude:{label:`Claude Code`,suffix:`Claude`,endpoint:e=>e,fields:[{key:`model`},{key:`haikuModel`},{key:`sonnetModel`},{key:`opusModel`}]},codex:{label:`Codex CLI`,suffix:`Codex`,endpoint:e=>`${e}/v1`,fields:[{key:`model`}]},gemini:{label:`Gemini CLI`,suffix:`Gemini`,endpoint:e=>e,fields:[{key:`model`}]}},z={"quick-start":(0,A.jsx)(d,{className:`size-4`}),"client-config":(0,A.jsx)(p,{className:`size-4`}),authentication:(0,A.jsx)(l,{className:`size-4`}),"model-api":(0,A.jsx)(f,{className:`size-4`}),"admin-api":(0,A.jsx)(u,{className:`size-4`})},B={"quick-start":{text:`text-amber-600 dark:text-amber-400`,bg:`bg-amber-500/10 dark:bg-amber-500/15`,ring:`ring-amber-500/20`},"client-config":{text:`text-emerald-600 dark:text-emerald-400`,bg:`bg-emerald-500/10 dark:bg-emerald-500/15`,ring:`ring-emerald-500/20`},authentication:{text:`text-fuchsia-600 dark:text-fuchsia-400`,bg:`bg-fuchsia-500/10 dark:bg-fuchsia-500/15`,ring:`ring-fuchsia-500/20`},"model-api":{text:`text-sky-600 dark:text-sky-400`,bg:`bg-sky-500/10 dark:bg-sky-500/15`,ring:`ring-sky-500/20`},"admin-api":{text:`text-rose-600 dark:text-rose-400`,bg:`bg-rose-500/10 dark:bg-rose-500/15`,ring:`ring-rose-500/20`}};function V({active:e,onChange:t}){let{t:r}=n();return(0,A.jsx)(`div`,{className:`border-b border-border mb-4`,children:(0,A.jsxs)(`nav`,{className:`-mb-px flex space-x-4`,children:[(0,A.jsx)(`button`,{onClick:()=>t(`unix`),className:`whitespace-nowrap py-2.5 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${e===`unix`?`border-primary text-primary`:`border-transparent text-muted-foreground hover:text-foreground hover:border-border`}`,children:`macOS / Linux`}),(0,A.jsx)(`button`,{onClick:()=>t(`windows`),className:`whitespace-nowrap py-2.5 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${e===`windows`?`border-primary text-primary`:`border-transparent text-muted-foreground hover:text-foreground hover:border-border`}`,children:`Windows`})]})})}var _e=`mb-1.5 block text-[11px] font-bold text-muted-foreground`,H=`h-8 w-full rounded-lg border border-input bg-background px-2.5 text-[13px] font-medium text-foreground shadow-xs outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted-foreground hover:border-primary/30 hover:bg-accent/50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/20`,ve=`grid gap-3 rounded-lg border border-border bg-muted/25 p-3 shadow-[inset_0_1px_0_hsl(0_0%_100%/0.35)] dark:shadow-none`;function U({label:e,children:t}){return(0,A.jsxs)(`div`,{className:`min-w-0`,children:[(0,A.jsx)(`label`,{className:_e,children:e}),t]})}async function W(e){try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.style.cssText=`position:fixed;left:-9999px`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t)}}function ye({id:e,size:t=18}){return(0,A.jsx)(`img`,{src:he[e],alt:``,width:t,height:t,className:`rounded-[4px] object-contain`,loading:`lazy`,decoding:`async`})}function be({title:e,description:t,icon:r,link:i,disabled:a,onLaunch:o,onCopied:s}){let{t:l}=n(),[u,d]=(0,T.useState)(!1),[f,p]=(0,T.useState)(!1),g=async()=>{await W(i),p(!0),s(),window.setTimeout(()=>p(!1),1200)};return(0,A.jsxs)(`div`,{className:`rounded-xl border border-border bg-card/80 p-3.5 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/25 hover:shadow-md`,children:[(0,A.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[(0,A.jsxs)(`div`,{className:`min-w-0 flex items-start gap-3`,children:[(0,A.jsx)(`span`,{className:`inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15`,children:r}),(0,A.jsxs)(`div`,{className:`min-w-0`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(`h4`,{className:`text-[14px] font-bold text-foreground`,children:e}),(0,A.jsx)(C,{variant:`outline`,className:`h-5 px-1.5 text-[10px] font-bold`,children:l(`docs.quickStart.deeplinkBadge`)})]}),(0,A.jsx)(`p`,{className:`mt-0.5 text-[12.5px] leading-relaxed text-muted-foreground`,children:t})]})]}),(0,A.jsxs)(`div`,{className:`flex shrink-0 items-center gap-2`,children:[(0,A.jsxs)(x,{type:`button`,variant:`outline`,size:`sm`,onClick:()=>void g(),className:`h-8 gap-1.5`,children:[f?(0,A.jsx)(c,{className:`size-3.5 text-emerald-500`}):(0,A.jsx)(h,{className:`size-3.5`}),l(f?`docs.quickStart.copied`:`docs.quickStart.copyLink`)]}),(0,A.jsxs)(x,{type:`button`,size:`sm`,disabled:a,onClick:o,className:`h-8 gap-1.5`,children:[(0,A.jsx)(m,{className:`size-3.5`}),l(`docs.quickStart.openClient`)]})]})]}),(0,A.jsx)(`button`,{type:`button`,onClick:()=>d(e=>!e),className:`mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-muted-foreground hover:text-foreground`,children:l(u?`docs.quickStart.collapseFullLink`:`docs.quickStart.viewFullLink`)}),u&&(0,A.jsx)(`div`,{className:`mt-2 rounded-lg border border-border bg-muted/25 p-2.5`,children:(0,A.jsx)(`code`,{className:`block max-h-28 overflow-auto break-all font-mono text-[12px] leading-relaxed text-foreground`,children:i})})]})}function xe({selected:e,id:t,label:n,onClick:r}){return(0,A.jsxs)(`button`,{type:`button`,onClick:r,className:`inline-flex h-8 items-center justify-center gap-2 rounded-lg px-3 text-[13px] font-semibold transition-[background-color,color,box-shadow] ${e?`bg-background text-foreground shadow-sm ring-1 ring-border`:`text-muted-foreground hover:bg-background/60 hover:text-foreground`}`,children:[(0,A.jsx)(`span`,{className:`inline-flex size-5 items-center justify-center`,children:(0,A.jsx)(ye,{id:t,size:18})}),n]})}function Se({tabs:e,active:t,onChange:n}){return(0,A.jsx)(`div`,{className:`border-b border-border`,children:(0,A.jsx)(`nav`,{className:`-mb-px flex space-x-4`,children:e.map(e=>(0,A.jsx)(`button`,{type:`button`,onClick:()=>n(e.value),className:`whitespace-nowrap border-b-2 px-1 py-2.5 text-sm font-medium transition-colors ${t===e.value?`border-primary text-primary`:`border-transparent text-muted-foreground hover:border-border hover:text-foreground`}`,title:e.hint,children:e.label},e.value))})})}function Ce({app:e,name:t,endpoint:n,apiKey:r,models:i,homepage:a,serviceTier:o,reasoningEffort:s}){let c=new URLSearchParams;return c.set(`resource`,`provider`),c.set(`app`,e),c.set(`name`,t),c.set(`endpoint`,n),c.set(`apiKey`,r),Object.entries(i).forEach(([e,t])=>{t&&c.set(e,t)}),e===`codex`&&o===`fast`&&c.set(`service_tier`,`fast`),e===`codex`&&s&&c.set(`model_reasoning_effort`,s),c.set(`homepage`,a),c.set(`enabled`,`true`),`ccswitch://v1/import?${c.toString()}`}function we(e){if(!e?.model_mapping)return{};try{let t=JSON.parse(e.model_mapping);if(!t||typeof t!=`object`||Array.isArray(t))return{};let n=Object.entries(t).filter(([,e])=>typeof e==`string`);return n.length>0?Object.fromEntries(n):{}}catch{return{}}}function Te(e){return e.trim().toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)||`codexproxy`}function G(e,t){return!!(t&&e.includes(t))}function K(e,t,n){return e.find(e=>e.toLowerCase().includes(t))??n}function Ee(e){return btoa(unescape(encodeURIComponent(e)))}function q({id:e,icon:t,tone:n,eyebrow:r,title:i,description:a}){return(0,A.jsx)(`div`,{id:e,className:`scroll-mt-20 mt-4 mb-3 first:mt-0`,children:(0,A.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,A.jsx)(`span`,{className:`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ${n.bg} ${n.text} ${n.ring}`,children:t}),(0,A.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[r?(0,A.jsx)(`div`,{className:`text-[10.5px] font-bold uppercase tracking-[0.14em] ${n.text}`,children:r}):null,(0,A.jsx)(`h2`,{className:`mt-0.5 text-[22px] font-bold leading-tight text-foreground`,children:i}),a?(0,A.jsx)(`p`,{className:`mt-1 max-w-[640px] text-[13px] leading-relaxed text-muted-foreground`,children:a}):null]})]})})}function J(){let{t:e,i18n:t}=n(),r=(0,T.useMemo)(()=>window.location.origin,[]),i=(0,T.useMemo)(()=>g(),[]),a=(0,T.useMemo)(()=>(t.language||`zh`).startsWith(`zh`)?`zh`:`en`,[t.language]),[o,s]=(0,T.useState)(r),[l,u]=(0,T.useState)(`unix`),[d,f]=(0,T.useState)(`unix`),[p,m]=(0,T.useState)(``),[w,ee]=(0,T.useState)([]),[E,D]=(0,T.useState)(!1),{toast:ne,showToast:O}=b(),[k,re]=(0,T.useState)(``),[M,ie]=(0,T.useState)(`codex-cli`),[N,oe]=(0,T.useState)(`gpt-5.4`),[P,le]=(0,T.useState)(`default`),[F,I]=(0,T.useState)(`xhigh`),[L,me]=(0,T.useState)(null),[R,he]=(0,T.useState)(`codex`),[_e,W]=(0,T.useState)(``),[J,De]=(0,T.useState)(!1),[Y,Oe]=(0,T.useState)({model:`gpt-5.4`}),[ke,Ae]=(0,T.useState)(``),[je,Me]=(0,T.useState)(!1),[Ne,Pe]=(0,T.useState)(`responses`),[X,Fe]=(0,T.useState)(`gpt-5.4`),[Z,Ie]=(0,T.useState)(pe);(0,T.useEffect)(()=>{_.getAPIKeys().then(e=>{let t=(e.keys??[]).map(e=>({name:e.name,key:e.raw_key||e.key}));ee(t),t.length>0&&(m(t[0].key),re(t[0].key))}).catch(()=>{})},[]),(0,T.useEffect)(()=>{Promise.all([_.getModels().catch(()=>({models:[],items:[]})),_.getSettings().catch(()=>null)]).then(([e,t])=>{me(t);let n=[...e.models??[],...(e.items??[]).map(e=>e.id)].filter(Boolean),r=Array.from(new Set(n));if(r.length===0)return;Ie(r);let i=t?.test_model,a=i&&r.includes(i)?i:r.includes(`gpt-5.4`)?`gpt-5.4`:r[0];oe(e=>r.includes(e)?e:a),Fe(e=>r.includes(e)?e:a),Oe(e=>({...e,model:r.includes(e.model)?e.model:a}))}).catch(()=>{})},[]);let Le=(0,T.useMemo)(()=>{let e=we(L);return Object.keys(e).length>0?e:te},[L]),Q=(0,T.useMemo)(()=>Object.keys(Le),[Le]),Re=(0,T.useMemo)(()=>Z.map(e=>({label:e,value:e})),[Z]),ze=(0,T.useMemo)(()=>Array.from(new Set([...Q,...Z.filter(e=>e.startsWith(`claude-`)),`claude-sonnet-4-5-20250514`])).map(e=>({label:e,value:e})),[Q,Z]),Be=R===`claude`?ze:Re,Ve=(0,T.useMemo)(()=>ce(a),[a]),He=ge[R],Ue=L?.site_name?.trim()||`GrokProxy`,We=`${Ue} ${He.suffix}`,Ge=Te(Ue),Ke=M===`codex-cli`||M===`cc-switch`&&R===`codex`;(0,T.useEffect)(()=>{J||W(We)},[J,We]),(0,T.useEffect)(()=>{je||Ae(Ge)},[je,Ge]),(0,T.useEffect)(()=>{let e=ge[R];J||W(`${Ue} ${e.suffix}`),Oe(t=>{let n=K(Q,`sonnet`,`claude-sonnet-4-5-20250514`),r=Z.includes(N)?N:Z[0]??pe[0],i={};return e.fields.forEach(e=>{if(R===`claude`){e.key===`haikuModel`?i[e.key]=G(Q,t[e.key])?t[e.key]:K(Q,`haiku`,n):e.key===`opusModel`?i[e.key]=G(Q,t[e.key])?t[e.key]:K(Q,`opus`,n):e.key===`sonnetModel`?i[e.key]=G(Q,t[e.key])?t[e.key]:K(Q,`sonnet`,n):i[e.key]=G(Q,t[e.key])?t[e.key]:n;return}i[e.key]=G(Z,t[e.key])?t[e.key]:r}),i})},[R,J,Q,Z,N,Ue]);let qe=(0,T.useMemo)(()=>ue(r,a),[r,a]),Je=(0,T.useMemo)(()=>de(r,a),[r,a]),Ye=(0,T.useMemo)(()=>[{id:`quick-start`,label:e(`docs.toc.quickStart`),children:[{id:`qs-tools`,label:e(`docs.toc.qsTools`)},{id:`qs-curl`,label:e(`docs.toc.qsCurl`)}]},{id:`client-config`,label:e(`docs.toc.clientConfig`),children:[{id:`client-codex`,label:`Codex CLI`},{id:`client-claude`,label:`Claude Code`},{id:`client-mapping`,label:e(`docs.toc.modelMapping`)}]},{id:`authentication`,label:e(`docs.toc.authentication`)},{id:`model-api`,label:e(`docs.toc.modelApi`),children:qe.map(e=>({id:e.id,label:e.path,method:e.method}))},{id:`admin-api`,label:e(`docs.toc.adminApi`),children:Je.map(e=>({id:e.id,label:e.path,method:e.method}))}],[e,qe,Je]),Xe=async()=>{D(!0);let t=fe({baseUrl:o,quickTools:Ve,apiKeyExample:p||`YOUR_API_KEY`,locale:a});try{await navigator.clipboard.writeText(t),O(e(`docs.markdownCopied`),`success`)}catch{let n=document.createElement(`textarea`);n.value=t,n.style.cssText=`position:fixed;left:-9999px`,document.body.appendChild(n),n.select(),document.execCommand(`copy`),document.body.removeChild(n),O(e(`docs.markdownCopied`),`success`)}finally{setTimeout(()=>D(!1),1200)}},Ze=l===`windows`?`%userprofile%\\.codex`:`~/.codex`,Qe=d===`windows`?`%userprofile%\\.claude`:`~/.claude`,$e=l===`windows`?`${Ze}\\config.toml`:`${Ze}/config.toml`,et=l===`windows`?`${Ze}\\auth.json`:`${Ze}/auth.json`,tt=d===`windows`?`${Qe}\\settings.json`:`${Qe}/settings.json`,$=k||p||`YOUR_API_KEY`,nt=`model_provider = "OpenAI"
model = "${N}"
review_model = "${N}"
model_reasoning_effort = "${F}"${P===`fast`?`
service_tier = "fast"`:``}
disable_response_storage = true
network_access = "enabled"

[model_providers.OpenAI]
name = "OpenAI"
base_url = "${o}"
wire_api = "responses"
requires_openai_auth = true

[features]
goals = true`,rt=`{
  "OPENAI_API_KEY": "${$}"
}`,it=`{
  "env": {
    "ANTHROPIC_BASE_URL": "${o}",
    "ANTHROPIC_AUTH_TOKEN": "${$}",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1"
  }
}`,at=`export ANTHROPIC_BASE_URL="${o}"
export ANTHROPIC_AUTH_TOKEN="${$}"
export CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1`,ot=`set ANTHROPIC_BASE_URL=${o}
set ANTHROPIC_AUTH_TOKEN=${$}
set CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1`,st={responses:`curl -X POST ${o}/v1/responses \\
  -H "Authorization: Bearer ${$}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${X}",
    "input": [{"role": "user", "content": [{"type": "input_text", "text": "Hello"}]}],
    "stream": true
  }'`,chat:`curl -X POST ${o}/v1/chat/completions \\
  -H "Authorization: Bearer ${$}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${X}",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": true
  }'`,messages:`curl -X POST ${o}/v1/messages \\
  -H "x-api-key: ${$}" \\
  -H "Content-Type: application/json" \\
  -H "anthropic-version: 2023-06-01" \\
  -d '{
    "model": "${X.startsWith(`claude-`)?X:`claude-sonnet-4-5-20250514`}",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "Hello"}]
  }'`},ct=Ce({app:R,name:_e,endpoint:He.endpoint(o),apiKey:$,models:Y,homepage:o,serviceTier:R===`codex`?P:`default`,reasoningEffort:R===`codex`?F:void 0}),lt=`cherrystudio://providers/api-keys?v=1&data=${encodeURIComponent(Ee(JSON.stringify({id:ke||Ge,baseUrl:o,apiKey:$})))}`,ut=!!(k||p),dt=t=>{O(e(`docs.quickStart.copiedToast`,{name:t}),`success`)};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`div`,{className:`mb-4 max-w-[760px]`,children:[(0,A.jsxs)(`div`,{className:`max-w-[760px]`,children:[(0,A.jsx)(`h2`,{className:`text-2xl font-semibold leading-tight text-foreground sm:text-[28px]`,children:e(`docs.title`)}),(0,A.jsx)(`p`,{className:`mt-2 max-w-[640px] text-sm leading-relaxed text-muted-foreground`,children:e(`docs.description`)})]}),(0,A.jsx)(`div`,{className:`mt-3 xl:hidden`,children:(0,A.jsxs)(x,{variant:`outline`,size:`sm`,onClick:()=>void Xe(),disabled:E,className:`gap-1.5`,children:[E?(0,A.jsx)(c,{className:`size-3.5 text-emerald-500`}):(0,A.jsx)(h,{className:`size-3.5`}),e(`docs.copyMarkdown`)]})})]}),(0,A.jsx)(`div`,{className:`xl:hidden mb-3 -mx-2 overflow-x-auto px-2`,children:(0,A.jsx)(`div`,{className:`flex gap-1.5 pb-1`,children:Ye.map(e=>(0,A.jsx)(`a`,{href:`#${e.id}`,className:`inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-[12px] font-semibold text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground`,children:e.label},e.id))})}),(0,A.jsx)(q,{id:`quick-start`,icon:z[`quick-start`],tone:B[`quick-start`],eyebrow:e(`docs.section1Eyebrow`),title:e(`docs.quickStart.title`),description:e(`docs.quickStart.description`)}),(0,A.jsxs)(`div`,{className:`grid gap-6 xl:grid-cols-[minmax(0,1fr)_260px]`,children:[(0,A.jsxs)(`div`,{className:`min-w-0`,children:[(0,A.jsx)(y,{id:`qs-tools`,className:`mb-4 scroll-mt-20 py-0`,children:(0,A.jsxs)(v,{className:`p-5`,children:[(0,A.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-end justify-between gap-3`,children:[(0,A.jsxs)(`div`,{className:`min-w-0`,children:[(0,A.jsx)(`h3`,{className:`text-[15px] font-semibold text-foreground`,children:e(`docs.quickStart.toolsTitle`)}),(0,A.jsx)(`p`,{className:`mt-0.5 text-[12.5px] text-muted-foreground`,children:e(`docs.quickStart.toolsDesc`)})]}),(0,A.jsx)(`div`,{className:`flex shrink-0 items-center gap-2`,children:w.length>0?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`span`,{className:`text-[11px] font-semibold uppercase tracking-wider text-muted-foreground`,children:e(`docs.quickStart.useKey`)}),(0,A.jsx)(S,{compact:!0,className:`w-44`,value:k,onValueChange:re,options:w.map(e=>({label:e.name?`${e.name} · ${e.key.slice(0,6)}…${e.key.slice(-4)}`:e.key,value:e.key}))})]}):(0,A.jsx)(`a`,{href:`/admin/api-keys`,className:`inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-600 dark:text-amber-400`,children:e(`docs.quickStart.createKeyFirst`)})})]}),(0,A.jsx)(`div`,{className:`mb-3 rounded-xl border border-border bg-muted/25 p-1`,children:(0,A.jsx)(`div`,{className:`grid gap-1 sm:grid-cols-4`,children:[{value:`codex-cli`,label:`Codex CLI`},{value:`claude-code`,label:`Claude Code`},{value:`cc-switch`,label:`CC Switch`},{value:`cherry-studio`,label:`Cherry Studio`}].map(e=>(0,A.jsx)(xe,{selected:M===e.value,id:e.value,label:e.label,onClick:()=>ie(e.value)},e.value))})}),(0,A.jsxs)(`div`,{className:`mb-4 ${ve} ${Ke?`md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_190px_170px_150px]`:`md:grid-cols-[minmax(0,1fr)_260px]`}`,children:[(0,A.jsx)(U,{label:e(`docs.clientConfig.endpointLabel`),children:(0,A.jsx)(`input`,{className:`${H} font-mono`,value:M===`cc-switch`?He.endpoint(o):o,onChange:e=>{let t=e.target.value;M===`cc-switch`&&R===`codex`&&t.endsWith(`/v1`)?s(t.slice(0,-3)):s(t)}})}),(0,A.jsx)(U,{label:e(`docs.clientConfig.defaultModel`),children:(0,A.jsx)(S,{compact:!0,value:N,onValueChange:oe,options:Re})}),Ke?(0,A.jsx)(U,{label:e(`docs.clientConfig.reasoningEffort`),children:(0,A.jsx)(S,{compact:!0,value:F,onValueChange:e=>I(e),options:[{label:`Low`,value:`low`},{label:`Medium`,value:`medium`},{label:`High`,value:`high`},{label:`xhigh`,value:`xhigh`}]})}):null,Ke?(0,A.jsx)(U,{label:e(`docs.clientConfig.fastMode`),children:(0,A.jsx)(S,{compact:!0,value:P,onValueChange:e=>le(e),options:[{label:e(`docs.clientConfig.fastModeDefault`),value:`default`},{label:e(`docs.clientConfig.fastModeEnabled`),value:`fast`}]})}):null]}),(0,A.jsxs)(`div`,{className:`space-y-4`,children:[M===`codex-cli`&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(V,{active:l,onChange:u}),(0,A.jsx)(j,{label:$e,content:nt,lang:`toml`}),(0,A.jsx)(j,{label:et,content:rt,lang:`json`})]}),M===`claude-code`&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(V,{active:d,onChange:f}),(0,A.jsx)(j,{label:e(d===`unix`?`docs.clientConfig.unixTerminal`:`docs.clientConfig.windowsTerminal`),content:d===`unix`?at:ot,lang:`bash`}),(0,A.jsx)(j,{label:tt,content:it,lang:`json`})]}),M===`cc-switch`&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`div`,{className:`${ve} md:grid-cols-2`,children:[(0,A.jsx)(U,{label:e(`docs.clientConfig.importTarget`),children:(0,A.jsx)(S,{compact:!0,value:R,onValueChange:e=>he(e),options:Object.keys(ge).map(e=>({label:ge[e].label,value:e}))})}),(0,A.jsx)(U,{label:e(`docs.clientConfig.configName`),children:(0,A.jsx)(`input`,{className:H,value:_e,onChange:e=>{De(!0),W(e.target.value)}})}),He.fields.map(t=>(0,A.jsx)(U,{label:e(`docs.clientConfig.ccSwitchFields.${t.key}`),children:(0,A.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,A.jsx)(S,{compact:!0,value:Y[t.key]||``,onValueChange:e=>Oe(n=>({...n,[t.key]:e})),options:Be}),R===`claude`&&Y[t.key]?(0,A.jsxs)(`div`,{className:`truncate text-[11px] font-medium text-muted-foreground`,children:[e(`docs.clientConfig.mappedTo`),` `,(0,A.jsx)(`code`,{className:`font-mono text-foreground`,children:Le[Y[t.key]]??e(`docs.clientConfig.backendDefaultModel`)})]}):null]})},t.key))]}),(0,A.jsx)(be,{title:e(`docs.clientConfig.ccSwitchPreviewTitle`),description:e(`docs.clientConfig.ccSwitchPreviewDesc`),icon:(0,A.jsx)(ye,{id:`cc-switch`,size:20}),link:ct,disabled:!ut,onCopied:()=>dt(`CC Switch`),onLaunch:()=>{window.open(ct,`_blank`),O(e(`docs.quickStart.launchedToast`,{name:`CC Switch`}),`success`)}})]}),M===`cherry-studio`&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`div`,{className:`${ve} md:grid-cols-2`,children:[(0,A.jsx)(U,{label:e(`docs.clientConfig.importTarget`),children:(0,A.jsx)(`code`,{className:`${H} flex items-center truncate font-mono`,children:`Cherry Studio`})}),(0,A.jsx)(U,{label:e(`docs.clientConfig.providerId`),children:(0,A.jsx)(`input`,{className:`${H} font-mono`,value:ke,onChange:e=>{Me(!0),Ae(e.target.value)}})})]}),(0,A.jsx)(be,{title:e(`docs.clientConfig.cherryPreviewTitle`),description:e(`docs.clientConfig.cherryPreviewDesc`),icon:(0,A.jsx)(ye,{id:`cherry-studio`,size:20}),link:lt,disabled:!ut,onCopied:()=>dt(`Cherry Studio`),onLaunch:()=>{window.open(lt,`_blank`),O(e(`docs.quickStart.launchedToast`,{name:`Cherry Studio`}),`success`)}})]})]})]})}),(0,A.jsx)(y,{id:`qs-curl`,className:`mb-4 scroll-mt-20 py-0`,children:(0,A.jsxs)(v,{className:`p-6`,children:[(0,A.jsxs)(`div`,{className:`mb-4 flex flex-wrap items-start justify-between gap-3`,children:[(0,A.jsxs)(`div`,{className:`min-w-0`,children:[(0,A.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-1`,children:e(`docs.quickStart.curlTitle`)}),(0,A.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e(`docs.quickStart.curlDesc`)})]}),(0,A.jsx)(S,{compact:!0,className:`w-52`,value:X,onValueChange:Fe,options:[...Re,...ze.filter(e=>!Z.includes(e.value))]})]}),(0,A.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,A.jsx)(Se,{active:Ne,onChange:Pe,tabs:[{value:`responses`,label:`Responses`,hint:`/v1/responses`},{value:`chat`,label:`Chat`,hint:`/v1/chat/completions`},{value:`messages`,label:`Messages`,hint:`/v1/messages`}]}),(0,A.jsx)(`code`,{className:`code-inline text-[11px]`,children:Ne===`responses`?`/v1/responses`:Ne===`chat`?`/v1/chat/completions`:`/v1/messages`})]}),(0,A.jsx)(j,{label:`cURL`,content:st[Ne],lang:`bash`})]})}),(0,A.jsx)(q,{id:`client-config`,icon:z[`client-config`],tone:B[`client-config`],eyebrow:e(`docs.section2Eyebrow`),title:e(`docs.clientConfig.title`),description:e(`docs.clientConfig.description`)}),(0,A.jsx)(y,{id:`client-codex`,className:`mb-4 scroll-mt-20 py-0`,children:(0,A.jsxs)(v,{className:`p-6`,children:[(0,A.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-1`,children:`Codex CLI`}),(0,A.jsx)(`p`,{className:`mb-4 text-sm text-muted-foreground`,children:e(`docs.clientConfig.codexDesc`)}),(0,A.jsx)(V,{active:l,onChange:u}),(0,A.jsxs)(`p`,{className:`mb-3 flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400`,children:[`ⓘ `,e(`docs.clientConfig.codexConfigHint`)]}),(0,A.jsxs)(`div`,{className:`space-y-4`,children:[(0,A.jsx)(j,{label:$e,content:nt,lang:`toml`}),(0,A.jsx)(j,{label:et,content:rt,lang:`json`})]}),(0,A.jsx)(`p`,{className:`mt-3 text-xs text-muted-foreground`,children:e(l===`windows`?`docs.clientConfig.codexNoteWindows`:`docs.clientConfig.codexNoteUnix`)})]})}),(0,A.jsx)(y,{id:`client-claude`,className:`mb-4 scroll-mt-20 py-0`,children:(0,A.jsxs)(v,{className:`p-6`,children:[(0,A.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-1`,children:`Claude Code`}),(0,A.jsx)(`p`,{className:`mb-4 text-sm text-muted-foreground`,children:e(`docs.clientConfig.claudeDesc`)}),(0,A.jsx)(V,{active:d,onChange:f}),(0,A.jsxs)(`div`,{className:`space-y-4`,children:[(0,A.jsx)(j,{label:e(d===`unix`?`docs.clientConfig.unixTerminal`:`docs.clientConfig.windowsTerminal`),content:d===`unix`?at:ot,lang:`bash`}),(0,A.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:e(`docs.clientConfig.claudeEnvNote`)}),(0,A.jsx)(j,{label:tt,content:it,lang:`json`}),(0,A.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:e(`docs.clientConfig.claudeSettingsNote`)})]})]})}),(0,A.jsx)(y,{id:`client-mapping`,className:`mb-4 scroll-mt-20 py-0`,children:(0,A.jsxs)(v,{className:`p-6`,children:[(0,A.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-1`,children:e(`docs.clientConfig.mappingTitle`)}),(0,A.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e(`docs.clientConfig.mappingDesc`)})]})}),(0,A.jsx)(q,{id:`authentication`,icon:z.authentication,tone:B.authentication,eyebrow:e(`docs.section3Eyebrow`),title:e(`docs.authentication.title`),description:e(`docs.authentication.description`)}),(0,A.jsx)(y,{className:`mb-6 scroll-mt-20 py-0`,children:(0,A.jsx)(v,{className:`p-6`,children:(0,A.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-muted/40 border border-border`,children:[(0,A.jsx)(C,{variant:`outline`,className:`text-[10px] font-bold shrink-0`,children:`Header`}),(0,A.jsxs)(`code`,{className:`code-inline`,children:[`Authorization: Bearer`,` `,(0,A.jsx)(`span`,{className:`text-muted-foreground italic`,children:`<key>`})]}),(0,A.jsx)(`span`,{className:`ml-auto text-xs text-muted-foreground`,children:e(`docs.authentication.bearerNote`)})]}),(0,A.jsxs)(`div`,{className:`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-muted/40 border border-border`,children:[(0,A.jsx)(C,{variant:`outline`,className:`text-[10px] font-bold shrink-0`,children:`Header`}),(0,A.jsxs)(`code`,{className:`code-inline`,children:[`x-api-key:`,` `,(0,A.jsx)(`span`,{className:`text-muted-foreground italic`,children:`<key>`})]}),(0,A.jsx)(`span`,{className:`ml-auto text-xs text-muted-foreground`,children:e(`docs.authentication.xApiKeyNote`)})]}),(0,A.jsxs)(`div`,{className:`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-muted/40 border border-border`,children:[(0,A.jsx)(C,{variant:`outline`,className:`text-[10px] font-bold shrink-0`,children:`Header`}),(0,A.jsxs)(`code`,{className:`code-inline`,children:[`X-Admin-Key:`,` `,(0,A.jsx)(`span`,{className:`text-muted-foreground italic`,children:`<admin_secret>`})]}),(0,A.jsx)(`span`,{className:`ml-auto text-xs text-muted-foreground`,children:e(`docs.authentication.adminNote`)})]})]})})}),(0,A.jsx)(q,{id:`model-api`,icon:z[`model-api`],tone:B[`model-api`],eyebrow:e(`docs.section4Eyebrow`),title:e(`docs.modelApi.title`),description:e(`docs.modelApi.description`)}),qe.map(e=>(0,A.jsx)(ae,{id:e.id,method:e.method,path:e.path,title:e.title,description:e.description,curlExample:e.curl,defaultBody:e.defaultBody,responseExamples:e.responses,apiKey:$,baseUrl:r,allKeys:w},e.id)),(0,A.jsx)(q,{id:`admin-api`,icon:z[`admin-api`],tone:B[`admin-api`],eyebrow:e(`docs.section5Eyebrow`),title:e(`docs.adminApi.title`),description:e(`docs.adminApi.description`)}),Je.map(e=>(0,A.jsx)(ae,{id:e.id,method:e.method,path:e.path,title:e.title,description:e.description,curlExample:e.curl,defaultBody:e.defaultBody,responseExamples:e.responses,apiKey:i,baseUrl:r,allKeys:[]},e.id))]}),(0,A.jsxs)(`aside`,{className:`relative hidden xl:block`,children:[(0,A.jsx)(`div`,{className:`absolute -top-11 right-0`,children:(0,A.jsxs)(x,{variant:`outline`,size:`sm`,onClick:()=>void Xe(),disabled:E,className:`gap-1.5`,children:[E?(0,A.jsx)(c,{className:`size-3.5 text-emerald-500`}):(0,A.jsx)(h,{className:`size-3.5`}),e(`docs.copyMarkdown`)]})}),(0,A.jsx)(`div`,{className:`sticky top-4`,children:(0,A.jsx)(se,{items:Ye,title:e(`docs.tocTitle`)})})]})]})]})}export{J as default};