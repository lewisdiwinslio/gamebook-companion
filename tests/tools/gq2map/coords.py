# The Den of Dragons: Merlin's Route Map (the X in the back field, routes to 21, 65, 58 and 155), the dark wood and the chasm,
# the valley of fog, the mirage road to Stonemarten Village, and the volcanic wasteland before Dragon Cavern. Plans beside
# the map: Stonemarten Village from the book's own map (north up), Dragon Cavern from the book's directions, and the Dreamtime.
VO=(36.0,0.0)    # Stonemarten Village
CO=(36.0,17.0)   # Dragon Cavern
DO=(0.0,38.0)    # the Dreamtime
s=0.0172
_V0={'v_79':(195,800),'v_20':(360,720),'v_28':(530,830),'v_61':(635,690),'v_52':(710,740),'v_44':(740,800),'v_50':(790,860),'v_39':(880,920),
     'v_24':(760,600),'v_55':(505,590),'v_48':(650,975),'v_83':(660,1100),'v_40':(1480,540),'v_66':(1655,520),'v_30':(1700,640),'v_34':(1340,690),
     'v_47':(1505,640),'v_60':(1195,790),'v_54':(1630,740),'v_72':(1600,850),'v_38':(1930,860),'v_51':(1225,900),'v_63':(1350,880),'v_74':(1470,870),
     'v_69':(1300,990),'v_43':(1560,965),'v_45':(1700,920),'v_89':(1460,1100),'v_57':(1200,520),'v_x':(330,895),'v_86':(1080,1010)}
V=lambda x,y:(round(VO[0]+0.8+(x-160)*s,2),round(VO[1]+1.6+(y-430)*s,2))
_C={'c_bones':(11.0,31.0),'c_trolls':(4.0,24.0),'c_dung':(9.4,18.6),'c_wraith':(15.4,24.2),'c_side':(9.4,12.6),'c_fungus':(4.4,8.8),
    'c_mino':(15.0,8.4),'c_pit':(20.2,12.4),'c_mach':(22.0,3.6),'c_shoreW':(20.4,25.6),'c_lake':(24.2,24.8),'c_shoreE':(27.0,20.4),'c_treas':(26.2,14.6),
    'c_cross':(14.0,40.6),'c_dark':(8.4,40.6),'c_funnel':(14.0,36.4),'c_steps':(20.2,40.4),'c_chest':(14.0,45.0),'c_dragon':(14.0,50.0)}
_D={f'd_{i}':(2.6+(i-2)%6*5.4,2.4+(i-2)//6*3.6) for i in range(2,13)}
C={
 'w_across':(12.3, 5.8),'w_chasm':(13.2, 11.6),'w_clear':(13.2, 25.5),'w_lost':(20.3, 21.8),'w_river':(10.0, 9.0),'w_troll':(15.2, 17.8),'w_wolf':(16.1, 21.7),'w_wood':(17.6, 25.4),'w_vapp':(23.8, 24.7),'w_field':(3.0, 30.0),'w_valley':(12.0, 3.0),'w_dead':(10.6, 32.4),'w_door':(27.6, 21.0),'w_road':(27.6, 27.0),'w_endless':(31.0, 17.6),'w_waste':(23.0, 33.4),'w_lava':(20.0, 30.6),'w_mouth':(26.4, 31.4),'m_cave':(2.6, 2.6),
}
for k,(x,y) in _V0.items(): C[k]=V(x,y)
_C={k:(round(x*1.05,2),round(y*0.6+(1.6 if y<34 else 0.6),2)) for k,(x,y) in _C.items()}
for O,M in ((CO,_C),(DO,_D)):
    for k,(x,y) in M.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
POINTS={}
def L(o,*pts): return tuple(round(v+(o[0] if i%2==0 else o[1]),2) for i,v in enumerate(pts))
# the village streets as drawn on the book's map: shown in full once you are in the village
VS=[[(195,800),(420,810),(700,805),(1000,835),(1300,810),(1650,805),(1930,860)],[(760,600),(790,700),(820,830),(880,1000),(700,1090)],
    [(1200,520),(1240,700),(1290,810)],[(1340,860),(1420,1000),(1460,1100)],[(1480,540),(1560,650),(1600,800)]]
SHAPES={
 'v_':[('ring',)+L(VO,0.5,1.0,32.0,14.2)]+[('track',[V(x,y) for x,y in pl]) for pl in VS],
 'c_':[('hline',)+L(CO,0.8,21.4,32.0,21.4)+('The upper caverns','The deeper caverns, past the machine')],
 'd_':[],
}
