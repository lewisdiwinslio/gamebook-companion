# Moves the road-finder would light the wrong way: the misprint of 420 (to 423, ruling rWorm) is a jump.
import json,sys,math
D=json.load(open('/tmp/dm/wot6.items.json')); items=D['items']; loc=D['loc']
JUMP=['420>423']
for it in items:
    if it.get('k')=='t' and it.get('e'):
        it['e']=[e for e in it['e'] if e not in JUMP]
for mv in JUMP:
    s,t=mv.split('>'); (ax,ay),(bx,by)=loc[s],loc[t]
    mx,my=(ax+bx)/2,(ay+by)/2; nx,ny=-(by-ay),(bx-ax); L=math.hypot(nx,ny)+1e-6; mx+=nx/L*min(50,L*.18); my+=ny/L*min(50,L*.18)
    if not any(it.get('k')=='j' and mv in it.get('e',[]) for it in items):
        items.append({'k':'j','z':5,'e':[mv],'m':f'<path d="M{ax:.0f},{ay:.0f} Q{mx:.0f},{my:.0f} {bx:.0f},{by:.0f}" class="lm-jump" fill="none" stroke="#7a2e1f" stroke-width="1.6" stroke-dasharray="2 4"/>'})
D['items']=sorted(items,key=lambda i:i.get('z',0)); json.dump(D,open('/tmp/dm/wot6.items.json','w'))
print('jumps',len(JUMP))
