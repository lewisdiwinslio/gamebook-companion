import json,math
L=[l.split('|') for l in open('/tmp/ff35/map/places.txt').read().splitlines() if l and not l.startswith('#')]
D=json.load(open('/tmp/dm/ff35.spec.json'))
W={}
P={}
for k,n,x,y,kd,ss in L:
  P[k]=[n,float(x),float(y),kd,ss.split()]
  for s in ss.split(): W[s.rstrip('x')]=k
J=set(open('/tmp/ff35/map/jumps.txt').read().split())
MZ='160 3 17 35 73 97 119 132 143 157 173 193 219 231 247 262 282 302 316 327 340 358 367 382 398'.split()
pairs={}
for a,b in D['edges']:
  pa,pb=W[a],W[b]
  if pa==pb or f'{a}>{b}' in J: continue
  if pa.startswith('c_') and pb.startswith('c_'): continue
  pairs[tuple(sorted((pa,pb)))]=1
for a,b in zip(MZ,MZ[1:]): pairs[tuple(sorted(('c_'+a,'c_'+b)))]=1
pairs[tuple(sorted(('c_77','c_160')))]=1
json.dump({'P':P,'pairs':list(pairs)},open('/tmp/ff35/map/graph.json','w'))
print(len(P),len(pairs))
