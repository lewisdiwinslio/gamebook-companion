import csv,glob,os,collections,json,re
out=[]
files=sorted(glob.glob('/tmp/wot4/tsv/*.tsv'))
for fi,f in enumerate(files):
    b=os.path.basename(f)[:-4]
    if b<'012b': continue
    rows=list(csv.DictReader(open(f),delimiter='\t',quoting=csv.QUOTE_NONE))
    L=collections.OrderedDict()
    for r in rows:
        if r['level']!='5' or not r['text'].strip(): continue
        L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    for k,ws in L.items():
        t=' '.join(w['text'] for w in ws).strip()
        y=min(int(w['top']) for w in ws)//2; h=max(int(w['height']) for w in ws)
        x=min(int(w['left']) for w in ws)//2; x2=max(int(w['left'])+int(w['width']) for w in ws)//2
        if y>1290: continue
        d=re.sub(r'[^0-9]','',t)
        if d and len(t)<=7 and x2-x<120 and h>=24: out.append([b,y,d,t,x,x2,h])
h2=json.load(open('/tmp/wot4/heads2.json'))
for b,s,y,t,a,bq in h2:
    if not any(o[0]==b and abs(o[1]-s)<16 for o in out): out.append([b,s,t,'(img)',a,bq,0])
out.sort(key=lambda o:(o[0],o[1]))
json.dump(out,open('/tmp/wot4/cand2.json','w')); print(len(out))
# DP: assign increasing section numbers to a subsequence of candidates
N=420; C=out
import functools
# greedy with lookahead: best chain maximizing exact digit matches, numbers strictly increasing by position
best=[None]*len(C)
cand_n=[int(c[2]) if c[2].isdigit() and 1<=int(c[2])<=N else None for c in C]
# longest increasing subsequence on matched numbers
import bisect
idx=[i for i,n in enumerate(cand_n) if n]
seq=[cand_n[i] for i in idx]
tails=[];tp=[];prev=[-1]*len(seq)
for j,v in enumerate(seq):
    k=bisect.bisect_left(tails,v)
    if k==len(tails): tails.append(v); tp.append(j)
    else: tails[k]=v; tp[k]=j
    prev[j]=tp[k-1] if k>0 else -1
j=tp[-1]; chain=[]
while j!=-1: chain.append(idx[j]); j=prev[j]
chain=chain[::-1]
G={str(cand_n[i]):[C[i][0],C[i][1]] for i in chain}
print('lis',len(G)); missing=[n for n in range(1,N+1) if str(n) not in G]; print(len(missing),missing[:80])
json.dump(G,open('/tmp/wot4/heads_lis.json','w'))
