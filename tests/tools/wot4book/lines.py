import json,csv,collections,glob,os,re,subprocess
from PIL import Image, ImageDraw, ImageFont
G=json.load(open('heads_fix.json')); halves=sorted(os.path.basename(f)[:-4] for f in glob.glob('half/*.png')); keys=sorted(G,key=int)
T=json.loads(subprocess.run(['node','-e',"""global.window=global;window.BOOKS={};require('/home/claude/gamebook/books/wot4.js');const S=BOOKS.wot4.S;const o={};
const tg=a=>{const s=new Set(),seen=new Set();const w=x=>{if(!x||typeof x!=='object')return;if(Array.isArray(x)){x.forEach(w);return;}if(x.t==='goto'){const t=String(x.to);if(/^\\d+$/.test(t))s.add(t);else if(!seen.has(t)&&S[t]){seen.add(t);w(S[t].s);}}for(const k in x)if(typeof x[k]==='object')w(x[k]);};w(a);return [...s];};
for(let i=1;i<=420;i++){const k=String(i);o[k]=tg(S[k].s);}console.log(JSON.stringify(o));"""],capture_output=True,text=True).stdout)
def lines(b):
    rows=list(csv.DictReader(open(f'tsv/{b}.tsv'),delimiter='\t',quoting=csv.QUOTE_NONE)); L=collections.OrderedDict()
    for r in rows:
        if r['level']!='5' or not r['text'].strip(): continue
        L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    out=[]
    for ws in L.values():
        y=min(int(w['top']) for w in ws)//2; y2=max(int(w['top'])+int(w['height']) for w in ws)//2
        out.append((y,y2,' '.join(w['text'] for w in ws)))
    return sorted(out)
EXTRA={'52':['76','64'],'64':['148','52','76','160','64'],'76':['148','52','64','160','76'],'153':['173','163'],'385':['395','415'],'285':['3','295','305']}
for k in ['97','117','127','137','147','187','197']: EXTRA[k]=['167','415']
for k,v in EXTRA.items(): T[k]=sorted(set(T.get(k,[])+v),key=int)
items=[]
for i,k in enumerate(keys):
    b,y=G[k]; nb,ny=G[keys[i+1]] if i+1<len(keys) else (halves[-1],1368)
    hi,he=halves.index(b),halves.index(nb); segs=[]
    for h in range(hi,he+1):
        y0=y-6 if h==hi else 0; y1=ny-6 if h==he else 1400
        Ls=[l for l in lines(halves[h]) if y0<=l[0]<y1]
        pick=set()
        for j,(a,bb,t) in enumerate(Ls):
            if re.search(r'turn|tum|to \d|\d{1,3}\)|paragraph',t,re.I):
                pick.add(j)
                if j+1<len(Ls) and re.search(r'(turn|tum|to|\()\W*$',t,re.I): pick.add(j+1)
        for j in sorted(pick):
            a,bb,t=Ls[j]
            if not any(x[0]==halves[h] and abs(x[1]-a)<8 for x in segs): segs.append((halves[h],a,bb))
    # merge consecutive
    items.append((k,segs))
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18) if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else None
crops=[]
for k,segs in items:
    if not T.get(k): continue
    lab=f"{k}: {' '.join(sorted(T[k],key=int))}"
    ims=[Image.open(f'half/{h}.png').convert('L').crop((60,max(0,a-4),800,bb+4)) for h,a,bb in segs]
    if not ims: crops.append((lab,None)); continue
    crops.append((lab,ims))
sheets=[]; cur=[]; H=0
for lab,ims in crops:
    h=26+sum(m.height for m in (ims or []))+6
    if H+h>1900 and cur: sheets.append(cur); cur=[]; H=0
    cur.append((lab,ims)); H+=h
if cur: sheets.append(cur)
for n,sh in enumerate(sheets):
    H=sum(26+sum(m.height for m in (ims or []))+6 for lab,ims in sh)
    S=Image.new('L',(760,H),255); d=ImageDraw.Draw(S); yy=0
    for lab,ims in sh:
        d.rectangle([0,yy,760,yy+24],fill=210); d.text((4,yy+2),lab+('' if ims else '   (NO LINES FOUND)'),fill=0,font=font); yy+=26
        for m in (ims or []): S.paste(m,(0,yy)); yy+=m.height
        yy+=6
    S.save(f'/tmp/wot4/ln{n:02d}.png')
print(len(sheets),'sheets')
