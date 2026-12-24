/* Ian Livingstone, Temple of Terror (Fighting Fantasy 14, Puffin, 1985). Sections 1 to 400.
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
const SP = {od:'Open Door Spell', sleep:'Creature Sleep Spell', arrow:'Magic Arrow Spell', lang:'Language Spell', read:'Read Symbols Spell', light:'Light Spell', fire:'Fire Spell', jump:'Jump Spell', trap:'Detect Trap Spell', water:'Create Water Spell'};
const I = {silver:'Silver Dragon', bone:'Bone Dragon', crystal:'Crystal Dragon', gold:'Gold Dragon', ebony:'Ebony Dragon', hammer:'War-hammer', canister:'Water Canister', medal:'Gold Medallion with a Heart', mirror:'Mirror', tapestry:'Phoenix Tapestry', mask:'Ebony Facemask', tooth:'Giant Sandworm\u2019s Tooth', armband:'Silver Armband with an Emerald', bracelet:'Bracelet of Mermaid Scales', goblet:'Clay Goblet', telescope:'Brass Telescope', button:'Silver Button', pearl:'Pearl', bell:'Handbell', gkey:'Golden Key', ikey:'Large Iron Key', ring:'Copper Ring', bow:'Bow and Arrows', knife:'Knife', dagger:'Sacrificial Dagger', helmet:'Iron Helmet'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const cast = (k, n, to_, test) => [`Cast ${SP[k].replace(/ Spell$/, '')} (${n ? n + ' Stamina' : 'no Stamina'})`, to_, test || ('has:' + SP[k])];
def('start', note('You start with a sword, leather armor, a backpack, a lantern and Provisions for ten meals (eat one at any time except in a battle for 4 Stamina). There is no potion in this book. You are resting in Stonebridge when Yaztromo comes to ask for a volunteer.'), to(1));
const SK = (y, n, q) => ({t:'skill', y:A(y), n:A(n), q});
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const prov = n => ({t:'prov', n});
const pay = n => ({t:'pay', n});
const letter = L => [flag('l' + L), note(`You have now seen the letter ${L} of the Messenger of Death.`)];
