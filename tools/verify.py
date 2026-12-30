import json,urllib.request as u,re,concurrent.futures as cf,pathlib,urllib.error
d=json.loads(pathlib.Path('src/library.js').read_text('utf8').split('const services=')[1].split(',chapters=')[0])
def check(t):
 k,url=t
 try:
  req=u.Request(url.split('#')[0],headers={'User-Agent':'Mozilla/5.0'})
  with u.urlopen(req,timeout=12) as r:
   text=r.read(200000).decode('utf8','ignore')
   m=re.search('<title.*?>([^<]*)',text)
   return [k,r.status,m[1].strip()[:50] if m else '-',url]
 except Exception as e:return [k,0,str(e)[:75],url]
with cf.ThreadPoolExecutor(7) as pool:
 tasks={x:[] for _,a,b in d.values() for x in (a,b)}
 ret=list(pool.map(check,[(k,x) for k,x in enumerate(tasks)]))
pathlib.Path('../tmp/bank/http.json').write_text(json.dumps(ret,ensure_ascii=False),'utf8')
print(len(ret))
for _,status,n,x in ret:
 if status!=200 or '404' in n or '不存在' in n:print(status,n,x)
