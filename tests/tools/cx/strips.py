# sheets of the lines that hold numbers or choices, per paragraph, cut from the crop images
import csv,sys,os,re
from PIL import Image, ImageDraw, ImageFont
D=sys.argv[1]; a,b=int(sys.argv[2]),int(sys.argv[3]); out=sys.argv[4]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
rows=[]
for k in range(a,b+1):
    p=f'{D}/crop/{k}.png'; t=f'{D}/crop/{k}.png.c.tsv'
    if not os.path.exists(t): continue
    L={}
    for r in csv.DictReader(open(t),delimiter='\t',quoting=csv.QUOTE_NONE):
        if r['level']!='5': continue
        key=(int(r['block_num']),int(r['par_num']),int(r['line_num']))
        x,y,w,h=int(r['left']),int(r['top']),int(r['width']),int(r['height'])
        e=L.setdefault(key,[10**6,10**6,0,0,''])
        if h>120: continue
        e[0]=min(e[0],y); e[1]=min(e[1],x); e[2]=max(e[2],y+h); e[3]=max(e[3],x+w); e[4]+=' '+(r['text'] or '')
    im=Image.open(p).convert('L'); sel=[]
    import numpy as np
    for key,(y0,x0,y1,x1,txt) in sorted(L.items(),key=lambda z:z[1][0]):
        if re.search(r'\b\(?\d{1,3}[).,;:?!]*\b|[Tt]urn|\b[Gg]o ?to|Might|Protection|Hono|Shame|Endur|Intell|\d',txt) and 20<y1-y0<110:
            import numpy as np
            a_=np.array(im.crop((x0,y0,x1,y1)))<128
            if a_.mean()<0.22: sel.append((y0,y1))
    # merge
    m=[]
    for y0,y1 in sorted(sel):
        if m and y0<=m[-1][1]+10: m[-1][1]=max(m[-1][1],y1)
        else: m.append([y0,y1])
    for y0,y1 in m:
        rows.append((k,im.crop((60,max(0,y0-6),im.width-60,min(im.height,y1+6)))))
W=900; sc=W/(1970-120); y=0; parts=[]
for k,c in rows:
    c=c.resize((W,max(1,int(c.height*sc))))
    parts.append((k,c))
H=sum(c.height+4 for k,c in parts)
s=Image.new('L',(W+70,H),255); d=ImageDraw.Draw(s); y=0; last=None
for k,c in parts:
    s.paste(c,(70,y));
    if k!=last: d.line((0,y,W+70,y),fill=0,width=2); d.text((2,y+4),str(k),font=F,fill=0); last=k
    y+=c.height+4
import math
n=0; y0=0
cuts=[0]; acc=0; ys=[]
yy=0
for k,c in parts: ys.append(yy); yy+=c.height+4
start=0
while start<H:
    end=min(H,start+1900)
    # cut at a row boundary
    cand=[v for v in ys if start<v<=end]
    if end<H and cand: end=cand[-1]
    s.crop((0,start,W+70,end)).save(out.replace('.png',f'_{n}.png')); n+=1; start=end
print(n)
