import json,re,pathlib as pl,base64,io,pypdfium2 as pdf,collections
work=pl.Path('../tmp/bank')
Q=json.loads((work/'q.json').read_text('utf8'))
topics=json.loads(pl.Path('tools/topics.json').read_text('utf8'))
images=json.loads((work/'img.json').read_text('utf8'))
mapping={id:k for k,v in topics.items() for id in v}
assert len(mapping)==705==sum(map(len,topics.values()))
Q[244].update(key='SDK',why='https://support.huaweicloud.com/productdesc-modelarts/modelarts_01_0007.html 【图109-1】')
Q[199]['stem']='某测试页面将用户输入的脚本当成网页内容执行，出现如图所示的回显。以下描述正确的是哪些项？【图89-0】'
Q[326]['stem']=Q[326]['stem'].replace('场景架构如下图所示','架构为 OBS 对接 HPC，使用并行文件访问和数据快递（原卷此处没有附图，此为补充文字）')
Q[441]['stem']=Q[441]['stem'].replace('下图所示的','所列')
Q[424]['stem']=Q[424]['stem']
for q in Q:
 q['topic']=mapping[q['id']]
 q['why']=re.sub(r'(?<=\w)-\s+(?=\w)','-',q['why'])
 assert '\n' not in q['key']
 if q['kind']=='匹配':assert sorted(k[2:] for k in q['key'].split(','))==sorted(k for k in q['opts'] if k.isdigit())
 if q['kind'] in ['多选','单选','判断']:assert all(k in q['opts'] for k in q['key'].split(','))
 if q['kind']=='填空':assert not q['opts']
 assert all(q['opts'].values()) and q['stem']
p=next(pl.Path('../讨论软件形式').glob('*.pdf'));doc=pdf.PdfDocument(str(p))
assets={}
for id,(x,b,r,h) in images.items():
 page=doc[int(id.split('-')[0])-1];w,H=page.get_size()
 if r-x<25 or h-b<10:continue
 im=page.render(scale=2.7,crop=(max(x,0),max(b,0),max(w-r,0),max(H-h,0))).to_pil().convert('RGB')
 buf=io.BytesIO();im.save(buf,format='WEBP',quality=82,method=2);assets[id]=base64.b64encode(buf.getvalue()).decode()
 page.close()
refs=set(re.findall('【图([0-9-]+)】',str(Q)))
print(len(assets),'missing figures',refs-set(assets))
js='const BANK='+json.dumps(Q,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';\nconst FIGS='+json.dumps(assets)+';\n'
pl.Path('src/bank.js').write_text(js,'utf8')
print('bytes',len(js),'no explanation',sum(not q['why'] for q in Q))
print('kinds',collections.Counter(q['kind'] for q in Q))
print([(q['id'],q['key']) for q in Q if q['kind']=='填空'])
