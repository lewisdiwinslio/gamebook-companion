set -e
cd /tmp/lw2/map && python3 gen.py >/dev/null
cd /tmp/hand && python3 handrender3.py lw2 | grep -v "^  jump"
cd /tmp/dm && python3 touch.py lw2 land | tail -1 && python3 fixmoves.py lw2 | tail -1 && python3 checkall.py lw2 | tail -1
node -e "
const fs=require('fs');const f='/home/claude/gamebook/books/maps.js';const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('window.BOOKMAPS = ');const head=t.slice(0,i);let body=t.slice(i+'window.BOOKMAPS = '.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);
const M=JSON.parse(body);M.lw2=JSON.parse(fs.readFileSync('/tmp/dm/lw2.items.json','utf8'));
fs.writeFileSync(f,head+'window.BOOKMAPS = '+JSON.stringify(M)+';\n');console.log('maps', Object.keys(M).length);"
cd /tmp/mx && node full.js lw2 >/dev/null && python3 overlap.py lw2
rsvg-convert -w 2400 /tmp/dm/lw2.full.svg -o /tmp/lw2map.png
