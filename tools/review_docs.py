import pathlib,re,json,urllib.request as u,concurrent.futures as cf,html,sys,time
root=pathlib.Path('../tmp/audit');root.mkdir(exist_ok=True,parents=True)
lib=json.loads(pathlib.Path('src/library.js').read_text('utf8').split('const services=')[1].split(',chapters=')[0])
def get(url):
 try:
  with u.urlopen(url,timeout=12) as r:return r.read().decode('utf8','replace')
 except:return ''
def toc(c):
 path=root/(c+'.json')
 if path.exists():return
 t=get(f'https://support.huaweicloud.com/{c}/v3_support_leftmenu_fragment.html')
 links={}
 for url,name in re.findall(r'<a [^>]*?p-href="https://support\.huaweicloud\.com/([^"]+\.html)"[^>]*>([^<]+)</a>',t):
  if not re.search('api-|sdk-|/intl/|trouble|permissions-',url):links[url]=html.unescape(name)
 if links:path.write_text(json.dumps([[n,p] for p,n in links.items()],ensure_ascii=False),'utf8')
 else:print('no',c)
if __name__=='__main__':
 codes=sorted(set([v[2].split('/')[3] for v in lib.values() if v[2].endswith('/')]+('architecture caf iec romaconnect roma dms dataartsstudio dis dgc kg hilens nlp swr asm servicecomb anty-ddos aad antiddos aom2 userguide hwsws defss obs cci cloudtable css waf csbs csds'.split() if len(sys.argv)==1 else sys.argv[1:])))
 with cf.ThreadPoolExecutor(5) as p:list(p.map(toc,codes))
