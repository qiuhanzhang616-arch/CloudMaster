# CloudMaster · AI 专区学习指南

资料核对至 2026-12-29。课程内容来自厂商公开技术资料，大会信息按会期标明状态。所有选型判断、练习数据和题目均为教学设计，不能当作厂商承诺或官方认证试题。

## 开始学习

电脑端双击同目录的 ai-hub.html，或者直接在 index.html 的顶栏点「AI 专区」。iPhone 使用 CloudMaster-iPhone.html，首屏顶部可进入。手机文件已内置所有讲义、练习素材和题目，控制台和文档链接需联网。

12 节课按讲义、友商对比、实操验收与随堂练习各占 25% 计算进度。成绩与 HCIE 的 705 道题分开。学习时长统计共用原有计时器；两台设备仍各自保存学习记录。

## 三种推荐学法

1. 从案例开始。先在「实操实验室」运行一次默认配置，阅读失败原因，再回课时查看原理。模拟在设备内执行，不调用云产品。
2. 准备客户交流。在「友商对比」查业务问题，先看产品洞察，再按厂商与关键词筛选。用同一批输入比较权限、时延、成本与回滚证据。
3. 验证掌握程度。完成课内练习，再做产品测验、56 题综合测验与 8 题大会测验。多选须全对。未完成的同类测验可继续，交卷后可逐题回看并重练错题。

## 产品课程

### 华为云码道 · CodeArts Agent

接手一家网店的结算代码，练习给 AI 交代业务规则、规划跨文件改动、复用测试方法和验收交付。

