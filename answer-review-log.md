# 答案复核记录

本版 705 题均有题目专属文字解释，含原卷没有解析的 263 题。可在「题库索引」中搜题号后点「看解析」，也可以在作答后查看。原卷内容保留在可展开的资料区。

## 判分范围

- 660 题计分，其中 12 题使用修订答案。练习与章测共用判分规则。章测保留原题量，按计分题答对数除以计分题总数计算百分比。
- 45 题尚缺条件或存在矛盾，保留原始答案供对照，不计对错、不自动进入错题本。完成这类题仍计入课时练习进度。
- 旧章测保留了作答选项的，在当前浏览器重新打开新版后可重新统计。单题练习旧版仅存对错，发生修订时保留已练记录、取消旧判分，需重答才能确定新结果。
- 题面与历史资料来自个人题库。技术文档用于核对产品能力、版本限制和概念。依据题意作出的选项判断不能代表认证机构发布的答案。核查包含题号与选项完整性、相似题交叉比较、原图与文字冲突分析、产品文档对照。仅检查链接可访问不能证明每项表述正确。
- 第 1 题按用户订正及图示采用 ABCD。第 326 题保留 C。其余修订见下表；右栏均可点击。匹配题按字母指向数字显示。

## 修订清单

| 题号 | 原卷 | 本版 | 判定理由 | 查阅资料 |
|---|---|---|---|---|
| 1 | A、B、C | A、B、C、D | 用户订正 · 原卷配图列有性能 | [卓越架构设计](https://support.huaweicloud.com/usermanual-caf/caf_01_0039.html)、[性能效率支柱简介](https://support.huaweicloud.com/usermanual-architecture/architecture_04_0001.html) |
| 18 | A、B、C、D | A、B、C | UGO 的评估项目指南明确建议不用 SYS 账号 | [UGO · 创建评估项目](https://support.huaweicloud.com/qs-ugo/ugo_02_0006.html)、[UGO · 转换配置与表空间映射](https://support.huaweicloud.com/usermanual-ugo/ugo_03_0033.html)、[查看数据库评估结果](https://support.huaweicloud.com/qs-ugo/ugo_02_0008.html) |
| 26 | A、B、C、D | A、B、D | 区分微服务应用框架与持续集成工具 | [Spring Cloud · 分布式应用能力](https://docs.spring.io/spring-cloud/docs/current/reference/html/)、[GitHub 文档 · 持续集成](https://docs.github.com/zh/actions/get-started/continuous-integration)、[什么是应用服务网格](https://support.huaweicloud.com/productdesc-asm/asm_productdesc_0001.html)、[什么是云容器引擎](https://support.huaweicloud.com/productdesc-cce/cce_productdesc_0001.html) |
| 257 | A、B、C | A、B | 选错项 · 支持的裸金属机型可以挂载 SCSI 共享盘 | [裸金属服务器挂载磁盘时有什么限制？](https://support.huaweicloud.com/bms_faq/bms_faq_0044.html)、[应用场景](https://support.huaweicloud.com/productdesc-bms/bms_pd_0002.html)、[主机监控简介](https://support.huaweicloud.com/usermanual-ces/zh-cn_topic_0078721772.html) |
| 280 | A | B | 更新控制器职责 · 按更新已有副本理解 | [Kubernetes · replicaset](https://kubernetes.io/zh-cn/docs/concepts/workloads/controllers/replicaset/)、[Kubernetes · deployment](https://kubernetes.io/zh-cn/docs/concepts/workloads/controllers/deployment/) |
| 294 | A、B、C、D、E | B、C、E | 按 CDN 常用正向解析及别名解释，E 的 CMAME 按 CNAME 识别 | [解析记录类型及配置规则](https://support.huaweicloud.com/usermanual-dns/dns_usermanual_0601.html)、[工作原理](https://support.huaweicloud.com/productdesc-cdn/cdn_01_0109.html) |
| 369 | A | B | 按计算与实时持久读写两项需求综合判断 | [Spark基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_000801.html)、[HBase基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_001001.html)、[Storm基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_001401.html) |
| 452 | A→3、B→4、C→2、D→1 | A→2、B→3、C→4、D→1 | 按典型用途一一匹配，属于教学推断 | [Flink基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_003401.html)、[Kafka基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_001301.html)、[Loader基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_001701.html)、[典型应用场景](https://support.huaweicloud.com/productdesc-dcs/dcs-pd-200713002.html) |
| 501 | A | B | 按安全防护充分性判断，路由可达不等于安全授权 | [对等连接配置建议](https://support.huaweicloud.com/usermanual-vpc/zh-cn_topic_0046809840.html)、[VPC访问控制概述](https://support.huaweicloud.com/usermanual-vpc/zh-cn_topic_0052003963.html) |
| 553 | A | B | 华为云 FAQ 明确区分训练与端云应用 | [HiLens与ModelArts的关系](https://support.huaweicloud.com/hilens_faq/hiLens_03_0075.html)、[什么是ModelArts](https://support.huaweicloud.com/productdesc-modelarts/modelarts_01_0001.html) |
| 625 | A、B、D | A、B | 官方故障排查明确时间来源，排除 D | [操作系统监控数据滞后](https://support.huaweicloud.com/intl/zh-cn/ally-visitor-1-usermanual-ces/ces_faq_0023.html)、[华为云有没有提供NTP服务器，怎样配置？](https://support.huaweicloud.com/ecs_faq/zh-cn_topic_0093971249.html) |
| 670 | A、B、C、D | A、C、D | 按回源割接方案判断，业务切流需单独执行 | [使用“回源配置方案”迁移增量对象数据](https://support.huaweicloud.com/bestpractice-oms/oms_01_0035.html)、[迁移任务组简介](https://support.huaweicloud.com/usermanual-oms/oms_01_00020.html)、[在什么条件下使用基于评估创建迁移任务？](https://support.huaweicloud.com/oms_faq/oms_faq_0009.html) |

## 两道示例

### 第 1 题 · A、B、C、D

题干问企业在云转型时“关注什么”。原卷配图明确列出扩展性、高可用、性能、安全和成本五项。四个选项分别落在其中四项，高可用没有单列选项，因此本题按 A、B、C、D 判分。

A · 成本　核算设备前期支出（CAPEX）与长期运营费用，在预算内获得合适的资源。

B · 扩展性　访问高峰时能否增加实例、低谷时能否释放，多大程度上取决于应用能不能拆分与扩展。

C · 安全　上云后仍需管理身份、访问边界及数据保护，评估合规要求。

D · 性能　上云前后应比较响应时间、吞吐量和峰值承载能力。配图明确把性能列为关注点。选中这一维度，不等于普通租户可以直接实时调优底层物理设备。

本题按你提供的订正和原卷图示修订。华为云资料支持把性能效率纳入架构评估，不能据此认定 D 的完整措辞是官方标准答案。

可对照 [卓越架构设计](https://support.huaweicloud.com/usermanual-caf/caf_01_0039.html)、[性能效率支柱简介](https://support.huaweicloud.com/usermanual-architecture/architecture_04_0001.html)。

### 第 326 题 · C

选 C。识别阶段要看“管理的对象”。单机阶段按物理服务器逐台配置；整合阶段将 CPU、内存、存储等抽象为虚拟资源，纳入统一资源池；云化阶段在池化之上提供按需申请、编排、计量等服务。

A · 错在利用率　单机物理部署中，闲置的服务器资源通常不能直接调度给另一台机器。多团队协作也不保证利用率高。

B · 错在绝对化　自助申请和自动化减少了工单，却仍有监控、治理、故障处理及运行成本。

C · 资源整合的识别条件　把多台主机的计算、存储和网络虚拟化，纳入资源池，由管理平台统一分配和回收。

D · 阶段错位　大规模资源整合依赖池化，自动弹性还需要策略和编排，不能归到按物理机逐台部署的阶段。

例子　原来要逐台查找空闲服务器。整合后，调度器能在多个宿主机中选择一台容量足够的机器。如果业务方还能自助申请，平台按配额自动开通并记录用量，就进一步具备了云服务的交付能力。

可对照 [系统架构](https://support.huaweicloud.com/productdesc-defss/defss_01_0004.html)、[云运营模式](https://support.huaweicloud.com/usermanual-caf/caf_01_0061.html)、[成本规划与计划](https://support.huaweicloud.com/basics-cost/geginner_0000001_02.html)。

## 存疑题

| 题号 | 原卷 | 待核对的关键点 | 对照资料 |
|---|---|---|---|
| 22 | B、D | 覆盖策略未指定，D 与比较规则相反 | [迁移是否会影响目的端桶的已有数据？](https://support.huaweicloud.com/oms_faq/oms_faq_6219.html) |
| 35 | D | 四项中无明确唯一错误项 | [产品功能](https://support.huaweicloud.com/productdesc-dli/dli_01_0698.html)、[Spark基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_000801.html) |
| 47 | C | 原卷判分与所附解析矛盾 | [RDS数据库](https://support.huaweicloud.com/rds/) |
| 62 | D | 灰度目标的排除条件不唯一 | [RES15-04 灰度部署和升级](https://support.huaweicloud.com/usermanual-architecture/architecture_02_0108.html) |
| 67 | C | 缺少接口兼容和容量前提 | [创建无状态负载（Deployment）](https://support.huaweicloud.com/usermanual-cce/cce_10_0047.html)、[什么是应用性能管理服务](https://support.huaweicloud.com/productdesc-apm2/apm_01_0002.html) |
| 105 | B、D | 原卷图支持 B，不能将 B 直接列作错误 | [OBS的数据冗余存储方式是什么？](https://support.huaweicloud.com/obs_faq/obs_faq_0073.html) |
| 132 | C | 队列与弹性资源池计费口径有版本差异 | [按需计费的弹性资源池，如果没提交作业运行就不计费？](https://support.huaweicloud.com/price-dli/dli_12_0028.html)、[应用场景](https://support.huaweicloud.com/productdesc-dli/dli_07_0002.html) |
| 147 | B | 未说明调度、成本和运行条件 | [应用场景](https://support.huaweicloud.com/productdesc-cci2/cci_03_1004.html)、[什么是云容器引擎](https://support.huaweicloud.com/productdesc-cce/cce_productdesc_0001.html) |
| 159 | A、B、C | 兼容范围和分片承诺缺少版本约束 | [什么是分布式数据库中间件](https://support.huaweicloud.com/productdesc-ddm/ddm_01_0001.html)、[数据层迁移方案](https://support.huaweicloud.com/usermanual-caf/caf_01_0140.html) |
| 186 | A | 营销方案范围不明确 | [应用场景](https://support.huaweicloud.com/productdesc-ges/ges_04_0004.html)、[应用场景](https://support.huaweicloud.com/productdesc-dli/dli_07_0002.html) |
| 191 | A | 多个协议的分层表述存在歧义 | [什么是DDoS攻击](https://support.huaweicloud.com/productdesc-aad/aad_01_0006.html) |
| 201 | A | 预算未量化，无法排除常开备用 | [RES03-03 对接容灾仲裁，支持自动切换](https://support.huaweicloud.com/usermanual-architecture/architecture_02_0029.html)、[设计切换方案](https://support.huaweicloud.com/usermanual-caf/caf_01_0141.html) |
| 214 | A、D | 缺少旧版模型的明确映射 | [资源监控使用说明](https://support.huaweicloud.com/usermanual-aom/aom_02_005001.html)、[产品功能](https://support.huaweicloud.com/productdesc-aom2/aom_01_0055.html) |
| 263 | C | 未指定 C6 适用区域和时期 | [使用限制](https://support.huaweicloud.com/productdesc-sdrs/zh-cn_topic_0110981899.html)、[【停售公告】SDRS同步复制特性停售公告](https://support.huaweicloud.com/bulletin-sdrs/sdrs_08_0001.html) |
| 267 | D | 选项没有列出实际配置的 CNAME 域名 | [工作原理](https://support.huaweicloud.com/productdesc-cdn/cdn_01_0109.html) |
| 282 | A、B、C | 工具举例与数据库类型存疑 | [跨区域复制](https://support.huaweicloud.com/obs_faq/obs_03_0016.html)、[实时灾备](https://support.huaweicloud.com/productdesc-drs/drs_01_1305.html)、[MySQL复制原理](https://dev.mysql.com/doc/refman/8.4/en/replication.html) |
| 287 | D | 刷新和自动覆盖混为一谈 | [缓存刷新](https://support.huaweicloud.com/usermanual-cdn/cdn_01_0112.html) |
| 306 | A、B、C、D、E | 离线分析与流计算语境有歧义 | [YARN基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_005101.html)、[Hive基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_001101.html)、[应用场景](https://support.huaweicloud.com/productdesc-dli/dli_07_0002.html) |
| 323 | A、C、D | 缺少 IDC 模型的具体出处 | [云化成熟度评估模型](https://support.huaweicloud.com/usermanual-caf/caf_01_0019.html) |
| 329 | A | 缺少可资本化条件 | [云化收益分析](https://support.huaweicloud.com/intl/zh-cn/usermanual-caf/caf_01_0022.html)、[成本规划与计划](https://support.huaweicloud.com/basics-cost/geginner_0000001_02.html) |
| 363 | A、B、C、D | 实时删除与分析场景混淆 | [Loader基本原理](https://support.huaweicloud.com/productdesc-mrs/mrs_08_001701.html)、[应用场景](https://support.huaweicloud.com/productdesc-dws/dws_01_00013.html)、[产品功能](https://support.huaweicloud.com/productdesc-obs/obs_03_0151.html) |
| 382 | D | 镜像只读层和容器可写层符合 Docker 说明 | [Docker镜像层与可写层](https://docs.docker.com/engine/storage/drivers/)、[Docker构建镜像](https://docs.docker.com/reference/cli/docker/image/build/)、[Docker保存镜像](https://docs.docker.com/reference/cli/docker/image/save/) |
| 392 | D | 没有限定主备还是双活 | [RES04-01 定义应用系统的容灾目标RPO与RTO](https://support.huaweicloud.com/usermanual-architecture/architecture_02_0033.html) |
| 403 | A、C、D | 告警时间与查询时间不匹配 | [Mysql数据库](https://support.huaweicloud.com/productdesc-apm2/apm_01_0044.html)、[通过查看调用链来定位请求异常原因](https://support.huaweicloud.com/bestpractice-apm2/apm_08_0002.html) |
| 454 | C | 选项语义重叠 | [系统架构](https://support.huaweicloud.com/productdesc-defss/defss_01_0004.html)、[性能效率支柱简介](https://support.huaweicloud.com/usermanual-architecture/architecture_04_0001.html) |
| 470 | A | Notebook 能力随产品版本变化 | [什么是ModelArts](https://support.huaweicloud.com/productdesc-modelarts/modelarts_01_0001.html) |
| 476 | A、B | 异地备份不保证零丢失，切换也非瞬时完成 | [同步复制和异步复制的区别是什么？](https://support.huaweicloud.com/sdrs_faq/sdrs_faq_0029.html)、[应用场景](https://support.huaweicloud.com/productdesc-cbr/cbr_01_0005.html) |
| 478 | A | 未说明 RDS 自动伸缩适用范围 | [什么是分布式数据库中间件](https://support.huaweicloud.com/productdesc-ddm/ddm_01_0001.html) |
| 482 | B | 迁移方向取决于连接器 | [应用场景](https://support.huaweicloud.com/productdesc-cdm/cdm_01_0002.html)、[什么是云数据迁移](https://support.huaweicloud.com/productdesc-cdm/cdm_01_0143.html) |
| 505 | B | 缺少旧课件内部子系统清单 | [QingTian系统组件](https://support.huaweicloud.com/twp-ecs/ecs_twp_0005.html) |
| 533 | A | 没有明确删除关联云盘和备份的选项 | [云硬盘快照](https://support.huaweicloud.com/productdesc-evs/zh-cn_topic_0066809008.html)、[应用场景](https://support.huaweicloud.com/productdesc-cbr/cbr_01_0005.html) |
| 546 | B | 原始题干示例残缺 | [TP99术语表](https://support.huaweicloud.com/intl/en-us/pcre_gls/index.html?product=sms) |
| 547 | A | 无法推出固定部署组合 | [创建HPA策略](https://support.huaweicloud.com/usermanual-cce/cce_10_0208.html)、[什么是FunctionGraph](https://support.huaweicloud.com/productdesc-functiongraph/functiongraph_01_0100.html) |
| 574 | C | 未区分网络拥塞与应用请求过载 | [什么是DDoS高防](https://support.huaweicloud.com/productdesc-aad/aad_01_0004.html)、[配置CC攻击防护规则防御CC攻击](https://support.huaweicloud.com/usermanual-waf/waf_01_0009.html) |
| 580 | A | 主备和性能提升不等价，缺少压测基线 | [什么是云数据库GaussDB](https://support.huaweicloud.com/productdesc-gaussdb/gaussdb_01_003.html)、[RDS数据库](https://support.huaweicloud.com/rds/) |
| 599 | D | 给定顺序与现行流程不完全一致 | [灰度发布](https://support.huaweicloud.com/qs-asm/asm_qs_0009.html) |
| 617 | A、B | 仅凭日活无法判断网关规格 | [产品规格](https://support.huaweicloud.com/productdesc-natgateway/zh-cn_topic_0086739763.html)、[什么是SNAT连接数？](https://support.huaweicloud.com/natgateway_faq/nat_faq_0002.html) |
| 621 | A、B、C、D | 攻击后恢复与主动拦截语义不同 | [应用场景](https://support.huaweicloud.com/productdesc-cbr/cbr_01_0005.html) |
| 631 | A、D | 组件与单个实例混用，与 214 同题 | [资源监控使用说明](https://support.huaweicloud.com/usermanual-aom/aom_02_005001.html)、[产品功能](https://support.huaweicloud.com/productdesc-aom2/aom_01_0055.html) |
| 637 | A | 目标组织名称与所有候选不符 | [页面上传镜像](https://support.huaweicloud.com/usermanual-swr/swr_01_0012.html)、[Docker推送镜像](https://docs.docker.com/reference/cli/docker/image/push/) |
| 663 | B、C、D | 交易类型、请求实例及分位点表述不清 | [基本概念](https://support.huaweicloud.com/productdesc-apm2/apm_01_0005.html)、[通过全局拓扑图查看组件间调用关系](https://support.huaweicloud.com/usermanual-apm2/apm_07_0234.html) |
| 669 | D | 时间上限与可能达到的耗时混淆 | [同步复制和异步复制的区别是什么？](https://support.huaweicloud.com/sdrs_faq/sdrs_faq_0029.html)、[应用场景](https://support.huaweicloud.com/productdesc-cbr/cbr_01_0005.html) |
| 680 | D | 短期采购建议和工具能力均有合理性 | [成本和使用量预测](https://support.huaweicloud.com/usermanual-cost/costcenter_000014.html)、[计费模式概述](https://support.huaweicloud.com/price-ecs/ecs_billing_2001.html) |
| 695 | B | 命令可行性与推荐方案混淆 | [容器镜像迁移方案概述](https://support.huaweicloud.com/bestpractice-swr/swr_bestpractice_0011.html)、[使用docker命令迁移镜像至SWR](https://support.huaweicloud.com/bestpractice-swr/swr_bestpractice_0012.html) |
| 699 | A | 容灾站运行前提缺失 | [RES04-01 定义应用系统的容灾目标RPO与RTO](https://support.huaweicloud.com/usermanual-architecture/architecture_02_0033.html)、[RES04-04 定期进行容灾演练，以检查恢复能否满足容灾目标](https://support.huaweicloud.com/usermanual-architecture/architecture_02_0036.html) |
