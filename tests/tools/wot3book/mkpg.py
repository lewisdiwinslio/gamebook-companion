import json
G = json.load(open('/tmp/wot3/heads_fix.json'))
pg = [int(G[str(k)][0][:3]) + 1 for k in range(1, 421)]
open('/tmp/wot3/pg.txt', 'w').write(' '.join(map(str, pg)))
print(pg[:5], pg[-3:])
p = '/tmp/wot3/w/tail.js'
t = open(p).read()
a = "S.start = {s:[note('Read the opening of the book (Background, Combat, the Skills and the Special Rules for Book 3) in your copy, then begin at section 1.'), to(1)]};"
b = """S.start = {s:[iff('f:exp3', [unflag('exp3'), roll('Experience in the Way of the Tiger: one die (Special Rules for Book 3).', 1, [1, 1, [note('No change to your Modifiers.')]], [2, 3, [stat('pm', 1, 'experience')]], [4, 5, [stat('tm', 1, 'experience'), stat('km', 1, 'experience')]], [6, 6, [stat('tm', 2, 'experience')]])]),
  note('Read the opening of the book (Background, Combat, the Skills and the Special Rules for Book 3) in your copy, then begin at section 1.'), to(1)]};"""
assert a in t
t = t.replace(a, b)
open(p, 'w').write(t)
