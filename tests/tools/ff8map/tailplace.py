ROADS=[
 ('',['c1','c4'],'path'),('',['c1','c12'],'path'),('',['c1','x_edge'],'path'),('',['c4','c34','c18','c29','x_mist','c33','c20','c9','c5','c29'],'path'),
 ('',['c18','c6'],'path'),('',['c29','c23','c14'],'path'),('',['c9','c13','c35','c16'],'path'),('',['c13','c3','c21'],'path'),
 ('',['c3','c26','c8'],'path'),('',['c26','c24','c5'],'path'),('',['c24','c17','c12','c25'],'path'),
 ('',['c16','c32','x_cross','c19','c27'],'path'),('',['c16','c30','c7','c11'],'path'),('',['c7','x_cross','c15','c28','c10','x_will'],'path'),('',['c15','x_wisp'],'path'),
 ('',['x_edge','x_tav','x_sel'],'road'),('',['x_tav','x_poom'],'road'),('',['x_road','x_tav'],'road'),('',['x_edge','x_grim'],'path'),
]
POINTS={}
LABEL_OFF=26
LABEL_POS={'x_road':(0,-20,'middle'),'x_wisp':(0,-18,'middle'),'c19':(-18,5,'end'),'c10':(0,32,'middle'),'c28':(0,-18,'middle'),'c32':(0,32,'middle'),'c29':(14,-16,'start'),'c17':(-20,5,'end'),'x_edge':(-16,8,'end')}
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
LANDW=18.4; LANDH=22.8
COAST=[(-0.4,-0.4),(LANDW,-0.4),(LANDW,LANDH),(-0.4,LANDH)]
RIVERS=[([(-0.3,7.5),(2.2,7.7),(4.8,7.5),(7.3,7.7),(9.8,7.6),(12.3,7.5),(14.8,7.7),(18.3,7.6)],0.3)]
REGIONS=[('woods',[(-0.3,-0.3),(18.3,-0.3),(18.3,1.4),(-0.3,1.4)]),('marsh',[(-0.3,1.4),(18.3,1.4),(18.3,19.6),(-0.3,19.6)]),('grass',[(-0.3,19.6),(18.3,19.6),(18.3,22.7),(-0.3,22.7)])]
REGION_LABELS=[('Scorpion Swamp',15.8,18.2,0,'c25'),('Foulbrood River',15.6,6.9,0,'c21'),('Fenmarge',8.6,22.3,0,'x_tav')]
EXTENT=[(-0.6,23.0),(18.6,-0.6)]
INSETS=[]
def build_secs(key):
    import json
    S=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S['sections'] if s not in seen]
    if miss: print('UNPLACED',miss)
    return secs
