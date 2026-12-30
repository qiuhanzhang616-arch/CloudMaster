const $=id=>document.getElementById(id), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const key='cm-hcie-20-v2', day=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function read(){try{return JSON.parse(localStorage.getItem(key)||localStorage.getItem('cm-study-05-v1'))||{}}catch{return {}}}
const initial=()=>({work:{},errors:{},history:{},run:null,done:{},labs:{},saved:{},answers:{},reviews:{},notes:[],times:{},goal:120,exam:day(new Date(Date.now()+90*86400000)),lesson:0,tab:0});
let data={...initial(),...read()},lesson=data.lesson,tab=data.tab,phone=location.search.includes('phone'),paused=phone&&new URLSearchParams(location.search).get('paused')==='1',inPreview=false,active=Date.now(),noticeId,persist=true;
let quiz=[],qpos=0,chosen=[],graded=false,confidence='',results=[],deck=[],flipped=false,reviewed=0,mode='',labVals={},anim=0,playing=false,speed=1,ticker=null,remaining=0;
const l=()=>lessons[lesson], pad=n=>('0'+n).slice(-2),labels=['知识讲解','动手实操','随堂练习','复习卡片'],syms=['BookOpen','FlaskConical','SquarePen','Layers'];
function notify(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(noticeId);noticeId=setTimeout(()=>$('toast').classList.remove('show'),2600)}
let stale=false;window.addEventListener('storage',event=>{if(event.key===key&&event.newValue&&!inPreview){stale=true;notify('其他窗口已更新学习记录，请刷新此页继续。')}});
function save(){if(stale)return;data.lesson=lesson;data.tab=tab;try{localStorage.setItem(key,JSON.stringify(data))}catch{if(persist)notify('当前浏览器不支持保存，进度仅在本次打开时有效');persist=false}}
function total(){return list.filter(i=>scoreOf(i)===1).length}
function clock(){
const sec=data.times[day()]||0, m=Math.floor(sec/60),str=(m>=60?pad(Math.floor(m/60))+':':'')+pad(m%60)+':'+pad(sec%60);
if($('clock'))$('clock').textContent=str;
if($('daily'))$('daily').textContent=m;
if($('track'))$('track').style.width=Math.min(m/data.goal*100,100)+'%';
}
for(let e of ['scroll','keydown','pointerdown','touchstart'])document.addEventListener(e,()=>{active=Date.now()},{passive:true});
setInterval(()=>{if(!document.hidden&&!paused&&!inPreview&&!stale&&Date.now()-active<180000){let d=day();data.times[d]=(data.times[d]||0)+1;clock();if(data.times[d]%5===0)save()}},1000);
addEventListener('pagehide',()=>{if(!inPreview&&window===window.top)save()});
function togglePause(){paused=!paused;header();notify(paused?'已暂停学习计时':'继续学习计时')}
function header(){if(screen==="ai")return ai.top();
$('header').innerHTML=`<div class="brand"><button class="quiet menu" aria-label="${t('打开目录')}" onclick="sideToggle()">${ic('Menu',22)}</button>${logo}CloudMaster</div><div class="crumbs">${t('HCIE 云服务架构师')} ${ic('ChevronRight',15)}<button onclick="home()">${t('学习面板')}</button>${screen==='home'?'':ic('ChevronRight',15)+'<button onclick="openChapter('+chapterOf(lesson)+')">'+chapters[chapterOf(lesson)][0]+'</button>'}</div>
<div class="tools"><button class="aiEntry" onclick="ai.show(0)">${aiArt.glyph}${t('AI 专区')}</button><button class="time" title="${t('连续 3 分钟无操作后自动停止计时')}" onclick="togglePause()">${ic('Timer',17)}<span id="clock"></span>${ic(paused?'Play':'Pause',13)}</button><i></i><button class="phoneBtn" onclick="preview()">${ic('Smartphone',17)}${t('手机预览')}</button><button aria-label="${t('我的笔记')}" onclick="notes()">${ic('NotebookPen',18)}<span>${t('我的笔记')}</span></button>${langBtn()}</div>`;clock()}
function sideToggle(){document.body.classList.toggle(matchMedia('(max-width: 960px)').matches?'drawer':'fold')}
$('shade').onclick=()=>document.body.classList.remove('drawer');
function go(i,t){lesson=i;tab=t;screen='lesson';selectedChapter=chapterOf(i);mode='';if(tab===2)return practice(l().ids,l().title+' · 随堂练习');if(tab===3)return startReview('');render()}
function render(){stopFlow();flowPos=0;
fault=false;selectedText="";stopAnim();anim=0;document.body.classList.remove('drawer','large','home','paper');header();side();save();
$('mobile').innerHTML=['目录','学习','实操','练习','复习'].map((s,i)=>`<button class="${tab+1===i?'on':''}" onclick="${i?'go(lesson,'+(i-1)+')':'sideToggle()'}">${ic(i?syms[i-1]:'LayoutGrid',21)}${t(s)}</button>`).join('');
let title=mode?({all:'章节练习',wrong:'错题本',due:'到期复习',mixed:'章节复习'})[mode]:l().title;
$('main').innerHTML=`<div class="page"><button class="textLink mobileHome" onclick="openChapter(chapterOf(lesson))">‹ 回到本章 · ${chapters[chapterOf(lesson)][0]}</button><div class="meta"><span>${mode?t('记忆训练'):t('课')+' '+pad(kids(chapterOf(lesson)).indexOf(lesson)+1)}</span>${mode?'':ic('Clock',15)+t('约')+' '+l().time+' '+t('分钟')} <button id="bookmark" class="quiet" onclick="bookmark()" aria-label="${t('收藏课程')}" ${mode?'hidden':''}></button></div>
<h1>${title}</h1><p class="lead">${mode?t('先主动回忆，再根据记忆难度安排复习。'):l().lead}</p>
<div class="tabs">${labels.map((lb,i)=>`<button class="${i===tab?'on':''}" onclick="if(tab!==${i}||mode)go(lesson,${i})">${ic(syms[i],18)}${t(lb)}</button>`).join('')}</div>
${!mode&&tab<2?portals(lesson):''}<div id="content"></div></div>`;
markBtn();if(tab===0)longForm();else if(tab===1)lesson<6?lab():fieldLab();else review();
window.scrollTo(0,0)}
function markBtn(){$('bookmark').innerHTML=ic('Bookmark',18)+(data.saved[lesson]?t('已收藏'):t('收藏'));$('bookmark').classList.toggle('blue',!!data.saved[lesson])}
function bookmark(){data.saved[lesson]=!data.saved[lesson];save();markBtn();side();notify(data.saved[lesson]?'已加入我的收藏':'已取消收藏')}
const primary=(name,action,icon='ArrowRight')=>`<button class="primary" onclick="${action}">${name}${ic(icon,17)}</button>`,link=(r)=>`<a href="${r[1]}" target="_blank" rel="noopener noreferrer">${r[0]}${ic('ArrowUpRight',15)}</a>`;
function article(){
$('content').innerHTML=visual(l())+`<article>${l().body.map(([h,...p],i)=>`<h2><span>${pad(i+1)}</span>${h}</h2>${p.map((s,j)=>`<p id="p${i}-${j}">${s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</p>`).join('')}${i===0&&lesson===0?cidr():''}`).join('')}
<h2><span>05</span>同一个场景，三家云怎么做？</h2><div class="compare">${l().compare.map((v,i)=>`<div><b>${['华为云','阿里云','AWS'][i]}</b><p>${v}</p>${link(l().refs[i])}</div>`).join('')}</div>
<div class="hint">${ic('Lightbulb',21)}<div><b>合上讲义，试着回答</b><p>${l().cards[0][0]}</p></div></div>
<div class="actions"><button class="secondary" onclick="notes()">${ic('PenLine')}记笔记</button>${primary(data.done[lesson]?'进入实操':'学完本课，去实操','finishRead()')}</div></article>`;paintAnim()}
function cidr(){return `<div class="cidr"><b>试一试 · 改变子网大小</b><label>10.0.1.0/<span id="prefix">24</span><input type="range" aria-label="前缀长度" min="24" max="30" value="24" oninput="setCIDR(+this.value)"></label><div id="range">10.0.1.0 — 10.0.1.255 · 共 256 个地址</div></div>`}
function setCIDR(v){let n=2**(32-v);$('prefix').textContent=v;$('range').textContent='10.0.1.0 — 10.0.1.'+(n-1)+' · 共 '+n+' 个地址'}
function finishRead(){data.done[lesson]=true;go(lesson,1)}
const faults=[
['数据库未放行 3306',4,'数据库安全组拒绝新连接。路由可达，还需允许应用来源的 TCP 3306。'],
['缺少回程路由',4,'报表收到请求，但响应没有返回路径。给报表侧添加到 10.0.0.0/16 的路由。'],
['入站来源写错',3,'规则只允许 10.0.1.11，当前来源是 10.0.1.10。核对数据库安全组的来源。'],
['SNAT 范围错误',3,'规则只覆盖 10.0.2.0/24，应用地址没有得到转换。检查 SNAT 来源。'],
['B 侧缺少 DNAT',4,'请求到达 10.2.0.22，却找不到实际接收者。补充 B 侧目的地址映射。'],
['探测路径错误',3,'探测 /orders 返回 401，健康的 B 也被误判。改用不需登录的 /health。']
];
let fault=false;
function toggleFault(){fault=!fault;const btn=$('fault');btn.innerHTML=ic(fault?'Undo2':'Zap',14)+(fault?'恢复正常':'模拟故障');btn.setAttribute('aria-pressed',fault);resetAnim();if(fault)playAnim()}
function stopAnim(){playing=false;clearTimeout(ticker)}
function trace(failed){
 if(lesson!==3&&lesson!==4)return;
 let rows=lesson===4?[
 ['A 发出请求','192.168.0.3','10.2.0.22'],['源地址转换','10.1.0.11','10.2.0.22'],['中转网络','10.1.0.11','10.2.0.22'],['目的地址转换','10.1.0.11','192.168.0.3']
 ]:[
 ['应用发出请求','10.0.1.10:51000','198.51.100.5:443'],['到达公网网关','10.0.1.10:51000','198.51.100.5:443'],['改写源地址','203.0.113.8:62001','198.51.100.5:443'],['回程还原后','198.51.100.5:443','10.0.1.10:51000']
 ];
 let panel=$('trace');if(!panel){panel=document.createElement('div');panel.id='trace';$('visual').after(panel)}
 panel.innerHTML='<div class="traceRow"><b>观察位置</b><b>源地址</b><b>目的地址</b></div>'+rows.map(([name,src,dst],i)=>`<button onclick="jumpStep(${i+1})" class="traceRow ${anim===i+1?'traceOn':''} ${failed&&anim===i+1?'stuck':''}"><span>${i+1}. ${name}</span><code>${src}</code><code>${dst}</code></button>`).join('')+'<small>点击任一行回看正常路径。表中展示预期值。</small>'
}
function jumpStep(n){stopAnim();if(fault){fault=false;$('fault').innerHTML=ic('Zap',14)+'模拟故障';$('fault').setAttribute('aria-pressed',false)}anim=n;paintAnim()}
function paintAnim(){
const [cause,where,why]=faults[lesson],failed=fault&&anim>=where;let txt=['点击播放，跟随数据包观察通信过程。',...l().steps][anim];
if(fault&&!anim)txt='故障已启用 · '+cause+'，播放查看影响。';
$('visual').classList.toggle('failed',failed);trace(failed);
if(failed)txt=why;
$('stage').innerHTML=failed?'<b>中断 · '+cause+'</b> '+why:anim?`<b>${anim}/4</b> ${txt}`:txt;
$('play').innerHTML=ic(playing?'Pause':anim===4?'RotateCw':'Play',16)+(playing?'暂停':failed||anim===4?'重新播放':anim?'继续播放':'播放演示');
$('packet').style.setProperty('--pos',(failed?(where===3?49:71):[31,17,34,66,83][anim])+'%');$('packet').style.transitionDuration=(playing?1.15/speed:.36)+'s';
document.querySelector('.trail').style.setProperty('--trail',(failed?(where===3?32:54):anim?[0,0,17,49,66][anim]:0)+'%');
document.querySelectorAll('.graph .active').forEach(e=>e.classList.remove('active'));if(anim)document.querySelector(anim===1?'.z0':anim===4?'.z1':'.core').classList.add('active');
$('stepB').disabled=failed||anim===4}
function resetAnim(){stopAnim();anim=0;paintAnim()}
function stepAnim(){stopAnim();anim=Math.min(4,anim+1);paintAnim()}
function changeSpeed(){speed=speed===1?1.5:speed===1.5?2:1;$('speed').textContent=speed+'×';if(playing){clearTimeout(ticker);ticker=setTimeout(advance,3200/speed)}}
function advance(){anim++;if(anim===4||fault&&anim>=faults[lesson][1])stopAnim();else ticker=setTimeout(advance,3200/speed);paintAnim()}
function playAnim(){if(playing){stopAnim();paintAnim();return}if(anim===4||fault&&anim>=faults[lesson][1])anim=0;playing=true;advance()}
function expandGraph(){let big=document.body.classList.toggle('large');document.querySelector('.expand').innerHTML=ic(big?'Minimize2':'Maximize2');if(!big)$('visual').scrollIntoView({block:'center'})}
function lab(){
let v=labVals[lesson]||[],a=l();
$('content').innerHTML=`<div class="box"><div class="kicker">${ic('FlaskConical')}模拟控制台 <span>本地运行 · 不产生费用</span></div><h2>配置任务</h2><p>${a.lab}</p>
${a.fields.map(([name,values],i)=>`<label class="field">${i+1}. ${name}<select id="sel${i}" onchange="editLab()"><option value="">请选择配置</option>${values.split('|').map((o,j)=>`<option value="${j}" ${String(j)===v[i]?'selected':''}>${o}</option>`).join('')}</select><small id="err${i}"></small></label>`).join('')}
<div class="actions"><button class="secondary" onclick="delete labVals[lesson];lab()">重置</button>${primary('验证配置','checkLab()','Play')}</div><div id="feedback" aria-live="polite"></div></div>
<details class="guide"><summary>华为云实操指南 · 4 步</summary><p>以下为真实控制台操作指引。使用隔离测试环境，先核对区域、权限与计费，完成后释放资源。</p>${a.guide.map((s,i)=>'<p><b>'+pad(i+1)+'</b> '+s+'</p>').join('')}${link(a.refs[0])}</details><div class="actions end">${primary('进入随堂练习','go(lesson,2)')}</div>`}
function editLab(){labVals[lesson]=[0,1,2].map(i=>$('sel'+i).value);$('feedback').innerHTML='';for(let i=0;i<3;i++)$('err'+i).textContent=''}
function checkLab(){editLab();let ok=true;l().fields.forEach((f,i)=>{if(labVals[lesson][i]!==String(f[2])){ok=false;$('err'+i).textContent=f[3]}});
if(ok){data.labs[lesson]=true;save()}
$('feedback').innerHTML=`<div class="hint ${ok?'success':'bad'}">${ic(ok?'CircleCheck':'CircleAlert')}<div><b>${ok?'验证通过':'配置未通过'}</b><p>${ok?l().success:'请根据各项下方的提示调整配置，再验证一次。'}</p></div></div>`;$('feedback').scrollIntoView({block:'nearest'})}
const allQ=lessons.flatMap((a,i)=>a.quiz.map((q,j)=>({q,i,id:i+'-'+j}))),allC=lessons.flatMap((a,i)=>a.cards.map((q,j)=>({q,i,id:i+'-'+j})));
const meter=(n,all)=>`<div class="bar"><b style="width:${n*100/all}%"></b></div>`;
function startReview(type){screen='lesson';tab=3;mode=type;deck=type==='due'?dueCards():allC.filter(c=>type==='mixed'?chapterOf(c.i)===chapterOf(lesson):c.i===lesson);reviewed=0;flipped=false;render()}
const intervals=[1,3,7,14,30,60];
function review(){let c=deck[reviewed],cont=$('content');
if(!c){let next=Object.values(data.reviews).sort((a,b)=>a.due-b.due)[0];
cont.innerHTML=`<div class="box"><div class="kicker">${ic('CheckCheck')}间隔复习</div><h2>${reviewed?'已复习 '+reviewed+' 张卡片':'暂时没有到期的卡片'}</h2><p>${next?'全部课程最近一次复习时间为 '+new Date(next.due).toLocaleString('zh-CN',{hour12:false})+'。':'先学习本课卡片，评分后就会自动安排下次复习。'}</p><div class="actions"><button class="secondary" onclick="startReview('mixed')">复习全章</button>${!mode&&list.indexOf(lesson)<list.length-1?primary('下一课','go(list[list.indexOf(lesson)+1],0)'):primary('查看学习记录','plan()')}</div></div>`;return}
let lv=data.reviews[c.id]?.level||0;
cont.innerHTML=`<div class="box"><div class="kicker">${ic('Layers')} ${lessons[c.i].title}<span>${reviewed+1} / ${deck.length}</span></div>${meter(reviewed+1,deck.length)}
<button class="flash ${flipped?'turned':''}" onclick="flipped=!flipped;review()"><small>${flipped?'参考答案':'先回忆，再翻面'}</small><strong>${c.q[flipped?1:0]}</strong><span>${ic('RotateCw',16)}${flipped?'查看问题':'点击翻看答案'}</span></button>
${flipped?`<p>根据回忆情况选择下次复习时间</p><div class="ratings">${['忘记','困难','记得','轻松'].map((s,i)=>`<button onclick="rate(${i})">${s}<small>${i===0?'10 分钟':intervals[Math.min(5,Math.max(0,lv+i-2))]+' 天'}</small></button>`).join('')}</div>`:'<p class="muted">试着用自己的话解释，再对照答案找出遗漏。</p>'}</div>`}
function rate(i){if(!flipped)return;let c=deck[reviewed],lv=data.reviews[c.id]?.level||0,idx=Math.min(5,Math.max(0,lv+i-2));data.reviews[c.id]={rated:true,level:i<=1?idx:Math.min(5,idx+1),due:Date.now()+(i===0?600000:intervals[idx]*86400000)};reviewed++;flipped=false;save();side();review();window.scrollTo(0,0)}
function modal(title,body,cls=''){$('overlay').innerHTML=`<div class="mask" onclick="if(event.target===this)closeModal()"><section class="modal ${cls}" role="dialog" aria-modal="true"><div class="mtitle"><h2>${title}</h2><button class="quiet" aria-label="关闭" onclick="closeModal()">${ic('X',21)}</button></div>${body}</section></div>`;document.body.classList.add('locked')}
function closeModal(){$('overlay').innerHTML='';document.body.classList.remove('locked');if(inPreview){inPreview=false;stale=false;data={...data,...read()};lesson=data.lesson;tab=data.tab;screen==='ai'?ai.refresh():home()}}
function preview(){if(phone)return;stopFlow();save();stopAnim();if($('play'))paintAnim();inPreview=true;modal('iPhone 预览',`<div class="device"><div class="island"></div><iframe title="手机界面" src="${esc(location.href.split('?')[0].split('#')[0])}?phone=1&paused=${paused?1:0}${screen==='ai'?'#ai':''}"></iframe><div class="homeLine"></div></div>`,'deviceWrap')}
function savedList(){modal('我的收藏',lessons.map((a,i)=>data.saved[i]?`<button class="saved" onclick="closeModal();go(${i},0)">${pad(i+1)} · ${a.title} ${ic('ChevronRight')}</button>`:'').join('')||'<p>在课程标题旁点「收藏」，就能在这里快速打开。</p>')}
let selectedText='';
document.addEventListener('selectionchange',()=>{let sel=getSelection();if(sel?.toString().trim()&&$('content')?.contains(sel.anchorNode))selectedText=sel.toString().slice(0,1200)});
function notes(){let i=screen==='paper'?idx[byId(session.ids[session.pos]).topic]:tab===3?deck[reviewed]?.i:lesson;i=i??lesson;
let pre=selectedText||((screen==='paper'&&!session.exam)?byId(session.ids[session.pos]).stem:tab===3&&deck[reviewed]?deck[reviewed].q[0]:'');selectedText='';
modal('我的笔记',`<small>第 ${pad(chapterOf(i)+1)} 章 · ${lessons[i].title}</small><textarea id="note" maxlength="6000" placeholder="记录想法，或先选中讲义文字再打开笔记…">${esc(pre)}</textarea><div class="actions"><button class="secondary" onclick="exportNotes()" ${data.notes.length?'':'disabled'}>${ic('Download',16)}Markdown</button>${primary('保存笔记','addNote('+i+')','Save')}</div>
${data.notes.map((n,j)=>`<div class="note"><button class="quiet" aria-label="删除" onclick="if(confirm('删除这条笔记？')){data.notes.splice(${j},1);save();notes()}">${ic('Trash2',16)}</button><button class="textLink" onclick="closeModal();go(${n.i},0)">${lessons[n.i].title} ↗</button> <small>${n.date}</small><p>${esc(n.text)}</p></div>`).join('')}`)}
function addNote(i){let text=$('note').value.trim();if(!text)return notify('先输入笔记内容');data.notes.unshift({i,text,date:day()});save();notes();$('note').value='';notify('已保存在本机')}
function exportNotes(){let href=URL.createObjectURL(new Blob(['# 云架构学习笔记\n\n'+data.notes.map(n=>'## '+lessons[n.i].title+' · '+n.date+'\n\n'+n.text).join('\n\n')],{type:'text/markdown;charset=utf-8'}));let a=document.createElement('a');a.href=href;a.download='云架构学习笔记.md';a.click();setTimeout(()=>URL.revokeObjectURL(href),8000)}
function plan(){let days=Math.round((Date.parse(data.exam)-Date.parse(day()))/86400000);let week=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-6+i);return [day(d),Math.floor((data.times[day(d)]||0)/60)]});
modal('学习记录',`<p>距离目标考试日还有 <b>${Math.max(days,0)}</b> 天 · 已学完 ${total()} / 66 课</p>
<p>实操通过 ${Object.keys(data.labs).length} / 66 · 已练习 ${Object.keys(data.work).length} / 705 题</p>
<h3>近七天 · ${week.reduce((a,b)=>a+b[1],0)} 分钟</h3><div class="week">${week.map(([date,m])=>`<div>${m}<b style="height:${Math.max(2,Math.min(80,m/data.goal*80))}px"></b>${date.slice(5)}</div>`).join('')}</div>
<label class="field">目标考试日<input id="exam" type="date" value="${data.exam}"></label><label class="field">每日目标（分钟）<input type="number" min="5" max="720" id="goal" value="${data.goal}"></label>
<p class="muted">学习记录保存在当前浏览器。切到后台或连续 3 分钟无操作时，计时自动暂停。</p>${primary('保存目标','savePlan()','Check')}`)}
function savePlan(){if(!$('exam').value||!$('goal').value||!$('goal').checkValidity())return notify('请填写日期和 5 至 720 的整数分钟数');data.exam=$('exam').value;data.goal=+$('goal').value;save();side();closeModal();if(screen==='home')home();notify('目标已保存')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('overlay').innerHTML)closeModal();else if(document.body.classList.contains('large'))expandGraph();else document.body.classList.remove('drawer')}});
reviewMigration();if(!localStorageSafe())lesson=list[0];function localStorageSafe(){try{return localStorage.getItem(key)||localStorage.getItem('cm-study-05-v1')}catch{return false}}
home();tick();
if(location.hash==='#ai')ai.show(0);
if(/^#q[0-9]{1,3}$/.test(location.hash))showReason(Number(location.hash.slice(2)));
function dueCards(){return allC.filter(({id})=>data.reviews[id]?.due<=Date.now())}
