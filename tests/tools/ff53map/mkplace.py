import json,os
G=json.load(open('graph.json')); P=G['P']
H=json.load(open('c/hand_ins.json'))
OS=2.2
pos={k:(round(v[1]*OS,2),round((v[2]+0.0)*OS,2)) for k,v in P.items() if k[:2]=='o_'}
SC={}
def place(pre,ox,oy,s,pad=(4.0,3.2,4.4,2.4)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  SC[pre]=(ox-min(xs)*s,oy-min(ys)*s,s)
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  x2=ox+(max(xs)-min(xs))*s+pad[2]; x1=ox-pad[0]
  if x2-x1<10.0: x2=x1+10.0
  return (round(x1,2),round(oy-pad[1],2),round(x2,2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
X1=40.0
I={}
def col(pres,x,y,s=2.6):
  for p in pres:
    I[p]=place(p,x,y,s); y=I[p][3]+4.0
col(['a_','h_'],X1+4.0,2.0)
X2=max(I[p][2] for p in I)+1.4
col(['d_','m_','f_','t_'],X2+4.0,2.0)
X3=max(I[p][2] for p in I)+1.4
col(['y_','g_','k_'],X3+4.0,2.0)
X4=max(I[p][2] for p in I)+1.4
col(['c_'],X4+4.0,2.0)
TIT={'a_':'Rassin Abbey','h_':'Hallow’s Well','d_':'Driteham','m_':'Mussuck','f_':'Fenford','t_':'Tallow','y_':'Aryll','g_':'Gwythain’s barrow','k_':'The outlaws’ camp','c_':'Claybury'}
POINTS={}
LANES={'a_':[('gate','hall'),('hall','garden')],
 'h_':[('gate','square'),('square','temple'),('square','relics'),('relics','falcon'),('falcon','apoth'),('square','taverns'),('gate','rest'),('square','clown'),('square','alley'),('alley','tent'),('tent','south'),('square','west'),('west','wall'),('wall','block')],
 'd_':[('street','house')], 'm_':[('cross','well')], 'f_':[('inn','road')], 't_':[],
 'y_':[('elders','barn'),('elders','tunnel')], 'g_':[('circle','tunnel'),('tunnel','chamber')], 'k_':[('wall','keep')],
 'c_':[('village','room'),('village','circle'),('village','wood'),('village','monastery'),('monastery','crypt')]}
OVER=[('moor','abbeyroad'),('abbeyroad','bridge'),('westroad','junction'),('junction','mussroad'),('mussroad','wode'),('fenroad','graveyard'),('graveyard','tallowhills'),('blackmire','samhut'),('samhut','isle'),('samhut','selroad'),('selroad','selwick'),('selwick','paddocks'),('hills','hillsw'),('hillsw','westfork'),('westfork','forest'),('forest','campwood'),('westfork','selroad')]
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls: ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Spellbreaker. Overland from the book: Rassin Abbey on the eastern moors, Hallow’s Well over the Sanct, Aryll and the barrow in the southern hills,",
"# Driteham, Mussuck and Fenford west through the forest, Blackmire and Selwick south-west, Tallow and Claybury in the western hills.",
"TITLE='Spellbreaker'","FLOURISH=False","STYLE='island'","LANDLOCK=True","GRID_PRE=('y_','g_','c_')","U=46","PAD=0.6","REACH_LIM=9","P={}"]
for k,v in P.items():
  x,y=pos[k]; L.append(f"P[{k!r}]=({v[0]!r},{x},{y},{v[3]!r},{v[4]!r})")
L.append("POINTS="+repr(POINTS))
L.append("ROADS="+repr(ROADS))
L.append("WALK_EXITS="+repr(EXITS))
L.append("LABEL_OFF=22")
LP=json.load(open("labpos.json")) if os.path.exists("labpos.json") else {}
L.append("LABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}")
L.append("WHERE={}"); L.append("WALL=[]"); L.append("GATES=[]")
S=lambda pts:[(round(x*OS,2),round((y+0.0)*OS,2)) for x,y in pts]
L.append("COAST="+repr(S([(0.0,2.4),(18.4,2.4),(18.4,14.6),(0.0,14.6)])))
L.append("ISLES=[]"); L.append("LAKES="+repr([S([(4.4,11.0),(5.6,10.9),(5.9,11.8),(4.6,12.0)])])); L.append("RIVERS="+repr([(S([(13.2,2.4),(13.4,5.0),(13.6,7.2),(13.2,10.0),(13.0,14.6)]),0.3),(S([(9.2,2.4),(7.8,4.4),(6.2,6.6),(4.8,8.0),(3.0,9.4),(0.0,10.4)]),0.24)]))
REG=[('marsh',[(4.0,9.4),(7.0,9.4),(7.0,12.0),(4.0,12.0)]),('hills',[(9.4,9.0),(13.0,9.0),(13.0,14.4),(9.4,14.4)]),('woods',[(7.0,4.0),(10.6,4.0),(10.6,7.6),(7.0,7.6)]),('woods',[(7.4,8.6),(9.4,8.6),(9.4,11.8),(7.4,11.8)]),('hills',[(0.2,5.4),(3.0,5.4),(3.0,9.2),(0.2,9.2)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('Blackmire',4.4,9.6,0,'o_blackmire'),('The western hills',1.4,5.8,0,'o_tallowhills'),('The forest',8.8,4.4,0,'o_westroad'),('The southern hills',11.2,14.0,0,'o_hills'),('Miremere',5.1,12.4,0,'o_isle'),('The River Sanct',13.8,4.0,90,'o_bridge'),('The Grimiry River',7.4,5.0,0,'o_westroad')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round((y+0.0)*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(16.6,6.2,'a_','temple'),(12.2,7.6,'h_','tower'),(8.2,5.8,'d_','village'),(5.2,5.2,'m_','village'),(6.4,8.6,'f_','village'),(2.6,8.8,'t_','village'),(11.2,11.0,'y_','village'),(11.0,13.6,'g_','stonering'),(9.0,9.0,'k_','tower'),(0.8,6.6,'c_','tower')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round((y+0.0)*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),14.8*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})
