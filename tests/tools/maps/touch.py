# Hand-drawn finish for a map: wobbly ink lines, old map lettering, a border, a title cartouche,
# a compass rose, a scale, and small touches that fit the place. Usage: touch.py key style
import json,sys,re,random,math
key=sys.argv[1]; style=sys.argv[2]
p=f'/tmp/dm/{key}.items.json' if key!='ff3' else '/tmp/land/items.json'
D=json.load(open(p)); R=random.Random(key+'ink')
if D.get('touched'): D=json.load(open(p.replace('.json','.raw.json')))
else: json.dump(D,open(p.replace('.json','.raw.json'),'w'))
W,H=D['W'],D['H']
def j(v,a=1.2): return v+R.uniform(-a,a)
def wob_line(m):
    a=dict(re.findall(r'(\w[\w-]*)="([^"]*)"',m.group(0)))
    x1,y1,x2,y2=(float(a[k]) for k in ('x1','y1','x2','y2'))
    L=math.hypot(x2-x1,y2-y1)
    if L<6: return m.group(0)
    n=max(1,int(L/40)); nx,ny=-(y2-y1)/L,(x2-x1)/L; pts=[(x1,y1)]
    for i in range(1,n+1):
        t=i/(n+1); o=R.uniform(-1.6,1.6); pts.append((x1+(x2-x1)*t+nx*o, y1+(y2-y1)*t+ny*o))
    pts.append((x2,y2))
    d='M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in pts[:1])+''.join(f' L{x:.1f},{y:.1f}' for x,y in pts[1:])
    rest=' '.join(f'{k}="{v}"' for k,v in a.items() if k not in ('x1','y1','x2','y2'))
    return f'<path d="{d}" {rest} fill="none" stroke-linejoin="round"/>'
def wob_rect(m):
    a=dict(re.findall(r'(\w[\w-]*)="([^"]*)"',m.group(0)))
    if 'rx' in a or float(a.get('width',0))>=W-2: return m.group(0)
    x,y,w,h=(float(a[k]) for k in ('x','y','width','height'))
    if w<10 or h<10: return m.group(0)
    c=[(j(x),j(y)),(j(x+w),j(y)),(j(x+w),j(y+h)),(j(x),j(y+h))]
    d='M'+' L'.join(f'{px:.1f},{py:.1f}' for px,py in c)+' Z'
    rest=' '.join(f'{k}="{v}"' for k,v in a.items() if k not in ('x','y','width','height'))
    return f'<path d="{d}" {rest}/>'
def lean(m):
    s=m.group(0)
    if 'transform=' in s: return s
    a=dict(re.findall(r'(\w[\w-]*)="([^"]*)"',s))
    try: x,y=float(a['x']),float(a['y'])
    except: return s
    return s.replace('<text ',f'<text transform="rotate({R.uniform(-2.2,2.2):.1f} {x:.0f} {y:.0f})" ',1)
def ink(s):
    s=re.sub(r'<line [^>]*/>',wob_line,s)
    s=re.sub(r'<rect [^>]*/>',wob_rect,s)
    s=re.sub(r'<text [^>]*class="lm-lb"[^>]*>',lean,s)
    return s
for it in D['items']:
    for k in ('m','ma','mb','r'):
        if k in it: it[k]=ink(it[k])
B=D['base']
B['bg']=re.sub(r'<rect [^>]*class="lm-blk"[^>]*/>',wob_rect,B['bg'])
FELL="'IM Fell English','Iowan Old Style','DejaVu Serif',Georgia,serif"; FELLSC="'IM Fell English SC','IM Fell English','DejaVu Serif',serif"
for k in ('head',):
    B[k]=B[k].replace('"DejaVu Serif",Georgia,serif',FELL).replace('"DejaVu Serif",serif',FELLSC)
B['head']=B['head'].replace('font:italic 13px','font:italic 15px').replace('font:italic 12.5px','font:italic 15px').replace('font:italic 13.5px','font:italic 15px')
# ---- decorations
ttl=re.search(r'<text x="[^"]*" y="[^"]*" class="lm-title">([^<]*)</text>',B['top']) or re.search(r'class="(?:title|lm-title)">([^<]*)<',B['top'])
title=ttl.group(1) if ttl else key
tw=min(W-140,len(title)*17+70)
cx=W/2
cart=(f'<g class="lm-cart"><path d="M{cx-tw/2},{24} L{cx+tw/2},{24} L{cx+tw/2+18},{44} L{cx+tw/2},{64} L{cx-tw/2},{64} L{cx-tw/2-18},{44} Z" fill="#efe1bd" stroke="#2c2117" stroke-width="2"/>'
      f'<path d="M{cx-tw/2+8},{30} L{cx+tw/2-8},{30} M{cx-tw/2+8},{58} L{cx+tw/2-8},{58}" stroke="#2c2117" stroke-width=".8" fill="none"/>'
      f'<text x="{cx}" y="{52}" text-anchor="middle" style="font:24px {FELLSC};fill:#2c2117;letter-spacing:2px">{title}</text></g>')
