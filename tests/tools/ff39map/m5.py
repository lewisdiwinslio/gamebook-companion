exec(open('m3.py').read().split("F=")[0])
for e in list(G0.edges()):
  h=G0.copy(); h.remove_edge(*e)
  if nx.check_planarity(h)[0]: print('remove',e)
