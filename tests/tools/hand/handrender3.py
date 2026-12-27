# Draws a hand-made map of a book's place from /tmp/hand/<key>_place.py and the guide's sections.
import json,sys,math,random,html,importlib.util,re
key=sys.argv[1]; src=sys.argv[2] if len(sys.argv)>2 else key
spec=importlib.util.spec_from_file_location('m',f'/tmp/hand/{src}_place.py'); H=importlib.util.module_from_spec(spec); spec.loader.exec_module(H)
S=json.load(open(f'/tmp/dm/{key}.spec.json')); TITLE=getattr(H,'TITLE',S['title'])
esc=lambda t: html.escape(t,quote=True); R=random.Random(key)
U=getattr(H,'U',110); PAD=getattr(H,'PAD',0.9)
EXT=getattr(H,'COAST',[])+getattr(H,'EXTENT',[])+[pt for a in getattr(H,'INSETS',[]) for pt in ((a[0],a[1]),(a[2],a[3]))]+getattr(H,'CITY',[])+([(getattr(H,'SEA_W')-1.6,0)] if getattr(H,'SEA_W',None) is not None else [])+([(H.TOWER[0],H.TOWER[1]-0.3)] if hasattr(H,'TOWER') else [])
allx=[v[1] for v in H.PLACES.values()]+[p[0] for p in H.POINTS.values()]+[p[0] for p in getattr(H,'WALL',[])]+[p[0] for p in EXT]
ally=[v[2] for v in H.PLACES.values()]+[p[1] for p in H.POINTS.values()]+[p[1] for p in getattr(H,'WALL',[])]+[p[1] for p in EXT]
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
CITYP=[XY(*p) for p in getattr(H,'CITY',[])]
def inpoly(x,y,P):
    c=False
    for i in range(len(P)):
        (ax,ay),(bx,by)=P[i],P[i-1]
        if (ay>y)!=(by>y) and x<(bx-ax)*(y-ay)/(by-ay+1e-9)+ax: c=not c
    return c
RIV=[XY(*p) for p in getattr(H,'RIVER',[])]; RIVW=getattr(H,'RIVER_W',0.3)*U
def near_river(x,y,m):
    for (ax,ay),(bx,by) in zip(RIV,RIV[1:]):
        if ax<=x<=bx:
            t=(x-ax)/(bx-ax+1e-9); yy=ay+(by-ay)*t
            if abs(y-yy)<RIVW/2+m: return True
    return False
TOWR=None
if hasattr(H,'TOWER'):
    tx,tt,tb,tw=H.TOWER; (X1,Y1),(X2,Y2)=XY(tx-tw/2,tt),XY(tx+tw/2,tb); TOWR=(X1,Y1,X2,Y2)
def in_tower(x,y,m=0): return TOWR and TOWR[0]-m<x<TOWR[2]+m and TOWR[1]-m<y<TOWR[3]+m
def inside(x,y):
    if CITYP: return inpoly(x,y,CITYP)
    if not WALL: return False
    xs=[p[0] for p in WALL]; ys=[p[1] for p in WALL]; return min(xs)<x<max(xs) and min(ys)<y<max(ys)
sea=None; seaw=None
if getattr(H,'SEA_W',None) is not None:
    sx=XY(H.SEA_W,0)[0]
    d=f'M{sx:.0f},0 '+' '.join(f'L{sx+math.sin(yy/70)*9:.0f},{yy}' for yy in range(0,int(Hh)+40,40))+f' L0,{Hh:.0f} L0,0 Z'
    bg+=f'<path d="{d}" fill="#b3c6c3" stroke="#2c2117" stroke-width="2.5"/>'
    for i in range(int(Hh/38)):
        wx=12+R.random()*(sx-40); wy=40+R.random()*(Hh-60)
        bg+=f'<path d="M{wx-9:.0f},{wy:.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.3"/>'
    seaw=sx
if RIV:
    up=[(x,y-RIVW/2) for x,y in RIV]; dn=[(x,y+RIVW/2) for x,y in RIV][::-1]
    def wav(pts):
        out=[]
        for (ax,ay),(bx,by) in zip(pts,pts[1:]):
            n=max(1,int(abs(bx-ax)/30))
            for i in range(n): t=i/n; out.append((ax+(bx-ax)*t, ay+(by-ay)*t+math.sin((ax+(bx-ax)*t)/23)*2.2))
        out.append(pts[-1]); return out
    pts=wav(up)+wav(dn)
    bg+='<path d="M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+' Z" fill="#a9bdb9" stroke="#2c2117" stroke-width="2"/>'
    for i in range(int(len(RIV)*5)):
        k=R.randrange(len(RIV)-1); (ax,ay),(bx,by)=RIV[k],RIV[k+1]; t=R.random(); wx=ax+(bx-ax)*t; wy=ay+(by-ay)*t+R.uniform(-RIVW/4,RIVW/4)
        bg+=f'<path d="M{wx-7:.0f},{wy:.0f} q3.5,-3 7,0 t7,0" fill="none" stroke="#5d7f86" stroke-width="1.1"/>'
if getattr(H,'SEA_X',None) is not None:
    sx=XY(H.SEA_X,0)[0]
    d=f'M{sx:.0f},0 '+' '.join(f'L{sx+math.sin(yy/70)*10:.0f},{yy}' for yy in range(0,int(Hh)+40,40))+f' L{W:.0f},{Hh:.0f} L{W:.0f},0 Z'
    bg+=f'<path d="{d}" fill="#b4c7c4" stroke="#2c2117" stroke-width="2.5"/>'
    for i in range(int(Hh/45)):
        wx=sx+30+R.random()*(W-sx-50); wy=40+R.random()*(Hh-60)
        bg+=f'<path d="M{wx-9:.0f},{wy:.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.3"/>'
    sea=sx

wild=''
COASTP=[XY(*p) for p in getattr(H,'COAST',[])]
# more land (ISLES) and water within the land (LAKES): an island far out at sea, an inland sea
ISLEP=[[XY(*p) for p in poly] for poly in getattr(H,'ISLES',[])]
LAKEP=[[XY(*p) for p in poly] for poly in getattr(H,'LAKES',[])]
def onland(x,y): return (inpoly(x,y,COASTP) or any(inpoly(x,y,P_) for P_ in ISLEP)) and not any(inpoly(x,y,P_) for P_ in LAKEP)
def nearshore(x,y,m): return any(segd(x,y,a,b)<m for P_ in [COASTP]+ISLEP+LAKEP for a,b in zip(P_,P_[1:]+P_[:1]))
def segd(x,y,a,b):
    (ax,ay),(bx,by)=a,b; dx,dy=bx-ax,by-ay; t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-9))); return math.hypot(x-ax-dx*t,y-ay-dy*t)
RIVS=[([XY(*p) for p in pts],w*U) for pts,w in getattr(H,'RIVERS',[])]
def near_riv(x,y,m): return any(segd(x,y,a,b)<w/2+m for pts,w in RIVS for a,b in zip(pts,pts[1:]))
RAVS=[[XY(*p) for p in pts] for pts in getattr(H,'RAVINES',[])]
def near_rav(x,y,m): return any(segd(x,y,a,b)<m for pts in RAVS for a,b in zip(pts,pts[1:]))
VOL=getattr(H,'VOLCANO',None)
REGS=[(k,[XY(*p) for p in poly]) for k,poly in getattr(H,'REGIONS',[])]
def region(x,y):
    for k,P_ in REGS:
        if k!='grass' and inpoly(x,y,P_): return k
    return 'grass'
def smooth(P_,closed=True):
    n=len(P_); d=''
    for i in range(n if closed else n-1):
        p0=P_[i-1] if (closed or i>0) else P_[i]; p1=P_[i]; p2=P_[(i+1)%n]; p3=P_[(i+2)%n] if (closed or i+2<n) else P_[(i+1)%n]
        if i==0: d+=f'M{p1[0]:.1f},{p1[1]:.1f}'
        c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6); c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
        d+=f' C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}'
    return d+(' Z' if closed else '')
