import json,re,sys
s=json.load(open('secs.json'))
def cl(t):
    t=re.sub(r"[|©®~_]"," ",t)
    t=re.sub(r"(?<=\w)- (?=[a-z])","",t)
    t=re.sub(r"\s+[\.\-:;',‘’!]{1,3}(?=\s)"," ",t)
    t=re.sub(r"[Tt]urn\s*to\s*(?=\d)","turn to ",t)
    t=re.sub(r"\s+"," ",t)
    return t.strip()
a,b=int(sys.argv[1]),int(sys.argv[2])
for k in range(a,b+1):
    k=str(k)
    if k in s: print(f"[{k}] {cl(s[k])}\n")
