const idx={},list=[],oldNet=['ip','peer','sg','pub','priv','elb'];
for(const [ch,[name,codes]] of chapters.entries()){
 for(const code of codes){
 const [,title,product,lead,reason,caseText,task,ask,...choices]=syllabus.find(t=>t[0]===code);
 let i=oldNet.indexOf(code);
 if(i<0){i=lessons.length;lessons.push({title,lead,quiz:[],time:18,cards:[[lead,reason],[ask,choices[0]+'。'+caseText]]})}
 let section=lessons[i];idx[code]=i;list.push(i);
 Object.assign(section,{code,ch,product:product.split(' '),reason,caseText,task,ask,choices,ids:BANK.filter(q=>q.topic===code).map(q=>q.id)});
 if(i<6)section.cards.push([ask,choices[0]+'。'+caseText]);
 }
}
const chapterOf=i=>lessons[i].ch, kids=c=>chapters[c][1].map(k=>idx[k]),idsOf=c=>kids(c).flatMap(i=>lessons[i].ids),byId=id=>BANK[id-1];
const titles=['架构基础','产品原理','架构设计','迁移实施','云上应用','行业实践'];
function group(c){return c<3?0:c<8?1:c<11?2:c<13?3:c<18?4:5}
let scope=-1,searchText='',screen='home',selectedChapter=0;
function stepsOf(i){
 const a=lessons[i],ids=a.ids;
 return [Number(!!data.done[i]),Number(!!data.labs[i]),ids.filter(id=>data.work[id]).length/ids.length,a.cards.filter((_,j)=>data.reviews[i+'-'+j]?.rated).length/a.cards.length]
}
const pct=v=>Math.floor(v*100+1e-6),scoreOf=i=>stepsOf(i).reduce((s,v)=>s+v,0)/4;
function progress(ary){const value=ary.reduce((s,i)=>s+scoreOf(i),0)/ary.length;return Math.floor(value*1000+1e-7)/10}
const passed=c=>!!data.history[c]?.some(a=>a.score>=80),finished=c=>progress(kids(c))===100&&passed(c);
function nextStep(i){return Math.max(0,stepsOf(i).findIndex(a=>a<1))}
function resume(){let i=scoreOf(lesson)<1?lesson:list.find(i=>scoreOf(i)<1);if(i==null)return openChapter(chapterOf(lesson));go(i,nextStep(i))}
function paintTop(){stopFlow();flowPos=0;
 header();document.body.classList.toggle('home',screen==='home');document.body.classList.remove('large','drawer','fold');stopAnim();window.scrollTo(0,0)
}
function stats(){return `<button class="goal" onclick="plan()"><div>${ic('Target',17)}${t('今日学习')}<span>${ic('ChevronRight',16)}</span></div><div><b id="daily">0</b> / ${data.goal} ${t('分钟')}</div><div class="bar"><b id="track"></b></div>${hills}</button>`}
function toolsList(){return `<div class="shortcuts"><small>${t('我的学习')}</small>
<button onclick="home()">${ic('LayoutGrid')}${t('学习面板')}</button>
<button onclick="reviewIndex()">${ic("ListChecks")}${t('答案复核')}<small>${Object.keys(changes).length} 处修订</small></button>
<button onclick="bankSearch()">${ic('ListChecks')}${t('题库索引')}<small>705</small></button>
<button onclick="wrongSet()">${ic('BookMarked')}${t('错题本')}<small>${wrongIds().length}</small></button>
<button onclick="startReview('due')">${ic('Layers')}${t('到期复习')}<small>${dueCards().length}</small></button>
<button onclick="savedList()">${ic('Bookmark')}${t('我的收藏')}<small>${Object.values(data.saved).filter(Boolean).length}</small></button>
<button onclick="plan()">${ic('CalendarDays')}${t('学习记录')}</button></div>`}
function side(){if(screen==='ai')return ai.sideBar();
 const c=chapterOf(lesson),ary=kids(c);
 $('side').innerHTML=(screen==='home'?`<div class="shead"><strong>${t('课程导航')}</strong><button class="quiet" onclick="sideToggle()">${ic('PanelLeftClose')}</button></div>
 ${['全部章节',...titles].map((v,k)=>`<button class="row ${scope===k-1?'selected':''}" onclick="scope=${k-1};searchText='';home()">${ic(['BookOpen','Network','Layers','Waypoints','ArrowRightLeft','Cloud','GraduationCap'][k])}${t(v)}<small style="margin-left:auto">${chapters.filter((a,i)=>k===0||group(i)===k-1).length}</small></button>`).join('')}`:
 `<div class="shead"><button onclick="home()">${ic('ChevronLeft')}${t('学习面板')}</button><button class="quiet" aria-label="折叠目录" onclick="sideToggle()">${ic('PanelLeftClose')}</button></div>
 <div class="courseHead"><div>${pad(c+1)} · ${chapters[c][0]}</div><span>${progress(ary)}%</span></div>${meter(progress(ary),100)}
 ${ary.map((i,j)=>`<button class="row ${i===lesson&&screen!=='chapter'?'selected':''}" onclick="go(${i},0)"><span class="num ${scoreOf(i)===1?'ok':''}">${scoreOf(i)===1?ic('Check',15):pad(j+1)}</span><span>${lessons[i].title}</span></button>`).join('')}
 <button class="row testLink" onclick="examIntro(${c})">${ic('ClipboardCheck')}${t('全章测验')} · ${idsOf(c).length} ${t('题','q')}</button>`)+toolsList()+stats();clock()
}
function base(s,c=chapterOf(lesson)){
 document.body.classList.remove('paper');screen=s;selectedChapter=c;if(chapterOf(lesson)!==c)lesson=kids(c)[0];mode='';tab=0;paintTop();side();save();
 $('mobile').innerHTML=[['LayoutGrid','面板','home()'],['BookOpen','章节','openChapter('+c+')'],['ClipboardCheck','章测','examIntro('+c+')'],['BookMarked','错题','wrongSet()'],['Layers','复习',"startReview('due')"]].map(([n,lbl,a],j)=>`<button onclick="${a}" class="${s===['home','chapter','exam','wrong','due'][j]?'on':''}">${ic(n,20)}${t(lbl)}</button>`).join('')
}
function home(){
 base('home');const days=Math.max(0,Math.round((Date.parse(data.exam)-Date.parse(day()))/86400000)),avg=progress(list);
 $('main').innerHTML=`<div class="page dashboard"><button class="axHomeEntry" onclick="ai.show(0)">${aiArt.glyph}<strong>AI 专区</strong><span>码道 · AgentArts · AI DataLake</span>${ic("ChevronRight",17)}</button><div class="hero"><div><small>HCIE  ·  H13-831  /  V2.0</small><h1>${t('云服务架构师')}</h1><p>${t('距目标考试还有')} <strong>${days}</strong> ${t('天')} <span>·</span> ${t('每天')} ${data.goal} ${t('分钟')}</p><div class="heroBtns">${primary(avg?t('继续学习'):t('开始学习'),'resume()','ArrowRight')}<button onclick="plan()">${t('学习目标')} ${ic('Settings2',16)}</button></div></div>
 <div class="heroArt">${hills}${tower(0)}</div></div>
 <div class="metrics">${[['课程进度',avg+'%','查看计算方式','metricHelp()'],['已完成课时',total()+' / 66',Object.keys(data.done).filter(k=>data.done[k]).length+' 课已读','metricHelp()'],['原题练习',Object.keys(data.work).length+' / 705','查看题库','bankSearch()'],['章测达标',chapters.filter((_,c)=>passed(c)).length+' / 20','查看成绩','scores()']].map(([t,n,b,a])=>`<button onclick="${a}"><small>${t}</small><strong>${n}</strong><small>${b} ${ic('ChevronRight',12)}</small></button>`).join('')}</div>
 ${data.run?`<button class="continueExam" onclick="restoreRun()">${ic('Timer')} 继续未交卷测验 · ${chapters[data.run.c][0]} ${ic('ArrowRight')}</button>`:''}
 <div class="sectionHeading"><h2>${scope<0?'全部章节':titles[scope]}</h2><input id="searchCourse" type="search" placeholder="${t('搜索章节、产品或课时')}" value="${esc(searchText)}" oninput="searchText=this.value;chapterRows()"></div>
 <div class="chapterGrid" id="chGrid"></div></div>`;chapterRows()
}
function chapterRows(){
 $('chGrid').innerHTML=chapters.map(([name],c)=>{
 const ary=kids(c),n=progress(ary),h=data.history[c]?.at(-1);
 if(scope>=0&&group(c)!==scope||![name,...ary.map(i=>lessons[i].title+' '+lessons[i].product.join(' '))].join('').toLowerCase().includes(searchText.toLowerCase().trim()))return '';
 return `<section class="chapterBox g${group(c)}"><button class="chMain" onclick="openChapter(${c})"><span class="chNo">${pad(c+1)}</span><span><strong>${name}</strong><small>${ary.filter(i=>scoreOf(i)===1).length} / ${ary.length} 课完成 · ${idsOf(c).length} 道原题</small></span>${ic('ChevronRight',18)}</button>
 <div class="pctLine">${meter(n,100)}<b>${n}%</b></div>
 <div class="chBottom"><button class="textLink" onclick="openChapter(${c})">${finished(c)?'已完成':n?'继续本章':'课时明细'}</button><button onclick="examIntro(${c})">${ic('ClipboardCheck',16)}${data.run?.c===c?'继续测验':h?'上次 '+h.score+'% · '+(passed(c)?'已达标':'再测'):'章节测验'}</button></div></section>`}).join('')||'<p>没有匹配的课程，请更换关键词。</p>'
}
function metricHelp(){modal('完成条件','<p>每节课有四项任务，讲义、实操、题库练习和首次复习各占 25%。题库练习按已提交的不同题数计算，复习按已评分的卡片数计算。章节取所含课时平均进度。</p><p>完成所有课时，且全章测验至少一次答对 80% 的计分题后，标记该章完成。80% 是练习目标，不是官方及格线。测验与随堂练习分别记录。</p>')}
function openChapter(c){
 base('chapter',c);const ary=kids(c);
 $('main').innerHTML=`<div class="page"><button class="textLink" onclick="home()">${ic('ChevronLeft',15)}${t('学习面板')}</button>
 <div class="sectionHeading"><h1>${pad(c+1)} · ${chapters[c][0]}</h1>${primary(t('章节测验'),'examIntro('+c+')','ClipboardCheck')}</div>
 <p class="lead">${ary.length} 节课 · ${idsOf(c).length} 道原题 · ${progress(ary)}% 已学 · ${passed(c)?'章测已达标':'章测待达标'}</p>
 ${flowBox(c)}<div class="actions"><button class="secondary" onclick="practice(idsOf(${c}),'全章练习')">${t('全章练习')}</button><button class="textLink" onclick="metricHelp()">${t('进度怎么算？')}</button></div>
 ${ary.map((i,j)=>`<section class="detailRow"><button onclick="go(${i},0)"><b>${pad(j+1)}　${lessons[i].title}</b><span>${scoreOf(i)===1?'已完成':pct(scoreOf(i))+'%'} ${ic('ChevronRight',15)}</span></button>${meter(scoreOf(i),1)}
 <div class="stepLinks">${stepsOf(i).map((n,t)=>`<button class="${n===1?'good':''}" onclick="go(${i},${t})">${ic(n===1?'CircleCheck':syms[t],15)}${['讲义','实操','练习 '+lessons[i].ids.filter(id=>data.work[id]).length+'/'+lessons[i].ids.length,'复习'][t]}</button>`).join('')}</div></section>`).join('')}
 ${historyBox(c)}</div>`
}
function portals(i){
 return `<div class="portals">${lessons[i].product.map(id=>{let [n,url,doc]=services[id];return `<div><b>${n}</b>${link([t('控制台'),url])}${link([t('文档'),doc])}</div>`}).join('')}</div>`}
