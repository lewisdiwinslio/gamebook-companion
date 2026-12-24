import json,re
S=json.load(open('/tmp/cr1/sz.json'))
def good(w):
    a=re.sub(r'[^A-Za-z]','',w)
    if re.fullmatch(r'[\(\[]?\d{1,3}[\)\]\.,;:?!]*',w): return True
    return len(a)>=2 and re.search(r'[aeiouyAEIOUY]',a) and len(a)>=len(w)*0.6 or w.lower() in ('a','i','o')
out={}
for k,t in S.items():
    t=re.sub(r'\b\d{3}\s*[-—–]\s*\d{3}\b','',t)
    W=t.split(); keep=[]
    for i,w in enumerate(W):
        win=W[max(0,i-3):i+4]
        r=sum(1 for x in win if good(x))/len(win)
        if r>=0.6: keep.append(w)
    out[k]=' '.join(keep)
json.dump(out,open('/tmp/cr1/sc.json','w'))
