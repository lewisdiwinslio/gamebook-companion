import sys,re,glob
# usage: fix.py sec:old:new ...
for a in sys.argv[1:]:
    s,o,n=a.split(':')
    done=False
    for f in glob.glob('w/s*.js'):
        L=open(f).read().split('\n')
        for i,l in enumerate(L):
            if l.startswith(f'def({s},'):
                nl=re.sub(r'(?<![\w.])%s(?=[\]\),])'%o, n, l)
                # only replace numbers not inside strings like sk/st values: restrict to to(x) or ', x]' or ', x,'
                nl=re.sub(r'to\(%s\)'%o, f'to({n})', l)
                nl=re.sub(r"(\], |', )%s(\]|, '|, has|, ')"%o, lambda m:m.group(1)+n+m.group(2), nl)
                nl=re.sub(r"(win:|luck\(|LK\()%s\b"%o, lambda m:m.group(1)+n, nl)
                nl=re.sub(r"((?:luck|LK)\(\d+, )%s\)"%o, lambda m:m.group(1)+n+')', nl)
                nl=re.sub(r"(cast\('\w+', [^,]+, )%s\)"%o, lambda m:m.group(1)+n+')', nl)
                if nl==l: print('NOCHANGE',a)
                L[i]=nl; done=True
        open(f,'w').write('\n'.join(L))
    if not done: print('NODEF',a)
