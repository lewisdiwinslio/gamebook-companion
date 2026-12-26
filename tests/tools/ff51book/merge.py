import json,re
H=json.load(open('hdrs.json')); B=json.load(open('bands.json'))
rh={int(k):v for k,v in H['rh'].items()}
C={}
for n,v in H['cand'].items():
    for num,y in v: C.setdefault(int(n),[]).append((y,num,'t'))
for n,v in B.items():
    for y,t in v:
        if re.fullmatch(r'\d{1,3}',t): C.setdefault(int(n),[]).append((y,int(t),'b'))
pages=sorted(set(C)|set(rh))
# monotone pass
sec={}
last=0
for n in pages:
    cs=sorted(C.get(n,[]))
    lo,hi=(rh[n] if n in rh and last<rh[n][0]<=last+4 else (last+1,last+6))
    for y,num,src in cs:
        if lo<=num<=hi and num>last and str(num) not in sec:
            # y close duplicates
            sec[str(num)]=[n,y]; last=num
miss=[i for i in range(1,401) if str(i) not in sec]
print('found',len(sec),'missing',len(miss),miss)
json.dump(sec,open('assign1.json','w'))
