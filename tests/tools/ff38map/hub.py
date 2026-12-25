import json
HUB={'u_corrS':['u_katarina','u_lothar','u_objets','u_door','u_coffin','u_trap'],'u_balcony':['u_armour','u_organ','u_reception','u_door'],'v_junction':['v_adolf','v_siegfried','v_ante'],'g_court':['g_gate','g_stable','g_wolves','g_south','g_hall','g_rats'],'g_corrN':['g_kitchen','g_dining','g_silver','g_sidepass'],'g_corrS':['g_alch','g_wilhelm','g_setower','g_lab']}
G=json.load(open('graph.json'))
NEAR={'g_corrN':('g_hall',['g_hall','g_kitchen','g_dining','g_silver','g_sidepass','g_zombies','g_sage'])}
def via(a,b):
  for t,(h,ok) in NEAR.items():
    if t in (a,b):
      o=b if a==t else a
      if o not in ok and o[:2]=='g_': return h
  for h,m in HUB.items():
    if a in m and b in m: return h
P=set()
for a,b in G['pairs']:
  h=via(a,b)
  if h: P.add(tuple(sorted((a,h)))); P.add(tuple(sorted((b,h))))
  else: P.add(tuple(sorted((a,b))))
G2=dict(G); G2['pairs']=[list(p) for p in P]
json.dump(G2,open('graph2.json','w'))
print(len(G['pairs']),len(P))
