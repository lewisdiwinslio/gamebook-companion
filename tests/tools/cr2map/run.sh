set -e
cd /tmp/cr2/map && node mkspec.js >/dev/null && python3 mkpe.py >/dev/null && python3 gen.py >/dev/null && python3 cross.py | tail -1
cd /tmp/hand && python3 handrender3.py cr2 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py cr2 land | tail -1 && python3 fixmoves.py cr2 | tail -1 && python3 /tmp/cr2/map/fixroute.py && python3 checkall.py cr2 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.cr2=JSON.parse(fs.readFileSync('/tmp/dm/cr2.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && for i in 1 2; do node full.js cr2 >/dev/null && python3 fixlab.py cr2 | cut -c1-300 && node apply.js /tmp/mx/moves.json; done && node full.js cr2 >/dev/null && python3 overlap.py cr2
rsvg-convert -w 2856 /tmp/dm/cr2.full.svg -o /tmp/cr2map.png
