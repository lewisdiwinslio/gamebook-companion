# the roads, tracks, sea lanes and streets of Bloodfeud of Altheus, one per pair of places the book joins
import json
SEA={frozenset(p) for p in [('cenchr','storm1'),('crommyon','storm1'),('storm1','washed'),('ceos','piraeus'),('ceos','cythnos'),
 ('cythnos','delos'),('cythnos','melos'),('delos','thera'),('melos','thera'),('cythera','thera'),('cythera','talos'),('crete','talos')]}
# the bard's street forks (137): the right-hand way runs out round the edge of the city to the grand houses and the chained dog
VIA={frozenset(('a_bard','a_dog')):['a_bard','ab1','ab2','ab3','a_dog']}
pre=lambda k:k[:2] if k[:2] in ('a_','p_','d_') else ''
ROADS=[]
for a,b in json.load(open('/tmp/cr1/map/pedges.json')):
    if pre(a)!=pre(b): continue
    f=frozenset((a,b))
    k='sail' if f in SEA else 'lane' if pre(a) in ('a_','p_') else 'path'
    ROADS.append(('',VIA.get(f,[a,b]),k))
