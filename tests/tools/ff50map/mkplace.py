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
X1=37.0
I={}
I['m_']=place('m_',X1+4.0,4.0,2.4)
X2=I['m_'][2]+1.4
I['k_']=place('k_',X2+4.0,4.0,2.6)
TIT={'m_':'Inside Firetop Mountain','k_':'Kaad'}
POINTS={}
G2=G['pairs']
LANES={'m_':[(a[2:],b[2:]) for a,b in G2 if a[:2]==b[:2]=='m_'],'k_':[(a[2:],b[2:]) for a,b in G2 if a[:2]==b[:2]=='k_']}
OVER=[(a[2:],b[2:]) for a,b in G2 if a[:2]==b[:2]=='o_']
ROADS=[('',['o_'+a,'o_'+b],'path') for a,b in OVER]
for pre,ls in LANES.items():
  for a,b in ls: ROADS.append(('',[pre+a,pre+b],'lane'))
EXITS=[]
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b])
L=["# Return to Firetop Mountain. Overland from the book's words: Anvil in the west, the path east to Firetop Mountain, the fork south",
"# towards Darkwood Forest and on to Stonebridge, the Red River west to the tributary and Kaad, and the eagle's flight north-east.",
"# Inside the mountain the tunnels follow the book's lefts and rights; the book gives no compass directions there.",
"TITLE='Return to Firetop Mountain'","FLOURISH=False","STYLE='island'","LANDLOCK=True","GRID_PRE=('m_',)","U=46","PAD=0.6","REACH_LIM=9","P={}"]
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
L.append("COAST="+repr(S([(0.0,0.6),(15.8,0.6),(15.8,14.4),(0.0,14.4)])))
L.append("ISLES=[]"); L.append("LAKES=[]"); L.append("RIVERS="+repr([(S([(8.2,11.6),(7.2,12.0),(5.6,12.6),(3.8,12.9),(2.2,12.9),(0.9,12.9),(0.2,13.0)]),0.3),(S([(0.9,12.9),(0.8,11.6),(0.9,10.6)]),0.18)]))
REG=[('woods',[(5.4,7.0),(8.0,7.0),(8.0,8.6),(5.4,8.6)]),('peaks',[(12.8,1.0),(15.4,1.0),(15.4,4.4),(12.8,4.4)])]
L.append("REGIONS="+repr([(k,S(p)) for k,p in REG]))
RL=[('The Pagan Plains',9.4,3.6,0,'o_sky'),('Darkwood Forest',7.0,8.6,0,'o_wood'),('The Red River',4.6,13.7,0,'o_river2'),('Firetop Mountain',14.1,1.4,0,'o_boulders')]
L.append("REGION_LABELS="+repr([(t,round(x*OS,2),round((y+0.0)*OS,2),a,k) for t,x,y,a,k in RL]))
CI=[(14.0,3.6,'m_','cave'),(0.9,10.4,'k_','village')]
L.append("CITY_ICONS="+repr([(round(x*OS,2),round((y+0.0)*OS,2),p,kd) for x,y,p,kd in CI]))
L.append("INSETS="+repr([(I[p][0],I[p][1],I[p][2],I[p][3],TIT[p],p) for p in I]))
L.append("INSET_SHAPES={}")
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in I.values())+0.8, max(max(i[3] for i in I.values()),14.4*OS)+0.8))
src=open('/tmp/ff16/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',{p:I[p] for p in I})
