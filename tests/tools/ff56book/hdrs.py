import glob,re,json,collections
rh={};cand=collections.defaultdict(list)
def fix(t): return t.replace('O','0').replace('o','0').replace('I','1').replace('l','1').replace('|','1').replace('S','5').replace('s','5').replace('g','9').replace('—','-').replace('~','-').replace('–','-')
for f in sorted(glob.glob('/tmp/ff56/tsv/p-*.tsv')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<32 or n>291: continue
    L=collections.OrderedDict()
    for r in [l.rstrip('\n').split('\t') for l in open(f)][1:]:
        if len(r)<12 or r[0]!='5' or not r[11].strip(): continue
        L.setdefault((r[2],r[3],r[4]),[]).append((int(r[6]),int(r[7]),int(r[8]),int(r[9]),r[11]))
    lines=[]
    for ws in L.values():
        x0=min(w[0] for w in ws); x1=max(w[0]+w[2] for w in ws); y=min(w[1] for w in ws)
        lines.append((x0,x1,y,' '.join(w[4] for w in ws)))
    if not lines: continue
    top=min(lines,key=lambda l:l[2])
    if top[2]<260:
        t=fix(top[3]).replace(' ','')
        m=re.fullmatch(r'(\d{1,3})-+(\d{1,3})',t) or re.fullmatch(r'(\d{1,3})',t)
        if m:
            a=int(m.group(1)); b=int(m.group(2)) if m.lastindex==2 else a
            if a<=b<=400 and b-a<6: rh[n]=[a,b]
    wide=[l for l in lines if l[1]-l[0]>900]
    cx=sorted((l[0]+l[1])/2 for l in wide)[len(wide)//2] if wide else 850
    for x0,x1,y,t in lines:
        if y<260: continue
        tt=fix(t.strip())
        if x1-x0<240 and abs((x0+x1)/2-cx)<140 and re.fullmatch(r'\d{1,3}',tt):
            cand[n].append([int(tt),y])
json.dump({'rh':rh,'cand':cand},open('/tmp/ff56/hdrs.json','w'))
sec={}
for n in sorted(rh):
    a,b=rh[n]
    for v,y in cand.get(n,[]):
        if a<=v<=b and str(v) not in sec: sec[str(v)]=[n,y]
miss=[i for i in range(1,401) if str(i) not in sec]
print(len(rh),'found',len(sec),'missing',len(miss),miss[:80])
json.dump(sec,open('/tmp/ff56/assign0.json','w'))
