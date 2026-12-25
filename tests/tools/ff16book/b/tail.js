const RULINGS = [
  ['Your crew', 'CREW STRIKE (one die plus 6) and CREW STRENGTH (two dice plus 6) are rolled for you when you set out. CREW STRENGTH can never go above its Initial score; if it falls to 0 your crew are wiped out.'],
  ['The LOG', 'The guide keeps your LOG of days. Each day added gives back 1 Stamina, as the rules say, up to your Initial score.'],
  ['Rolls against CREW STRENGTH', 'You roll three dice and need less than your CREW STRENGTH. The ghost\u2019s blessing takes 2 off the roll and the sacks of the winds take 4 off; with the Sea Sprites\u2019 blessing you roll only two dice; under their curse the roll always fails.'],
  ['Crew battles', 'Each round both sides roll two dice and add their STRIKE; the higher wounds the other for 2 STRENGTH. Where the book offers an escape, you may take it after a round your crew win, losing 2 CREW STRENGTH.'],
  ['Bets in Calah', 'A Bataar bet is 20 Gold Pieces or 2 slaves on one lizard; a win pays as much as you staked. At punch-out you name your stake (up to 50 against the Ogre), and the first blow wins the bout.'],
  ['The Cyclops (298)', 'You wrestle it without your sword. The guide keeps its Stamina, starting at 16: the moment it reaches 0 you turn to 311.'],
  ['Your gold at Nippur (36)', 'The guide rounds your gold down to the hundred, halves it and turns you there (400 if more than 400). Slaves count for nothing unless you sold them.']
];
const cs = c => num(F0(c).cs), csI = c => num(F0(c).csI);
const fnx = {
  log(c, s, h){ const F = F0(c); F.log = num(F.log) + num(s.n); const g = Math.min(num(s.n), Math.max(0, num(c.stI) - num(c.st))); if(g) c.st = num(c.st) + g;
    h.say(c, `+${s.n} day${s.n > 1 ? 's' : ''} to your LOG: ${F.log} of 50.${g ? ` Resting: +${g} Stamina, ${c.st}.` : ''}`); return []; },
  cr3(c, s, h){ const F = F0(c); if(F.spriteCurse){ h.say(c, 'The Sea Sprites\u2019 curse: the roll counts as greater than your CREW STRENGTH.'); return s.n; }
    const nd = F.sprites ? 2 : 3, r = h.roll(nd), m = (F.ghostBless ? 2 : 0) + (F.sacks4 ? 4 : 0), t = r.reduce((a, b) => a + b, 0) - m, ok = t < cs(c);
    h.rec(`Roll ${nd === 2 ? 'two' : 'three'} dice against your CREW STRENGTH (${cs(c)})`, r, 6, -m, ok ? 'Less' : 'Not less'); h.say(c, `${t}${m ? ` (after taking off ${m})` : ''}: ${ok ? 'less than' : 'not less than'} your CREW STRENGTH of ${cs(c)}.`);
    return ok ? s.y : s.n; },
  crew(c, s, h){ const F = F0(c); const b = cs(c); F.cs = Math.min(csI(c), Math.max(0, b + num(s.n))); h.say(c, `CREW STRENGTH ${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)}${s.why ? ' (' + s.why + ')' : ''}: ${F.cs} of ${csI(c)}.`);
    if(F.cs <= 0) return [end('dead', 'Your crew have been wiped out.')]; return []; },
  csk(c, s, h){ const F = F0(c); F.ck = num(F.ck) + num(s.n); if(s.raise && F.ck > num(F.ckI)) F.ckI = F.ck; h.say(c, `CREW STRIKE +${s.n}${s.why ? ' (' + s.why + ')' : ''}: ${F.ck}.`); return []; },
  slv(c, s, h){ const F = F0(c); F.slaves = Math.max(0, num(F.slaves) + num(s.n)); h.say(c, `${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)} slave${Math.abs(s.n) === 1 ? '' : 's'}: ${F.slaves} in your hold.`); return []; },
  slaveSell(c, s, h){ const F = F0(c), n = num(F.slaves), g = n * num(s.p); F.slaves = 0; c.gold = num(c.gold) + g; h.say(c, `${n} slave${n === 1 ? '' : 's'} sold at ${s.p} each: +${g} Gold Pieces.`); return []; },
  slaveDice(c, s, h){ return [dz('sd', '2d6', 'Roll two dice for the slaves you take'), fn('slaveDiceB')]; },
  slaveDiceB(c, s, h){ return [SLV(num(F0(c).sd))]; },
  recruit(c, s, h){ const F = F0(c), room = csI(c) - cs(c), o = [];
    if(room > 0 && num(c.gold) >= num(s.p)) o.push([`Recover 1 point of CREW STRENGTH for ${s.p} Gold Pieces`, [gold(-num(s.p)), CREW(1, 'new hands'), fn('recruit', s)]]);
    o.push([room > 0 ? 'Recruit no more' : 'Your crew are at full strength', s.to ? [to(s.to)] : []]); return [ch(`CREW STRENGTH ${cs(c)} of ${csI(c)}. Gold ${num(c.gold)}.`, ...o)]; },
  recruitDie(c, s, h){ const room = csI(c) - cs(c), o = [];
    if(room > 0 && num(c.gold) >= 50) o.push(['Spend 50 Gold Pieces and roll one die for the points you recover', [gold(-50), dz('rd', '1d6', 'Roll one die: the CREW STRENGTH you recover'), fn('recruitDieB')]]);
    o.push(['Recruit no more', [to(180)]]); return [ch(`CREW STRENGTH ${cs(c)} of ${csI(c)}. Gold ${num(c.gold)}.`, ...o)]; },
  recruitDieB(c, s, h){ return [CREW(num(F0(c).rd), 'men from the slums'), fn('recruitDie')]; },
  stI(c, s, h){ c.stI = Math.max(1, num(c.stI) + num(s.n)); c.st = Math.max(0, Math.min(num(c.stI), num(c.st) + num(s.n))); h.say(c, `Initial Stamina ${s.n} for good: ${c.stI}. Stamina ${c.st}.`); return num(c.st) <= 0 ? [end('dead', 'Your Stamina is gone.')] : []; },
  setSt(c, s, h){ c.st = Math.min(num(c.st), num(s.n)); h.say(c, `Your Stamina is now ${c.st}.`); return []; },
  crewRoll(c, s, h){ return [dz('crr', s.d, `Roll ${s.d === '2d6' ? 'two dice' : s.d}: the CREW STRENGTH you lose`), fn('crewRollB', {why:s.why})]; },
  crewRollB(c, s, h){ return [CREW(-num(F0(c).crr), s.why)]; },
  r3st(c, s, h){ const r = h.roll(3), t = r[0] + r[1] + r[2], ok = t <= num(c.st); h.rec(s.q, r, 6, 0, ok ? 'Survived' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return [to(ok ? s.y : s.n)]; },
  abbotSword(c, s, h){ h.say(c, 'The abbot\u2019s sword of Marad steel: +2 Skill in hand-to-hand combat.'); return [{t:'wpnAdd', w:{n:'Abbot\u2019s sword', atk:2, dmg:2, sword:true}}]; },
  /* bets */
  bet(c, s, h){ const F = F0(c), L = s.set === 'B' ? ['Fazima', 'Awkspeed', 'el-Savak'] : ['Omar Shazi', 'Basilisk', 'Wazi Biin', 'el-Savak'], o = [];
    for(const n of L){ if(num(c.gold) >= num(s.g)) o.push([`${n}: 20 Gold Pieces`, [fn('betSet', {pick:n, k:'gold', amt:num(s.g)}), fn('betRoll', {set:s.set})]]); if(num(F.slaves) >= num(s.sl)) o.push([`${n}: 2 slaves`, [fn('betSet', {pick:n, k:'slaves', amt:num(s.sl)}), fn('betRoll', {set:s.set})]]); }
    if(!o.length) return [note('You have neither 20 Gold Pieces nor 2 slaves to bet.'), to(73)];
    return [ch('Which Bataar will you back?', ...o)]; },
  betSet(c, s, h){ F0(c).bet = {pick:s.pick, k:s.k, amt:s.amt}; return []; },
  betRoll(c, s, h){ return [s.set === 'B' ? R6([[1, 2, 321], [3, 4, 348], [5, 6, 362]], 'Roll one die: the race') : R6([[1, 2, 118], [3, 4, 131], [5, 6, 106]], 'Roll one die: the race')]; },
  raceRes(c, s, h){ const F = F0(c), b = F.bet; if(!b) return []; delete F.bet; const won = b.pick === s.win, d = won ? b.amt : -b.amt;
    if(b.k === 'gold') c.gold = Math.max(0, num(c.gold) + d); else F.slaves = Math.max(0, num(F.slaves) + d);
    h.say(c, `${b.pick} ${won ? 'won' : 'lost'}: ${won ? '+' : '\u2212'}${b.amt} ${b.k === 'gold' ? 'Gold Pieces' : 'slaves'}.`); return []; },
  ogre(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you bet (up to 50)?', min:0, max:Math.min(50, num(c.gold)), k:'betG', btn:'Bet', simAns:Math.min(10, num(c.gold))}, fn('betG'),
    fight(foe('Ogre Champion', 11, 99), {noDmg:true, punch:true, noLuck:true, winRow:1, winRowTo:370, loseRow:1, loseRowTo:323, note:'The first to hit the other wins the bout'})]; },
  wild(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you bet?', min:0, max:num(c.gold), k:'betG', btn:'Bet', simAns:Math.min(10, num(c.gold))}, fn('betG'),
    fight(foe('Wild Man', 12, 99), {noDmg:true, punch:true, noLuck:true, winRow:1, winRowTo:101, loseRow:1, loseRowTo:37, note:'The first to hit the other wins the bout'})]; },
  betG(c, s, h){ F0(c).bet = {k:'gold', amt:Math.min(num(F0(c).betG), num(c.gold))}; return []; },
  winBet(c, s, h){ const F = F0(c), b = F.bet; if(!b) return []; delete F.bet; c.gold = num(c.gold) + b.amt; h.say(c, `You win ${b.amt} Gold Pieces.`); return []; },
  loseBet(c, s, h){ const F = F0(c), b = F.bet; if(!b) return []; delete F.bet; c.gold = Math.max(0, num(c.gold) - b.amt); h.say(c, `You lose your stake of ${b.amt} Gold Pieces.`); return []; },
  /* the Cyclops */
  cycStart(c, s, h){ const F = F0(c); F.cyc = 16; c.sorW = null; c.sorWs = []; h.say(c, 'The Cyclops throws your sword into a niche high in the wall. Its Stamina is 16; when it reaches 0, turn to 311.');
    return [ch('Your opening attack:', ['A flying kick at its chest', 206], ['Punch it in the shoulder', 91], ['Jump in close and elbow it in the ribs', 29])]; },
  cyc(c, s, h){ const F = F0(c); if(F.cyc == null) F.cyc = 16; if(num(s.a)){ F.cyc = num(F.cyc) + num(s.a); h.say(c, `The Cyclops ${s.a}: Stamina ${Math.max(0, F.cyc)}.`); }
    if(num(s.b)) return [st(num(s.b), 'the Cyclops'), fn('cycChk')]; return [fn('cycChk')]; },
  cycChk(c, s, h){ if(num(c.st) <= 0) return [end('dead', 'The Cyclops kills you.')]; if(num(F0(c).cyc) <= 0) return [note('The Cyclops\u2019 Stamina has reached 0.'), to(311)]; return []; },
  cycEnd(c, s, h){ delete F0(c).cyc; return []; },
  final(c, s, h){ const g = Math.floor(num(c.gold) / 100) * 100, n = g / 2; h.say(c, `Your gold, ${num(c.gold)}, rounded down to ${g} and halved: ${n}.`); return [to(n > 400 ? 400 : Math.max(50, n))]; },
  /* crew battles */
  cf0(c, s, h){ F0(c).cf = {name:s.name, sk:num(s.strike), st:num(s.strength), win:s.win, esc:s.esc || null, my:num(s.myMod), rnd:0}; h.say(c, `Your crew must fight: ${s.name} (STRIKE ${s.strike}, STRENGTH ${s.strength}). Your CREW STRIKE ${num(F0(c).ck)}${num(s.myMod) ? ` (${s.myMod} to your rolls)` : ''}, CREW STRENGTH ${cs(c)}.`); return [fn('cfR')]; },
  cfR(c, s, h){ const F = F0(c), B = F.cf; B.rnd++; const yr = h.roll(2), fr = h.roll(2), y = yr[0] + yr[1] + num(F.ck) + B.my, e = fr[0] + fr[1] + B.sk;
    h.rec(`Crew battle round ${B.rnd}`, yr, 6, num(F.ck) + B.my, '', {you:y, name:B.name, dice:fr, adds:B.sk, tot:e});
    if(y > e){ B.st -= 2; B.won = 1; h.say(c, `Round ${B.rnd}: your crew ${y}, ${B.name} ${e}. Your crew wound them: STRENGTH ${Math.max(0, B.st)}.`); }
    else if(e > y){ B.won = 0; F.cs = Math.max(0, cs(c) - 2); h.say(c, `Round ${B.rnd}: your crew ${y}, ${B.name} ${e}. They wound your crew: CREW STRENGTH ${F.cs}.`); }
    else { B.won = 0; h.say(c, `Round ${B.rnd}: both ${y}. No harm done.`); }
    return [fn('cfN')]; },
  cfN(c, s, h){ const F = F0(c), B = F.cf; if(cs(c) <= 0){ delete F.cf; return [end('dead', 'Your crew have been wiped out.')]; }
    if(B.st <= 0){ const w = B.win; delete F.cf; return [note(`Your crew have beaten the ${B.name}.`), ...w]; }
    if(B.esc && B.won) return [ch('Your crew have the upper hand this round.', ['Escape (\u22122 CREW STRENGTH)', [fn('cfEsc')]], ['Fight on', [fn('cfR')]])];
    return [fn('cfR')]; },
  cfEsc(c, s, h){ const F = F0(c), e = F.cf.esc; delete F.cf; return [CREW(-2, 'breaking away'), to(e)]; },
  /* fight hooks */
  awk(c, st, f, r, h){ if(!r) return {label:'Roll one die: what the Awkmute\u2019s blow does', n:1}; const v = r[0];
    if(v <= 2) h.say(c, `${v}: the usual wound.`); else if(v <= 4){ c.st = num(c.st) + 2; c.sk = Math.max(0, num(c.sk) - 1); h.say(c, `${v}: instead of a wound, \u22121 Skill (${c.sk}). Stamina ${c.st}.`); } else { c.st = num(c.st) + 2; c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `${v}: instead of a wound, \u22121 Luck (${c.lk}). Stamina ${c.st}.`); } },
  leech(c, st, f, r, h){ if(f.foes.some(x => x.st > 0)){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, `The Leech sucks 2 Stamina: ${num(c.st)}.`); } },
  staffHit(c, st, f, r, h){ if(!r) return {label:'Roll one die for the Awkmute\u2019s staff: on 1 or 2 the blow saps Skill instead', n:1}; const x = f.foes.find(y => y.id === f.pend.to) || f.foes.find(y => y.st > 0);
    if(r[0] <= 2 && x){ x.st += f.pend.d; x.sk = num(x.sk) - 1; h.say(c, `${r[0]}: ${x.n} loses 1 Skill (${x.sk}) instead of Stamina (${x.st}).`); } else h.say(c, `${r[0]}: the usual wound.`); }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('crewShow'), to(1));
