import json,sys;sys.path.insert(0,'/tmp/wot4/map');from assign import A
S=json.load(open('/tmp/dm/wot4.spec.json'));P={str(s):k for k,(n,kd,ss) in A.items() for s in ss}
pe=sorted(set(tuple(sorted((P[a],P[b]))) for a,b in S['edges'] if a in P and b in P and P[a]!=P[b])); json.dump(pe,open('/tmp/wot4/map/pedges.json','w')); print(len(pe))
