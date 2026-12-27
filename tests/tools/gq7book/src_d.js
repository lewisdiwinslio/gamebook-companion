
FN.jacket = (c, st, H) => { c.jacket = 1; return []; };
const hpot = c => num(c.pot);
const FA = {
  gv(c, st, f, H){ if(allyList(f).some(a => a.k === 'gv')) return; allyList(f).push({k:'gv', n:'the Golden Vampire', lp:num(c.gv), hit:4, dmg:3, jug:true}); joinNow(f, 'gv'); pickTank(c, f, H); f.last = 'You order the Golden Vampire to fight for you.'; H.say(c, f.last); },
  ring(c, st, f, H){ f.bat = 1; st.you = {hit:4, noWeapons:true, dmg:4}; for(const x of f.list) x.hit = Math.max(num(x.hit), 7); f.last = 'You rub the Vampire\u2019s Ring three times: you are a bat. Your foes need 7 to hit you for the rest of the fight, and you bite on 4 for +4.'; return 'turn'; },
  rod(c, st, f, H){ ask(f, {k:'rod', q:'The black rod: two dice, 9 or more drowns your foe', n:2, hint:'Only against a human or humanoid foe, in the first three combat rounds'}); }
};
const SA = {
  search(c, H){ return [roll('Search for a secret door: one die, 4 or more', 1, [[1, 6, [fn('search')]]], {luck:false})]; },
  pearl(c, H){ c.pearl = num(c.pearl) - 1; H.say(c, `The glowing pearl (${c.pearl} ${c.pearl === 1 ? 'use' : 'uses'} left).`); return [fn('fullLP')]; }
};
const POISON_ROUND = (c, f, H) => { const s = F_(c), w = [];
  if(s.rot) w.push([3, 'galloping rot']); if(s.crabP) w.push([3, 'the Crab\u2019s poison']); if(f.lizPoison) w.push([3, 'the lizard men\u2019s poison']);
  if(f.drain) w.push([3, 'Draculina\u2019s drain']);
  for(const x of f.list) if(x.bit && !x.dead && x.lp > 0) w.push([3, `${x.n} drains you`]);
  for(const [n, why] of w){ H.chgLP(c, -n, {why}); H.say(c, `${why}: ${n} LIFE POINTS.`); } };

