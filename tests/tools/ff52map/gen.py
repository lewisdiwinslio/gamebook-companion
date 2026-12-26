import json,math
L=[l.split('|') for l in open('/tmp/ff52/map/places.txt').read().splitlines() if l and not l.startswith('#')]
D=json.load(open('/tmp/dm/ff52.spec.json'))
W={}
P={}
for k,n,x,y,kd,ss in L:
  P[k]=[n,float(x),float(y),kd,ss.split()]
  for s in ss.split(): W[s.rstrip('x')]=k
J=set(open('/tmp/ff52/map/jumps.txt').read().split())
pairs={}
for a,b in D['edges']:
  if a not in W or b not in W: continue
  pa,pb=W[a],W[b]
  if pa==pb or f'{a}>{b}' in J: continue
  pairs[tuple(sorted((pa,pb)))]=1
json.dump({'P':P,'pairs':list(pairs)},open('/tmp/ff52/map/graph.json','w'))
print(len(P),len(pairs))
