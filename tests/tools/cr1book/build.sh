cd /tmp/cr1/w && python3 - <<'PY'
import json
PG=json.load(open('/tmp/cr1/PGpdf.json')); PG['start']=4
IT=json.load(open('/tmp/cr1/italic.json'))
s=open('head.js').read()
for i in range(1,15): s+=open(f'd{i}.js').read()+'\n'
s+=open('tail.js').read().replace('__PG__',json.dumps(PG)).replace('__ITALIC__',json.dumps(IT))
open('/home/claude/gamebook/books/cr1.js','w').write(s)
PY
node -e "global.window={};require('/home/claude/gamebook/books/cr1.js');console.log('cr1', Object.keys(window.BOOKS['cr1'].S).length)"
