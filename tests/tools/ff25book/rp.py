import sys,glob,re
# lines: N|old|new
P=[l.rstrip('\n').split('|') for l in open(sys.argv[1]) if l.strip()]
for f in sorted(glob.glob('w/s*.js')):
    L=open(f).read().split('\n')
    for i,l in enumerate(L):
        m=re.match(r"def\('?(\w+)'?,",l)
        if not m: continue
        for p in P:
            if p[0]==m.group(1):
                if p[1] not in l: print('MISS',p)
                else: L[i]=l=l.replace(p[1],p[2],1)
                p.append('done')
    open(f,'w').write('\n'.join(L))
for p in P:
    if 'done' not in p: print('NOLINE',p)
