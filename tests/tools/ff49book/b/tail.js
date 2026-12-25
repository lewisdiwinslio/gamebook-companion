const RULINGS = [
  ['Herbs', 'You start with 5 Bundles of Herbs. The guide offers a Bundle at any time out of a fight: each restores up to 4 Stamina.'],
  ['Your bow', 'Your quiver holds at most 6 arrows. When the book lets you shoot, the guide offers each arrow in turn: roll two dice, equal to or less than your Skill and it hits for 2 Stamina. After a miss you may Test your Luck: Lucky and it hits after all, Unlucky and your bow-string snaps for the rest of that encounter.'],
  ['Days', 'Your adventure begins on Highday night; the first day you tick off is Stormsday. The guide counts the days for you and shows the day of the week.'],
  ['Turning to a number you work out', 'Where the book has you add numbers or work out a paragraph (a puzzle, a password, an item’s number), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Items with numbers', 'The guide keeps the numbers the book gives your items: the components on their labels, the Snake Ring’s coils, the Ring of Three Centuries, the Brain Slayer Amulet’s symbol, the Love Potions and Mystery Potion X.'],
  ['Paragraphs you visit and come back from', 'The leather bundle (278), Fangnir’s page on Dangerous Fungi (243) and the look at the Dark Elf lair (153) are offered among your choices once the book allows them; afterwards the guide brings you back where you were.'],
  ['Mystery Potion X', 'The guide offers it in place of one arrow whenever you may shoot: two dice, equal to or less than your Skill and it hits, doing one die of Stamina. The bottle is used up either way.'],
  ['Istu', 'Once Istu joins you he fights beside you in every hand-to-hand fight (not while you shoot): the guide rolls his blows each round. He cannot be hurt, but he loses 3 Stamina for each fight he takes part in and cannot be healed; at 0 he is dispelled.'],
  ['Without your sword', 'If you lose your sword, the guide takes 2 off your Attack Strength until you find another weapon.'],
  ['The Brain Slayer Amulet', 'While you wear it you have −2 Skill; the guide offers taking it off or putting it back on at any time out of a fight.'],
  ['Thyra’s lightning in your sword', 'After 226 your hits on Black Flyers and Dark Elves do 3 Stamina, for four such battles.'],
  ['The disguise', 'After you drink the transformation potion (317), the guide turns the words “because you are human” into the paragraph 10 lower for you (at 110 and 287).'],
  ['Istu’s warning (363)', 'The guide sends you to 328 the first time a Dark Elf speaks to you in the lair after Istu’s warning.']
];
const DAYS = ['Highday night', 'Stormsday', 'Moonsday', 'Fireday', 'Earthday', 'Windsday', 'Seaday', 'Highday'];
const dayName = c => { const d = num(F0(c).day); return d === 0 ? DAYS[0] : DAYS[((d - 1) % 7) + 1]; };
const skNow = c => num(c.sk) - (F0(c).noSword ? 2 : 0);
const bowOk = c => !F0(c).noBow && num(F0(c).arrows) > 0;
const coils = c => hasI(c, 'Fourteen-coiled Snake Ring') ? 14 : hasI(c, 'Seven-coiled Snake Ring') ? 7 : 0;
const ringSum = c => coils(c) + (hasI(c, 'Ring of Three Centuries') ? 300 : 0);
const loves = c => inv(c).filter(x => /^Love Potion \d$/.test(x)).map(x => +x.slice(-1)).sort((a, b) => b - a);
const PZ = {27:0, 42:317, 71:27, 78:200, 114:230, 278:157};
const pzAns = c => { const s = c.g && c.g.sec; if(s === '94' || s === '173') return F0(c).xx ? 329 : 309; if(s === '99') return coils(c) + 30; if(s === '103') return ringSum(c); return PZ[s]; };
const WALKS = ['77', '112', '124', '146', '177', '193', '302', '358', '370', '13', '280', '3', '348', '91', '353', '363', '288'];
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:pzAns(c) || 1}]; },
  day(c, s, h){ const F = F0(c); F.day = num(F.day) + 1; h.say(c, `A new day: ${dayName(c)} (day ${F.day}).`); return []; },
  dayIs(c, s, h){ h.say(c, `Today is ${dayName(c)}.`); return A(dayName(c) === s.d ? s.y : s.n); },
  dayIs3(c, s, h){ const t = s.m[dayName(c)]; h.say(c, `Today is ${dayName(c)}.`); return [to(t != null ? t : s.n)]; },
  dayMod(c, s, h){ const t = num(F0(c).dm) + num(s.mods[dayName(c)]); h.say(c, `${num(F0(c).dm)}, ${dayName(c)}: ${t} against your Skill of ${num(c.sk)}.`); return A(t <= num(c.sk) ? s.y : s.n); },
  day81(c, s, h){ return [dz('dm', '2d6', `Roll two dice (today is ${dayName(c)}: Moonsday −4, Fireday −2, Windsday +2, Seaday +4)`), fn('dayMod', {mods:{Moonsday:-4, Fireday:-2, Windsday:2, Seaday:4}, y:152, n:175})]; },
  day265(c, s, h){ return [dz('dm', '2d6', `Roll two dice (today is ${dayName(c)}: Moonsday −5, Windsday +1, Seaday +3)`), fn('dayMod', {mods:{Moonsday:-5, Windsday:1, Seaday:3}, y:81, n:386})]; },
  herbs(c, s, h){ const F = F0(c); F.herbs = Math.max(0, num(F.herbs) + num(s.n)); h.say(c, `Bundles of Herbs: ${F.herbs}.`); return []; },
  herbsUse(c, s, h){ return []; },
  fortune(c, s, h){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `Luck restored, and 1 added to Initial Luck: ${c.lk}.`); return []; },
  arrows(c, s, h){ F0(c).arrows = 6; h.say(c, 'Your quiver is full: 6 arrows.'); return []; },
  healBy(c, s, h){ const n = s.half ? Math.ceil(num(c.stI) / 2) : num(s.n); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina ${c.st}.`); return []; },
  stK(c, s, h){ const n = num(F0(c)[s.k]) * num(s.mul || 1); c.st = num(c.st) - n; h.say(c, `−${n} Stamina (${s.why}). Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', s.why)]; return []; },
  st2d(c, s, h){ return [dz('s2', '2d6', 'Roll two dice: the Stamina you lose'), fn('stK', {k:'s2', why:s.why})]; },
  skInit(c, s, h){ if(num(c.skI) < num(s.max)){ c.skI = num(c.skI) + 1; c.sk = num(c.sk) + 1; h.say(c, `Initial Skill ${c.skI}.`); } return []; },
  luckAdd(c, s, h){ return [dz('la', '2d6', s.q), fn('luckAdd2', s)]; },
  luckAdd2(c, s, h){ const t = num(F0(c).la) + (F0(c).mam2 ? 2 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `${t} against your Luck: ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return A(ok ? s.y : s.n); },
  luckM(c, s, h){ return [dz('la', '2d6', 'Test your Luck, taking 1 from the roll for each hit the Mammoth landed'), fn('luckM2', s)]; },
  luckM2(c, s, h){ const t = num(F0(c).la) - num(F0(c).mamHits), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `${t} against your Luck: ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return A(ok ? s.y : s.n); },
  mamCount(c, st, f, h){ F0(c).mamHits = num(f.lost); },
  lairLuck(c, s, h){ if(hasI(c, 'Crystal ball')){ h.say(c, 'Lokimur’s crystal ball protects your mind: you are Lucky, and lose no Luck.'); return A(s.y); } return s.two ? [fn('lkT', {y:[fn('lkT', {y:A(s.y), n:A(s.n), q:'Test your Luck (second time)'})], n:A(s.n), q:'Test your Luck (first time)'})] : [fn('lkT', {y:A(s.y), n:A(s.n)})]; },
  r2m1le(c, s, h){ return [fn('cmpS', {d:'2d6', add:-1, y:A(s.y), n:A(s.n), q:'Roll two dice and take 1: equal to or less than your Skill'})]; },
  r2m3le(c, s, h){ return [fn('cmpS', {d:'2d6', add:-3, y:A(s.y), n:A(s.n), q:'Roll two dice and take 3: equal to or less than your Skill'})]; },
  cmpS(c, s, h){ return [dz('cs', s.d, s.q), fn('cmpS2', s)]; },
  cmpS2(c, s, h){ const t = num(F0(c).cs) + num(s.add), ok = t <= num(c.sk); h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  /* Attack Strength contests outside a fight */
  race(c, s, h){ return [dz('ra', '2d6', s.q || 'Your Attack Strength: two dice'), dz('rb', '2d6', 'Your opponent’s: two dice'), fn('race2', s)]; },
  race2(c, s, h){ const F = F0(c), a = num(F.ra) + (s.noSk ? 0 : skNow(c)), b = num(F.rb) + (s.noSk ? 0 : num(s.sk) + num(s.add)); h.say(c, `${a} against ${b}.`);
    if(a === b){ if(s.draw === 'y') return A(s.y); if(s.draw === 'n') return A(s.n); h.say(c, 'A draw: roll again.'); return [fn('race', s)]; } return A(a > b ? s.y : s.n); },
  race3(c, s, h){ F0(c).r3 = 0; return [fn('race3b', s)]; },
  race3b(c, s, h){ F0(c).r3 = num(F0(c).r3) + 1; return [fn('race', {sk:s.sk, add:s.add, draw:'y', y:A(s.y), n:num(F0(c).r3) >= 3 ? A(s.n) : [fn('race3b', s)], q:`Attempt ${num(F0(c).r3)} of 3: your Attack Strength against Iulien’s (Skill 7, less 2)`})]; },
  /* the bow */
  bowShot(c, s, h){ if(!bowOk(c)){ h.say(c, F0(c).noBow ? 'You have no bow with you.' : 'You have no arrows left.'); return A(s.n); }
    return [fn('arrow', {}), dz('bw', '2d6', s.q + ': two dice, equal to or less than your Skill hits'), fn('bowShot2', s)]; },
  arrow(c, s, h){ const F = F0(c); F.arrows = Math.max(0, num(F.arrows) - 1); return []; },
  bowShot2(c, s, h){ const t = num(F0(c).bw), ok = t <= num(c.sk); h.say(c, `${t}: ${ok ? 'a hit' : 'a miss'}.`); if(ok) return [fn('bowHit', s)];
    return [ch('Your arrow misses.', ['Test your Luck to turn the miss into a hit (Unlucky: your bow-string snaps)', [fn('lkT', {y:[fn('bowHit', s)], n:[flag('snap'), note('Your bow-string snaps.')].concat(A(s.n))})]], ['Accept the miss', A(s.n)])]; },
  bowHit(c, s, h){ if(s.set) F0(c)[s.set] = 1; return A(s.y); },
  bowFight(c, s, h){ const F = F0(c); F.bf = {foes:s.foes.map(x => Object.assign({}, x)), n:s.n, win:s.win, after:s.after || null}; F.snap = 0; return [fn('bf1')]; },
  bf1(c, s, h){ const F = F0(c), B = F.bf, live = B.foes.filter(x => x.st > 0);
    if(!live.length){ h.say(c, 'Your shots have killed it.'); return A(B.win); }
    const o = [];
    if(num(B.n) > 0 && bowOk(c) && !F.snap) o.push([`Fire an arrow at ${live[0].n} (${num(F.arrows)} left; ${B.n} shot${B.n > 1 ? 's' : ''} before it reaches you)`, [fn('arrow'), dz('bw', '2d6', 'Your arrow: two dice, equal to or less than your Skill hits'), fn('bf2')]]);
    if(num(B.n) > 0 && hasI(c, 'Mystery Potion X') && !F.noBow) o.push(['Throw Mystery Potion X instead of an arrow', [drop('Mystery Potion X'), dz('bw', '2d6', 'The phial: two dice, equal to or less than your Skill hits'), fn('bf3')]]);
    o.push(['Draw your sword and fight', [fn('bf4')]]);
    if(o.length === 1) return [fn('bf4')];
    return [ch(`${live.map(x => `${x.n} (Stamina ${x.st})`).join(', ')}.`, ...o)]; },
  bf2(c, s, h){ const F = F0(c), B = F.bf, x = B.foes.find(y => y.st > 0), t = num(F.bw), ok = t <= num(c.sk); B.n = num(B.n) - 1;
    if(ok){ x.st -= 2; h.say(c, `${t}: a hit. ${x.n} Stamina ${Math.max(0, x.st)}.`); return [fn('bf1')]; }
    h.say(c, `${t}: a miss.`);
    return [ch('Your arrow misses.', ['Test your Luck to turn the miss into a hit (Unlucky: your bow-string snaps)', [fn('lkT', {y:[fn('bf2h')], n:[flag('snap'), note('Your bow-string snaps.'), fn('bf1')]})]], ['Accept the miss', [fn('bf1')]])]; },
  bf2h(c, s, h){ const B = F0(c).bf, x = B.foes.find(y => y.st > 0); x.st -= 2; h.say(c, `Lucky: the arrow hits. ${x.n} Stamina ${Math.max(0, x.st)}.`); return [fn('bf1')]; },
  bf3(c, s, h){ const F = F0(c), B = F.bf, t = num(F.bw); B.n = num(B.n) - 1; if(t <= num(c.sk)) return [dz('mx', '1d6', 'The acid splashes: one die, the Stamina it loses'), fn('bf3b')]; h.say(c, `${t}: the phial smashes harmlessly on the floor.`); return [fn('bf1')]; },
  bf3b(c, s, h){ const B = F0(c).bf, x = B.foes.find(y => y.st > 0), n = num(F0(c).mx); x.st -= n; h.say(c, `The acid burns ${x.n}: −${n}, Stamina ${Math.max(0, x.st)}.`); return [fn('bf1')]; },
  bf4(c, s, h){ const B = F0(c).bf, live = B.foes.filter(x => x.st > 0); if(!live.length) return A(B.win); return [fight0(live.map(x => foe(x.n, x.sk, x.st)), {mode:B.mode || (live.length > 1 ? 'seq' : undefined), win:A(B.win)})]; },
  bow88(c, s, h){ return [fn('bowFight', {n:2, foes:[foe('First Slykk', 8, 2)], win:297}), ]; },
  mystery96(c, s, h){ return []; },
  /* fights and contests from the book */
  beetle60(c, s, h){ return [ch('Write down a number from 1 to 6: when you jump.', ...[1, 2, 3, 4, 5, 6].map(n => [String(n), [flag('bg', n), dz('bt', '1d6', 'Roll one die: when the Beetle would hit you'), fn('beetle60b')]]))]; },
  beetle60b(c, s, h){ const F = F0(c), g = num(F.bg), b = num(F.bt); h.say(c, `You guessed ${g}; the Beetle’s number is ${b}.`);
    if(Math.abs(g - b) <= 1) return [to(46)];
    if(g < b){ c.st = num(c.st) - 1; h.say(c, `Too early: a glancing blow, −1 Stamina. Stamina ${c.st}.`); } else { c.st = num(c.st) - 2; h.say(c, `Too late: −2 Stamina. Stamina ${c.st}.`); }
    if(num(c.st) <= 0) return [end('dead', 'The Giant Stag Beetle crushes you.')];
    return [ch('The Beetle skids round to charge again.', ['Try to dodge again', [fn('beetle60')]], ['Fight it with your sword', 283])]; },
  beetle254(c, s, h){ F0(c).bdm = 0; F0(c).bsh = 3; return [fn('beetle254b')]; },
  beetle254b(c, s, h){ const F = F0(c); if(num(F.bsh) <= 0 || !bowOk(c) || F.snap) return [fn('beetle254c')];
    return [ch(`The Giant Stag Beetle charges (shots left ${F.bsh}; hits ${num(F.bdm) / 2}).`, ['Fire an arrow', [fn('arrow'), dz('bw', '2d6', 'Your arrow: two dice, equal to or less than your Skill hits'), fn('beetle254d')]], ['Stop shooting', [fn('beetle254c')]])]; },
  beetle254d(c, s, h){ const F = F0(c), t = num(F.bw); F.bsh = num(F.bsh) - 1; if(t <= num(c.sk)){ F.bdm = num(F.bdm) + 2; h.say(c, `${t}: a hit.`); } else h.say(c, `${t}: a miss.`); return [fn('beetle254b')]; },
  beetle254c(c, s, h){ const F = F0(c); if(num(F.bdm) >= 6) return [to(308)]; return [ch('The Beetle is still thundering towards you.', ['Dodge out of its way', 60], ['Draw your sword and fight', 283])]; },
  beetleFight(c, s, h){ const d = num(F0(c).bdm); F0(c).bdm = 0; return [fight0(foe('Giant Stag Beetle', 9, Math.max(1, 6 - d)), {win:308})]; },
  slykk207(c, s, h){ return [fight0(foe('First Slykk', 8, 2), {rounds:2, after:[fn('slykk207b')], win:[fight0(foe('Second Slykk', 6, 5), {win:267})]})]; },
  slykk207b(c, s, h){ const st1 = num(F0(c)._foeSt) || 2; return [fight0([foe('First Slykk', 8, st1), foe('Second Slykk', 6, 5)], {mode:'all', win:267, note:'The second Slykk arrives: both together'})]; },
  weedCrush(c, st, f, h){ c.st = num(c.st) - 1; h.say(c, `The Strangle Weed crushes you: −1 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Strangle Weed crushes the life out of you.')]; },
  mould114(c, s, h){ F0(c).mw = 0; F0(c).ml = 0; return [fn('mould2')]; },
  mould2(c, s, h){ return [dz('ra', '2d6', 'Your Attack Strength: two dice'), dz('rb', '2d6', 'The Vampyric Slime Mould’s (Skill 9): two dice'), fn('mould3')]; },
  mould3(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + 9; h.say(c, `${a} against ${b}.`);
    if(a > b){ F.mw = num(F.mw) + 1; F.ml = 0; } else if(b > a){ F.ml = num(F.ml) + 1; F.mw = 0; }
    if(num(F.ml) >= 2) return [to(83)]; if(num(F.mw) >= 2) return [to(134)]; return [fn('mould2')]; },
  mist356(c, s, h){ return [dz('mi', '4d6', 'Roll four dice: more than your Stamina and the mist hurts you'), fn('mist2')]; },
  mist2(c, s, h){ const t = num(F0(c).mi); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); if(t > num(c.st)) return [stDieS('the poisonous mist')]; return []; },
  /* Morn Preeler */
  morn381f(c, s, h){ const F = F0(c); return [fight0(foe('Morn Preeler', 7, F.mornSt != null ? F.mornSt : 8), {onHit:'morn381', onRound:'mornSave', win:[unflag('mornSt'), to(249)]})]; },
  mornSave(c, st, f, h){ F0(c).mornSt = Math.max(0, f.foes[0].st); },
  morn381(c, st, f, r, h){ const x = f.foes[0]; F0(c).mornSt = Math.max(0, x.st); if(x.st <= 0) return;
    if(!r) return {label:'Morn loses the round: two dice against his Stamina', n:2};
    if(!f.pend.stage){ const t = r[0] + r[1]; if(t <= x.st){ h.say(c, `${t}: the fight goes on.`); return; } h.say(c, `${t}: more than his Stamina.`); return {label:'Roll one die against his Stamina', n:1, stage:2}; }
    h.say(c, `${r[0]} against his Stamina of ${x.st}.`); return {end:[to(r[0] > x.st ? 155 : 196)]}; },
  morn155(c, s, h){ return [ch('Morn makes a run for the window.', ['Let him escape', 271], ['Dive after him to bring him down', 340], ['Swipe at him with your sword (2 Stamina; you may Test your Luck)', [fn('morn155b')]])]; },
  morn155b(c, s, h){ return [ch('Your blow hits.', ['Test your Luck to make it a severe wound (Lucky 4, Unlucky 1)', [fn('lkT', {y:[fn('morn155c', {d:4})], n:[fn('morn155c', {d:1})]})]], ['Just the 2', [fn('morn155c', {d:2})]])]; },
  morn155c(c, s, h){ const F = F0(c), m = (F.mornSt != null ? F.mornSt : 8) - num(s.d); F.mornSt = m; h.say(c, `Morn’s Stamina ${Math.max(0, m)}.`); return [to(m <= 0 ? 249 : 271)]; },
  /* the Ghost of Khornu Wych */
  ghostAdd(c, s, h){ const F = F0(c); F.ghostHits = num(F.ghostHits) + num(s.n); F.ghostHit = 1; return []; },
  ghost111(c, s, h){ return [fight0(foe('Ghost', 9, 8), {key:'ghost', onWound:'ghostW', flee:{to:150, free:1, label:'Run back the way you came'}, fleeTo131:1, win:22, note:'Its hits drain your life-force instead of Stamina: the guide counts them'})]; },
  ghostW(c, st, f, r, h){ const F = F0(c); c.st = num(c.st) + num(f.pend.d); F.ghostHits = num(F.ghostHits) + 1; F.ghostHit = 1; h.say(c, `The Ghost has hit you ${F.ghostHits} time${F.ghostHits > 1 ? 's' : ''}.`); if(F.ghostHits > 10) return 'dead'; },
  ghost44(c, s, h){ const n = num(F0(c).ghostHits), T = [[2, 1, 2, 1], [4, 2, 4, 2], [6, 4, 8, 3], [8, 7, 14, 4], [10, 11, 22, 5]];
    if(n > 10) return [end('dead', 'The Ghost has drained all your life-force.')];
    const r = T.find(x => n <= x[0]); if(r){ c.sk = num(c.sk) - r[1]; c.st = num(c.st) - r[2]; c.lk = num(c.lk) - r[3]; h.say(c, `${n} hits: −${r[1]} Skill, −${r[2]} Stamina, −${r[3]} Luck.`); }
    if(num(c.st) <= 0) return [end('dead', 'The Ghost’s touch drains your life.')]; return []; },
  /* Istu */
  istu120(c, s, h){ const F = F0(c); return [fight0(foe('Mirror Demon', 8, 10), {noIstu:1, champs:[{n:'Istu', sk:12, st:Math.max(1, num(F.istuSt))}], champLose:[fn('istu120b')], onRound:'istuSave', win:[fn('istuEnd'), to(70)], note:'Istu fights the Mirror Demon; if she wins, you must finish her off'})]; },
  istu120b(c, s, h){ const F = F0(c), m = num(F._foeSt) || 10; F.istu = 0; h.say(c, 'Istu is destroyed and returns to his own plane.'); return [fight0(foe('Mirror Demon', 8, m), {noIstu:1, loseRow:1, loseRowTo:6, win:70, note:'If she wins an Attack Round against you, turn to 6'})]; },
  istuSave(c, st, f, h){ const ch = (f.champs || [])[0]; if(ch) F0(c).istuSt = Math.max(0, ch.st); },
  istuEnd(c, s, h){ const F = F0(c); F.istuSt = num(F.istuSt) - 3; if(F.istuSt <= 0){ F.istu = 0; h.say(c, 'Istu’s earthly form is gone: he returns to his own plane.'); } else h.say(c, `Istu: Stamina ${F.istuSt}.`); return []; },
  istu256(c, s, h){ const F = F0(c); return [fight0(foe('Pnea', 11, 17), {noIstu:1, champs:[{n:'Istu', sk:12, st:Math.max(1, num(F.istuSt))}], champLose:[end('dead', 'Pnea turns on you and rends you to pieces.')], onRound:'istuSave', win:[fn('istuEnd'), to(363)], note:'Istu fights Pnea; if Pnea wins, he turns on you'})]; },
  /* circles and potions */
  circleSet(c, s, h){ F0(c).circle = s.n; h.say(c, `You write ${s.n} in a circle.`); return []; },
  circle(c, s, h){ return [to(F0(c).circle || 19)]; },
  useLove(c, s, h){ const L = loves(c); F0(c).loveN = L[0] || 1; const n = 'Love Potion ' + (L[0] || 1); const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); return []; },
  potRoll(c, s, h){ return [dz('pr', '1d6', `Roll one die: equal to or less than the Love Potion’s number (${num(F0(c).loveN)})`), fn('potRoll2', s)]; },
  potRoll2(c, s, h){ const r = num(F0(c).pr); return [to(r <= num(F0(c).loveN) ? s.y : s.n)]; },
  /* Lokimur */
  lokiQ(c, s, h){ const F = F0(c), here = c.g && c.g.sec; if(!s.first){ F.lq = num(F.lq) + 1; F['lq' + here] = 1; if(F.lq >= 2) return [to(274)]; }
    const L = [['Thyra Migurn (if you know of her)', 39, 'f:thyra'], ['What has happened to Sardath', 97], ['Corianthus (if you know of him)', 181, 'f:cori'], ['The Black Flyers', 368], ['The Toa-Suo', 385]].filter(x => !F['lq' + x[1]] && String(x[1]) !== here);
    return [ch(s.first ? 'What do you need to know?' : 'You may ask another.', ...L)]; },
  /* the trader */
  shop263(c, s, h){ const F = F0(c), o = [], b = (n, cost, k, steps) => { if(k && F['sh' + k]) return; o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost), flag('bought')].concat(k ? [flag('sh' + k)] : [], steps, [fn('shop263')]), 'afford:' + cost]); };
    b('Phial of Shapechanger Oil', 3, 0, [item('Shapechanger Oil')]); b('Phial of Sleeping Draught', 4, 0, [item('Sleeping Draught')]);
    [[1, 1], [2, 3], [3, 5], [4, 7], [5, 9]].forEach(([n, p]) => b('Love Potion No. ' + n, p, 'l' + n, [item('Love Potion ' + n)]));
    b('Potion of Fortune', 10, 'pf', [item('Potion of Fortune')]); b('Potion of Strength', 10, 'ps', [item('Potion of Strength')]);
    b('1: Dried Chameleonite Blood', 13, 'c1', [item('Component 1: Dried Chameleonite Blood'), flag('comps')]); b('6: Powdered Pegasus Feathers', 16, 'c6', [item('Component 6: Powdered Pegasus Feathers'), flag('comps')]);
    if(F.bought || num(c.gold) < 1) o.push(['That is all: bid the man farewell', []]);
    return [ch(`The trader’s placard (you must buy at least one thing). Gold ${num(c.gold)}.`, ...o)]; }
};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const book0 = {id:'ff:49', sys:'ff', title:'Siege of Sardath', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:15, potion:false,
  kit:['Sword', 'Bow', 'Leather armor', 'Backpack', 'Council Ring'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'Your sword, your bow with a full quiver of 6 arrows, supple leather armor, a backpack with 15 Gold Pieces and 5 Bundles of Herbs, and your Council Signet Ring.',
  startLine:'Grimmund, in the Forest of Night: the Council has called you in the middle of Highday night.',
  begin(c){ const F = F0(c); F.herbs = 5; F.arrows = 6; F.day = 0; F.noBow = 1; },
  test(c, t){ if(t === 'rings') return ringSum(c) > 0; if(t === 'silver') return hasI(c, 'Silver sword'); if(t === 'snake') return coils(c) > 0; if(t === 'love') return loves(c).length > 0; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.istu && num(F.istuSt) > 0 && !st.noIstu && f){ f.allies = f.allies || []; f.allies.push({n:'Istu (unseen; cannot be hurt)', sk:12, st:99, st0:99, id:'aI', istu:1}); st._istu = 1; h.say(c, 'Istu fights at your side.'); } },
  fightWon(c, st, h){ const F = F0(c);
    if(st._istu){ F.istuSt = num(F.istuSt) - 3; if(F.istuSt <= 0){ F.istu = 0; h.say(c, 'Istu’s earthly form is gone: he returns to his own plane.'); } else h.say(c, `Istu loses 3 Stamina: ${F.istuSt}.`); }
    if(st._thyra){ F.thyraSword = num(F.thyraSword) - 1; if(F.thyraSword <= 0) h.say(c, 'The lightning in your sword is spent.'); } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk' && F.noSword) return v - 2;
    if(kind === 'dmg' && x && num(F.thyraSword) > 0 && /Dark Elf|Black Flyer/.test(x.n)){ st._thyra = 1; return 3; }
    if(kind === 'foeDmg' && x && x.noHit) return 0;
    return v; },
  fightActs(c, st, f){ const A2 = []; if(st.fleeTo131 && f && !f.pend) A2.push({label:'Make a run for the secret door in the sarcophagus (turn to 131)', noRoll:true, run:(c, f, r, h) => [to(131)]}); return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(F.herbs) > 0 && num(c.st) < num(c.stI)) o.push(['Use a Bundle of Herbs (4 Stamina)', [fn('herbs', {n:-1}), fn('healBy', {n:4})]]);
    if(hasI(c, 'Potion of Strength') && num(c.st) < num(c.stI)) o.push(['Drink the Potion of Strength', [drop('Potion of Strength'), {t:'restore', a:['st']}]]);
    if(hasI(c, 'Potion of Fortune')) o.push(['Drink the Potion of Fortune (+1 Initial Luck)', [drop('Potion of Fortune'), fn('fortune')]]);
    if(hasI(c, 'Brain Slayer Amulet')) o.push(F.amuletOn ? ['Take off the Brain Slayer Amulet (+2 Skill)', [unflag('amuletOn'), sk(2, 'taking off the amulet', {temp:1})]] : ['Put on the Brain Slayer Amulet (−2 Skill)', [flag('amuletOn'), sk(-2, 'the heavy amulet', {temp:1})]]);
    if(hasI(c, 'Leather bundle')) o.push(['Examine the ivory squares in the leather bundle (278)', [callTo(278)]]);
    if(hasI(c, 'Fangnir’s Encyclopaedia')) o.push(['Read “Dangerous Fungi” in Fangnir’s Encyclopaedia (243)', [callTo(243)]]);
    if(F.lair288 && WALKS.includes(c.g.sec)) o.push(['Change your mind and look at the Dark Elf lair (153)', [callTo(153)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Day', dayName(c)], ['Herbs', String(num(F.herbs))], ['Arrows', F.noBow ? 'bow left behind' : String(num(F.arrows))]]; if(F.istu) r.push(['Istu', String(num(F.istuSt))]); if(num(F.ghostHits)) r.push(['Ghost hits', String(F.ghostHits)]); if(num(F.thyraSword) > 0) r.push(['Lightning sword', `${F.thyraSword} battles`]); return r; }
};
window.BOOKS.ff49 = book0;
})();
