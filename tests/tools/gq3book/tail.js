/* ---------- the four maps of the Ghastly Kingdom ---------- */
const DOORTO = {'75':'75', '70':'70', '65nw':'65', '65sw':'65', '90':'90', '82':'82', '110':'110', '105w':'105', '105s':'105', '100':'100', '80e':'80', '80w':'80',
  '133':'133', '77':'77', '92':'92', '123':'123', '69':'69',
  '129n':'thru129', '140':'140', '96w':'96', '96e':'96', '108e':'108', '108s':'108', '76':'76', '135':'135', '87':'87', '74':'74', '129e':'129',
  '150':'150', '147':'147', '148':'148', '153':'153', '160':'160', '170w':'170', '170s':'170', '173':'173', '176':'176', '179':'179', '162':'162', '190':'190', '193':'193', '198':'198',
  '156':'156', '151n':'151', '151e':'151', '164w':'164', '164e':'164', '181':'181', '196w':'196', '196e':'196', '184':'184', '187':'187', '169n':'169', '169w':'169'};
const DOORLBL = {'65nw':'the north-western secret door of 65', '65sw':'the south-western secret door of 65', '105w':'the western archway of 105', '105s':'the southern archway of 105',
  '80e':'the eastern door of 80', '80w':'the western secret door of 80', '129n':'the northern door of 129 (you have solved the maze)', '96w':'the western door of 96', '96e':'the eastern door of 96',
  '108e':'the eastern door of 108', '108s':'the southern door of 108', '129e':'the eastern door of 129', '150':'the foot of the stairs, 150', '170w':'the western door of 170', '170s':'the southern door of 170',
  '151n':'the northern door of 151', '151e':'the eastern door of 151', '164w':'the western door of 164', '164e':'the eastern door of 164', '196w':'the western door of 196', '196e':'the eastern door of 196',
  '169n':'the northern door of 169', '169w':'the western door of 169'};
const lvOf = d => [1, 2, 3].find(l => WALK[l].doors[d] != null);
const sqOf = (l, a, b) => WALK[l].sq[a < b ? a + '|' + b : b + '|' + a];
const ROOMDOORS = {'75':['75'], '67':['75'], '70':['70'], '128':['70'], '76':['76'], '148':['148'], '164':['164w', '164e'], '90':['90'], '110':['110']};
const WM = {
  1:[[8, 'Animated Skeleton', 1, 20, 6, 1, 10], [9, 'Nerd', 2, 11, 7, 2, 10], [10, 'Orc', 2, 12, 6, 2, 15], [11, 'Kobold', 4, 8, 7, 1, 5], [12, 'Creeping Jello', 1, 30, 5, 4, 30]],
  2:[[7, 'Medusa', 1, 30, 7, 2, 15], [8, 'Poison Dwarf', 2, 15, 6, 1, 10], [9, 'Goll', 2, 15, 5, 2, 15], [10, 'Triffid', 2, 30, 8, 4, 15], [11, 'Scrat', 5, 10, 7, 1, 25], [12, 'Creeping Semolina', 1, 35, 6, 4, 80]],
  3:[[7, 'Them', 1, 20, 5, 5, 150], [8, 'Vampire Bat', 5, 6, 3, 1, 0], [10, 'Perman', 3, 15, 5, 2, 100], [11, 'Tubarino', 2, 30, 6, 1, 150], [12, 'Creeping Sago', 1, 70, 6, 2, 500]]};
function wmFight(lv, v){
  const r = WM[lv].find(x => x[0] === v);
  if(lv === 3 && v === 6) return [note('A pit trap!'), roll('Two dice of LIFE POINTS lost', 2, [], {hurt:true, why:'the pit trap', luck:false})];
  if(lv === 3 && v === 9) return [note('A spike trap!'), roll('Two dice of LIFE POINTS lost', 2, [], {hurt:true, why:'the spike trap', luck:false}), fn('spikePoison')];
  if(!r) return [note('No Wandering Monster.')];
  const [, n, k, lp_, hit, dmg, g] = r, foes = [];
  for(let i = 1; i <= k; i++) foes.push({n:k > 1 ? `${n} ${i}` : n, lp:lp_, hit, dmg, veg:n === 'Tubarino', medusa:n === 'Medusa'});
  return [fight(foes, {fr:false, wm:true, note:`Wandering Monsters${k > 1 ? ': they attack one after the other' : ''}. They cannot be bribed and are never friendly.${n === 'Medusa' ? ' A throw of 12 by the Medusa paralyzes you for four rounds.' : ''}`,
    win:g ? [gold(g * k, `the ${k > 1 ? n + 's\u2019' : n + '\u2019s'} gold`)] : []})];
}
const lit = c => (((c.inv || []).includes('tar torch') && !(c.sf.rul && c.sf.rul.rTorch === 'b')) || !!(c.pp || {}).light || !!(c.g && c.g.fight && c.g.fight.lampLit));
const LOAD = {'Cooking utensils':4, 'Food rations':4, 'Tent':5, 'collapsible shield':0, 'Excalibur Junior':0, 'Dragonskin jacket':0, 'Tinglering':0, 'the Djinn of the Tinglering':0, 'Resurrection Spell':0};
const load = c => (c.inv || []).reduce((a, x) => a + (LOAD[x] != null ? LOAD[x] : 1), 0) + (num(c.pot) > 0 ? 1 : 0) + (num(c.pot1) > 0 ? 1 : 0) + (num(c.anti) > 0 ? 1 : 0) + (num(c.seeds) > 0 ? 1 : 0);
const speed = c => num(c.spd0) - load(c);
const slow = c => num(c.spd0) > 0 && speed(c) * 2 < num(c.spd0);
const MAZE = {'129':[['North', '78'], ['West', '83'], ['East, into the corridor', 'E']], '78':[['South', '129'], ['West', '118']], '79':[['East', '121'], ['South', '98'], ['West', '88']], '83':[['East', '129'], ['North', '118'], ['West', '89']],
  '84':[['East', '98'], ['North', '88'], ['West', '91']], '86':[['North', '121'], ['East', '89'], ['West', '98']], '88':[['East', '79'], ['South', '84'], ['West', '106']], '89':[['North', '93'], ['East', '83'], ['West', '86']],
  '91':[['East', '84'], ['North', '106'], ['West', '129']], '93':[['South', '89'], ['East', '118'], ['West', '121']], '98':[['East', '86'], ['North', '79'], ['West', '84']],
  '106':[['East', '88'], ['North', '144'], ['West', '78'], ['South', '91']], '118':[['East', '78'], ['South', '83'], ['West', '93']], '121':[['South', '86'], ['East', '93'], ['West', '79']]};
