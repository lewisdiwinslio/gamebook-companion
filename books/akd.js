/* Deluxe Arena of Khazan (Ken St. Andre, Flying Buffalo 2017), built on the original's sections with every change the Deluxe text makes.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Also offers the book's own Appendix of generic opponents and the Trollhalla "Appendix of Gladiators & Fighters" as ready-made foes. */
window.BOOKS = window.BOOKS || {};
(function(){
const base = window.BOOKS.ak;
const S = JSON.parse(JSON.stringify(base.S));
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const A = x => Array.isArray(x) ? x.map(y => typeof y==='string' ? to(y) : y) : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o: o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: A(pass), fail: fail==null ? [] : A(fail)});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: A(pass), fail: A(fail)});
const flag = (k, v) => ({t:'setFlag', k, v});

/* find steps inside a section */
const walk = (x, fn) => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(y => walk(y, fn)); fn(x); for(const k in x) walk(x[k], fn); };
const each = (id, test, fn) => walk(S[id].s, x => { if(test(x)) fn(x); });
const foeOf = id => { let f = null; each(id, x => x.t==='akFoe', x => { if(!f) f = x; }); return f; };
const setFoe = (id, o) => Object.assign(foeOf(id), o);

/* ---------- getting in: three reasons to fight (para 1) ---------- */
S.start = {s:[note('Bring any character. If the text does not say you can do something, you cannot: Khara Khang negates it. Disabled means CON (or MR) at 5 or less; you are not dead until CON reaches -10.'),
  {t:'talAsk', k:'Marksmanship'}, {t:'talAsk', k:['Dodging','Acrobatics','Agility']},
  ch('Why are you fighting in the Arena?',
    ['To win a place in the Elite Guard of the Goddess: ten fights', [{t:'akSet', v:{contract:10}}, flag('ak7', true), to('13A')]],
    ['You are a professional fighter: three fights', '13A'],
    ['You were sentenced to the Arena', '14A'])]};
/* the loaned broadsword (13A) and the City Watch's loan (14A) */
each('13A', x => x.t==='wpn', x => { x.w = {n:'Broadsword (Arena loan)', d:4, a:0, minST:12}; });
each('13A', x => x.t==='note' && /broadsword/.test(x.x), x => { x.x = 'Contract: at least 3 fights. With no gear of your own, the Arena lends you a broadsword (4 dice, ST 12 or you tire) for the first fight.'; });
S['14A'] = {s:[note('Picked up by the Khazan City Watch: you lose all your money, weapons, armor and belongings. Win 3 fights and you go free with your winnings.'),
  {t:'loseGear', weapon:true, armor:true, money:true, items:true},
  {t:'akSet', v:{slave:'slaver', loan:true, contract:3}},
  iff('wizard', [{t:'wpn', w:{n:'Sax (Arena loan)', d:2, a:4}}], [{t:'wpn', w:{n:'Broadsword (Arena loan)', d:4, a:0, minST:12}}]),
  {t:'armor', arm:{n:'Leather armor (Arena loan)', h:3}},
  note('The weapon and armor are a loan: you pay the going rate as soon as you win any prize money.'), to('13Ar')]};

/* ---------- the foes ---------- */
setFoe('3A', {name:'Gremlin', gen:{ST:7, IQ:8, LK:17, WIZ:12, CON:7, DEX:9, SPD:11, CHR:7}, fixedAdds:5, femaleAdds:9});
setFoe('4A', {name:'Hobb', plural:'Hobbs'});
setFoe('6A', {ar:9});
setFoe('7A', {name:'Uruk', ar:11});
setFoe('8A', {gen:{ST:'d4*2', CON:'d4*2', IQ:'d3/2', WIZ:'d3/2', CHR:'d3/2'}});
setFoe('9A', {gen:{ST:40, IQ:8, LK:14, WIZ:10, CON:40, DEX:12, SPD:12, CHR:15}});
setFoe('7C', {name:'Uruk shaman'});
setFoe('18C', {name:'Boron the Dwarf paragon', fixedAdds:30});
setFoe('30A', {wadds:4});
setFoe('4C', {name:'Kauter'});
setFoe('16D', {name:'Shoggox'});
setFoe('16B', {name:'Rogue bull elephant'});

