import json,networkx as nx,collections
G=json.load(open('graph.json'))
grp=lambda k:k[:2]
E=collections.defaultdict(list); X=collections.Counter()
for a,b in G['pairs']:
  if grp(a)==grp(b): E[grp(a)].append((a,b))
  else: X[(grp(a),grp(b))]+=1
for g,es in E.items():
  h=nx.Graph(es); ok,c=nx.check_planarity(h,counterexample=True); print(g,len(h),len(es),ok,'' if ok else sorted(c.edges()))
print(X)
