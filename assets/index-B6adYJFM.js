(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=o(a);fetch(a.href,s)}})();const f=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function d(t,e,o,n){const a=o*.16,s=[];for(let i=0;i<n*4;i++){const c=i/(n*4)*Math.PI*2,l=i%4===1||i%4===2?o+a:o;s.push((t+l*Math.cos(c)).toFixed(1)+" "+(e+l*Math.sin(c)).toFixed(1))}const r=o*.42;return"M"+s.join(" L")+" Z M"+(t+r)+" "+e+" A"+r+" "+r+" 0 1 0 "+(t-r)+" "+e+" A"+r+" "+r+" 0 1 0 "+(t+r)+" "+e}const $=`
  <rect width="568" height="297" fill="#d8b21b"/>
  <rect width="568" height="297" fill="url(#pa-glow)"/>
  <g fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="2">
    <path d="${d(70,250,70,12)}"/><path d="${d(255,300,60,10)}"/><path d="${d(520,205,75,12)}"/><path d="${d(395,330,50,9)}"/>
  </g>
  <g fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="5" stroke-linejoin="round">
    <path d="M378 34 l18 14 l18 -14"/><path d="M378 56 l18 14 l18 -14"/><path d="M460 120 l14 10 l14 -10"/><path d="M460 138 l14 10 l14 -10"/>
  </g>
  <g stroke="#fff" stroke-opacity=".08" stroke-width="1.5"><path d="M0 140 H120 M450 300 L568 182 M150 0 L120 60"/></g>`;function h(t,e,o,n){return`<g transform="translate(${t} ${e})">
    <path d="M58 22 Q80 44 102 22" /><text x="118" y="22" class="pa-small">${o}</text>
    <path d="M66 40 Q68 30 80 30 Q92 30 94 40" /><circle cx="80" cy="40" r="9"/><circle cx="80" cy="40" r="4"/>
    <path d="M8 58 L26 54 Q30 46 40 46 L64 46 Q68 46 70 40 M90 40 Q92 46 96 46 L120 46 Q130 46 134 54 L152 58 Q156 60 155 66 L148 72 L141 72 L136 124 Q135 132 126 132 L34 132 Q25 132 24 124 L19 72 L12 72 L5 66 Q4 60 8 58 Z"/>
    <path d="M44 50 L48 130 M116 50 L112 130" stroke-opacity=".75"/>
    ${n?`<circle cx="18" cy="114" r="9"/><path d="M14 110 l8 8"/><path d="M18 123 Q20 146 40 146 L148 146"/><rect x="148" y="139" width="24" height="14" rx="3"/>
      <path d="M152 125 h16 M160 125 v14" stroke-opacity=".7"/><rect x="176" y="118" width="26" height="34" rx="9"/><circle cx="189" cy="130" r="4"/><circle cx="189" cy="142" r="4"/>
      <path d="M118 158 h56" stroke-opacity=".7"/><text x="122" y="170" class="pa-small">L:66mm</text>`:""}
  </g>`}function u(t,e,o){return`<g transform="translate(${t} ${e})">
    <text x="150" y="20" class="pa-small">${o}</text>
    <path d="M6 54 Q8 34 30 32 L60 30 Q66 22 80 22 Q94 22 100 30 L130 32 Q152 34 154 54 L150 110 Q148 128 128 130 L32 130 Q12 128 10 110 Z"/>
    <path d="M30 40 Q80 34 130 40" stroke-opacity=".75"/><path d="M80 44 V124" stroke-opacity=".75"/>
    <path d="M18 60 L10 64 M142 60 L150 64" stroke-opacity=".7"/><circle cx="80" cy="30" r="5"/>
  </g>`}function g(t,e,o){return`<g transform="translate(${t} ${e})">
    <path d="M0 0 h10 v150 h-10 z"/><path d="M10 14 h12 v122 h-12"/><path d="M22 22 h6 v106 h-6" stroke-opacity=".75"/>
    <path d="M-6 40 h6 M-6 62 h6 M-6 88 h6 M-6 110 h6" stroke-opacity=".7"/>${o?'<path d="M4 150 q-2 12 10 16"/>':""}
  </g>`}const k={kit:'<path d="M0 -12 L11 -8 V2 Q11 10 0 14 Q-11 10 -11 2 V-8 Z"/><text x="0" y="5" class="pa-ico-t">B</text>',material:'<path d="M0 -12 Q10 0 9 5 Q8 13 0 13 Q-8 13 -9 5 Q-10 0 0 -12 Z"/>',quality:`<path d="${d(0,0,10,8)}"/><path d="M-4 0 l3 3 l6 -6"/>`,warranty:'<circle r="12"/><path d="M0 -6 V0 L5 4"/>'},Q=`
.padart { width: 100%; aspect-ratio: 568 / 297; border-radius: 14px; overflow: hidden; background: #d8b21b; }
.padart svg { display: block; width: 100%; height: 100%; }
.padart text { font-family: 'Oswald', 'Outfit', sans-serif; fill: #fff8e4; }
.padart .pa-code { font-weight: 600; letter-spacing: 0.5px; }
.padart .pa-side { font-size: 27px; font-weight: 600; letter-spacing: 0.5px; }
.padart .pa-draw { fill: none; stroke: #fff6d6; stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
.padart .pa-draw text { stroke: none; }
.padart .pa-small { font-size: 11px; font-weight: 500; fill: #fff6d6; }
.padart .pa-ico { fill: none; stroke: #fff8e4; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.padart .pa-ico .pa-ico-t { stroke: none; font-size: 11px; font-weight: 600; text-anchor: middle; }
.padart .pa-spec { font-size: 17px; font-weight: 500; letter-spacing: 0.3px; }
.padart .pa-val { font-weight: 600; }`;let m=!1;function O(){if(m||typeof document>"u")return;m=!0;const t=document.createElement("style");if(t.id="bester-pad-art",t.textContent=Q,document.head.appendChild(t),!document.querySelector('link[href*="family=Oswald"]')){const e=document.createElement("link");e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&display=swap",document.head.appendChild(e)}}function A(t,e){O();const o=e==="ru",n=(t.nameUz||"")+" "+(t.nameRu||"")+" "+(t.name||""),a=/ceramic\s*pro/i.test(n)?"CERAMIC PRO":/ceramic\s*plus/i.test(n)?"CERAMIC PLUS":"BESTER",s=t.side==="rear"?o?"ЗАДНИЕ":"ORQA":o?"ПЕРЕДНИЕ":"OLD",r=o?["КОМПЛЕКТ","4 ШТ","МАТЕРИАЛ","КАЧЕСТВО","ГАРАНТИЯ","30 000 КМ"]:["KOMPLEKT","4 DONA","MATERIAL","SIFAT","KAFOLAT","30 000 KM"],i=String(t.code||""),c=Math.min(40,Math.round(200/Math.max(5,i.length*.58))),l=t.side==="rear"?h(86,54,"3x",!1)+h(244,54,"1x",!0)+g(486,62,!0):u(100,66,"2x")+u(266,66,"2x")+g(482,62,!1),p=(y,x,M,w,L)=>`<g transform="translate(${y} ${x})"><g class="pa-ico">${k[M]}</g><text x="24" y="7" class="pa-spec">${w}:  <tspan class="pa-val">${f(L)}</tspan></text></g>`;return`<div class="padart"><svg viewBox="0 0 568 297" role="img" aria-label="BESTER ${f(i)}">
    <defs><radialGradient id="pa-glow" cx="80%" cy="0%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    ${$}
    <image href="bester-logo-dark.png" x="30" y="26" width="176" height="36"/>
    <text x="330" y="58" text-anchor="middle" class="pa-code" font-size="${c}">${f(i)}</text>
    <text x="540" y="58" text-anchor="end" class="pa-side">${s}</text>
    <g class="pa-draw">${l}</g>
    ${p(70,242,"kit",r[0],r[1])}${p(326,242,"material",r[2],"NANO CERAMIC")}
    ${p(70,276,"quality",r[3],a)}${p(326,276,"warranty",r[4],r[5])}
  </svg></div>`}function b(t){return/^(pads_front|pads_rear|front|rear)$/.test(String(t||""))}typeof window<"u"&&(window.besterPadArt=function(t){return A({code:t.code||t.cardId,side:/rear/.test(String(t.category||""))?"rear":"front",nameUz:t.nameUz,nameRu:t.nameRu,name:t.name},window.besterCurrentLang||"uz")},window.besterIsPad=b);
