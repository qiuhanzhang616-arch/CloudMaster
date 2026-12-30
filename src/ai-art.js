const aiArt=(()=>{
const glyph='<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2C11.5 9 13 10 20 12C13 13.5 11.5 15 10 22C8.5 15 7 13.5 0 12C7 10 8.5 9 10 2Z"/><path d="M19 0Q20 4 24 5Q20 6 19 10Q18 6 14 5Q18 4 19 0Z"/></svg>'
function banner(){
const waves=Array.from({length:31},(_,i)=>`<path d="M-30 ${194+i*2} Q130 ${5+i*6} 295 ${118+i*2} T650 ${65-i*3}" fill="none" stroke="url(#strand)" stroke-width="1.05" opacity="${.27+i/110}"/>`).join('')
const rings=Array.from({length:16},(_,i)=>`<ellipse rx="102" ry="55" fill="none" stroke="url(#rimAi)" stroke-width="1.35" transform="rotate(${i*10})" opacity=".88"/>`).join('')
const stars=Array.from({length:27},(_,i)=>`<circle cx="${81+i*80%456}" cy="${17+(i*47)%178}" r="${i%4===1?1.9:.9}" fill="#e5efFF" opacity=".76"/>`).join('')
return `<svg class="ai-banner" viewBox="0 0 580 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="strand"><stop stop-color="#5269ee" stop-opacity="0"/><stop offset=".5" stop-color="#8193ff"/><stop offset=".72" stop-color="#8af5f7"/><stop offset="1" stop-color="#9f88ff"/></linearGradient>
<linearGradient id="rimAi" x1="0" y1=".85" x2=".86" y2=".1"><stop stop-color="#7476ff"/><stop offset=".45" stop-color="#aaafff"/><stop offset=".7" stop-color="#dfffff"/><stop offset="1" stop-color="#58dcec"/></linearGradient>
<radialGradient id="orbAi"><stop stop-color="#90effc" stop-opacity=".76"/><stop offset=".48" stop-color="#577bff" stop-opacity=".35"/><stop offset="1" stop-color="#3f5bff" stop-opacity="0"/></radialGradient></defs>
${stars}${waves}<g transform="translate(330 115)"><circle r="156" fill="url(#orbAi)"/><g class="orbitSpin">${rings}</g><path d="M0-42Q6-7 38 0Q6 7 0 42Q-6 7-38 0Q-6-7 0-42" fill="#f4fdff"/><path fill="white" d="M32-52Q34-39 46-37Q34-34 32-22Q29-34 18-37Q29-39 32-52"/></g></svg>`
}
function tile(i){
let scene=[
'<g transform="translate(18 5) skewY(8)"><rect x="13" y="10" width="98" height="75" rx="10" fill="#254bbb"/><rect x="7" y="6" width="99" height="75" rx="9" fill="#406cfa" stroke="white" stroke-width="1.5"/><path fill="none" stroke="#e7f8ff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" d="M38 33 25 46 38 59 M76 33 89 46 76 59 M64 27 50 65"/><circle cx="18" cy="16" r="2.5" fill="#fff"/><circle cx="26" cy="16" r="2.5" fill="#8ff4ff"/></g><rect x="102" y="69" width="32" height="26" rx="6" fill="#47c6e9" stroke="#efffff" stroke-width="2"/><path d="m109 82 6 6 12-13" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round"/>',
'<g stroke="#9d87e6" stroke-width="3" stroke-dasharray="4 4" fill="none"><path d="M20 76 77 37 132 76 M76 40V9M107 80 75 96 40 87"/></g><g stroke="#fff" stroke-width="2" fill="#9879f9"><circle cx="19" cy="77" r="13"/><circle cx="130" cy="76" r="13"/><circle cx="75" cy="11" r="8"/><circle cx="76" cy="97" r="7"/></g><rect x="41" y="28" width="72" height="54" rx="19" fill="#6345be"/><rect x="39" y="23" width="72" height="54" rx="19" fill="#8159e6" stroke="#fff" stroke-width="2"/><rect x="48" y="34" width="54" height="29" rx="12" fill="#392979"/><g fill="#a0f2fa"><rect x="60" y="41" width="7" height="14" rx="3.5"/><rect x="83" y="41" width="7" height="14" rx="3.5"/></g>',
[0,-19,-38].map((y,j)=>'<g transform="translate(0 '+y+')"><path d="M22 71 75 46 128 71V82L75 106 22 82Z" fill="#077e97"/><path d="M22 71 75 46 128 71 75 96Z" stroke="white" stroke-width="1.3" fill="'+['#51e4dc','#39cec9','#16b5b9'][j]+'"/><path d="M75 96v10l53-24V71Z" fill="#086b89"/></g>').join('')+'<g fill="none" stroke="#e2fffd" stroke-width="2.4"><path d="m39 33 36-16 36 16-36 16Z M56 25l37 16 M57 41l36-16"/></g>'
][i]
return `<svg class="ai-tile" width="150" height="110" viewBox="0 0 150 110" aria-hidden="true"><ellipse cx="76" cy="99" rx="52" ry="7" fill="currentColor" opacity=".1"/>${scene}</svg>`
}
return {glyph,banner,tile}
})();
