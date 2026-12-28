/* Steve Jackson, House of Hell (Fighting Fantasy 10, Puffin, 1984). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.spare && f.spare.to) f.spare.to = A(f.spare.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {golden:'Golden Key', iron27:'Cast-iron Key (27)', kris:'Kris Knife', brandy:'Hip-flask of Brandy', garlic:'Garlic', ring:'Gold Ring with Rubies', pentacle:'Pentacle (66)', dagger:'Pearl-handled Dagger', flask:'Flask of Black Liquid', box:'Leather Box', rope:'Frayed Knotted Rope', portraits:'Book of Portraits',
  branch:'Length of Branch', opener:'Letter-opener', knife:'Meat-knife', kknife:'Kitchen Knife', sdagger:'Silver Dagger'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const wield = c => (c.sorW && c.sorW.n) || '';
def('start', note('You start with no weapon, no Provisions and no potion: your Skill in a fight is 3 below your Initial Skill until you find a WEAPON. Your Fear starts at 0; if it reaches your most Fear, you are frightened to death.'), to(1));
