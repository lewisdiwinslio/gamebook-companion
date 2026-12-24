import json,sys,networkx as nx; sys.path.insert(0,'.')
from assign import A
E=json.load(open('edges.json'))
P={str(s):k for k,(n,kd,ss) in A.items() for s in ss}
def node(k):
    if k[:2] in ('y_','w_'): return 'YP'
    if k[:2]=='m_': return 'MC'
    if k[:2]=='c_': return 'CB'
    return k
JUMPS=set(sys.argv[1].split(',')) if len(sys.argv)>1 else set()
G=nx.Graph(); pe={}
for a,ts in E.items():
    for b in ts:
        if b=='away' or a not in P or b not in P: continue
        if a+'>'+b in JUMPS: continue
        x,y=node(P[a]),node(P[b])
        if x!=y: G.add_edge(x,y); pe.setdefault(tuple(sorted((x,y))),[]).append(a+'>'+b)
print(G.number_of_nodes(), G.number_of_edges())
ok,cert=nx.check_planarity(G, counterexample=True)
print('planar',ok)
if not ok: print(sorted(cert.edges()))
json.dump({'|'.join(k):v for k,v in pe.items()}, open('pe_secs.json','w'), indent=0)
