# For books whose map was one box per event: group the sections into real places.
# A step by a choice to go somewhere (a door, a path, a street, stairs...) moves you; anything else (a fight,
# a roll, a reward, a death) happens where you already are.
import json,sys,re,collections
key=sys.argv[1]; S=json.load(open(f'/tmp/dm/{key}.spec.json'))
names={}
for p in S['places'].values():
    for s in p['secs']: names.setdefault(s,p['name'])
MOVE=re.compile(r"\b(door|doorway|corridor|passage|tunnel|path|road|street|alley|way|go|goes|going|enter|leave|exit|walk|run|flee|follow|climb|swim|stairs?|steps|ladder|up|down|left|right|ahead|straight|back|return|north|south|east|west|into|inside|outside|out|through|towards?|tavern|inn|shop|square|gate|bridge|river|forest|wilderness|room|hall|chamber|cave|well|hole|pit|crawl|cross|head|visit|explore|turn|continue|on\b)",re.I)
EV=re.compile(r"\b(fight|attack|kill|talk|ask|pay|buy|sell|give|take|cast|spell|roll|bet|play|accept|refuse|agree|drink|eat|search|open the box|pick|read|wait)\b",re.I)
lab=collections.defaultdict(list)
for a,b,l in S.get('labels',[]): lab[(a,b)].append(l)
E=set((a,b) for a,b in S['edges'] if a!=b)
def kind(a,b):
    ls=lab.get((a,b))
    if not ls: return 'e'
    for l in ls:
        if MOVE.search(l) and not EV.search(l): return 'm'
    return 'e'
K={e:kind(*e) for e in E}
inn=collections.defaultdict(list)
for (a,b),k in K.items(): inn[b].append((a,k))
pr={s:s for s in S['sections']}
def f(x):
    while pr[x]!=x: pr[x]=pr[pr[x]]; x=pr[x]
    return x
start='start' if 'start' in pr else S['sections'][0]
for _ in range(6):
    for b in S['sections']:
        if b==start: continue
        ins=inn.get(b,[])
        if not ins: continue
        if any(k=='m' for a,k in ins): continue
        src={f(a) for a,k in ins}
        if len(src)==1: pr[f(b)]=list(src)[0]
grp=collections.defaultdict(list)
for s in S['sections']: grp[f(s)].append(s)
# a group nobody walks into, reached from several places (a shared death or result) is not a place
walkin=collections.Counter()
for (a,b),k in K.items():
    if k=='m' and f(a)!=f(b): walkin[f(b)]+=1
outs=collections.Counter(a for (a,b) in E)
places={}; outcome={}
for r,m in grp.items():
    if r==f(start) or (walkin[r]>0 and any(outs[x] for x in m)): places[r]=m
    else: outcome[r]=m
# outcome sections take the place they were reached from
for r,m in outcome.items():
    src=[f(a) for b in m for a,k in inn.get(b,[]) if f(a) in places]
    if src:
        tgt=collections.Counter(src).most_common(1)[0][0]; places[tgt]=places[tgt]+m
pl={s:r for r,m in places.items() for s in m}
links={}
for (a,b),k in K.items():
    A,B=pl.get(a),pl.get(b)
    if not A or not B or A==B: continue
    kk=tuple(sorted((A,B)))
    if k=='m': links[kk]='w'
    else: links.setdefault(kk,'j')
old=S['places']; oldpos={}
for p in old.values():
    for s in p['secs']: oldpos[s]=(p['x'],p['y'])
NP={}
for r,m in places.items():
    head=r
    nmh=names.get(head) or next((names[s] for s in m if names.get(s)),'')
    x,y=oldpos.get(head,(0,0))
    NP[r]={'x':x,'y':y,'name':nmh,'sn':nmh,'kind':'room','secs':m}
S['places']=NP; S['links']=[[a,b,t] for (a,b),t in links.items()]; S['fmt']='regrouped'
json.dump(S,open(f'/tmp/dm/{key}.spec.json','w'))
print(key,'sections',len(S['sections']),'places',len(NP),'walks',sum(1 for t in links.values() if t=='w'),'jumps',sum(1 for t in links.values() if t=='j'))
