import csv,glob,re,json
from PIL import Image
R={}
for f in sorted(glob.glob('/tmp/e26/tsv/p-*.tsv')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<2 or n>200: continue
    rows=list(csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE))
    lines={}
    for r in rows:
        if r['level']=='5' and r['text'].strip():
            lines.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    W=1274
    # text column bounds
    xs=[int(r['left']) for v in lines.values() for r in v]; xe=[int(r['left'])+int(r['width']) for v in lines.values() for r in v]
    if not xs: continue
    L0=sorted(xs)[len(xs)//20]; R0=sorted(xe)[-len(xe)//20]; CX=(L0+R0)/2
    out=[]
    for v in lines.values():
        if len(v)>2: continue
        l=min(int(r['left']) for r in v); r_=max(int(r['left'])+int(r['width']) for r in v)
        t=''.join(r['text'] for r in v)
        if len(t)>5: continue
        c=(l+r_)/2; h=max(int(r['height']) for r in v)
        if abs(c-CX)<90 and 20<=h<=70 and (r_-l)<200:
            out.append([int(min(int(r['top']) for r in v)),t])
    R[n]=sorted(out)
json.dump(R,open('cand.json','w'))
print(sum(len(v) for v in R.values()))
