# Find the fewest walked links that keep a book's places from lying flat on paper; those become marked passages
# (a tunnel under, a bridge over, a magic step) instead of ordinary corridors.
import json,sys,networkx as nx,math
key=sys.argv[1]; S=json.load(open(f'/tmp/dm/{key}.spec.json')); P=S['places']
W=[(a,b) for a,b,t in S['links'] if t=='w' and a!=b]
G=nx.Graph(); G.add_edges_from(W)
L=lambda e: math.hypot(P[e[0]]['x']-P[e[1]]['x'],P[e[0]]['y']-P[e[1]]['y'])
rem=[]
while True:
    ok,ce=nx.check_planarity(G,counterexample=True)
    if ok: break
    # try each edge in the obstruction; remove the one that leaves the fewest obstructions (by degree heuristic), longest first
    cand=sorted(ce.edges(), key=lambda e:-(L(e)+0.001*(G.degree(e[0])+G.degree(e[1]))))
    e=cand[0]; G.remove_edge(*e); rem.append(e)
# put back any we can
for e in list(rem):
    G.add_edge(*e)
    if nx.check_planarity(G)[0]: rem.remove(e)
    else: G.remove_edge(*e)
rs={tuple(sorted(e)) for e in rem}
S['links']=[[a,b,('u' if tuple(sorted((a,b))) in rs and t=='w' else t)] for a,b,t in S['links']]
json.dump(S,open(f'/tmp/dm/{key}.spec.json','w'))
print(key,'walks',len(W),'set apart',len(rem),[(P[a]['name'],P[b]['name']) for a,b in rem][:12])
