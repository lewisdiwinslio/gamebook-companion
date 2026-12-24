# the roads, tracks, sea lanes and streets of Bloodfeud of Altheus, one per pair of places the book joins
import json
SEA={frozenset(p) for p in [('cenchr','storm1'),('crommyon','storm1'),('storm1','washed'),('ceos','piraeus'),('ceos','cythnos'),
 ('cythnos','delos'),('cythnos','melos'),('delos','thera'),('melos','thera'),('cythera','thera'),('cythera','talos'),('crete','talos')]}
# Athens, as the book walks it: from the gate the road runs left to the stoning and on into the city (the storm), right to
# the bard. Past the bard the street divides (137): left into the poor dwellings (the storm), right to the grand houses and
# the chained dog. At the crossroads after the storm (198) the road turns sharply right (deep in the city) and a narrower
# street runs straight ahead (the dog).
VIA={frozenset(('a_bard','a_dog')):['a_bard','afork','ab1','a_dog'],frozenset(('a_bard','a_storm')):['a_bard','afork','a_storm']}
pre=lambda k:k[:2] if k[:2] in ('a_','p_','d_') else ''
ROADS=[]
for a,b in json.load(open('/tmp/cr1/map/pedges.json')):
    if pre(a)!=pre(b): continue
    f=frozenset((a,b))
    k='sail' if f in SEA else 'lane' if pre(a) in ('a_','p_') else 'path'
    ROADS.append(('',VIA.get(f,[a,b]),k))
