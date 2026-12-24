import sys,re,glob
for a in sys.argv[1:]:
    n,o,nw=a.split(':'); done=False
    for f in glob.glob('/tmp/ff21/w/*.js'):
        L=open(f).read().split('\n')
        for i,l in enumerate(L):
            if l.startswith(f'def({n},'):
                l2,k=re.subn(r'(?<![\w.])'+re.escape(o)+r'( /\*\?\*/)?(?![\w.])',nw,l,count=1)
                if k: L[i]=l2; done=True
        if done: open(f,'w').write('\n'.join(L)); break
    print(a,'OK' if done else 'MISS')
