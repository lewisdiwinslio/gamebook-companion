import json,sys,textwrap,os
from PIL import Image, ImageDraw, ImageFont
# usage: pgsheet.py imgpattern pages.json desc.json outprefix
pat,pj,dj,out=sys.argv[1:5]
P=json.load(open(pj)); D=json.load(open(dj))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',14)
FB=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
os.makedirs(os.path.dirname(out),exist_ok=True)
for pg,ks in P.items():
    im=Image.open(pat%int(pg)).convert('L'); sc=1000/im.width; im=im.resize((1000,int(im.height*sc)))
    lines=[]
    for k in sorted(ks,key=lambda x:(int(''.join(c for c in x if c.isdigit())),x)):
        for kk in [k]+[x for x in D if x.startswith(k) and len(x)==len(k)+1 and x[-1].isalpha() and x[-1].islower()]:
            lines.append('['+kk+']')
            for l in D.get(kk,['(none)']):
                ind=len(l)-len(l.lstrip()); w=textwrap.wrap(l.strip(),width=max(20,84-ind)) or ['']
                lines+=[' '*ind+w[0]]+[' '*(ind+2)+x for x in w[1:]]
            lines.append('')
    th=10+17*len(lines); t=Image.new('L',(1000+760,max(im.height,th)),255); dr=ImageDraw.Draw(t); t.paste(im,(0,0))
    for i,l in enumerate(lines): dr.text((1010,6+17*i),l,font=FB if l.startswith('[') else F,fill=0)
    t.save(f'{out}{int(pg):03d}.png')
print('ok')
