import os,re,difflib
files=sorted(f for f in os.listdir('txt2') if f.endswith('.txt'))
def toks(d):
    out=[]
    for f in files:
        t=open(d+'/'+f).read().replace('\n',' ')
        for m in re.finditer(r"(Defence|Endurance|Lose|lose|Subtract|subtract|Restore|restore|Damage|Modifier|score|is only|is)\W{0,6}(?:[a-z ]{0,30}?)(\d{1,2})(?!\d)",t):
            out.append((m.group(1).lower(),int(m.group(2)),f))
    return out
a=toks('txt'); b=toks('txt2')
A=[(x,y) for x,y,f in a]; B=[(x,y) for x,y,f in b]
sm=difflib.SequenceMatcher(None,A,B,autojunk=False)
for op,a1,a2,b1,b2 in sm.get_opcodes():
    if op=='replace': print(op, a[a1:a2], '|', b[b1:b2])
print(len(A),len(B))
