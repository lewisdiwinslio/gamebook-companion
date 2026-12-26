import json,re,collections
S=json.load(open('assign1.json'))
def fix(t): return t.replace('O','0').replace('o','0').replace('I','1').replace('l','1').replace('|','1').replace('S','5').replace('s','5').replace('g','9')
def lines(n):
    L=collections.OrderedDict()
    for r in [l.rstrip('\n').split('\t') for l in open(f'tsv/p-{n:03d}.tsv')][1:]:
        if len(r)<12 or r[0]!='5' or not r[11].strip(): continue
        L.setdefault((r[2],r[3],r[4]),[]).append((int(r[6]),int(r[7]),int(r[8]),r[11]))
    return [(min(w[0] for w in ws),min(w[1] for w in ws),[w[3] for w in ws]) for ws in L.values()]
miss=[i for i in range(1,401) if str(i) not in S]
out={}
for k in miss:
    lo=max([S[str(j)] for j in range(1,k) if str(j) in S] or [[46,0]])
    hi=min([S[str(j)] for j in range(k+1,401) if str(j) in S] or [[297,9999]])
    c=[]
    for n in range(lo[0],hi[0]+1):
        if not __import__('os').path.exists(f'tsv/p-{n:03d}.tsv'): continue
    for x,y,ws in lines(n):
            if (n,y)<=tuple(lo) or (n,y)>=tuple(hi): continue
            if y<260: continue
            w0=fix(ws[0]).strip('.,:;')
            if w0==str(k) or (len(ws)==1 and str(k) in fix(ws[0])): c.append((n,y,' '.join(ws)[:40]))
    print(k,lo,hi,c)
    if len(c)==1: out[str(k)]=[c[0][0],c[0][1]]
S.update(out); json.dump(S,open('assign2.json','w')); print('left',[i for i in range(1,401) if str(i) not in S])
