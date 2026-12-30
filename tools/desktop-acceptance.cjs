// Black-box user flows. Clean browser profiles, no user data and no live cloud calls.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
const dir=path.resolve(__dirname,'..'),out=path.join(dir,'desktop-verification')
fs.mkdirSync(out,{recursive:true})
const from=n=>pathToFileURL(path.join(dir,n)).href
const content=id=>JSON.parse(fs.readFileSync(path.join(dir,'src','ai-'+id+'.json'),'utf8'))
const tracks=['code','agent','lake'].map(content),questions=tracks.flatMap(t=>t.lessons.flatMap(l=>l.quiz)).concat(content('summits').map(s=>s.quiz))
const keys=new Map(questions.map(q=>[q.stem,q.answer]))
async function run(channel,width,height){
 const browser=await chromium.launch({channel,headless:true})
 const p=await browser.newPage({viewport:{width,height},locale:'zh-CN'})
 p.setDefaultTimeout(3600)
 const errors=[],hits=[],log={browser:channel,version:browser.version(),date:new Date().toISOString(),width,height,passed:[],errors,hits}
 const one=s=>p.locator(s).first(),click=s=>one(s).click(),nav=text=>p.locator('#side .row').filter({hasText:text}).first().click()
 const checked=s=>{log.passed.push(s);console.log(channel,s)}
 const grab=async label=>p.screenshot({path:path.join(out,channel+'-'+label+'.png')})
 const noOverflow=async label=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1),false,label)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))})
 await p.route(/^https?:/,r=>{hits.push(r.request().url());r.abort()})
 try {
 await p.goto(from('ai-hub.html'));await one('.axTile').waitFor()
 assert.equal(await p.locator('.axTile').count(),3);await noOverflow('entry');await grab('learning-overview')
 await click('.axExit');await p.reload();assert.equal(await p.locator('.chMain').count(),20)
 await click('.aiEntry');checked('独立入口、主界面入口与 HCIE 返回')
 await p.reload();await one('.axTile').waitFor()
 await click('.time')
 const stopped=await one('#clock').innerText()
 await click('.axPhone')
 const frame=p.frameLocator('iframe')
 await frame.locator('.axTile').first().waitFor()
 await p.waitForTimeout(5250)
 assert.equal(await frame.locator('#clock').innerText(),stopped)
 await click('.mtitle .quiet')
 assert.equal(await one('#clock').innerText(),stopped)
 await click('.time');checked('暂停计时跨手机预览保持，刷新保留当前专区')
 await click('.axTile');await click('.axMini button:last-child')
 await click('.axQuestion .opt');await click('.axQuestion .axBtn')
 assert.match(await one('.axWhy').innerText(),/需要复习/)
 await click('.axQuestion .axBtn')
 let second=await one('.axQuestion .box h2').innerText()
 await p.reload()
 assert.match(await one('.axMuted').innerText(),/0\.5%/)
 assert.equal(await one('.axHero .axWhite').innerText(),'继续答题')
 await click('.axHero .axWhite')
 assert.equal(await one('.axQuestion .box h2').innerText(),second)
 checked('首次做题进度与直接续答到第二题')
 await nav('测验与复习');await click('.axScore .axWhite')
 assert.match(await one('.axQuestion .kicker').innerText(),/1 \/ 1/)
 await nav('测验与复习');await click('.axSelect')
 await click('.axQuestion .axHeading button');await click('.modal .axBtn');await click('.modal .axBtn')
 await nav('测验与复习');await click('.axScore .axWhite')
 assert.match(await one('.axQuestion .kicker').innerText(),/1 \/ 16/)
 checked('旧错题队列由 1 题刷新为当前 16 题')
 await nav('友商对比');assert.equal(await p.locator('.axPair').count(),42)
 for(let i=0;i<9;i++){await p.locator('.axBriefs button').nth(i).click();assert.ok(await p.locator('.briefModal a').count()>=3);await p.keyboard.press('Escape')}
 await p.selectOption('#axVendor',{label:'Databricks'});assert.equal(await p.locator('.axPair').count(),4)
 await p.fill('#axFind','Unity Catalog');assert.equal(await p.locator('.axPair').count(),1)
 await click('.axPair .textLink');assert.match(await one('.ax h1').innerText(),/同一张表/)
 await noOverflow('catalog');checked('9 份友商分析、42 组对比、筛选及课程跳转')
 await nav('大会洞察');assert.equal(await p.locator('.axStory').count(),8)
 await click('.axStory');await click('.axHeading button');await nav('大会洞察')
 await p.getByRole('button',{name:'收藏',exact:true}).click()
 assert.equal(await p.locator('.axStory').count(),1);checked('大会洞察筛选与收藏')
 let files=0
 for(const [i,t] of tracks.entries()){
 await nav('学习概览');await p.locator('.axTile').nth(i).click()
 for(let j=0;j<t.lessons.length;j++){
 await p.locator('.axUnit>button').nth(j).click()
 assert.equal(await one('.ax h1').innerText(),t.lessons[j].title)
 await noOverflow('class');await click('.axActions .axBtn')
 assert.equal(await p.locator('.axPair').count(),t.lessons[j].compare.length)
 await click('.axActions .axBtn')
 const materials=content('materials')[i][j]
 for(const [m,[name,body]] of materials.entries()){
 await p.locator('.axMats button').nth(m).click()
 assert.equal(await one('#sampleText').inputValue(),body)
 const download=p.waitForEvent('download');await click('#sampleFile');let f=await download
 assert.equal(f.suggestedFilename(),name);assert.equal(fs.readFileSync(await f.path(),'utf8').replace(/^\uFEFF/,''),body)
 await click('.mtitle button');files++
 }
 for(const box of await p.locator('.axCheck input').all())await box.check()
 assert.match(await one('.axGuide small').innerText(),new RegExp(t.lessons[j].lab.steps.length+' / '+t.lessons[j].lab.steps.length))
 await click('.axBack:visible')
 }}
 assert.equal(files,19);checked('12 节课、对比、实操打卡和 19 个样例文件下载内容')
 await nav('实操实验室')
 for(const [i,values] of [[1,0,1,1],[1,1,1],[1,1,1]].entries()){
 await p.locator('.axPills button').nth(i).click();await click('.axSim .secondary');await click('.axSim .axBtn')
 assert.ok(await p.locator('.axLog.fail').count())
 for(const [j,v] of values.entries())await p.selectOption('#axParam'+j,''+v)
 await click('.axSim .axBtn');assert.match(await one('#axLogs').innerText(),/所有检查通过/);assert.equal(await p.locator('.axLog.fail').count(),0)
 await click('.axSim .secondary');assert.match(await one('.axSim small').innerText(),/待验证/)
 await click('.axSim .axBtn');assert.match(await one('.axSim small').innerText(),/未通过/)
 for(const [j,v] of values.entries())await p.selectOption('#axParam'+j,''+v)
 await click('.axSim .axBtn');assert.match(await one('.axSim small').innerText(),/已通过/)
 }
 assert.match(await one('#axLogs').innerText(),/130 元/);await grab('net-calculation');checked('3 个本地实验的失败、修改和通过')
 await click('.tools [aria-label="AI 笔记"]');await p.fill('#axMemo','验收笔记：130 元');await click('#axSave')
 await p.reload();await one('.axTile').waitFor();await click('.tools [aria-label="AI 笔记"]');assert.match(await one('.modal').innerText(),/130 元/)
 await click('.mtitle .quiet');checked('笔记刷新后仍保留')
 let seen=new Set()
 for(const [test,num] of [['大会专题测验',8],['三产品综合测验',56]]){
 await nav('测验与复习');await p.locator('.axSelect').filter({hasText:test}).first().click()
 for(let i=0;i<num;i++){
 const stem=await one('.axQuestion .box h2').innerText()
 assert(keys.has(stem),stem);assert(!seen.has(stem));seen.add(stem)
 for(let opt of keys.get(stem))await p.locator('.axQuestion .opt').nth(opt).click()
 assert.equal(await p.locator('.axWhy').count(),0)
 if(i===1){
 await click('.axQuestion .kicker button');await p.reload();await nav('测验与复习');await p.locator('.axSelect').filter({hasText:test}).first().click()
 assert.equal(stem,await one('.axQuestion .box h2').innerText())
 assert.equal(await p.locator('.opt.marked').count(),keys.get(stem).length)
 await click('.axQuestion .axHeading button');assert.equal(await p.locator('.answerGrid .flagged').count(),1);await click('.answerGrid .flagged')
 }
 await click('.axQuestion .axBtn')
 }
 await click('.modal .axBtn')
 assert.match(await one('.axScore').innerText(),/100%/)
 assert.equal(await p.locator('details.response').count(),num);await click('details.response summary')
 assert.ok(await p.locator('details[open] .axDocs a').count()>0);await noOverflow(test)
 if(num===56)await grab('comprehensive-quiz')
 checked(test+' '+num+' 题，包含标记、刷新、续答与解析')
 }
 assert.equal(seen.size,64);await nav('学习概览')
 assert.match(await one('.axMuted').innerText(),/100%/)
 await nav('测验与复习');assert.equal(await one('.axScore .axWhite').isDisabled(),true)
 await click('.axExit');assert.match(await one('.metrics').innerText(),/0 \/ 705/);assert.match(await one('.metrics').innerText(),/0 \/ 66/)
 assert.deepEqual(errors,[]);assert.deepEqual(hits,[])
 checked('成绩独立，未产生页面异常或外部请求')
 }catch(e){await grab('failed');errors.push(e.message.slice(0,200));throw e}
 finally{fs.writeFileSync(path.join(out,channel+'.json'),JSON.stringify(log,null,2));await browser.close()}
}
;(async()=>{await Promise.all([run('chrome',1366,768),run('msedge',1920,1080)])})().catch(e=>{console.error(e.stack.slice(0,550));process.exitCode=1})
