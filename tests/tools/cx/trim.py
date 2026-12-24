import json,sys,re
S=json.load(open(sys.argv[1]))
W=re.compile(r"[‘’'\"“”(]*[A-Za-z][a-z’']+[,.;:!?’'”\")]*|\d{1,3}[.,)?!]*")
out={}
for k,t in S.items():
    t=re.sub(r'-\n(\w)',r'\1',t); t=re.sub(r'\s+',' ',t).strip()
    toks=t.split(' ')
    # cut at first run of 8 tokens with <35% words, after at least 10 tokens
    cut=len(toks)
    for i in range(10,len(toks)-7):
        win=toks[i:i+8]; w=sum(1 for x in win if W.fullmatch(x))
        if w/8<0.35: cut=i; break
    s=' '.join(toks[:cut])
    m=list(re.finditer(r'(?:turn|go|tum|goto|Go|Turn)\s*(?:to)?\s*[.,]?\s*\d{1,3}\)?|\(\d{1,3}\)',s,re.I))
    if m and cut<len(toks):
        pass
    elif m:
        e=m[-1].end(); rest=s[e:e+60]; mm=re.match(r'[^.?!]*[.?!)]',rest); s=s[:e+(mm.end() if mm else 0)]
    out[k]=s
with open(sys.argv[2],'w') as f:
    for k in sorted(out,key=int): f.write(f'[{k}] {out[k]}\n')
