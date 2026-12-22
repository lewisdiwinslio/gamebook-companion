# Draws a hand-made map of a book's place from /tmp/hand/<key>_place.py and the guide's sections.
import json,sys,math,random,html,importlib.util,re
key=sys.argv[1]; src=sys.argv[2] if len(sys.argv)>2 else key
spec=importlib.util.spec_from_file_location('m',f'/tmp/hand/{src}_place.py'); H=importlib.util.module_from_spec(spec); spec.loader.exec_module(H)
S=json.load(open(f'/tmp/dm/{key}.spec.json')); TITLE=getattr(H,'TITLE',S['title'])
esc=lambda t: html.escape(t,quote=True); R=random.Random(key)
U=getattr(H,'U',110); PAD=1.2
allx=[v[1] for v in H.PLACES.values()]+[p[0] for p in H.POINTS.values()]+[p[0] for p in getattr(H,'WALL',[])]
ally=[v[2] for v in H.PLACES.values()]+[p[1] for p in H.POINTS.values()]+[p[1] for p in getattr(H,'WALL',[])]
x0=min(allx)-PAD; y0=min(ally)-PAD; W=(max(allx)-x0+PAD)*U; Hh=(max(ally)-y0+PAD)*U+70
if getattr(H,'SEA_X',None) is not None: W=max(W,(H.SEA_X-x0+1.4)*U)
def XY(x,y): return ((x-x0)*U,(y-y0)*U+70)
def PXY(k):
    if k in H.PLACES: return XY(H.PLACES[k][1],H.PLACES[k][2])
    return XY(*H.POINTS[k])
# which sections are at each place
secs={k:[] for k in H.PLACES}; miss=[]
if hasattr(H,'build_secs'): secs=H.build_secs(key)
for p in ([] if hasattr(H,'build_secs') else S['places'].values()):
    t=H.WHERE.get(p['name'])
    if t: secs[t]+=p['secs']
    else: miss.append(p['name'])
if miss: print('NOT PLACED:',miss)
loc={}
for k,ss in secs.items():
    x,y=PXY(k)
    for s in ss: loc[s]=[round(x),round(y)]
items=[]
# ---- background
STY=getattr(H,'STYLE','city')
bg=f'<rect width="{W:.0f}" height="{Hh:.0f}" fill="url(#lm-pg)"/>'+(f'<rect width="{W:.0f}" height="{Hh:.0f}" fill="url(#lm-grid)"/>' if STY=='dungeon' else '')
road_pts=[]
for name,seq,kind in H.ROADS:
    pts=[PXY(k) for k in seq]
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        n=max(2,int(math.hypot(bx-ax,by-ay)/12))
        for i in range(n+1): road_pts.append((ax+(bx-ax)*i/n, ay+(by-ay)*i/n, kind))
def near_road(x,y,r):
    return any((x-a)**2+(y-b)**2<r*r for a,b,_ in road_pts)
place_pts=[PXY(k) for k in H.PLACES]
def near_place(x,y,r): return any((x-a)**2+(y-b)**2<r*r for a,b in place_pts)
WALL=[XY(*p) for p in getattr(H,'WALL',[])]
def inside(x,y):
    if not WALL: return False
    xs=[p[0] for p in WALL]; ys=[p[1] for p in WALL]; return min(xs)<x<max(xs) and min(ys)<y<max(ys)
sea=None
if getattr(H,'SEA_X',None) is not None:
    sx=XY(H.SEA_X,0)[0]
    d=f'M{sx:.0f},0 '+' '.join(f'L{sx+math.sin(yy/70)*10:.0f},{yy}' for yy in range(0,int(Hh)+40,40))+f' L{W:.0f},{Hh:.0f} L{W:.0f},0 Z'
    bg+=f'<path d="{d}" fill="#b4c7c4" stroke="#2c2117" stroke-width="2.5"/>'
    for i in range(int(Hh/45)):
        wx=sx+30+R.random()*(W-sx-50); wy=40+R.random()*(Hh-60)
        bg+=f'<path d="M{wx-9:.0f},{wy:.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.3"/>'
    sea=sx
