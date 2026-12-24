# the roads, tracks, passages and journeys of Warbringer!: one for each pair of places the book joins, with waypoints where a
# way bends round the land, and the kind of way each is
import json,sys
sys.path.insert(0,'/tmp/wot5/map')
import coords
from coords import PO,BO
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
J=lambda o,x,y:(round(o[0]+x,2),round(o[1]+y,2))
KIND={frozenset(p):k for p,k in [
 (('p_roof','p_hall'),'stair'),(('p_hall','p_throne'),'door'),(('p_throne','p_bed'),'door'),(('p_bed','p_star'),'door'),(('p_star','p_throne'),'door'),
 (('p_throne','p_vault'),'stair'),(('p_dung','p_vault'),'lane'),(('p_roof','p_throne'),'stair'),(('p_garden','p_roof'),'stair'),
 (('w_irs','w_spires'),'road'),(('w_irs','w_march'),'road'),(('w_irs','w_north'),'road'),
]}
# the misprints (rulings rSpawn and rMis361) are jumps, not ways
SKIP={frozenset(p) for p in [('p_roof','w_rift'),('p_garden','p_star'),('w_grey','w_plain'),('w_irs','w_serak')]}
EXTRA=[('',['w_irs','w_rift'],'path'),('',['w_irs','w_wargr'],'path')]
VIA={  # each list runs from the first place named to the second
 ('p_sky','p_gate'):[J(PO,5.4,8.8)],
 ('p_barr','p_garden'):[J(PO,13.4,8.8),J(PO,11.2,7.6)],
 ('b_ditch','b_tall'):[(47.4,16.3)],('b_ditch','b_green'):[(47.1,15.65),(54.9,17.6)],('b_ford','b_green'):[(49.6,29.1)],
}
ROADS=[]; n=0
for a,b in json.load(open('/tmp/wot5/map/pedges.json')):
    if pre(a)!=pre(b) or frozenset((a,b)) in SKIP: continue
    f=frozenset((a,b)); k=KIND.get(f) or ('lane' if pre(a)=='p_' else 'path')
    seq=[a]
    for p in VIA.get((a,b),[]) or [q for q in VIA.get((b,a),[])][::-1]:
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b); ROADS.append(('',seq,k))
ROADS+=EXTRA
# Palace Row, from the barracks to the Palace gardens (349, 375), must cross two ways: the plan has no drawing without
CROSS_OK=[(('p_avenue','p_gate'),('w5','w6')),(('w6','p_garden'),('p_gate','p_hall'))]
