# Moves the road-finder would light the wrong way: the misprints of 213, 263, 283 (to 303) and 361 (to 371) are jumps; the
# run from Greydawn to Serakub (129) and the way back from Serakub (285) go by the roads already drawn.
import json,sys,math
sys.path.insert(0,'/tmp/wot5/map'); from assign import A
D=json.load(open('/tmp/dm/wot5.items.json')); items=D['items']; loc=D['loc']
PL={str(s):k for k,(n,kd,ss) in A.items() for s in ss}
JUMP=['213>303','263>303','283>303','361>371']
ROUTE={'129>235':[('w_grey','w_pass'),('w_pass','w_plain')],'285>99':[('w_serak','w_plain'),('w_plain','w_wild'),('w_wild','w_burnt'),('w_burnt','w_rift'),('w_rift','w_irs')]}
def pair(it):
    a=PL.get(it['a'][0]) if it.get('a') else None; b=PL.get(it['b'][0]) if it.get('b') else None; return a,b
for it in items:
    if it.get('k')=='t' and it.get('e'):
        it['e']=[e for e in it['e'] if e not in JUMP and e not in ROUTE]
for mv,segs in ROUTE.items():
    n=0
    for it in items:
        if it.get('k')!='t' or not it.get('a') or not it.get('b'): continue
        a,b=pair(it)
        if (a,b) in segs or (b,a) in segs: it.setdefault('e',[]).append(mv); n+=1
    print(mv,'lit on',n,'road pieces')
for mv in JUMP:
    s,t=mv.split('>'); (ax,ay),(bx,by)=loc[s],loc[t]
    mx,my=(ax+bx)/2,(ay+by)/2; nx,ny=-(by-ay),(bx-ax); L=math.hypot(nx,ny)+1e-6; mx+=nx/L*min(50,L*.18); my+=ny/L*min(50,L*.18)
    items.append({'k':'j','z':5,'e':[mv],'m':f'<path d="M{ax:.0f},{ay:.0f} Q{mx:.0f},{my:.0f} {bx:.0f},{by:.0f}" class="lm-jump" fill="none" stroke="#7a2e1f" stroke-width="1.6" stroke-dasharray="2 4"/>'})
D['items']=sorted(items,key=lambda i:i.get('z',0)); json.dump(D,open('/tmp/dm/wot5.items.json','w'))