if COASTP:
    # jitter the coast a little so it reads as a surveyed shoreline
    CJ=[]
    for (ax,ay),(bx,by) in zip(COASTP,COASTP[1:]+COASTP[:1]):
        CJ.append((ax,ay)); L_=math.hypot(bx-ax,by-ay)
        for t in (0.33,0.66):
            nx,ny=-(by-ay)/L_,(bx-ax)/L_; o_=R.uniform(-9,9); CJ.append((ax+(bx-ax)*t+nx*o_,ay+(by-ay)*t+ny*o_))
    cd=smooth(CJ)
    LL=getattr(H,'LANDLOCK',False)
    if not LL: bg+=f'<rect width="{W:.0f}" height="{Hh:.0f}" fill="#b4c7c4"/>'
    for i in range(0 if LL else int(W*Hh/9000)):
        wx=R.uniform(20,W-20); wy=R.uniform(80,Hh-20)
        if inpoly(wx,wy,COASTP) or any(inpoly(wx,wy,P_) for P_ in ISLEP): continue
        bg+=f'<path d="M{wx-9:.0f},{wy:.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.2"/>'
    for sw,col in (() if LL else ((34,'#c6d5d0'),(22,'#b4c7c4'),(14,'#cfdcd6'),(7,'#b9cbc6'))):
        bg+=f'<path d="{cd}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linejoin="round"/>'
    bg+=f'<path d="{cd}" fill="#eadcb4" stroke="#2c2117" stroke-width="{0 if LL else 2.6}" stroke-linejoin="round"/>'
    def jit(P_):
        out=[]
        for (ax,ay),(bx,by) in zip(P_,P_[1:]+P_[:1]):
            out.append((ax,ay)); L_=math.hypot(bx-ax,by-ay)+1e-6
            for t in (0.33,0.66):
                nx,ny=-(by-ay)/L_,(bx-ax)/L_; o_=R.uniform(-6,6); out.append((ax+(bx-ax)*t+nx*o_,ay+(by-ay)*t+ny*o_))
        return smooth(out)
    ISLD=[jit(P_) for P_ in ISLEP]; LAKD=[jit(P_) for P_ in LAKEP]
    for d_ in ISLD:
        for sw,col in ((28,'#c6d5d0'),(18,'#b4c7c4'),(10,'#cfdcd6')): bg+=f'<path d="{d_}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linejoin="round"/>'
        bg+=f'<path d="{d_}" fill="#eadcb4" stroke="#2c2117" stroke-width="2.6" stroke-linejoin="round"/>'
    cd=cd+''.join(' '+d_ for d_ in ISLD)
    # terrain washes
    WASH={'rift':'#6e5c48','peaks':'#ddd0b0','woods':'#e1d7a8','marsh':'#cad3b4','jungle':'#dcd6a8','hills':'#e2d1a2','valley':'#d8dcaa','sand':'#efe0b4','slope':'#d9c8a4','scrub':'#e6d5a8','grass':'#e3dbaa','snow':'#f4f2ea','ice':'#e1ebec'}
    bg+=f'<clipPath id="lm-isl"><path d="{cd}"/></clipPath><g clip-path="url(#lm-isl)" opacity=".75">'
    for k,P_ in REGS: bg+=f'<path d="{smooth(P_)}" fill="{WASH.get(k,"#e3dbaa")}"/>'
    bg+='</g>'
    for d_,P_ in zip(LAKD,LAKEP):
        bg+=f'<path d="{d_}" fill="#b4c7c4" stroke="#2c2117" stroke-width="2.4" stroke-linejoin="round"/>'
        bg+=f'<path d="{d_}" fill="none" stroke="#cfdcd6" stroke-width="6" stroke-linejoin="round" opacity=".7" transform="translate(0,0)"/><path d="{d_}" fill="none" stroke="#2c2117" stroke-width="2.4" stroke-linejoin="round"/>'
        xs=[q[0] for q in P_]; ys=[q[1] for q in P_]
        for _ in range(int((max(xs)-min(xs))*(max(ys)-min(ys))/5000)):
            wx=R.uniform(min(xs),max(xs)); wy=R.uniform(min(ys),max(ys))
            if inpoly(wx,wy,P_) and not any(segd(wx,wy,a,b)<16 for a,b in zip(P_,P_[1:]+P_[:1])): bg+=f'<path d="M{wx-8:.0f},{wy:.0f} q4,-4.5 8,0 t8,0" fill="none" stroke="#5d7f86" stroke-width="1.1"/>'
    for pts,w in RIVS:
        d=smooth(pts,False)
        bg+=f'<path d="{d}" fill="none" stroke="#2c2117" stroke-width="{w+4:.0f}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="#a9bdb9" stroke-width="{w:.0f}" stroke-linecap="round"/>'
        for (ax,ay),(bx,by) in zip(pts,pts[1:]):
            for t in (0.3,0.7):
                wx,wy=ax+(bx-ax)*t,ay+(by-ay)*t; bg+=f'<path d="M{wx-5:.0f},{wy:.0f} q2.5,-3 5,0 t5,0" fill="none" stroke="#5d7f86" stroke-width="1"/>'
    for pts in RAVS:
        d=smooth(pts,False)
        bg+=f'<path d="{d}" fill="none" stroke="#2c2117" stroke-width="9" stroke-linecap="round"/><path d="{d}" fill="none" stroke="#6b5a3a" stroke-width="4" stroke-linecap="round"/>'
        for (ax,ay),(bx,by) in zip(pts,pts[1:]):
            L_=math.hypot(bx-ax,by-ay); nx,ny=-(by-ay)/L_,(bx-ax)/L_
            for t in [i/5 for i in range(1,5)]:
                px_,py_=ax+(bx-ax)*t,ay+(by-ay)*t
                for sgn in (1,-1): bg+=f'<line x1="{px_+nx*sgn*6:.0f}" y1="{py_+ny*sgn*6:.0f}" x2="{px_+nx*sgn*12:.0f}" y2="{py_+ny*sgn*12:.0f}" stroke="#2c2117" stroke-width="1"/>'
    if VOL:
        vx,vy=XY(VOL[0],VOL[1]); vr=VOL[2]*U
        bg+=f'<path d="M{vx-vr*1.2:.0f},{vy+vr*0.62:.0f} Q{vx-vr*0.55:.0f},{vy+vr*0.2:.0f} {vx-vr*0.22:.0f},{vy-vr*0.48:.0f} L{vx+vr*0.22:.0f},{vy-vr*0.5:.0f} Q{vx+vr*0.6:.0f},{vy+vr*0.2:.0f} {vx+vr*1.25:.0f},{vy+vr*0.62:.0f} Z" fill="#b6a583" stroke="#2c2117" stroke-width="2.4"/>'
        bg+=f'<path d="M{vx+vr*0.05:.0f},{vy-vr*0.48:.0f} Q{vx+vr*0.45:.0f},{vy+vr*0.15:.0f} {vx+vr*1.1:.0f},{vy+vr*0.58:.0f} L{vx+vr*1.25:.0f},{vy+vr*0.62:.0f} Q{vx+vr*0.6:.0f},{vy+vr*0.2:.0f} {vx+vr*0.22:.0f},{vy-vr*0.5:.0f} Z" fill="#8f8064"/>'
        for i in range(9):
            t=i/8; x1_=vx-vr*0.18+vr*0.36*t; x2_=vx-vr*1.0+vr*2.1*t
            bg+=f'<path d="M{x1_:.0f},{vy-vr*0.45:.0f} Q{(x1_+x2_)/2+R.uniform(-6,6):.0f},{vy:.0f} {x2_:.0f},{vy+vr*0.5:.0f}" fill="none" stroke="#2c2117" stroke-width=".9" opacity=".7"/>'
        bg+=f'<ellipse cx="{vx:.0f}" cy="{vy-vr*0.49:.0f}" rx="{vr*0.22:.0f}" ry="{vr*0.06:.0f}" fill="#4a4036" stroke="#2c2117" stroke-width="1.6"/>'
        for i in range(5):
            bg+=f'<circle cx="{vx+i*vr*0.16+R.uniform(-4,4):.0f}" cy="{vy-vr*0.62-i*vr*0.16:.0f}" r="{vr*(0.09+i*0.035):.0f}" fill="#e7ddc4" stroke="#6b5a3a" stroke-width="1.2" opacity=".9"/>'
        for dx in (-0.12,0.1):
            bg+=f'<path d="M{vx+vr*dx:.0f},{vy-vr*0.46:.0f} q{vr*0.05:.0f},{vr*0.3:.0f} {-vr*0.04:.0f},{vr*0.62:.0f}" fill="none" stroke="#b3261e" stroke-width="2.2" opacity=".8"/>'
    # the wild, by terrain
    for gx in range(0,int(W),22):
        for gy in range(70,int(Hh),22):
            x=gx+11+R.uniform(-5,5); y=gy+11+R.uniform(-5,5)
            if not onland(x,y): continue
            if nearshore(x,y,14): continue
            if near_riv(x,y,9) or near_rav(x,y,14): continue
            if VOL and math.hypot(x-XY(VOL[0],VOL[1])[0],(y-XY(VOL[0],VOL[1])[1])*1.6)<VOL[2]*U*1.25: continue
            if near_road(x,y,16) or near_place(x,y,30): continue
            k=region(x,y); r=R.random()
            if k=='jungle':
                if r<0.62:
                    s_=R.uniform(7,10)
                    if R.random()<0.35: wild+=f'<g transform="translate({x:.0f},{y:.0f})"><path d="M0,{s_*.5:.1f} Q{s_*.1:.1f},{-s_*.3:.1f} 0,{-s_:.1f}" fill="none" stroke="#3b2f22" stroke-width="1"/>'+''.join(f'<path d="M0,{-s_:.1f} q{s_*.5*c:.1f},{-s_*.35:.1f} {s_*.95*c:.1f},{s_*.15:.1f}" fill="none" stroke="#3b2f22" stroke-width="1"/>' for c in (-1,-0.6,0.6,1))+'</g>'
                    else: wild+=f'<g transform="translate({x:.0f},{y:.0f})"><path d="M{-s_*.75:.1f},0 A{s_*.38:.1f},{s_*.38:.1f} 0 0 1 {-s_*.5:.1f},{-s_*.9:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.3:.1f},{-s_*1.05:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.75:.1f},0 Z" fill="#c9c08c" stroke="#3b2f22" stroke-width="1"/><line x1="0" y1="0" x2="0" y2="{s_*.45:.1f}" class="lm-tk"/></g>'
            elif k=='woods':
                if r<0.34:
                    s_=R.uniform(6.5,9); wild+=f'<g transform="translate({x:.0f},{y:.0f})"><path d="M{-s_*.75:.1f},0 A{s_*.38:.1f},{s_*.38:.1f} 0 0 1 {-s_*.5:.1f},{-s_*.9:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.3:.1f},{-s_*1.05:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.75:.1f},0 Z" class="lm-tc"/><line x1="0" y1="0" x2="0" y2="{s_*.45:.1f}" class="lm-tk"/></g>'
                elif r<0.44: wild+=f'<path d="M{x-5:.0f},{y+2:.0f} L{x-4:.0f},{y-4:.0f} M{x:.0f},{y+2:.0f} L{x:.0f},{y-6:.0f} M{x+4:.0f},{y+2:.0f} L{x+5:.0f},{y-4:.0f}" class="lm-tuft"/>'
            elif k=='marsh':
                if r<0.12: wild+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{R.uniform(8,13):.0f}" ry="{R.uniform(3,5):.0f}" fill="#a9bdb9" opacity=".8"/>'
                elif r<0.45: wild+=f'<path d="M{x-6:.0f},{y+2:.0f} L{x-5:.0f},{y-6:.0f} M{x-1:.0f},{y+2:.0f} L{x:.0f},{y-9:.0f} M{x+4:.0f},{y+2:.0f} L{x+5:.0f},{y-6:.0f}" stroke="#4d5a3a" stroke-width="1.1" fill="none"/>'
                elif r<0.7: wild+=f'<path d="M{x-8:.0f},{y:.0f} l6,0 m3,0 l7,0" stroke="#5d7f86" stroke-width="1.2"/>'
            elif k=='peaks':
                if r<0.5:
                    s_=R.uniform(11,16); h_=s_*R.uniform(1.1,1.5)
                    wild+=(f'<path d="M{x-s_:.0f},{y+5:.0f} L{x-s_*.15:.0f},{y-h_:.0f} L{x+s_:.0f},{y+5:.0f}" fill="#efe6cf" stroke="#3b2f22" stroke-width="1.3" stroke-linejoin="round"/>'
                           f'<path d="M{x-s_*.15:.0f},{y-h_:.0f} L{x+s_:.0f},{y+5:.0f} L{x+s_*.25:.0f},{y+5:.0f} Z" fill="#b9a98a" opacity=".7"/>'
                           f'<path d="M{x-s_*.15-s_*.32:.0f},{y-h_*.6:.0f} L{x-s_*.15:.0f},{y-h_:.0f} L{x-s_*.15+s_*.36:.0f},{y-h_*.58:.0f} L{x-s_*.05:.0f},{y-h_*.7:.0f} Z" fill="#fbf8ee" stroke="#3b2f22" stroke-width=".8"/>')
            elif k=='hills':
                if r<0.42: s_=R.uniform(9,13); wild+=f'<path d="M{x-s_:.0f},{y+4:.0f} Q{x:.0f},{y-s_:.0f} {x+s_:.0f},{y+4:.0f}" fill="none" stroke="#3b2f22" stroke-width="1.2"/><path d="M{x+2:.0f},{y-s_/2+2:.0f} l{s_*.5:.0f},{s_*.55:.0f}" stroke="#3b2f22" stroke-width=".7"/>'
            elif k=='slope':
                if r<0.3: wild+=f'<path d="M{x-7:.0f},{y+3:.0f} L{x-1:.0f},{y-5:.0f} L{x+6:.0f},{y+3:.0f}" fill="none" stroke="#3b2f22" stroke-width="1"/>'
                elif r<0.42: wild+=''.join(f'<circle cx="{x+R.uniform(-6,6):.0f}" cy="{y+R.uniform(-4,4):.0f}" r="1.1" fill="#4a4036"/>' for _ in range(3))
            elif k=='scrub':
                if r<0.3: wild+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="3.2" fill="#c7b98a" stroke="#3b2f22" stroke-width=".9"/>'
                elif r<0.5: wild+=''.join(f'<circle cx="{x+R.uniform(-6,6):.0f}" cy="{y+R.uniform(-4,4):.0f}" r=".9" fill="#6b5a3a"/>' for _ in range(4))
            elif k=='sand':
                if r<0.6: wild+=''.join(f'<circle cx="{x+R.uniform(-7,7):.0f}" cy="{y+R.uniform(-6,6):.0f}" r=".8" fill="#8a7650"/>' for _ in range(4))
            elif k=='snow':
                if r<0.16: wild+=f'<path d="M{x-7:.0f},{y+1:.0f} q3.5,-3 7,0 t7,0" fill="none" stroke="#9aa9ad" stroke-width="1"/>'
                elif r<0.24: wild+=''.join(f'<circle cx="{x+R.uniform(-6,6):.0f}" cy="{y+R.uniform(-4,4):.0f}" r=".8" fill="#9aa9ad"/>' for _ in range(3))
            elif k=='ice':
                if r<0.2: wild+=f'<path d="M{x-8:.0f},{y-3:.0f} l5,3 l4,-2 l6,4" fill="none" stroke="#7f979c" stroke-width="1"/>'
                elif r<0.3: wild+=f'<path d="M{x-6:.0f},{y+2:.0f} l12,-3" stroke="#a7bcbf" stroke-width="1.6"/>'
            elif k=='valley':
                if r<0.38: wild+=f'<path d="M{x-5:.0f},{y+2:.0f} L{x-4:.0f},{y-4:.0f} M{x:.0f},{y+2:.0f} L{x:.0f},{y-6:.0f} M{x+4:.0f},{y+2:.0f} L{x+5:.0f},{y-4:.0f}" class="lm-tuft" stroke="#55703a"/>'
            else:
                if r<0.22: wild+=f'<path d="M{x-5:.0f},{y+2:.0f} L{x-4:.0f},{y-4:.0f} M{x:.0f},{y+2:.0f} L{x:.0f},{y-6:.0f} M{x+4:.0f},{y+2:.0f} L{x+5:.0f},{y-4:.0f}" class="lm-tuft"/>'
    # flourishes at sea: the way home, a sea serpent
    if LL or not getattr(H,'FLOURISH',True): pass
    else:
     ox,oy=XY(*getattr(H,'HOME',(30.9,7.4)))
     bg+=f'<text x="{ox:.0f}" y="{oy-14:.0f}" text-anchor="end" style="font:italic 13px serif;fill:#2c2117">to Oyster Bay</text><path d="M{ox-70:.0f},{oy-6:.0f} L{ox-6:.0f},{oy-6:.0f} M{ox-14:.0f},{oy-12:.0f} L{ox-6:.0f},{oy-6:.0f} L{ox-14:.0f},{oy:.0f}" fill="none" stroke="#2c2117" stroke-width="1.4"/>'
     sx_,sy_=XY(*getattr(H,'SERPENT',(16.0,13.9)))
     bg+=(f'<g transform="translate({sx_:.0f},{sy_:.0f})"><path d="M-40,0 q10,-22 20,0 q10,22 20,0 q10,-22 20,0 q8,16 18,4" fill="none" stroke="#2c2117" stroke-width="3"/>'
          f'<path d="M38,4 l8,-6 l-2,8 z" fill="#2c2117"/><circle cx="41" cy="1" r="1" fill="#efe1bd"/></g>')
# city blocks inside the walls, the wild outside
blocks=''
G=26
for gx in range(0,int(W),G):
    for gy in range(80,int(Hh),G):
        x=gx+G/2+R.uniform(-3,3); y=gy+G/2+R.uniform(-3,3)
        if sea and x>sea-8: continue
        if seaw is not None and x<seaw+10: continue
        if RIV and near_river(x,y,8): continue
        if in_tower(x,y,30): continue
        if STY in ('dungeon','island'): continue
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
            if r<(0.55 if STY=='port' else 0.42):
                s_=R.uniform(7,10); wild+=f'<g transform="translate({x:.0f},{y:.0f})"><path d="M{-s_*.75:.1f},0 A{s_*.38:.1f},{s_*.38:.1f} 0 0 1 {-s_*.5:.1f},{-s_*.9:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.3:.1f},{-s_*1.05:.1f} A{s_*.4:.1f},{s_*.4:.1f} 0 0 1 {s_*.75:.1f},0 Z" class="lm-tc"/><line x1="0" y1="0" x2="0" y2="{s_*.45:.1f}" class="lm-tk"/></g>'
            elif r<0.62: wild+=f'<path d="M{x-6:.0f},{y+2:.0f} L{x-4:.0f},{y-5:.0f} M{x-1:.0f},{y+2:.0f} L{x:.0f},{y-7:.0f} M{x+4:.0f},{y+2:.0f} L{x+5:.0f},{y-5:.0f}" class="lm-tuft"/>'
wallsvg=''
if getattr(H,'WALL_SEGS',None):
    gates=[XY(*g) for g in getattr(H,'GATES',[])]
    for seg in H.WALL_SEGS:
        pts=[XY(*p) for p in seg]
        for (ax,ay),(bx,by) in zip(pts,pts[1:]):
            Lr=math.hypot(bx-ax,by-ay); cuts=[0,1]
            for gx,gy in gates:
                t=((gx-ax)*(bx-ax)+(gy-ay)*(by-ay))/(Lr*Lr+1e-9); px,py=ax+(bx-ax)*t,ay+(by-ay)*t
                if 0<t<1 and math.hypot(px-gx,py-gy)<3: cuts+=[t-22/Lr,t+22/Lr]
            cuts=sorted(min(1,max(0,c)) for c in cuts)
            for i in range(0,len(cuts)-1,2):
                p0=(ax+(bx-ax)*cuts[i],ay+(by-ay)*cuts[i]); p1=(ax+(bx-ax)*cuts[i+1],ay+(by-ay)*cuts[i+1])
                wallsvg+=f'<line x1="{p0[0]:.0f}" y1="{p0[1]:.0f}" x2="{p1[0]:.0f}" y2="{p1[1]:.0f}" class="lm-cwall"/><line x1="{p0[0]:.0f}" y1="{p0[1]:.0f}" x2="{p1[0]:.0f}" y2="{p1[1]:.0f}" class="lm-cwall2"/>'
            n=int(Lr/150)
            for i in range(1,n+1):
                t=i/(n+1); tx_,ty_=ax+(bx-ax)*t,ay+(by-ay)*t
                if all(math.hypot(tx_-gx,ty_-gy)>40 for gx,gy in gates): wallsvg+=f'<rect x="{tx_-7:.0f}" y="{ty_-7:.0f}" width="14" height="14" class="lm-towr"/>'
        for cx_,cy_ in pts: wallsvg+=f'<rect x="{cx_-9:.0f}" y="{cy_-9:.0f}" width="18" height="18" class="lm-towr"/>'
    for gx,gy in gates: wallsvg+=f'<rect x="{gx-26:.0f}" y="{gy-8:.0f}" width="9" height="16" class="lm-towr"/><rect x="{gx+17:.0f}" y="{gy-8:.0f}" width="9" height="16" class="lm-towr"/>'
