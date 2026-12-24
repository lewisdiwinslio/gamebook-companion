
const KAT = {n:'Katana', atk:0, dmg:2, sword:true, edge:true};
const WAK = {n:'Wakizashi', atk:-1, dmg:2, sword:true, edge:true};
const hasI = (c, n) => inv(c).includes(n);
const ARROWS = {W:['willow-leaf', 2], B:['bowel-raker', 3], A:['armor-piercer', 2], H:['humming-bulb', 1]};
const arrowsLeft = c => { const F = F0(c); return ['W', 'B', 'A', 'H'].map(k => num(F['a' + k])).reduce((a, b) => a + b, 0); };
const canShoot = c => !!F0(c).kyu && hasI(c, I.bow);
const ALLIES = ['aTatsu', 'aKirin', 'aEleanor', 'aGolden', 'aPhoenix', 'aTiger'];
const RULINGS = [
  {k:'nito', q:'Ni-to-Kenjutsu: what is the second attack?', why:'The book says a roll of 9 or more lets you make another attack before your enemy can fight back.', a:'Roll again against the Attack Strength your enemy rolled this round; only you can wound', b:'The second attack hits without a roll'},
  {k:'armor', q:'Superior armor: how long does its +1 Skill last?', why:'The book says you may add 1 to your Skill while wearing it.', a:'For the rest of the adventure (you keep wearing it; Initial Skill rises by 1 once)', b:'Your current Skill only, as an ordinary bonus'}
];
const DOORS = [[30, 'The Pinnacle of Ultimate Height'], [68, 'The Elder Plains'], [66, 'The Mountain of Ineffable Holiness'], [78, 'The Endless Sands of Akhon'], [98, 'The Swamps of Primordial Mire'], [110, 'The Eternal Tower'], [126, 'The Enchanted Wood']];
const fnx = {
  hon(c, s, h){ const F = F0(c); F.hon = num(F.hon) + s.n; h.say(c, `Honor ${s.n > 0 ? '+' : ''}${s.n}${s.why ? ' for ' + s.why : ''}: now ${F.hon}.`); return F.hon <= 0 ? [to(99)] : []; },
  quiver(c, s, h){ const F = F0(c); F.aW = 3; F.aB = 3; F.aA = 3; F.aH = 3; return []; },
  riddle(c, s, h){ return [{t:'num', q:`${s.q}: take each letter of your answer as its number in the alphabet (a = 1 to z = 26), add them up and enter the total`, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [note('That paragraph would not make sense.'), to(26)]; },
  loseKatana(c, s, h){ const F = F0(c); F.noKat = 1; c.sorW = Object.assign({}, WAK); h.say(c, 'You give up your katana and fight with your wakizashi: \u22121 Attack Strength until you find another katana.'); return []; },
  hub(c, s, h){ const F = F0(c); const o = DOORS.filter(([n]) => !F['d' + n]).map(([n, t]) => [t, [flag('d' + n), to(n)]]); o.push(['The Place of Battle', [to(138)]]); return [ch('Eight doors surround you in the Hub. Which will you go through?', ...o)]; },
  captured(c, s, h){ const F = F0(c); c.sorW = null; c.sorWs = []; if(hasI(c, I.bow)){ c.inv = inv(c).filter(x => x !== I.bow); F.bowTaken = 1; } F.unarmed = 1; h.say(c, 'They take your swords' + (F.bowTaken ? ' and your bow.' : '.')); return []; },
  reclaim(c, s, h){ const F = F0(c); c.sorW = Object.assign({}, F.noKat ? WAK : KAT); c.sorWs = []; delete F.unarmed; delete F.noWak; if(F.bowTaken){ c.inv = inv(c).concat([I.bow]); delete F.bowTaken; } if(F.kyu){ F.aW = 3; F.aB = 3; F.aA = 3; F.aH = 3; h.say(c, 'You fill your quiver again: three of each kind of arrow.'); } return []; },
  oneSword(c, s, h){ const F = F0(c); c.sorW = Object.assign({}, KAT); delete F.unarmed; F.noWak = 1; h.say(c, 'You have one sword: no Ni-to-Kenjutsu until you find a shortsword, and no Kyujutsu until you have a bow again.'); return []; },
  arrowUse(c, s, h){ const F = F0(c); F['a' + s.k] = Math.max(0, num(F['a' + s.k]) - (s.n || 1)); return []; },
  arrowAny(c, s, h){ const F = F0(c); let n = s.n || 1; for(const k of ['W', 'A', 'B', 'H']) while(n > 0 && num(F['a' + k]) > 0){ F['a' + k]--; n--; } return []; },
  arrowLose(c, s, h){ const F = F0(c); for(const k of ['W', 'A', 'B', 'H']) if(s[k]) F['a' + k] = Math.max(0, num(F['a' + k]) - s[k]); return []; },
  shootAny(c, s, h){ const F = F0(c); const o = ['W', 'B', 'A', 'H'].filter(k => num(F['a' + k]) > 0).map(k => [`A ${ARROWS[k][0]} arrow (${num(F['a' + k])} left)`, [fn('arrowUse', {k, n:1}), flag('lastArrow', k), SK(s.hit, s.miss, s.q, 1)]]);
    return o.length ? [ch('Which arrow will you fire?', ...o)] : [note('You have no arrows left.')].concat(s.miss); },
  which207(c, s, h){ return F0(c).lastArrow === 'B' ? [to(239)] : [to(223)]; },
  volley(c, s, h){ const out = []; F0(c).pre = 0;
    for(let i = 0; i < s.n; i++) out.push(fn('shot', {k:s.k, i:i + 1, n:s.n, foe:s.foe}));
    return out.concat(s.then || []); },
  shot(c, s, h){ const F = F0(c); if(!canShoot(c) || !arrowsLeft(c)) return [];
    const kinds = s.k ? [s.k] : ['W', 'B', 'A', 'H']; const ok = kinds.filter(k => num(F['a' + k]) > 0); if(!ok.length) return [];
    const go = k => [fn('arrowUse', {k, n:1}), {t:'dice', d:'2d6', k:'shotR', q:`Arrow ${s.i} of ${s.n} at the ${s.foe}: less than your Skill hits`}, fn('shotRes', {k, foe:s.foe})];
    return ok.length === 1 ? go(ok[0]) : [ch(`Arrow ${s.i} of ${s.n}: which kind?`, ...ok.map(k => [`A ${ARROWS[k][0]} arrow (${ARROWS[k][1]} Stamina, ${num(F['a' + k])} left)`, go(k)]))]; },
  shotRes(c, s, h){ const F = F0(c); if(num(F.shotR) < num(c.sk)){ F.pre = num(F.pre) + ARROWS[s.k][1]; h.say(c, `A hit: the ${s.foe} loses ${ARROWS[s.k][1]} Stamina.`); } else h.say(c, 'The arrow misses.'); return []; },
  mukade(c, s, h){ const win = s.win || 62; const fightIt = [fight(foe('Mukade', 7, 20), {pre:true, win})];
    if(canShoot(c) && arrowsLeft(c)) return [ch('The Mukade ripples towards you.', ['Fire two arrows before it reaches you', [fn('volley', {n:2, foe:'Mukade'})].concat(fightIt)], ['Draw your sword', fightIt])];
    return fightIt; },
  mukadeLoot(c, s, h){ const F = F0(c); const o = [];
    if(!F.fanDone) o.push(['Pick up the war-fan and open it', [to(182)]]);
    if(!F.ichorDone) o.push(['Drink some of the liquid', [to(196)]]);
    if(!F.helmDone) o.push(['Put on the helmet', [to(210)]]);
    o.push(['Leave the cavern through the exit', [to(222)]]);
    return [ch('In the Mukade\u2019s treasure: a silver helmet, a bottle of greenish-black liquid and an iron war-fan.', ...o)]; },
  ichor(c, s, h){ const v = Math.min(num(c.stI), num(c.st) + 3); h.say(c, `The ichor heals you: Stamina ${v}.`); c.st = v; c.inv = inv(c).concat(['Bottle of Ichor (one drink: up to 5 Stamina)']); return []; },
  wieldBest(c, s, h){ const F = F0(c); c.sorW = Object.assign({}, F.noKat ? WAK : KAT); return []; },
  singingDeath(c, s, h){ c.lk = num(c.lk) + 2; c.sk = num(c.sk) + 2; c.st = num(c.st) + 4; c.inv = inv(c).concat(['Singing Death']); c.sorW = {n:'Singing Death', atk:0, dmg:2, sword:true, edge:true}; h.say(c, `Singing Death is in your hands: Luck ${c.lk}, Skill ${c.sk}, Stamina ${c.st}.`); return []; },
  restore74(c, s, h){ const o = []; if(num(c.sk) < num(c.skI)) o.push(['Restore 1 Skill point', [sk(1, 'the Dai-Oni\u2019s fading magic')]]); if(num(c.lk) < num(c.lkI)) o.push(['Restore 1 Luck point', [lk(1, 'the Dai-Oni\u2019s fading magic')]]); if(num(c.st) < num(c.stI)) o.push(['Restore 2 Stamina points', [fn('heal', {n:2})]]); return o.length ? [ch('The Dai-Oni\u2019s magic fades: restore one of these.', ...o)] : []; },
  back292(c, s, h){ return [to(292)]; },
  heal(c, s, h){ const v = Math.min(num(c.stI), num(c.st) + s.n); if(v > num(c.st)) h.say(c, `Stamina restored to ${v}.`); c.st = Math.max(num(c.st), v); return []; },
  r233(c, s, h){ return num(F0(c).r233) + 2 < num(c.sk) ? [to(171)] : [to(117)]; },
  newArmor(c, s, h){ const F = F0(c); delete F.noArmor; c.inv = inv(c).concat([s.n]); if(!F.armB){ F.armB = 1; if(h.rul(c, 'armor') !== 'b') c.skI = num(c.skI) + 1; c.sk = num(c.sk) + 1; h.say(c, `You put on the ${s.n}: Skill +1.`); } else h.say(c, `You put on the ${s.n}.`); return []; },
  tsunewara(c, s, h){ if(F0(c).kyu){ c.inv = inv(c).concat(['Tsunewara\u2019s White-feathered Arrow']); h.say(c, 'The arrow, fletched with white eagle feathers, was made by Tsunewara: it should dispel evil spirits.'); } return []; },
  lowFoe(c, st, f, h){ if(f.foes.some(x => x.st > 0 && x.st <= st.lowFoe)) return [to(st.lowFoeTo)]; },
  burners(c, st, f, h){ if(f.foes.some(x => x.st <= 0)) return f.lost === 0 ? [to(347)] : [to(365)]; },
  undead(c, st, f, h){ const x = f.foes[0]; if(x && x.st <= 5){ F0(c).k_undead = Math.max(1, x.st); return [to(32)]; } },
  gargBolt(c, st, f, r, h){ if(f.rnd % 3 !== 0 || f.foes[0].st <= 0) return; if(!r) return {label:'Gargantus fires ruby bolts from his eyes: roll one die (even, you dodge; odd, \u22124 Stamina)', n:1};
    if(r[0] % 2){ h.chg(c, 'st', -4, {why:'the ruby bolts'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the ruby bolts.'); },
  daiOni(c, st, f, r, h){ if(!r) return {label:'The Dai-Oni\u2019s magic: roll one die', n:1}; F0(c).k_daioni = Math.max(1, f.foes[0].st); return {end:[to(r[0] <= 2 ? 90 : r[0] <= 4 ? 102 : 118)]}; },
  ikiruHit(c, st, f, r, h){ if(!r) return {label:'Test your Luck: Lucky, Singing Death strikes Ikiru with lightning', n:2}; const ok = r[0] + r[1] <= num(c.lk); c.lk = num(c.lk) - 1; if(ok) return {end:[to(235)]}; h.say(c, 'Unlucky: fight on.'); },
  ikiruDrain(c, st, f, r, h){ if(!r) return {label:'Ikiru\u2019s runesword surges: roll two dice (more than your Stamina and it drains you)', n:2}; if(r[0] + r[1] > num(c.st)){ F0(c).k_ikiru = Math.max(1, f.foes[0].st); return {end:[to(47)]}; } h.say(c, 'You resist the runesword.'); },
  ikiruLuck(c, st, f, r, h){ if(!r) return {label:'Test your Luck: Unlucky, and Ikiru\u2019s web of shadow takes you', n:2}; const ok = r[0] + r[1] <= num(c.lk); c.lk = num(c.lk) - 1; if(!ok) return {end:[to(109)]}; h.say(c, 'Lucky: fight on.'); },
  shadowHit(c, st, f, r, h){ if(!r) return {label:'Your blow: roll one die (even, 2 Stamina; odd, only 1)', n:1}; if(r[0] % 2){ const x = f.foes.find(y => y.id === f.last.id) || f.foes[0]; x.st += 1; h.say(c, 'Your blow passes partly through it: only 1 Stamina.'); } },
  phoenix(c, st, f, r, h){ if(!r) return {label:'The Phoenix\u2019s flames: roll one die and subtract 1', n:1}; const d = Math.max(0, r[0] - 1); c.st = num(c.st) + f.last.d - d; h.say(c, `The flames cost you ${d} Stamina: Stamina ${num(c.st)}.`); if(num(c.st) <= 0) return 'dead'; }
};
const fnDice = {};
def('start', note('You carry your katana (longsword), your wakizashi (shortsword), your battle armor, Provisions for ten meals (eat one at any time except in a battle for 4 Stamina) and the Seal of the Shogun. You begin with 3 Honor points; if your Honor ever falls to 0, you turn to 99.'), flag('hon', 3), {t:'wpn', w:KAT},
  ch('Choose your special skill', ['Kyujutsu (archery): a bow and twelve arrows', [flag('kyu'), item(I.bow), fn('quiver')]], ['Iaijutsu (fast draw): in the first round of every fight you hit without rolling, for 3 Stamina', [flag('iai')]],
    ['Karumijutsu (heroic leaping): the book tells you when you can use it', [flag('karu')]], ['Ni-to-Kenjutsu (two swords): an attack roll of 9 or more lets you strike again', [flag('nito')]]), to(1));
const book0 = {id:'ff:20', sys:'ff', title:'Sword of the Samurai', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potion:false,
  kit:['Battle Armor', I.seal, I.wak], gold0:0,
  kitText:'You carry your katana and wakizashi, your battle armor, Provisions for ten meals and the Seal of the Shogun. There is no potion in this book.',
  startLine:'The Shogun sends you to bring back Singing Death.',
  noWeapon:c => -2, bareLabel:'bare hands <small>(\u22122 Attack Strength without your swords)</small>',
  test(c, t){ const F = F0(c);
    if(t === 'allies') return ALLIES.some(a => F[a]) || hasI(c, ROD);
  },
  use:{
    'Bottle of Ichor (one drink: up to 5 Stamina)':{fight:false, x:'You drink the last of the ichor', fn:(c, h) => { c.st = Math.min(num(c.stI), num(c.st) + 5); h.dropItem(c, 'Bottle of Ichor (one drink: up to 5 Stamina)'); }}
  },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.pre && num(F.pre)){ f.foes[0].st -= num(F.pre); h.say(c, `Your arrows have already cost the ${f.foes[0].n} ${F.pre} Stamina.`); F.pre = 0; }
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; } },
  firstRound(c, st, f){ return F0(c).iai && !st.noIai && !F0(c).unarmed ? {r:'win', why:'Iaijutsu: your fast draw hits for 3.'} : null; },
  fightActs(c, st, f){ const A = [], F = F0(c), L = f.last, x = f.foes.find(y => y.st > 0);
    if(F.nito && !F.noWak && !F.unarmed && f.yd && f.as && f.as.rnd === f.rnd && f.yd[0] + f.yd[1] >= 9 && f._nito !== f.rnd && x && !st.noNito){
      A.push({label:'Ni-to-Kenjutsu: strike again with your second sword', n:2, run:(c, f, r, h) => { f._nito = f.rnd; const t = f.foes.find(y => y.st > 0); if(!t) return; const ys = f.as.you - f.yd[0] - f.yd[1], fa = f.as.them[t.id] || 0;
        if(h.rul(c, 'nito') === 'b' || r[0] + r[1] + ys > fa){ t.st -= (st.dmg || 2); h.say(c, `Your second sword wounds ${t.n}: Stamina ${Math.max(0, t.st)}.`); } else h.say(c, `Your second blow is parried (${r[0] + r[1] + ys} to ${fa}).`); }}); }
    if(st.mantisLuck && L && !L.luck && L.t === 'hit') A.push({label:'Test your Luck on this blow (Lucky: 2 Stamina instead of 1)', n:2, run:(c, f, r, h) => { L.luck = true; const ok = r[0] + r[1] <= num(c.lk); c.lk = num(c.lk) - 1; const y = f.foes.find(z => z.id === L.id); if(ok){ y.st -= 1; h.say(c, 'Lucky: 2 Stamina.'); } else h.say(c, 'Unlucky: only 1.'); }});
    return A; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foeDmg' && F.noArmor && !st.foeDmg && v === 2) v = 4;
    if(kind === 'foeDmg' && st.free2 && f && f.rnd <= 2) v = 0;
    if(kind === 'dmg' && st.parry2 && f && f.rnd <= 2) v = 0;
    if(kind === 'dmg' && f && f.rnd === 1 && F.iai && !st.noIai && !F.unarmed) v = 3;
    if(kind === 'foe' && st.karuDodge && F.karu) v -= 1;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Honor', String(num(F.hon))]);
    const sk = F.kyu ? 'Kyujutsu' : F.iai ? 'Iaijutsu' : F.karu ? 'Karumijutsu' : F.nito ? 'Ni-to-Kenjutsu' : '';
    if(sk) r.push(['Special skill', sk]);
    if(F.kyu) r.push(['Arrows', `willow-leaf ${num(F.aW)}, bowel-raker ${num(F.aB)}, armor-piercer ${num(F.aA)}, humming-bulb ${num(F.aH)}`]);
    const al = [['aTatsu', 'the Tatsu'], ['aKirin', 'the Ki-Rin'], ['aEleanor', 'Eleanor'], ['aGolden', 'the Golden Company'], ['aPhoenix', 'the Phoenix'], ['aTiger', 'the Sabre-toothed Tiger']].filter(([k]) => F[k]).map(([, n]) => n);
    if(al.length) r.push(['Allies', al.join(', ')]);
    if(F.moichi) r.push(['With you', 'Moichi']);
    if(F.noArmor) r.push(['Armor', 'none: 4 Stamina per hit']);
    return r; }
};
window.BOOKS.ff20 = book0;
})();
