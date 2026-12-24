import json,re,subprocess
raw=json.load(open('secs.json'))
js=subprocess.run(['node','-e',"""global.window={};require('/home/claude/gamebook/books/wot1.js');const S=window.BOOKS.wot1.S;const out={};
function walk(a,o){if(!Array.isArray(a))return;for(const x of a){if(!x||typeof x!=='object')continue;
 if(x.t==='atk'){if(x.def!=null)o.push(x.def);(x.foes||[]).forEach(f=>o.push(f.def));}
 if(x.t==='fa'){if(typeof x.def==='object')Object.values(x.def).forEach(v=>o.push(v));else o.push(x.def);}
 if(x.t==='roll'){const m=(x.q||'').match(/Defen[cs]e is (\\d+)|more than (\\d+)|less than (\\d+)/);if(m)o.push(+(m[1]||m[2]||m[3]));}
 for(const k of ['y','n','win','miss','hit','then','dead','none'])walk(x[k],o);if(x.t==='choose')for(const op of x.o)walk(op[1],o);if(x.tbl)for(const r of x.tbl)walk(r[2],o);}}
for(const id in S){const o=[];walk(S[id].s,o);out[id]=o;}console.log(JSON.stringify(out));"""],capture_output=True,text=True).stdout
M=json.loads(js)
for k in sorted(raw,key=int):
    t=raw[k]
    d=[int(x) for x in re.findall(r"Defence[^0-9.]{0,60}?(\d{1,2})(?!\d)",t)]
    mine=set(M.get(k,[]))
    miss=[x for x in d if x not in mine]
    if miss: print(k,'ocr',d,'mine',sorted(mine))
