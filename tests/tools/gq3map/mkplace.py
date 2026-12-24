import json, os
M = json.load(open('/tmp/gq3/map2/model.json'))
LP = dict(M['LBL']); LP.update(json.load(open('/tmp/gq3/map2/labelpos.json')) if os.path.exists('/tmp/gq3/map2/labelpos.json') else {})
O1, O2, O3, OD = (0.0, 16.0), (20.6, 16.0), (0.0, 38.4), (27.4, 0.0)
CS = 0.9
L = ["# The Gateway of Doom (GrailQuest 3): Avalon, and the three Levels of the Ghastly Kingdom of the Dead on squared paper from the",
     "# book's own maps (corridors shaded square by square, Wandering Monster country), and the Dreamtime.",
     "TITLE='The Gateway of Doom'", "STYLE='island'", "FLOURISH=False", "GRID_PRE=('a_','b_','e_')", "U=46", "PAD=0.7", "P={}",
     "def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)"]
for k, (name, x, y, kind, secs) in M['P'].items(): L.append(f"pl({k!r},{name!r},{x},{y},{kind!r},{secs!r})")
L.append("POINTS=" + repr({k: tuple(v) for k, v in M['POINTS'].items()}))
L.append("ROADS=" + repr([(a, b, c) for a, b, c in M['ROADS']]))
L.append("LABEL_OFF=20\nLABEL_POS=" + repr({k: tuple(v) for k, v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}\nREACH_LIM=40")
W1 = 0.6 + 20 * CS + 0.6; H1 = 1.5 + 20 * CS + 0.6; W3 = 0.6 + 40 * CS + 0.6
L.append(f"""COAST=[(-2.0,-3.0),(40.6,-3.0),(40.6,{O3[1]+H1+1.6}),(-2.0,{O3[1]+H1+1.6})]
ISLES=[]
LAKES=[[(19.2,10.4),(23.8,9.8),(25.0,12.2),(23.6,13.8),(19.6,13.6)]]
RIVERS=[]
REGIONS=[('woods',[(12.4,8.4),(18.6,7.0),(19.0,10.6),(12.6,11.2)]),('hills',[(0.4,6.4),(4.0,6.2),(4.2,8.8),(0.4,9.0)]),('grass',[(0.6,10.6),(7.4,10.8),(7.2,13.6),(0.4,13.6)]),('marsh',[(14.6,-0.4),(19.6,-0.6),(19.8,2.8),(14.4,3.0)])]
REGION_LABELS=[('The moor',17.2,3.6,0,'o_gate'),('The village',6.0,3.7,0,'o_street'),('The savannah',4.2,13.6,0,'o_sav'),('The mountains',2.4,6.2,0,'o_shack'),('The gloomy wood',15.6,11.4,0,'o_wood')]
INSETS=[({O1[0]},{O1[1]},{O1[0]+W1},{O1[1]+H1},'Level I of the Ghastly Kingdom: Maps 1 and 2 (Sections 65 and 80)','a_'),
 ({O2[0]},{O2[1]},{O2[0]+W1},{O2[1]+H1},'Level II: Map 3 (Section 74); the maze of 129 is not on the book\\u2019s map','b_'),
 ({O3[0]},{O3[1]},{O3[0]+W3},{O3[1]+H1},'Level III: Map 4 (Section 150)','e_'),
 ({OD[0]},{OD[1]},{OD[0]+12.8},{OD[1]+11.0},'The Dreamtime: the chambers of your dreams','d_')]
INSET_SHAPES={M['SH']!r}
INSET_WATER={{}}
CITY_ICONS=[]
EXTENT=[(-1.4,-2.4),(40.0,{O3[1]+H1+1.0})]
def build_secs(key):
    import json
    S=json.load(open(f'/tmp/dm/{{key}}.spec.json'))
    secs={{k:[str(s) for s in v[4]] for k,v in P.items()}}
    return secs""")
open('/tmp/hand/gq3_place.py', 'w').write('\n'.join(L) + '\n')
print('ok')
