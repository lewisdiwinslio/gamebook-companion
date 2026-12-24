/* Mark Smith and Jamie Thomson, Assassin! (The Way of the Tiger 2, 1985). Sections 1 to 420.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by wotg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const stat = (k, n, why) => ({t:'stat', k, n, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n});
const drop = (...n) => ({t:'drop', n});
const skill = n => ({t:'skill', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fate = (q, y, n) => ({t:'fate', q, y:A(y), n:A(n)});
/* a roll of the dice: rows [lo, hi, steps] */
const roll = (q, n, ...rows) => { const o = rows.length && !Array.isArray(rows[rows.length-1]) ? rows.pop() : {}; return Object.assign({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])}, o); };
const foe0 = (id, n, end) => ({t:'foeSet', id, n, end});
/* your attack: kind punch | kick | throw | shuriken | other; the foe's Defense against it and Endurance (kept from section to section by id) */
const atk = (kind, id, n, def, end, o) => { const s = Object.assign({t:'atk', kind, id, n, def, end}, o||{}); for(const k of ['win','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
/* his attack on you: your Defense, his damage */
const fa = (n, def, dmg, o) => { const s = Object.assign({t:'fa', n, def, dmg}, o||{}); for(const k of ['dead','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
const hurtFoe = (id, n, end, hurt) => ({t:'foeSet', id, n, end, hurt});
const bonus = (n, why) => ({t:'bonus', n, why});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, q, o) => Object.assign({t:'lose', n, q}, o||{});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const ACRO = ['skill:Acrobatics', '!f:brokenArm'], ARROW = 'skill:Arrow Cutting', POIS = 'skill:Immunity to Poisons', FEIGN = 'skill:Feigning Death', ESC = 'skill:Escapology', NEED = 'skill:Poison Needles', LOCK = 'skill:Picking Locks', CLIMB = 'skill:Climbing', SHUR = 'shur>=1';
