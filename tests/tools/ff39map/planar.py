import json,networkx as nx,re
D=json.load(open('/tmp/dm/ff39.spec.json'))
L=[l.split('|') for l in open('places.txt').read().splitlines() if l]
W={s:l[0] for l in L for s in l[5].split()}
J=set(open('jumps.txt').read().split())
P=set()
for a,b in D['edges']:
  pa,pb=W[a],W[b]
  if pa==pb or f'{a}>{b}' in J: continue
  if pa[:2]=='o_' and pb[:2]=='o_': P.add(tuple(sorted((pa,pb))))
g=nx.Graph(list(P)); ok,cert=nx.check_planarity(g,counterexample=True)
print(ok, [] if ok else sorted(cert.edges()))
if not ok:
  for a,b in D['edges']:
    pa,pb=W[a],W[b]
    if tuple(sorted((pa,pb))) in set(tuple(sorted(e)) for e in cert.edges()): print('  ',a,b,pa[2:],pb[2:])
if not ok:
  for e in list(g.edges()):
    h=g.copy(); h.remove_edge(*e)
    if nx.check_planarity(h)[0]: print('remove makes planar:',e)
