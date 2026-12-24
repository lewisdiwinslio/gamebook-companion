import importlib,sys,json,subprocess
sys.path.insert(0,'/tmp/hand')
out={}
for k in 'cr1 ff10 ff24 ff2 ff7 ff9 fl1 gd1 gq1 lw1 lw2 lw3 wot1'.split():
    H=importlib.import_module(k+'_place')
    pre=[p for *_,p in H.INSETS]
    def reg(pk):
        for p in pre:
            if pk.startswith(p): return p
        return ''
    r=subprocess.run(['python3','handrender3.py',k],capture_output=True,text=True,cwd='/tmp/hand').stdout
    L=[]
    for line in r.splitlines():
        if line.startswith('  jump'):
            _,A,B,*rest=line.split(None,3)
            ev=eval(rest[0]) if rest else []
            L.append((A,B,reg(A),reg(B),ev))
    out[k]=L
    x=[l for l in L if l[2]!=l[3]]
    print(k,'jumps',len(L),'cross-plan',len(x),'insets',[(p,t) for *_,t,p in H.INSETS])
json.dump(out,open('/tmp/xp.json','w'))
