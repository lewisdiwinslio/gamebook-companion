# the roads, paths, sea lanes and passages of Overlord!: one for each pair of places the book joins, with waypoints where a
# way bends round the land, and the kind of way each is
import json,sys
sys.path.insert(0,'/tmp/wot4/map')
import coords
from coords import IO,RO
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
J=lambda o,x,y:(round(o[0]+x,2),round(o[1]+y,2))
SAIL={'sloop','thport','tor','isea','storm','esea','isle','fangs','eastsh','unicorn','elves','westsh'}
KIND={frozenset(p):k for p,k in [
 (('i_bed','i_throne'),'door'),(('i_star','i_throne'),'door'),(('i_hall','i_star'),'door'),(('i_star','i_study'),'door'),(('i_study','i_throne'),'door'),
 (('r_corr','r_door'),'lane'),(('r_corr','r_mirror'),'door'),(('r_mirror','r_shadow'),'stair'),
 (('sloop','westsh'),'sail'),(('sloop','thport'),'sail'),(('sloop','tor'),'sail'),(('isea','tor'),'sail'),(('isea','storm'),'sail'),
 (('storm','unicorn'),'sail'),(('tor','unicorn'),'sail'),(('eastsh','tor'),'sail'),(('elves','fangs'),'sail'),(('fangs','isle'),'sail'),
 (('esea','fangs'),'sail'),(('esea','isle'),'sail'),(('esea','eshore'),'sail'),
 (('deep','foot'),'road'),(('bridge','foot'),'bridge'),(('bridge','ledge'),'bridge'),
]}
# the moves out of the Isle of Thieves go by its harbor; the beach boat sails by the Haven of Tor
SKIP={frozenset(p) for p in [('isea','thtemple'),('isea','thelf'),('storm','thport'),('eastsh','isea')]}
EXTRA=[('',['thport','w90','isea'],'sail'),('',['thelf','thport'],'road')]
coords.POINTS.update({'w90':(26.6,22.8)})
VIA={  # each list runs from the first place named to the second
 ('i_kwon','i_throne'):[J(IO,3.6,9.0),J(IO,3.6,4.4)],('i_kwon','i_wall'):[J(IO,12.4,12.2)],
 ('cave','crags'):[J((0,0),25.6,8.4)],
 ('tor','unicorn'):[(33.6,19.6),(36.4,21.6)],('isea','storm'):[(33.0,24.8)],('storm','unicorn'):[(36.8,25.6)],
 ('elves','fangs'):[(38.0,21.6),(37.6,19.2),(38.4,17.4)],
}
ROADS=[]; n=0
for a,b in json.load(open('/tmp/wot4/map/pedges.json')):
    if pre(a)!=pre(b) or frozenset((a,b)) in SKIP: continue
    f=frozenset((a,b)); k=KIND.get(f) or ('lane' if pre(a) in ('i_','r_') else 'path')
    seq=[a]
    for p in VIA.get((a,b),[]) or [q for q in VIA.get((b,a),[])][::-1]:
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b); ROADS.append(('',seq,k))
ROADS+=EXTRA
CROSS_OK=[]
