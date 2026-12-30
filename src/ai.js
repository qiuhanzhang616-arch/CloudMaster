const ai=(()=>{
 const {tracks:T,stories:S,asOf}=aiLibrary;
 const names=['华为云码道','智果 AgentArts','智能数据湖'],en=['CodeArts Agent','AgentArts','AI DataLake'],kinds=['AI 编程','智能体平台','数据基础设施'];
 const descriptor=['用边界测试验证 AI 生成的代码。','从工具调用到评估上线。','在一个湖里分析订单、图片与实时事件。'];
 const nav=[['首页','LayoutGrid'],['产品课','BookOpen'],['友商对比','ArrowRightLeft'],['大会洞察','Globe2'],['实操','FlaskConical'],['测验','ClipboardCheck']];
 const units=T.flatMap((t,i)=>t.lessons.map((l,j)=>({...l,i,j,id:i+'-'+j,track:t})));
 const library={}, allKeys=[];
 for(const u of units)u.keys=u.quiz.map((q,n)=>{const id=u.id+'-'+n;library[id]={...q,u};allKeys.push(id);return id})
 const eventKeys=S.map((s,j)=>{const id='s'+j;library[id]={...s.quiz,story:s};allKeys.push(id);return id})
 const comparisons=units.flatMap(u=>u.compare.map(item=>({u,item})));
 const memory=()=>data.aiSpace??={read:{},compare:{},steps:{},answers:{},notes:{},done:{},sessions:{},history:[],stars:{},last:'0-0'};
 const current=()=>units.find(u=>u.id===memory().last)||units[0];
 const source=(label,url)=>`<a class="axLink" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)}${ic('ArrowUpRight',15)}</a>`;
 const cite=(u,k)=>source(...u.track.sources[k]);
 const ref=(u,k)=>`<div class="axRef">${cite(u,k)}</div>`;
 const count=(ary)=>ary.filter(x=>memory().answers[x]).length;
 const wrong=()=>allKeys.filter(k=>memory().answers[k]?.ok===false);
 const checkCount=u=>u.lab.steps.filter((_,i)=>memory().steps[u.id+'-'+i]).length;
 function progressOf(u){let d=memory();return 25*(Number(!!d.read[u.id])+Number(!!d.compare[u.id])+checkCount(u)/u.lab.steps.length+count(u.keys)/u.keys.length)}
 const average=l=>Math.floor(l.reduce((n,u)=>n+progressOf(u),0)*10/l.length)/10;
 const subset=i=>units.filter(u=>u.i===i);
 const title=(s,lead='')=>`<h1>${s}</h1>${lead?'<p class="axLead">'+lead+'</p>':''}`;
 const act=(label,fn,icon='ChevronRight',cls='axBtn')=>`<button class="${cls}" onclick="${fn}">${label}${ic(icon,16)}</button>`;
 const back=(label,fn)=>`<button class="axBack" onclick="${fn}">${ic('ChevronLeft',16)}${label}</button>`;
 const bar=n=>`<div class="axMeter">${meter(n,100)}<strong>${n}%</strong></div>`;
 const topic=(n,fn,active)=>`<div class="axPills">${n.map((x,i)=>`<button class="${active===i?'selected':''}" onclick="${fn}(${i})">${esc(x)}</button>`).join('')}</div>`
 let scene=0,courseTab=0,selected=-1,vendor='全部',event=0,eventProduct=0,openStory=-1,sandbox=0;
 let activeSet='',lastView=null,noteTitle='';
 function top(){
 $('header').innerHTML=`<div class="brand"><button class="quiet menu" onclick="sideToggle()" aria-label="导航">${ic('Menu',22)}</button>${logo}CloudMaster</div>
 <div class="axSwitch"><button onclick="ai.leave()">${t('HCIE 备考')}</button><button class="on" onclick="ai.show(0)">${aiArt.glyph}${t('AI 专区')}</button></div>
 <div class="tools"><button class="time" onclick="togglePause()">${ic('Timer',17)}<span id="clock"></span>${ic(paused?'Play':'Pause',13)}</button><button class="phoneBtn axPhone" onclick="preview()">${ic('Smartphone',17)}${t('手机预览')}</button>
 <button onclick="ai.notes()" aria-label="${t('AI 笔记')}">${ic('NotebookPen')}<span>${t('AI 笔记')}</span></button>${langBtn()}</div>`
 clock()
 }
 function sideBar(){
 $('side').innerHTML=`<div class="axSideHead">${aiArt.glyph} AI 专区</div>
 ${nav.map(([n,g],i)=>`<button class="row ${scene===i?'selected':''}" onclick="ai.show(${i})">${ic(g)}${['学习概览','产品课程','友商对比','大会洞察','实操实验室','测验与复习'][i]}</button>`).join('')}
 <div class="axSideGroup"><small>学习路径</small>${T.map((t,i)=>`<button class="row" onclick="ai.course(${i})"><span class="axDot a${i}"></span>${i===0?'码道':en[i]}<small>${average(subset(i))}%</small></button>`).join('')}</div>
 <button class="row" onclick="ai.notes()">${ic('NotebookPen')}AI 笔记<small>${Object.values(memory().notes).filter(Boolean).length}</small></button>
 <button class="axExit" onclick="ai.leave()">${ic('ArrowLeft',17)} 返回 HCIE 备考</button>`
 $('mobile').innerHTML=nav.map(([n,g],i)=>`<button onclick="ai.show(${i})" class="${scene===i?'on':''}">${ic(g,20)}${['专区','课程','对比','洞察','实操','测验'][i]}</button>`).join('')
 }
 function setZone(active){
 const target=active?'#ai':'';
 if(location.hash===target)return;
 try{window.history.replaceState(null,'',location.href.split('#')[0]+target)}
 catch{location.replace(target||'#')}
 }
 function enter(index,html,refresh,keep=false){
 setZone(true)
 const y=window.scrollY;lastView=refresh;screen='ai';scene=index;stopFlow();stopAnim();
 document.body.classList.remove('paper','drawer','home','fold','large');document.body.classList.add('aiMode');
 top();sideBar();$('main').innerHTML=`<div class="page ax"><div class="axMobile">${back('HCIE 备考','ai.leave()')}<button onclick="ai.show(0)">${aiArt.glyph} AI 专区</button></div>${html}</div>`;
 save();window.scrollTo(0,keep?y:0);
 }
 function leave(){setZone(false);document.body.classList.remove('aiMode','drawer');home()}
 function show(n){if(n===3)eventProduct=0;[overview,()=>course(current().i),()=>catalog(0),()=>news(0),()=>lab(sandbox),tests][n]()}
 function refresh(){(lastView||overview)()}
 function pending(){
 const d=memory(),set=d.lastSet||'u'+d.last;
 return d.sessions[set]&&(set!=='wrong'||wrong().length)?set:null
 }
 function resumeAI(){
 const set=pending();if(set)return take(set);
 const d=memory(),start=current();
 const u=progressOf(start)<100?start:units.find(a=>progressOf(a)<100);
 if(!u)return tests();
 learn(u.id,!d.read[u.id]?0:!d.compare[u.id]?1:checkCount(u)<u.lab.steps.length?2:3)
 }
 function overview(){
 let d=memory(),u=current(),highlight=[0,4,7];
 enter(0,`<section class="axHero">${aiArt.banner()}<div><small>华为云  /  架构师进阶</small><h1>AI 专区</h1>
 <p><span>${T.length} 条产品路径 · ${units.length} 节课</span><span>${allKeys.length} 道原创题</span></p>
 ${act(pending()?'继续答题':average(units)===100?'进入测验':average(units)||u.id!=='0-0'?'继续学习':'从码道开始','ai.resumeAI()','ArrowRight','axWhite')}
 </div></section>
 <div class="axHeading"><h2>产品学习路径</h2><button class="axMuted" onclick="ai.about()">总进度 ${average(units)}% ${ic('CircleHelp',15)}</button></div>
 <div class="axTiles">${T.map((t,i)=>{
 let us=subset(i);
 return `<button class="axTile a${i}" onclick="ai.course(${i})">
 <div class="tileTop"><span>${kinds[i]}</span>${aiArt.tile(i)}</div>
 <div class="tileData"><h3>${names[i]}</h3><small>${en[i]}</small><p>${descriptor[i]}</p>${bar(average(us))}
 <div class="tileNums">${us.length} 节课 · ${us.flatMap(u=>u.keys).length} 道题 · ${us.length} 个实操 ${ic('ArrowRight',16)}</div></div></button>`}).join('')}</div>
 <div class="axHeading"><h2>大会与产品洞察</h2><button class="textLink" onclick="ai.show(3)">全部 ${S.length} 篇 ${ic('ArrowRight',15)}</button></div>
 <div class="axList">${highlight.map(n=>storyRow(n)).join('')}</div>
 <div class="axHeading"><h2>跨云选型</h2>${act('查看 '+comparisons.length+' 组对比','ai.show(2)','ArrowRight','textLink')}</div>
 <div class="axList">${T.map((_,i)=>`<button class="axSelect" onclick="ai.catalog(${i+1})"><b>${['代码生成后，谁能证明修改符合要求？','从智能体原型到上线，要验收哪些边界？','数据到达、作业完成和报表可见相差多久？'][i]}</b>${ic('ChevronRight',17)}</button>`).join('')}</div>
 <p class="axFooter">资料核对至 ${asOf}。AI 专区独立记录学习进度，题目依据公开资料编写，不计入 HCIE 模考成绩。</p>`,overview)
 }
 function about(){modal('AI 专区进度','<p>每课的讲义、对比、实操和随堂练习各占 25%。讲义和对比由你确认完成，实操按已验证的步骤，练习按已提交的题目计算。</p><p>产品测验和大会洞察独立记录成绩。所有记录只保存在本机。外部资料需要联网，实验室内的模拟不创建云资源。</p>')}
 function productLinks(t){return `<div class="axSources">${source(t.entry,t.console)}${source('产品文档',t.doc)}</div>`}
 function course(i){noteTitle=names[i]+' · 路径笔记';
 const t=T[i],ary=subset(i);let first=ary.find(u=>progressOf(u)<100)||ary[0];
 enter(1,`${topic(names,'ai.course',i)}
 <section class="axProduct a${i}">${aiArt.tile(i)}<div>${title(esc(t.name),esc(t.intro))}${productLinks(t)}</div></section>
 <div class="axHeading"><h2>课程目录</h2>${act('产品测验',"ai.take('t"+i+"')",'ClipboardCheck','axBtn')}</div>
 <div class="axList">${ary.map(u=>`<section class="axUnit a${i}">
 <button onclick="ai.learn('${u.id}',0)"><span class="axN">${pad(u.j+1)}</span><span><b>${esc(u.title)}</b><p>${esc(u.lead)}</p><small>${u.minutes} 分钟 · ${u.compare.length} 组对比 · ${u.keys.length} 道练习</small></span>${ic('ChevronRight')}</button>
 ${bar(average([u]))}<div class="axMini">${['讲义','友商对比','实操 '+checkCount(u)+'/'+u.lab.steps.length,'练习 '+count(u.keys)+'/'+u.keys.length].map((s,k)=>`<button onclick="ai.learn('${u.id}',${k})">${ic(['BookOpen','ArrowRightLeft','FlaskConical','SquarePen'][k],15)}${s}</button>`).join('')}</div></section>`).join('')}</div>
 <div class="axActions">${act('进入实操实验室','ai.lab('+i+')','FlaskConical','secondary')}${act('继续本路径',`ai.learn('${first.id}',0)`)}</div>`,()=>course(i))
 }
 function learn(key,k=0,keep=false){
 const u=units.find(a=>a.id===key);noteTitle=u.title;memory().last=key;courseTab=k;if(k===3)return take('u'+key);
 const t=u.track,d=memory();
 const topLine=`${back(names[u.i]+' · 课程目录','ai.course('+u.i+')')}${title(esc(u.title),esc(u.lead))}${productLinks(t)}
 <div class="axSections">${['知识讲解','友商对比','动手实操','随堂练习'].map((s,j)=>`<button class="${j===k?'on':''}" onclick="ai.learn('${key}',${j})">${s}</button>`).join('')}</div>`
 const read=()=>`<div class="axSequence">${u.flow.map((n,i)=>`<button class="${i===0?'hot':''}" onclick="ai.stage(${i})"><span>${pad(i+1)}</span>${esc(n)}</button>`).join('')}</div>
 <div class="axText">${u.body.map(([h,p,s],i)=>`<section id="read${i}"><h2><small>${pad(i+1)}</small>${esc(h)}</h2><p>${esc(p)}</p>${ref(u,s)}</section>`).join('')}</div>
 <div class="axCall"><b>用自己的话回答</b><p>${esc(u.lead)}</p><button class="textLink" onclick="ai.notes()">${ic('PenLine',16)}写下思路</button></div>
 ${related(u.i)}
 <div class="axActions">${act('下一课',`ai.next('${key}')`,'ArrowRight','secondary')}${act(d.read[key]?'已读 · 看对比':'读完，进入对比',"ai.complete(0)")}</div>`
 const compare=()=>`<p class="axInfo">产品行为附官方来源。选型建议是对当前场景的分析，请在目标地域和版本实测。</p>
 ${u.compare.map(item=>pair({u,item})).join('')}${related(u.i)}
 <div class="axActions">${act('看全部对比','ai.catalog('+(u.i+1)+')','ArrowRightLeft','secondary')}${act(d.compare[key]?'已读 · 去实操':'完成对比，去实操','ai.complete(1)')}</div>`
 const labguide=()=>`<section class="axGuide"><small>华为云实操 · ${checkCount(u)} / ${u.lab.steps.length} 步已核对</small><h2>${esc(u.lab.title)}</h2><p>${esc(u.lab.goal)}</p>
 <div class="axWarn">${ic('Info',17)}<span>请使用隔离的测试资源，先查权限和费用。以下操作由你在产品内执行，勾选只记录个人验收结果。</span></div>
 <section class="axMats"><h3>练习素材</h3><p>点击文件名预览，可复制或保存到新的练习目录。样本均为虚构数据。</p>
${aiLibrary.materials[u.i][u.j].map(([n],m)=>act(esc(n),'ai.sample('+m+')','Download','secondary')).join('')}</section>
 ${u.lab.steps.map(([h,p,v],i)=>`<section class="axCheck"><label><input type="checkbox" ${d.steps[key+'-'+i]?'checked':''} onchange="ai.verify(${i},this.checked)"><b>${pad(i+1)}　${esc(h)}</b></label><p>${esc(p)}</p><div><b>如何验收</b>　${esc(v)}</div></section>`).join('')}
 <div class="axCall"><b>清理与费用</b><p>${esc(u.lab.cleanup)}</p></div>${ref(u,u.lab.source)}</section>
 <div class="axActions">${act('本地模拟','ai.lab('+u.i+')','FlaskConical','secondary')}${act('开始练习',`ai.take('u${key}')`)}</div>`
 enter(1,topLine+[read,compare,labguide][k](),()=>learn(key,k),keep)
 }
 function next(key){let u=units[units.findIndex(a=>a.id===key)+1];if(u)learn(u.id);else tests()}
 function stage(i){
 let block=$('read'+i);if(!block)return;document.querySelectorAll('.axSequence button').forEach((el,n)=>el.classList.toggle('hot',n===i));block.scrollIntoView({block:'start',behavior:'smooth'})
 }
 function complete(k){memory()[k?'compare':'read'][current().id]=true;learn(current().id,k+1)}

 function sample(m){
 const u=current(),[name,txt]=aiLibrary.materials[u.i][u.j][m];
 modal(name,'<textarea readonly spellcheck="false" id="sampleText"></textarea><div class="axActions"><button class="secondary" id="sampleCopy">复制内容</button><button class="axBtn" id="sampleFile">保存文件</button></div><p id="sampleHint" aria-live="polite">阅读器若不支持下载，可以长按文本复制。</p>','briefModal')
 const el=$('sampleText');el.value=txt;
 $('sampleCopy').onclick=async()=>{el.focus();el.select();el.setSelectionRange(0,el.value.length);try{await navigator.clipboard.writeText(txt);$('sampleHint').textContent='已复制。'}catch{$('sampleHint').textContent='已选中全文，请使用系统复制。'}}
 $('sampleFile').onclick=()=>{const a=document.createElement('a'),url=URL.createObjectURL(new Blob([name.endsWith('.csv')?'\uFEFF':'',txt],{type:'text/plain;charset=utf-8'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),8000)}
 }
 function verify(i,b){memory().steps[current().id+'-'+i]=b;save();sideBar();$('main').querySelector('.axGuide small').textContent='华为云实操 · '+checkCount(current())+' / '+current().lab.steps.length+' 步已核对'}
 function pair({u,item:[dim,hw,vs,other,advice,hRef,vRef]},fromCatalog=false){
 return `<section class="axPair a${u.i}">${fromCatalog?`<button class="textLink" onclick="ai.learn('${u.id}',1)">${names[u.i]} · ${esc(u.title)} ${ic('ArrowUpRight',14)}</button>`:''}
 <h3>${esc(dim)}</h3><div class="axVs"><div><b>${u.i===0?'华为云码道':'华为云 · '+esc(names[u.i])}</b><p>${esc(hw)}</p>${ref(u,hRef)}</div><div><b>${esc(vs)}</b><p>${esc(other)}</p>${ref(u,vRef)}</div></div>
 <div class="axPick"><strong>选型建议</strong>${esc(advice)}</div></section>`
 }
 const vsets={'AWS':/amazon|aws|kiro|bedrock|sagemaker|lambda|athena|亚马逊|s3\b/i,'阿里云':/阿里|百炼|qoder|灵码|model studio|aliyun|alibaba|千问/i,'Google Cloud':/google|gemini|vertex|bigquery|谷歌|gcp/i,'微软 / GitHub':/github|microsoft|copilot|微软|azure/i,'Databricks':/databricks/i};
 function groups(rec){let s=rec.item[2]+' '+rec.u.track.sources[rec.item[6]][1];let a=Object.keys(vsets).filter(k=>vsets[k].test(s));return a.length?a:['其他']}
 function catalog(n){selected=n-1;vendor='全部';enter(2,title('友商对比','以相同业务约束比产品行为，核对厂商文档，再决定要测什么。')+topic(['全部',...names],'ai.catalog',n)+`<div id="axBriefs"></div><div class="axSearch"><select id="axVendor" aria-label="筛选厂商" onchange="ai.filter()"><option>全部</option>${[...new Set(comparisons.filter(r=>selected===-1||r.u.i===selected).flatMap(groups))].map(v=>'<option>'+v+'</option>').join('')}</select><input type="search" id="axFind" oninput="ai.filter()" placeholder="搜索产品、场景或技术"></div><div id="axMatches"></div>`,()=>catalog(n));filter()}
 function filter(){
 vendor=$('axVendor').value;let query=$('axFind').value.trim().toLowerCase();
 showBriefs(query);let rows=comparisons.filter(r=>(selected===-1||r.u.i===selected)&&(vendor==='全部'||groups(r).includes(vendor))&&[...r.item.slice(0,5),r.u.title,...groups(r)].join(' ').toLowerCase().includes(query));
 $('axMatches').innerHTML=`<p class="axInfo">共 ${rows.length} 组 · ${rows.length?'点击每列下方的来源，查看适用范围和版本限制。':'试试更换关键词或厂商。'}</p>`+rows.map(r=>pair(r,true)).join('')
 }
 function showBriefs(query){
 const rows=aiLibrary.briefs.filter(b=>(selected<0||b.track===selected)&&(vendor==='全部'||vsets[vendor]?.test(b.name))&&[b.name,b.scene,b.insight].join(' ').toLowerCase().includes(query))
 $('axBriefs').innerHTML=(rows.length?'<h3>友商产品洞察</h3><div class="axBriefs">'+rows.map(b=>'<button onclick="ai.brief('+aiLibrary.briefs.indexOf(b)+')"><strong>'+esc(b.name)+'</strong><small>'+esc(b.scene)+'</small></button>').join('')+'</div>':'')+'<h3>逐项对比</h3>'
 }
 function brief(i){
 const b=aiLibrary.briefs[i],t=T[b.track]
 modal(b.name,'<h3>'+esc(b.scene)+'</h3><p>'+esc(b.insight)+'</p><div class="axCall"><b>怎么对照测试</b><p>'+esc(b.trial)+'</p></div><h3>验收证据</h3><p>'+esc(b.evidence)+'</p><div class="axDocs">'+b.refs.map(k=>source(...t.sources[k])).join('')+'</div><div class="axActions">'+act('回到对比','closeModal()','ArrowLeft','secondary')+act('学习'+names[b.track],'closeModal();ai.course('+b.track+')')+'</div>','briefModal')
 }
 function related(i){
 let links=S.map((s,n)=>s.topic===T[i].id?storyRow(n):'').filter(Boolean);
 return '<div class="axHeading"><h2>关联大会洞察</h2></div><div class="axList">'+links.join('')+'</div>'
 }
 function storyRow(n){
 let s=S[n];return `<button class="axStory" onclick="ai.story(${n})"><span class="confStamp c${n<3?0:n<6?1:2}">${n<3?'AWS':n<6?'云栖':'GCP'}</span><span><small>${s.date} · ${s.event} · ${s.status}</small><b>${s.title}</b><small>${s.product}</small></span>${memory().stars[n]?ic('Bookmark',16):''}${ic('ChevronRight',17)}</button>`
 }
 function news(n){event=n;showNews()}
 function newsFilter(n){eventProduct=n;showNews()}
 function showNews(){openStory=-1;
 const events=['全部','AWS re:Invent','阿里云栖大会','Google Cloud Next','收藏'];
 const items=S.map((s,n)=>(!event||(event===4?memory().stars[n]:s.event===events[event]))&&(!eventProduct||s.topic===T[eventProduct-1].id)?storyRow(n):'').join('')
 enter(3,title('大会与产品洞察','2026 年专题 · 资料核对至 '+asOf+'。标注的是大会披露时的状态，计划、预览与正式商用需分别核实。')+
 topic(events,'ai.news',event)+topic(['全部方向',...kinds],'ai.newsFilter',eventProduct)+
 '<div class="axList">'+(items||'<p class="axInfo">当前筛选下暂无文章。打开洞察后可收藏。</p>')+'</div><div class="axActions">'+act('大会专题测验',"ai.take('summits')",'ClipboardCheck')+'</div>',showNews)
 }
 function story(n,keep=false){
 let s=S[n],i=T.findIndex(t=>t.id===s.topic);openStory=n;
 enter(3,back('大会洞察','ai.showNews()')+`<div class="axHeading"><small>${s.event} · ${s.date}</small>${act(memory().stars[n]?'已收藏':'收藏','ai.star()','Bookmark','textLink')}</div>
 ${title(s.title,s.product+'　/　'+s.status)}
 <div class="axArticle"><section><h2>大会披露</h2><p>${s.fact}</p>${source(s.label,s.url)}</section><section><h2>与华为云对照</h2><p>${s.meaning}</p>${source(T[i].name+' · 官方文档',T[i].doc)}</section>
 <div class="axCall"><b>怎么验证</b><p>${s.trial}</p></div></div>
 <div class="axActions">${act('同类产品对比','ai.catalog('+(i+1)+')','ArrowRightLeft','secondary')}${act('做一道题',"ai.take('s"+n+"')")}</div>`,()=>story(n),keep)
 }
 function star(){memory().stars[openStory]=!memory().stars[openStory];story(openStory,true)}
 function lab(i){
 sandbox=i;let r=labsAI[i],use=memory().choices?.[i];
 enter(4,title('实操实验室','以下三个案例仅在本机计算，数据均为练习样例。每节课另有配套的产品实操指南。')+topic(names,'ai.lab',i)+
 `<div class="axSim"><small>本地模拟 · ${memory().done[i]?'已通过':'待验证'}</small><h2>${r.title}</h2><p>${r.task}</p>
 <div class="axFieldSet">${r.fields.map(([label,...options],j)=>`<label>${label}<select id="axParam${j}" onchange="ai.clearRun()">${options.map((s,n)=>`<option value="${n}" ${use?.[j]===n?'selected':''}>${s}</option>`).join('')}</select></label>`).join('')}</div>
 <div class="axActions">${act('重置参数','ai.resetRun()','RotateCcw','secondary')}${act('运行模拟','ai.run()','Play')}</div><div id="axLogs" aria-live="polite"></div>
 <div class="axRef">${source(r.ref,r.url)}</div></div>
 <div class="axHeading"><h2>产品实操指南</h2></div>
 <div class="axList">${subset(i).map(u=>`<button class="axSelect" onclick="ai.learn('${u.id}',2)"><span>${esc(u.lab.title)}</span><small>${checkCount(u)}/${u.lab.steps.length} ${ic('ChevronRight',15)}</small></button>`).join('')}</div>`,()=>lab(i))
 }
 function params(){return labsAI[sandbox].fields.map((_,j)=>+$('axParam'+j).value)}
 function clearRun(){$('axLogs').innerHTML='';(memory().choices??={})[sandbox]=params();delete memory().done[sandbox];document.querySelector('.axSim small').textContent='本地模拟 · 待验证';save()}
 function resetRun(){labsAI[sandbox].fields.forEach((_,j)=>$('axParam'+j).selectedIndex=0);clearRun()}
 function run(){
 clearRun();const sim=labsAI[sandbox],rows=sim.run(params()),ok=rows.every(r=>r[2]!==false);
 memory().done[sandbox]=ok;document.querySelector('.axSim small').textContent='本地模拟 · '+(ok?'已通过':'未通过');save()
 $('axLogs').innerHTML=`<div class="axCall"><b>${ok?'所有检查通过':'仍有检查未通过'}</b>${rows.map(([k,v,s])=>`<div class="axLog ${s===false?'fail':''}">${ic(s===null?'Info':s?'CircleCheck':'CircleAlert',17)}<b>${k}</b><span>${v}</span></div>`).join('')}<p>${sim.lesson}</p></div>`;$('axLogs').scrollIntoView({block:'nearest'})
 }
 function sets(set){
 if(set==='all')return [allKeys.filter(k=>!library[k].story),'三产品综合测验',true];
 if(set==='summits')return [eventKeys,'大会专题测验',true];
 if(set==='wrong')return [wrong(),'错题重练',false];
 if(set.startsWith('u')){let u=units.find(v=>v.id===set.slice(1));return [u.keys,u.title,false]}
 if(set.startsWith('t'))return [subset(+set.slice(1)).flatMap(u=>u.keys),names[+set.slice(1)]+' · 产品测验',true]
 return [[set],library[set].story.product,false]
 }
 function tests(){
 const d=memory();
 enter(5,title('测验与复习','所有题目均为原创场景题。随堂练习可逐题查看解析，产品和大会测验统一交卷。多选题需全部选对。')+
 `<div class="axScore"><div>已练习<strong>${count(allKeys)} / ${allKeys.length}</strong></div><div>待复习<strong>${wrong().length} 题</strong></div><button class="axWhite" onclick="ai.take('wrong')" ${!wrong().length?'disabled':''}>错题重练 ${ic('ArrowRight',16)}</button></div>
 <div class="axList">${['t0','t1','t2','summits','all'].map(k=>{
 const [ids,t]=sets(k),s=d.sessions[k],prev=d.history.find(r=>r.set===k);
 return `<button class="axSelect" onclick="ai.take('${k}')"><span><b>${t}</b><small>${ids.length} 题 · ${prev?'上次答对 '+prev.yes+' / '+prev.n:'未测验'}</small></span><em>${s?'继续':'开始'} ${ic('ChevronRight',17)}</em></button>`}).join('')}</div>
 <div class="axHeading"><h2>最近记录</h2></div>
 <div class="axList">${d.history.slice(0,12).map((a,i)=>`<button class="axSelect" onclick="ai.history(${i})"><span>${esc(a.title)}<small>${a.date} · ${a.n} 题</small></span><em>${a.yes} / ${a.n} ${ic('ChevronRight',17)}</em></button>`).join('')||'<p class="axInfo">完成一轮答题后，这里会保留成绩和逐题解析。</p>'}</div>`,tests)
 }
 const selectedQ=()=>memory().sessions[activeSet];
 function take(set){
 const [ids,caption,isTest]=sets(set);
 let d=memory();
 if(!ids.length){delete d.sessions[set];notify('没有待复习的错题');return tests()}
 if(set==='wrong'&&d.sessions.wrong){
 const prev=d.sessions.wrong;
 const same=prev.ids.length===ids.length&&prev.ids.every(id=>ids.includes(id)&&!prev.graded[id]);
 if(!same){
 const keep=ids.filter(id=>!prev.graded[id]);
 const choice=Object.fromEntries(keep.filter(id=>prev.choice[id]).map(id=>[id,prev.choice[id]]));
 const pos=Math.max(0,ids.indexOf(prev.ids[prev.pos]));
 d.sessions.wrong={set,title:caption,ids,isTest:false,pos,choice,graded:{},flag:prev.flag};
 }
 }
 d.lastSet=activeSet=set;
 d.sessions[set]??={set,title:caption,ids:isTest?shuffle(ids):[...ids],isTest,pos:0,choice:{},graded:{},flag:{}};
 question()
 }
 const equal=(a,b)=>a.length===b.length&&b.every(v=>a.includes(v));
 const abc=ids=>ids.slice().sort().map(i=>'ABCD'[i]).join('、')||'未答';
 function options(q,v,locked){
 return q.options.map((s,i)=>`<button class="opt ${v.includes(i)?'marked':''} ${locked?q.answer.includes(i)?'correct':v.includes(i)?'incorrect':'':''}" ${locked?'disabled':''} aria-pressed="${v.includes(i)}" onclick="ai.pick(${i})"><b>${'ABCD'[i]}</b><span>${esc(s)}</span></button>`).join('')
 }
 function why(q,v){
 const ok=equal(v,q.answer);
 return `<div class="axWhy"><div class="hint ${ok?'success':'bad'}"><div><b>${ok?'回答正确':'需要复习'} · 答案 ${abc(q.answer)}</b><p>你的选择　${abc(v)}</p></div></div>
 <h3>判断依据</h3><p>${esc(q.why)}</p><div class="axDocs"><strong>官方资料</strong>${q.u?q.refs.map(r=>cite(q.u,r)).join(''):source(q.story.label,q.story.url)}</div></div>`
 }
 function qback(x){return x.set[0]==='u'?back('本课讲义',`ai.learn('${x.set.slice(1)}',0)`):x.set[0]==='s'&&x.set!=='summits'?back('回到洞察','ai.story('+x.set.slice(1)+')'):back('测验与复习','ai.tests()')}
 function question(keep=false){
 const x=selectedQ(),id=x.ids[x.pos],q=library[id],v=x.choice[id]||[],graded=!!x.graded[id],last=x.pos===x.ids.length-1;
 const step=last?act(x.isTest?'交卷':'查看结果','ai.confirmFinish()','Check'):act('下一题','ai.move('+(x.pos+1)+')');
 enter(5,`<div class="axQuestion">${qback(x)}<div class="axHeading"><h2>${esc(x.title)}</h2><button class="textLink" onclick="ai.jumpMap()">答题卡</button></div>${meter(x.pos+1,x.ids.length)}
 <div class="box"><div class="kicker">${q.answer.length>1?'多选':'单选'} · ${x.pos+1} / ${x.ids.length}<button class="quiet ${x.flag[id]?'blue':''}" onclick="ai.flag()">${ic('Flag',16)}${x.flag[id]?'已标记':'标记'}</button></div>
 <h2>${esc(q.stem)}</h2>${options(q,v,graded)}
 ${graded?why(q,v):''}
 <div class="axActions"><button class="secondary" onclick="ai.move(${x.pos-1})" ${x.pos?'':'disabled'}>上一题</button>
 ${x.isTest||graded?step:'<button class="axBtn" onclick="ai.grade()" '+(v.length?'':'disabled')+'>提交答案</button>'}</div>
 </div><p class="axInfo">${x.isTest?'本轮会在本机保存，交卷后显示所有答案和来源。':'提交后可查看依据。未完成的练习可从课程中继续。'}</p></div>`,()=>take(x.set),keep)
 }
 function move(n){selectedQ().pos=n;question()}
 function flag(){let s=selectedQ(),id=s.ids[s.pos];s.flag[id]=!s.flag[id];question(true)}
 function jumpMap(){const s=selectedQ();modal('答题卡',`<p>蓝色已选 · 橙框待查</p><div class="answerGrid">${s.ids.map((id,i)=>`<button class="${s.choice[id]?.length?'marked':''} ${s.flag[id]?'flagged':''}" onclick="closeModal();ai.move(${i})">${i+1}</button>`).join('')}</div>${s.isTest?'<div class="axActions"><button onclick="closeModal();ai.confirmFinish()" class="axBtn">交卷</button></div>':''}`)}
 function pick(n){
 const x=selectedQ(),id=x.ids[x.pos],v=x.choice[id]||[];
 if(x.graded[id])return;
 x.choice[id]=library[id].answer.length===1?[n]:v.includes(n)?v.filter(i=>i!==n):[...v,n];question(true)
 }
 function record(x,id){
 let v=x.choice[id]||[];memory().answers[id]={ok:equal(v,library[id].answer),v,date:day()};x.graded[id]=true
 }
 function grade(){
 let s=selectedQ(),id=s.ids[s.pos];if(s.isTest||!s.choice[id]?.length||s.graded[id])return;
 record(s,id);question(true);document.querySelector('.axWhy').scrollIntoView({block:'nearest'})
 }
 function confirmFinish(){
 const x=selectedQ(),miss=x.ids.filter(id=>x.isTest?!x.choice[id]?.length:!x.graded[id]);
 if(!miss.length&&!x.isTest)return finish();
 modal(x.isTest?'提交本轮测验？':'还有未提交的练习',`<p>共 ${x.ids.length} 道题，还有 ${miss.length} 题未完成。${x.isTest?'未答题计错，交卷后可查看解析。':'请先返回未提交的题目。'}</p><div class="axActions"><button class="secondary" onclick="closeModal();ai.move(${miss.length?x.ids.indexOf(miss[0]):x.pos})">返回答题</button>${x.isTest?act('确认交卷','closeModal();ai.finish()','Check'):''}</div>`)
 }
 function finish(){
 let x=selectedQ(),d=memory();if(!x)return;
 if(x.isTest)x.ids.forEach(id=>record(x,id));else if(x.ids.some(id=>!x.graded[id]))return;
 let r={set:x.set,title:x.title,ids:x.ids,choice:x.choice,n:x.ids.length,date:day(),yes:x.ids.filter(id=>equal(x.choice[id]||[],library[id].answer)).length}
 d.history.unshift(r);d.history=d.history.slice(0,24);delete d.sessions[x.set];delete d.lastSet;history(0)
 }
 function history(n){
 const r=memory().history[n];
 enter(5,`${back('测验与复习','ai.tests()')}${title(esc(r.title))}<div class="axScore"><div>答对<strong>${r.yes} / ${r.n}</strong></div><div>正确率<strong>${Math.round(r.yes/r.n*100)}%</strong></div><small>${r.date}</small></div>
 <div class="axActions">${r.set==='wrong'?act('返回测验','ai.tests()','ChevronRight','secondary'):act('再练一轮',`ai.take('${r.set}')`,'RotateCcw','secondary')}${r.set[0]==='u'?act('下一节课',`ai.next('${r.set.slice(1)}')`):act('查看错题本','ai.tests()')}</div>
 <div class="axHeading"><h2>逐题复盘</h2></div>
 ${r.ids.map((id,j)=>{let q=library[id],v=r.choice[id]||[];return `<details class="response"><summary>${equal(v,q.answer)?'✓':'✕'}　${j+1}. ${esc(q.stem)}</summary>${options(q,v,true)}${why(q,v)}${q.u?act('回看本节课',`ai.learn('${q.u.id}',0)`,'ChevronRight','textLink'):act('重读洞察','ai.story('+S.indexOf(q.story)+')','ChevronRight','textLink')}</details>`}).join('')}`,()=>history(n))
 }
 function notes(){
 let d=memory(),name=scene===3&&openStory>=0?S[openStory].title:scene===1?noteTitle:scene===4?labsAI[sandbox].title:'AI 专区随记';
 const value=d.notes[name]??getSelection()?.toString().trim().slice(0,600)??'';
 modal('AI 笔记',`<small>${esc(name)}</small><textarea id="axMemo" placeholder="写下方案、实验结果或待核实问题…">${esc(value)}</textarea>
 <div class="axActions"><button class="secondary" id="axExport">导出 Markdown</button><button id="axSave" class="axBtn">保存笔记</button></div>
 ${Object.entries(d.notes).filter(k=>k[1]).map(([k,v])=>`<div class="note"><b>${esc(k)}</b><p>${esc(v)}</p></div>`).join('')}`)
 $('axSave').onclick=()=>{d.notes[name]=$('axMemo').value.trim();save();closeModal();sideBar();notify('AI 笔记已保存')}
 $('axExport').onclick=()=>{const text=Object.entries({...d.notes,[name]:$('axMemo').value}).filter(k=>k[1]).map(([k,v])=>'## '+k+'\n\n'+v).join('\n\n');if(!text)return notify('请先写下笔记');const url=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='AI 专区笔记.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),6000)}
 }
 return {show,resumeAI,leave,refresh,top,sideBar,about,course,learn,stage,complete,verify,sample,next,catalog,filter,brief,news,newsFilter,showNews,story,star,lab,run,resetRun,clearRun,tests,take,pick,flag,move,grade,jumpMap,confirmFinish,finish,history,notes}
})();
