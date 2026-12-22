s=open('sor1.js').read()
def T(q,lab,call): return "ch('%s', ['%s', [%s]])"%(q,lab,call)
reps=[
 ("def(123, fn('night')","def(123, "+T('Do night creatures find you?','Roll one die',"fn('night')")),
 ("def(142, fn('smash')","def(142, "+T('Smash the lock.','Roll two dice',"fn('smash')")),
 ("def(270, fn('bees')","def(270, "+T('The bees swarm round you.','Roll one die',"fn('bees')")),
 ("def(277, fn('fall277')","def(277, "+T('The fall: will you be hurt?','Roll two dice',"fn('fall277')")),
 ("def(366, cost(1), fn('bites366')","def(366, cost(1), "+T('The snakes bite.','Roll one die',"fn('bites366')")),
 ("def(417, cost(5), fn('bites417')","def(417, cost(5), "+T('The snakes bite.','Roll one die',"fn('bites417')")),
 ("if(!c.g._rq.length){ delete c.g._rq; return []; } return [fn('ransack1')","if(!c.g._rq.length){ delete c.g._rq; return []; } return ["+T('The next item.','Test your Luck for it',"fn('ransack1')")),
 ("if(i < 2) return [fn('gob407r', {i})","if(i < 2) return ["+T('Will this Goblin flee?','Roll two dice',"fn('gob407r', {i})")),
]
for a,b in reps:
    print(s.count(a), a[:40]); s=s.replace(a,b)
open('sor1.js','w').write(s)
