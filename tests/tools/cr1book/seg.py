import json,re
R=json.load(open('/tmp/cr1/lines.json'))
cand=[]
for pn in sorted(R,key=int):
    rh,body=R[pn]
    if int(pn)<18: continue
    for l in body:
        c=(l[1]+l[2])/2
        if l[2]-l[1]<130 and 900<c<1180 and l[4]>=25: cand.append((int(pn),l[0],l[3]))
n=1; out=[]; bad=0
for pn,y,t in cand:
    d=re.sub(r'\D','',t.replace('§','5').replace('l','1').replace('I','1').replace('o','0').replace('O','0'))
    out.append((n,pn,y,t,d))
    n+=1
print(len(cand))
# find first point where digits disagree
for k,(n,pn,y,t,d) in enumerate(out):
    if d and d!=str(n): print('first mismatch',n,pn,y,repr(t)); break
json.dump(cand,open('/tmp/cr1/cand.json','w'))
