import json,os
G=json.load(open('graph.json')); P=G['P']
H={}
for f in ['c/hand_a.json','c/hand_k.json','c/hand_o.json']: H.update(json.load(open(f)))
OS=2.2
pos={}
for k,v in H.items():
  if k[:2]=='o_': pos[k]=(round(v[0]*OS,2),round(v[1]*OS,2))
X1=26.5
def place(pre,ox,oy,s,pad=(1.6,1.8,1.6,1.4)):
  d={k:v for k,v in H.items() if k[:2]==pre}
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,2),round(oy+(v[1]-min(ys))*s,2))
  return (round(ox-pad[0],2),round(oy-pad[1],2),round(ox+(max(xs)-min(xs))*s+pad[2],2),round(oy+(max(ys)-min(ys))*s+pad[3],2))
I={}
I['a_']=place('a_',X1+1.6,3.0,1.7,pad=(1.6,3.0,1.6,1.4))
I['r_']=place('r_',I['a_'][2]+3.2,1.8,1.8)
I['k_']=place('k_',X1+1.6,I['a_'][3]+3.4,1.9)
I['p_']=place('p_',I['k_'][2]+3.4,I['a_'][3]+3.4,1.8)
TIT={'a_':'The city of Ashkyos','r_':'Rahasta','k_':'The ruins of Kabesh','p_':'The Chaos Pits'}
ROADS=[];EXITS=[];seen=set()
for a,b in G['pairs']:
  if a[:2]!=b[:2]: EXITS.append([a,b]); continue
  key=tuple(sorted((a,b)))
  if key in seen: continue
  seen.add(key)
  if a[:2]=='o_': kd='sail' if 'o_diablo' in key else 'path'
  elif a[:2]=='p_': kd='lane'
  else: kd='lane'
  ROADS.append(('',[a,b],kd))
L=["# Master of Chaos, laid out from the book's own map of the Gateway to the Chaos Wastes: Ashkyos on its bay in the north,",
"# the River Ashen running south-east to Rahasta, the scrubland and the Dead Lands west of it, and the ruins of Kabesh in the south.",
"# Ashkyos (its district map is not in this scan, so the districts follow the text: the docks on the water, the Old Quarter",
"# with its bars, gambling hall and cemetery, the warehouses, markets, shops and Entertainer's Square), Rahasta, the ruins of",
"# Kabesh (each area where the book's compass list puts it) and the Chaos Pits are plans beside the map.",
"TITLE='Master of Chaos'","FLOURISH=False","STYLE='island'","LANDLOCK=False","GRID_PRE=('p_',)","U=46","PAD=0.6","P={}"]
for k,v in P.items():
  x,y=pos[k]; L.append(f"P[{k!r}]=({v[0]!r},{x},{y},{v[3]!r},{v[4]!r})")
L.append("POINTS={}")
L.append("ROADS="+repr(ROADS))
L.append("WALK_EXITS="+repr(EXITS))
L.append("LABEL_OFF=22")
LP=json.load(open("labpos.json")) if os.path.exists("labpos.json") else {}
L.append("LABEL_POS="+repr({k:tuple(v) for k,v in LP.items()}))
L.append("PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}")
L.append("WHERE={}"); L.append("WALL=[]"); L.append("GATES=[]")
S=lambda pts:[(round(x*OS,2),round(y*OS,2)) for x,y in pts]
# land: everything but the bay in the north-west
COAST=[(0.2,1.6),(1.0,1.9),(2.6,2.6),(3.4,3.2),(4.2,2.7),(5.0,2.0),(5.6,1.2),(6.2,0.2),(11.4,0.2),(11.4,16.6),(0.2,16.6)]
L.append("COAST="+repr(S(COAST)))
L.append("ISLES=[]"); L.append("LAKES=[]")
ASHEN=[(5.1,2.2),(5.6,3.6),(6.3,5.0),(6.8,6.6),(7.4,8.2),(8.2,9.8),(8.9,10.9)]
BLOOD=[(5.1,2.2),(6.4,2.0),(7.8,2.4),(9.2,2.0),(11.4,2.4)]
L.append("RIVERS="+repr([(S(ASHEN),0.28),(S(BLOOD),0.22)]))
L.append("REGIONS=[('scrub',"+repr(S([(0.4,3.4),(6.0,3.4),(6.0,11.6),(0.4,11.6)]))+"),('sand',"+repr(S([(0.4,11.8),(11.2,11.8),(11.2,16.4),(0.4,16.4)]))+")]")
L.append("REGION_LABELS="+repr([('Ashkyos',6.5*OS,3.2*OS,0,'o_beach'),('The Dead Lands',2.6*OS,13.0*OS,0,'o_deadlands'),('River Ashen',7.9*OS,7.4*OS,0,'o_riverboat'),('River Bloodsilt',8.6*OS,1.6*OS,0,'o_beach'),('Rahasta',9.3*OS,11.6*OS,0,'o_ridge'),('The ruins of Kabesh',7.0*OS,15.6*OS,0,'o_deadlands'),('To the Chaos Wastes',9.6*OS,16.2*OS,0,'o_deadlands')]))
L.append("CITY_ICONS="+repr([(round(5.1*OS,2),round(2.4*OS,2),'a_'),(round(9.0*OS,2),round(11.1*OS,2),'r_'),(round(7.2*OS,2),round(15.0*OS,2),'k_'),(round(7.2*OS,2),round(15.0*OS,2),'p_')]))
ins=[]
for p in ['a_','r_','k_','p_']:
  x0,y0,x1,y1=I[p]; ins.append((x0,y0,x1,y1,TIT[p],p))
L.append("INSETS="+repr(ins))
ia,ir,ik=I['a_'],I['r_'],I['k_']
L.append("INSET_SHAPES="+repr({'a_':[('wall',ia[0]+0.4,ia[1]+1.3,ia[2]-0.4,ia[3]-0.4),('blocks',ia[0]+0.8,ia[1]+1.7,ia[2]-0.8,ia[3]-0.8)],'r_':[('blocks',ir[0]+0.4,ir[1]+0.8,ir[2]-0.4,ir[3]-0.4)],'k_':[('blocks',ik[0]+0.6,ik[1]+1.0,ik[2]-0.6,ik[3]-0.6)]}))
L.append("EXTENT=[(-0.4,-0.6),(%.2f,%.2f)]"%(max(i[2] for i in ins)+0.8, max(max(i[3] for i in ins),16.8*OS)+0.8))
src=open('/tmp/ff39/map/place.py').read(); L.append('def build_secs'+src.split('def build_secs')[1])
open('place.py','w').write('\n'.join(L)+'\n')
print('ok',I)
