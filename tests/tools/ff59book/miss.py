import json,csv,glob,re
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
A=json.load(open('assign0.json'))
miss=[k for k in range(1,401) if str(k) not in A]
def lines(n):
    rows=list(csv.DictReader(open('tsv/p-%03d.tsv'%n),delimiter='\t',quoting=csv.QUOTE_NONE))
    L={}
    for r in rows:
        if r['level']=='5' and r['text'].strip(): L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    return L.values()
out=[]
for k in miss:
    lo=A.get(str(k-1)); hi=A.get(str(k+1))
    if not lo:
        j=k-1
        while str(j) not in A: j-=1
        lo=A[str(j)]
    j=k+1
    while str(j) not in A: j+=1
    hi=A[str(j)]
    c=[]
    for n in range(lo[0],hi[0]+1):
        for v in lines(n):
            y=min(int(r['top']) for r in v)
            if (n,y)<=tuple(lo) or (n,y)>=tuple(hi): continue
            t=' '.join(r['text'] for r in v)
            l=min(int(r['left']) for r in v); rr=max(int(r['left'])+int(r['width']) for r in v)
            if rr-l<260 and len(t)<=8: c.append((n,y,t))
    out.append((k,c))
for k,c in out: print(k,c)
json.dump(out,open('misscand.json','w'))
