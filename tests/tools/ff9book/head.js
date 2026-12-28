/* Ian Livingstone, Caverns of the Snow Witch (Fighting Fantasy 9, Puffin, 1984). Sections 1 to 400.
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
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo','noLossTo','champLose']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {stick:'Carved Rune Stick', garlic:'Garlic', hammer:'War-hammer', spear:'Spear', dagger:'Dagger', fish:'Salted Fish', candle:'Candle', tinder:'Tinder-box', horn:'Ground Minotaur Horn', flute:'Silver Flute', shield:'Shield', egg:'Dragon Egg', sling:'Sling and Iron Balls', discSq:'Square Metal Disc', discCi:'Circular Metal Disc', discSt:'Star-shaped Metal Disc', cloak:'Mountain Elf\'s Cloak', key:'Iron Key', helmet:'Horned Helmet', boots:'Elfin Boots', amulet:'Amulet of Courage', arrows:'Three Silver Arrow Heads', armband:'Copper Armband', teeth:'Box of Teeth', lizard:'Jar of Pickled Lizards\' Tails', gold600:'Treasure'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
def('start', note('You start with a sword, leather armor, a backpack, 10 Provisions and one potion. You have been hired to hunt down the beast that attacked the outpost.'), to(1));
