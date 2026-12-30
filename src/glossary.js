const glossary={
'VPC':['虚拟私有云','云上的逻辑隔离网络。可以把它想成有独立门牌和出入口的园区。不同园区要通过明确的连接方式才能互通。'],
'子网':['子网','从一个大地址段中划出的较小范围。比如 10.0.1.0/24 和 10.0.2.0/24 可以同时属于 10.0.0.0/16。'],
'网段':['网段','一组连续的网络地址。例如 10.0.1.0/24 中的 /24 表示前 24 位相同。比较地址能否落入一个范围时，要把斜杠后的前缀也算上。'],
'IPv4':['第四版互联网协议','用 32 位表示一个 IP 地址。常写成四个 0 到 255 之间的十进制数字，例如 10.0.1.10。每段数字占 8 位。'],
'私网 IP':['私网 IP','只在约定的内部网络范围内使用的地址。例如 10.0.1.10。两家公司的内部地址可以重复，但在互联时必须解决歧义。'],
'网卡':['网络接口','服务器连接网络的接口。云服务器可通过虚拟网卡接入子网，网卡上的地址供其他主机寻址。'],
'网关':['网关','数据包离开当前子网时通常先交给的转发节点。网关可能只负责转发，也可能承担地址转换等功能。'],
'路由表':['路由表','一组查询规则。用数据包的目的地址查表，找到匹配网段以及下一步该把包交给谁。'],
'下一跳':['下一跳','转发过程中的下一个接收点。像快递第一站的分拨中心，它可以与最终目的地不同。'],
'对等连接':['VPC Peering','两个 VPC 之间的私网连接。双方还需配置匹配的路由和访问规则。它不会自动成为其他 VPC 的中转站。'],
'端口':['网络端口','同一 IP 上区分不同网络服务的数字。例如 HTTPS 常用 TCP 443。连接时还要看协议，TCP 443 与 UDP 443 是两种不同的通信端点。'],
'TCP':['传输控制协议','先建立连接，再按顺序可靠地传输字节流。排查连接时，常要同时核对源地址、源端口、目的地址、目的端口和协议。'],
'UDP':['用户数据报协议','按数据报发送消息，自身不保证交付和顺序。要实现可靠传输时，需要上层协议提供相应机制。'],
'安全组':['安全组','云资源网卡上的访问规则集合。例如只允许订单应用向数据库发起 TCP 3306 连接。'],
'网络 ACL':['网络访问控制列表','在子网边界统一检查进出流量的规则集合。不同云厂商对响应流量的处理方式可能不同。'],
'SNAT':['源地址转换','改变包的来源地址，必要时也改端口。比如多个私网应用通过一个公网地址访问更新站点。'],
'DNAT':['目的地址转换','改变包的目的地址或端口，把对一个映射地址的访问送到实际服务。'],
'EIP':['弹性公网 IP','可与受支持云资源绑定的公网地址。分配地址、配置转发和放行访问分别解决不同问题。'],
'中转 IP':['中转 IP','私网转换中代表原主机的另一个地址。若两个部门的地址重复，可用不同的中转地址区分彼此。'],
'DNS':['域名系统','根据域名查找对应的记录，例如把商城域名解析到负载均衡入口的 IP 地址。'],
'HTTPS':['加密的 HTTP 通信','浏览器与服务通过 TLS 建立安全连接，再传送网页请求和响应。入口常使用 443 端口。'],
'TLS':['传输层安全协议','提供传输加密、完整性保护和身份验证。负载均衡终止 TLS 后可以读取路径，后端这一段是否再加密需要单独配置。'],
'ELB':['弹性负载均衡','接收入口请求，根据监听和转发规则把流量分到后端服务。可以结合健康检查避开故障实例。'],
'健康检查':['健康检查','定期向后端发出探测，根据返回结果和连续成功、失败次数判断是否适合接收流量。'],
'幂等':['幂等','同一业务请求执行多次，最终效果与执行一次相同。例如客户端重试同一个订单编号时，服务端识别并返回已处理结果，避免重复扣款。']
};
function explain(t){const [name,description]=glossary[t];modal(name,'<p>'+description+'</p><button class="secondary" onclick="closeModal()">继续阅读</button>')}
function annotate(){
 const re=new RegExp(Object.keys(glossary).sort((a,b)=>b.length-a.length).join('|'),'g'),seen=new Set();
 const walk=document.createTreeWalker(document.querySelector('article'),NodeFilter.SHOW_TEXT),nodes=[];
 while(walk.nextNode())if(walk.currentNode.parentElement.closest('p')&&!walk.currentNode.parentElement.closest('.compare,.hint'))nodes.push(walk.currentNode);
 for(const node of nodes){const s=node.nodeValue,fragment=document.createDocumentFragment();let index=0;
 for(const m of s.matchAll(re)){
 const t=m[0];if(seen.has(t))continue;seen.add(t);
 const btn=document.createElement('button');btn.className='term';btn.textContent=t;btn.title='查看术语解释';btn.onclick=()=>explain(t);
 fragment.append(s.slice(index,m.index),btn);index=m.index+t.length
 }
 if(index){fragment.append(s.slice(index));node.replaceWith(fragment)}
 }}
