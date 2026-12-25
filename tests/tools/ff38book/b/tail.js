const RULINGS = [
  ['Faith', 'Your Initial Faith is one die plus 3, rolled with your other scores. Where the book says to roll one die and add a number, the guide rolls it for you to tap and compares the total with your current Faith. Faith may rise above its Initial score.'],
  ['Treasure', 'Coins and small valuables are added to your Gold Pieces at the value the book gives. The Count\u2019s Amulet is kept as an item worth 3 Gold Pieces, because the wolf pen asks for it; it can also be spent as payment.'],
  ['Jandor\u2019s ring (102)', 'You roll three different spells. Greatstrike and Jandor\u2019s Bolt appear as buttons in fights (the Bolt only against undead foes); Trueheal and Luckspell can be cast between fights; Forcewall and Shatter are offered where the book asks for them. Each spell works once.'],
  ['Numbers you must remember', 'The Silver Key (378), the magic page of the Book of Swords (188, so half is 94 and twice is 376), the Alchemist\u2019s jar (169) and the coded plaque: the guide offers these numbers when the book asks for them.'],
  ['Fights where only the highest Attack Strength strikes (121, 237, 295)', 'The guide fights these as ordinary fights against several foes at once: each foe attacks you and you strike the one you choose (strike the bear first at 295). At 237 Nastassia strikes at Katarina, who ignores her.'],
  ['Returning past the Major Thassaloss (194)', 'If you held it off with Forcewall, then whenever you climb back up to the junction it is waiting, and you fight it (22) before you go on.'],
  ['The four actions (63)', 'The guide lists what you can do and counts the actions: a meal takes two, each drink or spell one, freeing Nastassia two, taking out an item one.'],
  ['The Count\u2019s Stamina', 'Damage from Holy Water, Jandor\u2019s Bolt and a free strike after the Silver Mirror comes off his 21 before the swordfight, and his Stamina carries through 28, 178 and 212.'],
  ['Afflictions', 'Slow-acting Poison takes 1 Stamina and 1 Initial Stamina at the start of every fight; the Curse of the Raven\u2019s lost 2 Skill comes back if it is cured; the Baobhan Sith\u2019s \u22122 Skill lasts three fights. Gunthar cures the one you choose.'],
  ['Magic arms and armor', 'Nightstar adds 1 to your Skill in fights (2 against the Count, the Vampire Mist and the Vampire Bat); the silvered chainmail adds 1 in fights. The Ring of Regeneration restores 2 Stamina after each fight you win.']
];
const dz2 = (k, d, q) => ({t:'dice', d, k, q});
const SPN = {fw:'Forcewall', gs:'Greatstrike', jb:'Jandor\u2019s Bolt', ls:'Luckspell', sh:'Shatter', th:'Trueheal'};
const SPSEC = {1:['fw', 232], 2:['gs', 160], 3:['jb', 273], 4:['ls', 323], 5:['sh', 222], 6:['th', 120]};
const AFN = {lyc:'Lycanthropy', lycM:'Major Lycanthropy', cHealer:'Curse of the Healer', cBat:'Curse of the Bat', poison:'Slow-acting Poison', cRaven:'Curse of the Raven'};
const magicW = c => hasI(c, 'Magic Sword') || hasI(c, 'Nightstar');
const midSave = (c, st, f) => { F0(c)._mid2 = {key:st.key, v:{foes:f.foes.map(x => x.st), champs:[], allies:(f.allies||[]).map(x => x.st), rnd:f.rnd}}; return fn('midRestore'); };
const fnx = {
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  faith(c, s, h){ const F = F0(c), b = num(F.faith); F.faith = Math.max(0, b + num(s.n)); h.say(c, `${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)} Faith${s.why ? ' (' + s.why + ')' : ''}: Faith ${F.faith}.`); return []; },
  ftest(c, s, h){ const F = F0(c), t = num(F.ft) + num(s.add), ok = t <= num(F.faith); h.say(c, `${num(F.ft)} + ${s.add} = ${t} against your Faith of ${num(F.faith)}: ${ok ? 'your Faith holds' : 'your Faith fails'}.`); return ok ? s.y : s.n; },
  afflict(c, s, h){ const F = F0(c); if(s.k === 'lycM') delete F.lyc; if(s.k === 'poison' && F.stI0 == null) F.stI0 = num(c.stI); F[s.k] = 1; h.say(c, `Affliction: ${AFN[s.k]}.`); return []; },
  cure(c, s, h){ const F = F0(c); if(!F[s.k]) return []; delete F[s.k];
    if(s.k === 'cRaven'){ c.sk = num(c.sk) + 2; } if(s.k === 'poison' && F.stI0 != null){ c.stI = num(F.stI0); delete F.stI0; }
    h.say(c, `You are cured of ${AFN[s.k]}.`); return []; },
  cureOne(c, s, h){ const F = F0(c), have = Object.keys(AFN).filter(k => F[k]); if(!have.length) return [];
    if(have.length === 1) return [fn('cure', {k:have[0]})];
    return [ch('Gunthar will cure one Affliction. Which?', ...have.map(k => [AFN[k], [fn('cure', {k})]]))]; },
  coffin(c, s, h){ const F = F0(c); F.coffins = num(F.coffins) + 1; h.say(c, `Coffins destroyed: ${F.coffins}.`); return [fn('faith', {n:1, why:'destroying a coffin'})]; },
  lurk(c, s, h){ const F = F0(c); if(F.thLurk){ delete F.thLurk; h.say(c, 'The Major Thassaloss is waiting at the top of the steps.'); return [to(22)]; } return s.to; },
  act63(c, s, h){ const left = num(s.left); if(left <= 0) return [to(178)];
    const o = [], F = F0(c), nx = n => fn('act63', {left:left - n});
    if(left >= 2 && num(c.prov) > 0) o.push(['Eat a meal (two actions, +4 Stamina)', [prov(-1), fn('heal', {n:4}), nx(2)]]);
    if(hasI(c, 'Potion of Healing')) o.push(['Drink a Potion of Healing (+4)', [drop('Potion of Healing'), fn('heal', {n:4}), nx(1)]]);
    if(hasI(c, 'Brandy')) o.push(['Drink a measure of brandy (+4)', [drop('Brandy'), fn('heal', {n:4}), nx(1)]]);
    if(left >= 2 && hasI(c, 'Castellan\u2019s Keys') && !F.freed) o.push(['Free Nastassia with your keys (two actions)', [flag('freed'), nx(2)]]);
    if(F.sp_th) o.push(['Cast Trueheal', [fn('trueheal'), nx(1)]]);
    if(F.sp_ls) o.push(['Cast Luckspell', [fn('luckspell'), nx(1)]]);
    o.push(['Take an item out of your backpack (one action)', [nx(1)]]);
    o.push(['Do nothing more', [to(178)]]);
    return [ch(`${left} action${left === 1 ? '' : 's'} left before the Count returns.`, ...o)]; },
  trueheal(c, s, h){ delete F0(c).sp_th; return [fn('heal', {n:Math.ceil(num(c.stI) / 2)})]; },
  luckspell(c, s, h){ delete F0(c).sp_ls; const b = num(c.lk); c.lk = Math.min(num(c.lkI), b + 3); h.say(c, `Luckspell: +${num(c.lk) - b} Luck.`); return []; },
  sage75(c, s, h){ const F = F0(c), Q = [[146, 6, 'How to get into the library'], [254, 3, 'Where the Count can be found'], [209, 3, 'The Count\u2019s relatives in the Castle'], [185, 2, 'Nastassia, the missing girl'], [303, 2, 'What is in the Crypt'], [394, 2, 'Your Afflictions']];
    const o = Q.filter(q => !F['sq' + q[0]]).map(q => [`Ask about ${q[2]} (${q[1]} Gold Pieces)`, [pay(q[1]), flag('sq' + q[0]), to(q[0])], 'afford:' + q[1]]);
    o.push(['Leave the Sage', [iff(has('Silver Key (378)'), 332, 47)]]);
    return [ch('The Sage answers for payment in advance.', ...o)]; },
  ring102(c, s, h){ const F = F0(c), n = Object.keys(SPN).filter(k => F['sp_' + k] || F['spu_' + k]).length;
    if(num(F.ringN) >= 3) return [to(59)];
    return [dz2('rg', '1d6', `Roll one die for spell ${num(F.ringN) + 1} of 3 in the ring`), fn('ring2')]; },
  ring2(c, s, h){ const F = F0(c), r = num(F.rg), [k, sec] = SPSEC[r]; F.ringGot = F.ringGot || {};
    if(F.ringGot[r]){ h.say(c, `${SPN[k]} again: roll again.`); return [fn('ring102')]; }
    F.ringGot[r] = 1; F.ringN = num(F.ringN) + 1; F['sp_' + k] = 1; h.say(c, `The ring holds ${SPN[k]}.`);
    return [to(sec)]; },
  midRestore(c, s, h){ const F = F0(c), m = F._mid2; if(m){ F._mid = F._mid || {}; F._mid[m.key] = m.v; delete F._mid2; } return []; },
  kat106(c, s, h){ const F = F0(c), hit = !!F.katHit; delete F.katHit;
    return [fight(foe('Katarina Heydrich', 10, hit ? 8 : 10), {lowSt:5, lowTo:237, win:400, note:hit ? 'Your blow already cost her 2 Stamina. If your Stamina falls to 5 or less, Nastassia comes to your aid.' : 'If your Stamina falls to 5 or less, Nastassia comes to your aid.'})]; },
  kat237(c, s, h){ const k = Math.max(1, num(F0(c)._foeSt));
    return [fight(foe('Katarina Heydrich', 10, k), {mode:'all', allies:[{n:'Nastassia', sk:6, st:20}], win:400, note:'Nastassia fights at your side; Katarina strikes only at you.'})]; },
  bs150(c, s, h){ return [dz2('bsY', '2d6', 'Your Attack Strength roll'), dz2('bsB', '2d6', 'The Baobhan Sith\u2019s roll (her Skill is 9)'), fn('bs150b')]; },
  bs150b(c, s, h){ const F = F0(c), y = num(F.bsY) + num(c.sk), b = num(F.bsB) + 9;
    h.say(c, `Your Attack Strength ${y}, hers ${b}.`);
    if(y > b) return [flag('bsHit'), to(263)]; if(b > y) return [to(207)]; h.say(c, 'Equal: roll again.'); return [fn('bs150')]; },
  bsCurse(c, s, h){ F0(c).bsN = 3; h.say(c, '\u22122 Skill for this fight and the next two.'); return []; },
  bs263(c, s, h){ const F = F0(c), hit = !!F.bsHit; delete F.bsHit;
    return [fight(foe('Baobhan Sith', 9, hit ? 7 : 9), {undead:1, postRound:'thr', win:324, note:hit ? 'Your blow spoiled her spell: \u22122 Stamina to her.' : ''})]; },
  hw216(c, s, h){ return [dz2('hw', '1d6', 'Holy Water: roll one die and add 1 for the damage'), fn('hw216b')]; },
  hw216b(c, s, h){ const F = F0(c), d = num(F.hw) + 1; F.cntDmg = num(F.cntDmg) + d; c.inv = inv(c); const i = c.inv.indexOf('Holy Water'); if(i >= 0) c.inv.splice(i, 1);
    h.say(c, `The Holy Water burns the Count: \u2212${d} Stamina (${21 - F.cntDmg} left of 21).`);
    return [ch('What now?', ['Throw another vial of Holy Water', 216, 'has:Holy Water'], ['Attack with your sword', 26], ['Cast a spell', 158])]; },
  cntBolt(c, s, h){ const F = F0(c), d = num(F.jb76) >= 5 ? 3 : 6; F.cntDmg = num(F.cntDmg) + d; h.say(c, `Jandor\u2019s Bolt: \u2212${d} Stamina to the Count (${21 - F.cntDmg} left of 21).`); return []; },
  cnt372(c, s, h){ const F = F0(c); let d = num(F.cntDmg); if(F.mirStrike){ d += 2; delete F.mirStrike; h.say(c, 'Your free strike while he hesitates before the mirror: \u22122 Stamina.'); }
    return [fight(foe('Count Reiner Heydrich', 13, Math.max(1, 21 - d)), {vamp:1, undead:1, onRound:'cnt4', win:28, note:'If his Stamina falls to 4 or less, the fight stops.'})]; },
  cnt4(c, st, f, h){ const x = f.foes[0]; if(x.st <= 4){ F0(c).cntSt = Math.max(1, x.st); return [to(28)]; } },
  cnt178(c, s, h){ const F = F0(c), v = num(F.cntSt) + 8; F.cntSt = v;
    return [fight(foe('Count Reiner Heydrich', 13, v), {vamp:1, undead:1, onRound:'cnt4b', win:212, note:'He has regained 8 Stamina. If it falls to 4 or less again, he turns to biting.'})]; },
  cnt4b(c, st, f, h){ const x = f.foes[0]; if(x.st <= 4){ F0(c).cntSt = Math.max(1, x.st); return [to(212)]; } },
  cnt212(c, s, h){ const F = F0(c), d = F.cHealer ? 4 : 2;
    return [fight(foe('Count Reiner Heydrich', 11, Math.max(1, num(F.cntSt)), {dmg:d}), {vamp:1, undead:1, loseWounds:2, lose:268, win:[flag('cntDead'), to(339)], note:`He tries to bite your throat (Skill 11 for this). His bite costs ${d} Stamina; a second bite is fatal.`})]; },
  wraithRun(c, s, h){ return [dz2('wr', '1d6', 'Roll one die: the Wraith strikes your back that many times (\u22122 each)'), fn('wr2')]; },
  wr2(c, s, h){ const n = num(F0(c).wr); return [st(-2 * n, 'the Wraith'), R6([[1, 4, [sk(-1, 'the Wraith drains your life'), to(101)]], [5, 6, to(101)]], 'Roll one die: 1\u20134, the Wraith drains 1 Skill')]; },
  spectreRun(c, s, h){ const n = num(F0(c).sp208); return [st(-2 * n, 'the Spectre\u2019s blows'), sk(-1, 'the Spectre drains your life'), to(389)]; },
  goldAll(c, s, h){ c.gold = 0; c.inv = inv(c).filter(x => !/worth \d+ gold/i.test(x)); h.say(c, 'He takes all your Treasure.'); return []; },
  dropAll(c, s, h){ const b = inv(c).length; c.inv = inv(c).filter(x => x !== s.it); if(inv(c).length < b) h.say(c, `Your ${s.it} is lost.`); return []; },
  thMajor(c, st, f, r, h){ if(f.foes[0].st <= 0) return; if(!r) return {label:'The green ray: roll one die (6, you dodge it)', n:1};
    if(r[0] <= 5){ h.chg(c, 'st', -1, {why:'the freezing ray'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the ray.'); },
  thMinor(c, st, f, r, h){ if(f.foes[0].st <= 0) return; if(!r) return {label:'The green ray: roll one die (4\u20136, you dodge it)', n:1};
    if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'the numbing ray'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the ray.'); },
  thr(c, st, f, r, h){ const F = F0(c); if(num(F.thr) > 0 && f.foes[0].st > 0){ F.thr = num(F.thr) - 1; h.chg(c, 'st', -1, {why:'your bleeding throat'}); if(num(c.st) <= 0) return 'dead'; } },
  mist(c, st, f, r, h){ const F = F0(c); if(num(F.bleed) > 0 && f.foes[0].st > 0){ h.chg(c, 'st', -num(F.bleed), {why:'the blood drain'}); if(num(c.st) <= 0) return 'dead'; } },
  mist2(c, st, f, h){ const F = F0(c); if(!F.mist165 && f.lost >= 2 && f.foes[0].st > 0){ F.mist165 = 1; return [midSave(c, st, f), to(165)]; } },
  weasel(c, st, f, r, h){ const F = F0(c); if(f.foes[0].st <= 0) return;
    if(F.wsBit){ h.chg(c, 'st', -1, {why:'the weasel\u2019s blood drain'}); return num(c.st) <= 0 ? 'dead' : undefined; }
    if(!r) return {label:'The Vampire Weasel: roll one die (5\u20136, it bites)', n:1};
    if(r[0] >= 5){ F.wsBit = 1; h.chg(c, 'st', -2, {why:'the weasel\u2019s bite'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The weasel misses you.'); },
  bat2(c, st, f, h){ const F = F0(c); if(!F.bat85 && f.lost >= 2 && f.foes[0].st > 0){ F.bat85 = 1; return [midSave(c, st, f), to(85)]; } },
  weaselEnd(c, s, h){ const F = F0(c); if(F.wsBit){ delete F.wsBit; return [st(-3, 'the weasel\u2019s bite bleeding')]; } return []; },
  wolf2(c, st, f, h){ F0(c).w2bit = num(f.foes[1].wins); },
  wolf2s(c, st, f, h){ F0(c).w2bit = num(f.foes[0].wins); },
  snake2(c, st, f, h){ const F = F0(c); if(!F.coil && f.lost >= 2 && f.foes[0].st > 0){ return [midSave(c, st, f), to(334)]; } },
  snakeCoil(c, st, f, r, h){ const F = F0(c); if(F.coil && f.foes[0].st > 0){ h.chg(c, 'st', -1, {why:'the coils'}); if(num(c.st) <= 0) return 'dead'; } },
  jelly2(c, st, f, h){ const F = F0(c); if(!F.jel && f.lost >= 1 && f.foes[0].st > 0){ F.jel = 1; return [midSave(c, st, f), to(367)]; } },
  jellyBleed(c, st, f, r, h){ const F = F0(c); if(F.jbleed && f.foes[0].st > 0){ h.chg(c, 'st', -1, {why:'your reopened wound'}); if(num(c.st) <= 0) return 'dead'; } }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, a shield, leather armor, a lantern and a backpack with ten meals of Provisions. You have no gold.'), to(1));
const book0 = {id:'ff:38', sys:'ff', title:'Vault of the Vampire', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], prov0:10, potion:false, gold0:0,
  kit:['Sword', 'Shield', 'Leather Armor', 'Lantern', 'Backpack'],
  kitText:'A sword, a shield, leather armor, a lantern and a backpack with ten meals of Provisions. No gold and no potion. Your Faith is rolled as one die plus 3.',
  startLine:'The headless coachman of Count Reiner Heydrich has come for you; you mean to rescue Nastassia and destroy the Vampire.',
  onRoll(c){ const F = F0(c); F.faith = 1 + Math.floor(Math.random() * 6) + 3; F.faithI = F.faith; },
  begin(c){ const F = F0(c); if(F.faith == null){ F.faith = 1 + Math.floor(Math.random() * 6) + 3; F.faithI = F.faith; } F.coffins = num(F.coffins); },
  setupRows(c){ const F = F0(c); return F.faith != null ? [['Faith', String(F.faith) + ' (one die plus 3)']] : []; },
  onEnter(c, id){ const lf = c.g && c.g.lastFight; if(lf && lf.won > 0 && !lf.ring && num(F0(c)._foeSt) <= 0 && hasI(c, 'Ring of Regeneration')){ lf.ring = 1; return [note('The Ring of Regeneration surges with power.'), fn('heal', {n:2})]; } return []; },
  anyOpts(c){ if(c.g && c.g.fight) return []; const o = [], F = F0(c);
    if(hasI(c, 'Potion of Healing')) o.push(['Drink a Potion of Healing (+4 Stamina)', [drop('Potion of Healing'), fn('heal', {n:4})]]);
    if(hasI(c, 'Brandy')) o.push(['Drink a measure of brandy (+4 Stamina)', [drop('Brandy'), fn('heal', {n:4})]]);
    if(F.sp_th) o.push(['Cast Trueheal', [fn('trueheal')]]);
    if(F.sp_ls) o.push(['Cast Luckspell (+3 Luck)', [fn('luckspell')]]);
    return o; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.poison){ c.st = num(c.st) - 1; c.stI = num(c.stI) - 1; h.say(c, 'The slow-acting poison: \u22121 Stamina and \u22121 Initial Stamina.'); }
    if(num(F.bsN) > 0){ f.skB = num(f.skB) - 2; F.bsN = num(F.bsN) - 1; h.say(c, 'The Baobhan Sith\u2019s spell: \u22122 Skill this fight.'); }
    if(F.gsFirst){ delete F.gsFirst; f.gsR = 1; h.say(c, 'Greatstrike is cast for your first blow.'); } },
  fightActs(c, st, f){ const F = F0(c), a = [];
    for(const [k, n] of (st.casts || [])) if(F['sp_' + k]) a.push({noRoll:true, label:`Cast ${SPN[k]}`, run(c2, f2, r, H){ delete F0(c2)['sp_' + k]; return [midSave(c2, st, f2), to(n)]; }});
    if(F.sp_gs && f.gsR !== f.rnd + 1) a.push({noRoll:true, label:'Cast Greatstrike for the next Attack Round (+4 damage if you win it)', run(c2, f2, r, H){ delete F0(c2).sp_gs; f2.gsR = f2.rnd + 1; H.say(c2, 'Greatstrike is cast.'); }});
    if(F.sp_jb && st.undead && !(st.casts || []).some(x => x[0] === 'jb')) a.push({n:1, label:'Cast Jandor\u2019s Bolt at it (6 damage to an undead foe)', hint:st.vamp ? 'The Count resists: on 5 or 6 only 3 damage' : 'Roll one die', run(c2, f2, r, H){ delete F0(c2).jb; delete F0(c2).sp_jb; const x = f2.foes.find(y => y.st > 0); if(!x) return; const d = st.vamp && r[0] >= 5 ? 3 : 6; x.st -= d; H.say(c2, `Jandor\u2019s Bolt strikes ${x.n}: \u2212${d}, Stamina ${Math.max(0, x.st)}.`); }});
    return a; },
  test(c, t){ const F = F0(c);
    if(t === 'anyAff') return Object.keys(AFN).some(k => F[k]);
    if(t === 'wasHit') return !!(c.g && c.g.lastFight && c.g.lastFight.lost > 0); },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v; if(hasI(c, 'Nightstar')) k += st && (st.vamp || st.vampW) ? 2 : 1; if(hasI(c, 'Silvered Chainmail')) k += 1; if(st && st.key === 'snake' && F.coil) k -= 2; return k; }
    if(kind === 'dmg' && f && f.gsR === f.rnd){ f.gsR = -1; return v + 4; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Faith', String(num(F.faith))]];
    const af = Object.keys(AFN).filter(k => F[k]).map(k => AFN[k]); if(af.length) r.push(['Afflictions', af.join(', ')]);
    const sp = Object.keys(SPN).filter(k => F['sp_' + k]).map(k => SPN[k]); if(sp.length) r.push(['Spells', sp.join(', ')]);
    if(num(F.coffins)) r.push(['Coffins destroyed', String(F.coffins)]);
    return r; }
};
window.BOOKS.ff38 = book0;
})();
