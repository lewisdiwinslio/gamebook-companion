/* J. H. Brennan, Tomb of Nightmares (GrailQuest 7, 1986). Sections 1 to 224, Merlin's call, PIP TRIUMPHANT, the
   Dreamtime (d2 to d12), and the SECRET DOORS table (pages 186 and 187): a search in any section, one die, 4 or more.
   Magic from Pip's Combined Spell Book (page 179).
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG=__PG__; PG.start = 3;
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost','dead','peace','bribed']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no, alt) => Object.assign({t:'secret', q, to:String(too), no:A(no)}, alt ? {alt} : {});
const count = (k, n) => ({t:'count', k, n});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const WAKE = [fn('dreamBack')];
