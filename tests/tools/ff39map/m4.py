exec(open('m3.py').read().split("F=")[0])
ok,cert=nx.check_planarity(G0,counterexample=True)
print('greedy',greedy(G0)); print(sorted(cert.edges()) if not ok else 'planar')
