const pw=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('url')
;(async()=>{
const b=await pw.chromium.launch({channel:'msedge',headless:true})
try{
for(const file of ['index.html','CloudMaster-iPhone.html']){
 const phone=file.startsWith('Cloud')
 const page=await b.newPage({viewport:phone?{width:390,height:844}:{width:1380,height:940},isMobile:phone,hasTouch:phone})
 let errors=[]
 page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 await page.route(/^https?:/,r=>r.abort());page.setDefaultTimeout(3000)
 const ev=f=>page.evaluate(f),click=s=>page.locator(s).first().click(),snap=n=>page.screenshot({path:'screenshots/'+n+'-'+(phone?'iphone':'desktop')+'.png'})
 await page.goto(pathToFileURL(path.resolve(file)).href)
 const audit=await ev(()=>{
  const fail=[]
  for(let q of BANK){
   let id=q.id,a=q.key.split(','),was=q.original.split(',')
   if(q.kind==='匹配')a.sort((x,y)=>+x[2]-y[2])
   if(excluded(id)){if(correct(q,a)!==null)fail.push(id)}
   else if(!correct(q,a)||correct(q,[])||changes[id]&&correct(q,was))fail.push(id)
   const d=document.createElement('div');d.innerHTML=supporting(id)
   if(!d.querySelector('.sourceDocs a[href^="https://"]')||!d.querySelector('.reviewBody p')||d.textContent.includes('undefined'))fail.push(id)
  }
  return [BANK.length,scorable(BANK.map(q=>q.id)).length,fail]
 })
 console.log(file,audit);assert.deepEqual(audit,[705,660,[]])
 await ev(()=>{practice([1],'单题练习');['A','B','C','D'].forEach(pick);markQ()})
 assert.equal(await ev(()=>data.work[1].ok),true)
 await ev(()=>document.querySelector('.analysisBox').scrollIntoView({block:'start'}));await ev(()=>scrollBy(0,-80));await snap('q1')
 await ev(()=>{practice([326],'单题练习');pick('C');markQ();document.querySelector('.analysisBox').scrollIntoView({block:'start'});scrollBy(0,-75)});await snap('q326')
 assert.equal(await ev(()=>data.work[326].ok),true)
 await ev(()=>{practice([382],'单题练习');pick('A');markQ();endPractice()});assert.deepEqual(await ev(()=>[currentReport.count,currentReport.score,wrongIds().includes(382)]),[0,null,false])
 await ev(()=>{practice([553],'单题练习');pick('A');markQ()});assert.equal(await ev(()=>data.errors[553]),true)
 await ev(()=>{practice([553],'单题练习');pick('B');markQ()});assert.equal(await ev(()=>data.errors[553]),false)
 const result=await ev(()=>{
  let checks=[]
  for(let c=0;c<chapters.length;c++){
   beginExam(c);for(let id of session.ids)session.values[id]=byId(id).key.split(',')
   finishExam(session,true)
   if(currentReport.score!==100||currentReport.count!==scorable(idsOf(c)).length)checks.push(c)
  }
  return checks
 })
 assert.deepEqual(result,[])
 await ev(()=>{let r=data.history[0][0];r.score=0;r.yes=0;delete data.answerReview;data.work[1]={ok:false};data.errors[1]=true;save()})
 await page.reload();assert.deepEqual(await ev(()=>[data.history[0][0].score,data.history[0][0].originalScore,data.work[1].ok,wrongIds().includes(1)]),[100,0,null,false])
 await ev(()=>reviewIndex());await click('.modal .saved');assert.equal(await ev(()=>session.ids[session.pos]),1)
 await ev(()=>{go(idx.cloud,0);openChapter(0);home()})
 if(!phone){await click('.phoneBtn');await page.frameLocator('iframe').locator('.chMain').first().waitFor()}
 assert.deepEqual(errors,[])
 console.log('OK');await page.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,500));process.exitCode=1})