function deepLesson(){
 const a=l();return `<h2><span>${lesson<6?'06':'01'}</span>${lesson<6?'进阶推演':'原理与决策依据'}</h2>
 ${lesson<6?'<h3>'+syllabus.find(r=>r[0]===a.code)[3]+'</h3>':''}<p>${a.reason}</p><div class="caseDeep"><h3>${ic('Lightbulb')} 条件变化后怎么判断？</h3><p>${a.caseText}</p></div>
 ${computeBox(a)}${worked(a)}<div class="sourceLine"><h3>本课题库 · ${a.ids.length} 题</h3><p>选题号直接练习。章测交卷后显示解析；标为存疑的题不计分。</p>${a.ids.map(id=>`<button onclick="practice([${id}],'单题练习')" class="${data.work[id]?.ok==null?'':data.work[id].ok?'good':'weak'}">${id} · ${byId(id).kind}</button>`).join('')}</div>`
}
function longForm(){stopFlow();flowPos=0;
 if(lesson<6){article();document.querySelector('article .hint').insertAdjacentHTML('beforebegin',deepLesson())}
 else $('content').innerHTML=`<article>${kids(chapterOf(lesson))[0]===lesson?flowBox(chapterOf(lesson)):""}${deepLesson()}<div class="hint">${ic('BookOpen')}<div><b>控制台观察任务</b><p>${l().task}</p></div></div><div class="actions"><button class="secondary" onclick="notes()">记笔记</button>${primary(data.done[lesson]?'进入实操':'学完本课，去实操','finishRead()')}</div></article>`;
 annotate()
}
function fieldLab(){
 let a=l(),items=a.choices.map((s,i)=>[s,i]);items.push(...items.splice(0,(lesson*7+1)%3));
 $('content').innerHTML=`<div class="box"><div class="kicker">${ic('Monitor')}华为云观察任务</div><h2>${a.task}</h2><p>通过上方入口登录，确认区域和项目。只查看配置，无须购买或变更资源。没有对应资源时，可对照产品文档完成推演。</p><button class="secondary" onclick="notes()">${ic('PenLine')}记录观察</button>
 <h2>${a.ask}</h2>${items.map(([s,i],j)=>`<button class="opt" onclick="labDecision(${i},this)"><b>${'ABC'[j]}</b>${s}</button>`).join('')}<div id="feedback"></div>
 <div class="actions"><small>${data.labs[lesson]?'已通过推演':'选择方案后查看判断依据'}</small>${primary('随堂练习','go(lesson,2)')}</div></div>`
}
function labDecision(i,btn){document.querySelectorAll('.opt').forEach(x=>x.classList.remove('incorrect','correct'));btn.classList.add(i?'incorrect':'correct');if(!i){data.labs[lesson]=true;save();side()}
 $('feedback').innerHTML=`<div class="hint ${i?'bad':'success'}"><div><b>${i?'重新核对条件':'方案正确 · 推演完成'}</b><p>${i?l().reason:l().caseText}</p></div></div>`;$('feedback').scrollIntoView({block:'nearest'})}
