import sys
def ccw(a,b,c): return (c[1]-a[1])*(b[0]-a[0])-(b[1]-a[1])*(c[0]-a[0])
def cross(P,E):
    out=[]
    for i,(a,b) in enumerate(E):
        for c,d in E[i+1:]:
            if len({a,b,c,d})<4: continue
            A,B,C,D=P[a],P[b],P[c],P[d]
            if ccw(A,C,D)*ccw(B,C,D)<0 and ccw(A,B,C)*ccw(A,B,D)<0: out.append((a,b,c,d))
    return out
E=[('below','corr'),('below','dung'),('below','far'),('bridge','clear'),('clear','hole'),('clear','porch'),('clear','wharf'),('core','exit'),('core','far'),('core','hatch'),('corr','dung'),('corr','heart'),('corr','steps'),('corr','tunnel'),('dung','steps'),('dung','tunnel'),('exit','hatch'),('far','porch'),('hatch','steps'),('heart','steps'),('hole','porch'),('hole','tube'),('tube','tunnel')]
P=dict(bridge=(0,0),clear=(2.2,0.4),wharf=(4.4,0),porch=(0.6,1.8),hole=(3.8,1.8),far=(0.6,3.2),tube=(3.8,3.2),core=(-1.2,4.6),exit=(-1.2,6.6),hatch=(0.4,6.6),below=(2.0,4.6),tunnel=(4.6,4.6),corr=(3.4,5.8),dung=(1.2,8.2),steps=(2.6,7.4),heart=(4.6,7.4))
print(cross(P,E))
