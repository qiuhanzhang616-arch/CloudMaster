from review_docs import *
def resolve(k):
 if k in custom:n,p=custom[k]
 else:
  c,j=re.fullmatch(r'(.+?)(\d+)',k.replace('_','')) .groups()
  if k.startswith('hss2.0_'):c,j=k.split('_')
  n,p=json.loads((root/(c+'.json')).read_text('utf8'))[int(j)]
 return [n,p if p.startswith('https:') else 'https://support.huaweicloud.com/'+p]
def verify(k):
 n,p=refs[k];cache=root/('doc-'+k+'.txt')
 if cache.exists():return
 t=get(p)
 m=re.search(r'<title[^>]*>(.*?)</title>',t,re.S|re.I)
 if not m or '404' in m[1] or '页面不存在' in m[1]:
  print(k,n,p,'invalid',flush=True);return
 article=re.split(r'<article(?:\s[^>]*)?>',t,maxsplit=1)[-1].split('</article>')[0]
 t=re.sub(r'<(script|style)\b.*?</\1>',' ',article,flags=re.S|re.I)
 s=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',t))).strip()
 cache.write_text(m[1]+'\n'+s,'utf8')
if __name__=='__main__':
 custom=json.loads(pathlib.Path('tools/refs.json').read_text('utf8'))
 records=json.loads(pathlib.Path('tools/review-notes.json').read_text('utf8'))
 keys=sorted(set(k for _,L,_ in records for k in L))
 refs={k:resolve(k) for k in keys}
 (root/'resolved.json').write_text(json.dumps(refs,ensure_ascii=False),'utf8')
 print(len(refs),flush=True)
 with cf.ThreadPoolExecutor(6) as pool:list(pool.map(verify,keys))