[打开码道官网](https://codearts.huaweicloud.com/) · [官方文档](https://support.huaweicloud.com/codeartsagent/index.html)

**1　给智能体准确的项目背景**（23 分钟，4 题）

网店承诺满 99 元包邮。顾客刚好支付 99 元却被收了 8 元运费。怎样让码道定位到出错的判断，又不把整套订单系统塞进对话？

实操「复现刚好 99 元仍收运费的问题」。在这节课的「动手实操」中打开 `fee.js`、`policy.md`、`run.js`。

**2　用规格驱动跨文件改造**（32 分钟，4 题）

产品经理要求会员满 59 元免邮，普通用户仍为 99 元。前端拿到的是标价，后端用的是实付价。该先让智能体改哪一份文件？

实操「交付一个兼容老调用的会员免邮函数」。在这节课的「动手实操」中打开 `requirements.md`、`run.js`。

**3　规则、技能与 MCP 怎么分工**（27 分钟，4 题）

十个项目都需要运费回归测试，有的只用静态合同，有的还要查询当前活动门槛。怎样复用方法又不把某次促销数字写死在所有项目里？

实操「从两份虚拟合同生成同一套边界表」。在这节课的「动手实操」中打开 `policy-a.md`、`policy-b.md`、`policy-c.md`。

**4　从代码差异到交付评审**（26 分钟，4 题）

助手报告六个测试全通过，评审却发现它连预期金额也一起改了。怎样判断交付质量，哪些动作适合交给钩子执行？

实操「抓住“改了测试才通过”的补丁」。在这节课的「动手实操」中打开 `review.csv`。


#### 产品与对照文档

- [华为云 · 码道 IDE 快速入门](https://support.huaweicloud.com/qs-codeartsagent/codeartsagent_qs_0001.html)
- [华为云 · 智能体对话与规范开发](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0005.html)
- [华为云 · 添加上下文与模式限制](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0009.html)
- [华为云 · 规则的范围与优先级](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0019.html)
- [华为云 · 技能目录与加载机制](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0024.html)
- [华为云 · MCP 服务、传输方式与风险](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0010.html)
- [华为云 · Hooks 事件与加载条件](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0036.html)
- [华为云 · Diff 视图与变更块](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0023.html)
- [华为云 · IDE 套餐与积分管理](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0062.html)
- [Kiro · Steering 与文件匹配](https://kiro.dev/docs/steering/)
- [Kiro · 需求与缺陷规格](https://kiro.dev/docs/specs/)
- [Kiro · 技能发现与激活](https://kiro.dev/docs/skills/)
- [Kiro · Hook 动作类型](https://kiro.dev/docs/hooks/actions/)
- [Qoder IDE · 项目规则](https://docs.qoder.com/zh/user-guide/rules)
- [Qoder · 计划驱动](https://docs.qoder.com/zh/qoder/plan-driven)
- [Qoder · 技能的渐进加载](https://docs.qoder.com/developers/skills/introduction)
- [Qoder · 钩子配置和诊断](https://docs.qoder.com/zh/qoder/hooks)
- [阿里云 · 通义灵码项目规则（历史文档）](https://help.aliyun.com/zh/lingma/rules)
- [阿里云 · Qoder CN 智能体模式](https://help.aliyun.com/zh/lingma/agent)
- [阿里云 · 灵码 Diff View（历史文档）](https://help.aliyun.com/zh/lingma/diffview)
- [GitHub Copilot · IDE 自定义说明](https://docs.github.com/zh/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide)
- [GitHub Copilot · IDE 计划模式](https://docs.github.com/zh/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode?tool=vscode)
- [GitHub Copilot · 代理技能](https://docs.github.com/zh/copilot/concepts/customizations/agent-skills)
- [GitHub Copilot · 钩子及其运行环境](https://docs.github.com/zh/copilot/concepts/customizations/hooks)

### 智果智能体平台 · AgentArts

跟随一家跨境书店上线售后助手，完成退货分流、查单工具接入、用户记忆隔离和新版本验收。

[打开智果控制台](https://console.huaweicloud.com/agentarts/?region=cn-southwest-2#/home/app-library) · [官方文档](https://support.huaweicloud.com/agentarts/)

**1　退货分流与智能体选型**（24 分钟，5 题）

客户说“这套书不想要了”。模型能识别退货意图，能否同时决定该不该退款？

实操「让第 8 天申请走对分支」。在这节课的「动手实操」中打开 `returns.json`。

**2　订单工具接入与权限边界**（27 分钟，5 题）

助手列出了查单工具，执行时却收到后端拒绝。网关连接、工具发现、实际调用分别证明了什么？

实操「查单接口的三段验收」。在这节课的「动手实操」中打开 `tools.json`。

**3　跨会话记忆与租户隔离**（26 分钟，5 题）

同一位读者换了设备，希望继续使用简体中文。另一位读者能否在同一个店铺里看到这条偏好？

实操「用两位虚拟读者验证记忆边界」。在这节课的「动手实操」中打开 `memory.csv`。

**4　效果评估与灰度发布**（30 分钟，5 题）

新版售后助手的答案平均分更高，但有一次绕过了人工复核。应该继续扩大流量吗？

实操「为 v2 写出一次可回退的放量决定」。在这节课的「动手实操」中打开 `release.csv`、`cases.json`。


#### 产品与对照文档

- [华为云 · 智果平台概述](https://support.huaweicloud.com/productdesc-agentarts/agentarts_03_0002.html)
- [华为云 · 三种智能体开发方式](https://support.huaweicloud.com/agentarts_faq/agentarts_09_0029.html)
- [华为云 · Managed Agents（Beta）](https://support.huaweicloud.com/managedagents-agentarts/agentarts_13_0001.html)
- [华为云 · 运行时概述](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_029.html)
- [华为云 · 判断节点与匹配顺序](https://support.huaweicloud.com/lowcode-agentarts/agentarts_05_0066.html)
- [华为云 · 试运行工作流](https://support.huaweicloud.com/lowcode-agentarts/agentarts_05_0051.html)
- [华为云 · 网关、Target 与工具](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_022.html)
- [华为云 · Target 类型选择](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_242.html)
- [华为云 · 调测与调用 MCP Target](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_181.html)
- [华为云 · 调测网关](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_064.html)
- [华为云 · 记忆组织与隔离](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_143.html)
- [华为云 · 长期记忆生成机制](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_142.html)
- [华为云 · 记忆策略概述](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_135.html)
- [华为云 · 通过控制台检索记忆](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_018.html)
- [华为云 · 在 Agent 中集成记忆库](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_115.html)
- [华为云 · 智能体评估介绍](https://support.huaweicloud.com/ops-agentarts/agentarts_14_0023.html)
- [华为云 · 创建离线评估任务](https://support.huaweicloud.com/ops-agentarts/agentarts_14_0086.html)
- [华为云 · 运行时灰度发布](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_136.html)
- [华为云 · 观测运行时](https://support.huaweicloud.com/highcode-agentarts/agentarts_10_034.html)
- [AWS · AgentCore Harness 与 Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html)
- [AWS · 设置 AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-building.html)
- [AWS · 使用 AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-using.html)
- [AWS · 用命名空间组织长期记忆](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/specify-long-term-memory-organization.html)
- [AWS · AgentCore 按需评估](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/on-demand-evaluations.html)
- [阿里云百炼 · Agent 服务概览](https://help.aliyun.com/zh/model-studio/agent-overview)
- [阿里云百炼 · Flow Agent](https://help.aliyun.com/zh/model-studio/flow-agent-introduction)
- [阿里云百炼 · 托管智能体的 MCP 服务](https://help.aliyun.com/zh/model-studio/managed-agents-mcp)
- [阿里云百炼 · 智能体长期记忆](https://help.aliyun.com/zh/model-studio/long-term-memory)
- [阿里云百炼 · Evolution 评测任务](https://help.aliyun.com/zh/model-studio/agenteval-evaluation-task)
- [Google Cloud · Agent Runtime 框架支持](https://docs.cloud.google.com/gemini/platform/build/runtime)
- [Google Cloud · Agent Registry](https://docs.cloud.google.com/agent-registry/overview)
- [Google Cloud · Memory Bank 的作用域](https://docs.cloud.google.com/gemini/platform/scale/memory-bank)
- [Google · agents-cli 评估指南](https://google.github.io/agents-cli/guide/evaluation/)

### 智能数据湖 · AI DataLake

用同一份数据支撑实时处理、批量分析与多模态检索，算清每次扩容的代价。

[AI DataLake 控制台](https://console.huaweicloud.com/fabric/) · [官方文档](https://support.huaweicloud.com/productdesc-aidatalake/aidatalake_08_0002.html)

**1　同一张表，谁能读、谁能算？**（24 分钟，5 题）

零售集团要让营销和财务共用订单数据，月底报表不能被推理任务挤占。为什么分析员能查表，夜间作业却报权限错误？

实操「为一张订单外表做只读权限验收」。在这节课的「动手实操」中打开 `access.csv`。

**2　订单重复入湖，如何查清哪次提交出错**（28 分钟，5 题）

10 点的看板显示 100 单，10 点 05 分变成 198 单。存储目录里多了一批文件，怎样证明这些文件有没有真的进入表？

实操「用两次快照排查重复订单」。在这节课的「动手实操」中打开 `snapshots.sql`、`orders.csv`。

**3　以图搜货，拆开召回率与响应时间**（26 分钟，5 题）

卖家上传一张蓝色运动鞋照片，希望返回同品类、华东有货的 20 双相似鞋。为什么返回的商品很像，却有一半不能卖？

实操「一组小样本，定位搜索漏召回」。在这节课的「动手实操」中打开 `retrieval.csv`。

**4　同样按需，为何停了任务仍在付费？**（24 分钟，5 题）

白天对账稳定占用资源，夜间图片处理偶发冲高。团队已经把任务错峰，为什么本月仍有弹性计算费和空闲费？

实操「复算一天的费用并做一次错峰评审」。在这节课的「动手实操」中打开 `capacity.csv`。


#### 产品与对照文档

- [华为云 · 什么是 AI DataLake 与公测端点矩阵](https://support.huaweicloud.com/productdesc-aidatalake/aidatalake_08_0002.html)
- [华为云 · 工作空间概述与绑定限制](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0037.html)
- [华为云 · 创建 AI DataLake 工作空间](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0001.html)
- [华为云 · SparkSQL 场景的 LakeFormation 授权](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0088.html)
- [华为云 · SparkJob 场景的 LakeFormation 授权](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0089.html)
- [华为云 · Iceberg 表事务与隔离](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0002.html)
- [华为云 · Iceberg Catalog 并发提交流程](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0004.html)
- [华为云 · Iceberg 隐式分区与分区演进](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0007.html)
- [华为云 · Flink 使用 Iceberg 前的准备](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0104.html)
- [华为云 · Flink 查询与写入 Iceberg 的限制](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0108.html)
- [华为云 · Spark 查询快照和时间旅行](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0022.html)
- [华为云 · Spark 管理 Iceberg 快照](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0024.html)
- [华为云 · Aura 引擎端点类型](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0047.html)
- [华为云 · 多模态向量检索方案](https://support.huaweicloud.com/productdesc-aidatalake/aidatalake_08_0032.html)
- [华为云 · Lance 向量索引算法](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0047.html)
- [华为云 · Aura 向量检索参数](https://support.huaweicloud.com/sqlref-aura-aidatalake/aidatalake_061_0268.html)
- [华为云 · Lance 延迟读调优](https://support.huaweicloud.com/devg-aidatalake/aidatalake_05_0084.html)
- [华为云 · 计算资源池与端点适用范围](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0039.html)
- [华为云 · 监控计算资源池](https://support.huaweicloud.com/usermanual-aidatalake/aidatalake_01_0056.html)
- [华为云 · 计算与存储费用构成](https://support.huaweicloud.com/price-aidatalake/aidatalake_12_0001.html)
- [华为云 · 弹性计费与资源规整](https://support.huaweicloud.com/price-aidatalake/aidatalake_12_0002.html)
- [华为云 · 预留资源池计费](https://support.huaweicloud.com/price-aidatalake/aidatalake_12_0003.html)
- [华为云 · 临时存储资源计费](https://support.huaweicloud.com/price-aidatalake/aidatalake_12_0007.html)
- [华为云 · 多作业资源调度计费示例](https://support.huaweicloud.com/price-aidatalake/aidatalake_12_0004.html)
- [华为云 · 停止计费与结算延迟](https://support.huaweicloud.com/price-aidatalake/aidatalake_12_0006.html)
- [AWS · Glue Data Catalog 与 Lake Formation 授权](https://docs.aws.amazon.com/lake-formation/latest/dg/onboarding-lf-permissions.html)
- [阿里云 · DLF 2.0 数据资源授权](https://help.aliyun.com/zh/dlf/dlf-2-0/user-guide/authorization-management)
- [Databricks · Unity Catalog 工作区绑定](https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/workspace-catalog-binding)
- [AWS · Athena 查询 Iceberg 历史版本](https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-time-travel-and-version-travel-queries.html)
- [阿里云 · Flink 访问 OSS Tables](https://help.aliyun.com/zh/oss/user-guide/flink-access-oss-tables)
- [Databricks · 表历史与版本保留](https://docs.databricks.com/aws/en/tables/history)
- [AWS · S3 Vectors 检索流程](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-query.html)
- [阿里云 · OSS 向量读写、检索与过滤](https://help.aliyun.com/zh/oss/user-guide/vector-vectors)
- [Databricks · vector_search SQL 函数](https://docs.databricks.com/aws/en/sql/language-manual/functions/vector_search)
- [AWS · EMR Serverless 预初始化容量](https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/pre-init-capacity.html)
- [阿里云 · MaxCompute 弹性预留 CU](https://help.aliyun.com/zh/maxcompute/user-guide/best-practices-for-elastically-reserved-cus)
- [Databricks · SQL 仓库扩缩与自动停止](https://docs.databricks.com/aws/en/compute/sql-warehouse/create)

## 大会与产品洞察

- 2026.12　AWS re:Invent · Kiro Crew（大会专题）　[把一次需求变更当作一次团队协作](https://aws.amazon.com/blogs/devops/top-sessions-from-the-developer-tools-track-at-aws-reinvent-2026/)
- 2026.12　AWS re:Invent · Bedrock AgentCore（预览能力）　[成本异常要追到具体哪一次调用](https://aws.amazon.com/blogs/machine-learning/reinvent-2026-recap-control-ai-costs-and-govern-agent-fleets-with-amazon-bedrock-agentcore-and-strands/)
- 2026.12　AWS re:Invent · Aurora × S3 Tables（预览能力）　[交易数据入湖，几分钟够不够？](https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/)
- 2026.09　阿里云栖大会 · Qoder（产品演讲）　[从代码补全走到需求澄清和验证](https://developer.aliyun.com/article/1767301)
- 2026.09　阿里云栖大会 · 百炼 Agent Studio（发布与路线图）　[从对话样例走到可恢复的业务流程](https://startup.aliyun.com/info/1093764.html)
- 2026.09　阿里云栖大会 · Kafka × OSS（发布回顾）　[把消息、实时计算和入湖分三段验收](https://www.alibabacloud.com/blog/kafka-beyond-messaging-alibaba-cloud-launches-a-streaming-compute-lake-real-time-data-platform-for-ai_603909)
- 2026.04　Google Cloud Next · Gemini Enterprise Agent Platform（大会发布）　[组织怎样找到、授权和追踪智能体](https://cloud.google.com/blog/topics/google-cloud-next/welcome-to-google-cloud-next26)
- 2026.04　Google Cloud Next · Knowledge Catalog（大会发布）　[相同的 SQL 为什么算出两种收入？](https://cloud.google.com/blog/topics/google-cloud-next/welcome-to-google-cloud-next26)

## 友商选型验证

### AWS Kiro

把会员免邮门槛从 59 改到 69 元，普通订单保持原价。用两个文件和六个边界值，核对 Kiro 与码道分别改了几处无关逻辑。

比较新增失败数、无关文件数、返工轮次。若测试断言被一并改松，本轮不算通过。

### 阿里云 Qoder

让码道与 Qoder 分别读取同一份运费合同。先要求只给计划，批准后只允许改函数，最后让新会话重复执行并核查规则。

比较是否需要手工重贴上下文、是否发生未经确认的改动、第二次执行能否沿用正确约束。

### GitHub Copilot

让两边在不同目录执行同一重构。记录生成前引用到哪些说明，再用独立测试运行结果验证约束。

有规则文件不代表真正生效。检查适用文件、命令执行记录和合并时的独立校验。

### AWS Bedrock AgentCore

同一笔退货先从历史调用链评分，再换版本重跑。区分“旧路径哪里错”和“新实现是否已修复”，对照 AgentArts 的评测集与实际调用。

按一次完整工单核对状态、重复调用和失败成本。单看最终文字无法证明未重复写入。

### 阿里云百炼

用 0、7、8 天和缺失值四个样本对照 Flow Agent 与智果工作流。再关闭一个工具，检查新旧会话能否继续发现或调用它。

只对照相同样本和授权条件。能说明一个失败来自分支、模型或工具，才便于实施回退。

### Google Cloud Agent Platform

在两个测试租户使用同一个用户编号，各写一条相反的语言偏好。用独立会话查询，核对 Google Memory Bank 的范围与 AgentArts 记忆组织。

记录错召回、漏召回、工具调用轨迹与最终答复。业务关键记录需要回查交易系统。

### Databricks

将财务与营销设为两个工作区。记录绑定关系、查询身份和表权限，然后检查历史版本是否可实际读取。用 AI DataLake 对照工作空间、目录和快照。

单独核验目录可见、表可读、历史可恢复。不能仅凭页面上有历史记录就承诺恢复。

### 阿里云 OSS、DLF 与 MaxCompute

分别模拟目录未授权、文件读取失败与计算配额不足。用同一份订单和执行时间表，对照 AI DataLake 的作业身份、端点与资源发放。

列出每次失败停在哪一层，记录错峰后仍在计费的资源，并将存储和计算分开验账。

### AWS 数据与分析服务

先用指定快照查出在售范围，之后才在候选里评估找图效果。与 AI DataLake 的 Aura 对照，给定相同向量、过滤条件与标注集合。

分开报告前五召回率、不合规结果占比、尾时延和空闲计费时间，不用一个总分掩盖硬约束失败。

## 实操边界

实验室只使用虚拟订单。进入官方产品后，请先核对账号、区域、配额和费用。建议只在隔离的测试环境中使用虚构数据，按实验最后一步完成资源清理。点选验收复选框是个人记录，不会代为执行任何云上操作。
