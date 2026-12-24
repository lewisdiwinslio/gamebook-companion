import importlib.util,itertools,sys
sys.path.insert(0,'/tmp/wot1/map')
spec=importlib.util.spec_from_file_location('m','/tmp/hand/wot1_place.py');H=importlib.util.module_from_spec(spec);spec.loader.exec_module(H)
P=lambda k:(H.PLACES[k][1],H.PLACES[k][2]) if k in H.PLACES else H.POINTS[k]
segs=[]
for n,seq,k in H.ROADS:
    for a,b in zip(seq,seq[1:]): segs.append((a,b))
def X(p,q,r,s):
    def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    return o(p,q,r)*o(p,q,s)<0 and o(r,s,p)*o(r,s,q)<0
import roads as RD
ok=[set(map(frozenset,p)) for p in RD.CROSS_OK]
bad=[(s,t) for s,t in itertools.combinations(segs,2) if not set(s)&set(t) and X(P(s[0]),P(s[1]),P(t[0]),P(t[1])) and {frozenset(s),frozenset(t)} not in ok]
for s,t in bad: print(s,t)
# places too close to a road they are not on
import math
def d(p,a,b):
    (x,y),(ax,ay),(bx,by)=p,a,b; dx,dy=bx-ax,by-ay; t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-9))); return math.hypot(x-ax-dx*t,y-ay-dy*t)
for k in H.PLACES:
    for a,b in segs:
        if k in (a,b): continue
        if d(P(k),P(a),P(b))<0.6: print('NEAR',k,a,b,round(d(P(k),P(a),P(b)),2))
print(len(bad),'crossings')
