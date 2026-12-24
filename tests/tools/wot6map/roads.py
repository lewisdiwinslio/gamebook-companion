# the roads, tracks, passages and stairs of Inferno!: one for each pair of places the book joins, with waypoints where a way
# bends round the land, and the kind of way each is
import json,sys
sys.path.insert(0,'/tmp/wot6/map')
import coords
from coords import IO,RO
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
J=lambda o,x,y:(round(o[0]+x,2),round(o[1]+y,2))
KIND={frozenset(p):k for p,k in [
 (('i_throne','i_gate'),'lane'),(('i_throne','i_temple'),'lane'),
 (('w_camps','w_edge'),'path'),(('w_mouth','w_camp'),'path'),
 (('r_road','r_arch'),'road'),(('r_arch','r_bend'),'road'),
 (('r_road','r_stair'),'road'),(('r_arch','r_stair'),'road'),
]}
# the misprint of 420 (ruling rWorm: it prints 423 where the belly of the Worldworm, 424, is meant) is a jump, not a way
SKIP={frozenset(p) for p in [('r_etch','r_worm')]}
EXTRA=[]
VIA={  # each list runs from the first place named to the second
 ('w_mouth','w_head'):[(11.8,21.4),(5.0,21.0),(2.2,23.4)],
 ('w_pinn','w_fields'):[(6.4,30.6),(12.6,31.2)],
 ('w_camp','w_fields'):[(9.2,28.4),(12.8,29.6)],
 ('r_landing','r_way4'):[J(RO,23.0,24.4),J(RO,22.6,31.4)],
}
ROADS=[]; n=0
for a,b in json.load(open('/tmp/wot6/map/pedges.json')):
    if pre(a)!=pre(b) or frozenset((a,b)) in SKIP: continue
    f=frozenset((a,b)); k=KIND.get(f) or ('lane' if pre(a) in ('i_',) else 'bore' if pre(a)=='r_' else 'path')
    seq=[a]
    for p in VIA.get((a,b),[]) or [q for q in VIA.get((b,a),[])][::-1]:
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b); ROADS.append(('',seq,k))
ROADS+=EXTRA
CROSS_OK=[]
