import json,networkx as nx,sys
G=json.load(open('graph.json'))
E=[(a,b) for a,b in G['pairs'] if a[:2]=='o_' and b[:2]=='o_']
g=nx.Graph(E)
sets=sys.argv[1:]
h=g.copy()
for s in sets[0].split(','): h.add_edge('OUT','o_'+s)
print(nx.check_planarity(h)[0])
