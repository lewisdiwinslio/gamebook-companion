# Read each header again from the full-page OCR (word boxes), where it is seen with its page around it.
import json,csv,sys,re
D=sys.argv[1]; H=json.load(open(f'{D}/heads.json'))
cache={}
def words(pn):
    if pn in cache: return cache[pn]
    q=pn//2; side='b' if pn%2 else 'a'; f=f'{D}/pp/q{q:03d}{side}.png.4.tsv'; W=[]
    try:
        for r in csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE):
            t=(r.get('text') or '').strip()
            if t: W.append((int(r['left'])/2,int(r['top'])/2,int(r['width'])/2,int(r['height'])/2,t))
    except FileNotFoundError: pass
    cache[pn]=W; return W
for h in H:
    pn,y0,y1,x0,x1,t=h[:6]; best=''
    for (l,tp,w,hh,tx) in words(pn):
        if l<=x1+4 and l+w>=x0-4 and tp<=y1+4 and tp+hh>=y0-4:
            d=re.sub(r'[^0-9]','',tx.replace('O','0').replace('o','0').replace('l','1').replace('I','1').replace('S','5').replace('s','5').replace('B','8').replace('Z','2').replace('z','2'))
            if d: best=d; break
    h.append(best)
json.dump(H,open(f'{D}/heads.json','w'))
print(sum(1 for h in H if h[6]), 'of', len(H))
