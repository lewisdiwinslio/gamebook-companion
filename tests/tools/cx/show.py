import json,sys,re
S=json.load(open(sys.argv[1])); a,b=int(sys.argv[2]),int(sys.argv[3])
W=re.compile(r"[‘’'\"“”(]*[A-Za-z][a-z’']+[,.;:!?’'”\")]*|\d{1,3}[.,)?!]*\)?[.,]?")
def good(l):
    toks=l.split()
    if not toks: return False
    w=sum(1 for t in toks if W.fullmatch(t))
    return w>=2 and w/len(toks)>=0.55
for k in range(a,b+1):
    L=[l for l in S.get(str(k),'').split('\n') if good(l)]
    t=' '.join(L); t=re.sub(r'-\s+(\w)',r'\1',t); t=re.sub(r'\s+',' ',t)
    print(f'[{k}] {t.strip()}')
