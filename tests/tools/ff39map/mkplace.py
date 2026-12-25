import json
G=json.load(open('graph.json')); P=G['P']
over=json.load(open('c/o_s1.json'))
over['o_fangs']=(10.2,1.6); over['o_heiokji']=(13.2,1.6)
ins={p:json.load(open(f'c/ins_{p}.json')) for p in ['m_','t_','d_','h_','f_']}
SC=1.5
pos={k:(round(v[0]*SC,3),round(v[1]*SC,3)) for k,v in over.items()}
X1=max(v[0] for v in pos.values())
def place(d,ox,oy,s):
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,3),round(oy+(v[1]-min(ys))*s,3))
  return (ox-1.6,oy-1.8,ox+(max(xs)-min(xs))*s+1.6,oy+(max(ys)-min(ys))*s+1.4)
I={}
I['f_']=place(ins['f_'],X1+5,2,1.5)
I['h_']=place(ins['h_'],X1+5,I['f_'][3]+3.4,1.8)
I['d_']=place(ins['d_'],X1+5,I['h_'][3]+3.4,2.4)
x2=max(I['f_'][2],I['h_'][2],I['d_'][2])+3.6
I['m_']=place(ins['m_'],x2,2,2.4)
I['t_']=place(ins['t_'],x2,I['m_'][3]+3.4,2.4)
TIT={'f_':'Inside the Fangs of Fury','h_':'The Homrath Caves','d_':'The caves of the Dragonlands','m_':'The empty monastery','t_':'The tower of Jaxartes'}
pairs=[tuple(p) for p in G['pairs']]
EXITS=[];ROADS=[]
grp=lambda k:k[:2] if k[:2]!='o_' else 'L'
for a,b in pairs:
  if grp(a)!=grp(b): EXITS.append([a,b])
  else: ROADS.append((a,b))
json.dump({'pos':pos,'I':I,'TIT':TIT,'EXITS':EXITS,'ROADS':ROADS},open('layout.json','w'))
print(len(pos),len(ROADS),len(EXITS),I)