/* the book's Appendix of generic opponents, and the Appendix of Gladiators & Fighters */
const GEN = {
  '2A': [{fixedName:'Arena giant (level 7)', fixed:{ST:70, CON:60, DEX:10, LK:7, IQ:8, WIZ:9, SPD:13, CHR:12}, adds:59, dice:10, ar:10}],
  '3A': [{fixedName:'Arena gremlin (level 1)', fixed:{ST:6, CON:7, DEX:7, LK:12, IQ:9, WIZ:15, SPD:10, CHR:5}, adds:0, dice:3, ar:0}],
  '4A': [{fixedName:'Arena hobb (level 2 warrior)', fixed:{ST:7, CON:20, DEX:20, LK:21, IQ:11, WIZ:14, SPD:13, CHR:11}, adds:18, dice:3, wadds:4, ar:0}],
  '5A': [{fixedName:'Arena dwarf (level 2 warrior)', fixed:{ST:18, CON:28, DEX:16, LK:10, IQ:8, WIZ:10, SPD:16, CHR:14}, adds:14, dice:5, ar:11}],
  '6A': [{fixedName:'Arena human (level 1 warrior)', fixed:{ST:12, CON:12, DEX:12, LK:10, IQ:11, WIZ:15, SPD:14, CHR:7}, adds:2, dice:4, wadds:4, ar:6}],
  '7A': [{fixedName:'Arena uruk (level 1)', fixed:{ST:10, CON:15, DEX:11, LK:8, IQ:11, WIZ:12, SPD:12, CHR:15}, adds:0, dice:4, ar:11}],
  '8A': [{fixedName:'Arena ogre (level 5)', fixed:{ST:21, CON:52, DEX:12, LK:6, IQ:5, WIZ:7, SPD:13, CHR:20}, adds:10, dice:9, ar:2}],
  '9A': [{fixedName:'Stone troll (level 4)', fixed:{ST:40, CON:40, DEX:12, LK:14, IQ:8, WIZ:10, SPD:12, CHR:15}, adds:30, dice:12, ar:5}]
};
const GLAD = {
  '2A': [
    {fixedName:'Cunobelinus (giant, level 8 warrior)', fixed:{ST:70, WIZ:14, IQ:8, LK:7, CON:75, DEX:8, CHR:32, SPD:11}, dice:10+8, wadds:5, ar:4},
    {fixedName:'Margot (giant, level 7 warrior)', fixed:{ST:70, WIZ:17, IQ:7, LK:7, CON:70, DEX:8, CHR:30, SPD:11}, dice:10+7, ar:0},
    {fixedName:"Kajempe (giant)", fixed:{ST:65, WIZ:15, IQ:5, LK:7, CON:45, DEX:6, CHR:10, SPD:9}, adds:58, dice:20, ar:10}],
  '3A': [
    {fixedName:'Erva the poisoner (gremlin, level 2 warrior)', fixed:{ST:6, WIZ:15, IQ:21, LK:24, CON:4, DEX:9, CHR:6, SPD:12}, dice:2+2, wadds:3, ar:8},
    {fixedName:'Leaifa (gremlin, level 2 rogue)', fixed:{ST:7, WIZ:21, IQ:22, LK:21, CON:7, DEX:14, CHR:7, SPD:15}, dice:3, ar:3},
    {fixedName:'Verba (gremlin, level 1 warrior)', fixed:{ST:7, WIZ:19, IQ:12, LK:15, CON:6, DEX:16, CHR:14, SPD:17}, dice:3+1, wadds:-1, ar:0}],
  '4A': [
    {fixedName:'Erasmus Honeyfoot (hobb, level 2 warrior)', fixed:{ST:6, WIZ:22, IQ:10, LK:22, CON:20, DEX:21, CHR:6, SPD:12}, dice:3+2, wadds:-2, ar:2},
    {fixedName:'Rosa Gladrags (hobb, level 4 warrior)', fixed:{ST:4, WIZ:9, IQ:13, LK:46, CON:14, DEX:12, CHR:11, SPD:15}, dice:2+4, wadds:2, ar:2}],
  '5A': [
    {fixedName:'Klarrissa Buengunsdotter (dwarf, level 3 warrior)', fixed:{ST:26, WIZ:22, IQ:14, LK:22, CON:30, DEX:17, CHR:3, SPD:13}, adds:30, dice:6+3, ar:7},
    {fixedName:'Demelza Strongarm (dwarf, level 3 warrior)', fixed:{ST:22, WIZ:7, IQ:17, LK:10, CON:30, DEX:10, CHR:12, SPD:6}, adds:10, dice:3+3, ar:7}],
  '6A': [
    {fixedName:'Princess Elise (human, level 3 warrior)', fixed:{ST:31, WIZ:14, IQ:14, LK:14, CON:10, DEX:11, CHR:13, SPD:7}, dice:7+3, ar:6}],
  '7A': [
    {fixedName:'Grundar the Merciless (uruk, level 1 warrior)', fixed:{ST:17, WIZ:7, IQ:8, LK:8, CON:12, DEX:11, CHR:17, SPD:6}, dice:5+1, ar:5},
    {fixedName:'Lucinda the Chins (uruk, level 1 warrior; the Appendix gives no DEX, so 10 is used)', fixed:{ST:11, WIZ:12, IQ:8, LK:8, CON:12, DEX:10, CHR:16, SPD:13}, adds:1, dice:5+1, ar:3}],
  '8A': [
    {fixedName:'Germain of Iskatar (hrogr, level 6 warrior)', fixed:{ST:42, WIZ:10, IQ:8, LK:8, CON:60, DEX:10, CHR:16, SPD:15}, dice:10+6, ar:3},
    {fixedName:'Baback the Black (hrogr, level 2 warrior)', fixed:{ST:36, WIZ:8, IQ:4, LK:12, CON:28, DEX:8, CHR:25, SPD:16}, dice:5+2, wadds:3, ar:0},
    {fixedName:'Talboom the Inexorable (ogre-troll, level 3 warrior)', fixed:{ST:31, WIZ:18, IQ:16, LK:13, CON:38, DEX:14, CHR:17, SPD:21}, adds:31, dice:8+3, ar:3}],
  '9A': [
    {fixedName:'Crrragarrrarrr (jungle troll, level 4 warrior)', fixed:{ST:39, WIZ:22, IQ:9, LK:6, CON:42, DEX:12, CHR:20, SPD:13}, adds:28, dice:10+4, ar:0},
    {fixedName:'Grr-Nah-Ratarrrr (river troll, level 4 warrior)', fixed:{ST:32, WIZ:16, IQ:8, LK:10, CON:27, DEX:9, CHR:40, SPD:14}, dice:7+4, ar:0},
    {fixedName:'Kaag-Kaccg-Griiilsch (mountain troll, level 4 warrior)', fixed:{ST:35, WIZ:34, IQ:10, LK:9, CON:37, DEX:11, CHR:48, SPD:11}, dice:10+4, ar:6}]
};
for(const id of Object.keys(GEN)){
  const f0 = foeOf(id), rest = S[id].s.slice(S[id].s.indexOf(f0) + 1);
  const make = o => [Object.assign({}, f0, {gen:undefined, kin:undefined, plus:0, sexDie:false, fixedAdds:undefined, femaleAdds:undefined, wadds:0, adds:undefined}, o), ...JSON.parse(JSON.stringify(rest))];
  S[id+'r'] = {s:[f0, ...rest]};
  S[id+'g'] = {s:make(GEN[id][0])};
  GLAD[id].forEach((o, i) => { S[id+'n'+(i+1)] = {s:make(o)}; });
  S[id] = {s:[ch('Your foe: roll it up as the book says, or take one ready-made from an Appendix (each extra foe is a copy).',
    ['Roll it up', id+'r'], ['The book\'s ready-made foe: '+GEN[id][0].fixedName, id+'g'],
    ...GLAD[id].map((o, i) => ['From the Appendix of Gladiators: '+o.fixedName, id+'n'+(i+1)]))]};
}

