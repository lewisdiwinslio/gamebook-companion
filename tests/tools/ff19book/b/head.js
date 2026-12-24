/* Steve Jackson (Paul Mason and Steve Williams), Demons of the Deep (Fighting Fantasy 19, Puffin, 1986). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {pearl:'Black Pearl', glow:'Glowfish', axe:'Axefish', saw:'Sawfish', bore:'Borefish', knife:'Knifefish', ring:'Ring of Protection against Poison', claw:'Crab\u2019s Claw', crown:'Jade Crown', trident:'Trident', bottle:'Blue Bottle for Greylock', harpoon:'Harpoon', redsword:'Red-glowing Sword', necklace:'Sea Hag\u2019s Necklace', ice:'Crystal of Ice', atl:'Crown of Atlantis'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const SK = (y, n, q) => ({t:'skill', y:A(y), n:A(n), q});
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const prov = n => ({t:'prov', n});
const pay = n => ({t:'pay', n});
const has = x => 'has:' + x;
def('start', note('You start with a sword, leather armor and a bag holding Provisions for ten meals (eat one at any time except in a battle for 4 Stamina). There is no potion. Captain Bloodaxe throws you overboard with your hands tied.'), to(1));
const LK = (y, n, q) => iff('charm', ch('Use the Lucky Charm, or Test your Luck?', ['Use the Lucky Charm: you are Lucky, with no roll', [fn('charmUse')].concat(A(y))], ['Test your Luck', [luck(y, n, q)]]), luck(y, n, q));
