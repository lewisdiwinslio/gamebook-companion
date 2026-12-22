import json,sys,glob
def o(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cr(p1,p2,p3,p4): return o(p1,p2,p3)*o(p1,p2,p4)<0 and o(p3,p4,p1)*o(p3,p4,p2)<0
for f in sorted(glob.glob('/tmp/dm/*.spec.json')):
    S=json.load(open(f)); P=S['places']; L=[l for l in S['links'] if l[2]=='w' and l[0] in P and l[1] in P]
    n=0
    for i in range(len(L)):
        for j in range(i+1,len(L)):
            a,b,_=L[i]; c,d,_=L[j]
            if len({a,b,c,d})<4: continue
            pa=(P[a]['x'],P[a]['y']); pb=(P[b]['x'],P[b]['y']); pc=(P[c]['x'],P[c]['y']); pd=(P[d]['x'],P[d]['y'])
            if cr(pa,pb,pc,pd): n+=1
    # overlap: places at same spot
    pos={}
    for k,v in P.items(): pos.setdefault((round(v['x'],2),round(v['y'],2)),[]).append(k)
    dup=sum(1 for v in pos.values() if len(v)>1)
    print(S['key'],S['fmt'],'places',len(P),'walks',len(L),'crossings',n,'same-spot',dup, 'jumps',len(S['links'])-len(L))
