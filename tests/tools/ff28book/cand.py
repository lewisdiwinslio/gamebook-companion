import glob,re,json,collections
H=json.load(open('hdrnum.json'))
byp=collections.defaultdict(list)
for n,y,t in H: byp[n].append([n,y,t])
add=0
for f in sorted(glob.glob('tsv/p-*.tsv')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<32 or n>273 or n in (255,256): continue
    L=collections.OrderedDict()
    for r in [l.rstrip('\n').split('\t') for l in open(f)][1:]:
        if len(r)<12 or r[0]!='5' or not r[11].strip(): continue
        L.setdefault((r[2],r[3],r[4]),[]).append((int(r[6]),int(r[7]),int(r[8]),int(r[9]),r[11]))
    for ws in L.values():
        if len(ws)!=1: continue
        x,y,w,h,t=ws[0]
        if y<200: continue
        cx=x+w/2
        if not re.fullmatch(r'[0-9OoIlSsBgqTZ]{1,3}[.,]?',t): continue
        if abs(cx-850)>160: continue
        if any(abs(c[1]-y)<40 for c in byp[n]): continue
        tt=t.translate(str.maketrans('OoIlSsBgqTZ','00115589972')).rstrip('.,')
        byp[n].append([n,y,tt]); add+=1
out=[c for n in sorted(byp) for c in sorted(byp[n],key=lambda c:c[1])]
json.dump(out,open('hdrnum.json','w')); print('added',add,'total',len(out))
