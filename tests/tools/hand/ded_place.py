# Deathtrap Equalizer: not a maze of tunnels but a pocket universe. Umslopagaas's hall with his magic mirror,
# and sixteen separate situations that your ring sends you to and pulls you back from. Each is drawn as its own chamber.
import json,collections
STYLE='dungeon'; TITLE='Deathtrap Equalizer Dungeon'
NAMES={3:'The windy dark chamber',4:'The room of bones',5:'The crunching dark',6:"Ursla's bedroom",7:"Haksum's room",8:'The starry dark',
 9:'The Equalizer Room',10:"Weland's Sword Shoppe",11:'The treasure room',12:'The well',13:'Vokal the Necromancer',14:'The Tin Trader',
 15:'The totally dark room',16:'Under the water',17:'Your ideal mate',18:"Tavashtri's octagon"}
KIND={3:'pit',4:'bones',5:'dark',6:'bed',7:'circle',8:'stars',9:'rainbow',10:'shop',11:'coins',12:'well',13:'necro',14:'trader',15:'dark',16:'water',17:'mate',18:'statue'}
import math
PLACES={'hub':("Umslopagaas's hall",0.0,0.0,'hub')}
for i,n in enumerate(range(3,19)):
    a=-math.pi/2+2*math.pi*i/16
    PLACES[f's{n}']=(NAMES[n], 4.6*math.cos(a), 3.6*math.sin(a), KIND[n])
ROADS=[]; POINTS={}; WALL=[]; GATES=[]; SEA_X=None
def build_secs(key):
    S=json.load(open(f'/tmp/dm/{key}.spec.json'))
    out=collections.defaultdict(list)
    for a,b in S['edges']: out[a].append(b)
    secs={k:[] for k in PLACES}; seen=set(); hubset={'start','2A','2B','2C','2D'}
    for s in hubset: secs['hub'].append(s); seen.add(s)
    for n in range(3,19):
        h=f'{n}A'; q=[h]
        while q:
            u=q.pop(0)
            if u in seen: continue
            seen.add(u); secs[f's{n}'].append(u)
            q+=[v for v in out.get(u,[]) if v not in hubset and v not in seen and not (v.endswith('A') and v[:-1].isdigit() and v!=h)]
    for s in S['sections']:
        if s not in seen: secs['hub'].append(s)
    return secs
LABEL_OFF=52
