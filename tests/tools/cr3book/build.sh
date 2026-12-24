cd /tmp/cr3/w && python3 - <<'PY'
import json
H=json.load(open('/tmp/cr3/H.json'))
PG={k:v[0]//2+1 for k,v in H.items()}; PG['start']=13
IT=[str(x) for x in json.load(open('/tmp/cr3/italic_eye.json'))['italic']]
s=open('head.js').read()
for i in range(1,13): s+=open(f'd{i}.js').read()+'\n'
s+=open('tail.js').read().replace('__PG__',json.dumps(PG)).replace('__ITALIC__',json.dumps(IT))
open('/home/claude/gamebook/books/cr3.js','w').write(s)
PY
node -e "global.window={};require('/home/claude/gamebook/books/cr3.js');const S=window.BOOKS['cr3'].S;console.log('cr3', Object.keys(S).length);const miss=[];for(let i=1;i<=600;i++) if(!S[i]) miss.push(i);console.log('missing',miss.join(','))"
