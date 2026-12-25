import json
L=[l.split('|') for l in open('/tmp/ff35/map/places.txt').read().splitlines() if l and not l.startswith('#')]
D=json.load(open('/tmp/dm/ff35.spec.json'))
W={}
for k,n,x,y,kd,ss in L:
  for s in ss.split(): W[s.rstrip('x')]=k
J=set(l.strip() for l in open('/tmp/ff35/map/jumps.txt').read().split() if l.strip())
pairs={};jumps=[]
for a,b in D['edges']:
  pa,pb=W[a],W[b]
  if pa==pb: continue
  if f'{a}>{b}' in J: jumps.append((a,b,pa,pb)); continue
  key=tuple(sorted((pa,pb))); pairs.setdefault(key,[]).append(f'{a}>{b}')
for k,v in sorted(pairs.items()): print(k[0],k[1],' '.join(v))
print('JUMPS',len(jumps)); [print(' J',*j) for j in jumps]