TOWSVG=''
if TOWR:
    _ws=wallsvg; wallsvg=''
    X1,Y1,X2,Y2=TOWR; cx_=(X1+X2)/2
    hb=(X2-X1)*1.15
    wallsvg+=f'<path d="M{cx_-hb:.0f},{Y2+34:.0f} Q{cx_-hb*.4:.0f},{Y2-6:.0f} {cx_:.0f},{Y2-4:.0f} Q{cx_+hb*.4:.0f},{Y2-6:.0f} {cx_+hb:.0f},{Y2+34:.0f}" fill="#d6c492" stroke="#2c2117" stroke-width="1.8"/>'
    wallsvg+=f'<rect x="{X1:.0f}" y="{Y1:.0f}" width="{X2-X1:.0f}" height="{Y2-Y1:.0f}" fill="#cdbd9a" stroke="#2c2117" stroke-width="3"/>'
    mw=(X2-X1)/7
    for i in range(4): wallsvg+=f'<rect x="{X1+i*2*mw:.0f}" y="{Y1-12:.0f}" width="{mw:.0f}" height="12" fill="#cdbd9a" stroke="#2c2117" stroke-width="2"/>'
    wallsvg+=f'<line x1="{cx_:.0f}" y1="{Y1-12:.0f}" x2="{cx_:.0f}" y2="{Y1-46:.0f}" class="lm-ink2"/><path d="M{cx_+1:.0f},{Y1-46:.0f} L{cx_+24:.0f},{Y1-40:.0f} L{cx_+1:.0f},{Y1-33:.0f} Z" fill="#2c2117"/>'
    fl=getattr(H,'TOWER_FLOORS',[])
    for yv in fl:
        yy=XY(0,yv)[1]; wallsvg+=f'<line x1="{X1:.0f}" y1="{yy:.0f}" x2="{X2:.0f}" y2="{yy:.0f}" stroke="#2c2117" stroke-width="1.6"/>'
    wallsvg+=f'<path d="M{cx_-14:.0f},{Y2:.0f} L{cx_-14:.0f},{Y2-22:.0f} Q{cx_:.0f},{Y2-34:.0f} {cx_+14:.0f},{Y2-22:.0f} L{cx_+14:.0f},{Y2:.0f} Z" fill="#2c2117"/>'
    TOWSVG=wallsvg; wallsvg=_ws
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
SNB=[]
# ---- roads, one piece per stretch between two places, shown once you have walked it
_DONE=set()
for name,seq,kind in H.ROADS:
    # nearest real place backwards/forwards for each node
    pl=[k if k in H.PLACES else None for k in seq]
    for i in range(len(seq)-1):
        a=next((pl[j] for j in range(i,-1,-1) if pl[j]),None); b=next((pl[j] for j in range(i+1,len(seq)) if pl[j]),None)
        if getattr(H,'DEDUP_STRETCH',False):
            _key=(frozenset((seq[i],seq[i+1])),frozenset((a,b)),kind)
            if _key in _DONE: continue
            _DONE.add(_key)
        (ax,ay),(bx,by)=PXY(seq[i]),PXY(seq[i+1])
        if kind in ('path','sail'):
            r=random.Random(name+str(i)+seq[i]); nx,ny=-(by-ay),(bx-ax); Lh=math.hypot(nx,ny)+1e-6; off=r.uniform(-.12,.12)*Lh
            pts=[(ax+(bx-ax)*t+nx/Lh*math.sin(t*math.pi)*off, ay+(by-ay)*t+ny/Lh*math.sin(t*math.pi)*off) for t in [q/8 for q in range(9)]]
            pd=lambda pp:'M'+' L'.join(f'{px:.1f},{py:.1f}' for px,py in pp)
            tc='lm-sail' if kind=='sail' else 'lm-trail'
            m=f'<path d="{pd(pts)}" class="{tc}"/>'; ma=f'<path d="{pd(pts[:4])}" class="{tc} lm-stub"/>'; mb=f'<path d="{pd(pts[::-1][:4])}" class="{tc} lm-stub"/>'
            items.append({'k':'t','z':3,'s':[],'a':secs.get(a,[]),'b':secs.get(b,[]),'m':m,'ma':ma,'mb':mb}); continue
        def ln(p,q,c): return f'<line x1="{p[0]:.0f}" y1="{p[1]:.0f}" x2="{q[0]:.0f}" y2="{q[1]:.0f}" class="{c}"/>'
        q1=(ax+(bx-ax)*.35,ay+(by-ay)*.35); q2=(bx+(ax-bx)*.35,by+(ay-by)*.35)
        if kind in ('lane','door','jetty','sewer','stair','raft','bore','pass'):
            cls={'raft':[(2,'lm-raft')],'bore':[(1,'lm-bore'),(2,'lm-bore2')],'pass':[(2,'lm-pass')],'lane':[(1,'lm-lwall'),(2,'lm-lane')],'door':[(2,'lm-door')],'jetty':[(1,'lm-jetty'),(2,'lm-jetty2')],'sewer':[(1,'lm-sew'),(2,'lm-sew2')],'stair':[(2,'lm-stair')]}[kind]
            for z,c in cls:
                it={'k':'t','z':z,'s':[],'a':secs.get(a,[]),'b':secs.get(b,[]),'m':ln((ax,ay),(bx,by),c)}
                if kind not in ('door','stair','raft'): it.update({'ma':ln((ax,ay),q1,c+' lm-stub'),'mb':ln((bx,by),q2,c+' lm-stub')})
                items.append(it)
            continue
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
        _w=len(name)*9.5/2+6; _ca,_sa=abs(math.cos(math.radians(ang))),abs(math.sin(math.radians(ang)))
        SNB.append((mx-_w*_ca-8,my-_w*_sa-8,mx+_w*_ca+8,my+_w*_sa+8))
# ---- places
def bld(x,y,kind):
    x=round(x); y=round(y)
    if kind in ('cross','road','sign'): 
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
    return extra_bld(x,y,kind)
def house(x,y,w,h,fill='#e6d3a5',roof='#d8c398'):
    return f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w}" height="{h}" class="lm-bigb" fill="{fill}" style="fill:{fill}"/><path d="M{x-w/2-3:.0f},{y-h/2:.0f} L{x:.0f},{y-h/2-11:.0f} L{x+w/2+3:.0f},{y-h/2:.0f}" class="lm-ink2" fill="{roof}"/><rect x="{x-3:.0f}" y="{y+h/2-9:.0f}" width="6" height="9" class="lm-inkf"/>'
