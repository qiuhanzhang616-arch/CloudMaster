const ic=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
const logo=`<svg width="39" height="36" viewBox="0 0 42 36" fill="none"><defs><linearGradient id="lg" x2=".6" y2="1"><stop stop-color="#56baff"/><stop offset="1" stop-color="#2153ef"/></linearGradient></defs><path fill="url(#lg)" d="M10 30a10 10 0 0 1-1-20 13 13 0 0 1 25 2 9.2 9.2 0 0 1-2 18Z"/><path d="M10.5 22 18 14.5l4.8 4.8 5-5m-5 10 7-7" stroke="white" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const hills=`<svg viewBox="0 0 230 82" preserveAspectRatio="none" class="hills"><defs><linearGradient id="m1" x2="0.3" y2="1"><stop stop-color="#9cbbff"/><stop offset="1" stop-color="#edf7ff"/></linearGradient><linearGradient id="m2" x2="0" y2="1"><stop stop-color="#6999fa"/><stop offset="1" stop-color="#baddff"/></linearGradient></defs><circle cx="171" cy="28" r="14" fill="#ffda96"/><path d="M0 66 51 42 70 54 97 32 126 46 157 15 187 33 205 20 230 34V82H0Z" fill="url(#m1)"/><path d="M157 15 134 38 153 29 157 31 163 26 176 28Z" fill="#fff" opacity=".9"/><path d="M0 53 37 62 89 47 122 58 153 44 166 50 201 32 230 39V82H0Z" fill="url(#m2)"/><path d="M0 64Q49 54 88 69T174 59L230 46V82H0" fill="#8cb9ff"/><path d="M0 76Q50 70 100 77T230 55V82H0" fill="#508bf3"/><path d="M87 25l5 2 4-4m13-8 4 2 4-4" fill="none" stroke="#6592dc" stroke-linecap="round"/></svg>`;
function tower(i){
const a=i?'#8560ec':'#2668ef',b=i?'#6443cb':'#1046b7',c=i?'#c6b4ff':'#81caff',d=i?'#f5efff':'#e3f6ff';
return `<svg class="tower" viewBox="-86 -78 172 156" aria-hidden="true">
<defs>
<linearGradient id="l${i}" x2="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${a}"/></linearGradient>
<linearGradient id="r${i}"><stop stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>
<linearGradient id="t${i}" x1=".2" y1=".2" x2=".9" y2=".9"><stop stop-color="${d}"/><stop offset="1" stop-color="${c}"/></linearGradient>
</defs>
<path d="M-78 37 0 4 78 37 78 44 0 77-78 44Z" fill="${c}" opacity=".47"/>
<path d="M-78 36 0 3 78 36 0 69Z" stroke="white" stroke-width="2" fill="${d}"/>
<path d="M-63 36 0 10 63 36 0 62Z" fill="${c}" opacity=".7"/>
${[0,-24,-48].map(y=>`<g transform="translate(0,${y})">
<path d="M-50 9H50V30Q50 34 46 36L4 55Q0 57-4 55L-46 36Q-50 34-50 30Z" fill="url(#r${i})"/>
<path d="M-50 9 0 30V56L-46 36Q-50 34-50 30Z" fill="url(#l${i})"/>
<path d="M-48 6 -4-14Q0-16 4-14L48 6Q53 8 48 11L4 31Q0 33-4 31L-48 11Q-53 8-48 6" stroke="${d}" stroke-width="1.3" fill="url(#t${i})"/>
<g transform="matrix(1,.46,0,1,-43,20)"><rect width="36" height="11" rx="3" fill="${b}"/><circle cx="6" cy="5.5" r="2.1" fill="#6dffda"/><circle cx="13" cy="5.5" r="2.1" fill="#ffda8f"/><path d="M21 5.5h10" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/></g>
<path d="M12 35v10m5-12v10m5-12v10m5-13v10m5-12v10" stroke="${b}" stroke-width="2" opacity=".8"/></g>`).join('')}
<path d="M-18-40 0-48 18-40 0-32Z" stroke="white" stroke-width="2" fill="none"/><path d="m-18-35 18 8 18-8" stroke="white" stroke-width="2" fill="none"/></svg>`}
function router(kind){return `<svg viewBox="-73 -70 146 140" class="router">
<defs><linearGradient id="rim"><stop stop-color="#52b0ff"/><stop offset=".5" stop-color="#245beb"/><stop offset="1" stop-color="#1237a6"/></linearGradient><linearGradient id="top" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#7bcdff"/><stop offset="1" stop-color="#3474ff"/></linearGradient></defs>
<ellipse cy="22" rx="69" ry="37" fill="#dbeaff" stroke="#b8d5ff" stroke-dasharray="4 4"/>
<ellipse cy="21" rx="60" ry="32" fill="#c1dbff" stroke="#fff" stroke-width="2"/>
<path d="M-52-13H52V15A52 27 0 0 1-52 15Z" fill="url(#rim)"/>
<path d="M-52 5a52 27 0 0 0 104 0" fill="none" stroke="#65d9ff" stroke-width="2"/>
<ellipse cy="-13" rx="52" ry="27" fill="url(#top)" stroke="#c5eeff" stroke-width="2"/>
<g transform="translate(0,-13) scale(1,.55) rotate(45)" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">
${kind==='shield'?'<path transform="rotate(-45)" d="M0 -31 27-20V0Q27 17 0 34Q-27 17-27 0V-20Z M-11 0-3 9 14-9"/>':Array.from({length:4},(_,k)=>'<path transform="rotate('+k*90+')" d="M7 0H35M25-10 35 0 25 10"/>').join('')}</g></svg>`}
function visual(l){
let end=i=>`<div class="zone z${i}"><div class="zoneLabel"><b>${l.net[i*2]}</b> <code>${l.net[i*2+1]}</code></div>${tower(i)}<div class="endpoint">${l.nodes[i*4]}<code>${l.nodes[i*4+1]}</code></div></div>`;
return `<section class="visual" id="visual"><div class="sky"><div class="cap">${ic('Network',17)}${l.scene}<span>交互演示</span></div><button id="fault" aria-pressed="false" onclick="toggleFault()">${ic('Zap',14)}模拟故障</button><button class="expand quiet" onclick="expandGraph()" aria-label="放大演示">${ic('Maximize2',17)}</button>
<div class="graph"><div class="wire"></div><div class="wire trail"></div>${end(0)}${end(1)}
<div class="core">${router(l.symbol)}<div class="endpoint">${l.nodes[2]}<code>${l.nodes[3]}</code></div></div>
<div id="packet">${'<svg viewBox="0 0 28 22"><rect x="1" y="1" width="26" height="20" rx="4" fill="#ffab38" stroke="white" stroke-width="2"/><path d="M3 5l11 8L25 5" fill="none" stroke="white" stroke-width="2"/></svg>'}</div></div></div>
<div class="controls"><button id="play" class="primary" onclick="playAnim()"></button><div class="ctrlset"><button class="quiet" id="stepB" title="下一步" aria-label="下一步" onclick="stepAnim()">${ic('SkipForward')}</button><button title="重播前复位" aria-label="复位" class="quiet" onclick="resetAnim()">${ic('RotateCcw',17)}</button></div><div id="stage" aria-live="polite"></div><button class="quiet" id="speed" onclick="changeSpeed()">${speed}×</button></div></section>`}
