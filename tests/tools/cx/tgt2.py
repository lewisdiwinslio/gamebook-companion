# per paragraph: the DSL's targets printed, then every "to N" number cut from the page, for a side-by-side check
import csv,sys,os,re,json
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D=sys.argv[1]; T=json.load(open(sys.argv[2])); a,b=int(sys.argv[3]),int(sys.argv[4]); out=sys.argv[5]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
rows=[]
for k in range(a,b+1):
    t=f'{D}/crop/{k}.png.c.tsv'; Ws=[]
    if os.path.exists(t):
        for r in csv.DictReader(open(t),delimiter='\t',quoting=csv.QUOTE_NONE):
            if r['level']!='5': continue
            Ws.append((int(r['block_num']),int(r['par_num']),int(r['line_num']),int(r['left']),int(r['top']),int(r['width']),int(r['height']),r['text'] or ''))
    im=Image.open(f'{D}/crop/{k}.png').convert('L'); sn=[]
    for i,w in enumerate(Ws):
        prev=Ws[i-1] if i else None
        same=prev and prev[:3]==w[:3]
        aft=same and re.fullmatch(r"\(?(to|t0|goto|Go|go|turn|tum)\W*",prev[7],re.I)
        isn=re.search(r'\d',w[7]) and 26<w[6]<70 and len(re.sub(r'\D','',w[7]))<=3
        core=re.sub(r'\W','',w[7])
        if not (aft and (isn or len(core)<=3) or (isn and re.fullmatch(r'\(?\d{1,3}[).,;:?!]*',w[7]))): continue
        if aft and core.lower() in ('the','a','be','his','her','him','see','get','you','me','it','do','an','my','us','by','on','in','or','he','we','one','its','our','all','any','go','to'): continue
        x0=(prev[3] if same else w[3]-70)-6; y0=min(w[4],prev[4] if same else w[4])-6
        c=im.crop((max(0,x0),max(0,y0),w[3]+w[5]+12,w[4]+max(w[6],40)+8))
        if (np.array(c)<128).mean()>0.2: continue
        c=c.resize((max(1,int(c.width*0.42)),max(1,int(c.height*0.42)))); sn.append(c)
    rows.append((k,sn))
W=1000; lines=[]; 
for k,sn in rows:
    lab=f"{k}: {' '.join(str(x) for x in T.get(str(k),[]) if x>20 or True)}"
    x=270; y=0; h=24; items=[]
    for c in sn:
        if x+c.width>W: lines.append((k,lab,items,h)); lab=''; items=[]; x=270; h=24
        items.append((x,c)); x+=c.width+10; h=max(h,c.height)
    lines.append((k,lab,items,h))
H=sum(h+6 for *_,h in lines)
S=Image.new('L',(W,H),255); d=ImageDraw.Draw(S); y=0; ys=[]; last=None
for k,lab,items,h in lines:
    if k!=last: d.line((0,y,W,y),fill=0,width=1); ys.append(y); last=k
    d.text((4,y+3),lab[:34],font=F,fill=0)
    for x,c in items: S.paste(c,(x,y+2))
    y+=h+6
n=0; st=0
while st<H:
    en=min(H,st+1900); cand=[v for v in ys if st<v<=en]
    if en<H and cand: en=cand[-1]
    S.crop((0,st,W,en)).save(out+f'_{n}.png'); n+=1; st=en
print(n)
