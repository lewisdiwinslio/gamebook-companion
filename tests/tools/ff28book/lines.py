import json,csv,re,os
from PIL import Image, ImageDraw, ImageFont
A=json.load(open('assign.json')); D=json.load(open('desc.json'))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
ks=sorted(A,key=int)
pos=[(int(k),A[k][0],A[k][1]) for k in ks]
TS={}
def tsv(p):
    if p not in TS:
        rows=list(csv.reader(open('tsv/p-%03d.tsv'%p),delimiter='\t',quoting=csv.QUOTE_NONE))[1:]
        L={}
        for r in rows:
            if len(r)<12 or not r[11].strip(): continue
            key=(r[2],r[3],r[4]); x,y,w,h=map(int,r[6:10]); L.setdefault(key,[]).append((x,y,w,h,r[11]))
        TS[p]=L
    return TS[p]
num=re.compile(r'^[0-9gOoQqlISB&s§]{1,3}[).,;:?!]*$')
def guide(k):
    g=D.get(str(k),[])+sum([D[x] for x in D if re.fullmatch(str(k)+'[a-z]',x)],[])
    t=sorted(set(re.findall(r'→ (\w+)',' '.join(g))),key=lambda x:int(re.sub(r'\D','',x) or 0))
    f=re.findall(r'FIGHT[^|]*?: (.*)',' '.join(g))
    fo=re.findall(r'([A-Z][\w’\' -]+?) sk(\d+) st(\d+)',' '.join(g))
    return t,fo
crops=[]
for i,(k,p,y0) in enumerate(pos):
    nk,np_,ny=(pos[i+1] if i+1<len(pos) else (0,273,99999))
    lines=[]
    for pp in [q for q in range(p,np_+1) if q not in (255,256)]:
        if not os.path.exists('tsv/p-%03d.tsv'%pp): continue
        prevend=False
        for key,ws in sorted(tsv(pp).items(), key=lambda kv: min(w[1] for w in kv[1])):
            ly=min(w[1] for w in ws)
            if pp==p and ly<y0+10: continue
            if pp==np_ and ly>=ny-5: continue
            txt=[w[4] for w in ws]
            hit=any(txt[j].lower() in ('to','te') and j+1<len(txt) and num.match(txt[j+1]) for j in range(len(txt)))
            hit=hit or any(re.search(r'(?i)skil|stam',w) for w in txt) or bool(re.match(r'^[A-Z][A-Za-z\- ]*[A-Z][A-Za-z\-]* +\S{1,2} +\S{1,2}$',' '.join(txt))) or (txt and txt[-1].lower() in ('to','turn')) or (txt and num.match(txt[0]) and re.match(r'^\d', txt[0]) is not None) or (txt and re.match(r'^[0-9gO]{1,3}[.,;:]$', txt[0]) is not None)
            hit=hit or any(re.fullmatch(r'(?i)[tT][uaoi]?[rmn]{1,2}[n]?|tur|tum|turn|tam|tim|fum|furn|hum|bum|burn',w.strip('(').strip()) for w in txt)
            carry=prevend
            prevend=bool(txt) and txt[-1].lower().strip('(') in ('to','turn')
            hit=hit or carry or (bool(txt) and txt[0].lower() in ('to','turn'))
            if hit:
                x0=min(w[0] for w in ws); y1=min(w[1] for w in ws); x1=max(w[0]+w[2] for w in ws); y2=max(w[1]+w[3] for w in ws)
                lines.append((pp,ly,(max(0,x0-10),max(0,y1-8),x1+10,y2+8)))
    lines.sort()
    t,fo=guide(k)
    crops.append((k,t,fo,lines))
# render
os.makedirs('ls',exist_ok=True)
sheet=[];H=0;n=0
def flush():
    global sheet,H,n
    if not sheet: return
    W=1500; im=Image.new('L',(W,H),255); y=0
    for part in sheet: im.paste(part,(0,y)); y+=part.height
    im.save('ls/%02d.png'%n); n+=1; sheet=[];H=0
for k,t,fo,lines in crops:
    lab=f'[{k}]  guide → '+', '.join(t)+('   foes: '+'; '.join(f'{a} {b}/{c}' for a,b,c in fo) if fo else '')
    parts=[]
    for pp,ly,box in lines:
        im=Image.open('img/p-%03d.png'%pp).convert('L').crop(box)
        sc=0.42; im=im.resize((int(im.width*sc),int(im.height*sc)))
        parts.append(im)
    w=1500; h=30+sum(p.height for p in parts)
    blk=Image.new('L',(w,h),255); d=ImageDraw.Draw(blk); d.text((5,3),lab[:120],font=F,fill=0); y=30
    for p in parts: blk.paste(p,(20,y)); y+=p.height
    d.line([(0,h-1),(w,h-1)],fill=128)
    if H+h>2600: flush()
    sheet.append(blk); H+=h
flush(); print(n)
