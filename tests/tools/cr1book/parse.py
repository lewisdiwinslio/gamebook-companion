import csv,glob,re,collections,json
rows=[]
for f in sorted(glob.glob('/tmp/cr1/pp/q*.png.4.tsv')):
    m=re.search(r'q(\d+)([ab])',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    L=collections.defaultdict(list)
    for r in csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE):
        if r['level']=='5' and r['text'].strip(): L[(r['block_num'],r['par_num'],r['line_num'])].append(r)
    for k,ws in L.items():
        txt=' '.join(w['text'] for w in ws); x0=min(int(w['left']) for w in ws); x1=max(int(w['left'])+int(w['width']) for w in ws); y=min(int(w['top']) for w in ws); h=max(int(w['height']) for w in ws)
        rows.append((pn,y,x0,x1,h,txt))
rows.sort()
json.dump(rows,open('/tmp/cr1/rows.json','w'))
