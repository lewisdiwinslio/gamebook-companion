import json,sys;sys.path.insert(0,'/tmp/wot3/map');from assign import A
S=json.load(open('/tmp/dm/wot3.spec.json'));P={str(s):k for k,(n,kd,ss) in A.items() for s in ss}
pe=sorted(set(tuple(sorted((P[a],P[b]))) for a,b in S['edges'] if a in P and b in P and P[a]!=P[b])); json.dump(pe,open('/tmp/wot3/map/pedges.json','w')); print(len(pe))
