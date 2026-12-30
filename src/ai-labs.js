// Three local experiments use synthetic orders. They do not call a model or cloud API.
const labsAI=[
{ title:'免邮规则回归', task:'商城规定，券后实付满 99 元免运费，未满收 8 元。模拟这次改动，找出能通过全部断言的配置。',url:'https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0019.html',ref:'码道 · 规则、技能与工具',
 fields:[['固定团队代码约束','MCP 服务','项目规则','测试报告'],['复用完整的回归流程','技能 Skill','手工修改预期','一次补全'],['计算基数','优惠前总额','优惠后实付'],['比较方式','严格大于 99','大于等于 99']],
 run:([rule,skill,base,op])=>{
 const orders=[[9900,0],[10000,200],[12000,2000],[9899,0]];
 const run=orders.map(([price,coupon])=>{
 const amount=base?price-coupon:price,fee=(op?amount>=9900:amount>9900)?0:8,want=price-coupon>=9900?0:8;
 return [price/100+' − '+coupon/100+' 元','运费 '+fee+' 元，预期 '+want+' 元',fee===want]})
 return [[ '团队规范',rule===1?'已作为项目级约束':'检查是否能对项目持续生效',rule===1],['回归流程',skill===0?'可按需加载复用':'需要可重复执行的测试步骤',skill===0],...run]
 },lesson:'把这四个输入保留下来，再分别交给码道和 Qoder。比较哪一方会先确认优惠口径，以及修改后是否有证据说明旧场景仍能通过。'},
{ title:'退款超时与重复执行',task:'订单 R17 的首次退款已经入账，但返回给助手的回执丢失。目标是只退款一次，并且事后能按业务单号复原整个过程。',url:'https://support.huaweicloud.com/ops-agentarts/agentarts_14_0002.html',ref:'AgentArts · 观测介绍',
 fields:[['工具调用的业务键','每次生成新的请求号','同一退款单复用 R17'],['超时后的处理','直接再写一笔','查询原单，未入账才重试','直接回复成功'],['观测记录','只保存对话文本','单号、调用状态、耗时与脱敏结果']],
 run:([key,retry,trace])=>{
 let count=retry===0&&!key?2:1;
 return [['调用 01','R17 已入账 80 元，回执超时',null],['请求身份',key?'业务键可关联同一笔退款':'请求号改变，无法依赖它去重',!!key],['恢复路径',['未先确认已有结果','先查原单，确认已入账，停止重试','未核对结果，结论缺少凭证'][retry],retry===1],['退款流水',count+' 笔，共 '+count*80+' 元',count===1],['可追溯性',trace?'可回看脱敏调用记录':'对话不能证明后端是否写入',!!trace]]
 },lesson:'模拟假设后端强制业务键唯一。真实项目先验证工具端是否提供这个保证。对照 AgentCore 和百炼，检查谁能把超时、重试与实际流水关联起来。'},
{ title:'湖仓重复与迟到事件',task:'计算 12 月 1 日按业务发生时间归属的净收入。两份付款消息共用同一事件 ID；退款于 2 日到达，但属于 1 日。要求流式接入，最终净额为 130 元。',url:'https://support.huaweicloud.com/productdesc-aidatalake/aidatalake_08_0002.html',ref:'AI DataLake · 四种计算引擎',
 fields:[['持续处理事件流的引擎','Spark 批处理','Flink 流处理','Ray 训练作业'],['重复记录的判断依据','全部累加','按事件 ID 去重','按金额去重'],['归属日期','按到达日','按业务日回补原分区']],
 run:([engine,dedup,late])=>{
 let rows=[['P1',80],['P1',80],['P2',80],['R1',-30]],sum=0;const seen=new Set();
 const timeline=rows.map(([id,amt],i)=>{
 const k=dedup===1?id:dedup===2?amt:i,accept=!seen.has(k)&&(i!==3||late);seen.add(k);
 if(accept)sum+=amt
 return [id+' · '+(amt>0?'+':'')+amt,(accept?'计入':i===3?'未回补':'跳过')+'，累计 '+sum+' 元',Boolean(accept)===(i!==1)]
 });return [['处理层',engine===1?'持续消费并按事件时间处理':'此处要求连续更新的流作业',engine===1],...timeline,['结果核对',sum+' 元，预期 130 元',sum===130]]
 },lesson:'模拟只展示核算逻辑，真实作业还需定义迟到窗口、状态保留和表提交。用同一事件集对照阿里云 Kafka 流算湖方案，分别检查消费位点和可见快照。'}
];
