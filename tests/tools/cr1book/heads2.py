import csv,glob,re,collections,json
res={}
for f in sorted(glob.glob('/tmp/cr1/pp/q*.png.4.tsv')):
    m=re.search(r'q(\d+)([ab])',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    L=collections.defaultdict(list)
    for r in csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE):
        if r['level']=='5' and r['text'].strip(): L[(r['block_num'],r['par_num'],r['line_num'])].append(r)
    lines=[]
    for k,ws in L.items():
        ws=[w for w in ws if int(w['height'])>18]
        if not ws: continue
        lines.append((min(int(w['top']) for w in ws),min(int(w['left']) for w in ws),max(int(w['left'])+int(w['width']) for w in ws),' '.join(w['text'] for w in ws),max(int(w['height']) for w in ws)))
    lines.sort()
    rh=' '.join(l[3] for l in lines if l[0]<200)
    body=[l for l in lines if l[0]>=200]
    H=[]
    for l in body:
        # a word close to the center with digits
        pass
    res[pn]=(rh,body)
json.dump(res,open('/tmp/cr1/lines.json','w'))
