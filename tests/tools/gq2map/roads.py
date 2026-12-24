# the roads, tracks, passages and voyages of The Den of Dragons: one for each pair of places the book joins
import json,sys
sys.path.insert(0,'/tmp/gq2/map')
import coords
from coords import VO,CO,DO
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
J=lambda o,x,y:(round(o[0]+x,2),round(o[1]+y,2))
KIND={frozenset(p):k for p,k in [
 (('w_field','w_chasm'),'path'),(('w_field','w_wood'),'path'),(('w_field','w_vapp'),'path'),(('w_field','w_dead'),'path'),
 (('w_road','w_vapp'),'road'),(('w_door','w_road'),'road'),(('w_door','w_vapp'),'road'),
 (('c_shoreW','c_shoreE'),'sail'),(('c_shoreE','c_wraith'),'sail'),(('c_lake','c_shoreW'),'sail'),(('c_lake','c_shoreE'),'sail'),
 (('v_51','v_86'),'bore'),
]}
# real jumps, not ways: Merlin's magic, the dreams, the machine's spiral of light, waking in another cavern
SKIP={frozenset(p) for p in [('m_cave','w_field'),('c_bones','c_dragon'),('c_bones','c_mach'),('c_cross','c_mach'),('c_dark','c_mach')]}
EXTRA=[]
VIA={  # each list runs from the first place named to the second
 ('c_shoreE','c_wraith'):[J(CO,25.0,11.4)],
 ('w_field','w_valley'):[(1.8,18.0),(3.6,8.0),(8.6,2.6)],
}
ROADS=[]; n=0
for a,b in json.load(open('/tmp/gq2/map/pedges.json')):
    if pre(a)!=pre(b) or frozenset((a,b)) in SKIP or pre(a)=='d_': continue
    f=frozenset((a,b)); k=KIND.get(f) or ('bore' if pre(a)=='c_' else 'path')
    seq=[a]
    for p in VIA.get((a,b),[]) or [q for q in VIA.get((b,a),[])][::-1]:
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b); ROADS.append(('',seq,k))
ROADS+=EXTRA
CROSS_OK=[]
