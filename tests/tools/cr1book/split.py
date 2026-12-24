import re,json,glob
L=[]
for f in sorted(glob.glob('/tmp/cr1/pp/q*.png.6.txt')):
    m=re.search(r'q(\d+)([ab])',f); pn=int(m.group(1))*2+(m.group(2)=='b')
    if pn<18: continue
    lines=open(f).read().split('\n')
    for i,l in enumerate(lines):
        if i<3 and re.fullmatch(r'\W*\d{1,3}\s*[-–—~]\s*\d{1,3}\W*.*',l.strip()) : continue
        L.append((pn,l))
def num(l):
    t=l.strip().strip('|!:;.,\'"‘’`_-—~ ').replace('§','5').replace('O','0').replace('o','0').replace('l','1').replace('I','1').replace('S','5')
    return int(t) if re.fullmatch(r'\d{1,3}',t) else None
S={}; cur=None; exp=1; heads=[]
for pn,l in L:
    n=num(l)
    if n is not None and exp<=n<=exp+3 and len(l.strip())<9:
        cur=n; exp=n+1; S[n]=[]; heads.append((n,pn)); continue
    if cur is not None: S[cur].append(l)
missing=[i for i in range(1,621) if i not in S]
print(len(S),'missing',len(missing),missing)
json.dump({str(k):'\n'.join(v) for k,v in S.items()},open('/tmp/cr1/secs6.json','w')); json.dump({str(n):p for n,p in heads},open('/tmp/cr1/pg6.json','w'))
