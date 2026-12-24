import csv,glob,re,collections,json
P={}
for f in sorted(glob.glob('/tmp/cr1/pp/q*.png.4.tsv')):
    m=re.search(r'q(\d+)([ab])',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    W=[r for r in csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE) if r['level']=='5' and r['text'].strip()]
    P[pn]=W
out={}
for pn,W in P.items():
    rh=None; heads=[]
    for w in W:
        t=w['text']; x=int(w['left']); y=int(w['top']); wd=int(w['width'])
        if y<200 and re.search(r'\d',t): rh=(rh or '')+t
        mm=re.fullmatch(r'[^\d]{0,2}(\d{1,3})[^\d]{0,2}',t)
        if mm and 880<x<1150 and y>=200 and int(w['height'])>30: heads.append((y,int(mm.group(1)),x))
    out[pn]={'rh':rh,'heads':heads}
json.dump(out,open('/tmp/cr1/heads.json','w'))
for pn in sorted(out)[18:60]: print(pn,out[pn]['rh'],[h[1] for h in out[pn]['heads']])
