import urllib.request as u,re,json,concurrent.futures as cf,html,sys,pathlib
codes='ecs vpc iam bms deh ims as evs obs sfs rds gaussdb dcs dds cbr sdrs natgateway eip elb er vpn dc cdn dns hss waf dekms kms anti-ddos cfw cce cci swr cse apig dms kafka rabbitmq functiongraph ces lts cts apm aom mrs dws dli dataartsstudio modelarts ma-studio mgn smn sms oms drs cdm des mgc cdm dis ges costcenter bss eps rms tms css cloudtable gaussdbfornosql'.split()
def fetch(url):
 try:
  r=u.urlopen(url,timeout=9)
  t=html.unescape(r.read().decode('utf8','ignore'))
  return t
 except:return ''
def check(code):
 s=fetch('https://support.huaweicloud.com/'+code+'/')
 t=fetch('https://www.huaweicloud.com/product/'+code+'.html')
 links=list(dict.fromkeys(re.findall(r'(?:https:)?//console\.huaweicloud\.com/([^"\'<> ]+)',t+s)))
 useful=[x for x in links if len(x)<130 and not re.match(r'ticket|marketplace|mc/|\?|/|billing|usercenter|support|account|console|develop|hws|intl|coc/|iam/#/login',x)]
 title=re.search(r'<title[^>]*>([^<]+)',s)
 return [code,title[1].strip()[:38] if title else '-',useful[:18]]
file=pathlib.Path('../tmp/bank/links.json')
with cf.ThreadPoolExecutor(6) as pool:
 out=list(pool.map(check,dict.fromkeys(codes)))
 file.write_text(json.dumps(out,ensure_ascii=False),'utf8')
 for a,b,c in out:print(a,b[:10],' '.join(c[:3])[:110])
