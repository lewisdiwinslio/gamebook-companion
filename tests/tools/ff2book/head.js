/* Steve Jackson, The Citadel of Chaos (Fighting Fantasy 2, Puffin, 1983). Sections 1 to 400.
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
const SPELLS = [['Creature Copy', 'Conjures a copy of the creature you fight, under your control.'], ['E.S.P.', 'Reads a creature\'s mind or tells what lies behind a door; may mislead.'], ['Fire', 'Conjures fire: an explosion or a wall of flame.'], ['Fool\'s Gold', 'Turns rock into what looks like gold, for a short time.'], ['Illusion', 'A convincing illusion; best against intelligent creatures.'], ['Levitation', 'Frees you, an object or a foe from gravity.'], ['Luck', 'Restores Luck by half its Initial score. Any time except in a battle.'], ['Shielding', 'An invisible shield against physical things, not magic.'], ['Skill', 'Restores Skill by half its Initial score. Any time except in a battle.'], ['Stamina', 'Restores Stamina by half its Initial score. Any time except in a battle.'], ['Strength', 'Great strength, but hard to control.'], ['Weakness', 'Turns strong creatures into weaklings; does not work on all.']];
const SN = s => s + ' Spell';
/* an option that casts a spell: shown only when you have that spell (and can speak) */
const sp = (s, label, n) => [label, [fn('cast', {s}), to(n)], 'spell:' + s];
const nosp = (...ss) => 'nosp:' + ss.join(',');
const nohave = (...it) => it.map(x => '!has:' + x);
const I = {mirror:'Silver Mirror', fleece:'Golden Fleece', myriad:'Pocket Myriad', ointment:'Jar of Ointment', copper:'Copper Key', silver:'Silver Key', green:'Green Key', spider:'Spider-Man in a Jar', berries:'Small Berries', amulet:'Charmed Amulet', hogweed:'Vial of Hogweed Essence', brush:'Hairbrush', fireWine:'Sample of Fire Wine', potion:'Potion of Magic', scroll:'Scroll of Parchment', ring:'Ring of Swordsmanship', dagger:'Enchanted Throwing Dagger', wine:'Bottle of Wine', plate:'Enchanted Breastplate',
  sun:'Sun-Sword', battle:'Magic Battlesword'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
def('start', note('You start with a sword, leather armor, a lantern and a backpack, no Provisions and no potion. Your spells are listed under Items; Luck, Skill and Stamina Spells can be cast at any time except in a battle.'), to(1));