/* ---------- section changes in the Deluxe text ---------- */
/* missile shots: Deluxe levels, Marksmanship adds to your aim */
const MLV = {'3F':'f1', '6C':'f1', '7D':'f2', '8Ds':'f3', '14B':'f2', '17B':'f4', '18D':'f6', '18Fs':'f8', '19B':'f1', '15F':'f2', '22F':'f6', '24Ds':'f4'};
for(const id in MLV) each(id, x => x.t==='sr' && x.attr==='MDEX', x => { x.lvl = MLV[id]; x.attr = 'Marksmanship~MDEX'; });
for(const id of ['1C','11D3','15B','16D3']) each(id, x => x.t==='sr' && x.attr==='DEX', x => { x.attr = 'Marksmanship~MDEX'; });
/* 1F: the lion falls at 10 */
each('1F', x => x.t==='akSetFoe', x => { x.down = 10; });
/* 3B, 21D, 25D: the wizards spend Wizardry */
S['3B'] = {s:[iff('akfoeWIZ<5', '25D', []), note('He throws a first-level Take That You Fiend: it costs him 5 WIZ and you his IQ in hits; armor does not help.'), {t:'akWizSet', wiz:-5}, {t:'akWizHit', iq:true, label:'Take That You Fiend'}, iff('CON<1', '1A', [iff('disabled', '1B', '4B')])]};
each('21D', x => x.t==='akWizSet', x => { delete x.st; x.wiz = -5; });
each('21D', x => x.t==='if' && /akfoeST/.test(x.test), x => { x.test = x.test.replace('akfoeST', 'akfoeWIZ'); });
each('25D2', x => x.t==='contestSum', x => { x.foe = ['IQ','LK','CHR']; x.you = ['IQ','LK','CHR']; });
/* 3D and 17D: any hits at all, spite included */
each('3D', x => x.t==='fight', x => { x.after.lost = [iff('akWounded', '24C', '3D')]; });
each('17D', x => x.t==='fight', x => { x.after.lost = [iff('akWounded', '5F', '17D')]; });
/* 5F: Boron's pickaxe is 10 dice */
each('5F', x => x.t==='item', x => { x.weapon.d = 10; });
/* 8C, 21A, 26A, 32F: ogres count as big enough */
for(const id of ['21A','26A','32F','8C']) each(id, x => x.t==='if' && x.test==='huge', x => { x.test = 'big'; });
/* 15A: the book says 27D; it means the fight at 27F */
/* 16C: CON of 4000 */
each('16C', x => x.t==='if' && x.test==='CON>=5000', x => { x.test = 'CON>=4000'; });
/* 19A: the troll regenerates a tenth of its CON each round */
each('19A', x => x.t==='fight', x => { x.regen = 'tenth'; });
/* 18C: two dice (doubles add) against three (triples add) */
each('18C', x => x.t==='contest', x => { x.you = '2dx'; x.foe = '3dt'; });
/* 22C: Speed rolls against the javelins, 3 dice each */
S['22C'] = {s:[note('He throws all three javelins: a level 1, 2 and 3 Speed roll (Dodging, Agility or Acrobatics adds); each miss is 3 dice plus his adds.'), {t:'akSpeed'},
  sr('f1', 'Dodging/Agility/Acrobatics~SPD', [], [{t:'akHurt', n:'3d6', label:'A javelin', plusAdds:true}]), iff('CON<1', '1A', [iff('disabled', '1B', [])]),
  sr('f2', 'Dodging/Agility/Acrobatics~SPD', [], [{t:'akHurt', n:'3d6', label:'A javelin', plusAdds:true}]), iff('CON<1', '1A', [iff('disabled', '1B', [])]),
  sr('f3', 'Dodging/Agility/Acrobatics~SPD', [], [{t:'akHurt', n:'3d6', label:'A javelin', plusAdds:true}]), iff('CON<1', '1A', [iff('disabled', '1B', '18A')])]};
