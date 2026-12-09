from pathlib import Path
import json, subprocess, math
from openpyxl import load_workbook
from pypdf import PdfReader
import pdfplumber
from PIL import Image,ImageDraw
base=Path(__file__).parent/'artifacts';qa=Path(__file__).parent/'qa';qa.mkdir(exist_ok=True)
poppler='/Users/haekal/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/override/pdftoppm'
results=[]
for file in sorted(base.glob('*.xlsx')):
 w=load_workbook(file,data_only=False); assert all(c.data_type!='f' for s in w for row in s for c in row)
 s=w.worksheets[0]
 if file.stem=='ALAT_DATA': assert s.max_column==10 and s.max_row==10; assert s['A5'].is_date
 if file.stem.startswith('ALAT_REKAP'):
  assert s.max_column==23 and s.max_row==9; assert s['B5'].is_date
  assert any(s.cell(r,8).value=='00123' and s.cell(r,8).data_type=='s' for r in range(5,10))
  assert any(s.cell(r,13).value==0 and s.cell(r,13).data_type=='n' for r in range(5,10))
 if file.stem=='ALAT_REKAP_LONG':
  row=next(r for r in range(5,10) if 'AKHIR_RUSAK' in str(s.cell(r,11).value));assert 'AKHIR_KEGIATAN' in s.cell(row,21).value;assert s.cell(row,20).value.startswith('=TEKS DUMMY');assert s.cell(row,20).data_type=='s'
 if file.stem=='BBM_REKAP': assert s.max_column==6 and s.max_row==8; assert sum(s.cell(r,6).value for r in range(5,9))==41
 results.append({'file':file.name,'sheets':len(w.worksheets),'formulaCells':0,'typedCells':'PASS'})
for file in sorted(base.glob('*.pdf')):
 r=PdfReader(file);text='\n'.join(p.extract_text() or '' for p in r.pages);assert 'DATA DUMMY' in text and 'Estimasi' in text
 if file.stem=='ALAT_REKAP_LONG':
  for marker in ['AKHIR_RUSAK','AKHIR_PEKERJAAN','AKHIR_KEGIATAN']: assert marker in text,marker
 with pdfplumber.open(file) as pdf:
  small=[];outside=[]
  for i,p in enumerate(pdf.pages):
   for c in p.chars:
    if c.get('text','').strip() and c['size']<8:small.append(i+1)
    if c.get('text','').strip() and (c['x0']<10 or c['x1']>p.width-10 or c['top']<10 or c['bottom']>p.height-10):outside.append(i+1)
  assert not small,(file.name,'font under 8pt',small);assert not outside,(file.name,'outside page',outside)
 folder=qa/file.stem;folder.mkdir(exist_ok=True);subprocess.run([poppler,'-scale-to','440','-png',str(file),str(folder/'page')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 imgs=sorted(folder.glob('page-*.png'),key=lambda p:int(p.stem.split('-')[-1]));assert len(imgs)==len(r.pages)
 thumb_w,thumb_h=460,345;contact=Image.new('RGB',(thumb_w*3,thumb_h*math.ceil(len(imgs)/3)),'#dfe5e0');draw=ImageDraw.Draw(contact)
 for i,p in enumerate(imgs):
  img=Image.open(p);img.thumbnail((440,315));xx=(i%3)*thumb_w+10;yy=(i//3)*thumb_h+25;contact.paste(img,(xx,yy));draw.text((xx,yy-18),file.stem+' / '+str(i+1),fill='#111111')
 contact.save(qa/(file.stem+'-contact.png'))
 results.append({'file':file.name,'pages':len(r.pages),'longTextEndMarkers':'PASS' if file.stem.endswith('LONG') else None,'textWithinPage':True,'minimumBodyTextAtLeast8pt':True,'renderedAllPages':True})
(qa/'HASIL.json').write_text(json.dumps({'provider':'LOCAL_CHROMIUM_PDF_OPENPYXL_PDFPLUMBER_POPPLER','results':results},indent=2)+'\n');print(json.dumps(results))
