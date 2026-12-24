import json,re
S=json.load(open('/tmp/cr1/secs_c.json'))
miss=[i for i in range(1,621) if str(i) not in S]
for m in miss:
    found=False
    for j in range(m-1,m-6,-1):
        t=S.get(str(j))
        if not t: continue
        for mm in re.finditer(r'(?<![\w(])[!:;\'‘’,.\s]*\b%d\b[!:;\'‘’,.\s]*(?=[A-Z‘\'"(])'%m,t):
            pre=t[max(0,mm.start()-12):mm.start()]
            if re.search(r'(to|go|turn|tum|Turn|Go|\()\s*$',pre): continue
            print(m,'in',j,'at',mm.start(),'|',pre,'||',t[mm.end():mm.end()+60]);found=True
    if not found: print(m,'NOT FOUND')
