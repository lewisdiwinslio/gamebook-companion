set -e
cd /tmp/gq1/map && python3 mkpe.py >/dev/null && python3 gen.py >/dev/null && python3 cross.py | tail -1
cd /tmp/hand && python3 handrender3.py gq1 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py gq1 land | tail -1 && python3 fixmoves.py gq1 | tail -1 && python3 /tmp/gq1/map/fixroute.py && python3 checkall.py gq1 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.gq1=JSON.parse(fs.readFileSync('/tmp/dm/gq1.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js gq1 >/dev/null && python3 overlap.py gq1
rsvg-convert -w 2400 /tmp/dm/gq1.full.svg -o /tmp/gq1map.png