def rose(x,y,r):
    pts=[]
    s=f'<g transform="translate({x:.0f},{y:.0f})"><circle r="{r*0.62:.0f}" fill="none" stroke="#2c2117" stroke-width="1"/><circle r="{r*0.7:.0f}" fill="none" stroke="#2c2117" stroke-width=".6"/>'
    for i in range(8):
        a=i*math.pi/4; L=r if i%2==0 else r*0.55; w=r*0.13
        tip=(math.sin(a)*L,-math.cos(a)*L); l=(math.sin(a-math.pi/2)*w,-math.cos(a-math.pi/2)*w); rr=(-l[0],-l[1])
        s+=f'<path d="M0,0 L{l[0]:.1f},{l[1]:.1f} L{tip[0]:.1f},{tip[1]:.1f} Z" fill="#2c2117"/><path d="M0,0 L{rr[0]:.1f},{rr[1]:.1f} L{tip[0]:.1f},{tip[1]:.1f} Z" fill="#efe1bd" stroke="#2c2117" stroke-width=".8"/>'
    s+=f'<text y="{-r-5:.0f}" text-anchor="middle" style="font:15px {FELLSC};fill:#2c2117">N</text></g>'
    return s
scale_lbl={'dungeon':'feet','sewer':'feet','city':'paces','land':'leagues','arena':'paces','forest':'leagues'}.get(style,'paces')
def scale(x,y):
    s=f'<g transform="translate({x:.0f},{y:.0f})">'
    for i in range(4): s+=f'<rect x="{i*22}" y="0" width="22" height="6" fill="{"#2c2117" if i%2==0 else "#efe1bd"}" stroke="#2c2117" stroke-width=".8"/>'
    s+=f'<text x="44" y="20" text-anchor="middle" style="font:italic 12px {FELL};fill:#2c2117">{ {"feet":"50 feet","paces":"200 paces","leagues":"2 leagues"}[scale_lbl] }</text></g>'
    return s
frame=(f'<rect x="6" y="6" width="{W-12}" height="{H-12}" fill="none" stroke="#2c2117" stroke-width="3"/>'
       f'<rect x="12" y="12" width="{W-24}" height="{H-24}" fill="none" stroke="#2c2117" stroke-width="1"/>'
       +''.join(f'<path d="M{x0},{y0} m-9,0 l9,-9 l9,9 l-9,9 z" fill="#efe1bd" stroke="#2c2117" stroke-width="1.2"/>' for x0,y0 in [(12,12),(W-12,12),(12,H-12),(W-12,H-12)]))
# stains and age
age=''.join(f'<circle cx="{R.uniform(0,W):.0f}" cy="{R.uniform(0,H):.0f}" r="{R.uniform(20,70):.0f}" fill="#b08d55" opacity="{R.uniform(.03,.07):.2f}"/>' for _ in range(int(W*H/90000)+3))
flour=''
def bird(x,y): return f'<path d="M{x-7},{y} q3.5,-4 7,0 q3.5,-4 7,0" fill="none" stroke="#2c2117" stroke-width="1"/>'
if style in ('land','forest','city'):
    for _ in range(4): flour+=bird(R.uniform(60,W-60),R.uniform(90,min(H-40,260)))
if style=='city' and 'b4c7c4' in B['bg']:
    sx=float(re.search(r'<path d="M([\d.]+),0',B['bg']).group(1))
    x=(sx+W)/2; y=H*0.62
    flour+=(f'<g transform="translate({x:.0f},{y:.0f})"><path d="M-40,0 q10,-22 20,0 q10,22 20,0 q10,-22 20,0 q8,16 18,4" fill="none" stroke="#2c2117" stroke-width="3"/>'
            f'<path d="M38,4 l8,-6 l-2,8 z" fill="#2c2117"/><circle cx="41" cy="1" r="1" fill="#efe1bd"/></g>'
            f'<text x="{x:.0f}" y="{y+30:.0f}" text-anchor="middle" style="font:italic 12px {FELL};fill:#2c2117">here be serpents</text>')
    ys=H*0.25
    flour+=f'<g transform="translate({x:.0f},{ys:.0f})"><path d="M-16,6 L16,6 L11,13 L-11,13 Z" fill="#c9ad7a" stroke="#2c2117" stroke-width="1.2"/><line x1="0" y1="6" x2="0" y2="-18" stroke="#2c2117" stroke-width="1.2"/><path d="M1,-17 L12,-2 L1,0 Z" fill="#efe1bd" stroke="#2c2117" stroke-width="1"/></g>'
if style in ('dungeon','sewer'):
    def web(x,y,sx,sy):
        s=''
        for i in range(5):
            a=math.pi/2*i/4; s+=f'<line x1="{x}" y1="{y}" x2="{x+sx*math.cos(a)*46:.0f}" y2="{y+sy*math.sin(a)*46:.0f}" stroke="#2c2117" stroke-width=".7"/>'
        for r_ in (14,26,38):
            pts=[(x+sx*math.cos(math.pi/2*i/4)*r_, y+sy*math.sin(math.pi/2*i/4)*r_) for i in range(5)]
            s+='<path d="M'+' Q'.join(f'{(pts[i][0]+pts[i+1][0])/2+sx*2:.0f},{(pts[i][1]+pts[i+1][1])/2+sy*2:.0f} {pts[i+1][0]:.0f},{pts[i+1][1]:.0f}' if i>=0 else '' for i in range(4)).replace('M Q','M')+'" fill="none" stroke="#2c2117" stroke-width=".7"/>'
        return s
    flour+=web(14,H-14,1,-1)+web(W-14,H-14,-1,-1)
    for _ in range(int(W*H/40000)):
        x=R.uniform(30,W-30); y=R.uniform(90,H-30)
        flour+=''.join(f'<circle cx="{x+R.uniform(-8,8):.0f}" cy="{y+R.uniform(-5,5):.0f}" r="{R.uniform(.8,2):.1f}" fill="#6b5a3a" opacity=".55"/>' for _ in range(4))
fix=B['top']
B['top']=cart+rose(W-70,H-80,38)+scale(34,H-48)+frame
B['bg']=B['bg']+age+flour
D['touched']=1
json.dump(D,open(p,'w'))
print(key,'touched')
