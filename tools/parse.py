import json,pathlib as pl,re,collections
work=pl.Path('../tmp/bank')
pages=json.loads((work/'pages.json').read_text('utf8'))
s='';img={};bounds=[]
import pypdfium2 as pdf
doc=pdf.PdfDocument(str(next(pl.Path('../讨论软件形式').glob('*.pdf'))))
for i,p in enumerate(pages):
 bounds.append(len(s))
 text=p['text']
 if p['imgs']:
  page=doc[i];t=page.get_textpage();full=t.get_text_range()
  lines=[];offset=0
  for line in full.splitlines(keepends=True):
   if line.strip() and '禁止外传' not in line:
    j=offset+len(line)-len(line.lstrip())
    l,b,r,h=t.get_charbox(j)
    lines.append((b,line.strip()))
   offset+=len(line)
  for k,(x,b,r,h) in enumerate(p['imgs']):
   if r-x<20 or h-b<12:continue
   id=f'{i+1}-{k}'
   img[id]=[x,b,r,h]
   pos=next((z for z,(y,line) in enumerate(lines) if y<(b+h)/2),len(lines));lines.insert(pos,((b+h)/2,'【图'+id+'】'))
  text='\n'.join(line for pos,line in lines)
  t.close();page.close()
 s+=text+'\n'
marks=[]
for m in re.finditer(r'(?m)^(\d+)[.．、]\s*',s):
 if int(m[1])==len(marks)+1:marks.append(m)
print('marks',len(marks));assert len(marks)==705
def norm(t):
 t=re.sub(r'\s*[\(（]\s*#\s*(?:IECSSA-?\s*\d*|[单多填判匹][选空判断配题]+)\s*[\)）]','',t)
 return re.sub(r'(?<=[\u4e00-\u9fff])\n(?=[\u4e00-\u9fff])','',t.strip()).replace('\n',' ').replace('\ufffe','').strip()
out=[]
for i,m in enumerate(marks):
 chunk=s[m.end():marks[i+1].start() if i<704 else len(s)]
 q,tail=chunk.split('参考答案：')
 a,_,exp=tail.partition('答案解析：')
 a=a.strip(' \n*').replace('，',',').replace(' ','')
 e=norm(exp)
 parts=re.split(r'\s*(None|[A-H1-9])\s*[:：]',q.strip(' \n*'))
 stem=norm(parts[0]);opts={k:norm(v) for k,v in zip(parts[1::2],parts[2::2]) if k!='None'}
 if '' in str(opts)+stem or len(opts)!=len(parts)//2 and opts or not opts and 'None' not in q: print('check',i+1,list(opts),stem[:42])
 typ='填空' if not opts else '匹配' if '_' in a else '判断' if len(opts)==2 and opts.get('A','').strip() in ('对','正确') else '多选' if ',' in a else '单选'
 if typ!='填空' and not all(k in opts for k in re.split('[,_]',a)):print('key',i+1,a,list(opts))
 if typ=='匹配' and set(opts)!=set(re.split('[,_]',a)):print('partial',i+1,a,opts)
 out.append(dict(id=i+1,page=sum(x<=m.start() for x in bounds),stem=stem,opts=opts,key=a,why=e,kind=typ))
print(collections.Counter(q['kind'] for q in out))
print('2 choices',[(q['id'],q['opts']) for q in out if q['kind']=='单选' and len(q['opts'])==2][:5])
print('img',[(q['id'],k) for q in out for k in ('key','opts','stem') if '【图' in str(q[k])])
(work/'q.json').write_text(json.dumps(out,ensure_ascii=False),'utf8')
(work/'img.json').write_text(json.dumps(img),'utf8')

