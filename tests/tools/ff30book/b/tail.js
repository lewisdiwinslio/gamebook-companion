const RULINGS = [
  ['Tabasha the Bazouk', 'You may call on her nine times in all, never in a fight. Before you set off you choose whether her once-only restore is for your Skill or your Luck (Luck also adds 1 to Initial Luck). Where a section marks a use, the guide marks it; at any choice you may also call on her to bring you a meal of Provisions or to make her restore. You cannot call on her after 364. If a section needs her when all nine are used, your quest ends as the book says.'],
  ['Secret Cyphers', 'Where the book asks you to speak a Cypher, type the number; the guide turns to that section, as the book does. Section 399 explains the counting system, and the guide shows it whenever the book sends you there.'],
  ['One-Strike Combat', 'Two dice each, with no Skill added: the higher throw knocks the other off; equal throws are thrown again. Where the book does not say otherwise, losing ends your quest.'],
  ['Fuel', 'Collected Fuel is counted on your sheet. The Everlasting Wood (278) lets you cook whenever the book offers it without using Fuel.'],
  ['The Feelbrethren Ring (31)', 'Once, in any one fight you choose, you lose no Stamina at all.'],
  ['The Spell of Life (203)', 'Once only, if your Stamina reaches zero in a fight, you carry on as though you had won, with Stamina 4, and lose 1 Skill.'],
  ['Figures cut off in the scan', 'The scan cuts off two figures at the page edge: Khuddam Griffkek\u2019s Stamina (127), where only a 1 shows, is taken as 12 like the other Khuddam; the Long-fanged Ghoul\u2019s Stamina (128) is taken as 8.']
];
const KH = ['Geshrak', 'Gurskut', 'Friankara', 'Barkek', 'Griffkek', 'Churka', 'Kahhrac'];
const khLeft = c => KH.filter(n => !F0(c)['kh_' + n]).length;
const tabLeft = c => 9 - num(F0(c).tabN);
const tabOK = c => !F0(c).noTab && tabLeft(c) > 0;
const d6 = () => 1 + Math.floor(Math.random() * 6);
const dice = q => ({t:'dice', d:'1d6', k:q.k, q:q.q});
const fnx = {
  tab(c, s, h){ const F = F0(c); if(!tabOK(c)) return [end('dead', 'You have used up all nine calls on Tabasha: your mission is over.')]; F.tabN = num(F.tabN) + 1; h.say(c, `Tabasha the Bazouk (${s.why}): ${tabLeft(c)} calls left.`); return []; },
  tabMeal(c, s, h){ const F = F0(c); F.tabN = num(F.tabN) + 1; c.prov = num(c.prov) + 1; h.say(c, `Tabasha brings you a meal of Provisions: ${tabLeft(c)} calls left.`); return []; },
  tabRestore(c, s, h){ const F = F0(c); F.tabN = num(F.tabN) + 1; F.tabRest = 1;
    if(F.tabWhich === 'luck'){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `Tabasha restores your Luck to ${c.lk} (Initial Luck +1).`); } else { c.sk = c.skI; h.say(c, `Tabasha restores your Skill to ${c.sk}.`); } return []; },
  cypher(c, s, h){ return [ch(`${s.q || 'A Secret Cypher'}: do you know it?`, ['Speak the Cypher', [{t:'num', k:'cyN', q:'Type the Cypher number to speak it', min:1, max:400, goto:true}]], ['You do not know it', A(s.fail)])]; },
  numGo(c, s, h){ return [{t:'num', k:'nGo', q:s.q || 'Type the number', min:1, max:400, goto:true}]; },
  spellNum(c, s, h){ return [{t:'num', k:'spN', q:'Add up all the numbers in the spell and turn to that section', min:1, max:400, goto:true}]; },
  vsSt(c, s, h){ return [{t:'dice', d:s.d, k:'vs', q:s.q}, fn('vsSt2', s)]; },
  vsSt2(c, s, h){ const v = num(F0(c).vs), ok = s.lt ? v < num(c.st) : v <= num(c.st); return ok ? A(s.y) : A(s.n); },
  match(c, s, h){ const F = F0(c); F.mI = 0; F.mHit = 0; return [fn('match1', s)]; },
  match1(c, s, h){ const F = F0(c); if(num(F.mI) >= num(s.n)) return A(s.w);
    return [{t:'dice', d:'1d6', k:'mA', q:`Throw ${num(F.mI) + 1} of ${s.n}: one die for your position`}, {t:'dice', d:'1d6', k:'mB', q:`One die for ${s.q}`}, fn('match2', s)]; },
  match2(c, s, h){ const F = F0(c); F.mI = num(F.mI) + 1;
    if(num(F.mA) === num(F.mB)){ if(s.death) return [end('dead', s.death)]; F.mHit = 1; c.st = num(c.st) - num(s.dmg || 2); h.say(c, `The numbers match: ${s.q} hits you, \u2212${s.dmg || 2} Stamina.`); if(num(c.st) <= 0) return [end('dead', `Killed by ${s.q}.`)]; }
    else h.say(c, 'No match.');
    return [fn('match1', s)]; },
  rockfall(c, s, h){ return [{t:'dice', d:'1d6', k:'mA', q:'One die for your position'}, {t:'dice', d:'1d6', k:'mB', q:'One die for where the rock lands'}, fn('rock2', s)]; },
  rock2(c, s, h){ const F = F0(c); return num(F.mA) === num(F.mB) ? [end('dead', 'Crushed by the falling rock.')] : A(s.y); },
  leap(c, s, h){ return [{t:'dice', d:'2d6', k:'dist', q:'Roll two dice: the distance between the stones'}, {t:'dice', d:'1d6', k:'lp', q:'Roll one die and add your Stamina: your series of leaps'}, fn('leap2', s)]; },
  leap2(c, s, h){ const F = F0(c); return num(F.lp) + num(c.st) >= num(F.dist) ? [to(s.w)] : [end('dead', 'You fall into the lava.')]; },
  jump363(c, s, h){ const F = F0(c); return num(F.plus) + num(c.st) >= num(F.dist) ? [to(203)] : [end('dead', 'You fall to your death into the chasm.')]; },
  bat56(c, s, h){ return [{t:'dice', d:'2d6', k:'bat', q:'Roll two dice: a double and the vampire bat bites you'}, fn('bat2')]; },
  bat2(c, s, h){ const F = F0(c); return [fn('batRoll')]; },
  batRoll(c, s, h){ return []; },
  bolts(c, s, h){ const n = num(F0(c).bolts); c.st = num(c.st) - n; h.say(c, `${n} bolts hit you: \u2212${n} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'The crossbow bolts finish you.')] : []; },
  fuel(c, s, h){ const F = F0(c); if(s.set != null){ F.fuel = num(s.set); h.say(c, 'Your Fuel is gone.'); return []; } if(num(s.n) < 0 && F.everwood){ h.say(c, 'You cook on the Everlasting Wood.'); return []; } F.fuel = Math.max(0, num(F.fuel) + num(s.n)); h.say(c, `Fuel ${num(s.n) >= 0 ? '+' : ''}${s.n}: ${F.fuel}.`); return []; },
  parry(c, s, h){ return [{t:'dice', d:'2d6', k:'th', q:'Roll two dice: the thrusts the Orcs attempt'}, {t:'dice', d:'2d6', k:'pa', q:'Roll two dice: the thrusts you parry'}, fn('parry2')]; },
  parry2(c, s, h){ const F = F0(c), n = Math.max(0, num(F.th) - num(F.pa)); if(n){ c.st = num(c.st) - n; h.say(c, `${n} thrusts get through: \u2212${n} Stamina.`); } else h.say(c, 'You parry every thrust.'); return num(c.st) <= 0 ? [end('dead', 'The Orcs\u2019 thrusts finish you.')] : []; },
  kh(c, s, h){ const F = F0(c); F['kh_' + s.n] = 1; h.say(c, `Khuddam ${s.n} is crossed off: ${khLeft(c)} left.`); return []; },
  oneStrike(c, s, h){ const F = F0(c); F.osI = 0; return [fn('os1', s)]; },
  os1(c, s, h){ const F = F0(c), n = num(s.n || 1); if(num(F.osI) >= n) return A(s.w);
    const who = n > 1 ? `${s.foe} ${num(F.osI) + 1} of ${n}` : s.foe;
    return [{t:'dice', d:'2d6', k:'osA', q:`One-Strike Combat with the ${who}: two dice for your opponent`}, {t:'dice', d:'2d6', k:'osB', q:'Two dice for yourself'}, fn('os2', s)]; },
  os2(c, s, h){ const F = F0(c), a = num(F.osA), b = num(F.osB);
    if(a === b){ h.say(c, 'Equal throws: throw again.'); return [fn('os1', s)]; }
    if(b > a){ F.osI = num(F.osI) + 1; h.say(c, `Your blow knocks the ${s.foe} off (${b} against ${a}).`); return [fn('os1', s)]; }
    if(s.l){ F.osI = 99; return A(s.l); }
    return [end('dead', `The ${s.foe}\u2019s blow knocks you off (${a} against ${b}).`)]; },
  silence(c, s, h){ return [{t:'dice', d:'1d6', k:'sl', q:'Roll one die: the level of silence needed'}, {t:'dice', d:'1d6', k:'nz', q:'Roll one die: the noise you make'}, fn('sil2', s)]; },
  sil2(c, s, h){ const F = F0(c); return num(F.nz) >= num(F.sl) ? [to(s.y)] : [to(s.n)]; },
  moat(c, s, h){ const p = num(F0(c).pos); return [3, 6, 9, 12].includes(p) ? [end('dead', 'Pushed into the moat by the commander.')] : [to(28)]; },
  balls(c, s, h){ return [{t:'dice', d:'1d6', k:'b1', q:'The first ball: one die for where it lands'}, {t:'dice', d:'2d6', k:'b2', q:'The second ball: two dice'}, {t:'dice', d:'3d6', k:'b3', q:'The third ball: three dice'}, {t:'dice', d:'4d6', k:'b4', q:'The fourth ball: four dice'}, fn('balls2', s)]; },
  balls2(c, s, h){ const F = F0(c), safe = new Set([0, 25].concat([F.b1, F.b2, F.b3, F.b4].map(num)));
    /* climb 24 steps leaping at most six at a time, landing only on sprung steps; each unsafe step you must touch costs 2 */
    let pos = 0, cost = 0;
    while(pos < 25){ let nx = -1; for(let k = Math.min(25, pos + 6); k > pos; k--) if(safe.has(k)){ nx = k; break; } if(nx < 0){ nx = pos + 6; cost += 2; } pos = nx; }
    if(cost){ c.st = num(c.st) - cost; h.say(c, `You have to spring ${cost / 2} trap${cost > 2 ? 's' : ''}: \u2212${cost} Stamina.`); } else h.say(c, 'You reach the top without touching an unsafe step.');
    return num(c.st) <= 0 ? [end('dead', 'The traps on the stairs finish you.')] : [to(s.w)]; },
  feelers(c, s, h){ return [{t:'dice', d:'2d6', k:'fa', q:'Roll two dice: the feelers that appear'}, {t:'dice', d:'2d6', k:'fb', q:'Roll two dice: the feelers you chop off'}, fn('feel2')]; },
  feel2(c, s, h){ const F = F0(c); return num(F.fb) >= num(F.fa) ? [st(-2, 'warding off the feelers'), to(195)] : [end('dead', 'Pulled into the Beast\u2019s gaping mouth.')]; },
  shaft(c, s, h){ return [{t:'dice', d:'2d6', k:'sd', q:'Roll two dice: the distance up the shaft'}, {t:'dice', d:'2d6', k:'sa', q:'Roll two dice: your attempt'}, fn('shaft2')]; },
  shaft2(c, s, h){ const F = F0(c); if(num(F.sa) >= num(F.sd)) return [to(390)]; c.st = num(c.st) - 1; h.say(c, 'You fall back: \u22121 Stamina.');
    if(num(c.st) <= 0) return [end('dead', 'The shaft defeats you.')]; return [ch('You failed to make it up the shaft.', ['Try again', [fn('shaft')]], ['Rush out of the room', 139])]; },
  dbl1(c, s, h){ const F = F0(c); return num(F.d1) === 2 ? A(s.n) : []; },
  swamp(c, s, h){ return [{t:'dice', d:'2d6', k:'sw', q:'Roll two dice: a double chops off the creature\u2019s arm'}, fn('swamp2')]; },
  swamp2(c, s, h){ const F = F0(c), r = F._dice && F._dice.sw; return [fn('swamp3')]; },
  swamp3(c, s, h){ return []; },
  orghuz(c, s, h){ const n = khLeft(c); if(n <= 0) return [to(385)];
    return [fight(foe('Orghuz', 10, 12), {onRound:'life_none', win:[fn('orghuz2')], note:`Khuddam left alive: ${n}. Each win marks one off.`})]; },
  orghuz2(c, s, h){ const F = F0(c), k = KH.find(n => !F['kh_' + n]); if(k){ F['kh_' + k] = 1; h.say(c, `You mark off Khuddam ${k}: ${khLeft(c)} left.`); }
    if(F.tempered || khLeft(c) === 0) return [to(385)]; return [fn('orghuz')]; },
  climb315(c, s, h){ return [{t:'num', k:'c15', q:'Throw a die twelve times: type how many throws were 4 or under', min:0, max:12}].concat([fn('climb315b')]); },
  climb315b(c, s, h){ return [end('dead', '')]; },
  climb364(c, s, h){ return []; },
  dbl3(c, s, h){ return []; },
  six328(c, s, h){ return []; },
  earth395(c, s, h){ return []; },
  loseRings(c, s, h){ const lost = inv(c).filter(x => /ring/i.test(x)); c.inv = inv(c).filter(x => !/ring/i.test(x)); c.gold = 0; if(lost.length) h.say(c, `She takes ${lost.join(', ')}.`); return []; },
  pickTab(c, s, h){ return [ch('Before you set off: which Initial score will Tabasha restore when you call on her?', ['Skill', [flag('tabWhich', 'skill')]], ['Luck (and +1 to Initial Luck)', [flag('tabWhich', 'luck')]])]; },
  /* fight hooks */
  cart(c, st, f, h){ const y = f.yd || [], fd = f.fd && f.fd[f.foes[0].id] || []; if(y.length === 2 && y[0] === 1 && y[1] === 1){ c.st = 0; h.say(c, 'A double 1: you fall off the cart and are crushed.'); return; } if(fd.length === 2 && fd[0] === 1 && fd[1] === 1){ f.foes[0].st = 0; h.say(c, 'A double 1: the Dark Elf falls off the cart and is crushed.'); } },
  bridge(c, st, f, h){ const y = f.yd || [], fd = f.fd && f.fd[f.foes[0].id] || []; if(y.length === 2 && y[0] === 1 && y[1] === 1){ c.st = 0; h.say(c, 'A double 1: you fall off the bridge.'); return; } if(fd.length === 2 && fd[0] === 1 && fd[1] === 1){ f.foes[0].st = 0; h.say(c, 'A double 1: the Dark Elf falls off the bridge.'); } },
  arrow267(c, st, f, h){ const y = f.yd || [], x = f.foes.find(z => z.st > 0), fd = x && f.fd && f.fd[x.id] || []; if(y.length === 2 && y[0] === 1 && y[1] === 1){ c.st = 0; h.say(c, 'A double 1: a stray poisoned arrow hits you.'); return; } if(x && fd.length === 2 && fd[0] === 1 && fd[1] === 1){ x.st = 0; h.say(c, `A double 1: a stray poisoned arrow hits the ${x.n}.`); } },
  gryphonFire(c, st, f, h){ const fd = f.fd && f.fd[f.foes[0].id] || []; if(fd.length === 2 && fd[0] === 1 && fd[1] === 1){ c.st = 0; h.say(c, 'A double 1: the Gryphon\u2019s fiery breath burns you.'); } },
};
fnx.climb315 = (c, s, h) => [{t:'dice', d:'1d6', k:'t1', q:'Throw 1 of 12: 4 or under is a good throw'}, fn('cl12', {i:1, ok:0, need:8, w:30, fail:[end('dead', 'Spotted by an archer in the watchtower and shot.')]})];
fnx.climb364 = (c, s, h) => [{t:'dice', d:'1d6', k:'t1', q:'Throw 1 of 12: 1 to 4 is a good throw'}, fn('cl12', {i:1, ok:0, need:8, w:224, fail:[end('dead', 'You fall into the deadly slime.')]})];
fnx.cl12 = (c, s, h) => { const F = F0(c), ok = num(s.ok) + (num(F.t1) <= 4 ? 1 : 0), i = num(s.i);
  if(i >= 12){ h.say(c, `${ok} good throws out of 12.`); return ok >= num(s.need) ? A(s.w) : A(s.fail); }
  return [{t:'dice', d:'1d6', k:'t1', q:`Throw ${i + 1} of 12 (${ok} good so far, ${s.need} needed)`}, fn('cl12', Object.assign({}, s, {i:i + 1, ok}))]; };
fnx.bat56 = (c, s, h) => [{t:'dice', d:'2d6', k:'bat', q:'Roll two dice for the vampire bat: a double and it bites you'}, fn('bat2')];
fnx.bat2 = (c, s, h) => { const F = F0(c), r = (c.g && c.g.lastDice) || null; return [fn('batChk')]; };
fnx.batChk = (c, s, h) => [];
fnx.dbl3 = (c, s, h) => { const F = F0(c); F.d3 = 0; return [fn('dbl3a', s)]; };
fnx.dbl3a = (c, s, h) => { const F = F0(c); if(num(F.d3) >= 3) return A(s.w); return [{t:'dice', d:'1d6', k:'dA', q:`Arrow ${num(F.d3) + 1} of 3: the first die`}, {t:'dice', d:'1d6', k:'dB', q:'The second die: a double and the arrow hits'}, fn('dbl3b', s)]; };
fnx.dbl3b = (c, s, h) => { const F = F0(c); F.d3 = num(F.d3) + 1; if(num(F.dA) === num(F.dB)){ c.st = num(c.st) - 2; h.say(c, 'A double: the arrow hits, \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'Shot from the watchtower.')]; } else h.say(c, 'The arrow misses.'); return [fn('dbl3a', s)]; };
fnx.bat56 = (c, s, h) => [{t:'dice', d:'1d6', k:'bA', q:'The vampire bat: the first die'}, {t:'dice', d:'1d6', k:'bB', q:'The second die: a double and it bites you'}, fn('batB')];
fnx.batB = (c, s, h) => { const F = F0(c); if(num(F.bA) === num(F.bB)) return [stDieS('the vampire bat\u2019s bite')]; h.say(c, 'No double: the bat misses.'); return []; };
fnx.swamp = (c, s, h) => [{t:'dice', d:'1d6', k:'sA', q:'Stab at the creature: the first die'}, {t:'dice', d:'1d6', k:'sB', q:'The second die: a double chops off its arm'}, fn('swampB')];
fnx.swampB = (c, s, h) => { const F = F0(c); if(num(F.sA) === num(F.sB)) return [lk(1, 'escaping the swamp'), to(201)]; c.st = num(c.st) - 2; h.say(c, 'No double: \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'Dragged under the swampy pool.')]; return [fn('swamp')]; };
fnx.six328 = (c, s, h) => { F0(c).o328 = 0; return [fn('six2', s)]; };
fnx.six2 = (c, s, h) => [{t:'dice', d:'1d6', k:'oA', q:`The Orc that strikes (${num(F0(c).o328)} of 2 struck so far)`}, {t:'dice', d:'1d6', k:'oB', q:'Where you parry: a match and you wound that Orc'}, fn('six3', s)];
fnx.six3 = (c, s, h) => { const F = F0(c); if(num(F.oA) === num(F.oB)){ F.o328 = num(F.o328) + 1; h.say(c, 'You parry and wound one of the Orcs.'); if(num(F.o328) >= 2){ h.say(c, 'The others all run away.'); return [to(s.w)]; } } else { c.st = num(c.st) - 1; h.say(c, 'You are hit: \u22121 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'The six Orcs cut you down.')]; } return [fn('six2', s)]; };
fnx.earth395 = (c, s, h) => [{t:'dice', d:'1d6', k:'e1', q:'The Earthshakers\u2019 positions: first die'}, {t:'dice', d:'1d6', k:'e2', q:'Second die'}, {t:'dice', d:'1d6', k:'e3', q:'Third die'}, {t:'dice', d:'1d6', k:'r1', q:'Your run past them: first die'}, {t:'dice', d:'1d6', k:'r2', q:'Second die'}, {t:'dice', d:'1d6', k:'r3', q:'Third die'}, fn('earth2', s)];
fnx.earth2 = (c, s, h) => { const F = F0(c); const hit = [1, 2, 3].some(i => num(F['e' + i]) === num(F['r' + i])); return hit ? [end('dead', 'An Earthshaker touches you.')] : [to(s.w)]; };
delete fnx.climb315b; delete fnx.batRoll; delete fnx.swamp2; delete fnx.swamp3; delete fnx.bat2; delete fnx.batChk;
const LIFE = (c, st, f, h) => { const F = F0(c); if(num(c.st) <= 0 && F.sp_life && !F.lifeUsed){ F.lifeUsed = 1; c.st = 4; c.sk = Math.max(1, num(c.sk) - 1); f.foes.forEach(x => { x.st = 0; }); h.say(c, 'The Spell of Life: you carry on as though you had won, Stamina 4, and lose 1 Skill.'); } };
/* every fight in the book gets the Spell of Life check after its own round hook */
const HOOKS = {life_none:(c, st, f, h) => { LIFE(c, st, f, h); }};
(function wrap(x){ if(Array.isArray(x)) return x.forEach(wrap); if(!x || typeof x !== 'object') return; if(x.t === 'fight'){ const base = x.onRound; const name = 'life_' + (base || 'none'); if(!HOOKS[name]) HOOKS[name] = (c, st, f, h) => { if(base){ const r = fnx[base](c, st, f, h); if(Array.isArray(r)) return r; } LIFE(c, st, f, h); }; x.onRound = name; } for(const k in x) if(k !== 't') wrap(x[k]); })(Object.values(S).map(v => v.s));
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have the Shining Sword, leather armor and a simple cloak, a backpack, Provisions for five meals and Tabasha the Bazouk. Astragal has no potions for you.'), fn('pickTab'), to(1));
const book0 = {id:'ff:30', sys:'ff', title:'Chasms of Malice', series:'Fighting Fantasy', start:'start', S, fn:Object.assign(fnx, HOOKS), fnDice:{}, rulings:[], eatAny:4, potion:false, prov0:5,
  kit:['Leather Armor', 'Cloak', 'Backpack'], weapon:c => F0(c).noSword ? 'No Sword' : 'The Shining Sword',
  kitText:'The Shining Sword, leather armor, a simple cloak, a backpack and Provisions for five meals. No potion: you have Tabasha the Bazouk instead.',
  startLine:'Tancred\u2019s heir must cross the Chasms of Malice to recover the Shield and destroy Orghuz and his Seven Khuddam.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c), o = []; if(!tabOK(c)) return o;
    o.push([`Call on Tabasha for a meal of Provisions (${tabLeft(c)} calls left)`, [fn('tabMeal')]]);
    if(!F.tabRest && F.tabWhich) o.push([`Call on Tabasha to restore your Initial ${F.tabWhich === 'luck' ? 'Luck (+1 Initial Luck)' : 'Skill'} (once only)`, [fn('tabRestore')]]);
    return o; },
  test(c, t){ const F = F0(c); if(t === 'khAll') return khLeft(c) === 0; if(t === 'tabOK') return tabOK(c); },
  fightActs(c, st, f){ const F = F0(c); return hasI(c, 'Feelbrethren Ring') && !F.ringUsed && !f._ring ? [{label:'Use the Feelbrethren Ring: you lose no Stamina in this fight', noRoll:true, run:(c, f, r, H) => { F0(c).ringUsed = 1; f._ring = 1; H.say(c, 'The ring hides you: you lose no Stamina in this fight.'); }}] : []; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foeDmg' && f && f._ring) return 0;
    if(kind === 'sk' && F.noSword) return v - 2;
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Tabasha', F.noTab ? 'cannot be called beyond 364' : `${tabLeft(c)} of 9 calls left${F.tabWhich ? `; restores ${F.tabWhich === 'luck' ? 'Luck' : 'Skill'}${F.tabRest ? ' (used)' : ''}` : ''}`]);
    r.push(['Khuddam left', KH.filter(n => !F['kh_' + n]).join(', ') || 'none']);
    r.push(['Fuel', F.everwood ? 'the Everlasting Wood' : String(num(F.fuel))]);
    const ab = [F.ab_sense && 'Sensefight', F.tempered && 'Sword tempered in the Heartflame', F.sp_dark && 'Spell of Darksight', F.sp_pit && 'Casting to the Bottomless Pit', F.sp_life && !F.lifeUsed && 'Spell of Life', hasI(c, 'Feelbrethren Ring') && !F.ringUsed && 'Feelbrethren Ring'].filter(Boolean);
    if(ab.length) r.push(['Abilities', ab.join(', ')]);
    return r; }
};
window.BOOKS.ff30 = book0;
})();
