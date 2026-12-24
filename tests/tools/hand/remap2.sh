k=$1
bash /tmp/remap.sh $k
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M['$k']=JSON.parse(fs.readFileSync('/tmp/dm/$k.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');"
cd /tmp/mx && for i in 1 2; do node full.js $k >/dev/null && python3 fixlab.py $k | cut -c1-300 && node apply.js /tmp/mx/moves.json; done && node full.js $k >/dev/null && python3 overlap.py $k
