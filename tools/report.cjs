const fs=require('fs'),vm=require('vm');
let obj=vm.runInNewContext(['library','bank','cases'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+'\n;({BANK,syllabus,chapters,demos,services,labs})');
const {BANK,syllabus,chapters,demos,services,labs}=obj;
let report=`# HCIE 云服务架构师 · 题库覆盖检查

## 结论

原版只有 6 节云网络入门课、18 道自编题，无法覆盖原题库要求。新版保留入门演示，随堂训练和章测均使用本地 PDF 的 705 道题。题库接入率是 705 / 705，表示题目能被找到和作答，不代表每个知识点都已有独立精讲，也不能用来预测官方通过率。

原卷含 245 道单选、216 道多选、185 道判断、32 道填空、27 道匹配。全章测验覆盖本章每一道题，不抽掉长题、图片题或计算题。存疑题不计分，其他题每题一分，多选与匹配须全部正确，填空忽略空格、全半角和大小写。80% 是本地学习目标。时长按判断 45 秒、单选及填空 90 秒、多选 120 秒和匹配 180 秒相加，向上取整到分钟，与官方考试题数或分值分配无对应关系。

## 旧版缺口与新版训练

| 题号 | 原卷要求 | 新版练习 |
|---|---|---|
| 149、408、618 | 三层应用端口方向与安全组、子网边界 | 写出每跳访问矩阵，按编号匹配多项规则 |
| 425、620、624 | 二层延伸、重叠地址、私网映射 | 分析“保留地址”和“延伸广播域”的差别 |
| 339、589、617、626 | 主机转发、EIP 优先级、出口规模 | 验算并发连接并判断请求方向 |
| 87、272 | 容量、速率与迁移时间单位 | 同时列出十进制与 1024 口径 |
| 593、657 | 同时满足成本、突发性能与持续吞吐约束 | 用块长换算 IOPS 并复核实例限制 |
| 173、403 | 跨服务时延归因与数据库告警定位 | 保留原卷插图，定位时间窗并分析关键路径 |
| 476、671、693 | 存储复制、异地恢复与 RPO、RTO | 用时间轴拆分允许目标和实测结果 |

## 各章实际题量

| 章节 | 课时 | 单选 | 多选 | 判断 | 填空 | 匹配 | 题量 | 建议分钟 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
`;
let body='',seen=[];
for(const [c,[name,codes]] of chapters.entries()){
 let qs=BANK.filter(q=>codes.includes(q.topic));seen.push(...qs.map(q=>q.id));let counts=['单选','多选','判断','填空','匹配'].map(t=>qs.filter(q=>q.kind===t).length);
 report+='| '+(c+1)+' '+name+' | '+[codes.length,...counts,qs.length,Math.ceil(counts.reduce((n,v,i)=>n+v*[90,120,45,90,180][i],0)/60)].join(' | ')+' |\n';
 body+='\n### '+(c+1)+' '+name+'\n\n';
 for(let code of codes){
 let ids=qs.filter(q=>q.topic===code).map(q=>q.id);
 let demo=demos.filter(([n])=>ids.includes(+n)).map(([id])=>id).join('、');
 body+='- **'+syllabus.find(x=>x[0]===code)[1]+'**（'+ids.length+' 题，精讲 #'+demo+(labs[code]?'，含参数计算':'')+'）　'+ids.join('、')+'\n'
 }
}
if(new Set(seen).size!==705||seen.length!==705)throw Error('mapping');
report+=`
## 判分边界与数据质量

- 题号按来源保留，重复或近似题仍计入。例如 101 和 440 考同一知识点。各题指定一个主课时，用于避免跨章节重复计数。多知识点题可涉及其他章节。
- 原卷中 ${BANK.filter(q=>!q.why).length} 题没有附解析。其余可能只有文档链接或截图。新版为 705 题补充了文字解释及技术资料链接，另有 ${demos.length} 道原题拆解，未将关联讲义当作逐项答案证明。
- 200 题用安全现象替代原脚本输入；245 题根据 PDF 第 109 页修正跨行答案；327 题在原 PDF 第 138 至 139 页未见题干提到的图，改为文字提示；442 题只在解析区有连线图，答题时展示文字匹配。435、619 有多余候选项，允许不选。
- 194、408、598 的安全组规则口径、452 的组件语义、476 的异地数据丢失表述与 617 的容量前提等需要结合当前环境复核。671 涉及已停售能力。对照 [华为云安全组说明](https://support.huaweicloud.com/usermanual-vpc/zh-cn_topic_0073379079.html) 和 [同步复制停售公告](https://support.huaweicloud.com/bulletin-sdrs/sdrs_08_0001.html)。以《answer-review-log.md》中的修订和存疑规则为准，未逐题获得官方确认。
- 题库来源为本地用户提供的 H13-831 V2.0 资料，共 279 页。题目文字、选项和图片仅限个人学习，请勿公开发布。控制台和文档使用华为云中国站，已检查公开请求的响应，未代登录。登录后路由可能受区域、账号权限和产品更名影响。

## 课时与题号

`+body;
fs.writeFileSync('bank-coverage-check.md',report)
fs.writeFileSync('product-entry.md','# 华为云产品入口\n\n在浏览器自行登录，进入后确认区域和项目。\n\n| 产品 | 产品控制台 | 官方文档 |\n|---|---|---|\n'+Object.values(services).map(([a,b,c])=>'| '+a+' | [打开控制台]('+b+') | [查看文档]('+c+') |').join('\n'))
