import sys,importlib.util
sp=importlib.util.spec_from_file_location('p',sys.argv[1]); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)
pt=lambda k:(H.POINTS[k] if k in H.POINTS else H.P[k][1:3])
segs=[]
for _,ch,kd in H.ROADS:
    for a,b in zip(ch,ch[1:]): segs.append((a,b))
def ccw(a,b,c): return (c[1]-a[1])*(b[0]-a[0])-(b[1]-a[1])*(c[0]-a[0])
for i,(a,b) in enumerate(segs):
    for c,d in segs[i+1:]:
        if len({a,b,c,d})<4: continue
        A,B,C,D=map(pt,(a,b,c,d))
        if ccw(A,C,D)*ccw(B,C,D)<0 and ccw(A,B,C)*ccw(A,B,D)<0: print('CROSS',a,b,'x',c,d)
