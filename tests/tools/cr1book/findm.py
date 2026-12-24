import json,re,sys
H=json.load(open('/tmp/cr1/H.json'))
MAP=str.maketrans({'g':'9','o':'0','O':'0','S':'5','§':'5','l':'1','I':'1','i':'1','|':'1','B':'8','Z':'2','z':'2','s':'5','t':'1','?':'7','b':'6','q':'9','D':'0','G':'6','T':'7'})
def f(p): return '/tmp/cr1/pp/q%03d%s.png.6.txt'%(p//2,'ab'[p%2])
for m in map(int,sys.argv[1:]):
    a=next(H[str(m-k)] for k in range(1,8) if str(m-k) in H); b=H.get(str(m+1)) or H.get(str(m+2))
    ps=range(a[0],(b[0] if b else a[0])+1)
    hits=[]
    for p in ps:
        L=open(f(p)).read().split('\n')
        for i,x in enumerate(L):
            s=x.strip()
            if len(s)<=14:
                for t in re.split(r'[\s!:;,.\'‘’"“”\-—_~°*•^`]+',s):
                    if t and t.translate(MAP)==str(m): hits.append((p,i,s))
    print(m,'pages',list(ps),hits)