def extra_bld(x,y,kind):
    if kind in ('gate','alley','barrel_','none'): return ''
    I_='class="lm-ink"'; I2='class="lm-ink2"'
    if kind=='sunrise': return f'<path d="M{x-10},{y+3} A10,10 0 0 1 {x+10},{y+3} Z" fill="#e9c46a" {I_}/>'+''.join(f'<line x1="{x+math.cos(a)*13:.0f}" y1="{y+3-math.sin(a)*13:.0f}" x2="{x+math.cos(a)*18:.0f}" y2="{y+3-math.sin(a)*18:.0f}" {I_}/>' for a in [i*math.pi/6 for i in range(1,6)])+f'<line x1="{x-14}" y1="{y+3}" x2="{x+14}" y2="{y+3}" {I_}/>'
    if kind=='shore': return f'<path d="M{x-8},{y+4} q2,-5 4,0 M{x+1},{y-2} q2,-5 4,0" {I2} fill="none"/>'
    if kind=='boat': return f'<path d="M{x-20},{y+2} L{x+20},{y+2} L{x+13},{y+11} L{x-14},{y+11} Z" fill="#b98e55" {I2}/><line x1="{x}" y1="{y+2}" x2="{x}" y2="{y-24}" {I2}/><path d="M{x+1},{y-23} L{x+16},{y-2} L{x+1},{y} Z" fill="#efe3c6" {I_}/><path d="M{x-28},{y+14} q5,-4 10,0 t10,0" {I_}/>'
    if kind=='chest': return f'<rect x="{x-11}" y="{y-6}" width="22" height="13" fill="#a58c63" {I2}/><path d="M{x-11},{y-6} Q{x},{y-15} {x+11},{y-6}" fill="#b98e55" {I2}/><rect x="{x-2}" y="{y-4}" width="4" height="5" fill="#d8b44a" {I_}/><path d="M{x+16},{y+10} L{x+34},{y+10} L{x+30},{y+16} L{x+19},{y+16} Z" fill="#b98e55" {I_}/>'
    if kind=='crab': return f'<ellipse cx="{x}" cy="{y}" rx="13" ry="8" fill="#c9726b" {I2}/>'+''.join(f'<path d="M{x+sg*10},{y+3} l{sg*9},6" {I_}/><path d="M{x+sg*12},{y-1} l{sg*9},2" {I_}/>' for sg in (-1,1))+f'<path d="M{x-9},{y-6} q-6,-10 2,-12 q-1,6 3,7" fill="#c9726b" {I_}/><path d="M{x+9},{y-6} q6,-10 -2,-12 q1,6 -3,7" fill="#c9726b" {I_}/>'
    if kind=='quick': return f'<ellipse cx="{x}" cy="{y}" rx="18" ry="9" fill="#d9c08a" stroke="#2c2117" stroke-width="1.4" stroke-dasharray="3 2"/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="1" fill="#6b5a3a"/>' for dx,dy in [(-9,-2),(-3,3),(4,-3),(9,2),(0,0),(-6,4),(7,5)])
    if kind=='ruin': return f'<path d="M{x-13},{y+9} L{x-13},{y-6} L{x-6},{y-10} L{x-2},{y-6} L{x+3},{y-9} L{x+13},{y-5} L{x+13},{y+9} Z" fill="#e6e0d0" {I2}/><rect x="{x-3}" y="{y}" width="6" height="9" class="lm-inkf"/><path d="M{x-10},{y-2} l4,0 M{x+6},{y+1} l4,0" {I_}/>'
    if kind=='bigtree': return f'<path d="M{x-15},{y+2} A9,9 0 0 1 {x-10},{y-17} A11,11 0 0 1 {x+9},{y-19} A9,9 0 0 1 {x+15},{y+2} Z" fill="#a9ad6e" {I2}/><path d="M{x-2},{y+2} L{x-3},{y+12} M{x+2},{y+2} L{x+3},{y+12}" {I2}/>'
    if kind=='platform': return extra_bld(x,y,'bigtree')+f'<rect x="{x-12}" y="{y-12}" width="24" height="5" fill="#b98e55" {I2}/><path d="M{x+9},{y-7} q3,10 0,19" {I_}/>'
    if kind=='skull': return f'<circle cx="{x}" cy="{y-2}" r="7" fill="#f3efe4" {I2}/><circle cx="{x-2.5}" cy="{y-3}" r="1.6" class="lm-inkf"/><circle cx="{x+2.5}" cy="{y-3}" r="1.6" class="lm-inkf"/><path d="M{x-4},{y+5} l8,0 M{x-11},{y+9} l22,-4 M{x-11},{y+5} l22,4" {I_}/>'
    if kind=='fly': return f'<line x1="{x}" y1="{y-10}" x2="{x}" y2="{y+10}" stroke="#2c2117" stroke-width="2.4"/>'+''.join(f'<ellipse cx="{x+sg*9}" cy="{y+dy}" rx="9" ry="3.6" fill="#cfe0dc" {I_}/>' for sg in (-1,1) for dy in (-5,1))
    if kind=='fungus': return f'<rect x="{x-14}" y="{y+2}" width="28" height="7" rx="3" fill="#a58c63" {I2}/>'+''.join(f'<path d="M{x+dx-5},{y+2} Q{x+dx},{y-8} {x+dx+5},{y+2} Z" fill="#d9b36a" {I_}/>' for dx in (-7,1,8))
    if kind=='crystal': return f'<circle cx="{x}" cy="{y}" r="18" fill="#e3e8c8" stroke="#2c2117" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M{x},{y-12} L{x+7},{y-3} L{x+4},{y+9} L{x-4},{y+9} L{x-7},{y-3} Z" fill="#7fb07a" {I2}/><path d="M{x},{y-12} L{x},{y+9} M{x-7},{y-3} L{x+7},{y-3}" {I_}/>'
    if kind=='village': return f'<circle cx="{x}" cy="{y}" r="24" fill="#e2d6a6" stroke="#2c2117" stroke-width="1.2" stroke-dasharray="4 3"/>'+''.join(extra_bld(x+math.cos(a)*17,y+math.sin(a)*13,'hutr') for a in [i*math.pi/3 for i in range(6)])+f'<path d="M{x-4},{y+4} l4,-9 l4,9 z" fill="#d98b2b" {I_}/><line x1="{x+8}" y1="{y-6}" x2="{x+8}" y2="{y+6}" {I2}/>'
    if kind=='hutr': return f'<circle cx="{x:.0f}" cy="{y:.0f}" r="5" fill="#c9ad7a" {I_}/><circle cx="{x:.0f}" cy="{y:.0f}" r="1.5" class="lm-inkf"/>'
    if kind=='log': return f'<rect x="{x-16}" y="{y-5}" width="32" height="11" rx="5" fill="#b98e55" {I2}/><ellipse cx="{x+16}" cy="{y}" rx="3.5" ry="5.5" class="lm-inkf"/><path d="M{x-10},{y-1} l14,0 M{x-6},{y+3} l12,0" {I_}/>'
    if kind=='beast': return f'<path d="M{x-14},{y+6} Q{x-12},{y-8} {x},{y-8} Q{x+10},{y-9} {x+15},{y-2} L{x+19},{y-5} L{x+17},{y+2} Q{x+10},{y+8} {x},{y+7} Z" fill="#b5a27a" {I2}/><circle cx="{x+11}" cy="{y-3}" r="1.3" class="lm-inkf"/><path d="M{x-14},{y+6} q-6,2 -9,-3" {I_}/><path d="M{x-6},{y+7} l-2,5 M{x+5},{y+7} l1,5" {I_}/>'
    if kind=='hole': return f'<ellipse cx="{x}" cy="{y+3}" rx="11" ry="6" class="lm-inkf"/><path d="M{x-16},{y+3} Q{x-12},{y-10} {x},{y-10} Q{x+12},{y-10} {x+16},{y+3}" fill="none" {I2}/><path d="M{x+14},{y+8} q6,4 12,-1 q-4,6 -9,5" fill="none" stroke="#2c2117" stroke-width="1.6"/>'
    if kind=='slide': return ''.join(f'<path d="M{x+dx-5},{y+dy+3} L{x+dx-3},{y+dy-3} L{x+dx+3},{y+dy-4} L{x+dx+5},{y+dy+3} Z" fill="#b6a583" {I_}/>' for dx,dy in [(-12,-4),(-3,2),(7,-2),(12,5),(-8,7),(2,-8)])
    if kind=='boulder': return f'<path d="M{x-14},{y+9} Q{x-15},{y-8} {x-2},{y-11} Q{x+13},{y-11} {x+14},{y+9} Z" fill="#cdbb98" {I2}/><path d="M{x-8},{y-2} l5,0 m2,0 l6,0 M{x-7},{y+3} l12,0" {I_}/>'
    if kind=='pond': return f'<path d="M{x-24},{y} Q{x-22},{y-14} {x-2},{y-13} Q{x+22},{y-15} {x+24},{y} Q{x+20},{y+13} {x},{y+12} Q{x-20},{y+14} {x-24},{y} Z" fill="#a9bdb9" {I2}/><path d="M{x-12},{y-2} q4,-4 8,0 t8,0" {I_}/>'+extra_bld(x+18,y+16,'casket')
    if kind=='casket': return f'<rect x="{x-6}" y="{y-4}" width="12" height="8" fill="#b98e55" {I_}/>'
    if kind=='pondsm': return f'<ellipse cx="{x}" cy="{y}" rx="13" ry="8" fill="#a9bdb9" {I2}/><path d="M{x-14},{y-12} l6,0 m-6,4 l9,0" stroke="#efe3c6" stroke-width="2"/><path d="M{x-15},{y-14} l12,0 0,8 -12,0 z" fill="none" stroke="#2c2117" stroke-width=".8"/>'
    if kind=='pig': return f'<ellipse cx="{x}" cy="{y}" rx="11" ry="7" fill="#e0b4a6" {I2}/><circle cx="{x+11}" cy="{y-2}" r="4" fill="#e0b4a6" {I_}/><path d="M{x-6},{y+6} l0,5 M{x+5},{y+6} l0,5 M{x-11},{y-1} q-4,-3 -2,-6" {I_}/>'
    if kind in ('raft','raftm'): return f'<g transform="rotate(-35 {x} {y})">'+''.join(f'<rect x="{x-12+i*5}" y="{y-9}" width="5" height="18" fill="#b98e55" {I_}/>' for i in range(5))+f'<line x1="{x-14}" y1="{y-4}" x2="{x+14}" y2="{y-4}" {I_}/><line x1="{x-14}" y1="{y+4}" x2="{x+14}" y2="{y+4}" {I_}/></g>'
    if kind=='croc': return f'<path d="M{x-20},{y} Q{x-6},{y-7} {x+8},{y-4} L{x+20},{y-6} L{x+20},{y-1} L{x+9},{y} L{x+20},{y+2} L{x+19},{y+5} Q{x},{y+6} {x-20},{y} Z" fill="#8a9a6a" {I2}/><circle cx="{x+7}" cy="{y-5}" r="1.5" class="lm-inkf"/>'+''.join(f'<path d="M{x-12+i*5},{y-4} l2,-3 l2,3" {I_}/>' for i in range(4))
    if kind=='hutsmine': return ''.join(extra_bld(x+dx,y+dy,'mudhut') for dx,dy in [(-14,-10),(6,-14),(18,2),(-4,6)])+f'<path d="M{x-60},{y+24} Q{x-52},{y-2} {x-34},{y-6} Q{x-22},{y-4} {x-14},{y+24} Z" fill="#c8b68c" {I2}/><rect x="{x-44}" y="{y+6}" width="16" height="18" class="lm-inkf"/><path d="M{x-47},{y+6} L{x-25},{y+6} M{x-46},{y+6} L{x-46},{y+24} M{x-26},{y+6} L{x-26},{y+24}" stroke="#b98e55" stroke-width="2.4"/>'
    if kind=='mudhut': return f'<path d="M{x-8},{y+6} L{x-8},{y-2} Q{x},{y-11} {x+8},{y-2} L{x+8},{y+6} Z" fill="#b99d70" {I2}/><rect x="{x-2}" y="{y}" width="4" height="6" class="lm-inkf"/>'
    if kind=='rocks': return ''.join(f'<path d="M{x+dx-5},{y+dy+3} Q{x+dx-5},{y+dy-4} {x+dx},{y+dy-4} Q{x+dx+5},{y+dy-4} {x+dx+5},{y+dy+3} Z" fill="#b6a583" {I_}/>' for dx,dy in [(-9,-4),(3,-7),(8,4),(-3,6)])
    if kind=='whirl': return ''.join(f'<path d="M{x+r_},{y} A{r_},{r_*0.7} 0 1 1 {x},{y-r_*0.7}" fill="none" stroke="#2c4a52" stroke-width="1.6"/>' for r_ in (5,10,15))
    if kind=='bush': return f'<path d="M{x-13},{y+4} A7,7 0 0 1 {x-7},{y-9} A8,8 0 0 1 {x+7},{y-9} A7,7 0 0 1 {x+13},{y+4} Z" fill="#9aa86a" {I2}/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="2.4" fill="#b3261e" {I_}/>' for dx,dy in [(-6,-3),(3,-5),(7,1),(-1,1)])
    if kind=='sack': return extra_bld(x,y,'bigtree')+f'<line x1="{x+8}" y1="{y-8}" x2="{x+8}" y2="{y+2}" {I_}/><path d="M{x+4},{y+2} Q{x+8},{y-1} {x+12},{y+2} L{x+13},{y+10} L{x+3},{y+10} Z" fill="#d8c398" {I_}/>'
    if kind=='gull': return f'<path d="M{x-10},{y+4} Q{x-8},{y-4} {x},{y-3} Q{x+8},{y-4} {x+10},{y+4} Z" fill="#cdbb98" {I_}/><path d="M{x-6},{y-4} q3,-4 6,-1 q3,-3 7,0" fill="#f3efe4" {I_}/>'
    if kind=='sulph': return f'<path d="M{x-20},{y} Q{x-18},{y-11} {x},{y-11} Q{x+19},{y-11} {x+20},{y} Q{x+18},{y+10} {x},{y+10} Q{x-18},{y+10} {x-20},{y} Z" fill="#e3d36a" {I2}/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="2.2" fill="none" {I_}/>' for dx,dy in [(-8,-2),(2,3),(9,-4)])+f'<ellipse cx="{x+24}" cy="{y+12}" rx="5" ry="4" fill="#f0e4b0" {I_}/><ellipse cx="{x+31}" cy="{y+12}" rx="5" ry="4" fill="#f0e4b0" {I_}/>'
    if kind=='stones': return ''.join(f'<ellipse cx="{x+math.cos(a)*14:.0f}" cy="{y+math.sin(a)*9:.0f}" rx="3.4" ry="2.6" fill="#cdbb98" {I_}/>' for a in [i*math.pi/4 for i in range(8)])+f'<circle cx="{x}" cy="{y}" r="2" fill="#d8b44a" {I_}/>'
    if kind=='shaman': return f'<circle cx="{x}" cy="{y-8}" r="4" fill="#2c2117"/><path d="M{x-6},{y+9} L{x},{y-4} L{x+6},{y+9} Z" fill="#2c2117"/><path d="M{x-3},{y-12} l-3,-7 M{x},{y-12} l0,-8 M{x+3},{y-12} l3,-7" stroke="#b3261e" stroke-width="1.6"/><line x1="{x+10}" y1="{y-14}" x2="{x+10}" y2="{y+10}" {I2}/><path d="M{x+10},{y-14} l5,3 l-5,2" fill="#d98b2b" {I_}/>'
    if kind=='arch': return f'<path d="M{x-16},{y+8} L{x-16},{y} Q{x},{y-14} {x+16},{y} L{x+16},{y+8} L{x+11},{y+8} L{x+11},{y+2} Q{x},{y-7} {x-11},{y+2} L{x-11},{y+8} Z" fill="#cdbb98" {I2}/>'
    if kind=='tiger': return extra_bld(x,y,'beast')+f'<path d="M{x-6},{y-6} l2,10 M{x+1},{y-7} l1,12 M{x+7},{y-6} l-1,10" {I_}/>'+extra_bld(x+22,y,'person')
    if kind=='copse': return ''.join(f'<path d="M{x+dx-8},{y+dy} A5,5 0 0 1 {x+dx-4},{y+dy-9} A6,6 0 0 1 {x+dx+5},{y+dy-10} A5,5 0 0 1 {x+dx+8},{y+dy} Z" fill="#a9ad6e" {I_}/>' for dx,dy in [(-12,0),(0,-6),(12,1),(-3,8),(8,10)])
    if kind=='fortbattle': return f'<rect x="{x-30}" y="{y+8}" width="60" height="34" fill="#d6c7a2" {I2}/>'+''.join(f'<rect x="{x-30+i*12}" y="{y+2}" width="7" height="6" fill="#d6c7a2" {I_}/>' for i in range(6))+f'<rect x="{x-38}" y="{y}" width="14" height="44" fill="#cdbd9a" {I2}/><rect x="{x+24}" y="{y}" width="14" height="44" fill="#cdbd9a" {I2}/><path d="M{x-7},{y+42} L{x-7},{y+28} Q{x},{y+21} {x+7},{y+28} L{x+7},{y+42} Z" class="lm-inkf"/><line x1="{x+31}" y1="{y}" x2="{x+31}" y2="{y-22}" {I2}/><path d="M{x+31},{y-22} l16,4 l-16,4 z" fill="#efe3c6" {I_}/><path d="M{x+31},{y-18} l16,0" stroke="#b3261e" stroke-width="2"/>'+''.join(f'<path d="M{x+dx},{y-10} l6,-6 M{x+dx+6},{y-10} l-6,-6" {I_}/>' for dx in (-26,-14,-2))
    if kind=='shaft': return f'<rect x="{x-11}" y="{y-11}" width="22" height="22" fill="#4a4036" {I2}/><path d="M{x-5},{y-11} L{x-5},{y+11} M{x+5},{y-11} L{x+5},{y+11}" stroke="#b98e55" stroke-width="1.8"/>'+''.join(f'<line x1="{x-5}" y1="{y-8+i*5}" x2="{x+5}" y2="{y-8+i*5}" stroke="#b98e55" stroke-width="1.4"/>' for i in range(4))
    if kind=='cart': return f'<path d="M{x-12},{y-6} L{x+12},{y-6} L{x+9},{y+4} L{x-9},{y+4} Z" fill="#b98e55" {I2}/><circle cx="{x-6}" cy="{y+6}" r="3.5" fill="#efe3c6" {I_}/><circle cx="{x+6}" cy="{y+6}" r="3.5" fill="#efe3c6" {I_}/><circle cx="{x+16}" cy="{y-12}" r="5" class="lm-inkf"/>'
    if kind=='chamber': return f'<path d="M{x-28},{y} Q{x-26},{y-20} {x-2},{y-19} Q{x+24},{y-22} {x+28},{y-2} Q{x+28},{y+18} {x+4},{y+19} Q{x-24},{y+21} {x-28},{y} Z" class="lm-room"/>'+''.join(f'<circle cx="{x-12+i*6}" cy="{y+6}" r="2.2" class="lm-inkf"/>' for i in range(5))+f'<path d="M{x-14},{y+6} L{x+14},{y+6}" stroke="#2c2117" stroke-width=".8" stroke-dasharray="1 1.5"/>'
    if kind=='court': return f'<rect x="{x-40}" y="{y-20}" width="80" height="40" fill="#e9dcb8" stroke="#2c2117" stroke-width="2" stroke-dasharray="4 3"/><circle cx="{x}" cy="{y}" r="5" fill="#cdbb90" {I_}/>'
    if kind in ('hbed','hfire','hbooks','htable','hkitchen','hpantry','hmirror','hlab','hstore','hcells','htort','haltar','hplants','hhay','hdogs','hdark','hhall','hrooms','hfood','hcrate','hdress','hbox','hsheet','hwin','hcage'):
        w,h=(76,54) if kind in ('htable','haltar','hhall') else (58,40)
        fill={'hdark':'#5a4e40'}.get(kind)
        sh=f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w}" height="{h}" class="lm-room"'+(f' style="fill:{fill}"' if fill else '')+'/>'
        W_='#b98e55'; P_='#e6d3a5'
        bedf=lambda bx,by: f'<rect x="{bx-9}" y="{by-12}" width="18" height="24" fill="{P_}" {I2}/><rect x="{bx-7}" y="{by-10}" width="14" height="6" fill="#f3efe4" {I_}/><path d="M{bx-9},{by-1} l18,0" {I_}/>'
        det={'hbed':bedf(x-14,y)+f'<rect x="{x+8}" y="{y-14}" width="12" height="8" fill="{W_}" {I_}/><path d="M{x+6},{y+15} l18,0" stroke="#b3261e" stroke-width="2.2"/>',
             'hfire':f'<rect x="{x-12}" y="{y-20}" width="24" height="8" fill="#a58c63" {I2}/><path d="M{x-5},{y-13} q5,-9 10,0 z" fill="#d98b2b" {I_}/><rect x="{x-20}" y="{y+2}" width="10" height="10" rx="2" fill="{W_}" {I_}/><rect x="{x+10}" y="{y+2}" width="10" height="10" rx="2" fill="{W_}" {I_}/><circle cx="{x}" cy="{y+8}" r="5" fill="#cfd9d6" {I_}/>',
             'hbooks':''.join(f'<rect x="{x-24+i*8}" y="{y-19}" width="6" height="9" fill="{c}" {I_}/>' for i,c in enumerate(['#8a3b2e','#3f5f7a','#6b5a3a','#8a3b2e','#4f6b3a','#6b5a3a','#3f5f7a']))+f'<rect x="{x-10}" y="{y+2}" width="20" height="10" fill="{W_}" {I2}/><circle cx="{x}" cy="{y-2}" r="2" fill="#d8b44a"/>',
             'htable':f'<rect x="{x-24}" y="{y-7}" width="48" height="14" fill="{W_}" {I2}/>'+''.join(f'<rect x="{x-20+i*14}" y="{y+sg*12-3}" width="7" height="6" fill="{P_}" {I_}/>' for i in range(4) for sg in (-1,1))+f'<path d="M{x-36},{y-25} l72,0" stroke="#8a3b2e" stroke-width="3"/>',
             'hkitchen':f'<rect x="{x-24}" y="{y-17}" width="16" height="12" fill="#6b5a3a" {I2}/><circle cx="{x-20}" cy="{y-11}" r="2.5" fill="none" stroke="#efe3c6"/><circle cx="{x-12}" cy="{y-11}" r="2.5" fill="none" stroke="#efe3c6"/><rect x="{x-4}" y="{y-17}" width="14" height="8" fill="#cfd9d6" {I_}/><rect x="{x-8}" y="{y+2}" width="18" height="12" fill="{W_}" {I_}/>',
             'hpantry':''.join(f'<path d="M{x-22},{y-12+i*10} l44,0" {I2}/>' for i in range(3))+''.join(f'<rect x="{x-18+i*9}" y="{y-20+(i%3)*10}" width="5" height="7" fill="#b98e55" {I_}/>' for i in range(5)),
             'hmirror':f'<rect x="{x-5}" y="{y-19}" width="10" height="38" fill="#cfd9d6" {I2}/><path d="M{x-3},{y-15} l3,6" stroke="#f3f7f6" stroke-width="1.4"/><rect x="{x+10}" y="{y-6}" width="14" height="12" fill="{W_}" {I_}/>',
             'hlab':''.join(f'<path d="M{x-16+i*10},{y+8} l3,-9 l0,-5 l3,0 l0,5 l3,9 z" fill="{c}" {I_}/>' for i,c in enumerate(['#9fc29a','#c9726b','#efe3c6','#e9c46a']))+f'<path d="M{x-22},{y+10} l44,0" {I2}/>',
             'hstore':''.join(f'<rect x="{x-20+i*12}" y="{y-6}" width="10" height="12" fill="{W_}" {I_}/>' for i in range(4)),
             'hcells':''.join(f'<line x1="{x-26+i*4.5:.1f}" y1="{y-4}" x2="{x-26+i*4.5:.1f}" y2="{y+18}" {I_}/>' for i in range(13))+''.join(f'<path d="M{x-29+i*14.5:.1f},{y-4} l0,22" {I2}/>' for i in range(5))+f'<path d="M{x-29},{y-4} l58,0" {I2}/>',
             'htort':f'<rect x="{x-14}" y="{y-6}" width="26" height="11" fill="{W_}" {I_}/><circle cx="{x-14}" cy="{y-1}" r="5" fill="none" {I_}/><circle cx="{x+12}" cy="{y-1}" r="5" fill="none" {I_}/><rect x="{x-26}" y="{y-16}" width="8" height="12" fill="none" {I2}/><rect x="{x+18}" y="{y-16}" width="8" height="16" fill="none" {I2}/>',
             'haltar':f'<rect x="{x-14}" y="{y-6}" width="28" height="12" fill="#3c3128" {I2}/><path d="M{x-8},{y+16} q8,-14 16,0 z" fill="#d98b2b" {I_}/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="3" fill="#efe3c6" {I_}/>' for dx,dy in [(-30,-18),(30,-18),(-30,18),(30,18)]),
             'hplants':bedf(x-14,y)+''.join(f'<circle cx="{x+6+i*7}" cy="{y-12+(i%2)*6}" r="4" fill="#7f9a5a" {I_}/>' for i in range(3))+f'<circle cx="{x+14}" cy="{y+10}" r="4.5" fill="#7f9a5a" {I_}/>',
             'hhay':f'<path d="M{x-20},{y+10} Q{x-14},{y-10} {x},{y-12} Q{x+16},{y-10} {x+20},{y+10} Z" fill="#d9c08a" {I_}/>'+''.join(f'<path d="M{x-12+i*6},{y+6} l3,-9" stroke="#a58c63" stroke-width="1"/>' for i in range(5)),
             'hdogs':''.join(f'<path d="M{x-18+i*13},{y+8} q2,-8 9,-8 q6,0 6,6 l-4,0 l0,6 z" fill="#8a6a3f" {I_}/>' for i in range(3))+f'<ellipse cx="{x}" cy="{y-11}" rx="8" ry="3" fill="#cfd9d6" {I_}/>',
             'hdark':'',
             'hhall':f'<rect x="{x+10}" y="{y-24}" width="24" height="44" fill="{P_}" {I2}/>'+''.join(f'<path d="M{x+10},{y-20+i*5} l24,0" {I_}/>' for i in range(8))+''.join(f'<rect x="{x-32+i*7}" y="{y-14}" width="5" height="8" fill="#8a6a3f" {I_}/>' for i in range(4))+f'<rect x="{x-30}" y="{y+6}" width="26" height="10" fill="{W_}" {I_}/>',
             'hrooms':f'<path d="M{x},{y-20} l0,40" {I2}/>',
             'hfood':''.join(f'<path d="M{x-22},{y-10+i*10} l44,0" {I2}/>' for i in range(3))+''.join(f'<circle cx="{x-16+i*8}" cy="{y-14+(i%3)*10}" r="3" fill="{c}" {I_}/>' for i,c in enumerate(['#d8b44a','#c9726b','#e6d3a5','#9fc29a','#8a3b2e'])),
             'hcrate':f'<rect x="{x-8}" y="{y-6}" width="16" height="12" fill="#6b5a3a" {I_}/><rect x="{x-20}" y="{y-5}" width="9" height="10" fill="{W_}" {I_}/><rect x="{x+11}" y="{y-5}" width="9" height="10" fill="{W_}" {I_}/>',
             'hdress':''.join(f'<path d="M{x-22+i*9},{y-18} l0,4 l-4,14 l8,0 l-4,-14" fill="#f3efe4" {I_}/>' for i in range(6))+''.join(f'<circle cx="{x-20+i*10}" cy="{y+11}" r="3.5" fill="#a58c63" {I_}/>' for i in range(5)),
             'hbox':f'<rect x="{x-10}" y="{y-4}" width="20" height="10" fill="{W_}" {I2}/><path d="M{x-10},{y-4} l3,-4 l14,0 l3,4" fill="#c9ad7a" {I_}/>',
             'hsheet':''.join(f'<path d="M{x-24+i*17},{y+12} q2,-22 8,-22 q6,0 8,22 z" fill="#f3efe4" {I_}/>' for i in range(3)),
             'hwin':f'<rect x="{x-10}" y="{y-16}" width="20" height="26" fill="#cfd9d6" {I2}/>'+''.join(f'<line x1="{x-6+i*4}" y1="{y-16}" x2="{x-6+i*4}" y2="{y+10}" {I_}/>' for i in range(4)),
             'hcage':f'<rect x="{x-20}" y="{y-14}" width="12" height="20" fill="none" {I2}/><rect x="{x+6}" y="{y-6}" width="14" height="12" fill="none" {I2}/>'+''.join(f'<line x1="{x-20+i*4}" y1="{y-14}" x2="{x-20+i*4}" y2="{y+6}" {I_}/>' for i in range(4))}[kind]
        return sh+det
    if kind in ('cellx','doorx','tortx','storex','labx','jailx'):
        sh=f'<rect x="{x-24}" y="{y-16}" width="48" height="32" class="lm-room"/>' if kind!='doorx' else ''
        det={'cellx':''.join(f'<line x1="{x-14+i*5}" y1="{y-10}" x2="{x-14+i*5}" y2="{y+10}" {I2}/>' for i in range(4))+f'<circle cx="{x+10}" cy="{y-2}" r="3" fill="#2c2117"/>',
             'doorx':f'<rect x="{x-8}" y="{y-12}" width="16" height="24" fill="#b98e55" {I2}/><circle cx="{x+4}" cy="{y}" r="1.6" class="lm-inkf"/><path d="M{x-8},{y-4} l16,0 M{x-8},{y+4} l16,0" {I_}/>',
             'tortx':f'<rect x="{x-16}" y="{y-6}" width="22" height="9" fill="#b98e55" {I_}/><circle cx="{x-16}" cy="{y-2}" r="4" fill="none" {I_}/><circle cx="{x+6}" cy="{y-2}" r="4" fill="none" {I_}/><path d="M{x+12},{y+6} l8,-6 M{x+12},{y+8} l9,-4" stroke="#b3261e" stroke-width="1.6"/>',
             'storex':''.join(f'<ellipse cx="{x-12+i*10}" cy="{y}" rx="4.5" ry="6" fill="#b98e55" {I_}/>' for i in range(3)),
             'labx':''.join(f'<path d="M{x-14+i*10},{y+8} l3,-9 l0,-5 l3,0 l0,5 l3,9 z" fill="#cfe0dc" {I_}/>' for i in range(3)),
             'jailx':f'<rect x="{x-14}" y="{y-6}" width="20" height="10" fill="#e6d3a5" {I_}/><path d="M{x+10},{y-10} l8,0 M{x+12},{y-12} l0,4 M{x+16},{y-12} l0,4" {I2}/>'}[kind]
        return sh+det
    if kind=='battlem': return f'<rect x="{x-22}" y="{y-14}" width="44" height="28" fill="#cdbd9a" {I2}/>'+''.join(f'<rect x="{x-22+i*9}" y="{y-20}" width="6" height="6" fill="#cdbd9a" {I_}/>' for i in range(5))+f'<line x1="{x}" y1="{y-20}" x2="{x}" y2="{y-40}" {I2}/><path d="M{x},{y-40} l14,4 l-14,4 z" fill="#efe3c6" {I_}/><path d="M{x},{y-36} l14,0" stroke="#b3261e" stroke-width="2"/>'
    if kind=='jail': return house(x,y,34,22,'#cbb88f')+''.join(f'<line x1="{x-12+i*6}" y1="{y-6}" x2="{x-12+i*6}" y2="{y+2}" class="lm-ink2"/>' for i in range(5))
    if kind=='keyshop': return house(x,y,30,20)+f'<circle cx="{x+20}" cy="{y-8}" r="4" class="lm-ink2" fill="none"/><path d="M{x+24},{y-8} l10,0 m-3,0 l0,4 m-3,-4 l0,3" class="lm-ink2"/>'
    if kind=='redhouse': return house(x,y,30,24,'#c46a5a','#a4483a')
    if kind=='whitehouse': return house(x,y,30,24,'#f6f1e4','#d8c398')+f'<path d="M{x-4},{y+3} q4,-6 8,0 q-4,3 -8,0" class="lm-ink"/>'
    if kind=='shop': return house(x,y,30,20)+f'<path d="M{x-17},{y-2} L{x+17},{y-2} L{x+13},{y+3} L{x-13},{y+3} Z" fill="#b3261e" class="lm-ink"/>'
    if kind=='kennel': return house(x,y,30,24)+f'<rect x="{x+18}" y="{y+3}" width="12" height="9" fill="#c9ad7a" class="lm-ink"/><path d="M{x+16},{y+3} L{x+24},{y-3} L{x+32},{y+3}" class="lm-ink" fill="#a58c63"/>'
    if kind=='bighouse': return house(x,y,40,30)+f'<rect x="{x-5}" y="{y}" width="10" height="15" class="lm-inkf"/>'
    if kind=='barrel': return f'<ellipse cx="{x+18}" cy="{y}" rx="8" ry="10" fill="#b98e55" class="lm-ink2"/><line x1="{x+10}" y1="{y-4}" x2="{x+26}" y2="{y-4}" class="lm-ink"/><line x1="{x+10}" y1="{y+4}" x2="{x+26}" y2="{y+4}" class="lm-ink"/>'
    if kind=='square': return f'<rect x="{x-62}" y="{y-40}" width="124" height="80" rx="4" class="lm-plaza"/>'+''.join(f'<rect x="{x-56+i*16}" y="{y-36}" width="11" height="8" fill="#d9c08a" class="lm-ink"/><rect x="{x-56+i*16}" y="{y+28}" width="11" height="8" fill="#d9c08a" class="lm-ink"/>' for i in range(8))+f'<rect x="{x-9}" y="{y-6}" width="18" height="12" fill="#c9ad7a" class="lm-ink2"/><line x1="{x}" y1="{y-6}" x2="{x}" y2="{y-20}" class="lm-ink2"/><line x1="{x-9}" y1="{y-18}" x2="{x+9}" y2="{y-18}" class="lm-ink2"/>'
    if kind=='bridge': return f'<rect x="{x-14}" y="{y-26}" width="28" height="52" fill="#c9ad7a" class="lm-ink2"/>'+''.join(f'<line x1="{x-14}" y1="{y-22+i*6}" x2="{x+14}" y2="{y-22+i*6}" class="lm-ink"/>' for i in range(8))+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="3.5" fill="#f3efe4" class="lm-ink"/>' for dx,dy in [(-18,-24),(18,-24),(-18,24),(18,24)])
    if kind=='hut': return f'<rect x="{x-11}" y="{y-8}" width="22" height="16" fill="#b98e55" class="lm-ink2"/><path d="M{x-14},{y-8} L{x},{y-17} L{x+14},{y-8}" fill="#8a6a3f" class="lm-ink2"/><rect x="{x-3}" y="{y-1}" width="6" height="9" fill="#b3261e" class="lm-ink"/>'
    if kind=='lobster': return house(x+32,y+28,40,26)+f'<path d="M{x+52},{y+22} l9,0 l0,9 l-9,0" class="lm-ink"/><path d="M{x+56},{y+33} q-4,6 0,10 q4,-4 0,-10" fill="#b3261e" class="lm-ink"/>'
    if kind=='shipw': return f'<path d="M{x-44},{y-6} L{x+2},{y-6} L{x-6},{y+9} L{x-36},{y+9} Z" fill="#c9ad7a" class="lm-ink2"/><line x1="{x-28}" y1="{y-6}" x2="{x-28}" y2="{y-40}" class="lm-ink2"/><line x1="{x-12}" y1="{y-6}" x2="{x-12}" y2="{y-30}" class="lm-ink2"/><path d="M{x-29},{y-38} L{x-44},{y-16} L{x-29},{y-14} Z" fill="#efe3c6" class="lm-ink"/><path d="M{x-28},{y-40} l-10,3 l10,3 z" fill="#2c2117"/><circle cx="{x-34}" cy="{y-37}" r="1.4" fill="#efe3c6"/>'
    if kind=='anchor': return f'<circle cx="{x}" cy="{y-12}" r="4" class="lm-ink2" fill="none"/><line x1="{x}" y1="{y-8}" x2="{x}" y2="{y+12}" class="lm-ink2"/><line x1="{x-7}" y1="{y-3}" x2="{x+7}" y2="{y-3}" class="lm-ink2"/><path d="M{x-12},{y+4} Q{x-10},{y+14} {x},{y+13} Q{x+10},{y+14} {x+12},{y+4}" class="lm-ink2" fill="none"/>'
    if kind=='den': return f'<circle cx="{x}" cy="{y}" r="9" fill="#9fb0ad" stroke="#2c2117" stroke-width="1.6" stroke-dasharray="3 2"/>'
    if kind=='manhole': return f'<circle cx="{x}" cy="{y}" r="8" fill="#8f8a7a" class="lm-ink2"/><line x1="{x-6}" y1="{y}" x2="{x+6}" y2="{y}" class="lm-ink"/><line x1="{x}" y1="{y-6}" x2="{x}" y2="{y+6}" class="lm-ink"/>'
    if kind=='ironbridge': return f'<rect x="{x-30}" y="{y-34}" width="22" height="20" class="lm-bigb"/><rect x="{x+8}" y="{y-34}" width="22" height="20" class="lm-bigb"/><line x1="{x-8}" y1="{y-26}" x2="{x+8}" y2="{y-26}" stroke="#2c2117" stroke-width="5"/>'
    if kind=='barn': return house(x,y,40,24,'#c9a06a','#8a6a3f')+f'<path d="M{x-8},{y+12} L{x-8},{y} L{x+8},{y} L{x+8},{y+12} M{x-8},{y} L{x+8},{y+12} M{x+8},{y} L{x-8},{y+12}" class="lm-ink"/>'
    if kind=='garden': return f'<rect x="{x-24}" y="{y-26}" width="48" height="52" rx="6" fill="#d2d3a2" stroke="#2c2117" stroke-width="1.6"/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="6" fill="#9aa86a" class="lm-ink"/>' for dx,dy in [(-12,-14),(12,-14),(-12,14),(12,14)])+f'<circle cx="{x}" cy="{y}" r="5" fill="#e8d9a8" class="lm-ink"/>'
    if kind=='camp': return f'<path d="M{x-15},{y-2} A10,10 0 0 1 {x-5},{y-22} A11,11 0 0 1 {x+12},{y-20} A10,10 0 0 1 {x+15},{y-2} Z" class="lm-tc"/><line x1="{x}" y1="{y-2}" x2="{x}" y2="{y+10}" class="lm-tk"/><path d="M{x+20},{y+10} l4,-9 l4,9 z" fill="#d98b2b" class="lm-ink"/>'
    if kind=='hill': return f'<path d="M{x-40},{y+16} Q{x-18},{y-18} {x},{y-18} Q{x+18},{y-18} {x+40},{y+16}" fill="#d6c492" stroke="#2c2117" stroke-width="1.8"/>'
    if kind=='person': return f'<circle cx="{x}" cy="{y-7}" r="3.2" fill="#2c2117"/><path d="M{x-4},{y+6} L{x},{y-3} L{x+4},{y+6} Z" fill="#2c2117"/>'
    if kind=='store': return house(x,y,30,20)+f'<path d="M{x-17},{y-2} L{x+17},{y-2} L{x+13},{y+3} L{x-13},{y+3} Z" fill="#b3261e" class="lm-ink"/>'
    if kind=='roomx': return f'<rect x="{x-24}" y="{y-17}" width="48" height="34" class="lm-room"/>'
    if kind=='hallx': return f'<rect x="{x-32}" y="{y-22}" width="64" height="44" class="lm-room"/>'+''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="3.5" fill="#cdbb90" class="lm-ink"/>' for dx in (-20,0,20) for dy in (-11,11))
    if kind=='blob': return f'<path d="M{x-26},{y} Q{x-24},{y-20} {x-4},{y-19} Q{x+20},{y-23} {x+25},{y-4} Q{x+28},{y+16} {x+6},{y+18} Q{x-22},{y+21} {x-26},{y} Z" class="lm-room"/>'
    if kind=='pitx': return f'<rect x="{x-20}" y="{y-14}" width="40" height="28" class="lm-room"/><ellipse cx="{x}" cy="{y}" rx="12" ry="9" class="lm-inkf"/>'
    if kind=='poolx': return f'<rect x="{x-28}" y="{y-20}" width="56" height="40" class="lm-room"/><ellipse cx="{x}" cy="{y}" rx="17" ry="11" fill="#9fb3a2" class="lm-ink2"/>'
    if kind=='table': return f'<rect x="{x+10}" y="{y-6}" width="22" height="12" fill="#cdbb90" class="lm-ink2"/>'+''.join(f'<rect x="{x+12+i*3.5:.1f}" y="{y-3}" width="2.6" height="2.6" class="lm-inkf"/>' for i in range(6))
    if kind=='bell': return f'<path d="M{x-7},{y+6} Q{x-7},{y-9} {x},{y-9} Q{x+7},{y-9} {x+7},{y+6} Z" fill="#a58c63" class="lm-ink2"/><circle cx="{x}" cy="{y+8}" r="2" class="lm-inkf"/>'
    if kind=='poles': return ''.join(f'<line x1="{x-24+i*4.4:.0f}" y1="{y-6}" x2="{x-24+i*4.4:.0f}" y2="{y+6}" class="lm-ink2"/>' for i in range(12))
    if kind=='idol': return f'<rect x="{x-30}" y="{y-24}" width="60" height="48" class="lm-room"/><path d="M{x-8},{y+14} L{x-8},{y-6} Q{x},{y-18} {x+8},{y-6} L{x+8},{y+14} Z" fill="#b8a98a" class="lm-ink2"/><circle cx="{x-3}" cy="{y-6}" r="2" fill="#3f8f4e"/><circle cx="{x+3}" cy="{y-6}" r="2" fill="#3f8f4e"/><path d="M{x-22},{y+6} l6,-8 l6,8 z M{x+16},{y+6} l6,-8 l6,8 z" fill="#8a6a3f" class="lm-ink"/>'
    if kind=='spire': return (f'<path d="M{x-11},{y+18} L{x-7},{y-30} Q{x},{y-38} {x+7},{y-30} L{x+11},{y+18} Z" fill="#4a4036" stroke="#2c2117" stroke-width="1.6"/>'
                              f'<path d="M{x-4},{y-24} l3,10 M{x+3},{y-6} l-2,12 M{x-6},{y+4} l4,8" stroke="#8a7a62" stroke-width="1.1"/>'
                              f'<ellipse cx="{x+2}" cy="{y-40}" rx="16" ry="5" fill="#cfd3d1" stroke="#6b5a3a" stroke-width="1" opacity=".9"/>')
    if kind=='light': return f'<circle cx="{x}" cy="{y}" r="10" fill="#b9cbe8" stroke="#3f6f9a" stroke-width="1.5"/>'
    if kind=='mirror': return f'<rect x="{x-4}" y="{y-14}" width="8" height="28" fill="#cfd9d6" class="lm-ink2"/>'
    if kind=='stairs': return ''.join(f'<line x1="{x-10}" y1="{y-10+i*4}" x2="{x+10}" y2="{y-10+i*4}" class="lm-ink2"/>' for i in range(6))
    if kind=='chute': return f'<circle cx="{x}" cy="{y}" r="8" fill="#4a4036" class="lm-ink2"/><path d="M{x-4},{y-2} l4,5 l4,-5" fill="none" stroke="#efe3c6" stroke-width="1.5"/>'
    if kind=='chasm': return f'<rect x="{x-24}" y="{y-16}" width="48" height="32" class="lm-room"/><rect x="{x-6}" y="{y-16}" width="12" height="32" class="lm-inkf"/><line x1="{x-24}" y1="{y}" x2="{x+24}" y2="{y}" stroke="#8a6a3f" stroke-width="1.5"/>'
    if kind=='chair': return f'<rect x="{x+10}" y="{y-8}" width="12" height="14" fill="#8a6a3f" class="lm-ink2"/><path d="M{x+10},{y-8} l6,-7 l6,7" fill="#8a6a3f" class="lm-ink"/>'
    if kind=='slime': return f'<rect x="{x-8}" y="{y-26}" width="16" height="52" fill="#8fae5d" opacity=".85" class="lm-ink"/>'
    if kind=='fountain': return ''.join(f'<circle cx="{x+dx}" cy="{y}" r="6" fill="#b9c9c6" class="lm-ink2"/>' for dx in (-14,14))
    if kind=='river': return f'<path d="M{x-60},{y-6} Q{x-30},{y-12} {x},{y-6} T{x+60},{y-6} L{x+60},{y+6} Q{x+30},{y+12} {x},{y+6} T{x-60},{y+6} Z" fill="#a9bdb9" class="lm-ink"/><rect x="{x-8}" y="{y-11}" width="16" height="22" fill="#b98e55" class="lm-ink2"/>'
    if kind=='gate': return f'<rect x="{x-20}" y="{y-6}" width="9" height="16" fill="#b9a274" class="lm-ink2"/><rect x="{x+11}" y="{y-6}" width="9" height="16" fill="#b9a274" class="lm-ink2"/>'
    if kind=='mark': return f'<rect x="{x-4}" y="{y-4}" width="8" height="8" fill="#efe3c6" class="lm-ink"/>'
    if kind=='floor': return f'<rect x="{x-9}" y="{y-6}" width="18" height="12" fill="#efe3c6" class="lm-ink"/>'
    return f'<circle cx="{x}" cy="{y}" r="6" fill="#efe3c6" class="lm-ink"/>'

