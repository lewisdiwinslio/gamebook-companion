import importlib.util,random,itertools,json,sys
sp=importlib.util.spec_from_file_location('p','/tmp/gq5/map/place.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)
pos=lambda k:(H.POINTS[k] if k in H.POINTS else H.P[k][1:3])
segs=set()
for _,ch,_k in H.ROADS:
    for i in range(len(ch)-1): segs.add(tuple(sorted((ch[i],ch[i+1]))))
segs=list(segs)
movable=[k for k in H.P if k.startswith('f_') and k not in H.RAILS]
P0={k:pos(k) for k in movable}; cur={}
def gp(k): return cur.get(k) or pos(k)
def X(a,b,c,d):
    f=lambda p,q,r:(r[0]-p[0])*(q[1]-p[1])-(r[1]-p[1])*(q[0]-p[0])
    return f(c,d,a)*f(c,d,b)<0 and f(a,b,c)*f(a,b,d)<0
def count(sub=None):
    n=0; L=segs if sub is None else sub
    for s in L:
        for t in segs:
            if s>=t and sub is None: continue
            if set(s)&set(t): continue
            if X(gp(s[0]),gp(s[1]),gp(t[0]),gp(t[1])): n+=1
    return n
def near(): # keep places apart
    pen=0
    for a,b in itertools.combinations(movable,2):
        pa,pb=gp(a),gp(b); d=((pa[0]-pb[0])**2+(pa[1]-pb[1])**2)**.5
        if d<2.2: pen+=(2.2-d)*3
    return pen
R=float(sys.argv[1]) if len(sys.argv)>1 else 1.6
random.seed(1); best=count()+near(); print('start',count())
for it in range(int(sys.argv[2]) if len(sys.argv)>2 else 3000):
    k=random.choice(movable); old=cur.get(k)
    x0,y0=P0[k]; cur[k]=(x0+random.uniform(-R,R),y0+random.uniform(-R,R))
    sc=count()+near()
    if sc<=best: best=sc
    else:
        if old is None: del cur[k]
        else: cur[k]=old
print('end',count(),'pen',round(near(),2))
json.dump({k:[round(v[0]/H.FS,3),round(v[1]/H.FS,3)] for k,v in cur.items()},open('/tmp/gq5/map/nudge.json','w'))
