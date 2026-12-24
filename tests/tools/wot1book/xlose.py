import json,re,subprocess
raw=json.load(open('secs.json'))
js=subprocess.run(['node','-e',"""global.window={};require('/home/claude/gamebook/books/wot1.js');const S=window.BOOKS.wot1.S;const out={};
function walk(a,o){if(!Array.isArray(a))return;for(const x of a){if(!x||typeof x!=='object')continue;
 if(x.t==='ep')o.ep.push(x.n);if(x.t==='stat')o.st.push(x.k+':'+x.n);if(x.t==='gold')o.g.push(x.n);if(x.t==='atk')o.atk.push([x.kind,x.def,x.end,(x.foes||[]).map(f=>f.def+'/'+f.end).join(',')]);if(x.t==='fa')o.fa.push([x.def,x.dmg]);if(x.t==='foeSet')o.hurt.push(x.hurt);
 for(const k of ['y','n','win','miss','hit','then','dead','none'])walk(x[k],o);if(x.t==='choose')for(const op of x.o)walk(op[1],o);if(x.tbl)for(const r of x.tbl)walk(r[2],o);}}
for(const id in S){const o={ep:[],st:[],g:[],atk:[],fa:[],hurt:[]};walk(S[id].s,o);out[id]=o;}console.log(JSON.stringify(out));"""],capture_output=True,text=True).stdout
M=json.loads(js)
for k in sorted(raw,key=int):
    t=raw[k]; m=M.get(k)
    loses=[int(x) for x in re.findall(r"[Ll]ose\W{0,3}(\d{1,2})\s*(?:points? of )?(?:Endurance|End)",t)]
    rest=[int(x) for x in re.findall(r"[Rr]estore (?:up to )?(\d{1,2})",t)]+[int(x) for x in re.findall(r"regain up to\W{0,3}(\d{1,2})",t)]
    eps=[-x for x in m['ep'] if x<0]; epp=[x for x in m['ep'] if 0<x<99]
    if sorted(loses)!=sorted(eps): print(k,'LOSE ocr',loses,'mine',eps)
    if sorted(rest)!=sorted(epp) and not (rest==[] and epp): print(k,'RESTORE ocr',rest,'mine',epp)
