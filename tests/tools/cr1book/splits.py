import json,re
S=json.load(open('/tmp/cr1/sy.json'))
SP=[('235','236','Through the winding streets you rush'),
('237','238','It does not take you long to find'),
('278','279','You reach the harbour'),('279','280','The portly'),
('283','284','You pull the old man away'),
('289','290','Ares the stormer'),
('385','386','You spend 2-4 Honour'),
('398','399','These creatures are the Furies'),
('408','409','As the ship weighs anchor'),
('442','443','You drop your weapons'),
('475','476','Sleep and weariness'),
('571','572','As your body'),
('517','518','As the men run off'),
('528','529','To confirm her'),
('581','582','Your last blow strikes home')]
for a,b,ph in SP:
    t=S[a]; w=ph.split()
    pat=r'\W*'.join(re.escape(x) for x in w)
    m=re.search(pat,t.replace('-\n',''))
    if not m:
        # loose: first 3 words
        m=re.search(r'\W*'.join(re.escape(x) for x in w[:3]),t)
    if not m: print('FAIL',a,b); continue
    S[a]=t[:m.start()].strip(); S[b]=t[m.start():].strip()
miss=[i for i in range(1,621) if str(i) not in S]
print('missing',miss)
json.dump(S,open('/tmp/cr1/sz.json','w'))
