import json,subprocess,os,re,ast
OPT=[(26,6,'start'),(-26,6,'end'),(0,-30,'middle'),(0,36,'middle'),(24,24,'start'),(-24,24,'end'),(24,-16,'start'),(-24,-16,'end')]
G=json.load(open('graph.json'));name={v[0]:k for k,v in G['P'].items()}
LP=json.load(open('labpos.json')) if os.path.exists('labpos.json') else {}
tries={}
best=None
for it in range(40):
  json.dump(LP,open('labpos.json','w'))
  subprocess.run(['python3','mkplace2.py'],check=True)
  out=subprocess.run(['bash','run.sh'],capture_output=True,text=True).stdout
  ov=[ast.literal_eval(l.strip()) for l in out.splitlines() if l.strip().startswith("['OVER'")]
  print(it,len(ov),flush=True)
  if best is None or len(ov)<best[0]: best=(len(ov),dict(LP))
  if not ov: break
  moved=set()
  for o in ov:
    a,b=o[1],o[2]
    for nm in (a,b):
      k=name.get(nm)
      if not k or k in moved: continue
      t=tries.get(k,0)
      if t>=len(OPT): continue
      LP[k]=OPT[t]; tries[k]=t+1; moved.add(k); break
json.dump(best[1],open('labpos.json','w')); subprocess.run(['python3','mkplace2.py'],check=True)
out=subprocess.run(['bash','run.sh'],capture_output=True,text=True).stdout
print('final',[l for l in out.splitlines() if 'OVER' in l or 'problems' in l])
