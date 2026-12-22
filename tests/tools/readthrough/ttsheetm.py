import json,sys,re,textwrap,os
from PIL import Image, ImageDraw, ImageFont
# usage: ttsheet.py scandir pattern offset desc.json out
d,pat,off,descf,out=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],sys.argv[5]; PM=json.loads(off)
D=json.load(open(descf))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',15)
FB=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
pages={}
for k in D:
    m=re.match(r'^(\d+)([A-Z]*)$',k)
    if m: pages.setdefault(int(m.group(1)),[]).append(k)
def key(k):
    m=re.match(r'^(\d+)([A-Z]*)$',k); return (int(m.group(1)),m.group(2))
n=0; os.makedirs(os.path.dirname(out),exist_ok=True)
for p in sorted(pages):
    f=os.path.join(d,pat%PM[str(p)][0]) if str(p) in PM else ""
    if not os.path.exists(f): print('nopage',p); continue
    im=Image.open(f).convert('L'); sc=1000/im.width; im=im.resize((1000,int(im.height*sc)))
    lines=[]
    for k in sorted(pages[p],key=key):
        lines.append('['+k+']')
        for l in D[k]:
            ind=len(l)-len(l.lstrip()); w=textwrap.wrap(l.strip(),width=max(20,78-ind)) or ['']
            lines+=[' '*ind+w[0]]+[' '*(ind+2)+x for x in w[1:]]
        lines.append('')
    th=10+18*len(lines); W=1000+720
    t=Image.new('L',(W,max(im.height,th)),255); dr=ImageDraw.Draw(t); t.paste(im,(0,0))
    for i,l in enumerate(lines): dr.text((1012,6+18*i),l,font=FB if l.startswith('[') else F,fill=0)
    t.save(f'{out}{p:03d}.png'); n+=1
print(n, 'start' in D and D['start'])
