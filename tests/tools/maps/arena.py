# Arena of Khazan: the arena itself, with the gates, the sands, and the pens your opponents come out of.
import json,sys,math,html
key=sys.argv[1]; S=json.load(open(f'/tmp/dm/{key}.spec.json')); P=S['places']
esc=lambda t: html.escape(t,quote=True)
W,H=980,900; cx,cy=490,500; RX,RY=300,220
centre=[k for k,v in P.items() if (v.get('sn') or v['name']) in ('Arena gates','Victory','Defeat','Next fight','Odds & bets') or 'start' in v['secs']]
pens=[k for k in P if k not in centre]
items=[]; loc={}
cs=[s for k in centre for s in P[k]['secs']]
for s in cs: loc[s]=[cx,cy+60]
items.append({'k':'p','z':2,'s':cs,'m':f'<ellipse cx="{cx}" cy="{cy}" rx="{RX-70}" ry="{RY-60}" class="lm-sand"/><text x="{cx}" y="{cy-4}" text-anchor="middle" class="lm-big">THE ARENA</text><text x="{cx}" y="{cy+18}" text-anchor="middle" class="lm-lb">fights, bets, victory and defeat</text>'})
items.append({'k':'p','z':3,'s':cs,'m':f'<rect x="{cx-30}" y="{cy+RY-18}" width="60" height="26" class="lm-room"/><path d="M{cx-18},{cy+RY+8} L{cx-18},{cy+RY-6} Q{cx},{cy+RY-20} {cx+18},{cy+RY-6} L{cx+18},{cy+RY+8}" class="lm-ink"/><text x="{cx}" y="{cy+RY+28}" text-anchor="middle" class="lm-lb">Arena gates</text>'})
n=len(pens)
for i,k in enumerate(pens):
    g=0.32; a=math.pi/2+g+(2*math.pi-2*g)*(i+0.5)/n
    x=cx+RX*math.cos(a); y=cy+RY*math.sin(a)
    for s in P[k]['secs']: loc[s]=[round(x),round(y)]
    t=P[k].get('sn') or P[k]['name']
    w=max(40,len(t)*6.6+10)
    lx=cx+(RX+30)*math.cos(a); ly=cy+(RY+26)*math.sin(a)
    anc='start' if math.cos(a)>0.3 else 'end' if math.cos(a)<-0.3 else 'middle'
    items.append({'k':'p','z':3,'s':P[k]['secs'],'m':f'<rect x="{x-14:.0f}" y="{y-10:.0f}" width="28" height="20" class="lm-room"/><line x1="{x-14:.0f}" y1="{y:.0f}" x2="{x+14:.0f}" y2="{y:.0f}" class="lm-bars"/>'})
    items.append({'k':'l','z':6,'s':P[k]['secs'],'m':f'<text x="{lx:.0f}" y="{ly+4:.0f}" text-anchor="{anc}" class="lm-lb">{esc(t)}</text>'})
CSS='''<style>.lm-ink{fill:none;stroke:#2c2117;stroke-width:1.6}.lm-room{fill:#efe3c6;stroke:#2c2117;stroke-width:2.5}.lm-bars{stroke:#2c2117;stroke-width:1;stroke-dasharray:2 3}
.lm-sand{fill:#ead8ad;stroke:#2c2117;stroke-width:3}.lm-wallr{fill:none;stroke:#2c2117;stroke-width:12}.lm-wallr2{fill:none;stroke:#d8c59a;stroke-width:8}
.lm-lb{font:italic 13px "DejaVu Serif",Georgia,serif;fill:#2c2117;paint-order:stroke;stroke:#efe3c6;stroke-width:4px;stroke-linejoin:round}.lm-big{font:bold 22px "DejaVu Serif",serif;fill:#2c2117;letter-spacing:4px}
.lm-title{font:bold 26px "DejaVu Serif",serif;fill:#2c2117;letter-spacing:3px}</style>'''
head='<defs><radialGradient id="lm-pg" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="#f6eed9"/><stop offset="1" stop-color="#e2d2ae"/></radialGradient></defs>'+CSS
bg=f'<rect width="{W}" height="{H}" fill="url(#lm-pg)"/><ellipse cx="{cx}" cy="{cy}" rx="{RX+14}" ry="{RY+14}" class="lm-wallr"/><ellipse cx="{cx}" cy="{cy}" rx="{RX+14}" ry="{RY+14}" class="lm-wallr2"/><ellipse cx="{cx}" cy="{cy}" rx="{RX-14}" ry="{RY-14}" fill="none" stroke="#2c2117" stroke-width="1.5"/>'
top=f'<text x="22" y="44" class="lm-title">{esc(S["title"].upper())}</text>'
items.sort(key=lambda i:i['z'])
json.dump({'land':1,'base':{'head':head,'bg':bg,'trees':'','top':top},'items':items,'loc':loc,'W':W,'H':H},open(f'/tmp/dm/{key}.items.json','w'))
open(f'/tmp/dm/{key}.full.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{head}{bg}{"".join(i["m"] for i in items)}{top}</svg>')
print(key,'pens',n)
