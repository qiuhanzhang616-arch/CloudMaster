// Local read-only demo. No directory listing, rebuild, upload or external calls.
const os=require('node:os'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {randomBytes}=require('node:crypto'),{spawn}=require('node:child_process');
const html=fs.readFileSync(path.join(__dirname,'index.html'));
const test=process.argv.includes('--self-test'),token='/'+randomBytes(16).toString('hex');
function lan(){return Object.entries(os.networkInterfaces()).flatMap(([name,list])=>list.filter(x=>!x.internal&&!/hyper|wsl|vpn|virtual|vmware|vEthernet/i.test(name)&&x.family==='IPv4'&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(x.address)).map(x=>({name,...x}))).sort((a,b)=>rank(a.name)-rank(b.name))}
function rank(n){return /wi-?fi|wlan|无线局域网/i.test(n)?0:/hyper|wsl|vpn|virtual|vmware|vEthernet/i.test(n)?2:1}
const choices=lan();
let selected=choices[Number(process.argv[2]||1)-1];
if(!selected&&!test){console.log('请先将电脑与 iPhone 接入同一个可信的家庭 Wi-Fi。');process.exit(1)}
const host=test?'127.0.0.1':selected.address;
function qrCode(url){try{
const QR=require(path.join(path.dirname(process.execPath),'node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode'));
const qr=new QR(-1,1);qr.addData(url);qr.make();const n=qr.getModuleCount()+8;
return '<svg width="280" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+qr.modules.map((r,y)=>r.map((v,x)=>v?'M'+(x+4)+' '+(y+4)+'h1v1h-1z':'').join('')).join('')+'"/></svg>'
}catch{return '<p>请在 Safari 中输入下方地址。</p>'}}
let timer,previewFile,closed=false;
const server=http.createServer((req,res)=>{
 const localClient=test||req.socket.remoteAddress.split('.').every((v,i)=>(Number(v)&Number(selected.netmask.split('.')[i]))===(Number(host.split('.')[i])&Number(selected.netmask.split('.')[i])));const found=localClient&&req.url===token&&(req.method==='GET'||req.method==='HEAD');
 res.writeHead(found?200:404,{'Content-Type':'text/html; charset=utf-8','Content-Length':found?html.length:0,'Referrer-Policy':'no-referrer','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"});
 res.end(found?html:undefined);
});
function stop(){
 if(closed)return;closed=true;clearTimeout(timer);
 server.close(()=>{console.log('预览已关闭。');if(previewFile)try{fs.unlinkSync(previewFile)}catch{}});
 server.closeIdleConnections();setTimeout(()=>server.closeAllConnections(),4500).unref()
}
for(let sig of ['SIGINT','SIGTERM','SIGBREAK','SIGHUP'])process.on(sig,stop);
server.on('error',e=>{console.error(e.message);process.exitCode=1});
server.listen(test?0:48751,host,async()=>{
const base='http://'+host+':'+server.address().port,url=base+token;
const qr=qrCode(url);
console.log('缓存：启动时读入内存（无平台存储加速选项） | 自动重建：关闭 | 优雅退出：已注册');
if(test){
try{let r=await fetch(url),buf=Buffer.from(await r.arrayBuffer());if(!html.equals(buf)||!qr.startsWith('<svg')||(await fetch(base+'/')).status!==404||(await fetch(url,{method:'POST'})).status!==404)throw Error('读写边界或二维码自检失败');console.log('回环自检通过。')}finally{stop()}return}
console.log('已选择 '+selected.name+'。仅在可信的本地网络使用。\n'+url+'\n电脑保持此窗口打开。按 Ctrl+C 结束，最多开放 60 分钟。');
timer=setTimeout(stop,60*60000);
previewFile=path.join(os.tmpdir(),'cm-preview-'+randomBytes(8).toString('hex')+'.html');
fs.writeFileSync(previewFile,'<!doctype html><meta charset="utf-8"><title>CloudMaster · 手机预览</title><style>body{background:#f3f7ff;color:#142448;text-align:center;font:16px/1.7 Microsoft YaHei,sans-serif;padding:6vh 20px}main{margin:auto;max-width:560px;padding:30px;background:white;border-radius:24px}a{color:#255be9;overflow-wrap:anywhere}small{color:#637797}b{color:#285bf5}</style><main><b>CloudMaster</b><h1>在 iPhone 上看云网络课程</h1><p>连接电脑所在的 Wi-Fi，用相机扫码后在 Safari 打开。</p>'+qr+'<p><a href="'+url+'">'+url+'</a></p><small>保留命令窗口，预览将在 60 分钟后关闭。<br>此版包含个人题库，仅限本人在可信私网浏览，请勿分享。<br>请只在可信网络使用，预览链接采用 HTTP。</small></main>');
spawn('explorer.exe',[previewFile],{windowsHide:true,detached:true,stdio:'ignore'}).unref()
});
