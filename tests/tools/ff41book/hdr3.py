import glob,re,json,collections
out=[]
for f in sorted(glob.glob('tsv/p-*.tsv')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<36 or n>239: continue
    L=collections.OrderedDict(); xs=[]
    for r in [l.rstrip('\n').split('\t') for l in open(f)][1:]:
        if len(r)<12 or r[0]!='5' or not r[11].strip(): continue
        L.setdefault((r[2],r[3],r[4]),[]).append((int(r[6]),int(r[7]),int(r[8]),int(r[9]),r[11]))
    lines=[]
    for ws in L.values():
        x0=min(w[0] for w in ws); x1=max(w[0]+w[2] for w in ws); y=min(w[1] for w in ws)
        lines.append((x0,x1,y,' '.join(w[4] for w in ws)))
    wide=[l for l in lines if l[1]-l[0]>900]
    if not wide: continue
    cx=sorted((l[0]+l[1])/2 for l in wide)[len(wide)//2]
    for x0,x1,y,t in lines:
        if y<230: continue
        if x1-x0<200 and abs((x0+x1)/2-cx)<120 and re.fullmatch(r'[\dIlOoSs|]{1,4}',t.strip()):
            out.append([n,y,t.strip()])
# merge with hdrnum candidates
old=json.load(open('hdrnum.json'))
for n,y,t in old:
    if not any(o[0]==n and abs(o[1]-y)<40 for o in out): out.append([n,y,t])
out.sort(); json.dump(out,open('hdrnum.json','w')); print(len(out))
