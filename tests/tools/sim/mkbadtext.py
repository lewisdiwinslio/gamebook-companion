# Make copies of the engine simulations that also look at every card's visible text for "undefined", "NaN", "null",
# "[object Object]" or "Infinity", which mean the guide showed a value it did not have. Prints BADTEXT n at the end.
import sys
INJ = """const h = G.card(c); { const _t = h.replace(/<style[\\s\\S]*?<\\/style>/g,'').replace(/<script[\\s\\S]*?<\\/script>/g,'').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' '); const _m = _t.match(/.{0,50}(\\bundefined\\b|\\bNaN\\b|\\[object Object\\]|\\bnull\\b|Infinity).{0,50}/); if(_m){ global.__BADT = global.__BADT || {}; const _k = (c.g && c.g.sec) + ''; if(!global.__BADT[_k]) global.__BADT[_k] = _m[0].replace(/\\s+/g,' '); } }"""
EXIT = "process.on('exit',()=>{const b=global.__BADT||{};const k=Object.keys(b);console.log('BADTEXT '+k.length+(k.length?' '+JSON.stringify(k.slice(0,6).map(x=>x+': '+b[x])):''))});\n"
for n in sys.argv[1:]:
    s = open(f'/tmp/sim/{n}.js').read()
    assert 'const h = G.card(c);' in s, n
    s = s.replace('const h = G.card(c);', INJ)
    # the harness stubs must return text, as the app's do, or their "undefined" would be counted
    for a, b in [("lastRoll: () => {}", "lastRoll: () => ''"), ("mapView: () => {}", "mapView: () => ''"), ("pdfOpen: () => {}", "pdfOpen: () => ''")]:
        s = s.replace(a, b)
    open(f'/tmp/sim/_t_{n}.js', 'w').write(EXIT + s)