# city blocks inside the walls, the wild outside
blocks=''; wild=''
G=26
for gx in range(0,int(W),G):
    for gy in range(80,int(Hh),G):
        x=gx+G/2+R.uniform(-3,3); y=gy+G/2+R.uniform(-3,3)
        if sea and x>sea-8: continue
        if STY=='dungeon': continue
        if inside(x,y):
            if near_road(x,y,30) or near_place(x,y,40): continue
            if any(abs(x-a)<16 or abs(y-b)<16 for a,b in [] ): continue
            if R.random()<0.12: continue
            w=R.uniform(15,23); h=R.uniform(13,21)
            blocks+=f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w:.0f}" height="{h:.0f}" class="lm-blk"/>'
            if R.random()<.5: blocks+=f'<line x1="{x-w/2:.0f}" y1="{y:.0f}" x2="{x+w/2:.0f}" y2="{y:.0f}" class="lm-roofl"/>'
        else:
            if WALL and any(abs(x-a)<14 and min(p[1] for p in WALL)-6<y<max(p[1] for p in WALL)+6 for a in [min(p[0] for p in WALL),max(p[0] for p in WALL)]): continue
            if near_road(x,y,22) or near_place(x,y,34): continue
            r=R.random()
            if r<0.42:
                s_=R.uniform(7,10); wild+=f'<g transform="translate({x:.0f},{y:.0f})"><path d="M{-s_*.75:.1f},0 A{s_*.38:.1f},{s_*.38:.1f} 0 0 1 {-s_*.5:.1f},{-s_*.9:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.3:.1f},{-s_*1.05:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.75:.1f},0 Z" class="lm-tc"/><line x1="0" y1="0" x2="0" y2="{s_*.45:.1f}" class="lm-tk"/></g>'
            elif r<0.62: wild+=f'<path d="M{x-6:.0f},{y+2:.0f} L{x-4:.0f},{y-5:.0f} M{x-1:.0f},{y+2:.0f} L{x:.0f},{y-7:.0f} M{x+4:.0f},{y+2:.0f} L{x+5:.0f},{y-5:.0f}" class="lm-tuft"/>'
wallsvg=''
if WALL:
    xs=[p[0] for p in WALL]; ys=[p[1] for p in WALL]; L,T,Rr,B=min(xs),min(ys),max(xs),max(ys)
    gates=[XY(*g) for g in getattr(H,'GATES',[])]
    segs=[((L,T),(Rr,T)),((Rr,T),(Rr,B)),((Rr,B),(L,B)),((L,B),(L,T))]
    for (ax,ay),(bx,by) in segs:
        if sea and ax>sea-20 and bx>sea-20: continue
        cuts=[0,1]
        for gx,gy in gates:
            if abs(ay-by)<1 and abs(gy-ay)<2: t=(gx-ax)/(bx-ax); cuts+= [t-22/abs(bx-ax),t+22/abs(bx-ax)]
            if abs(ax-bx)<1 and abs(gx-ax)<2: t=(gy-ay)/(by-ay); cuts+= [t-22/abs(by-ay),t+22/abs(by-ay)]
        cuts=sorted(min(1,max(0,c)) for c in cuts)
        for i in range(0,len(cuts)-1,2):
            p0=(ax+(bx-ax)*cuts[i],ay+(by-ay)*cuts[i]); p1=(ax+(bx-ax)*cuts[i+1],ay+(by-ay)*cuts[i+1])
            wallsvg+=f'<line x1="{p0[0]:.0f}" y1="{p0[1]:.0f}" x2="{p1[0]:.0f}" y2="{p1[1]:.0f}" class="lm-cwall"/><line x1="{p0[0]:.0f}" y1="{p0[1]:.0f}" x2="{p1[0]:.0f}" y2="{p1[1]:.0f}" class="lm-cwall2"/>'
    for cx_,cy_ in [(L,T),(Rr,T),(Rr,B),(L,B)]:
        if sea and cx_>sea-20: continue
        wallsvg+=f'<rect x="{cx_-9:.0f}" y="{cy_-9:.0f}" width="18" height="18" class="lm-towr"/>'
    for gx,gy in gates: wallsvg+=f'<rect x="{gx-26:.0f}" y="{gy-7:.0f}" width="8" height="14" class="lm-towr"/><rect x="{gx+18:.0f}" y="{gy-7:.0f}" width="8" height="14" class="lm-towr"/>' if any(abs(gy-y_)<2 for y_ in (T,B)) else f'<rect x="{gx-7:.0f}" y="{gy-26:.0f}" width="14" height="8" class="lm-towr"/><rect x="{gx-7:.0f}" y="{gy+18:.0f}" width="14" height="8" class="lm-towr"/>'
