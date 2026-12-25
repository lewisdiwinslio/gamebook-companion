import json
G=json.load(open('graph.json')); P=G['P']
over=json.load(open('c/ins_o_.json'))
ins={p:json.load(open(f'c/ins_{p}.json')) for p in ['g_','u_','v_']}
SC=1.6
pos={}
for k,v in over.items(): pos[k]=(round(v[0]*SC,3),round(v[1]*SC,3))
X1=max(v[0] for v in pos.values())
def place(pre,d,ox,oy,s):
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,3),round(oy+(v[1]-min(ys))*s,3))
  return (ox-1.6,oy-1.8,ox+(max(xs)-min(xs))*s+1.6,oy+(max(ys)-min(ys))*s+1.4)
I={}
I['g_']=place('g_',ins['g_'],X1+5,2,2.4)
I['u_']=place('u_',ins['u_'],I['g_'][2]+3.6,2,2.4)
I['v_']=place('v_',ins['v_'],I['g_'][2]+3.6,I['u_'][3]+3.4,2.4)
TIT={'g_':'Castle Heydrich: the ground floor','u_':'Castle Heydrich: the upper floor','v_':'The Crypt'}
pairs=[tuple(p) for p in G['pairs']]
EXITS=[];ROADS=[]
grp=lambda k:k[:2] if k[:2] in ('g_','u_','v_') else 'L'
for a,b in pairs:
  if grp(a)!=grp(b): EXITS.append([a,b])
  else: ROADS.append((a,b))
json.dump({'pos':pos,'I':I,'TIT':TIT,'EXITS':EXITS,'ROADS':ROADS},open('layout.json','w'))
print(len(pos),len(ROADS),len(EXITS),I)