const book = {id:'gq:7', sys:'gq', title:'Tomb of Nightmares', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, firstDefault:'roll2', repeatHalf:true, lifeDead:true, noPotInFight:true, salveLP:5,
  startLine:'Merlin has a little job for you: collecting a debt.',
  kit0:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you. Merlin packs your gear at 3, with Pip\u2019s Combined Spell Book.',
  weapons:{'silver sword':0, 'crystal knife':0}, secretDoors:SD,
  poemHint:'A Death Ode: a new poem of four lines, the first two rhyming together and the second two together. Keep it to read to Grott.',
  secTitle(id){ return id === '107x' ? 'Section 107' : id === 'win' ? 'Pip Triumphant' : null; },
  ghostMsg(list){ return `${list.map(x => x.n).join(', ')}: already dead.`; },
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes one spell on an object'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'},
    {k:'plop', n:'P.L.O.P.', cost:3, need:6, d:'picks one lock a section, on 6 or more'},
    {k:'pid', n:'P.I.D.', cost:3, out:true, d:'shrinks you to six inches until the next section'},
    {k:'pals', n:'P.A.L.S.', cost:3, fight:true, veg:true, d:'an attacking vegetable turns friendly'},
    {k:'pil', n:'P.I.L.', cost:3, d:'levitation (indoors you bang your head: half your LIFE POINTS)'},
    {k:'pops', n:'P.O.P.S.', cost:3, fight:true, ej:true, d:'doubles Excalibur Junior\u2019s next damage, halves the one after'}],
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0;
    if((m = t.match(/^lk:(\w+)$/))) return !!((c.sf || {}).lifeKilled || {})[m[1]]; },
  onEnter(c, id, H){ const s = F_(c), out = []; s.searched = {};
    if(id === '14' || /^d\d/.test(id) || id === 'start') return out;
    if(s.rot) out.push(lp(-3, 'galloping rot'));
    if(s.crabP) out.push(lp(-3, 'the Crab\u2019s poison'));
    if(s.needleP) out.push(lp(-10, 'the needle\u2019s poison'));
    if(s.ropeSick) out.push(lp(-1, 'the rope inside you'));
    return out; },
  potAlways(c){ const s = F_(c); return !!(s.rot || s.crabP || s.needleP || s.ropeSick); },
  onPotion(c, H){ const s = F_(c);
    if(s.rot){ delete s.rot; H.say(c, 'The galloping rot is cured.'); }
    if(s.ropeSick){ delete s.ropeSick; H.say(c, 'The rope sickness is cured.'); }
    if(s.crabP){ s.crabDose = num(s.crabDose) + 1; if(s.crabDose >= 3){ delete s.crabP; delete s.crabDose; H.say(c, 'Three doses: the Crab\u2019s poison is cured.'); } else H.say(c, `The Crab\u2019s poison: ${3 - s.crabDose} more ${3 - s.crabDose === 1 ? 'dose' : 'doses'} to cure it.`); }
    if(s.needleP){ s.needleDose = num(s.needleDose) + 1; if(s.needleDose >= 3){ delete s.needleP; delete s.needleDose; H.say(c, 'Three doses: the needle\u2019s poison is cured.'); } else H.say(c, `The needle\u2019s poison: ${3 - s.needleDose} more ${3 - s.needleDose === 1 ? 'dose' : 'doses'} to cure it.`); } },
  fightStart(c, st, f, H){ const s = F_(c), dream = /^d\d/.test(c.g.sec);
    if(!dream && num(c.pong) > 0){ c.pong--; f.pong = 1; H.say(c, `You smell dreadful: this enemy takes 3 off any damage it scores (${c.pong} more ${c.pong === 1 ? 'fight' : 'fights'}).`); }
    if(!dream && s.holo){ delete s.holo; f.holo = 1; H.say(c, 'Your holographic image: your opponent misses every second strike.'); }
    if(st.grott){ f.grott = 1; if(!s.odeRead && !H.test(c, 'rul:r137=b')){ f.noOde = 1; st.you = Object.assign({}, st.you || {}, {noMagic:true}); }
      if(!H.test(c, 'rul:rGrott=b') && f.list.some(x => x.grott && !x.noSpells)) f.gSpells = 1; } },
  roundAdj(c, st, f, q, H){
    if(f.rnd > 0) POISON_ROUND(c, f, H);
    if(num(f.para) > 0){ f.para--; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'Paralysed: you cannot strike this round.'); } }
    else if(f.held){ f.held = 0; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'The tongue holds you immobile: you miss this round.'); } }
    else if(f.selfBite){ f.selfBite = 0; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.chgLP(c, -5, {why:'biting yourself in the throat'}); H.say(c, 'A vampire for a round: you bite yourself in the throat (5 LIFE POINTS) instead of attacking.'); } }
    for(const x of f.list) if(x.twice && !x.dead && x.lp > 5){ const i = q.indexOf('foe:' + x.i); if(i >= 0) q.splice(i, 0, 'foe:' + x.i); }
    for(const a of allyList(f)) if(fighting(a)){ const i = q.lastIndexOf('you'); q.splice(i >= 0 ? i + 1 : q.length, 0, 'ally:' + a.k); }
    if(!q.length) q.push('you'); },
  foeAdd(c, st, x, f, H, d){ const tot = d ? d.reduce((a, b) => a + b, 0) : 0; f.lastTot = tot;
    if(x.tongue && [3, 6, 9, 12].includes(tot)) f.held = 1;
    if(f.holo){ x.holoN = num(x.holoN) + 1; if(x.holoN % 2 === 0){ f.holoMiss = 1; return -100; } }
    return 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight, t = f.lastTot;
    if(x.scream && t === 12){ c.lp = 0; return 'a 12: the dreaded scream mangles your brains.'; }
    if(x.spider12 && t === 12){ c.lp = 0; return 'a 12: the paralysing poison, and she eats your head off.'; }
    if(x.jugular && t === 12){ c.lp = 0; return 'a 12: he rips out your jugular.'; }
    if(x.rod9 && t >= 9 && num(f.rnd) <= 3){ c.lp = 0; return `a ${t} in the first three rounds: the black rod drowns you.`; }
    if(x.crystal){ c.lp = 0; return 'one strike with the crystal dagger: you are killed outright.'; }
    if(x.selfBite && t === 12){ f.selfBite = 1; return 'a 12: you become a vampire yourself for a round.'; }
    if(x.rot && t === 12 && !F_(c).immuneP){ if(F_(c).pip){ delete F_(c).pip; H.say(c, 'Your P.I.P. spell keeps the galloping rot out.'); } else { F_(c).rot = 1; H.say(c, 'A 12: galloping rot! 3 LIFE POINTS every round and every section until a swig of Healing Potion.'); } }
    if(x.crabP && t >= 10 && !F_(c).immuneP && !F_(c).crabP){ if(F_(c).pip){ delete F_(c).pip; H.say(c, 'Your P.I.P. spell keeps the Crab\u2019s poison out.'); } else { F_(c).crabP = 1; H.say(c, 'The Crab poisons you: 3 LIFE POINTS every round, and 3 every section after the fight, until three doses of Healing Potion.'); } }
    if(x.lizP && t === 12 && !F_(c).immuneP && !f.lizPoison){ if(F_(c).pip){ delete F_(c).pip; H.say(c, 'Your P.I.P. spell keeps the poison out.'); } else { f.lizPoison = 1; H.say(c, 'A double 6: poisoned! 3 LIFE POINTS more every round the fight goes on.'); } }
    if(x.para12 && t === 12){ f.para = 3; H.say(c, 'A 12: paralysed for three combat rounds.'); }
    if(x.drain3) f.drain = 1;
    if(x.drainBat && !x.bit){ x.bit = 1; H.chgLP(c, -3, {why:x.n}); return 'it fastens on and drains 3 LIFE POINTS, and will drain 3 every round until you kill it.'; }
    if(x.drainBat) return 'it is already draining you.';
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight; let d = dm;
    if(x.fire10 && f.lastTot >= 10){ d += 10; H.say(c, 'Fire! +10.'); }
    if(f.gSpells && x.grott && !x.noSpells && !f.gPowUsed){ f.gPowUsed = 1; d += 10; H.say(c, 'Grott\u2019s P.O.W.: +10.'); }
    if(f.pong) d -= 3;
    return Math.max(0, d); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight; let d = dm; const notes = [];
    const W = (c.sf || {}).wpn;
    if(W === 'crystal knife' && hasC(c, 'crystal knife')){ d = x.lp; dropC(c, 'crystal knife'); c.sf.wpn = 'ej'; notes.push('The crystal knife kills outright, and shatters.'); return {dm:d, note:notes.join(' ')}; }
    if(x.silver2 && W !== 'silver sword'){ d = Math.max(0, d - 2); notes.push('It absorbs 2.'); }
    if(x.grott && f.noOde){ d = Math.max(0, d - 3); notes.push('No Death Ode: -3.'); }
    if(x.grott && f.gSpells && !x.noSpells){ d = Math.max(0, d - 4); notes.push('Grott\u2019s P.A.N.I.C. takes 4.'); }
    return {dm:d, note:notes.join(' ')}; },
  afterStrike(c, st, f, who, H){ const g = allyList(f).find(a => a.k === 'gv'); if(g){ c.gv = Math.max(0, g.lp); if(!fighting(g) && f.tank === g) pickTank(c, f, H); } },
  tankGone(c, f, H){ const g = allyList(f).find(a => a.k === 'gv'); if(g) c.gv = Math.max(0, g.lp); pickTank(c, f, H); },
  afterWin(c, st, f, H){ const g = allyList(f).find(a => a.k === 'gv'); if(g) c.gv = Math.max(0, g.lp);
    if(F_(c).penicillin && !/^d\d/.test(c.g.sec)) return [roll('The intelligent penicillin: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the intelligent penicillin', luck:false})]; return []; },
  fightActs(c, st, f, H){ const o = [], dream = /^d\d/.test(c.g.sec);
    if(!dream && num(c.gv) > 0 && !allyList(f).some(a => a.k === 'gv')) o.push([`Order the Golden Vampire to fight for you (${c.gv} LIFE/DEATH POINTS)`, 'gv']);
    if(!dream && hasC(c, 'Vampire\u2019s Ring') && !f.bat) o.push(['Rub the Vampire\u2019s Ring three times (takes this round): become a bat', 'ring']);
    const x = tgtOf(f);
    if(!dream && hasC(c, 'black rod') && num(f.rnd) <= 3 && x && x.hum && !f.ask) o.push([`Use the black rod on ${x.n} (9 or more drowns a humanoid; first three rounds only)`, 'rod']);
    return o; },
  askRes(c, st, f, A_, v, d, H){ let r;
    if(A_.k === 'rod'){ const x = tgtOf(f); if(v >= 9 && x){ x.lp = 0; x.dead = true; H.say(c, `You roll ${v}: the black rod drowns ${x.n}.`); f.last = `The black rod drowns ${x.n}.`; r = liveF(f).length ? 'turn' : 'win'; } else { f.last = `You roll ${v}: the black rod does nothing.`; r = 'turn'; } }
    nextAsk(f); return r; },
  allyOf(c, f, t){ const k = String(t).slice(5); return allyList(f).find(a => a.k === k && fighting(a)) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, `${a.hit} or more hits`);
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; }
    if(a.jug && v === 12){ x.lp = 0; x.dead = true; f.last = `${a.n} rolls 12: he rips out the jugular of ${x.n}.`; return; }
    let dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); if(x.grott && f.gSpells && !x.noSpells) dm = Math.max(0, dm - 4);
    x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  sheetActs(c, fi, H){ const s = F_(c), o = [], sec = c.g && c.g.sec, idle = !fi && c.g && c.g.q[0] && ['choose', 'goto'].includes(c.g.q[0].t);
    if(idle && sec && !/^d\d/.test(sec) && !['start', '1', '2', '3', '14'].includes(sec) && !(s.searched || {})[sec]) o.push(['Search for a secret door (one die: 4 or more)', 'search']);
    if(idle && num(c.pearl) > 0 && hasC(c, 'glowing pearl') && num(c.lp) < H.cap(c)) o.push([`Use the glowing pearl: all your LIFE POINTS back (${c.pearl} ${c.pearl === 1 ? 'use' : 'uses'} left)`, 'pearl']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [];
    const P_ = POISONS.filter(([k]) => s[k]).map(p => p[1]); if(P_.length) r.push(['Poisoned', P_.join('; ')]);
    const M = [];
    if(s.immuneP) M.push('immune to poison'); if(s.immuneF) M.push('immune to fireballs'); if(s.gills) M.push('gills: you cannot drown'); if(s.penicillin) M.push('the intelligent penicillin: two dice back after every fight');
    if(num(c.pong) > 0) M.push(`the lizard smell: ${c.pong} more ${c.pong === 1 ? 'fight' : 'fights'}`); if(num(c.pearl) > 0 && hasC(c, 'glowing pearl')) M.push(`the glowing pearl: ${c.pearl} ${c.pearl === 1 ? 'use' : 'uses'}`);
    if(num(c.gv) > 0) M.push(`the Golden Vampire fights for you: ${c.gv} LIFE/DEATH POINTS`); if(s.ode) M.push('a Death Ode for Grott');
    if(M.length) r.push(['You', M.join('; ')]);
    r.push(['Deathometer', `${num(c.deaths)} ${num(c.deaths) === 1 ? 'death' : 'deaths'}: score ${1000 - num(c.deaths)}, ${RATING(num(c.deaths))}`]);
    r.push(['INVISIBILITY', 'Once, 15 LIFE POINTS, only in sections labelled for it: none is, in this book']);
    return r; },
  fnTargets(x){ const T = {swim76:['81', '92', '107'], drown:['92'], needle101:['106'], needle:['106', '116'], needlePoison:['106'], lizmen:['47'], bats:['75'], vamps144:['160'], fiendPay:['128', '139', '155', '166'], maze11:['d11'], dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], dead14:['1'], restart:['1'], search:Object.values(SD).flat().map(p => p[1]), crawlBack:['78']};
    if(x.f === 'higher') return [x.y, x.n]; if(x.f === 'swim') return [x.here, '92', x.to]; if(x.f === 'drown') return ['92', x.to];
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, when you return to the section you just left, what stays as it was?', why:'Section 14 lets you return to the section you just left or start from the beginning; the rules card says enemies come back with half their LIFE POINTS on a repeat journey, and items are lost.', a:'All of it: what you carry, and the enemies you killed, stay as they were; only starting again from the beginning is a repeat journey', b:'Every death begins a repeat journey: your finds are lost and killed enemies come back with half their LIFE POINTS'},
    {k:'r137', q:'At 137 the Fiend says that without a Death Ode none of your magic works against Grott, and you fight him at -3. The section with Grott (204) never mentions it. Does it hold?', why:'137 states the rule; 204, 222 and 209 give Grott\u2019s numbers without it.', a:'Yes: without a Death Ode, no spells, Lightning Bolts or Fireballs against Grott, and -3 on your damage', b:'No: fight Grott as 204 prints him'},
    {k:'rGrott', q:'At 204 and 222 Grott \u2018has access to every spell in the first and second Spell Books\u2019, but no spell is named. How do they show in the fight?', why:'The book gives no numbers for Grott\u2019s spells.', a:'He throws P.A.N.I.C. (4 off every blow against him) and a P.O.W. (+10 on his first blow that lands), while his spell power lasts', b:'No effect: fight him with the numbers printed'},
    {k:'rPlop', q:'At 39 the door north is locked. Can P.L.O.P. pick it?', why:'39 offers only the silver key, but the Spell Book says P.L.O.P. picks one lock a section and any spell can be used in any section.', a:'Yes: on 6 or more the lock opens, as with the key (64)', b:'No: only the silver key opens it'},
    {k:'rAlly', q:'When the Golden Vampire fights for you, whom do your enemies strike?', why:'214 says he will fight for you, but not how enemies divide their blows.', a:'Him, while he lasts', b:'Only you'}],
  pdfPage(sec, np){ const k = String(sec); const n = PG[k] || PG[k.replace(/x$/, '')] || (/^d/.test(k) ? 94 : k === 'win' ? 88 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq7 = book;
})();
