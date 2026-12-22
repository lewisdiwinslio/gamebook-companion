# Draws a book's map as a real map (dungeon floor plan on squared paper, or a land) and writes the pieces
# the app reveals as you travel. Usage: render.py key style [title]
import json,sys,math,random,re,html
key=sys.argv[1]; style=sys.argv[2] if len(sys.argv)>2 else 'dungeon'
S=json.load(open(f'/tmp/dm/{key}.spec.json')); LY=json.load(open(f'/tmp/dm/{key}.lay.json'))
TITLE=sys.argv[3] if len(sys.argv)>3 else S['title']
P=S['places']; pos=LY['pos']; random.seed(key)
ENDN={'sor1':'Torrepani','sor2':'North Gate','sor3':'Zanzunu foothills','sor4':'The Crown'}.get(key)
if ENDN:
    st_=next((k for k,v in P.items() if 'start' in v['secs']),None); en_=next((k for k,v in P.items() if (v.get('sn') or v.get('name'))==ENDN),None)
    if st_ and en_ and pos[st_][1] < pos[en_][1]:
        pos={k:[v[0],-v[1]] for k,v in pos.items()}
U=96; xs=[v[0] for v in pos.values()]; ys=[v[1] for v in pos.values()]
pad=1.0; W=(max(xs)-min(xs)+2*pad)*U; H=(max(ys)-min(ys)+2*pad)*U+70
def XY(k): x,y=pos[k]; return ((x-min(xs)+pad)*U, (y-min(ys)+pad)*U+70)
esc=lambda t: html.escape(t,quote=True)
def nm(k):
    v=P[k]; t=v.get('sn') or v.get('name') or ''
    t=re.sub(r'\s*\(.*?\)','',t).strip()
    return t
ROOMW={'dungeon':(50,36)}
def icon(x,y,t):
    t=t.lower(); x=round(x); y=round(y)
    if re.search(r'pit|hole|chasm|trench|well',t): return f'<ellipse cx="{x}" cy="{y}" rx="10" ry="6" class="lm-inkf"/><ellipse cx="{x}" cy="{y}" rx="13" ry="8" class="lm-ink"/>'
    if re.search(r'lake|pool|water|river|fountain|moat|sea|stream|bath',t): return f'<path d="M{x-12},{y-3} q4,-4 8,0 t8,0 t8,0 M{x-12},{y+3} q4,-4 8,0 t8,0 t8,0" class="lm-wat"/>'
    if re.search(r'stair|steps|ladder|entrance|start|exit|out\b|way out',t): return ''.join(f'<line x1="{x-9}" y1="{y-8+k*4}" x2="{x+9}" y2="{y-8+k*4}" class="lm-ink"/>' for k in range(5))
    if re.search(r'treasure|chest|gold|coins|hoard|vault',t): return f'<rect x="{x-8}" y="{y-5}" width="16" height="10" rx="1" fill="#ecdcb8" class="lm-ink"/><line x1="{x-8}" y1="{y-1}" x2="{x+8}" y2="{y-1}" class="lm-ink"/>'
    if re.search(r'altar|shrine|temple|idol|statue',t): return f'<rect x="{x-9}" y="{y-2}" width="18" height="7" fill="#ecdcb8" class="lm-ink"/><path d="M{x-4},{y-2} L{x},{y-10} L{x+4},{y-2}" class="lm-ink"/>'
    if re.search(r'bridge',t): return f'<path d="M{x-12},{y+3} Q{x},{y-7} {x+12},{y+3} M{x-12},{y-2} Q{x},{y-12} {x+12},{y-2}" class="lm-ink"/>'
    if re.search(r'throne|king|queen|lord|wizard|sorcer|warlock',t): return f'<path d="M{x-6},{y+6} L{x-6},{y-8} L{x},{y-3} L{x+6},{y-8} L{x+6},{y+6} Z" fill="#ecdcb8" class="lm-ink"/>'
    if re.search(r'door|gate|portcullis',t): return f'<rect x="{x-6}" y="{y-8}" width="12" height="16" fill="#ecdcb8" class="lm-ink"/><circle cx="{x+3}" cy="{y}" r="1.2" class="lm-inkf"/>'
    if re.search(r'cave|cavern|tunnel|lair|den',t): return f'<path d="M{x-12},{y+6} Q{x-9},{y-10} {x},{y-10} Q{x+9},{y-10} {x+12},{y+6} Z" fill="#cdb98c" class="lm-ink"/><path d="M{x-5},{y+6} Q{x-4},{y-3} {x},{y-3} Q{x+4},{y-3} {x+5},{y+6} Z" class="lm-inkf"/>'
    if re.search(r'tower|castle|keep|fort',t): return f'<path d="M{x-7},{y+7} L{x-7},{y-6} L{x-4},{y-6} L{x-4},{y-9} L{x-1},{y-9} L{x-1},{y-6} L{x+1},{y-6} L{x+1},{y-9} L{x+4},{y-9} L{x+4},{y-6} L{x+7},{y-6} L{x+7},{y+7} Z" fill="#ecdcb8" class="lm-ink"/>'
    if re.search(r'tomb|crypt|grave|coffin|bones|skull|dead',t): return f'<path d="M{x-6},{y+7} L{x-6},{y-4} Q{x},{y-12} {x+6},{y-4} L{x+6},{y+7} Z" fill="#ecdcb8" class="lm-ink"/><path d="M{x},{y-6} L{x},{y+3} M{x-3},{y-3} L{x+3},{y-3}" class="lm-ink"/>'
    if re.search(r'tavern|inn|shop|house|hut|home|market|guild|hall',t): return f'<path d="M{x-8},{y+6} L{x-8},{y-2} L{x},{y-9} L{x+8},{y-2} L{x+8},{y+6} Z" fill="#ecdcb8" class="lm-ink"/><rect x="{x-2}" y="{y+1}" width="4" height="5" class="lm-inkf"/>'
    return ''
