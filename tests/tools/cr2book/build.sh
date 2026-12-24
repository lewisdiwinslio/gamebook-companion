cd /tmp/cr2/w && python3 - <<'PY'
import json
H=json.load(open('/tmp/cr2/H.json'))
PG={k:v[0]//2+1 for k,v in H.items()}; PG['start']=3
IT=[str(x) for x in json.load(open('/tmp/cr2/italic_eye.json'))['italic']]
s=open('head.js').read()
for i in range(1,5): s+=open(f'd{i}.js').read()+'\n'
s+=open('tail.js').read().replace('__PG__',json.dumps(PG)).replace('__ITALIC__',json.dumps(IT))
open('/home/claude/gamebook/books/cr2.js','w').write(s)
PY
node -e "global.window={};require('/home/claude/gamebook/books/cr2.js');console.log('cr2', Object.keys(window.BOOKS['cr2'].S).length)"
