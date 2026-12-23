import json,sys,importlib,os
sys.path.insert(0,'/tmp/lw2/map')
import coords, assign; importlib.reload(coords); importlib.reload(assign)
from coords import C,POINTS
A=assign.A
KIND={'woods':'copse','raft':'raftm','path':'cross'}
S=lambda *seq,k='sail',n='':(n,list(seq),k)
roads=[
 # Holmgard
 S('h_arm','h_wagon','h_tav',k='road'), S('h_tav','h_quay',k='road'),
 # the voyage out: from the quay to the five first mornings, then on to the fire in the hold
 *[S('h_quay',e) for e in ('s_kraan','s_trade','s_long','s_wreck','s_pirate')],
 *[S(e,'s_fire') for e in ('s_kraan','s_trade','s_long','s_wreck','s_pirate')],
 S('s_fire','s_cabin','s_storm','s_adrift','s_fboat'), S('s_storm','beach'), S('s_adrift','beach'),
 # the voyage home
 S('fleet','fog','flag'), S('fog','swim'), S('flag','swim'), S('flag','kalkarm'), S('swim','hulk'), S('hulk','kalkarm'), S('swim','kalkarm'), S('kalkarm','gulf','h_quay'),
 # the Wildlands coast road
 S('cr_w','cr_j','cr_e','tree',k='path'), S('cr_j','beach',k='path'),
 S('shrine','toll','chat','inn39',k='path'), S('riders','chat',k='path'), S('riders','toll',k='path'),
 S('inn39','cliff','v_inn',k='path'), S('inn39','wheel','v_inn',k='path'),
 # the village by the cove
 S('v_inn','v_yard',k='lane'), S('v_room','v_inn',k='stair'), S('v_yard','v_wheel',k='lane'), S('v_yard','v_wain','v_stable','v_bridge',k='road'),
 S('v_wain','v_smith',k='door'), S('v_smith','v_street','v_wheel',k='lane'),
 # Durenor
 S('v_bridge','ridge','hill138','wtower','fork35','sbridge',k='path'), S('ridge','szall','hill138',k='path'), S('fork35','cabin','sbridge',k='path'),
 S('v_bridge','track334','knight',k='path'), S('track334','dense',k='path'), S('knight','dense',k='path'), S('hill138','dense',k='path'), S('wtower','dense',k='path'),
 S('dense','rift','bridge47',k='path'), S('dense','bridge47',k='path'),
 # the highway to Hammerdal and Tarnalin
 S('hwy','camp','foot',k='road'), S('foot','t_mouth',k='path'), S('foot','t_fork',k='path'),
 S('t_mouth','t_fork',k='bore'), S('t_mouth','t_nood',k='bore'), S('t_nood','t_fork',k='bore'), S('t_fork','t_wagon','t_helg',k='bore'), S('t_fork','t_plat','t_helg',k='bore'),
 S('t_helg','t_bar',k='bore'), S('t_nood','t_bar',k='bore'), S('t_bar','hammer',k='road'),
 # Ragadorn
 S('r_wgate','r_westg','r_beggar',k='road',n='Westgate Lane'), S('r_beggar','r_corner',k='road',n='Beggar Lane'), S('r_westg','r_orange',k='door'),
 S('r_corner','r_bk',k='road',n='Black Knight Street'), S('r_wgate','r_axe','r_bk',k='road',n='Axe Lane'), S('r_corner','r_anch',k='road',n='Anchor Street'),
 S('r_bk','r_back','r_lwf',k='lane',n='Sage Street'), S('r_anch','r_lwf',k='lane'), S('r_lwf','r_quay',k='jetty',n='Ragadorn Bridge'),
 S('r_wgate','r_wbw',k='road',n='West Bank Walk'), S('r_wbw','r_look','lk2','r_lwf',k='road',n='Lookout Street'),
 S('r_jetty','r_booty',k='road',n='Booty Walk'), S('r_booty','r_tombst','r_tomb',k='road',n='Tomb Street'), S('r_tomb','r_watch',k='road',n='Watchtower Street'),
 S('r_jetty','r_quay','r_ebw','r_oxy',k='road',n='Eastbank Wharf'), S('r_oxy','r_smith','r_310',k='road',n='Oxyoke Way'), S('r_oxy','r_trade',k='door'), S('r_310','r_coach',k='road'),
 S('r_jetty','r_barn','r_j83',k='road',n='Barnacle Street'), S('r_barn','r_tav',k='door'), S('r_tav','r_tomb',k='door'), S('r_j83','r_cooper',k='road',n='Cooper Way'), S('r_cooper','r_tav',k='lane'),
 S('r_j83','r_uni','r_coach',k='road',n='Unicorn Street'), S('r_quay','r_alch','r_coach',k='road',n='East Trade Lane'), S('r_coach','r_game',k='door'),
 # Port Bax
 S('x_gate','x_street','x_ave',k='road'), S('x_gate','x_hall',k='door'), S('x_hall','x_street',k='lane'), S('x_ave','x_watch',k='lane'), S('x_ave','x_red',k='road'), S('x_watch','x_red',k='lane'),
 S('x_red','x_cons',k='road'), S('x_cons','x_fleet',k='jetty'),
]
LP=json.load(open('/tmp/lw2/map/labelpos.json')) if os.path.exists('/tmp/lw2/map/labelpos.json') else {}
L=open('/tmp/lw2/map/head.txt').read().splitlines()
L.append("TITLE='Fire on the Water'\nSTYLE='island'\nFLOURISH=False\nU=50\nPAD=0.7\nP={}")
L.append("def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)")
for k,(name,kind,secs) in A.items():
    x,y=C[k]; L.append(f"pl({k!r},{name!r},{x},{y},{KIND.get(kind,kind)!r},{secs!r})")
L.append("POINTS="+repr(POINTS)); L.append("ROADS="+repr(roads))
L.append("LABEL_OFF=24\nLABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}\nWHERE={}")
L.append(open('/tmp/lw2/map/tail.txt').read())
open('/tmp/hand/lw2_place.py','w').write('\n'.join(L)+'\n')
print(len(roads),'roads')