pl={s:k for k,v in P.items() for s in v['secs']}
def secs(k): 
    s=list(P[k]['secs'])
    return s
items=[]; loc={}
for k in P:
    x,y=XY(k)
    for s in P[k]['secs']: loc[s]=[round(x),round(y)]
# corridors
LAND = style=='land'
TERR = sys.argv[4] if len(sys.argv)>4 else 'forest'
import os,importlib.util
RGN=None; RGN_T={}
if os.path.exists(f'/tmp/hand/{key}_regions.py'):
    _sp=importlib.util.spec_from_file_location('rg',f'/tmp/hand/{key}_regions.py'); RGN=importlib.util.module_from_spec(_sp); _sp.loader.exec_module(RGN); RGN_T=RGN.TERRAIN
    TERR='+'.join(sorted(set(RGN_T.values())))
TRS=[]
def seg(x0,y0,x1,y1,frac): return (x0,y0,x0+(x1-x0)*frac,y0+(y1-y0)*frac)
for a,b,j,da,db in LY['links']:
    x0,y0=XY(a); x1,y1=XY(b)
    if j:
        mx,my=(x0+x1)/2,(y0+y1)/2; nx,ny=-(y1-y0),(x1-x0); L=math.hypot(nx,ny)+1e-6; mx+=nx/L*min(40,L*.15); my+=ny/L*min(40,L*.15)
        ev=[f"{x}>{y}" for x,y in S['edges'] if (pl.get(x)==a and pl.get(y)==b) or (pl.get(x)==b and pl.get(y)==a)]
        items.append({'k':'j','z':5,'e':ev,'m':f'<path d="M{x0:.0f},{y0:.0f} Q{mx:.0f},{my:.0f} {x1:.0f},{y1:.0f}" class="lm-jump"/>'})
        continue
    if LAND:
        r=random.Random(a+b); nx,ny=-(y1-y0),(x1-x0); L=math.hypot(nx,ny)+1e-6; nx/=L; ny/=L; off=r.uniform(-.06,.06)*L
        pts=[(x0+(x1-x0)*t+nx*math.sin(t*math.pi)*off, y0+(y1-y0)*t+ny*math.sin(t*math.pi)*off) for t in [q/8 for q in range(9)]]
        def pd(pp): return 'M'+' L'.join(f'{px:.1f},{py:.1f}' for px,py in pp)
        TRS.append(pts); tid=len(TRS)-1
        if 'city' in TERR:
            for z,cls in ((1,'lm-swall'),(2,'lm-street')):
                items.append({'k':'t','z':z,'id':tid if z==2 else -1,'s':[],'a':secs(a),'b':secs(b),'m':f'<path d="{pd(pts)}" class="{cls}"/>','ma':f'<path d="{pd(pts[:4])}" class="{cls} lm-stub"/>','mb':f'<path d="{pd(pts[::-1][:4])}" class="{cls} lm-stub"/>'})
            continue
        items.append({'k':'t','z':2,'id':tid,'s':[],'a':secs(a),'b':secs(b),'m':f'<path d="{pd(pts)}" class="lm-trail"/>','ma':f'<path d="{pd(pts[:4])}" class="lm-trail lm-stub"/>','mb':f'<path d="{pd(pts[::-1][:4])}" class="lm-trail lm-stub"/>'})
        continue
    def cor(x0,y0,x1,y1,z,cls): return f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" class="{cls}"/>'
    for z,cls in (((1,'lm-wall'),(2,'lm-floor'),(2,'lm-chan')) if style=='sewer' else ((1,'lm-wall'),(2,'lm-floor'))):
        it={'k':'t','z':z,'s':[],'a':secs(a),'b':secs(b),'m':cor(x0,y0,x1,y1,z,cls),'ma':cor(*seg(x0,y0,x1,y1,.32),z,cls+' lm-stub'),'mb':cor(*seg(x1,y1,x0,y0,.32),z,cls+' lm-stub')}
        items.append(it)
