# every number after 'to' (and every word with a digit), cut from the paragraph crops, in a grid labelled by paragraph
import csv,sys,os,re,json
from PIL import Image, ImageDraw, ImageFont
D=sys.argv[1]; a,b=int(sys.argv[2]),int(sys.argv[3]); out=sys.argv[4]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
snips=[]
for k in range(a,b+1):
    t=f'{D}/crop/{k}.png.c.tsv'
    if not os.path.exists(t): continue
    Ws=[]
    for r in csv.DictReader(open(t),delimiter='\t',quoting=csv.QUOTE_NONE):
        if r['level']!='5': continue
        Ws.append((int(r['block_num']),int(r['par_num']),int(r['line_num']),int(r['word_num']),int(r['left']),int(r['top']),int(r['width']),int(r['height']),r['text'] or ''))
    im=None
    for i,w in enumerate(Ws):
        prev=Ws[i-1] if i else None
        tx=w[8]
        isnum=re.fullmatch(r'\(?[0-9IlOoSsg]{1,3}[).,;:?!]*',tx) and re.search(r'\d',tx) and 26<w[7]<70
        aft=prev and prev[:3]==w[:3] and re.fullmatch(r"\(?(to|t0|goto|Go|go|turn|tum)\W*",prev[8] or '',re.I) and w[7]<90
        core=re.sub(r'\W','',tx)
        stop={'the','a','be','his','her','him','see','get','you','me','it','go','do','an','my','us','by','on','in','or','he','we','one','her','its','our','all','any'}
        keep=isnum or (aft and len(core)<=3 and (core.lower() not in stop or core!=tx.strip('(')))
        if not keep or core.lower() in ('to','turn','go','tum','goto'): continue
        import numpy as np
        if im is None: im=Image.open(f'{D}/crop/{k}.png').convert('L')
        x0=(prev[4] if prev and prev[:3]==w[:3] else w[4]-60)-6; y0=min(w[5],prev[5] if prev and prev[:3]==w[:3] else w[5])-6
        x1=w[4]+w[6]+14; y1=w[5]+max(w[7],40)+8
        c=im.crop((max(0,x0),max(0,y0),x1,y1))
        if (np.array(c)<128).mean()>0.2: continue
        s=0.42; c=c.resize((max(1,int(c.width*s)),max(1,int(c.height*s))))
        snips.append((k,c))
# grid
cols=[]; W=1000; x=0; y=0; rowh=0; pos=[]
for k,c in snips:
    w=c.width+46
    if x+w>W: x=0; y+=rowh+6; rowh=0
    pos.append((x,y)); x+=w+8; rowh=max(rowh,c.height)
H=y+rowh+6
S=Image.new('L',(W,H),255); d=ImageDraw.Draw(S)
for (k,c),(x,y) in zip(snips,pos):
    d.text((x,y+4),str(k),font=F,fill=0); S.paste(c,(x+44,y))
n=0; st=0
while st<H:
    en=min(H,st+1900); S.crop((0,st,W,en)).save(out+f'_{n}.png'); n+=1; st=en
print(len(snips),n)
