/* every section: entering never skips past a "turn to" or a pick without a tap, and every card has a button or an end */
global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync('/home/claude/gamebook/lwg.js', 'utf8')); require('/home/claude/gamebook/books/lw2.js');
let s = 7; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => [1], sum: a => 0, num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => ''};
const G = window.LWG(api), bk = BOOKS.lw2, bad = [];
for (const sec of Object.keys(bk.S)) {
  const c = {name: 'T', book: bk.title, sys: 'lw', sf: {}}; G.A.lwroll(c); for (const d of ['Camouflage','Hunting','Sixth Sense','Tracking','Healing']) G.A.lwdisc(c, d); G.A.lwarm(c,'0');G.A.lwarm(c,'1');G.A.lwstart(c);
  G.enter(c, sec);
  if (c.g.sec !== sec) bad.push(sec + ': moved on to ' + c.g.sec + ' without a tap');
  const h = G.card(c); if (!c.g.over && !/data-a="lw/.test(h.replace(/data-a="lw(quit|again|rewind|rule|use|wield)"/g, ''))) bad.push(sec + ': no button');
  if (/undefined|NaN|\[object/.test(h)) bad.push(sec + ': bad text ' + (h.match(/.{40}(undefined|NaN|\[object).{20}/) || [''])[0]);
}
console.log(bad.length, bad.join('\n'));