/* 22D: DEX at level 3 or Luck at level 4 */
S['22D'] = {s:[ch('Hit the eagle: skill or luck?', ['A level 3 Dexterity roll', [sr('f3', 'DEX', '6F', '7F')]], ['A level 4 Luck roll', [sr('f4', 'LK', '6F', '7F')]])]};
/* 22E: it can kill you */
each('22E', x => x.t==='goto' && x.to==='26B', x => { x.to = '22Ex'; });
S['22Ex'] = {s:[iff('CON<1', '1A', '26B')]};
/* 23E: IQ, WIZ and CHR against the Rock-a-bye */
each('23E', x => x.t==='if', x => { x.test = 'sum:IQ+WIZ+CHR>=100'; });
/* 25E: the venom paragraph sends you to 27B in print; it means the fight at 27G */
/* 26B: Poor Baby heals 2 CON a day, two dice of days; badly hurt is a tenth of your CON */
each('26B', x => x.t==='roll' && x.sides===10, x => { delete x.sides; x.d = '2d6'; x.q = 'Days before your next fight (two dice)'; });
each('26B', x => x.t==='akHeal' && x.free, x => { x.rate = 2; });
each('26B', x => x.t==='choose', x => { x.o.forEach(o => { if(/Poor Baby/.test(o[0])) o[0] = 'Poor Baby yourself (2 CON a day)'; }); });
each('26B', x => x.t==='choose', x => { x.o.splice(2, 0, ['A healing Talent (only if your character has one): 2 CON a day', [{t:'roll', d:'2d6', q:'Days before your next fight (two dice)', set:'akDays'}, {t:'akHeal', free:'akDays', rate:2, label:'Your healing Talent'}, to('26Bc')]]); });
/* 26C: LK down to 7, or 3 lower if it is already 7 or less */
S['26C'] = {s:[{t:'stat', a:'CHR', op:'sub', v:5, perm:true}, iff('LK<=7', [{t:'stat', a:'LK', op:'sub', v:3, perm:true}], [{t:'stat', a:'LK', op:'set', v:7, perm:true}]), note('These stay frozen until you spare or save another unicorn.'), to('34A')]};
/* 30A: his sax is 2 dice + 4; 31A: three dice for your arm */
each('31A', x => x.t==='akHurt', x => { x.n = '3d6'; });
/* 33D: Sha'Thogg's child */