# ---- roads, one piece per stretch between two places, shown once you have walked it
for name,seq,kind in H.ROADS:
    # nearest real place backwards/forwards for each node
    pl=[k if k in H.PLACES else None for k in seq]
    for i in range(len(seq)-1):
        a=next((pl[j] for j in range(i,-1,-1) if pl[j]),None); b=next((pl[j] for j in range(i+1,len(seq)) if pl[j]),None)
        (ax,ay),(bx,by)=PXY(seq[i]),PXY(seq[i+1])
        if kind=='path':
            r=random.Random(name+str(i)+seq[i]); nx,ny=-(by-ay),(bx-ax); Lh=math.hypot(nx,ny)+1e-6; off=r.uniform(-.12,.12)*Lh
            pts=[(ax+(bx-ax)*t+nx/Lh*math.sin(t*math.pi)*off, ay+(by-ay)*t+ny/Lh*math.sin(t*math.pi)*off) for t in [q/8 for q in range(9)]]
            pd=lambda pp:'M'+' L'.join(f'{px:.1f},{py:.1f}' for px,py in pp)
            m=f'<path d="{pd(pts)}" class="lm-trail"/>'; ma=f'<path d="{pd(pts[:4])}" class="lm-trail lm-stub"/>'; mb=f'<path d="{pd(pts[::-1][:4])}" class="lm-trail lm-stub"/>'
            items.append({'k':'t','z':3,'s':[],'a':secs.get(a,[]),'b':secs.get(b,[]),'m':m,'ma':ma,'mb':mb}); continue
        def ln(p,q,c): return f'<line x1="{p[0]:.0f}" y1="{p[1]:.0f}" x2="{q[0]:.0f}" y2="{q[1]:.0f}" class="{c}"/>'
        mid=((ax+bx)/2,(ay+by)/2); q1=(ax+(bx-ax)*.35,ay+(by-ay)*.35); q2=(bx+(ax-bx)*.35,by+(ay-by)*.35)
        for z,c in ((1,'lm-swall'),(2,'lm-street')):
            items.append({'k':'t','z':z,'s':[],'a':secs.get(a,[]),'b':secs.get(b,[]),'m':ln((ax,ay),(bx,by),c),'ma':ln((ax,ay),q1,c+' lm-stub'),'mb':ln((bx,by),q2,c+' lm-stub')})
    if name:
        # street name along its longest stretch
        best=max(range(len(seq)-1),key=lambda i:math.dist(PXY(seq[i]),PXY(seq[i+1])))
        (ax,ay),(bx,by)=PXY(seq[best]),PXY(seq[best+1])
        if bx<ax or (abs(bx-ax)<1 and by<ay): ax,ay,bx,by=bx,by,ax,ay
        ang=math.degrees(math.atan2(by-ay,bx-ax)); mx,my=(ax+bx)/2,(ay+by)/2
        a=next((k for k in seq[best::-1] if k in H.PLACES),None); b=next((k for k in seq[best+1:] if k in H.PLACES),None)
        items.append({'k':'t','z':5,'s':[],'a':secs.get(a,[]),'b':secs.get(b,[]),'m':f'<text transform="translate({mx:.0f},{my:.0f}) rotate({ang:.1f})" y="4" text-anchor="middle" class="lm-sname">{esc(name.upper())}</text>'})