for (ax_,ay_,bx_,by_,ttl,pre) in getattr(H,'INSETS',[]):
    (X1,Y1),(X2,Y2)=XY(ax_,ay_),XY(bx_,by_); ss=[x for k,v in secs.items() if k.startswith(pre) for x in v]
    m=(f'<rect x="{X1+5:.0f}" y="{Y1+5:.0f}" width="{X2-X1:.0f}" height="{Y2-Y1:.0f}" fill="#7a6a4a" opacity=".35"/>'
       f'<rect x="{X1:.0f}" y="{Y1:.0f}" width="{X2-X1:.0f}" height="{Y2-Y1:.0f}" fill="#f1e6c9" stroke="#2c2117" stroke-width="2.6"/>'
       +(f'<rect x="{X1:.0f}" y="{Y1:.0f}" width="{X2-X1:.0f}" height="{Y2-Y1:.0f}" fill="url(#lm-grid)"/>' if pre in getattr(H,'GRID_PRE',('m_',)) else '')
       +f'<rect x="{X1+6:.0f}" y="{Y1+6:.0f}" width="{X2-X1-12:.0f}" height="{Y2-Y1-12:.0f}" fill="none" stroke="#2c2117" stroke-width=".9"/>'
       f'<text x="{X1+18:.0f}" y="{Y1+28:.0f}" class="lm-inset">{esc(ttl)}</text>')
    for wk,wpts,ww in getattr(H,'INSET_WATER',{}).get(pre,[]):
        P_=[XY(*q) for q in wpts]
        if wk=='rect':
            (A1,B1),(A2,B2)=P_; m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="#b4c7c4"/><line x1="{A1:.0f}" y1="{B2:.0f}" x2="{A2:.0f}" y2="{B2:.0f}" stroke="#2c2117" stroke-width="2.4"/>'+''.join(f'<path d="M{A1+(A2-A1)*f_:.0f},{(B1+B2)/2+(6 if i%2 else -4):.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.2"/>' for i,f_ in enumerate([0.08,0.22,0.4,0.58,0.74,0.9]))
        elif wk=='poly': m+=f'<path d="{smooth(P_)}" fill="#b4c7c4" stroke="#2c2117" stroke-width="2"/>'+''.join(f'<path d="M{(P_[0][0]+P_[2][0])/2+dx:.0f},{(P_[0][1]+P_[2][1])/2+dy:.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.2"/>' for dx,dy in [(-90,-6),(-20,4),(60,-4),(120,6)])
        else:
            d=smooth(P_,False); m+=f'<path d="{d}" fill="none" stroke="#2c2117" stroke-width="{ww*U+4:.0f}" stroke-linecap="butt"/><path d="{d}" fill="none" stroke="#b4c7c4" stroke-width="{ww*U:.0f}" stroke-linecap="butt"/>'
            for (ax,ay),(bx,by) in zip(P_,P_[1:]):
                for t in (0.3,0.7): wx,wy=ax+(bx-ax)*t,ay+(by-ay)*t; m+=f'<path d="M{wx-6:.0f},{wy:.0f} q3,-3 6,0 t6,0" fill="none" stroke="#5d7f86" stroke-width="1"/>'
    # walls, moats, fences and boxes drawn in a plan: INSET_SHAPES={pre:[(kind, *coords, label?)]}
    for sh_ in getattr(H,'INSET_SHAPES',{}).get(pre,[]):
        kd=sh_[0]
        if kd in ('wall','keep','box','moat','fence'):
            if kd=='fence' or len(sh_)<5 or not isinstance(sh_[3],(int,float)):
                pass
        if kd in ('wall','keep','box','moat'):
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4])
            if kd=='moat': m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" rx="10" fill="none" stroke="#2c2117" stroke-width="{U*0.62:.0f}"/><rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" rx="10" fill="none" stroke="#b4c7c4" stroke-width="{U*0.52:.0f}"/>'+''.join(f'<path d="M{A1+(A2-A1)*f_-6:.0f},{B1+2:.0f} q3,-3 6,0 t6,0" fill="none" stroke="#5d7f86" stroke-width="1"/><path d="M{A1+(A2-A1)*f_-6:.0f},{B2+2:.0f} q3,-3 6,0 t6,0" fill="none" stroke="#5d7f86" stroke-width="1"/>' for f_ in (0.2,0.45,0.7))
            elif kd=='wall': m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="none" stroke="#2c2117" stroke-width="7"/><rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="none" stroke="#b9a274" stroke-width="3"/>'+''.join(f'<rect x="{cx_-10:.0f}" y="{cy_-10:.0f}" width="20" height="20" class="lm-towr"/>' for cx_,cy_ in [(A1,B1),(A2,B1),(A1,B2),(A2,B2)])
            elif kd=='keep': m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="#e6dcc0" stroke="#2c2117" stroke-width="5"/>'
            else: m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="none" stroke="#2c2117" stroke-width="1.4" stroke-dasharray="6 4"/>'
            if len(sh_)>5 and isinstance(sh_[5],str): m+=f'<text x="{A1+10:.0f}" y="{B1+20:.0f}" class="lm-lb" style="font-style:italic">{esc(sh_[5])}</text>'
        elif kd=='cells':
            # the corridors of a dungeon plan, shaded square by square as on the book's own map
            for (c0_,r0_,c1_,r1_) in sh_[1]:
                (A1,B1),(A2,B2)=XY(c0_,r0_),XY(c1_,r1_)
                m+=f'<rect x="{A1:.1f}" y="{B1:.1f}" width="{A2-A1:.1f}" height="{B2-B1:.1f}" fill="#c9b78c" opacity=".55"/>'
                for _i in range(5): m+=f'<circle cx="{A1+R.uniform(3,A2-A1-3):.1f}" cy="{B1+R.uniform(3,B2-B1-3):.1f}" r=".9" fill="#5a4a33" opacity=".6"/>'
        elif kd=='room':
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4])
            m+=f'<rect x="{A1:.1f}" y="{B1:.1f}" width="{A2-A1:.1f}" height="{B2-B1:.1f}" fill="#f3e9cf" stroke="#2c2117" stroke-width="2.6"/>'
            if len(sh_)>5 and isinstance(sh_[5],str) and sh_[5]: m+=f'<text x="{(A1+A2)/2:.0f}" y="{B1+14:.0f}" text-anchor="middle" class="lm-lb" style="font-style:italic;font-size:11px">{esc(sh_[5])}</text>'
        elif kd=='ring':
            # a village stockade drawn as an oval of upright stakes
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4]); cx_,cy_,rx_,ry_=(A1+A2)/2,(B1+B2)/2,(A2-A1)/2,(B2-B1)/2
            m+=f'<ellipse cx="{cx_:.0f}" cy="{cy_:.0f}" rx="{rx_:.0f}" ry="{ry_:.0f}" fill="#efe3c6" stroke="#2c2117" stroke-width="5"/><ellipse cx="{cx_:.0f}" cy="{cy_:.0f}" rx="{rx_:.0f}" ry="{ry_:.0f}" fill="none" stroke="#b9a274" stroke-width="2"/>'
            for i_ in range(72):
                t_=i_*math.pi/36; px_,py_=cx_+rx_*math.cos(t_),cy_+ry_*math.sin(t_); m+=f'<line x1="{px_:.0f}" y1="{py_-4:.0f}" x2="{px_:.0f}" y2="{py_+4:.0f}" stroke="#2c2117" stroke-width="1.2"/>'
        elif kd=='track':
            # a street or lane drawn on the book's own map, shown in full with the plan
            P_=[XY(*q) for q in sh_[1]]; d_='M'+' L'.join(f'{px_:.0f},{py_:.0f}' for px_,py_ in P_)
            m+=f'<path d="{d_}" fill="none" stroke="#8c7a56" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="{d_}" fill="none" stroke="#efe3c6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
        elif kd=='void':
            # the open chasm of a canyon drawn in section: a dark wash with ragged hatching, and its name down the middle
            P_=[XY(*q) for q in sh_[1]]; m+=f'<path d="M'+' L'.join(f'{px_:.0f},{py_:.0f}' for px_,py_ in P_)+' Z" fill="#4a3d2c" opacity=".62" stroke="#2c2117" stroke-width="1.6"/>'
            ys_=[q[1] for q in P_]; xs_=[q[0] for q in P_]
            for hy_ in range(int(min(ys_))+12,int(max(ys_))-6,22):
                hx_=min(xs_)+R.uniform(4,10); m+=f'<path d="M{hx_:.0f},{hy_:.0f} l{R.uniform(10,18):.0f},{R.uniform(6,10):.0f}" stroke="#2c2117" stroke-width="1" opacity=".7"/>'
            if len(sh_)>2: cx_=(min(xs_)+max(xs_))/2; cy_=min(ys_)+(max(ys_)-min(ys_))*(sh_[3] if len(sh_)>3 else 0.5); m+=f'<text transform="translate({cx_+4:.0f},{cy_:.0f}) rotate(90)" text-anchor="middle" class="lm-region" style="fill:#f1e6c9">{esc(sh_[2].upper())}</text>'
        elif kd=='isle':
            P_=[XY(*q) for q in sh_[1]]; m+=f'<path d="{smooth(P_)}" fill="#e6d8b0" stroke="#2c2117" stroke-width="2"/>'
        elif kd=='blocks':
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4]); GB=24
            for gx_ in range(int(A1)+6,int(A2)-14,GB):
                for gy_ in range(int(B1)+6,int(B2)-14,GB):
                    bx_=gx_+GB/2+R.uniform(-2,2); by_=gy_+GB/2+R.uniform(-2,2)
                    if near_road(bx_,by_,22) or near_place(bx_,by_,36) or R.random()<0.1: continue
                    w_=R.uniform(13,19); h_=R.uniform(11,17)
                    m+=f'<rect x="{bx_-w_/2:.0f}" y="{by_-h_/2:.0f}" width="{w_:.0f}" height="{h_:.0f}" class="lm-blk"/>'
                    if R.random()<.5: m+=f'<line x1="{bx_-w_/2:.0f}" y1="{by_:.0f}" x2="{bx_+w_/2:.0f}" y2="{by_:.0f}" class="lm-roofl"/>'
        elif kd=='circle':
            (cx_,cy_)=XY(sh_[1],sh_[2]); r_=sh_[3]*U
            m+=f'<circle cx="{cx_:.0f}" cy="{cy_:.0f}" r="{r_:.0f}" fill="none" stroke="#2c2117" stroke-width="7"/><circle cx="{cx_:.0f}" cy="{cy_:.0f}" r="{r_:.0f}" fill="none" stroke="#b9a274" stroke-width="3"/><circle cx="{cx_:.0f}" cy="{cy_:.0f}" r="{r_+16:.0f}" fill="none" stroke="#2c2117" stroke-width="1" stroke-dasharray="3 5"/>'
        elif kd=='stonering':
            (cx_,cy_)=XY(sh_[1],sh_[2]); rx_,ry_=sh_[3]*U,sh_[4]*U
            m+=f'<ellipse cx="{cx_:.0f}" cy="{cy_:.0f}" rx="{rx_:.0f}" ry="{ry_:.0f}" fill="none" stroke="#8c7a56" stroke-width="1.2" stroke-dasharray="3 9"/>'+''.join(f'<circle cx="{cx_+rx_*math.cos(t_):.1f}" cy="{cy_+ry_*math.sin(t_):.1f}" r="3.2" fill="#f6efd6" stroke="#2c2117" stroke-width="1.2"/>' for t_ in [i_*math.pi/18 for i_ in range(36)])
        elif kd=='fence':
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4]); L_=math.hypot(A2-A1,B2-B1)+1e-6
            m+=f'<line x1="{A1:.0f}" y1="{B1:.0f}" x2="{A2:.0f}" y2="{B2:.0f}" stroke="#2c2117" stroke-width="1.6"/>'+''.join(f'<path d="M{A1+(A2-A1)*t:.1f},{B1+(B2-B1)*t:.1f} l{-(B2-B1)/L_*5:.1f},{(A2-A1)/L_*5:.1f}" stroke="#2c2117" stroke-width="1.2"/>' for t in [i/14 for i in range(1,14)])
        elif kd=='hline':
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4]); m+=f'<line x1="{A1:.0f}" y1="{B1:.0f}" x2="{A2:.0f}" y2="{B2:.0f}" stroke="#2c2117" stroke-width="1.2" stroke-dasharray="8 5"/>'
            if len(sh_)>5: m+=f'<text x="{A2-8:.0f}" y="{B1-8:.0f}" text-anchor="end" class="lm-lb" style="font-style:italic">{esc(sh_[5])}</text>'+(f'<text x="{A2-8:.0f}" y="{B1+20:.0f}" text-anchor="end" class="lm-lb" style="font-style:italic">{esc(sh_[6])}</text>' if len(sh_)>6 else '')
        elif kd=='woods':
            # a wood in a plan: a light wash and hand-drawn trees, as on the book's own battle map
            P_=[XY(*q) for q in sh_[1]]; m+=f'<path d="{smooth(P_)}" fill="#e1d7a8" opacity=".8"/>'
            xs_=[q[0] for q in P_]; ys_=[q[1] for q in P_]
            for gx_ in range(int(min(xs_)),int(max(xs_)),15):
                for gy_ in range(int(min(ys_)),int(max(ys_)),14):
                    tx_=gx_+7+R.uniform(-3,3); ty_=gy_+7+R.uniform(-3,3)
                    if not inpoly(tx_,ty_,P_) or near_place(tx_,ty_,26) or near_road(tx_,ty_,9): continue
                    s_=R.uniform(5.5,7.5); m+=f'<g transform="translate({tx_:.0f},{ty_:.0f})"><path d="M0,{s_*.9:.1f} L0,{s_*.2:.1f}" stroke="#3b2f22" stroke-width="1.1"/><path d="M{-s_*.7:.1f},{s_*.25:.1f} A{s_*.36:.1f},{s_*.36:.1f} 0 0 1 {-s_*.45:.1f},{-s_*.6:.1f} A{s_*.42:.1f},{s_*.42:.1f} 0 0 1 {s_*.35:.1f},{-s_*.75:.1f} A{s_*.38:.1f},{s_*.38:.1f} 0 0 1 {s_*.7:.1f},{s_*.25:.1f} Z" fill="#cdbf8c" stroke="#3b2f22" stroke-width="1"/></g>'
        elif kd=='hillx':
            # a hill in a plan: the book's ring of hachures
            (cx_,cy_)=XY(sh_[1],sh_[2]); rx_,ry_=sh_[3]*U,sh_[4]*U
            m+=f'<ellipse cx="{cx_:.0f}" cy="{cy_:.0f}" rx="{rx_:.0f}" ry="{ry_:.0f}" fill="#e2d1a2" opacity=".7"/>'
            for f_ in (1.0,0.62):
                m+=f'<ellipse cx="{cx_:.0f}" cy="{cy_:.0f}" rx="{rx_*f_:.0f}" ry="{ry_*f_:.0f}" fill="none" stroke="#3b2f22" stroke-width="{4.2 if f_==1 else 3.2}" stroke-dasharray="1.4 3.2"/>'
        elif kd=='water':
            (A1,B1),(A2,B2)=XY(sh_[1],sh_[2]),XY(sh_[3],sh_[4]); m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="#b4c7c4"/><line x1="{A1:.0f}" y1="{B1:.0f}" x2="{A2:.0f}" y2="{B1:.0f}" stroke="#2c2117" stroke-width="2.4"/>'+''.join(f'<path d="M{A1+(A2-A1)*f_:.0f},{(B1+B2)/2:.0f} q4.5,-5 9,0 t9,0" fill="none" stroke="#5d7f86" stroke-width="1.2"/>' for f_ in (0.1,0.3,0.5,0.7,0.9))
    if pre=='f_' and hasattr(H,'FORT'):
        (A1,B1),(A2,B2)=XY(H.FORT[0],H.FORT[1]),XY(H.FORT[2],H.FORT[3])
        m+=f'<rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="#e6dcc0" stroke="#2c2117" stroke-width="7"/><rect x="{A1:.0f}" y="{B1:.0f}" width="{A2-A1:.0f}" height="{B2-B1:.0f}" fill="none" stroke="#b9a274" stroke-width="3"/>'
        for cx_,cy_ in [(A1,B1),(A2,B1),(A1,B2),(A2,B2)]: m+=f'<rect x="{cx_-13:.0f}" y="{cy_-13:.0f}" width="26" height="26" class="lm-towr"/>'
        gx_=PXY('f_court')[0] if 'f_court' in H.PLACES else (A1+A2)/2; m+=f'<rect x="{gx_-22:.0f}" y="{B2-6:.0f}" width="44" height="12" fill="#f1e6c9"/><rect x="{gx_-30:.0f}" y="{B2-9:.0f}" width="9" height="18" class="lm-towr"/><rect x="{gx_+21:.0f}" y="{B2-9:.0f}" width="9" height="18" class="lm-towr"/><text x="{gx_:.0f}" y="{B2+26:.0f}" text-anchor="middle" class="lm-lb">the gates</text>'
    if pre=='f_' and hasattr(H,'FORT_INNER'):
        for (wx1,wy1,wx2,wy2,gap) in H.FORT_INNER:
            (A1,B1),(A2,B2)=XY(wx1,wy1),XY(wx2,wy2)
            segs_=[((A1,B1),(A2,B2))]
            if gap:
                gx_,gw_=XY(gap[0],wy1)[0],gap[1]*U/2; segs_=[((A1,B1),(gx_-gw_,B1)),((gx_+gw_,B1),(A2,B2))]
                m+=f'<rect x="{gx_-gw_-4:.0f}" y="{B1-8:.0f}" width="8" height="16" class="lm-towr"/><rect x="{gx_+gw_-4:.0f}" y="{B1-8:.0f}" width="8" height="16" class="lm-towr"/>'
            for (p1,p2) in segs_:
                m+=f'<line x1="{p1[0]:.0f}" y1="{p1[1]:.0f}" x2="{p2[0]:.0f}" y2="{p2[1]:.0f}" stroke="#2c2117" stroke-width="7"/><line x1="{p1[0]:.0f}" y1="{p1[1]:.0f}" x2="{p2[0]:.0f}" y2="{p2[1]:.0f}" stroke="#b9a274" stroke-width="3"/>'
    if pre=='m_' and getattr(H,'MINE_MOUTH',None):
        mx_,my_=PXY(H.MINE_MOUTH); m+=f'<path d="M{mx_-16:.0f},{my_+14:.0f} Q{mx_-14:.0f},{my_-4:.0f} {mx_:.0f},{my_-5:.0f} Q{mx_+14:.0f},{my_-4:.0f} {mx_+16:.0f},{my_+14:.0f} Z" fill="#f6efd6" stroke="#2c2117" stroke-width="1.6"/><text x="{mx_:.0f}" y="{my_+32:.0f}" text-anchor="middle" class="lm-lb">out to the huts</text>'
    items.append({'k':'x','z':0,'s':ss,'m':m})
