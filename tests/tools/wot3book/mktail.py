t = open('/tmp/wot3/w/tail.js').read()
old = """    return [{t:'roll', q:'The halvorcs jab at you: one die, 1 or 2 and you are hit.', n:1, tbl:[[1, 2, hit.concat([back])], [3, 6, [back]]]}]; }
};"""
new = open('/tmp/wot3/tail_dbl.txt').read()
assert old in t
t = t.replace(old, new)
t += open('/tmp/wot3/tail_book.txt').read().replace('@@PG@@', open('/tmp/wot3/pg.txt').read().strip())
open('/tmp/wot3/w/tail.js', 'w').write(t)
print('ok')