# places
LABS=[]
for k,v in P.items():
    x,y=XY(k); t=nm(k); isstart=('start' in v['secs']); room=v.get('kind')=='room' or isstart
    if LAND:
        ic=icon(x,y-4,(t+' '+v.get('name',''))) if t else ''
        mk=ic if ic else f'<circle cx="{x:.0f}" cy="{y:.0f}" r="5" fill="#efe3c6" class="lm-ink"/><circle cx="{x:.0f}" cy="{y:.0f}" r="1.8" class="lm-inkf"/>'
        items.append({'k':'p','z':4,'s':secs(k),'m':mk})
        lab=t or ('Start' if isstart else '')
        if lab: LABS.append((k,x,y,True,lab))
        continue
    if room:
        w,h=(max(46,min(110,len(t)*6.2+16)),38) if t else (40,32)
        items.append({'k':'p','z':3,'s':secs(k),'m':f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w:.0f}" height="{h:.0f}" class="lm-room"/>'})
        ic=icon(x,y-2,(t+' '+v.get('name','')) if not isstart else 'entrance stairs')
        if ic: items.append({'k':'p','z':4,'s':secs(k),'m':ic})
    elif re.search(r'lake|pool|river|sea|water|pond|current|swamp|marsh',t,re.I):
        r=random.Random(k); pts=[(x+math.cos(a)*(34+r.uniform(-7,7)),y+math.sin(a)*(22+r.uniform(-5,5))) for a in [i*math.pi/6 for i in range(12)]]
        d='M'+' '.join(f'{px:.0f},{py:.0f}' for px,py in pts)+'Z'
        items.append({'k':'p','z':2,'s':secs(k),'m':f'<path d="{d}" class="lm-lake"/><path d="M{x-14},{y-2} q4,-4 8,0 t8,0 t8,0 M{x-10},{y+6} q4,-4 8,0 t8,0" class="lm-wat"/>'})
    else:
        items.append({'k':'p','z':2,'s':secs(k),'m':f'<rect x="{x-6:.0f}" y="{y-6:.0f}" width="12" height="12" class="lm-hallf"/>'})
    lab=(t or 'Entrance') if isstart else t
    if lab: LABS.append((k,x,y,room,lab))
# label each name once; long corridor descriptions on halls are left off
_seen=set(); _L=[]
for k,x,y,room,lab in LABS:
    if lab in _seen: continue
    if not room and (len(lab)>22 or re.match(r'(a |the )?(passage|corridor|junction|intersection|crossroads|bend|turn|hallway|tunnel)',lab,re.I)) and not LAND: continue
    if LAND and re.match(r'(path splits|hedge split|crossroad|fork|three-way path|wandering|asked to go home|going home|side corridor|corridor)$',lab,re.I): continue
    _seen.add(lab); _L.append((k,x,y,room,lab))
LABS=_L
# labels: try spots around each place, keep clear of corridors, rooms and other labels
boxes=[]
segs=[]
for a,b,j,da,db in LY['links']:
    if j: continue
    x0,y0=XY(a); x1,y1=XY(b)
    for t in [q/12 for q in range(13)]: boxes.append((x0+(x1-x0)*t-8,y0+(y1-y0)*t-8,x0+(x1-x0)*t+8,y0+(y1-y0)*t+8))
for k,x,y,room,lab in LABS:
    if room: boxes.append((x-25,y-19,x+25,y+19))
for k,x,y,room,lab in LABS:
    w=len(lab)*7.0+6; h=16
    best=None
    cands=[(0,(30 if room else 20),'middle'),(0,-(22 if room else 14),'middle'),((28 if room else 13),5,'start'),(-(28 if room else 13),5,'end'),(0,46,'middle'),(0,-36,'middle'),(30,-16,'start'),(-30,-16,'end'),(30,24,'start'),(-30,24,'end')]
    for q,(dx,dy,anc) in enumerate(cands):
        bx=x+dx if anc=='start' else x+dx-w if anc=='end' else x+dx-w/2
        bb=(bx,y+dy-12,bx+w,y+dy+4)
        ov=sum(max(0,min(bb[2],c)-max(bb[0],a))*max(0,min(bb[3],d)-max(bb[1],b)) for a,b,c,d in boxes)+q*3
        if bb[0]<2 or bb[2]>W-2: ov+=5000
        if best is None or ov<best[0]: best=(ov,dx,dy,anc,bb)
    _,dx,dy,anc,bb=best; boxes.append(bb)
    items.append({'k':'l','z':6,'s':secs(k),'m':f'<text x="{x+dx:.0f}" y="{y+dy:.0f}" text-anchor="{anc}" class="lm-lb">{esc(lab)}</text>'})
CSS='''<style>'''+'''.lm-ink{fill:none;stroke:#2c2117;stroke-width:1.4}.lm-inkf{fill:#2c2117}.lm-wat{fill:none;stroke:#4f6f7a;stroke-width:1.6}
.lm-wall{stroke:#2c2117;stroke-width:17;stroke-linecap:square}.lm-floor{stroke:#efe3c6;stroke-width:12;stroke-linecap:square}.lm-stub{opacity:.55}
.lm-room{fill:#efe3c6;stroke:#2c2117;stroke-width:3}.lm-hallc{fill:#2c2117}.lm-hallf{fill:#efe3c6}
.lm-trail{fill:none;stroke:#5a4530;stroke-width:2.4;stroke-dasharray:7 4;stroke-linecap:round}.lm-tc{fill:#d9c9a0;stroke:#3b2f22;stroke-width:1.1}.lm-tk{stroke:#3b2f22;stroke-width:1.1}.lm-hill{fill:#e7d6ae;stroke:#3b2f22;stroke-width:1.2}.lm-shade{stroke:#3b2f22;stroke-width:.7;opacity:.6}.lm-tuft{stroke:#6b5a3a;stroke-width:1;fill:none}.lm-blk{fill:#dccaa0;stroke:#3b2f22;stroke-width:1.1}.lm-swall{fill:none;stroke:#2c2117;stroke-width:22;stroke-linecap:round;stroke-linejoin:round}.lm-street{fill:none;stroke:#efe3c6;stroke-width:18;stroke-linecap:round;stroke-linejoin:round}.lm-lake{fill:#b9c9c6;stroke:#2c2117;stroke-width:2.5;stroke-linejoin:round}.lm-jump{fill:none;stroke:#7a2e1f;stroke-width:1.6;stroke-dasharray:2 4}
.lm-lb{font:italic 13px "DejaVu Serif",Georgia,serif;fill:#2c2117;paint-order:stroke;stroke:#efe3c6;stroke-width:4px;stroke-linejoin:round}
.lm-title{font:bold 26px "DejaVu Serif",serif;fill:#2c2117;letter-spacing:3px}</style>'''
if style=='sewer': CSS=CSS.replace('</style>','.lm-hallf{fill:#c9d6d0}.lm-wall{stroke-width:20}.lm-floor{stroke:#c9d6d0;stroke-width:14}.lm-chan{stroke:#6f8f96;stroke-width:3;stroke-dasharray:10 6}</style>')
cx,cy=W-40,46
top=f'<text x="22" y="44" class="lm-title">{esc(TITLE.upper())}</text><g transform="translate({cx:.0f},{cy})"><path d="M0,-20 L5,0 L0,20 L-5,0 Z" fill="#efe3c6" class="lm-ink"/><path d="M0,-20 L5,0 L-5,0 Z" class="lm-inkf"/><text y="-24" text-anchor="middle" style="font:bold 12px serif;fill:#2c2117">N</text></g>' if not S.get('nocompass') else f'<text x="22" y="44" class="lm-title">{esc(TITLE.upper())}</text>'
TREES=''; GDEF=''
if LAND:
    def glyph(kind,r):
        if kind=='forest':
            s_=r.uniform(.8,1.2)*9
            return f'<path d="M{-s_*.75:.1f},0 A{s_*.38:.1f},{s_*.38:.1f} 0 0 1 {-s_*.5:.1f},{-s_*.9:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.3:.1f},{-s_*1.05:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.75:.1f},0 Z" class="lm-tc"/><line x1="0" y1="0" x2="0" y2="{s_*.45:.1f}" class="lm-tk"/>'
        if kind=='hills':
            w_=r.uniform(14,22); return f'<path d="M{-w_:.0f},4 Q{-w_/2:.0f},{-w_*.7:.0f} 0,4 M{-w_/3:.0f},4 Q{w_/4:.0f},{-w_*.9:.0f} {w_:.0f},4" class="lm-hill"/>'
        if kind=='mountains':
            w_=r.uniform(12,18); return f'<path d="M{-w_:.0f},6 L{-w_/4:.0f},{-w_:.0f} L{w_/3:.0f},6 M{-w_/6:.0f},6 L{w_/2:.0f},{-w_*.6:.0f} L{w_:.0f},6" class="lm-hill"/><path d="M{-w_/4:.0f},{-w_:.0f} L{-w_/8:.0f},6" class="lm-shade"/>'
        if kind=='plains':
            return '<path d="M-6,2 L-4,-5 M-1,2 L0,-7 M4,2 L5,-5" class="lm-tuft"/>'
        if kind=='flowers':
            return ''.join(f'<circle cx="{r.uniform(-7,7):.0f}" cy="{r.uniform(-5,4):.0f}" r="2.2" fill="{c}" stroke="#3b2f22" stroke-width=".6"/>' for c in r.sample(['#c9726b','#d8c23c','#e8e2d0','#a77fb5','#d98b2b'],3))+'<path d="M-4,5 L-3,1 M2,5 L3,0" stroke="#5d7f4e" stroke-width=".9"/>'
        if kind=='hedge':
            w_=r.uniform(16,24); return f'<rect x="{-w_/2:.0f}" y="-5" width="{w_:.0f}" height="9" rx="4" fill="#9fb07e" stroke="#2c3a22" stroke-width="1.1"/>'+''.join(f'<circle cx="{-w_/2+3+i*5:.0f}" cy="-4" r="2.4" fill="#9fb07e" stroke="#2c3a22" stroke-width=".7"/>' for i in range(int(w_/5)))
        if kind=='dunes':
            w_=r.uniform(14,22); return f'<path d="M{-w_:.0f},4 Q{-w_/3:.0f},-6 {w_/3:.0f},1 Q{w_*.7:.0f},4 {w_:.0f},4" fill="none" stroke="#8a6a3a" stroke-width="1.1"/>'+''.join(f'<circle cx="{r.uniform(-w_,w_):.0f}" cy="{r.uniform(2,7):.0f}" r=".8" fill="#8a6a3a"/>' for _ in range(3))
        if kind=='water':
            return '<path d="M-9,0 q4.5,-4 9,0 t9,0" fill="none" stroke="#4f6f7a" stroke-width="1.3"/>'
        if kind=='chess':
            return ''.join(f'<rect x="{-8+(i%2)*8}" y="{-8+(i//2)*8}" width="8" height="8" fill="{"#3b2f22" if (i%2+i//2)%2==0 else "#efe3c6"}" stroke="#3b2f22" stroke-width=".5"/>' for i in range(4))
        if kind=='cave':
            return f'<path d="M-9,4 Q-6,-8 0,-8 Q6,-8 9,4 Z" fill="#cdb98c" stroke="#3b2f22" stroke-width="1"/>'
        if kind=='city':
            w_=r.uniform(10,18); h_=r.uniform(8,14); return f'<rect x="{-w_/2:.0f}" y="{-h_:.0f}" width="{w_:.0f}" height="{h_:.0f}" class="lm-blk"/><path d="M{-w_/2-1:.0f},{-h_:.0f} L0,{-h_-6:.0f} L{w_/2+1:.0f},{-h_:.0f}" class="lm-ink"/>'
        return ''
    kinds=TERR.split('+'); rr=random.Random(key)
    for i in range(6):
        GDEF+=''.join(f'<g id="lm-g{kd}{i}">{glyph(kd,rr)}</g>' for kd in kinds)
    pts_all=[p for t in TRS for p in t]
    marks=[tuple(loc_) for loc_ in [XY(k) for k in P]]
    gl=[]; cg={}
    if 'city' in kinds:
        G_=26
        for gx in range(0,int(W),G_):
            for gy in range(80,int(H),G_):
                x=gx+G_/2+rr.uniform(-3,3); y=gy+G_/2+rr.uniform(-3,3)
                if any((x-a)**2+(y-b)**2<30**2 for a,b in pts_all) or any((x-a)**2+(y-b)**2<38**2 for a,b in marks): continue
                if rr.random()<.12: continue
                w_=rr.uniform(15,23); h_=rr.uniform(13,21)
                TREES+=f'<rect x="{x-w_/2:.0f}" y="{y-h_/2:.0f}" width="{w_:.0f}" height="{h_:.0f}" class="lm-blk"/>'
        kinds=[]
    sp=22
    for _ in range(int(W*H/(sp*sp)*1.6) if kinds else 0):
        x=rr.uniform(8,W-8); y=rr.uniform(80,H-8)
        if any((x-a)**2+(y-b)**2<sp*sp*.55 for a,b,_k in gl): continue
        near_m=any((x-a)**2+(y-b)**2<34**2 for a,b in marks)
        if near_m: continue
        kd=kinds[int(rr.random()*len(kinds))]
        if RGN:
            nk=min(P,key=lambda k:(XY(k)[0]-x)**2+(XY(k)[1]-y)**2); kd=RGN_T[P[nk].get('region','woods')]
            if kd=='water' and rr.random()<.5: continue
        dmin=None; own=None
        for ti,t in enumerate(TRS):
            for px,py in t:
                d=(x-px)**2+(y-py)**2
                if dmin is None or d<dmin: dmin=d; own=ti
        use=f'<use href="#lm-g{kd}{rr.randrange(6)}" x="{x:.0f}" y="{y:.0f}"/>'
        if dmin is not None and dmin<20**2: cg.setdefault(own,[]).append(use)
        else: TREES+=use
        gl.append((x,y,kd))
    items[0:0]=[{'k':'g','of':ti,'z':1,'m':''.join(v)} for ti,v in cg.items()]
RIV={'ff1':('South bank','North bank')}.get(key)
if RIV:
    ka=next(k for k,v in P.items() if (v.get('sn') or v['name'])==RIV[0]); kb=next(k for k,v in P.items() if (v.get('sn') or v['name'])==RIV[1])
    ya=XY(ka)[1]; yb=XY(kb)[1]; ym=(ya+yb)/2; rr2=random.Random(1)
    pts=[(x_, ym+math.sin(x_/90)*10+rr2.uniform(-3,3)) for x_ in range(-20,int(W)+40,40)]
    d='M'+' L'.join(f'{a:.0f},{b:.0f}' for a,b in pts)
    secs_r=[s_ for k in (ka,kb) for s_ in P[k]['secs']]
    items.append({'k':'p','z':0,'s':secs_r,'m':f'<path d="{d}" fill="none" stroke="#2c2117" stroke-width="34" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="#a9bfc0" stroke-width="30" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="#6f8f96" stroke-width="1.5" stroke-dasharray="12 9"/>'})
items.sort(key=lambda i:i['z'])
head=f'<defs>{GDEF}<pattern id="lm-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24,0 L0,0 0,24" fill="none" stroke="#9fb2bf" stroke-width=".6" opacity=".55"/></pattern><radialGradient id="lm-pg" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="#f6eed9"/><stop offset="1" stop-color="#e2d2ae"/></radialGradient></defs>'+CSS
bg=f'<rect width="{W:.0f}" height="{H:.0f}" fill="url(#lm-pg)"/>'+('' if LAND else f'<rect width="{W:.0f}" height="{H:.0f}" fill="url(#lm-grid)"/>')
out={'land':1,'base':{'head':head,'bg':bg,'trees':TREES,'top':top},'items':items,'loc':loc,'W':round(W),'H':round(H)}
json.dump(out,open(f'/tmp/dm/{key}.items.json','w'))
# a full picture with everything revealed, for checking
body=TREES+''.join(i['m'] for i in items if i['k'] not in ('j','g'))
open(f'/tmp/dm/{key}.full.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H:.0f}" width="{W:.0f}" height="{H:.0f}">{head}{bg}{body}{top}</svg>')
print(key,'items',len(items),'size',round(W),round(H))
