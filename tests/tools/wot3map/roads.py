# the roads, paths, streets, sea lanes and passages of Usurper!: one for each pair of places the book joins, with waypoints
# where a way bends round the land, and the kind of way each is
import json,sys
sys.path.insert(0,'/tmp/wot3/map')
import coords
from coords import RO,IO,DO,SO
pre=lambda k:k[:2] if len(k)>2 and k[1]=='_' else ''
KIND={frozenset(p):k for p,k in [
 (('kiyamo','lemne'),'road'),(('road','tor'),'road'),(('circle','road'),'road'),
 (('fortune','copse'),'path'),(('cairn','fortune'),'path'),
 (('d_throne','d_tower'),'stair'),(('d_study','d_throne'),'door'),(('d_circ','d_pit'),'door'),(('d_pit','d_tunnel'),'stair'),
 (('s_gate','s_wind'),'path'),(('r_quarry','r_tomb'),'bore'),(('s_left','s_wind'),'path'),
]}
# the moves of the voyages go by the harbors: the spice trader lands you at Iga, the Sea Dragon sails from Lemné
SKIP={frozenset(p) for p in [('home','lemne'),('kiyamo','shore'),('kiyamo','tor')]}
coords.POINTS.update({'iga':(8.6,39.4),'lemport':(7.4,32.2)})
EXTRA=[('',['home','w90','iga'],'sail'),('',['iga','w91','lemne'],'path'),('',['lemne','lemport'],'road'),
       ('',['lemport','w92','w93','w94','shore'],'sail'),('',['lemport','w95','w96','tor'],'sail')]
coords.POINTS.update({'w90':(7.8,40.4),'w91':(9.6,36.6),'w92':(4.4,29.4),'w93':(2.6,21.0),'w94':(4.0,14.6),'w95':(5.0,29.0),'w96':(5.4,25.8)})
J=lambda o,x,y:(round(o[0]+x,2),round(o[1]+y,2))
JC,JN,JS=J(IO,9.0,7.0),J(IO,9.0,3.4),J(IO,9.0,10.6)
VIA={  # each list runs from the first place named to the second; the streets of Irsmuncast meet at three crossings
 ('i_green','i_kwon'):[JC],('i_beasts','i_green'):[JS,JC],('i_beasts','i_kwon'):[J(IO,13.2,9.6)],('i_cross','i_kwon'):[JS,JC],
 ('i_green','i_hostel'):[JC,JS],('i_hostel','i_kwon'):[JS,JC],('i_hostel','i_north'):[JS,JC,JN],('i_cross','i_north'):[JS,JC,JN],
 ('i_flame','i_green'):[JN,JC],('i_flame','i_kwon'):[J(IO,13.2,3.6)],('i_kwon','i_merch'):[J(IO,15.4,3.6)],
 ('r_mound','r_quarry'):[J(RO,17.2,11.0),J(RO,19.2,7.0),J(RO,18.6,3.2),J(RO,16.0,1.2)],('r_quarry','r_tomb'):[J(RO,16.2,0.4),J(RO,19.8,2.8),J(RO,20.6,7.0),J(RO,18.6,12.2)],
 ('r_mound','r_vic'):[J(RO,4.0,12.8)],('r_north','r_vic'):[J(RO,2.4,3.0)],('r_quarry','r_victor'):[J(RO,16.4,2.8)],
}
ROADS=[]; n=0
for a,b in json.load(open('/tmp/wot3/map/pedges.json')):
    if pre(a)!=pre(b) or frozenset((a,b)) in SKIP: continue
    f=frozenset((a,b)); k=KIND.get(f) or ('road' if pre(a)=='i_' else 'lane' if pre(a) in ('d_',) else 'path')
    seq=[a]
    for p in VIA.get((a,b),[]) or [q for q in VIA.get((b,a),[])][::-1]:
        n+=1; nm=f'w{n}'; coords.POINTS[nm]=tuple(p); seq.append(nm)
    seq.append(b); ROADS.append(('',seq,k))
ROADS+=EXTRA
