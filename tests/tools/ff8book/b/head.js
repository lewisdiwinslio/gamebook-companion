/* Steve Jackson (the American game designer), Scorpion Swamp (Fighting Fantasy 8, Puffin, 1984). Sections 1 to 400.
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
const I = {berry:'Antherica Berry', magnet:'Golden Magnet', jewel:'Violet Jewel', chain:'Gold Chain', horn:'Horn of a Unicorn', claws:'Dire Beast Claws', seeds:'Sword Tree Seeds', cloak:'Red Cloak', helmet:'Ranger\u2019s Helmet', dagger:'Dagger', prov:'Provisions (the Ranger\u2019s)', feathers:'Parrot Feathers',
  amWolf:'Wolf Amulet', amFrog:'Frog Amulet', amFlower:'Flower Amulet', amSpider:'Spider Amulet', amBird:'Bird Amulet', amFalse:'False Bird Amulet', chainmail:'Chainmail'};
const AMULETS = [I.amWolf, I.amFrog, I.amFlower, I.amSpider, I.amBird];
const SPELL = s => s + ' Spell';
const KINDS = {N:['Skill', 'Stamina', 'Luck', 'Fire', 'Ice', 'Illusion'], G:['Friendship', 'Growth', 'Bless'], E:['Fear', 'Withering', 'Curse']};
const ALLSP = [...KINDS.N, ...KINDS.G, ...KINDS.E];
/* an option that casts a spell: shown only when you hold that Spell Gem */
const sp = (s, label, n) => [label, [fn('cast', {s}), to(n)], 'spell:' + s];
/* a numbered clearing: "If you have been here before, turn to …" */
const CLEAR = (n, before, ...steps) => iff('f:c' + n, [to(before)], [flag('c' + n), ...steps]);
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const amCount = c => AMULETS.filter(x => inv(c).includes(x)).length;
const MAGIC = c => inv(c).filter(x => / Spell$/.test(x) || AMULETS.includes(x) || [I.magnet, I.horn, I.amFalse].includes(x) || /^Potion of /.test(x));
const TRADE = c => inv(c).filter(x => / Spell$/.test(x) || AMULETS.includes(x) || [I.magnet, I.horn, I.amFalse, I.jewel].includes(x) || /^Potion of /.test(x));
def('start', note('You start with a sword, chainmail and a backpack, and the Brass Ring: you always know which way is north, and it grows warm near evil. There are no Provisions in this book: Skill, Stamina and Luck Spells are your healing, and you may cast them on yourself (from Items) at any time except in a battle.'), to(1));
