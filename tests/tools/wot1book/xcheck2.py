import json,re,subprocess
raw=json.load(open('secs_raw.json'))
MISS=[9,46,56,64,101,102,122,152,280,281,288,294,332,333,354,356,364,378,379,386,391,408,411,414]
def nums(t):
    t=t.replace('\n',' ')
    return set(int(x) for x in re.findall(r"[Tt]\s*u\s*r\s*n\s*\.?\s*t\s*o[\s\W]{0,12}?(\d{1,3})(?!\d)",t)) | set(int(x) for x in re.findall(r"\(\s*[Tt]urn\s*to\W{0,3}\(?(\d{1,3})",t))
js=subprocess.run(['node','-e',"""global.window={};require('/home/claude/gamebook/books/wot1.js');const S=window.BOOKS.wot1.S;const out={};
function walk(a,set){if(!Array.isArray(a))return;for(const x of a){if(!x||typeof x!=='object')continue;if(x.t==='goto')set.add(Number(x.to));
for(const k of ['y','n','win','miss','hit','then','dead','none'])walk(x[k],set);if(x.t==='choose')for(const o of x.o)walk(o[1],set);if(x.tbl)for(const r of x.tbl)walk(r[2],set);if(x.then&&!Array.isArray(x.then))for(const k in x.then)walk(x.then[k],set);}}
for(const id in S){const s=new Set();walk(S[id].s,s);out[id]=[...s];}console.log(JSON.stringify(out));"""],capture_output=True,text=True).stdout
mine={int(k):set(v) for k,v in json.loads(js).items() if k!='start'}
groups=[]; 
for k in sorted(int(x) for x in raw):
    g=[k]; n=k+1
    while n in MISS: g.append(n); n+=1
    groups.append(g)
bad=0
for g in groups:
    a=set().union(*[mine.get(k,set()) for k in g]) - set(g); b=nums(raw[str(g[0])]) - set(g)
    if a!=b: bad+=1; print(g,'mine-only',sorted(a-b),'ocr-only',sorted(b-a))
print('groups',len(groups),'differ',bad)
