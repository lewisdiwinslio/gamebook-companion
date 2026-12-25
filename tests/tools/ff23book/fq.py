import re,sys,glob
fx={}
for ln in open(sys.argv[1]):
    ln=ln.strip()
    if not ln: continue
    n,rest=ln.split(':',1); fx[n.strip()]=rest.split()
for f in sorted(glob.glob('w/s*.js')):
    L=open(f).read().split('\n')
    for i,l in enumerate(L):
        m=re.match(r"def\('?(\w+)'?,",l)
        if not m or m.group(1) not in fx: continue
        vals=fx[m.group(1)]; marks=l.count('/*?*/')
        if vals!=['?'] and len(vals)!=marks: print('COUNT',m.group(1),marks,vals); continue
        if vals==['?']: L[i]=l.replace('/*?*/',''); continue
        it=iter(vals)
        L[i]=re.sub(r"-?[\d.]+/\*\?\*/", lambda mm: next(it), l)
    open(f,'w').write('\n'.join(L))