# ---- places
def bld(x,y,kind):
    x=round(x); y=round(y)
    if kind in ('cross','road','alley','sign'): 
        if kind=='sign': return f'<line x1="{x+10}" y1="{y+10}" x2="{x+10}" y2="{y-14}" class="lm-ink2"/><path d="M{x+10},{y-14} L{x+28},{y-14} L{x+32},{y-10} L{x+28},{y-6} L{x+10},{y-6} Z" fill="#efe3c6" class="lm-ink"/>'
        return ''
    if kind=='plaza': return f'<rect x="{x-30}" y="{y-24}" width="60" height="48" rx="3" class="lm-plaza"/><circle cx="{x}" cy="{y}" r="7" class="lm-ink" fill="#cdbb90"/>'
    if kind=='tavern': return f'<rect x="{x-22}" y="{y-16}" width="44" height="30" class="lm-bigb"/><path d="M{x-25},{y-16} L{x},{y-30} L{x+25},{y-16}" class="lm-ink2" fill="#d8c398"/><rect x="{x-4}" y="{y+2}" width="8" height="12" class="lm-inkf"/><path d="M{x+22},{y-6} l9,0 l0,9 l-9,0" class="lm-ink"/>'
    if kind in ('house','inn','guild','hall'):
        w,h={'house':(30,22),'inn':(30,24),'guild':(32,24),'hall':(44,28)}[kind]
        s=f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" class="lm-bigb"/><path d="M{x-w/2-3},{y-h/2} L{x},{y-h/2-12} L{x+w/2+3},{y-h/2}" class="lm-ink2" fill="#d8c398"/><rect x="{x-3}" y="{y+h/2-9}" width="6" height="9" class="lm-inkf"/>'
        if kind=='guild': s+=f'<path d="M{x-8},{y-2} L{x+8},{y-2} M{x+4},{y-6} L{x+8},{y-2} L{x+4},{y+2}" class="lm-ink"/>'
        return s
    if kind=='temple': return f'<rect x="{x-24}" y="{y-14}" width="48" height="28" class="lm-bigb"/>'+''.join(f'<line x1="{x-18+i*9}" y1="{y-10}" x2="{x-18+i*9}" y2="{y+14}" class="lm-ink"/>' for i in range(5))+f'<path d="M{x-28},{y-14} L{x},{y-28} L{x+28},{y-14} Z" class="lm-ink2" fill="#d8c398"/>'
    if kind=='arena': return f'<ellipse cx="{x}" cy="{y}" rx="30" ry="20" class="lm-bigb"/><ellipse cx="{x}" cy="{y}" rx="18" ry="11" fill="#e2cf9f" class="lm-ink"/>'
    if kind=='ship': return f'<path d="M{x+18},{y-6} L{x+62},{y-6} L{x+54},{y+8} L{x+26},{y+8} Z" fill="#c9ad7a" class="lm-ink2"/><line x1="{x+40}" y1="{y-6}" x2="{x+40}" y2="{y-36}" class="lm-ink2"/><path d="M{x+41},{y-34} L{x+58},{y-14} L{x+41},{y-12} Z" fill="#efe3c6" class="lm-ink"/><rect x="{x-6}" y="{y-8}" width="34" height="16" class="lm-quay"/>'
    if kind=='cave': return f'<path d="M{x-22},{y+10} Q{x-18},{y-16} {x},{y-18} Q{x+18},{y-16} {x+22},{y+10} Z" fill="#cdb98c" class="lm-ink2"/><path d="M{x-9},{y+10} Q{x-8},{y-5} {x},{y-6} Q{x+8},{y-5} {x+9},{y+10} Z" class="lm-inkf"/>'
    if kind=='tent': return f'<path d="M{x-22},{y+12} L{x},{y-18} L{x+22},{y+12} Z" fill="#e6d3a5" class="lm-ink2"/><path d="M{x},{y-18} L{x},{y+12} M{x-5},{y+12} L{x},{y+2} L{x+5},{y+12}" class="lm-ink"/><path d="M{x},{y-18} L{x},{y-28} L{x+9},{y-25} L{x},{y-22}" class="lm-ink" fill="#b3261e"/>'
    if kind=='tower': return f'<rect x="{x-30}" y="{y-26}" width="60" height="52" rx="4" fill="none" class="lm-ink2" stroke-dasharray="0"/><rect x="{x-10}" y="{y-20}" width="20" height="34" class="lm-bigb"/><path d="M{x-13},{y-20} L{x},{y-34} L{x+13},{y-20} Z" class="lm-ink2" fill="#d8c398"/>'
    if kind=='glen': return f'<circle cx="{x}" cy="{y}" r="16" fill="#e9e3b8" class="lm-ink"/><circle cx="{x}" cy="{y}" r="5" fill="#f7f0c4" class="lm-ink"/>'+''.join(f'<line x1="{x+math.cos(a)*8:.0f}" y1="{y+math.sin(a)*8:.0f}" x2="{x+math.cos(a)*13:.0f}" y2="{y+math.sin(a)*13:.0f}" class="lm-ink"/>' for a in [i*math.pi/4 for i in range(8)])
    if kind=='hub': return f'<rect x="{x-60}" y="{y-40}" width="120" height="80" class="lm-room"/><rect x="{x-14}" y="{y-34}" width="28" height="36" rx="12" fill="#cfd9d6" class="lm-ink2"/><circle cx="{x}" cy="{y+18}" r="6" class="lm-ink" fill="#d8c398"/>'
    if kind in ('pit','bones','dark','bed','circle','stars','rainbow','shop','coins','well','necro','trader','water','mate','statue'):
        r_=random.Random(kind+str(x)); w=86; h=62
        if kind=='circle' or kind=='pit': sh=f'<circle cx="{x}" cy="{y}" r="36" class="lm-room"/>'
        elif kind=='statue': sh='<path d="'+'M'+' L'.join(f'{x+38*math.cos(math.pi/8+i*math.pi/4):.0f},{y+32*math.sin(math.pi/8+i*math.pi/4):.0f}' for i in range(8))+' Z" class="lm-room"/>'
        elif kind=='well': sh=f'<circle cx="{x}" cy="{y}" r="28" class="lm-room"/><circle cx="{x}" cy="{y}" r="20" fill="#b9c9c6" class="lm-ink"/>'
        elif kind=='water': sh=f'<path d="M{x-44},{y} Q{x-40},{y-30} {x},{y-30} Q{x+42},{y-30} {x+44},{y} Q{x+40},{y+30} {x},{y+30} Q{x-40},{y+30} {x-44},{y} Z" fill="#b9c9c6" class="lm-ink2"/>'
        else: sh=f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" class="lm-room"/>'
        if kind=='dark' or kind=='stars': sh=sh.replace('class="lm-room"','class="lm-room" fill="#4a4036"')
        det={'pit':f'<circle cx="{x}" cy="{y}" r="15" class="lm-inkf"/><path d="M{x-6},{y-26} q6,-6 12,0 l-6,6 z" class="lm-inkf"/>',
             'bones':''.join(f'<path d="M{x-30+r_.random()*60:.0f},{y-20+r_.random()*40:.0f} l{r_.uniform(-8,8):.0f},{r_.uniform(-5,5):.0f}" class="lm-ink"/>' for _ in range(9)),
             'stars':''.join(f'<circle cx="{x-36+r_.random()*72:.0f}" cy="{y-24+r_.random()*48:.0f}" r="1.3" fill="#f3e9c8"/>' for _ in range(22)),
             'dark':'', 'rainbow':''.join(f'<path d="M{x-34},{y+18} Q{x},{y-36+i*7} {x+34},{y+18}" fill="none" stroke="{c}" stroke-width="3"/>' for i,c in enumerate(['#b3261e','#d98b2b','#d8c23c','#5d8f4e','#3f6f9a','#6a4c93'])),
             'shop':''.join(f'<line x1="{x-30+i*12}" y1="{y-20}" x2="{x-26+i*12}" y2="{y+18}" class="lm-ink2"/>' for i in range(6)),
             'coins':''.join(f'<circle cx="{x-34+r_.random()*68:.0f}" cy="{y-22+r_.random()*44:.0f}" r="3" fill="#d8b44a" stroke="#2c2117" stroke-width=".7"/>' for _ in range(18)),
             'bed':f'<rect x="{x-14}" y="{y-14}" width="28" height="22" fill="#e6d3a5" class="lm-ink2"/><circle cx="{x-24}" cy="{y+16}" r="6" fill="#f3efe4" class="lm-ink"/><circle cx="{x+24}" cy="{y+16}" r="6" fill="#f3efe4" class="lm-ink"/>',
             'circle':f'<circle cx="{x}" cy="{y}" r="20" fill="none" stroke="#b3261e" stroke-width="3"/>',
             'necro':f'<path d="M{x-16},{y+10} L{x+16},{y-10} M{x-16},{y-10} L{x+16},{y+10}" class="lm-ink2"/>',
             'trader':f'<rect x="{x-20}" y="{y-6}" width="40" height="12" fill="#e6d3a5" class="lm-ink2"/>',
             'mate':f'<path d="M{x},{y+10} C{x-24},{y-6} {x-8},{y-22} {x},{y-8} C{x+8},{y-22} {x+24},{y-6} {x},{y+10} Z" fill="#c9726b" class="lm-ink"/>',
             'statue':f'<path d="M{x-10},{y+14} L{x-10},{y-6} L{x},{y-18} L{x+10},{y-6} L{x+10},{y+14} Z" fill="#b8a98a" class="lm-ink2"/>',
             'water':f'<path d="M{x-24},{y} q6,-6 12,0 t12,0 t12,0 t12,0" class="lm-ink"/>','well':''}[kind]
        return sh+det
    return f'<circle cx="{x}" cy="{y}" r="6" fill="#efe3c6" class="lm-ink"/>'