for ci_ in getattr(H,'CITY_ICONS',[]):
    (cx_,cy_,pk),ck_=ci_[:3],(ci_[3] if len(ci_)>3 else 'village')
    X_,Y_=XY(cx_,cy_)
    items.append({'k':'x','z':4,'s':[x for k_,v in secs.items() if k_.startswith(pk) for x in v],'m':bld(X_,Y_,ck_)})
for (txt,lx,ly,ang,pk) in getattr(H,'REGION_LABELS',[]):
    X_,Y_=XY(lx,ly)
    items.append({'k':'x','z':3,'s':secs.get(pk,[]),'m':f'<text transform="translate({X_:.0f},{Y_:.0f}) rotate({ang})" text-anchor="middle" class="lm-region">{esc(txt.upper())}</text>'})
LABS=[]
for k,(nm,px,py,kind) in H.PLACES.items():
    x,y=PXY(k); m=bld(x,y,kind)
    if kind=='cross' and nm and getattr(H,'STYLE','')=='island': m=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="4" fill="#efe3c6" stroke="#2c2117" stroke-width="1.6"/><circle cx="{x:.0f}" cy="{y:.0f}" r="1.4" fill="#2c2117"/>'
    if m: items.append({'k':'p','z':4,'s':secs[k],'m':m})
    RN={n for n,_,_ in H.ROADS if n}
    if nm and nm not in RN and kind not in ('floor',) or (kind=='floor' and nm):
        LABS.append((k,x,y,kind,nm))
