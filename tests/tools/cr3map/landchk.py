import importlib.util,math
spec=importlib.util.spec_from_file_location('m','/tmp/hand/cr3_place.py');H=importlib.util.module_from_spec(spec);spec.loader.exec_module(H)
def inpoly(x,y,P):
    c=False;j=len(P)-1
    for i in range(len(P)):
        xi,yi=P[i];xj,yj=P[j]
        if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi+1e-12)+xi: c=not c
        j=i
    return c
onland=lambda x,y:(inpoly(x,y,H.COAST) or any(inpoly(x,y,P) for P in H.ISLES)) and not any(inpoly(x,y,P) for P in H.LAKES)
P=lambda k:(H.PLACES[k][1],H.PLACES[k][2]) if k in H.PLACES else H.POINTS[k]
for n,seq,k in H.ROADS:
    if k!='sail': continue
    pts=[P(s) for s in seq]; land=0; tot=0; where=[]
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        L=math.dist((ax,ay),(bx,by)); m=max(2,int(L/0.2))
        for i in range(m+1):
            t=i/m; x,y=ax+(bx-ax)*t,ay+(by-ay)*t
            if math.dist((x,y),pts[0])<0.7 or math.dist((x,y),pts[-1])<0.7: continue
            tot+=1
            if onland(x,y): land+=1; where.append((round(x,1),round(y,1)))
    if land: print(seq[0],seq[-1],f'{land}/{tot}',where[:3],where[-1:])
