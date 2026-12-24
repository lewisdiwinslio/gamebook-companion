import json,re
H=json.load(open('/tmp/cr1/H.json')); S=json.load(open('/tmp/cr1/secs_c.json')); A=json.load(open('/tmp/cr1/assign2.json'))
H.setdefault('213',[95,120]); order=sorted(S,key=lambda k:tuple(H[k]))
blocks=[]  # (anchor digits or None, text)
for k in order:
    t=S[k]
    dig=A.get(k,[None]*6)[5] if k in A else None
    # split on inline markers: '. 86 Eleusis' etc.
    parts=re.split(r'(?<=[\.\?\!\)’”])\s*[!:;,\'"‘’\-_\s]*\s(\d{1,3})\s*[!:;,\'"‘’\-_\s]*\s(?=[A-Z‘’\'"(])',t)
    junk=len(re.findall(r'\b(the|and|you|to|of|a|is|your|in|go|turn)\b',parts[0].lower()))<4
    if not junk: blocks.append([k,dig,parts[0]])
    for i in range(1,len(parts),2):
        blocks.append([None,parts[i],parts[i+1]])
# sequential numbering: walk; block with explicit inline number n (if plausible next) sets it
out={}; n=0; log=[]
for k,dig,txt in blocks:
    if k is None:
        cand=int(dig)
        if n<cand<=n+3: n=cand
        else:
            # implausible: treat as text continuation of previous
            out[str(n)]=out.get(str(n),'')+' '+dig+' '+txt; continue
    else:
        n+=1
        if str(n)!=k: log.append((k,n))
    out[str(n)]=(out.get(str(n),'')+' '+txt).strip()
print('total',n,'relabels',len(log),log[:60])
json.dump(out,open('/tmp/cr1/secs_r.json','w'))
