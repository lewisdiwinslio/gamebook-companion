import csv,glob,os,collections,json,re
files=sorted(glob.glob('/tmp/wot2/tsv/*.tsv'))
out=[]
for f in files:
    b=os.path.basename(f)[:-4]
    rows=list(csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE))
    L=collections.OrderedDict()
    for r in rows:
        if r['level']!='5' or not r['text'].strip(): continue
        L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    W=1678
    for k,ws in L.items():
        t=' '.join(w['text'] for w in ws).strip()
        if re.fullmatch(r'\d{1,3}',t):
            h=max(int(w['height']) for w in ws); x=int(ws[0]['left']); x2=int(ws[-1]['left'])+int(ws[-1]['width']); y=int(ws[0]['top'])
            out.append([b,y,t,h,x,x2])
json.dump(out,open('/tmp/wot2/cand.json','w'))
print(len(out))
import statistics
print(collections.Counter(h for *_,h,x,x2 in out).most_common(15))
