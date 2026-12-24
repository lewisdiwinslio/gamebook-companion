/* J. Butterfield, D. Honigmann and P. Parker, At the Court of King Minos (The Cretan Chronicles 2, 1985). Paragraphs 1 to 540.
   Game mechanics only: no text from the book is reproduced here; read each paragraph in your copy. Step types are run by crg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const hon = (n, why) => ({t:'hon', n, why}), sh = (n, why) => ({t:'sh', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const weapon = (n, m, p, o) => Object.assign({t:'weapon', n, m, p}, o||{}), armor = (n, m, p, k) => ({t:'armor', n, m, p, k});
const god = (g, v, o) => Object.assign({t:'god', g, v}, o||{}), patron = g => ({t:'patron', g});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const pat = (g, y, n) => iff('patron:' + g, y, n);
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const wound = (n, why, zeus) => ({t:'wound', n, why, zeus});
const strip = k => ({t:'strip', k});
/* a fight: foes [[name, Might, Protection, {human, wd}]...]; o: see crg.js */
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:foes.map(([n, m, p, x]) => Object.assign({n, m, p}, x||{}))}, o||{});
  for(const k of ['win']) if(f[k]!=null) f[k] = A(f[k]); for(const k of ['retreat','surrender','atSW','atSW1','zeus','youSW']){ if(f[k] === false) delete f[k]; else if(f[k]!=null) f[k] = String(f[k]); } return f; };
const aid = (q, cost, y, n, o) => Object.assign({t:'aid', q, y:A(y), n:A(n)}, typeof cost === 'string' ? {dice:cost} : {cost}, o||{});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = (x, zeus) => ({t:'die', x, zeus:zeus != null ? String(zeus) : undefined});
const nohint = (h, s, back, why) => fn('nohint', {h, s, back:String(back), why});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const hu = {human:true};
const endu = (n, why) => fn('endu', {n, why}), intel = (n, why) => fn('intel', {n, why});
const stash = () => fn('stashAll'), mBon = (n, k) => fn('mBon', {n, k});
const dir = (q, ...o) => ch(q || 'Which way?', ...o);
const lab = {};
