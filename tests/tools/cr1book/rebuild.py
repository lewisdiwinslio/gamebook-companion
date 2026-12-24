import json,re
H=json.load(open('/tmp/cr1/H.json'))
MAP=str.maketrans({'g':'9','o':'0','O':'0','S':'5','§':'5','l':'1','I':'1','i':'1','|':'1','B':'8','Z':'2','z':'2','s':'5','t':'1','?':'7','b':'6','q':'9','D':'0','G':'6','T':'7','a':'4'})
RELABEL={'86':'90','399':'400','443':'444'}
FAKE={'7','136','276','279','305','325','336','476','518','529','582'}
keys=sorted(H,key=lambda k:(H[k][0],H[k][1]))
stream=[]  # (label or None, line)
for k in keys:
    L=open('/tmp/cr1/crop/%s.png.t.txt'%k).read().split('\n')
    lab=None if k in FAKE else RELABEL.get(k,k)
    first=True
    for x in L:
        if not x.strip(): continue
        if first:
            first=False
            if lab: stream.append((lab,None)); 
            if len(x.strip())<=14 and lab: continue
        stream.append((None,x))
have={l for l,_ in stream if l}
miss=sorted({str(i) for i in range(1,621)}-have,key=int)
print('missing before',miss)
out={};cur=None;found=[]
nextknown=lambda c:min([int(h) for h in have if int(h)>c] or [999])
for lab,x in stream:
    if lab: cur=lab; out[cur]=[]; continue
    s=x.strip()
    if cur and len(s)<=16:
        toks=[t.translate(MAP) for t in re.split(r'[\s!:;,.\'‘’"“”\-—_~°*•^`()]+',s) if t]
        hit=[t for t in toks if t in miss and int(cur)<int(t)<nextknown(int(cur))]
        if hit:
            cur=hit[0]; out[cur]=[]; found.append(cur); continue
    if cur: out[cur].append(s)
print('found',found)
print('still missing',[m for m in miss if m not in found])
json.dump({k:' '.join(v) for k,v in out.items()},open('/tmp/cr1/sy.json','w'))
