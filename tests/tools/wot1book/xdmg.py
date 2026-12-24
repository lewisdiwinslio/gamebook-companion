import json,re,subprocess
raw=json.load(open('secs.json'))
js=subprocess.run(['node','-e',"""global.window={};require('/home/claude/gamebook/books/wot1.js');const S=window.BOOKS.wot1.S;const out={};
function walk(a,o){if(!Array.isArray(a))return;for(const x of a){if(!x||typeof x!=='object')continue;
 if(x.t==='fa'){o.push(x.dmg);Object.values(x.dmgs||{}).forEach(v=>o.push(v));}
 for(const k of ['y','n','win','miss','hit','then','dead','none'])walk(x[k],o);if(x.t==='choose')for(const op of x.o)walk(op[1],o);if(x.tbl)for(const r of x.tbl)walk(r[2],o);}}
for(const id in S){const o=[];walk(S[id].s,o);out[id]=o;}console.log(JSON.stringify(out));"""],capture_output=True,text=True).stdout
M=json.loads(js)
for k in sorted(raw,key=int):
    t=raw[k].replace('Dice','Die')
    d=re.findall(r"(\d)\s*Die\s*(?:([+-])\s*(\d))?",t)
    ocr=sorted(set(f"{a}D{(s+n) if s else ''}" for a,s,n in d))
    mine=sorted(set(M.get(k,[])))
    if ocr and set(ocr)!=set(mine): print(k,'ocr',ocr,'mine',mine)
