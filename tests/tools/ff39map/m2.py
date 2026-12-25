import json,networkx as nx
D=json.load(open('/tmp/dm/ff39.spec.json'))
L=[l.split('|') for l in open('places.txt').read().splitlines() if l]
W={s:l[0] for l in L for s in l[5].split()}
J=set(open('jumps.txt').read().split())
P=set()
for a,b in D['edges']:
  pa,pb=W[a],W[b]
  if pa==pb or f'{a}>{b}' in J: continue
  if pa[:2]=='o_' and pb[:2]=='o_': P.add(tuple(sorted((pa,pb))))
G0=nx.Graph(list(P))
def greedy(g):
  g=g.copy(); n=0
  while True:
    ok,cert=nx.check_planarity(g,counterexample=True)
    if ok: return n
    e=min(cert.edges(), key=lambda e: (lambda h:(h.remove_edge(*e), 0 if nx.check_planarity(h)[0] else len(nx.check_planarity(h,counterexample=True)[1].edges()))[1])(g.copy()))
    g.remove_edge(*e); n+=1
base=greedy(G0); print('base',base)
res=[]
for a,b in G0.edges():
  h=nx.contracted_nodes(G0,a,b,self_loops=False)
print('greedy',greedy(G0))
ok,cert=nx.check_planarity(G0,counterexample=True); print(ok, [] if ok else sorted(cert.edges()))