LABS=[]
for k,(nm,px,py,kind) in H.PLACES.items():
    x,y=PXY(k); m=bld(x,y,kind)
    if m: items.append({'k':'p','z':4,'s':secs[k],'m':m})
    if kind not in ('cross','road') or getattr(H,'LABEL_CROSS',False):
        LABS.append((k,x,y,kind,nm))
boxes=[(a-10,b-10,a+10,b+10) for a,b,_ in road_pts]
for k,x,y,kind,nm in LABS: boxes.append((x-30,y-30,x+30,y+20))
for k,x,y,kind,nm in LABS:
    LO=getattr(H,'LABEL_OFF',36)
    w=len(nm)*7.2+6; best=None
    for q,(dx,dy,anc) in enumerate([(0,LO,'middle'),(0,-LO,'middle'),(LO,5,'start'),(-LO,5,'end'),(LO,-18,'start'),(-LO,-18,'end'),(LO,26,'start'),(-LO,26,'end'),(0,LO+16,'middle')]):
        bx=x+dx if anc=='start' else x+dx-w if anc=='end' else x+dx-w/2
        bb=(bx,y+dy-12,bx+w,y+dy+4)
        ov=sum(max(0,min(bb[2],c)-max(bb[0],a))*max(0,min(bb[3],d)-max(bb[1],b)) for a,b,c,d in boxes)+q*4
        if bb[0]<2 or bb[2]>W-2: ov+=9000
        if best is None or ov<best[0]: best=(ov,dx,dy,anc,bb)
    _,dx,dy,anc,bb=best; boxes.append(bb)
    items.append({'k':'l','z':6,'s':secs[k],'m':f'<text x="{x+dx:.0f}" y="{y+dy:.0f}" text-anchor="{anc}" class="lm-lb">{esc(nm)}</text>'})
