import pypdfium2 as pdf, pathlib as pl,json, re
p=next(pl.Path('../讨论软件形式').glob('*.pdf'))
doc=pdf.PdfDocument(str(p))
work=pl.Path('../tmp/bank'); work.mkdir(parents=True,exist_ok=True)
pages=[]
for i,page in enumerate(doc):
 t=page.get_textpage()
 text=t.get_text_range().replace('\r','').replace('禁止外传，违者必究','').strip()
 text=re.sub(r'\n+','\n',text)
 images=[list(o.get_pos() if hasattr(o,'get_pos') else o.get_bounds()) for o in page.get_objects(filter=[3])]
 pages.append({'text':text,'imgs':images})
 t.close();page.close()
(work/'pages.json').write_text(json.dumps(pages,ensure_ascii=False),encoding='utf8')
print(len(pages),sum(len(d['imgs']) for d in pages))
for i in [0,1,120,264,276]:print(i,pages[i]['text'][:260],pages[i]['imgs'][:3])