if TOWSVG:
    ts=list(secs.get('door',[]))
    items.append({'k':'p','z':0,'s':ts,'m':TOWSVG})
boxes=[(a-10,b-10,a+10,b+10) for a,b,_ in road_pts]
for pts_,w_ in RIVS:
    for (ax,ay),(bx,by) in zip(pts_,pts_[1:]):
        for i in range(8): px_,py_=ax+(bx-ax)*i/8,ay+(by-ay)*i/8; boxes.append((px_-w_/2-4,py_-w_/2-4,px_+w_/2+4,py_+w_/2+4))
NB0=len(boxes)
for k,x,y,kind,nm in LABS: boxes.append((x-30,y-30,x+30,y+20))
for k,x,y,kind,nm in LABS:
    LO=getattr(H,'LABEL_OFF',36)
    if kind=='floor' and TOWR:
        side=(x<(TOWR[0]+TOWR[2])/2-5); X=TOWR[0]-12 if side else TOWR[2]+12
        if abs(x-(TOWR[0]+TOWR[2])/2)<5: X=TOWR[2]+12; side=False
        w=len(nm)*7.2+6; bb=(X-w,y-12,X,y+4) if side else (X,y-12,X+w,y+4); boxes.append(bb)
        items.append({'k':'l','z':6,'s':secs[k],'m':f'<text x="{X:.0f}" y="{y+5:.0f}" text-anchor="{"end" if side else "start"}" class="lm-lb">{esc(nm)}</text>'}); continue
    w=len(nm)*7.2+6; best=None
    fp=getattr(H,'LABEL_POS',{}).get(k)
    if fp:
        dx,dy,anc=fp; bx=x+dx if anc=='start' else x+dx-w if anc=='end' else x+dx-w/2; bb=(bx,y+dy-12,bx+w,y+dy+4); boxes.append(bb)
        items.append({'k':'l','z':6,'s':secs[k],'m':f'<text x="{x+dx:.0f}" y="{y+dy:.0f}" text-anchor="{anc}" class="lm-lb">{esc(nm)}</text>'}); continue
    for q,(dx,dy,anc) in enumerate([(0,LO,'middle'),(0,-LO,'middle'),(LO,5,'start'),(-LO,5,'end'),(LO,-18,'start'),(-LO,-18,'end'),(LO,26,'start'),(-LO,26,'end'),(0,LO+16,'middle')]):
        bx=x+dx if anc=='start' else x+dx-w if anc=='end' else x+dx-w/2
        bb=(bx,y+dy-12,bx+w,y+dy+4)
        ov=sum(max(0,min(bb[2],c)-max(bb[0],a))*max(0,min(bb[3],d)-max(bb[1],b)) for a,b,c,d in boxes)+q*4
        mx_,my_=((bb[0]+bb[2])/2,(bb[1]+bb[3])/2); dn=math.hypot(mx_-x,my_-y)
        if any(math.hypot(mx_-px,my_-py)<dn-8 for kk,px,py,_,_ in LABS if kk!=k): ov+=600
        if bb[0]<2 or bb[2]>W-2: ov+=9000
        for (iax,iay,ibx,iby,_t,ipre) in getattr(H,'INSETS',[]):
            if k.startswith(ipre):
                (IX1,IY1),(IX2,IY2)=XY(iax,iay),XY(ibx,iby)
                if bb[0]<IX1+8 or bb[2]>IX2-8 or bb[1]<IY1+34 or bb[3]>IY2-8: ov+=9000
        if best is None or ov<best[0]: best=(ov,dx,dy,anc,bb)
    _,dx,dy,anc,bb=best; boxes.append(bb)
    items.append({'k':'l','z':6,'s':secs[k],'m':f'<text x="{x+dx:.0f}" y="{y+dy:.0f}" text-anchor="{anc}" class="lm-lb">{esc(nm)}</text>'})
# jumps the book makes (carried off by slavers, washed away...) as dotted lines once taken
pl={s:k for k,ss in secs.items() for s in ss}
J={}
RG={}
for _,seq,_ in H.ROADS:
    for u,v in zip(seq,seq[1:]): RG.setdefault(u,set()).add(v); RG.setdefault(v,set()).add(u)
def reach(A,B,lim=getattr(H,'REACH_LIM',8)):
    fr={A:0}; q=[A]
    while q:
        u=q.pop(0)
        if u==B: return True
        if fr[u]>=lim: continue
        for v in RG.get(u,()):
            if v not in fr: fr[v]=fr[u]+1; q.append(v)
    return False