fnx.crewShow = (c, s, h) => { const F = F0(c); if(F.cs == null || F.crewNew){ delete F.crewNew; const a = h.roll(1), b = h.roll(2); F.ck = a[0] + 6; F.ckI = F.ck; F.cs = b[0] + b[1] + 6; F.csI = F.cs; h.rec('CREW STRIKE: one die plus 6', a, 6, 6, String(F.ck)); h.rec('CREW STRENGTH: two dice plus 6', b, 6, 6, String(F.cs)); } h.say(c, `Your crew: CREW STRIKE ${num(F.ck)}, CREW STRENGTH ${cs(c)}. You have 20 Gold Pieces and fifty days to reach Nippur with more gold than Abdul.`); return []; };
const book0 = {id:'ff:16', sys:'ff', title:'Seas of Blood', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:20, potion:false, kit:['Scimitar'],
  fnDice:{cr3:(c, st) => ['Roll the dice against your CREW STRENGTH', F0(c).sprites ? 2 : 3, ''], cfR:(c, st) => ['Roll for this round of the crew battle', 4, ''], r3st:(c, st) => [st.q, 3, '']},
  kitText:'A scimitar, the pirate ship Banshee and her crew, and 20 Gold Pieces. Your CREW STRIKE and CREW STRENGTH are rolled with your Skill, Stamina and Luck.',
  startLine:'You and Abdul the Butcher race from Tak to Nippur: fifty days, and the one with the most gold wins.',
  weapon:c => c.sorW ? c.sorW.n : 'Bare hands',
  begin(c){ const F = F0(c); if(F.cs == null){ F.ck = F.ckI = 9; F.cs = F.csI = 13; F.crewNew = 1; } F.log = num(F.log); F.slaves = num(F.slaves); if(!c.sorW || c.sorW.n === 'Sword') c.sorW = {n:'Scimitar', dmg:2, sword:true, edge:true}; },
  setupRows(c){ return [['Crew', 'CREW STRIKE one die + 6 and CREW STRENGTH two dice + 6, rolled as you set sail']]; },
  fightAdj(c, st, kind, x, v, f){ if(st.punch && (kind === 'dmg' || kind === 'foeDmg')) return 0; return v; },
  fightStart(c, st, f){ st.onHit = hasI(c, 'Awkmute\u2019s Staff') && !st.noDmg ? 'staffHit' : undefined; },
  test(c, t){ const F = F0(c);
    if(t === 'logEven') return num(F.log) % 2 === 0;
    if(t === 'log>50') return num(F.log) > 50; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c); const r = [['CREW STRIKE', String(num(F.ck))], ['CREW STRENGTH', `${cs(c)} of ${csI(c)}`], ['LOG', `${num(F.log)} of 50 days`], ['Slaves', String(num(F.slaves))]];
    const b = [F.ghostBless && 'the ghost\u2019s blessing (\u22122)', F.sacks4 && 'the sacks of the winds (\u22124)', F.sprites && 'the Sea Sprites\u2019 blessing (two dice)', F.spriteCurse && 'the Sea Sprites\u2019 curse'].filter(Boolean);
    if(b.length) r.push(['Crew rolls', b.join(', ')]); if(F.cyc != null) r.push(['The Cyclops', `Stamina ${Math.max(0, num(F.cyc))}`]); return r; }
};
window.BOOKS.ff16 = book0;
})();
