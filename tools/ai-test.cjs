const {chromium}=require("playwright"),assert=require("node:assert/strict"),{pathToFileURL}=require('node:url'),path=require('node:path')
;(async()=>{
const b=await chromium.launch({channel:'msedge',headless:true})
try{
for (const [file,w,h] of [['index.html',1440,960],['CloudMaster-iPhone.html',390,844]]) {
const phone=w<680,page=await b.newPage({viewport:{width:w,height:h},hasTouch:phone,isMobile:phone,deviceScaleFactor:1})
let errors=[]
page.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message,e.stack?.slice(0,260))})
page.setDefaultTimeout(2500)
const url=pathToFileURL(path.resolve(file)).href,ev=fn=>page.evaluate(fn),click=s=>page.locator(s).first()[phone?'tap':'click'](),shot=n=>page.screenshot({path:'screenshots/ai-'+n+'.png'})
await page.route(/^https?:/,r=>r.abort())
await page.goto(url)
await click(phone?'.axHomeEntry':'.aiEntry');await shot(phone?'iphone':'desktop')
if(!phone){
 await click('.axPhone')
 const frame=page.frameLocator('iframe')
 await frame.locator('.axTile').first().waitFor()
 await frame.locator('.axTile').nth(1).click()
 await click('.mtitle .quiet')
}
await click('.axTile');await click('.axUnit>button');await click('.axSections button:nth-child(2)');if(!phone)await shot('compare')
await click('.axSections button:nth-child(3)');await click('.axMats button');assert.ok((await page.locator('#sampleText').inputValue()).includes('shipping'));await click('.mtitle .quiet');await click('.axCheck input')
assert(await ev(()=>data.aiSpace.steps['0-0-0']))
await click('.axSections button:nth-child(4)')
await click('.axQuestion .opt');await click('.axQuestion .axBtn');assert.equal(await ev(()=>!!document.querySelector('.axWhy a')),true)
await page.reload();await click('.axHero .axWhite')
assert.equal(await ev(()=>!!document.querySelector('.axWhy')),true)
await ev(()=>ai.catalog(0))
assert.equal(await page.locator('.axPair').count(),42);assert.equal(await page.locator('.axBriefs button').count(),9);await click('.axBriefs button');assert(await page.locator('.briefModal a').count()>1);await click('.mtitle .quiet')
await page.selectOption('#axVendor',{label:'Databricks'});assert.equal(await page.locator('.axPair').count(),4)
await ev(()=>ai.show(3));assert.equal(await page.locator('.axStory').count(),8)
await click('.axStory');await click('.axHeading button');await ev(()=>ai.news(4));assert.equal(await page.locator('.axStory').count(),1)
await ev(()=>ai.show(0));await click('[aria-label="AI 笔记"]');await page.fill('#axMemo','AI note <safe>');await click('#axSave')
assert.equal(await ev(()=>Object.values(data.aiSpace.notes)[0]),'AI note <safe>')
let checks=await ev(()=>{
 let problems=[],d=data.aiSpace;
 const check=(tag)=>{if(document.documentElement.scrollWidth>innerWidth+1||document.body.innerText.includes('undefined')||document.body.innerText.includes('[object Object]'))problems.push(tag)}
 const test=[[[1,0,1,1]],[[1,1,1]],[[1,1,1]]]
 for(let i=0;i<3;i++){
 ai.lab(i);ai.run();if(!document.querySelector('.axLog.fail'))problems.push('default simulator '+i);
 test[i][0].forEach((v,j)=>$('axParam'+j).selectedIndex=v);ai.run();if(document.querySelector('.axLog.fail')||!d.done[i])problems.push('sim '+i);check('lab'+i)
 ai.course(i);check('topic'+i)
 for(let j=0;j<4;j++){
 const k=i+'-'+j;
 for(let z=0;z<3;z++){ai.learn(k,z);check('learn '+k+' tab '+z)}
 ai.learn(k,0);ai.complete(0);ai.complete(1);if(!d.compare[k]||!d.read[k])problems.push(k);
 const u=aiLibrary.tracks[i].lessons[j];
 u.lab.steps.forEach((s,r)=>ai.verify(r,true));
 ai.take('u'+k);
 const session=d.sessions['u'+k];
 if(k==='0-0'){delete session.graded[k+'-0'];session.choice[k+'-0']=[]}
 u.quiz.forEach((q,n)=>{ai.move(n);q.answer.forEach(a=>ai.pick(a));ai.grade();if(!d.answers[k+'-'+n]?.ok||!document.querySelector('.axWhy .axDocs a'))problems.push('key '+k+'-'+n);check('quiz '+k+'-'+n)})
 ai.finish();check('finish '+k)
 }
 ai.take('t'+i);const s=d.sessions['t'+i];s.ids.forEach(id=>{let [,j,n]=id.split('-');s.choice[id]=aiLibrary.tracks[i].lessons[j].quiz[n].answer});ai.finish()
 if(d.history[0].yes!==s.ids.length)problems.push('chapter '+i)
 }
 for(let j=0;j<8;j++){ai.story(j);check('story '+j)}
 ai.take('summits');let s=d.sessions.summits;s.ids.forEach(k=>s.choice[k]=aiLibrary.stories[+k.slice(1)].quiz.answer);ai.finish()
 ai.show(0);if(!document.querySelector('.axMuted').innerText.includes('100%'))problems.push('overview '+document.querySelector('.axMuted').innerText)
 return [problems,Object.keys(d.answers).length,Object.keys(data.work).length,Object.keys(data.done).length]
})
console.log(file,checks);assert.deepEqual(checks,[[],64,0,0])
await ev(()=>{ai.take('t0');ai.finish();ai.take('wrong')});assert.equal(await ev(()=>data.aiSpace.sessions.wrong.ids.length),16)
await ev(()=>{ai.leave();go(0,0)});assert.equal(await page.locator('#visual').count(),1)
await page.goto(url+'#ai');await page.reload();await page.locator('.axTile').first().waitFor()
assert.deepEqual(errors,[]);await page.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e.stack?.slice(0,1000));process.exitCode=1})