/* prizes in the Deluxe table */
const PRIZES = JSON.parse(JSON.stringify(base.PRIZES));
const P = (i, o) => Object.assign(PRIZES[i-1], o);
P(1, {w:{d:20, a:0, sure:true, missile:true, minST:16, pullST:13}, note:'Hits automatically for 20 dice. ST 16 to string, 13 to pull; without it you always miss.'});
P(2, {w:{d:56, a:0}, note:'56 dice. No berserkers; cannot be enchanted or poisoned.'});
P(4, {w:{d:7, a:0, k:'dagger', twoTurns:true}, note:'Twice your normal speed; two combat turns to your foe\'s one. 7 dice.'});
P(5, {w:{d:15, a:0}, note:'A great sword seven feet long, light and very sharp: 15 dice. Any ST of 9 or more.'});
P(6, {w:{d:36, a:0, always:true}, note:'A falchion with a demon in the blade: 36 dice, whose dice (not your adds) count against your foe even when you take hits.'});
P(8, {w:{d:29, a:0, stPerTurn:'level'}, note:'29 dice; costs your level in ST each turn you use it.'});
P(10, {w:{d:5, a:0, missile:true, sure:true}, note:'A light crossbow that teleports its bolts up to 100 yards: full damage every time.'});
P(11, {note:'Each strikes for 29 dice when shot from any bow, if the shot hits.', k:'silverArrows', arrows:29});
P(13, {w:{d:36, a:0, missile:true, minST:45}, note:'A triple-sized arbalest: 36 dice if it hits. ST 45 to recock by hand.'});
P(18, {note:'A warrior who drinks it doubles ST and CON; a rogue or magic user loses magic. A second dose is fatal; works once per Arena combat. Worth 2000 gp.'});
P(19, {w:{d:0, a:0, missile:true, minST:38, stDice:true}, note:'ST 38 to draw; one die of damage for each ST point used. Good to a mile, if you can see it.'});
P(20, {v:7000, w:{d:10, a:40, missile:true}, note:'A flintlock musket, 100 rounds, accurate to 200 yards: 10 dice + 40. Worth 7000 gp.'});
P(3, {});
/* the book's ten pre-rolled characters (pages 52 to 54): offered at the start, never loaded on their own */
const mi = (n, d, a, note) => ({name:`${n} (${d} dice${a?' + '+a:''})`, weapon:{n, d, a:a||0, missile:true}, note});
const PREGENS = [
  {name:'Scrom', kin:'Human', gender:'male', type:'Rogue', lvl:1, at:{ST:9, CON:13, DEX:10, LK:16, IQ:18, WIZ:14, SPD:9, CHR:12}, adds:14, arm:{n:'Plate armor', h:10}, wpn:{n:'8-inch hunting knife', d:2, a:4, k:'dagger'}, items:[mi('10 throwing stars', 1, 0)], spells:[], spellNote:'Unerring Blade'},
  {name:'Veracticus', kin:'Elf', gender:'male', type:'Warrior', lvl:1, at:{ST:10, CON:11, DEX:17, LK:15, IQ:11, WIZ:12, SPD:12, CHR:13}, adds:8, arm:{n:'Mail hood and breastplate', h:8}, wpn:{n:'Misericord dagger', d:2, a:2, k:'dagger'}, items:[mi('Light bow and 20 arrows', 3, 0)]},
  {name:'Lealfa the Larcenous', kin:'Gremlin', gender:'male', type:'Warrior', lvl:2, at:{ST:7, CON:7, DEX:14, LK:21, IQ:22, WIZ:21, SPD:15, CHR:7}, adds:14, sh:{n:'Buckler', h:3}, wpn:{n:'Fishing trident', d:3, a:1}, spellNote:'Better Lucky than Good'},
  {name:'Gillianna', kin:'Elf', gender:'female', type:'Rogue', lvl:2, at:{ST:16, CON:18, DEX:15, LK:22, IQ:20, WIZ:17, SPD:13, CHR:20}, adds:18, arm:{n:'Folded paper full suit', h:12}, wpn:{n:'Medium spear', d:7, a:0}, items:[mi('Chakram', 1, 0)], spells:['TTYF']},
  {name:'Erva the poisoner', kin:'Gremlin', gender:'female', type:'Warrior', lvl:2, at:{ST:6, CON:4, DEX:9, LK:24, IQ:21, WIZ:15, SPD:12, CHR:6}, adds:12, arm:{n:'Mail coif and hauberk', h:8}, wpn:{n:'Poisoned skinning knife', d:2, a:3, k:'dagger', poison1d6:true}},
  {name:"Crrrag'rrrarrr", kin:'Jungle Troll', gender:'male', type:'Warrior', lvl:4, at:{ST:39, CON:42, DEX:12, LK:6, IQ:9, WIZ:22, SPD:13, CHR:20}, adds:28, wpn:{n:'Trollish spear', d:10, a:0}, items:[mi('5 large rocks', 3, 0)]},
  {name:'Yagarth', kin:'Dwarf', gender:'male', type:'Warrior', lvl:3, at:{ST:24, CON:30, DEX:13, LK:7, IQ:11, WIZ:6, SPD:12, CHR:20}, adds:28, arm:{n:'Full suit of banded mail', h:13}, wpn:{n:'Heavy axe', d:6, a:0}},
  {name:'Belinus', kin:'Giant', gender:'male', type:'Warrior', lvl:8, at:{ST:69, CON:75, DEX:8, LK:7, IQ:8, WIZ:14, SPD:11, CHR:32}, adds:57, wpn:{n:"Giant woodsman's axe", d:10, a:5}},
  {name:'Margot', kin:'Giant', gender:'female', type:'Warrior', lvl:7, at:{ST:70, CON:70, DEX:8, LK:7, IQ:7, WIZ:17, SPD:11, CHR:25}, adds:58, wpn:{n:'Massive bludgeon', d:10, a:0}},
  {name:'Earnie & Hurt', kin:'Two-headed Ogre', gender:'male', type:'Warrior', lvl:12, at:{ST:33, CON:120, DEX:16, LK:10, IQ:9, WIZ:11, SPD:24, CHR:7}, adds:37, wpn:{n:'Huge axe', d:8, a:0}, bodyDice:2, bodyNote:'Hobnail boots: 2 more dice'}
];
const PAGES = {1:7, 2:9, 3:10, 4:11, 5:12, 6:13, 7:14, 8:15, 9:17, 10:18, 11:19, 12:20, 13:21, 14:22, 15:23, 16:25, 17:26, 18:27, 19:28, 20:29, 21:33, 22:34, 23:35, 24:36, 25:37, 26:38, 27:39, 28:40, 29:41, 30:42, 31:44, 32:45, 33:46, 34:47, 35:48, 36:49};

