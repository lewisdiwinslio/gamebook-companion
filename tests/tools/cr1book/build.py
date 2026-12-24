import json,re
H={int(k):tuple(v) for k,v in json.load(open('/tmp/cr1/H.json')).items()}
H.setdefault(213,(95,120))
R=json.load(open('/tmp/cr1/lines.json'))
keys=sorted(H)
lines=[]
for pn in sorted(R,key=int):
    p=int(pn)
    if p<18: continue
    for l in R[pn][1]:
        y=l[0]/2
        if y<55: continue
        lines.append((p,y,l[3]))
S={k:[] for k in keys}
for p,y,t in lines:
    owner=None
    for k in keys:
        if H[k]<=(p,y+4): owner=k
        else: break
    if owner is None: continue
    hp=H[owner]
    if hp[0]==p and abs(hp[1]-y)<8: continue
    S[owner].append(t)
json.dump({str(k):'\n'.join(v) for k,v in S.items()},open('/tmp/cr1/secs.json','w'))
json.dump({str(k):v[0] for k,v in H.items()},open('/tmp/cr1/pgs.json','w'))
print(len(S))
