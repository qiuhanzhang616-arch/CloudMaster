const fs=require('node:fs'),path=require('node:path');
const base=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(base,f),'utf8')
const db=JSON.parse(read('src/bank.js').split('const BANK=')[1].split(/;\s*const FIGS/)[0])
const {changes,disputed}=JSON.parse(read('tools/review-decisions.json')),rows=JSON.parse(read('tools/review-notes.json')),refs=JSON.parse(read('tools/review-sources.json'))
const citations=id=>rows[id-1][1].map(k=>{const [name,url]=refs[k];return '['+name.replaceAll('|','／')+']('+url+')'}).join('、')
const data=db.map(q=>({...q,review:changes[q.id],flag:disputed[q.id]}))
const pretty=s=>s.replaceAll('_','→').replaceAll(',','、')
let md=`# 答案复核记录

本版 705 题均有题目专属文字解释，含原卷没有解析的 ${db.filter(q=>!q.why).length} 题。可在「题库索引」中搜题号后点「看解析」，也可以在作答后查看。原卷内容保留在可展开的资料区。

## 判分范围

- ${db.length-Object.keys(disputed).length} 题计分，其中 ${Object.keys(changes).length} 题使用修订答案。练习与章测共用判分规则。章测保留原题量，按计分题答对数除以计分题总数计算百分比。
- ${Object.keys(disputed).length} 题尚缺条件或存在矛盾，保留原始答案供对照，不计对错、不自动进入错题本。完成这类题仍计入课时练习进度。
- 旧章测保留了作答选项的，在当前浏览器重新打开新版后可重新统计。单题练习旧版仅存对错，发生修订时保留已练记录、取消旧判分，需重答才能确定新结果。
- 题面与历史资料来自个人题库。技术文档用于核对产品能力、版本限制和概念。依据题意作出的选项判断不能代表认证机构发布的答案。核查包含题号与选项完整性、相似题交叉比较、原图与文字冲突分析、产品文档对照。仅检查链接可访问不能证明每项表述正确。
- 第 1 题按用户订正及图示采用 ABCD。第 326 题保留 C。其余修订见下表；右栏均可点击。匹配题按字母指向数字显示。

## 修订清单

| 题号 | 原卷 | 本版 | 判定理由 | 查阅资料 |
|---|---|---|---|---|
`
for(let q of data.filter(t=>t.review))md+='| '+q.id+' | '+pretty(q.key)+' | '+pretty(q.review[0])+' | '+q.review[1]+' | '+citations(q.id)+' |\n'
md+='\n## 两道示例\n'
for(let id of [1,326])md+='\n### 第 '+id+' 题 · '+pretty(changes[id]?.[0]||db[id-1].key)+'\n\n'+rows[id-1][2].join('\n\n')+'\n\n可对照 '+citations(id)+'。\n'
md+='\n## 存疑题\n\n| 题号 | 原卷 | 待核对的关键点 | 对照资料 |\n|---|---|---|---|\n'
for(let q of data.filter(t=>t.flag))md+='| '+q.id+' | '+pretty(q.key)+' | '+q.flag+' | '+citations(q.id)+' |\n'
fs.writeFileSync(path.join(base,'answer-review-log.md'),md)
