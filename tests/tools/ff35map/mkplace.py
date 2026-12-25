import json
G=json.load(open('graph.json')); P=G['P']
over=json.load(open('c/over.json'))
pass
ins={p:json.load(open(f'c/ins_{p}.json')) for p in ['g_','z_','f_']}
SC=1.6
pos={}
for k,v in over.items(): pos[k]=(round(v[0]*SC,3),round(v[1]*SC,3))
def place(pre,d,ox,oy,s):
  xs=[v[0] for v in d.values()];ys=[v[1] for v in d.values()]
  for k,v in d.items(): pos[k]=(round(ox+(v[0]-min(xs))*s,3),round(oy+(v[1]-min(ys))*s,3))
  return (ox-1.6,oy-1.8,ox+(max(xs)-min(xs))*s+1.6,oy+(max(ys)-min(ys))*s+1.4)
I={}
I['f_']=place('f_',ins['f_'],58,10,1.9)
I['g_']=place('g_',ins['g_'],58,I['f_'][3]+3.4,1.8)
c={k:(P[k][1],P[k][2]) for k in P if k.startswith('c_')}
I['c_']=place('c_',c,I['f_'][2]+5,10,2.6)
I['z_']=place('z_',ins['z_'],I['f_'][2]+5,I['c_'][3]+3.4,1.9)
TIT={'f_':'The Fortress of Sharrabbas','g_':'The Maze of the Bogomil','c_':'The Maze of Korkut','z_':'The Maze of Uruz'}
J=set(open('jumps.txt').read().split())
pairs=[tuple(p) for p in G['pairs']]
EXITS=[];ROADS=[]
grp=lambda k:k[:2] if k[:2] in ('f_','g_','c_','z_') else 'L'
for a,b in pairs:
  if grp(a)!=grp(b): EXITS.append([a,b])
  else: ROADS.append((a,b))
json.dump({'pos':pos,'I':I,'TIT':TIT,'EXITS':EXITS,'ROADS':ROADS},open('layout.json','w'))
print(len(pos),len(ROADS),len(EXITS),I)