# jumps the book makes (carried off by slavers, washed away...) as dotted lines once taken
pl={s:k for k,ss in secs.items() for s in ss}
J={}
for a,b in S['edges']:
    A,B=pl.get(a),pl.get(b)
    if A and B and A!=B:
        adj=False if not H.ROADS else any((A in seq and B in seq and abs(seq.index(A)-seq.index(B))<=3) for _,seq,_ in H.ROADS)
        if not adj: J.setdefault(tuple(sorted((A,B))),[]).append(f'{a}>{b}')
for (A,B),ev in J.items():
    (ax,ay),(bx,by)=PXY(A),PXY(B); mx,my=(ax+bx)/2,(ay+by)/2; nx,ny=-(by-ay),(bx-ax); L=math.hypot(nx,ny)+1e-6
    mx+=nx/L*min(50,L*.18); my+=ny/L*min(50,L*.18)
    items.append({'k':'j','z':5,'e':ev,'m':f'<path d="M{ax:.0f},{ay:.0f} Q{mx:.0f},{my:.0f} {bx:.0f},{by:.0f}" class="lm-jump"/>'})
CSS='''<style>.lm-ink{fill:none;stroke:#2c2117;stroke-width:1.3}.lm-ink2{stroke:#2c2117;stroke-width:1.8}.lm-inkf{fill:#2c2117}
.lm-blk{fill:#dccaa0;stroke:#3b2f22;stroke-width:1}.lm-roofl{stroke:#3b2f22;stroke-width:.6;opacity:.6}.lm-tc{fill:#d9c9a0;stroke:#3b2f22;stroke-width:1}.lm-tk{stroke:#3b2f22;stroke-width:1}.lm-tuft{stroke:#6b5a3a;stroke-width:1;fill:none}
.lm-swall{stroke:#2c2117;stroke-width:24;stroke-linecap:round}.lm-street{stroke:#efe3c6;stroke-width:20;stroke-linecap:round}.lm-stub{opacity:.5}
.lm-trail{fill:none;stroke:#5a4530;stroke-width:2.4;stroke-dasharray:7 4;stroke-linecap:round}
.lm-cwall{stroke:#2c2117;stroke-width:9}.lm-cwall2{stroke:#b9a274;stroke-width:5}.lm-towr{fill:#b9a274;stroke:#2c2117;stroke-width:2}
.lm-room{fill:#efe3c6;stroke:#2c2117;stroke-width:3}.lm-bigb{fill:#e6d3a5;stroke:#2c2117;stroke-width:2}.lm-plaza{fill:#e9dcb8;stroke:#2c2117;stroke-width:2;stroke-dasharray:4 3}.lm-quay{fill:#a58c63;stroke:#2c2117;stroke-width:1.5}
.lm-jump{fill:none;stroke:#7a2e1f;stroke-width:1.6;stroke-dasharray:2 4}
.lm-sname{font:bold 10.5px "DejaVu Serif",Georgia,serif;letter-spacing:2px;fill:#5a4530}
.lm-lb{font:italic 13.5px "DejaVu Serif",Georgia,serif;fill:#2c2117;paint-order:stroke;stroke:#efe3c6;stroke-width:4px;stroke-linejoin:round}
.lm-title{font:bold 26px "DejaVu Serif",serif;fill:#2c2117;letter-spacing:3px}</style>'''
head='<defs><pattern id="lm-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24,0 L0,0 0,24" fill="none" stroke="#9fb2bf" stroke-width=".6" opacity=".55"/></pattern><radialGradient id="lm-pg" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="#f4ead0"/><stop offset="1" stop-color="#dfcca2"/></radialGradient></defs>'+CSS
cxp,cyp=(sea-50 if sea else W-40),46
top=f'<text x="22" y="44" class="lm-title">{esc(TITLE.upper())}</text><g transform="translate({cxp:.0f},{cyp})"><path d="M0,-20 L5,0 L0,20 L-5,0 Z" fill="#efe3c6" class="lm-ink"/><path d="M0,-20 L5,0 L-5,0 Z" class="lm-inkf"/><text y="-24" text-anchor="middle" style="font:bold 12px serif;fill:#2c2117">N</text></g>'
items.sort(key=lambda i:i['z'])
base_bg=bg+wild+blocks+wallsvg
out={'land':1,'base':{'head':head,'bg':base_bg,'trees':'','top':top},'items':items,'loc':loc,'W':round(W),'H':round(Hh)}
json.dump(out,open(f'/tmp/dm/{key}.items.json','w'))
open(f'/tmp/dm/{key}.full.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {Hh:.0f}" width="{W:.0f}" height="{Hh:.0f}">{head}{base_bg}{"".join(i["m"] for i in items if i["k"]!="j")}{top}</svg>')
print(key,'items',len(items),'size',round(W),round(Hh),'jumps',len(J))
