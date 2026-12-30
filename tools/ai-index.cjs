const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..')
const {tracks,stories,briefs,asOf,materials}=JSON.parse(fs.readFileSync(path.join(root,'src/ai-data.js'),'utf8').trim().slice('const aiLibrary='.length,-1))
const link=([n,u])=>'['+n+']('+u+')'
let doc='# CloudMaster · AI 专区学习指南\n\n资料核对至 '+asOf+'。课程内容来自厂商公开技术资料，大会信息按会期标明状态。所有选型判断、练习数据和题目均为教学设计，不能当作厂商承诺或官方认证试题。\n\n## 开始学习\n\n电脑端双击同目录的 ai-hub.html，或者直接在 index.html 的顶栏点「AI 专区」。iPhone 使用 CloudMaster-iPhone.html，首屏顶部可进入。手机文件已内置所有讲义、练习素材和题目，控制台和文档链接需联网。\n\n12 节课按讲义、友商对比、实操验收与随堂练习各占 25% 计算进度。成绩与 HCIE 的 705 道题分开。学习时长统计共用原有计时器；两台设备仍各自保存学习记录。\n\n## 三种推荐学法\n\n1. 从案例开始。先在「实操实验室」运行一次默认配置，阅读失败原因，再回课时查看原理。模拟在设备内执行，不调用云产品。\n2. 准备客户交流。在「友商对比」查业务问题，先看产品洞察，再按厂商与关键词筛选。用同一批输入比较权限、时延、成本与回滚证据。\n3. 验证掌握程度。完成课内练习，再做产品测验、56 题综合测验与 8 题大会测验。多选须全对。未完成的同类测验可继续，交卷后可逐题回看并重练错题。\n\n## 产品课程\n'
for(let [i,t] of tracks.entries()){
 doc+='\n### '+t.name+' · '+t.en+'\n\n'+t.intro+'\n\n'+link([t.entry,t.console])+' · '+link(['官方文档',t.doc])+'\n\n'
 for(let [j,u] of t.lessons.entries()){
 doc+='**'+(j+1)+'　'+u.title+'**（'+u.minutes+' 分钟，'+u.quiz.length+' 题）\n\n'+u.lead+'\n\n实操「'+u.lab.title+'」。在这节课的「动手实操」中打开 '+materials[i][j].map(([n])=>'\u0060'+n+'\u0060').join('、')+'。\n\n'
 }
 doc+='\n#### 产品与对照文档\n\n'+Object.values(t.sources).map(s=>'- '+link(s)).join('\n')+'\n'
}
doc+='\n## 大会与产品洞察\n\n'+stories.map(s=>'- '+s.date+'　'+s.event+' · '+s.product+'（'+s.status+'）　'+link([s.title,s.url])).join('\n')+'\n\n## 友商选型验证\n\n'+briefs.map(v=>'### '+v.name+'\n\n'+v.trial+'\n\n'+v.evidence).join('\n\n')+'\n\n## 实操边界\n\n实验室只使用虚拟订单。进入官方产品后，请先核对账号、区域、配额和费用。建议只在隔离的测试环境中使用虚构数据，按实验最后一步完成资源清理。点选验收复选框是个人记录，不会代为执行任何云上操作。\n'
fs.writeFileSync(path.join(root,'ai-hub-guide.md'),doc)
console.log(tracks.reduce((s,t)=>s+t.lessons.reduce((m,u)=>m+u.minutes,0),0),'minutes',materials.flat(2).length,'files')