for a,b in S['edges']:
    A,B=pl.get(a),pl.get(b)
    if A and B and A!=B:
        adj=False if not H.ROADS else (any((A in seq and B in seq and abs(seq.index(A)-seq.index(B))<=3) for _,seq,_ in H.ROADS) or reach(A,B))
        if (a,b) in getattr(H,'FORCE_JUMPS',set()): adj=False
        if not adj: J.setdefault(tuple(sorted((A,B))),[]).append(f'{a}>{b}')
# Walks into and out of a plan (WALK_EXITS): a solid road from the place to the edge of its plan, and from the place on
# the other side a short road pointing the way, each ending in an arrow with the name of the place it leads to.
# Every other move between places with no road is a real jump (carried off, fallen, dreamt, by magic): dotted.
try:
    _sp=importlib.util.spec_from_file_location('ex','/tmp/hand/exits.py'); _EM=importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_EM); _EXL=_EM.WALK_EXITS.get(key,[])
except FileNotFoundError: _EXL=[]
EXW=set(frozenset(p) for p in getattr(H,'WALK_EXITS',_EXL))
INS=[(XY(a,b),XY(c,d),t,pre) for (a,b,c,d,t,pre) in getattr(H,'INSETS',[])]
def regof(k):
    for (p1,p2,t,pre) in INS:
        if k.startswith(pre): return (p1,p2,t,pre)
    return None
RSEG=[]
for _n,seq,_k in H.ROADS:
    pts=[(PXY(k),k) for k in seq]
    for (pa,ka),(pb,kb) in zip(pts,pts[1:]): RSEG.append((pa,pb,ka,kb))
PLP=[(PXY(k),k) for k in H.PLACES]
def _ccw(a,b,c): return (c[1]-a[1])*(b[0]-a[0])-(b[1]-a[1])*(c[0]-a[0])
def _xing(a,b,c,d): return (_ccw(a,c,d)*_ccw(b,c,d)<0) and (_ccw(a,b,c)*_ccw(a,b,d)<0)
def _segd(p,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1]; t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy+1e-9))); return math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
EXSEG=[]
for (p1,p2,t,pre) in INS: boxes.append((p1[0],p1[1],p1[0]+30+len(t)*10.5,p1[1]+40))
def _ok(a,b,X,box_out=True):
    for pa,pb,ka,kb in RSEG+EXSEG:
        if X in (ka,kb): continue
        if _xing(a,b,pa,pb): return False
    for pp,k in PLP:
        if k!=X and _segd(pp,a,b)<0.45*U: return False
    if box_out:
        for (p1,p2,t,pre) in INS:
            if p1[0]-6<b[0]<p2[0]+6 and p1[1]-6<b[1]<p2[1]+6: return False
    return True
def ename(k):
    n=H.PLACES[k][0]; return 'to '+lc(n)
def ekind(k):
    ks=[kind for _n,seq,kind in H.ROADS if k in seq]
    return 'lane' if any(x in ('lane','door','stair') for x in ks) else 'trail'
def stub_svg(a,b,kind,label,dry=False):
    dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy)+1e-9; ux,uy=dx/L,dy/L
    e=(b[0]-ux*9,b[1]-uy*9)
    # one look on every map: a plain solid way out with an arrow, unlike the dotted line of a jump
    ln=f'<line x1="{a[0]:.0f}" y1="{a[1]:.0f}" x2="{e[0]:.0f}" y2="{e[1]:.0f}" class="lm-exit"/>'
    ah=f'<path d="M{b[0]:.0f},{b[1]:.0f} L{b[0]-ux*15-uy*8:.0f},{b[1]-uy*15+ux*8:.0f} L{b[0]-ux*15+uy*8:.0f},{b[1]-uy*15-ux*8:.0f} Z" class="lm-inkf"/>'
    # the name goes beside the arrow, on whichever side has room
    w=len(label)*6.9+8; best=None
    for ox,oy,an in ((-uy*16,ux*16,None),(uy*16,-ux*16,None),(ux*12,uy*12+4,None),(0,-14,'middle'),(0,22,'middle'),(14,6,'start'),(-14,6,'end')):
        tx,ty=b[0]+ox,b[1]+oy+4
        an=an or ('start' if ux>0.35 else 'end' if ux<-0.35 else 'middle')
        bx0=tx if an=='start' else tx-w if an=='end' else tx-w/2; bb=(bx0-3,ty-14,bx0+w+3,ty+6)
        hit=lambda q: not (bb[2]<q[0] or bb[0]>q[2] or bb[3]<q[1] or bb[1]>q[3])
        ov=sum(40 for q in boxes[NB0:]+SNB if hit(q))+sum(1 for q in boxes[:NB0] if hit(q))
        ov+=sum(50 for (p1,p2,t,pre) in INS if not (bb[2]<p1[0] or bb[0]>p2[0] or bb[3]<p1[1] or bb[1]>p2[1]) and not (p1[0]<a[0]<p2[0] and p1[1]<a[1]<p2[1]))
        if bb[0]<4 or bb[2]>W-4: ov+=100
        if best is None or ov<best[0]: best=(ov,tx,ty,an,bb)
    if dry: return best[0]
    _,tx,ty,an,bb=best; boxes.append(bb)
    return ln+ah+f'<text x="{tx:.0f}" y="{ty:.0f}" text-anchor="{an}" class="lm-exl">{esc(label)}</text>'
def exit_end(X,Y,label,free=False):
    xa=PXY(X); yb=PXY(Y); rg=regof(X); used=[s for s in EXSEG if X in (s[2],s[3])]
    def angpen(a,b):
        pen=0; d=math.atan2(b[1]-a[1],b[0]-a[0])
        for pa,pb,ka,kb in used:
            d2=math.atan2(pb[1]-pa[1],pb[0]-pa[0]); dd=abs((d-d2+math.pi)%(2*math.pi)-math.pi)
            if dd<math.radians(35): pen+=10**6
        return pen
    tgt=yb; ry=regof(Y)
    if ry and not rg:
        ci=[(c_[0],c_[1]) for c_ in getattr(H,'CITY_ICONS',[]) if c_[2]==ry[3]]
        tgt=XY(*ci[0]) if ci else ((ry[0][0]+ry[1][0])/2,(ry[0][1]+ry[1][1])/2)
    want=math.atan2(tgt[1]-xa[1],tgt[0]-xa[0]); cands=[]
    if rg:
        (x1,y1),(x2,y2)=rg[0],rg[1]; m=14
        for th in [i*math.pi/24 for i in range(48)]:
            ux,uy=math.cos(th),math.sin(th); ts=[]
            if ux>1e-6: ts.append((x2-m-xa[0])/ux)
            if ux<-1e-6: ts.append((x1+m-xa[0])/ux)
            if uy>1e-6: ts.append((y2-m-xa[1])/uy)
            if uy<-1e-6: ts.append((y1+60-xa[1])/uy)
            t=min(ts); b=(xa[0]+ux*t,xa[1]+uy*t)
            if t<0.6*U or t>3.2*U or not _ok(xa,b,X,False): continue
            dd=0 if free else abs((th-want+math.pi)%(2*math.pi)-math.pi)
            cands.append((t+dd*1.2*U+angpen(xa,b),b))
    else:
        for lim in (4,8):
            for i in range(-lim,lim+1):
                for ln_ in (1.5,1.2,1.9):
                    th=want+i*math.pi/24; b=(xa[0]+math.cos(th)*ln_*U,xa[1]+math.sin(th)*ln_*U)
                    if not _ok(xa,b,X): continue
                    cands.append((abs(i)*U*0.3+abs(ln_-1.5)*U+angpen(xa,b),b))
            if cands: break
    if rg and not cands:
        # shut in by its own streets: a short way out pointing towards the other plan
        (x1,y1),(x2,y2)=rg[0],rg[1]
        for i in range(48):
            th=i*math.pi/24
            for ln_ in (1.4,1.1):
                b=(xa[0]+math.cos(th)*ln_*U,xa[1]+math.sin(th)*ln_*U)
                if not (x1+10<b[0]<x2-10 and y1+36<b[1]<y2-10) or not _ok(xa,b,X,False): continue
                dd=abs((th-want+math.pi)%(2*math.pi)-math.pi)
                cands.append((dd*U+angpen(xa,b)+(0 if ln_==1.4 else 5),b)); break
    if not cands: print('  NO ROOM for exit',X,'->',Y); return None
    cands.sort(key=lambda c:c[0]); b=cands[0][1]; bo=None
    for c_ in cands[:24]:
        o_=stub_svg(xa,c_[1],ekind(X),label,dry=True)
        if o_<40: b=c_[1]; break
        if bo is None or o_<bo[0]: bo=(o_,c_[1])
    else:
        if bo: b=bo[1]
    EXSEG.append((xa,b,X,'__x'))
    return stub_svg(xa,b,ekind(X),label)
GRP={}
for (A,B),ev in list(J.items()):
    if frozenset((A,B)) in EXW and regof(A)!=regof(B):
        for X,Y in ((A,B),(B,A)):
            ry=regof(Y); gk=('plan',ry[3]) if ry else ('place',Y)
            g=GRP.setdefault((X,gk),{'Y':[],'e':[]}); g['Y'].append(Y); g['e']+=ev
        del J[(A,B)]
def lc(t):
    w=t.split(' ')[0]
    return t[0].lower()+t[1:] if w in LOWER_FIRST else t
LOWER_FIRST={'The','A','An','Your','Where','Out','Three','Two','Four','Top','Behind','Inside','Outside','Under','Near','At','By','In','On','Deep','Off','Beyond','Above','Below','Across','Plan'}
# a place in a plan with three or more ways out onto the map gets one arrow, 'out of' the plan
_cnt={}
for (X,gk) in GRP:
    if gk[0]=='place' and regof(X): _cnt[X]=_cnt.get(X,0)+1
for X,n in _cnt.items():
    if n<3: continue
    m={'Y':[],'e':[]}
    for key_ in [k_ for k_ in list(GRP) if k_[0]==X and k_[1][0]=='place']:
        g=GRP.pop(key_); m['Y']+=g['Y']; m['e']+=g['e']
    GRP[(X,('out',regof(X)[3]))]=m
for (X,gk),g in sorted(GRP.items(),key=lambda kv:(-len(kv[1]['Y']),kv[0][0])):
    Y=g['Y'][0]
    if gk[0] in ('plan','out'):
        t=[ttl for (p1,p2,ttl,pre) in INS if pre==gk[1]][0]
        t=re.sub(r'^Plan of (the )?','',t); t=re.sub(r'\s*\((the )?maps? at [^)]*\)$','',t); label=('to ' if gk[0]=='plan' else 'out of ')+lc(t)
    else: label=ename(Y)
    sv=exit_end(X,Y,label,free=(gk[0]=='out'))
    if sv: items.append({'k':'j','z':5,'e':sorted(set(g['e'])),'m':'<g class="lm-ex">'+sv+'</g>'})
nw=[p for p in EXW if not any(frozenset(k)==p for k in list(J.keys()))]
for (A,B),ev in J.items():
    (ax,ay),(bx,by)=PXY(A),PXY(B); mx,my=(ax+bx)/2,(ay+by)/2; nx,ny=-(by-ay),(bx-ax); L=math.hypot(nx,ny)+1e-6
    mx+=nx/L*min(50,L*.18); my+=ny/L*min(50,L*.18)
    items.append({'k':'j','z':5,'e':ev,'m':f'<path d="M{ax:.0f},{ay:.0f} Q{mx:.0f},{my:.0f} {bx:.0f},{by:.0f}" class="lm-jump"/>'})
CSS='''<style>.lm-ink{fill:none;stroke:#2c2117;stroke-width:1.3}.lm-ink2{stroke:#2c2117;stroke-width:1.8}.lm-inkf{fill:#2c2117}
.lm-blk{fill:#dccaa0;stroke:#3b2f22;stroke-width:1}.lm-roofl{stroke:#3b2f22;stroke-width:.6;opacity:.6}.lm-tc{fill:#d9c9a0;stroke:#3b2f22;stroke-width:1}.lm-tk{stroke:#3b2f22;stroke-width:1}.lm-tuft{stroke:#6b5a3a;stroke-width:1;fill:none}
.lm-swall{stroke:#2c2117;stroke-width:24;stroke-linecap:round}.lm-street{stroke:#efe3c6;stroke-width:20;stroke-linecap:round}.lm-stub{opacity:.5}
.lm-trail{fill:none;stroke:#5a4530;stroke-width:2.4;stroke-dasharray:7 4;stroke-linecap:round}
.lm-sail{fill:none;stroke:#2c4a52;stroke-width:2.2;stroke-dasharray:16 5;stroke-linecap:round;opacity:.9}
.lm-cwall{stroke:#2c2117;stroke-width:9}.lm-cwall2{stroke:#b9a274;stroke-width:5}.lm-towr{fill:#b9a274;stroke:#2c2117;stroke-width:2}
.lm-room{fill:#efe3c6;stroke:#2c2117;stroke-width:3}.lm-bigb{fill:#e6d3a5;stroke:#2c2117;stroke-width:2}.lm-plaza{fill:#e9dcb8;stroke:#2c2117;stroke-width:2;stroke-dasharray:4 3}.lm-quay{fill:#a58c63;stroke:#2c2117;stroke-width:1.5}
.lm-lwall{stroke:#2c2117;stroke-width:13;stroke-linecap:round}.lm-lane{stroke:#efe3c6;stroke-width:9;stroke-linecap:round}.lm-door{stroke:#2c2117;stroke-width:1.6;stroke-dasharray:3 2}.lm-jetty{stroke:#2c2117;stroke-width:15}.lm-jetty2{stroke:#b98e55;stroke-width:11;stroke-dasharray:3 2}.lm-sew{stroke:#4a5b5d;stroke-width:9;stroke-dasharray:6 3;stroke-linecap:round;opacity:.75}.lm-sew2{stroke:#a9bdb9;stroke-width:5;stroke-dasharray:6 3;opacity:.8}.lm-stair{stroke:#2c2117;stroke-width:2;stroke-dasharray:2 3}
.lm-pass{stroke:#6b3a1f;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.lm-raft{stroke:#7a2e1f;stroke-width:3;stroke-dasharray:1 6;stroke-linecap:round}.lm-bore{stroke:#2c2117;stroke-width:8;stroke-linecap:round;stroke-dasharray:9 3}.lm-bore2{stroke:#9c8a64;stroke-width:4;stroke-linecap:round}
.lm-inset{font:bold 15px "DejaVu Serif",serif;fill:#2c2117;letter-spacing:1.5px}.lm-region{font:italic 16px "DejaVu Serif",Georgia,serif;fill:#5a4530;letter-spacing:4px;opacity:.85}
.lm-jump{fill:none;stroke:#7a2e1f;stroke-width:1.6;stroke-dasharray:2 4}
.lm-exit{fill:none;stroke:#5a4530;stroke-width:2.6;stroke-linecap:round}.lm-exl{font:italic 11.5px "DejaVu Serif",Georgia,serif;fill:#2c2117;paint-order:stroke;stroke:#efe3c6;stroke-width:3.5px;stroke-linejoin:round}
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
print(key,'items',len(items),'size',round(W),round(Hh),'jumps',len(J)); [print('  jump',A,B,ev[:3]) for (A,B),ev in J.items()]