S['15A'] = JSON.parse(JSON.stringify(S['15A']).replace(/"to":"27F"/g, '"to":"27FX"'));
S['27FX'] = {pass:true, s:[{t:'if', test:'rul:m15A:b', pass:[{t:'note', x:'You follow the printed 27D.'}, {t:'goto', to:'27D'}], fail:[{t:'goto', to:'27F'}]}]};
S['25E'] = JSON.parse(JSON.stringify(S['25E']).replace(/"to":"27G"/g, '"to":"27GX"'));
S['27GX'] = {pass:true, s:[{t:'if', test:'rul:m25E:b', pass:[{t:'note', x:'You follow the printed 27B.'}, {t:'goto', to:'27B'}], fail:[{t:'goto', to:'27G'}]}]};
window.BOOKS.akd = Object.assign({}, base, {
  deluxe:true, title:'Arena of Khazan', S, PRIZES,
  rulings:[{k:'m15A', q:'Section 15A sends you on to "27D" (the paragraph after a spell) whether or not you tripped', a:'Go to 27F and fight the warrior, as the original edition does', b:'Follow the printed 27D', why:'27D only makes sense after you cast a spell; 27F is the fight with the human warrior.'},
    {k:'m25E', q:'Section 25E sends a bitten hero to "27B" (the Arena paying your medical bill)', a:'Go to 27G and fight the spider, as the original edition does', b:'Follow the printed 27B', why:'27G is the fight with the venom ticking; 27B is the healing offer after a fight.'}],
  rules:{ed:'d', noWM:true},
  akOddsCfg:{y0:1, ogre:true}, akAttrs:['ST','IQ','LK','CON','DEX','CHR','WIZ','SPD'], akPB:{cost:500, all:true, multi:true}, akBad:0.1, arrowDice:29, akOrcAttr:'Dodging/Acrobatics~DEX',
  sectionLabel: base.sectionLabel,
  pdfPage: id => { const n = parseInt(id, 10); return isNaN(n) ? 6 : (PAGES[n] || 6); },
  pdfPages:[58],
  pregens:PREGENS, pregensEd:'d', pregensNote:'The Deluxe book includes ten pre-rolled characters (pages 52 to 54). Pick one to play it as printed (its weapons, armor and combat adds), or roll your own below.',
  pdfHint:'This guide follows the Deluxe edition (58 pages). The ready-made foes come from the book\'s own Appendix and from the Trollhalla Appendix of Gladiators & Fighters.'
});
})();