const DOORS102 = {'87':'w', '113':'n', '126':'s'}, SQ102 = {'w|n':3, 'n|w':3, 'w|s':2, 's|w':2, 'n|s':2, 's|n':2};
const MAGIC = ['Tinglering', 'magic coin', 'collapsible shield', 'teleport amulet', 'brass lamp', 'gold-rimmed spectacles', 'Luckstone', 'double-headed copper coin', 'globule wand', 'magic duck', 'ebony wand', 'the Orb of the Dragonmaster', 'patent weed-killer', 'Spit\u2019n\u2019Polish', 'Minch charm'];
const FN = {
  gp10(c, st, H){ const v = H.num(c.sf.gp) * 10; c.gold = H.num(c.gold) + v; H.say(c, `${v} Gold Pieces.`); },
  speed(c, st, H){ c.spd0 = H.num(c.sf.spd) * 2; H.say(c, `Your basic SPEED is ${c.spd0}.`); },
  ej(c, st, H){ if(!H.has(c, 'Excalibur Junior')) c.inv.push('Excalibur Junior'); H.say(c, 'Merlin plucks Excalibur Junior out of thin air: 4 or more to hit, +5 damage.'); },
  gem(c, st, H){ c.gems = H.num(c.gems) + st.n; H.say(c, `+${st.why} worth ${st.n} Gold Pieces (gems now ${c.gems}).`); },
  misprint(c, st, H){ const asPr = H.test(c, 'rul:rMis=b'); return [to(asPr ? st.pr : st.ok)]; },
  lionRun(c, st, H){ const l = H.num(c.sf.lion), m = H.num(c.sf.mine); H.say(c, `The lion ${l}, you ${m}.`); return [to(l >= m ? 38 : 52)]; },
  gorillaNoFR(c, st, H){ H.say(c, 'No Friendly Reaction.'); return c.g.sec === '5' ? [ch('The Gorillas are on you.', ['Fight both Gorillas', 51], ['Throw yourself on their mercy', 56])] : [ch('The gorilla is lumbering towards you.', ['Climb the tree', 5], ['Dive into the lake and swim for shore', 11], ['Fight the beast', 51])]; },
  k65(c, st, H){ c.sf.lv = 1; if(!c.sf.saw65){ c.sf.saw65 = 1; H.say(c, 'Level I: in the corridors, a Wandering Monster roll for every 60 feet (six squares).' + (lit(c) ? '' : ' You have no light: you need 8 or more to hit, even with Excalibur Junior.')); } },
  k80(c, st, H){ H.say(c, 'The second map shows two secret doors in 80, and more of Level I.'); },
  tenth(c, st, H){ const t = Math.floor(H.num(c.lp) / 10); return [lp(-t, 'the laburnum smoke')]; },
  door(c, st, H){ c.sf.door = st.d; },
  wm(c, st, H){ if(c.sf['tal' + st.lv]) return [note('The Talisman keeps the Wandering Monsters away.')]; return [roll(`A Wandering Monster roll (Level ${['', 'I', 'II', 'III'][st.lv]})`, 2, [[2, 12, [fn('wmRes', {lv:st.lv})]]])]; },
  wmRes(c, st, H){ return wmFight(st.lv, c.g.lastRoll); },
  spikePoison(c, st, H){ if(c.sf.pip){ delete c.sf.pip; H.say(c, 'Your P.I.P. spell makes you immune to the spike poison.'); return; } c.sf.poison5 = 1; H.say(c, 'You are poisoned: 5 LIFE POINTS for every 40 feet you travel or new section you enter, until cured.'); },
  cross105(c, st, H){ const from = c.sf.door === '105s' ? '105s' : '105w', other = from === '105w' ? '105s' : '105w';
    return [note('An empty room with two archways: one Wandering Monster roll to cross it.'), fn('wm', {lv:1}), OUT(other)]; },
  walk(c, st, H){ const from = (st.d || []).filter(d => lvOf(d)), o = [];
    if(!from.length) return [note('You are not in a corridor.')];
    const l = lvOf(from[0]), W = WALK[l], every = W.every, best = {};
    for(const a of from) for(const b of Object.keys(W.doors)) if(b !== a && W.doors[b] === W.doors[a]){
      if(b === '129n' && !c.sf.mazeSolved) continue;
      const n = sqOf(l, a, b); if(n == null) continue; if(!best[b] || n < best[b].n) best[b] = {n, a}; }
    const tal = !!c.sf['tal' + l];
    for(const b of Object.keys(best).sort((x, y) => best[x].n - best[y].n)){ const {n, a} = best[b], k = tal ? 0 : Math.floor(n / every), tgt = DOORLBL[b] || ('Section ' + DOORTO[b]);
      o.push([`To ${tgt}: ${n} squares${from.length > 1 ? ` from ${DOORLBL[a] || 'the door of ' + DOORTO[a]}` : ''}, ${k ? k + ' Wandering Monster ' + (k === 1 ? 'roll' : 'rolls') : 'no Wandering Monster roll'}`, [fn('walkGo', {a, b, n, l})]]); }
    if(H.has(c, 'Talisman of Wandering Monster Protection') && H.num(c.tal) > 0 && !tal) o.push([`Invoke the Talisman: no Wandering Monsters on this level (${c.tal} ${c.tal === 1 ? 'charge' : 'charges'} left)`, [fn('talisman', {l}), fn('walk', {d:st.d})]]);
    if(!o.length) return [note('No other door opens on this corridor.')];
    return [ch(`In the corridor (Level ${['', 'I', 'II', 'III'][l]}): a Wandering Monster roll for every ${every * 10} feet. Where to?`, ...o)]; },
  talisman(c, st, H){ c.tal = H.num(c.tal) - 1; if(H.test(c, 'rul:rTal=b')) c.sf.talWalk = 1; else c.sf['tal' + st.l] = 1; H.say(c, `The Talisman\u2019s rays go out (${c.tal} left).`); },
  walkGo(c, st, H){ const out = [], k = c.sf['tal' + st.l] || c.sf.talWalk ? 0 : Math.floor(st.n / WALK[st.l].every); delete c.sf.talWalk;
    if(c.sf.poison1) out.push(lp(-st.n, `the poison: ${st.n * 10} feet`));
    if(c.sf.poison5 && Math.floor(st.n / 4)) out.push(lp(-5 * Math.floor(st.n / 4), `the spike poison: ${st.n * 10} feet`));
    for(let i = 0; i < k; i++) out.push(fn('wm', {lv:st.l}));
    out.push(fn('arrive', {d:st.b})); return out; },
  arrive(c, st, H){ c.sf.door = st.d; c.sf.lv = lvOf(st.d); return [to(DOORTO[st.d])]; },
  walkBack(c, st, H){ const d = c.sf.door && DOORTO[c.sf.door] === c.g.sec ? [c.sf.door] : ROOMDOORS[c.g.sec] || (c.sf.door ? [c.sf.door] : []); return [fn('walk', {d})]; },
  pit95(c, st, H){ return [ch('In the pit, among the bones.', ['Climb out without a rope: 11 or 12', [roll('Climb out', 2, [[2, 10, [roll('You fall: two dice of damage', 2, [], {hurt:true, why:'the fall', luck:false}), fn('pit95')]], [11, 12, [note('You are out: through the door to 110.'), to(110)]]])]],
    ['Use your rope: 2 to 10', [roll('Climb the rope', 2, [[2, 10, [note('You are out: through the door to 110.'), to(110)]], [11, 12, [roll('You fall: two dice of damage', 2, [], {hurt:true, why:'the fall', luck:false}), fn('pit95')]]])], 'has:Rope (15 m coil)'])]; },
  ants(c, st, H){ if(c.sf.antsDone) return [fn('antsOut')]; return [roll('How many ants? Two dice times ten', 2, [], {k:'antsN', luck:false}), fn('antsGo')]; },
  antsGo(c, st, H){ c.sf.ants = H.num(c.sf.antsN) * 10; H.say(c, `${c.sf.ants} ants attack you.`); return [fn('antsTurn')]; },
  antsTurn(c, st, H){ const n = H.num(c.sf.ants); if(n <= 0){ c.sf.antsDone = 1; H.addExp(c, 1, 'the ants'); delete c.sf.ants; return [fn('antsOut')]; }
    const o = [['Squash an ant: 8 or more', [roll(`Strike at an ant (${n} left)`, 2, [[2, 7, [note('You miss.'), fn('antsBite')]], [8, 12, [fn('antsKill', {k:1}), fn('antsBite')]]])]]];
    if(H.has(c, 'Artificial Aardvark')) o.push(['Wind up the Artificial Aardvark: 6 or more and it eats 20', [roll('Wind up the Aardvark', 2, [[2, 5, [note('It will not go.'), fn('antsBite')]], [6, 12, [fn('antsKill', {k:20}), fn('antsBite')]]])]]);
    return [ch(`${n} ants, each with one LIFE POINT.`, ...o)]; },
  antsKill(c, st, H){ c.sf.ants = Math.max(0, H.num(c.sf.ants) - st.k); H.say(c, st.k > 1 ? `The Aardvark eats ${st.k} ants (${c.sf.ants} left).` : `You squash an ant (${c.sf.ants} left).`); },
  antsBite(c, st, H){ const n = H.num(c.sf.ants); if(n <= 0) return [fn('antsTurn')]; return [roll(`The ants strike back: ${n} ants, each biting on 6 or more for 1`, 2, [[2, 12, [fn('antsHit')]]], {luck:false, many:n})]; },
  antsHit(c, st, H){ const n = H.num(c.sf.ants); let hits = 0; const D = [c.g.lastRoll]; for(let i = 1; i < n; i++){ const d = H.roll(2); D.push(H.sum(d)); } for(const v of D) if(v >= 6) hits++;
    H.say(c, `${hits} of ${n} ants bite you.`); return [lp(-hits, 'ant bites'), fn('antsTurn')]; },
  antsOut(c, st, H){ return [ch('The ants are dead. Room 90 has two doors.', ['The eastern door, into the corridor', [OUT('90')]], ['The other door, into 110', [fn('door', {d:'110i'}), to(110)]])]; },
  antidote(c, st, H){ c.anti = H.num(c.anti) + 6; H.say(c, 'A Poison Antidote, six swigs.'); if(c.sf.poison1 || c.sf.poison5){ c.anti--; delete c.sf.poison1; delete c.sf.poison5; H.say(c, 'You take a swig now: the poison is cured.'); } },
  lightSpell(c, st, H){ c.pp = c.pp || {}; if(!c.pp.light){ c.pp.light = 1; return [lp(-1, 'casting the Light Spell')]; } },
  pot1(c, st, H){ c.pot1 = H.num(c.pot1) + st.n; H.say(c, `${st.n === 1 ? 'A dose' : st.n + ' doses'} of healing potion (one die a dose).`); },
  twisted(c, st, H){ const L_ = Math.max(1, Math.floor(H.num(c.lp) / 2)), W = c.inv.includes('Excalibur Junior');
    return [fight([{n:'the twisted you', lp:L_, hit:W ? 4 : 6, dmg:W ? 5 : 0, arm:(c.inv.includes('Dragonskin jacket') ? 4 : 0), id:'twisted'}], {bribe:4, fr:false, note:'It is you in every respect, with a twisted Excalibur Junior.', win:[fn('double'), ch('Three doors.', ['South, to 123', 123], ['West, to 77', 77], ['The northernmost door to the west, into the corridor', [OUT('92')]])]})]; },
  double(c, st, H){ c.gold = 2 * H.num(c.gold); c.gems = 2 * H.num(c.gems); c.pot = 2 * H.num(c.pot); c.pot1 = 2 * H.num(c.pot1); c.anti = 2 * H.num(c.anti); c.ff = 2 * H.num(c.ff); c.fb = 2 * H.num(c.fb);
    H.say(c, 'Your distorted replica carried what you carry: your gold, gems, potions and magic fire are doubled.'); },
  carrot(c, st, H){ c.sf.carrot = 1; H.say(c, 'P.A.L.S. works: the Vampire Carrot gives back what it drained and stays with you as a bodyguard in the Kingdom.'); return [to(123)]; },
  maze(c, st, H){ const r = st.r, o = (MAZE[r] || []).map(([d, t]) => t === 'E' ? [`${d}`, [OUT('129e')]] : [`The door ${d.toLowerCase()}, to ${t}`, [to(t)]]);
    if(r === '129' && c.sf.mazeSolved) o.push(['Straight through to the northern door (you have solved the maze)', [OUT('129n')]]);
    return [ch(r === '129' ? 'Despite what the map shows, a 10-foot room with three doors.' : `Another 10-foot chamber (${r}).`, ...o)]; },
  k144(c, st, H){ const out = [];
    if(H.has(c, 'Food rations')) out.push(note('You nosh some of your rations.')); else { c.perm = H.num(c.perm) - 1; if(H.num(c.lp) > H.cap(c)) c.lp = H.cap(c); out.push(note('No rations: you lose a PERMANENT LIFE POINT to brain fag.')); }
    c.sf.mazeSolved = 1; if(!c.sf.got_tal){ c.sf.got_tal = 1; c.inv.push('Talisman of Wandering Monster Protection'); c.tal = 2; out.push(note('A Talisman of Wandering Monster Protection, with two charges.')); }
    H.addExp(c, 1, 'the maze'); out.push(note('You are in the northern corridor, outside the northern door of 129.'), OUT('129n')); return out; },
  thru129(c, st, H){ return [note('Through 129 by the way you know.'), OUT('129e')]; },
  zapper(c, st, H){ if(c.sf.zapped) return [note('You keep away from this chamber now.'), OUT('140')];
    return [ch('The Magic Zapper: 6 LIFE POINTS. Kill it with a single blow, or leave and pay double for all your magic.', ['Strike once', [roll('Your one blow', 2, [[2, 12, [fn('zapBlow')]]])]], ['Leave its lair', [fn('zapLeave')]])]; },
  zapBlow(c, st, H){ const v = c.g.lastRoll, ej = H.has(c, 'Excalibur Junior'), need = ej ? (lit(c) ? 4 : 8) : (lit(c) ? 6 : 8), dm = v >= need ? v - need + (ej ? 5 : 0) + (H.has(c, 'magic coin') ? 5 : 0) - (H.has(c, 'cursed emerald') ? 4 : 0) : 0;
    c.sf.zapped = 1; if(dm >= 6){ H.say(c, `You roll ${v}: ${dm} damage, and the Magic Zapper is dead.`); H.addExp(c, 1, 'the Zapper'); }
    else { H.say(c, `You roll ${v}: ${dm ? dm + ' damage is not enough' : 'a miss'}. The Zapper absorbs all your magic.`); for(const k of Object.keys(c.spl || {})) c.spl[k] = 0; c.ff = 0; c.fb = 0; }
    return [OUT('140')]; },
  zapLeave(c, st, H){ c.sf.zapped = 1; c.pp = c.pp || {}; c.pp.zap2 = 1; H.say(c, 'From now on all your magic costs double LIFE POINTS.'); return [OUT('140')]; },
  pit96(c, st, H){ const out = [lp(-Math.floor(H.num(c.lp) / 2), 'the fall into the pit')];
    const o = [];
    if(H.has(c, 'Climbing spikes') && H.has(c, 'Rope (15 m coil)') && H.has(c, 'Carpentry hammer')) o.push(['Climb out with spikes, rope and hammer', [fn('out96')]]);
    o.push(['Throw P.I.L.: levitate out, and lose half your remaining LIFE POINTS on the ceiling', [cast('pil', 'Throw P.I.L.', [fn('pilBang'), fn('out96')], [fn('pit96b')], [fn('pit96b')], 'You cannot throw it')], 'spl:pil']);
    o.push(['You cannot get out', [die('You will not get out of this pit.')]]);
    out.push(ch('The whole room is one big pit.', ...o)); return out; },
  pit96b(c, st, H){ const o = []; if(H.test(c, 'spl:pil')) o.push(['Throw P.I.L. again', [cast('pil', 'Throw P.I.L.', [fn('pilBang'), fn('out96')], [fn('pit96b')], [fn('pit96b')], 'You cannot throw it')]]); o.push(['You cannot get out', [die('You will not get out of this pit.')]]); return [ch('Still in the pit.', ...o)]; },
  pilBang(c, st, H){ return [lp(-Math.floor(H.num(c.lp) / 2), 'banging your head on the ceiling: concussion')]; },
  out96(c, st, H){ return [ch('Out of the pit.', ['The western door', [OUT('96w')]], ['The eastern door', [OUT('96e')]])]; },
  gollHits(c, st, H){ c.sf.gollN = 0; if(H.test(c, 'killed:goll1') && H.test(c, 'killed:goll2')) return [note('The Golls are dead already; you switch off the machine.'), to(137)]; return [fn('gollHit')]; },
  gollHit(c, st, H){ const i = H.num(c.sf.gollN); if(i >= 2) return [to(137)]; c.sf.gollN = i + 1;
    return [roll(`Goll ${i + 1}\u2019s free hit: 6 or more`, 2, [[2, 5, [note('It misses.'), fn('gollHit')]], [6, 12, [fn('gollDmg'), fn('gollHit')]]], {luck:false})]; },
  gollDmg(c, st, H){ const arm = (H.has(c, 'Dragonskin jacket') ? 4 : 0) + Math.max(0, ...Object.keys(window.BOOKS.gq3.armour).filter(k => H.has(c, k)).map(k => window.BOOKS.gq3.armour[k])); const d = Math.max(0, c.g.lastRoll - 6 + 1 - arm); return [lp(-d, 'a Goll\u2019s dagger')]; },
  wizard(c, st, H){ const back = c.g.prev === '102' ? 102 : 87, mi = c.inv.filter(x => MAGIC.includes(x));
    const fightW = fight([{n:'the Invisible Wizard', lp:40, dmg:2, id:'wizard'}], {fr:false, note:'He throws the spells of Pip\u2019s First Spell Book; his Lightning Bolts do only +2.', win:142});
    const o = mi.map(x => [`Bribe him with ${x}`, [fn('wizBribe', {x, back})]]); o.push(['Fight him', [fightW]]);
    return [ch('An invisible wizard, and a fireball past your ear. He takes only a magical item as a bribe.', ...o)]; },
  wizBribe(c, st, H){ const i = c.inv.indexOf(st.x); if(i >= 0) c.inv.splice(i, 1); H.say(c, `You offer ${st.x}.`);
    return [roll('The bribe: 8 or more and he accepts', 2, [[2, 7, [note('Refused, and your item is gone.'), fn('wizard')]], [8, 12, [note('He accepts and fades away.'), ch('Out of 113.', ['The southern door to 102', 102], ['The southern door to 87', 87])]]])]; },
  minches(c, st, H){ const prev = String(c.g.prev || '87'), from = DOORS102[prev === '142' ? '113' : prev] || 'w', o = [];
    // 142 is the vast room of 113 after the Invisible Wizard falls, so from there you come in by 113's door
    for(const [s_, d] of Object.entries(DOORS102)){ if(s_ === prev || d === from) continue; const n = SQ102[from + '|' + d];
      o.push([`Cross to the door to ${s_}: ${n} squares${H.has(c, 'Minch charm') ? ' (your Minch charm keeps them away)' : ', a die roll for each'}`, H.has(c, 'Minch charm') ? [to(s_)] : [fn('minchRun', {k:n, to:s_})]]); }
    o.push([`Back to ${prev}, slamming the door`, [to(prev)]]);
    return [ch('Several thousand friendly Minches, moving towards you.', ...o)]; },
  minchRun(c, st, H){ if(st.k <= 0) return [to(st.to)]; return [roll(`A square of Minches (${st.k} to go): 1 to 4 and you are through it`, 1, [[1, 4, [fn('minchRun', {k:st.k - 1, to:st.to})]], [5, 6, [die('The Minches snuggle you to death.')]]])]; },
  botas(c, st, H){ if(c.sf.botasDead) return [ch('The Bota-Botas are dead.', ['The door to 102', 102])]; c.sf.bota = 5; c.sf.botaM = 0; return [fn('botaTurn')]; },
  botaTurn(c, st, H){ const n = H.num(c.sf.bota), m = H.num(c.sf.botaM);
    if(n <= 0){ c.sf.botasDead = 1; H.addExp(c, 1, 'the Bota-Botas'); return [to(146)]; }
    if(m >= 6) return [die('A Bota-Bota has moved six squares: BOTA-BOTA!')];
    const need = (H.has(c, 'Excalibur Junior') ? 4 : 6), need2 = lit(c) ? need : Math.max(need, 8), o = [['Strike at a Bota-Bota', [roll(`Strike: ${need2} or more hits (${n} left; they have moved ${m} of 6)`, 2, [[2, need2 - 1, [note('A miss.'), fn('botaMove')]], [need2, 12, [fn('botaHit')]]])]]];
    if(H.test(c, 'spl:plop')) o.push(['Throw P.L.O.P. on the lock: 6 or more', [cast('plop', 'Pick the lock with P.L.O.P.', [note('The lock clicks open.'), to(102)], [fn('botaMove')], [fn('botaMove')], 'You cannot')]]);
    return [ch(`Five Bota-Botas in the southernmost squares: ${n} left, ${m} of 6 moves made.`, ...o)]; },
  botaHit(c, st, H){ const v = c.g.lastRoll, ej = H.has(c, 'Excalibur Junior'), need = lit(c) ? (ej ? 4 : 6) : 8, dm = v - need + (ej ? 5 : 0) + (H.has(c, 'magic coin') ? 5 : 0) - (H.has(c, 'cursed emerald') ? 4 : 0) + (v - need < 0 ? 0 : 0);
    if(dm >= 5){ c.sf.bota = H.num(c.sf.bota) - 1; H.say(c, `You roll ${v}: ${dm} damage kills a Bota-Bota (${c.sf.bota} left).`); } else H.say(c, `You roll ${v}: ${dm} damage is not enough to kill it.`);
    if(H.num(c.sf.bota) <= 0) return [fn('botaTurn')]; return [fn('botaMove')]; },
  botaMove(c, st, H){ c.sf.botaM = H.num(c.sf.botaM) + 1; H.say(c, `The Bota-Botas move one square north (${c.sf.botaM} of 6).`); return [fn('botaTurn')]; },
  seeds(c, st, H){ c.seeds = H.num(c.seeds) + H.num(c.sf.seeds); H.say(c, `${c.sf.seeds} Spif seeds: each restores your LIFE POINTS to their maximum; eat six and gain a PERMANENT LIFE POINT.`); },
  pitDie(c, st, H){ return [note('A one-way door behind you, and a pit.'), roll(`${st.n === 1 ? 'One die' : 'Two dice'} of LIFE POINTS lost climbing out`, st.n, [], {hurt:true, why:'the pit', luck:false}),
    ch('Out of the pit.', ['The door ahead', st.to], ['The one-way door north, back to 81', 81])]; },
  tele(c, st, H){ if(H.has(c, 'teleport amulet') && H.num(c.amB) > 0 && c.sf.door && DOORTO[c.sf.door] === c.g.sec)
      return [ch(st.why, ['Use the amulet to stop the teleport, and leave by the door you came in (' + c.amB + ' left)', [{t:'count', k:'amB', n:-1}, BACK]], ['Let it take you', [to(st.to)]])];
    return [note(st.why), to(st.to)]; },
  east173(c, st, H){ return [to(H.test(c, 'rul:r173=b') ? 173 : 176)]; },
  lamp(c, st, H){ c.lamp = 6; },
  urnDjinns(c, st, H){ const n = Math.max(1, H.num(c.sf.urns)), foes = []; for(let i = 1; i <= n; i++) foes.push({n:`Djinn ${i}`, lp:30, hit:5, dmg:2, id:'udj' + i, djinn:true});
    return [fight(foes, {bribe:3, bribeEach:true, fr:false, note:`${n} Djinns from the urns you opened.`, win:[flag('djinns'), OUT('162')]})]; },
  vampires(c, st, H){ if(c.sf.vampsDone) return [ch('The coffins are closed.', ['North, into the corridor', [OUT('156')]], ['South, into 151', 151])];
    return [roll('How many coffins are opening?', 2, [], {k:'vampN', luck:false}), fn('vampLP', {i:0})]; },
  vampLP(c, st, H){ const n = H.num(c.sf.vampN); c.sf.vlp = c.sf.vlp || []; if(st.i > 0) c.sf.vlp.push(c.g.lastRoll * 2);
    if(st.i >= n) return [fn('vampFight')];
    return [roll(`Vampire ${st.i + 1} of ${n}: two dice times two DEATH POINTS`, 2, [[2, 12, [fn('vampLP', {i:st.i + 1})]]], {luck:false})]; },
  vampFight(c, st, H){ const L_ = c.sf.vlp || [], n = L_.length; delete c.sf.vlp;
    return [fight(L_.map((v, i) => ({n:`Vampire ${i + 1}`, lp:v, hit:5, flat:5, koAt:0})), {fr:false, note:'Each fangs you on 5 or more and sucks 5 LIFE POINTS, whatever the dice.', win:[flag('vampsDone'), gem(500 * n, `${n} ${n === 1 ? 'ruby' : 'rubies'}, one in each open coffin,`), ch('The doors open again.', ['North, into the corridor', [OUT('156')]], ['South, into 151', 151])]})]; },
  wand(c, st, H){ c.fb = H.num(c.fb) + H.num(c.sf.wand); H.say(c, `The wand holds ${c.sf.wand} Fireballs (you have ${c.fb}).`); },
  amuletGo(c, st, H){ const M = ((c.maps || {})[c.g.book] || {n:{}}).n, seen = Object.keys(M).filter(x => /^\d+$/.test(x) && x !== c.g.sec && x !== '14').sort((a, b) => a - b);
    if(H.num(c.amT) < 1 || !seen.length) return [note('The amulet has no teleports left.')];
    return [ch(`Teleport with the amulet (${c.amT} left) to a section you have visited:`, ...seen.map(x => [`Section ${x}`, [{t:'count', k:'amT', n:-1}, fn('amArrive', {x})]]), ['Not now', st.back ? [to(c.g.sec)] : []])]; },
  amArrive(c, st, H){ delete c.sf.door; return [to(st.x)]; },
  final(c, st, H){ const foes = [];
    if(!c.sf.dwarves) for(let i = 1; i <= 7; i++) if(!c.sf['fb_dw' + i]) foes.push({n:`Military Dwarf ${i}`, lp:20, hit:5, dmg:3, k:'dw' + i});
    if(!c.sf.djinns) for(let i = 1; i <= 7; i++) if(!c.sf['fb_dj' + i]) foes.push({n:`Djinn ${i}`, lp:30, hit:5, dmg:2, djinn:true, k:'dj' + i});
    const o = [];
    const canB = H.num(c.gems) >= 1000 && H.num(c.gold) >= 500;
    const dw = foes.find(x => /Dwarf/.test(x.n)), dj = foes.find(x => /Djinn/.test(x.n));
    if(dw) o.push([`Bribe ${dw.n}: two precious stones and 500 Gold Pieces`, [fn('finBribe', {k:dw.k})], canB ? undefined : 'f:never']);
    if(dj) o.push([`Bribe ${dj.n}: two precious stones and 500 Gold Pieces`, [fn('finBribe', {k:dj.k})], canB ? undefined : 'f:never']);
    for(let i = 1; i <= 7; i++) foes.push({n:`Slime Monster ${i}`, lp:10, hit:6, slime:true});
    foes.push({n:'the Black Knight', lp:80, hit:4, dmg:4, bkArm:[12, 6, 4], id:'blackknight'});
    o.push(['Fight', [fight(foes.map(x => { const y = Object.assign({}, x); delete y.k; return y; }), {fr:false, final:true, note:`${!c.sf.dwarves || !c.sf.djinns ? 'You have not dealt with ' + (!c.sf.dwarves && !c.sf.djinns ? 'the Dwarves and the Djinns' : !c.sf.dwarves ? 'the Dwarves' : 'the Djinns') + ', so they attack too. ' : ''}The Slime Monsters poison you on their first hit: then you lose 2 LIFE POINTS every time you hit, until cured. The Black Knight\u2019s magic armor stops 12, then 6, then 4 every time.${H.has(c, 'Tinglering') ? ' Your Tinglering halves the Djinns\u2019 damage.' : ''}`, win:201})]]);
    return [ch('The Black Knight of Avalon and his monsters.', ...o)]; },
  finBribe(c, st, H){ c.gems = H.num(c.gems) - 1000; c.gold = H.num(c.gold) - 500; H.say(c, 'You offer two precious stones and 500 Gold Pieces.');
    return [roll('The bribe: 8 or more', 2, [[2, 7, [note('Refused, and the bribe is lost.'), fn('final')]], [8, 12, [fn('finTook', {k:st.k}), fn('final')]]])]; },
  finTook(c, st, H){ c.sf['fb_' + st.k] = 1; H.say(c, 'Accepted: it stands aside.'); },
  dead14(c, st, H){ const inK = !!c.sf.kingdom; c.g.noRes = false;
    return [ch('Welcome to the dreaded 14. You roll your LIFE POINTS again; monsters you killed stay dead.', inK ? ['Roll new LIFE POINTS and go direct to 65', [fn('restart', {to:'65'})]] : null,
      [inK ? 'Roll new LIFE POINTS and explore an earlier section you have not entered: start again where Merlin\u2019s spell drops you (3)' : 'Roll new LIFE POINTS and start out again where Merlin\u2019s spell drops you (3)', [fn('restart', {to:'3'})]])]; },
  restart(c, st, H){ const keepAll = H.test(c, 'rul:rDeath=b'); H.rollLP(c);
    const keep = {}; for(const k of ['rul', 'kingdom', 'mazeSolved', 'carried', 'djinnSlave', 'dwarves', 'djinns', 'botasDead', 'vampsDone', 'antsDone', 'zapped', 'saw65', 'carrot', 'djinnCalls', 'resN']) if(c.sf[k] != null) keep[k] = c.sf[k];
    for(const k of Object.keys(c.sf)) if(/^got_/.test(k) && keepAll) keep[k] = c.sf[k];
    if(!keepAll){ c.gold = 0; c.gems = 0; }
    c.sf = keep; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`); return [to(st.to)]; },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('65')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  coffin(c, st, H){ const n = H.num(st.n); if(n > 5) return [die('Your air runs out.')]; return [roll(`Attract their attention: a 6 (try ${n} of 5)`, 1, [[1, 5, [fn('coffin', {n:n + 1})]], [6, 6, [note('They hear you!'), fn('dreamBack')]]])]; },
  bonds(c, st, H){ const b = H.num(c.sf.bonds), e = H.num(c.sf.effort); if(e > b){ H.say(c, `Your effort ${e} beats the bonds\u2019 ${b}: you run.`); return [fn('dreamBack')]; } return [die(`The bonds\u2019 ${b} hold against your ${e}.`)]; },
  leg(c, st, H){ c.sf.legN = 3; H.say(c, 'Your real left leg will be numb for three sections: in a fight you miss every third strike.'); return [fn('dreamBack')]; }
};

/* ---------- combat details ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const book = {id:'gq:3', sys:'gq', title:'The Gateway of Doom', series:'GrailQuest', start:'start', death:'14', S, fn:FN, teleAny:false, freeShop:true,
  startLine:'At the Crossroads of the Oak, on a misty Monday morning, Pip waits for Merlin.',
  kit0:{inv:[], ff:10, fb:2, pot:18, salve:5}, kit:{inv:[], ff:10, fb:2, pot:18, salve:5},
  newNote:'Merlin gives you your equipment in the story, and Excalibur Junior at 9.',
  carryFrom:'gq2', carryGold:true,
  carryItems:[['Excalibur Junior', 'Excalibur Junior'], ['Dragonskin jacket', 'Dragonskin jacket'], ['Tinglering', 'Tinglering'], ['Luckstone', 'Luckstone'], ['double-headed copper coin', 'double-headed copper coin'], ['globule wand', 'globule wand'], ['magic duck', 'magic duck'],
    ['Healing Spell scroll', 'Healing Spell scroll'], ['Teleportation Spell scroll', 'Teleportation Spell scroll'], ['Death Spell scroll', 'Death Spell scroll'], ['Hypnotism Spell scroll', 'Hypnotism Spell scroll'], ['Antidote Spell scroll', 'Antidote Spell scroll'],
    ['ebony wand', 'ebony wand'], ['the Orb of the Dragonmaster', 'the Orb of the Dragonmaster']],
  weapons:{'Battleaxe':4, 'Dagger':2, 'Flail':2, 'War Hammer':3, 'Lance':5, 'Mace':4, 'Sword':3},
  armour:{'Chainmail':3, 'Leather armor':2, 'Plate armor':4},
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes a spell on an object'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'},
    {k:'plop', n:'P.L.O.P.', cost:3, need:6, d:'picks one lock'},
    {k:'pid', n:'P.I.D.', cost:3, out:true, d:'shrinks you to six inches until the next section'},
    {k:'pals', n:'P.A.L.S.', cost:3, fight:true, veg:true, d:'an attacking vegetable turns friendly'},
    {k:'pil', n:'P.I.L.', cost:3, d:'levitation (indoors you bang your head)'},
    {k:'pops', n:'P.O.P.S.', cost:3, fight:true, ej:true, d:'doubles Excalibur Junior\u2019s next damage, halves the one after'}],
  shop:[['Merlin\u2019s Inventory', [['Axe', 0], ['Artificial Aardvark', 0], ['Backpack', 0], ['Blanket', 0], ['Bandages', 0], ['Bookworm', 0], ['Blue powder', 0, {note:'one use: thrown behind you, 6 or more and your pursuer breaks its neck'}],
    ['Carpentry hammer', 0], ['Cooking utensils', 0, {w:4}], ['Container of oil', 0], ['Climbing spikes', 0], ['Change of clothes', 0], ['Change of boots', 0], ['Clickstick', 0, {note:'talk to crickets'}], ['Dog collar', 0], ['Fish-hooks', 0],
    ['Food rations', 0, {w:4, note:'one LIFE POINT back each time you eat'}], ['Gold braid', 0], ['Harp', 0], ['Healing potion (1 dose)', 0, {k:'pot', n:1}], ['Hasp', 0], ['Joke Book', 0], ['Knife', 0], ['Leather thong-thing', 0], ['Lute', 0],
    ['Parchment (12 sheets)', 0], ['Powdered ink', 0], ['Quill pen', 0], ['Rope (15 m coil)', 0], ['Sack (per six)', 0], ['Saw', 0], ['Tent', 0, {w:5}], ['Tinderbox', 0], ['Waterbag', 0], ['Xylophone', 0]].map(x => [x[0], 0, Object.assign({one:true}, x[2] || {})])]],
  shopNote(c){ return `Free from a grateful gnome. Every item takes one off your SPEED (some more): SPEED now ${speed(c)} of ${num(c.spd0)}${slow(c) ? ', below half: you will strike only every other turn' : ''}.`; },
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0; },
  needAdj(c, st, base){ if((st.you || {}).hit) return base; if(F_(c).kingdom && !lit(c)) return Math.max(base, 8); return base; },
  spellBlocked(c){ return num(F_(c).noSpell) > 0; },
  spellCost(c, z){ return z.cost * ((c.pp || {}).zap2 ? 2 : 1); },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14') return out;
    if(num(s.noSpell) > 0){ s.noSpell--; if(!s.noSpell) out.push(note('Your magic has come back.')); }
    if(num(s.legN) > 0){ s.legN--; if(!s.legN) out.push(note('Your leg is no longer numb.')); }
    if(s.poison5) out.push(lp(-5, 'the spike poison'));
    return out; },
  onSleep(c){ delete F_(c).noSpell; },
  fightStart(c, st, f, H){ const s = F_(c); if(s.lampOn && num(c.lamp) > 0){ c.lamp--; delete s.lampOn; f.armX = 3; f.lampLit = true; H.say(c, `You light the brass lamp: its smoke takes 3 off every damage against you (${c.lamp} uses left).`); }
    for(const x of f.list) if(x.veg == null && /Tubarino/.test(x.n)) x.veg = true; },
  roundAdj(c, st, f, q, H){ const s = F_(c), nr = num(f.rnd) + 1;
    for(const x of f.list){ if(st.hug && x.id === 'bear') x.dmg = nr % 3 === 0 ? 4 : 2; if(x.hitAfter && nr > 1) x.hit = x.hitAfter; }
    if(f.list.some(x => x.twice)){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i]) && f.list[+q[i].split(':')[1]].twice) q.splice(i, 0, q[i]); }
    const drop = () => { const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); return true; } return false; };
    if(slow(c) && nr % 2 === 0 && drop()) H.say(c, 'Below half SPEED: you cannot strike this round.');
    if(num(f.para) > 0){ f.para--; if(drop()) H.say(c, 'You are paralyzed by the Medusa.'); }
    while(num(f.skip) > 0 && q.includes('you')){ f.skip--; drop(); H.say(c, 'The paralysing stiletto: you miss a strike.'); }
    if(st.miss3 || num(s.legN) > 0){ f.myN = num(f.myN) + q.filter(t => t === 'you').length; if(f.myN >= 3){ f.myN -= 3; if(drop()) H.say(c, st.miss3 ? 'You miss every third strike.' : 'Your numb leg: you miss every third strike.'); } }
    if(f.tank) for(let i = 0; i < q.length; i++) if(q[i] === 'you') q[i] = 'ally:tank';
    if(s.carrot && s.kingdom && !st.dark){ const i = q.lastIndexOf(f.tank ? 'ally:tank' : 'you'); q.splice(i >= 0 ? i + 1 : 0, 0, 'ally:carrot'); } },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight, notes = []; let d = dm;
    if(st.rowYou) f.row = 0;
    if(st.ejDmg && (c.inv || []).includes('Excalibur Junior')){ d = Math.max(0, d + st.ejDmg); }
    if(x.bkArm){ const a = x.bkArm[Math.min(num(x.bkHit), 2)]; x.bkHit = num(x.bkHit) + 1; d = Math.max(0, d - a); notes.push(`His magic armor stops ${a}.`); }
    if(hasC(c, 'magic coin')){ d += 5; notes.push('The magic coin adds 5.'); }
    if(f.polish){ d += 2; }
    if(f.weed && x.veg){ d *= 2; f.weed = 0; notes.push('The weed-killer doubles it.'); }
    if(f.pops === 1 && (c.inv || []).includes('Excalibur Junior')){ d *= 2; f.pops = 2; notes.push('P.O.P.S. doubles it.'); } else if(f.pops === 2){ d = Math.floor(d / 2); f.pops = 0; notes.push('P.O.P.S. halves it.'); }
    if(hasC(c, 'cursed emerald')){ d = Math.max(0, d - 4); notes.push('The cursed emerald takes 4 off.'); }
    if(f.slimeP){ H.chgLP(c, -2, {why:'the Slime poison'}); }
    if(x.lp - d <= 0 && (x.id === 'mmum' || x.id === 'mdad')) f.babyFb = true;
    return {dm:d, note:notes.join(' ')}; },
  spellExtra(c, x, H){ return hasC(c, 'magic coin') ? 5 : 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    if(x.baby && f.babyFb && !f.babyDone){ f.babyDone = true; const dm = Math.max(0, 75 - (f.armX || 0)); H.chgLP(c, -dm, {why:'Little Baby\u2019s Fireball'}); return `Little Baby hurls his Fireball, and it hits you for ${dm}.`; }
    if(x.medusa && tot === 12){ f.para = 4; }
    if(st.stiletto) f.skip = num(f.skip) + 1;
    if(hasC(c, 'collapsible shield')){ f.shN = num(f.shN) + 1; if(f.shN % 3 === 0) return 'a hit, but your collapsible shield stops it.'; }
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight;
    if(x.kill3 && num(x.hits) >= 2){ H.say(c, `${x.n}: a third hit, and its poison kills you.`); return 9999; }
    if(x.slime && !f.slimeP){ f.slimeP = true; H.say(c, 'The Slime poisons you: now you lose 2 LIFE POINTS every time you hit, until cured.'); }
    if(x.djinn && st.final && hasC(c, 'Tinglering')) return Math.floor(dm / 2);
    return dm; },
  fightActs(c, st, f, H){ const s = F_(c), o = []; if(/^d/.test(c.g.sec)) return o;
    if(hasC(c, 'the Djinn of the Tinglering') && hasC(c, 'Tinglering') && num(s.djinnCalls) < 3 && !f.tank && !st.dark && !/^d/.test(c.g.sec)) o.push([`Rub the Tinglering: the Djinn fights for you (${3 - num(s.djinnCalls)} of 3 left)`, 'djinn']);
    if(s.gnurl && !f.tank && !/^d/.test(c.g.sec)) o.push(['Call the Gnurlbash Monster to fight this monster for you', 'gnurl']);
    if(num(c.polish) > 0 && !f.polish && hasC(c, 'Excalibur Junior')) o.push([`Spit\u2019n\u2019Polish on Excalibur Junior: +2 this fight (${c.polish} left)`, 'polish']);
    if(num(c.weed) > 0 && !f.weed && f.list.some(x => x.veg && x.lp > 0)) o.push([`Rub weed-killer on your sword: double damage at your first hit on a vegetable (${c.weed} left)`, 'weed']);
    if(f.slimeP && (num(c.anti) > 0 || hasC(c, 'powdered shark teeth'))) o.push(['Cure the Slime poison (it takes your turn)', 'cure']);
    return o; },
  FA:{
    djinn(c, st, f, H){ F_(c).djinnCalls = num(F_(c).djinnCalls) + 1; f.tank = {n:'the Djinn', lp:100, hit:5, dmg:3, gone:'he stops fighting until you call him again'}; f.queue = f.queue.map(t => t === 'you' ? 'ally:tank' : t); f.last = 'You rub the Tinglering, and the Djinn appears to fight for you.'; H.say(c, f.last); },
    gnurl(c, st, f, H){ delete F_(c).gnurl; f.tank = {n:'the Gnurlbash Monster', lp:30, hit:6, dmg:2, gone:'disappears'}; f.queue = f.queue.map(t => t === 'you' ? 'ally:tank' : t); f.last = 'The Gnurlbash Monster fights this one for you.'; H.say(c, f.last); },
    polish(c, st, f, H){ c.polish--; f.polish = 1; f.last = 'Excalibur Junior gleams: +2 damage this fight.'; H.say(c, f.last); },
    weed(c, st, f, H){ c.weed--; f.weed = 1; f.last = 'Weed-killer on the blade.'; H.say(c, f.last); },
    cure(c, st, f, H){ if(num(c.anti) > 0) c.anti--; else { const i = c.inv.indexOf('powdered shark teeth'); if(i >= 0) c.inv.splice(i, 1); } f.slimeP = false; f.last = 'You cure the Slime poison.'; return 'turn'; }},
  allyOf(c, f, t){ if(t === 'ally:tank') return f.tank; if(t === 'ally:carrot') return {n:'the Vampire Carrot', hit:6}; return null; },
  allyStrike(c, st, f, t, x, H){ const d = H.roll(2), v = H.sum(d); H.rec(t === 'ally:carrot' ? 'The Vampire Carrot' : f.tank.n, d, 6, 0, '');
    if(t === 'ally:carrot'){ if(v >= 6){ f.carRow = num(f.carRow) + 1; const dm = v - 6; if(f.carRow >= 3){ x.lp = 0; f.last = `The Vampire Carrot rolls ${v}: a third bite in a row, and ${x.n} is dead.`; f.carRow = 0; } else { x.lp = Math.max(0, x.lp - dm); f.last = `The Vampire Carrot rolls ${v}: it bites ${x.n} for ${dm} (${x.lp} left).`; } } else { f.carRow = 0; f.last = `The Vampire Carrot rolls ${v}: a miss.`; } return; }
    const T = f.tank; if(v < T.hit){ f.last = `${T.n} rolls ${v}: a miss.`; return; } const dm = Math.max(0, v - T.hit + T.dmg - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${T.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  tankGone(c, f, H){ f.tank = null; f.queue = f.queue.map(t => t === 'ally:tank' ? 'you' : t); },
  canRes(c, H){ return hasC(c, 'Resurrection Spell') && num(F_(c).resN) < 3; },
  resRoll(c, H){ const d = H.roll(2), v = H.sum(d); H.rec('Resurrection', d, 6, 0, '10 or more'); F_(c).resN = num(F_(c).resN) + 1; H.say(c, `The Resurrection Spell: you roll ${v}.`);
    if(v >= 10){ c.lp = H.cap(c); F_(c).noSpell = 3; H.say(c, 'You rise again with all your LIFE POINTS. No other spells for three sections, or until you Sleep.'); return true; } return false; },
  onDeath(c, why, H){ if(num(c.lp) > 0 || !this.canRes(c, H)) return null; const rest = c.g.q.slice(0);
    c.g.fight = null; c.g.q = [{t:'roll', q:'You are dead. Cast the Resurrection Spell: 10, 11 or 12', n:2, luck:false, tbl:[[2, 12, [{t:'fn', f:'resTry', rest}]]]}]; H.run(c); return true; },
  sheetRows(c, H){ const s = F_(c), r = [];
    if(num(c.spd0)) r.push(['SPEED', `${speed(c)} of ${c.spd0}${slow(c) ? ': below half, you strike only every other turn' : ''}`]);
    if(num(c.gems)) r.push(['Gems', `worth ${c.gems} Gold Pieces${c.gems % 500 === 0 ? ` (${c.gems / 500} ${c.gems === 500 ? 'ruby' : 'rubies'})` : ''}`]);
    if(num(c.pot1)) r.push(['Healing potion (one die)', `${c.pot1} doses`]);
    if(num(c.seeds)) r.push(['Spif seeds', `${c.seeds}${num(s.seedsEaten) ? `; ${s.seedsEaten} eaten` : ''}`]);
    if(num(c.anti)) r.push(['Poison Antidote', `${c.anti} swigs`]);
    if(hasC(c, 'brass lamp')) r.push(['Brass lamp', `${num(c.lamp)} uses of oil${s.lampOn ? '; lit for the next encounter' : ''}`]);
    if(num(c.polish)) r.push(['Spit\u2019n\u2019Polish', `${c.polish} fights`]);
    if(num(c.weed)) r.push(['Weed-killer', `${c.weed} applications`]);
    if(hasC(c, 'teleport amulet')) r.push(['Teleport amulet', `${num(c.amT)} teleports, ${num(c.amB)} stops`]);
    if(hasC(c, 'Talisman of Wandering Monster Protection')) r.push(['Talisman', `${num(c.tal)} charges`]);
    if(hasC(c, 'the Djinn of the Tinglering')) r.push(['The Djinn', `${3 - num(s.djinnCalls)} of 3 calls left`]);
    if(s.poison1 || s.poison5) r.push(['Poisoned', s.poison1 ? '1 LIFE POINT for every 10 feet' : '5 LIFE POINTS for every 40 feet or new section']);
    if(s.kingdom) r.push(['Light', lit(c) ? ((c.pp || {}).light ? 'the Light Spell' : 'the Vicar\u2019s tar torch') : 'none: you need 8 to hit']);
    return r; },
  sheetActs(c, fi, H){ const s = F_(c), a = [];
    if(fi) return a;
    if(num(c.pot1) > 0 && num(c.lp) < H.cap(c)) a.push(['Drink a dose of healing potion (one die)', 'pot1']);
    if(num(c.seeds) > 0) a.push(['Swallow a Spif seed (LIFE POINTS to maximum)', 'seed']);
    if((s.poison1 || s.poison5) && num(c.anti) > 0) a.push(['Take a swig of the Poison Antidote', 'anti']);
    if((s.poison1 || s.poison5) && hasC(c, 'powdered shark teeth')) a.push(['Take the powdered shark teeth (cures poison)', 'teeth']);
    if(hasC(c, 'healing scroll') && num(c.lp) < H.cap(c)) a.push(['Read the healing scroll (two dice)', 'hscroll']);
    if(hasC(c, 'Food rations') && num(c.lp) < H.cap(c) && s.ateAt !== c.g.sec) a.push(['Eat from your rations (+1)', 'eat']);
    if(hasC(c, 'brass lamp') && num(c.lamp) > 0 && !s.lampOn) a.push(['Light the brass lamp before the next encounter', 'lamp']);
    if(hasC(c, 'teleport amulet') && num(c.amT) > 0) a.push([`Teleport with the amulet (${c.amT} left)`, 'amulet']);
    return a; },
  SA:{
    pot1(c, H){ const d = H.roll(1); H.rec('Healing potion', d, 6, 0, ''); c.pot1--; H.chgLP(c, H.sum(d), {why:'a dose of healing potion'}); },
    seed(c, H){ const s = F_(c); c.seeds--; s.seedsEaten = num(s.seedsEaten) + 1; H.chgLP(c, H.cap(c) - num(c.lp), {why:'a Spif seed'}); if(s.seedsEaten === 6){ c.perm = num(c.perm) + 1; c.lp = num(c.lp) + 1; H.say(c, 'Six Spif seeds: a PERMANENT LIFE POINT.'); } },
    anti(c, H){ c.anti--; delete F_(c).poison1; delete F_(c).poison5; H.say(c, 'The antidote cures the poison.'); },
    teeth(c, H){ c.inv.splice(c.inv.indexOf('powdered shark teeth'), 1); delete F_(c).poison1; delete F_(c).poison5; H.say(c, 'The powdered shark teeth cure the poison.'); },
    hscroll(c, H){ c.inv.splice(c.inv.indexOf('healing scroll'), 1); const d = H.roll(2); H.rec('Healing scroll', d, 6, 0, ''); H.chgLP(c, H.sum(d), {why:'the healing scroll'}); },
    eat(c, H){ F_(c).ateAt = c.g.sec; H.chgLP(c, 1, {why:'a ration'}); },
    lamp(c, H){ F_(c).lampOn = 1; H.say(c, 'The lamp is ready: it will burn through your next encounter.'); },
    amulet(c, H){ if(!c.g || c.g.fight || !c.g.q[0] || c.g.q[0].t !== 'choose') return; return [{t:'fn', f:'amuletGo'}]; }},
  rulings:[
    {k:'rKO', q:'When you fall to 5 LIFE POINTS or less in a fight, what happens?', why:'The Rules of Combat say an enemy is knocked out at 5; the Sections only say what happens if you are killed.', a:'You are knocked out: the fight is lost', b:'You fight on until you reach 0'},
    {k:'rFR', q:'How do you test for a Friendly Reaction?', why:'Section 21 says your three dice together must score less than the enemy\u2019s one die; the rule card says one die three times for you.', a:'Three tries: any one lower than his', b:'The three added together must be lower'},
    {k:'rFRexp', q:'Does a Friendly Reaction or a bribe earn the EXPERIENCE POINT of a fight won?', why:'You go on as if you had won the fight.', a:'No: no fight was fought', b:'Yes: as if you had won'},
    {k:'rDeath', q:'When you die and start again, what do you keep?', why:'Section 14 has you roll new LIFE POINTS and start out again; the rule card says treasure collected is lost unless you are told otherwise.', a:'Your equipment, but not your gold and gems', b:'Everything, gold and gems too'},
    {k:'rTorch', q:'Does the Vicar\u2019s tar torch (Section 6) light your way in the Ghastly Kingdom?', why:'Section 65 says you fight in the dark without torches, lamps or other light; the Vicar\u2019s torch is one, though it gives little light.', a:'Yes: it is a torch', b:'No: it is burned out by then'},
    {k:'rMis', q:'In the village (12, 27, 42), some choices print the wrong section: the church as 11 or 21, the store as 11, the wood as 41.', why:'Section 4 gives the church as 22, the store as 12 and the wood as 42; 11 is the glass lake and 21 is Merlin\u2019s rules.', a:'Go where the village map says', b:'As printed'},
    {k:'r173', q:'After the Ghouls\u2019 fight (166, 178, 188), where does the eastern door lead?', why:'Those sections print \u201cthe eastern door into 173\u201d, the room you are in; 192 and the map give the eastern door to 176.', a:'To 176', b:'As printed: 173'},
    {k:'rTal', q:'What does one charge of the Talisman of Wandering Monster Protection do?', why:'It ensures you never meet a Wandering Monster on the level you are in, and it has only two charges.', a:'No Wandering Monsters on that level from then on', b:'No Wandering Monsters on one walk'}],
  /* for the path-finding tests: where a step worked out in code can lead */
  fnTargets(st, noCorr){ const f = st.f, out = [];
    const corr = d => { const l = lvOf(d); if(noCorr) return []; if(!l) return []; return Object.keys(WALK[l].doors).filter(b => b !== d && WALK[l].doors[b] === WALK[l].doors[d]).map(b => DOORTO[b] === 'thru129' ? '129' : DOORTO[b]); };
    if(f === 'walk') for(const d of st.d || []) out.push(...corr(d));
    if(f === 'walkBack') out.push(...corr('164w'));
    if(f === 'walkGo' || f === 'arrive') out.push(DOORTO[st.b || st.d]);
    if(f === 'maze') for(const [, t] of MAZE[st.r] || []) out.push(t === 'E' ? '74' : t);
    if(f === 'misprint') out.push(st.ok, st.pr);
    if(f === 'lionRun') out.push('38', '52');
    if(f === 'tele') out.push(st.to);
    if(f === 'east173') out.push('176', '173');
    if(f === 'pitDie') out.push(st.to, '81');
    if(f === 'final') out.push('201');
    if(f === 'k144' || f === 'thru129') out.push(...corr('129n'), ...corr('129e'));
    if(f === 'cross105') out.push(...corr('105w'));
    if(f === 'antsOut' || f === 'ants') out.push(...corr('90'), '110');
    if(f === 'gollHits') out.push('137');
    if(f === 'wizard') out.push('142', '102', '87');
    if(f === 'minches') out.push('113', '126', '87');
    if(f === 'botas') out.push('146', '102');
    if(f === 'carrot') out.push('123');
    if(f === 'twisted') out.push('123', '77', ...corr('92'));
    if(f === 'zapper') out.push(...corr('140'));
    if(f === 'pit96') out.push(...corr('96w'));
    if(f === 'pit95') out.push('110');
    if(f === 'vampires' || f === 'vampFight') out.push('151', ...corr('156'));
    if(f === 'urnDjinns') out.push(...corr('162'));
    if(f === 'dead14') out.push('65', '3');
    return out.filter(Boolean).map(String); },
  begin(c){ c.sf = c.sf || {}; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 9; return Math.min(np || 999, n); }
};
FN.resTry = function(c, st, H){ const v = c.g.lastRoll; F_(c).resN = num(F_(c).resN) + 1; if(v >= 10){ c.lp = H.cap(c); F_(c).noSpell = 3; H.say(c, 'The Resurrection Spell works: you rise with all your LIFE POINTS.'); return st.rest || []; } c.g.noRes = true; return [die('The Resurrection Spell fails.')]; };
const F_ = c => (c.sf = c.sf || {});
const num = v => (+v || 0);
window.BOOKS.gq3 = book;
})();
