const RULINGS = [
  ['Eating', 'You may eat a meal of Provisions at any time out of a fight: the guide offers it among your choices. A meal restores 4 Stamina (only 3 after a single wound from the Baron’s poisoned sword).'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the guard’s room, the royal seal, the stand of oaks, the half-giants’ secret, the whistle, the three keys, Otus’ age), the guide asks you for it and turns there. A wrong number takes you where the book says not knowing leads.'],
  ['Things you carry', 'The guide keeps every item the book gives you and checks it where the book asks. A medallion or helmet marked “A” is noted as you take it; the guards in the Flintskin village find a medallion only if you stowed it among your possessions.'],
  ['The shield', 'While you carry the shield from the guardsman, every second Attack Round you lose in a fight costs you Stamina and the others do not. A blow the shield stops is not counted as a wound.'],
  ['Darkness', 'In the dark tunnel (326) the guide takes 1 from your Skill unless you have a lamp, or a tinderbox and some sallow-seed oil, and gives it back when the book next tells you that you are in a well-lit place (the torchlit tunnel, the forge or the cave of statues).'],
  ['The fire in the Baron’s house', 'After 192 the guide counts each section you enter in the house. Reaching the front door or courtyard (100 or 130) within seven sections gets you out; an eighth section in the house and you are roasted alive.'],
  ['Fights with extra rules', 'The guide rolls the extra dice the book asks for: the Semerle’s tail, the Blackhearts’ lost rounds, the Gutterlags’ pack, the gardener’s scythe (a double on your roll) and the paralysis of the blue toadstools. Where the book returns you to a fight (the stilted hut, the gorse bushes), your enemies keep the Stamina they had.']
];
const PZA = {room117:56, seal200:88, oak216:266, half66:378, whistle311:333, door289:325, mirror284:84};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const rulOf2 = (c, k) => ((c.sf || {}).rul || {})[k] || 'a';
const SHOP = [['A large phial of sallow-seed oil', ['Sallow-seed oil']], ['A needle and some thread', ['Needle', 'Thread']], ['2 meals of Provisions', []], ['A tinderbox and flint', ['Tinderbox']], ['A pair of old boots', ['Pair of old boots']], ['An antique gilded arrow', ['Antique gilded arrow']], ['A lodestone', ['Lodestone']], ['Two silver pearls', ['Silver pearls']], ['Some rope', ['Rope']], ['A throwing-knife', ['Throwing-knife']], ['A fishing-net', ['Fishing-net']], ['A copper pendant', ['Copper pendant']]];
const HILLS = [['Gark', 7, 11], ['Wild Boar', 6, 5], ['Bristle Beast', 5, 7], ['Hill Giant', 9, 11], ['Harrun', 6, 7], ['Goblin', 6, 6]];
const OUT192 = ['100', '130'];
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Roll two dice against your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'you succeed' : 'you fail'}.`); return ok ? s.y : s.n; },
  skLt(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t < num(c.sk); h.rec(s.q || 'Roll two dice: less than your Skill', r, 6, 0, ok ? 'Success' : 'Failure');
    h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'less, you succeed' : 'not less, you fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:999, btn:'Turn to it', simAns:(s.need && !F0(c)[s.need]) ? 1 : (a || 1)}, fT('pz2', s, [String(a)].concat(typeof s.fail === 'number' ? [String(s.fail)] : []))]; },
  pz2(c, s, h){ const F = F0(c), v = num(F.pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `${v} is not the right number.`); return A(s.fail); },
  /* scores */
  lkInit(c, s, h){ c.lkI = num(c.lkI) + num(s.n); h.say(c, `Initial Luck +${s.n}: ${c.lkI}.`); return []; },
  lkFull(c, s, h){ c.lk = num(c.lkI); h.say(c, `Luck restored to ${c.lk}.`); return []; },
  stInit(c, s, h){ c.st = Math.max(num(c.st), num(c.stI)); h.say(c, `Stamina restored to ${c.st}.`); return []; },
  crown307(c, s, h){ c.lk = Math.max(num(c.lk), num(c.lkI)); c.sk = Math.max(num(c.sk), num(c.skI)); h.say(c, `Luck ${c.lk}, Skill ${c.sk}: back to their Initial levels.`); return []; },
  boots104(c, s, h){ if(hasI(c, 'Pair of old boots')){ H2.drop(c, 'Pair of old boots'); h.say(c, 'Your shoes rot away; you put on the old boots.'); return []; } c.skI = num(c.skI) - 1; c.sk = num(c.sk) - 1; h.say(c, `Your shoes rot away: Skill −1 for the rest of the adventure (${c.sk}).`); return []; },
  cut148(c, s, h){ const F = F0(c); if(!F.arionCut){ F.arionCut = 1; c.sk = num(c.sk) - 1; h.say(c, `A cut hand: Skill −1 until you leave Arion (${c.sk}).`); } return []; },
  arion200(c, s, h){ const F = F0(c); if(F.arionCut){ delete F.arionCut; c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Out of Arion: your hand has healed (Skill ${c.sk}).`); } return []; },
  dark326(c, s, h){ const F = F0(c); if(hasI(c, 'Lamp') || (hasI(c, 'Tinderbox') && hasI(c, 'Sallow-seed oil'))){ h.say(c, 'You have light.'); return []; } if(!F.dark){ F.dark = 1; c.sk = num(c.sk) - 1; h.say(c, `In pitch-blackness: Skill −1 until you are in a well-lit place (${c.sk}).`); } return []; },
  lit(c, s, h){ const F = F0(c); if(F.dark){ delete F.dark; c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `A well-lit place: Skill ${c.sk}.`); } return []; },
  /* the throwing-knife at the ford */
  knife(c, s, h){ if(!hasI(c, 'Throwing-knife')) return []; return [ch('Use your throwing-knife before the fight? (You will not get it back.)', ['Throw it: −4 to the Granochin’s Stamina', [drop('Throwing-knife'), flag('knife', 'st')]], ['Throw it: −1 to the Granochin’s Skill', [drop('Throwing-knife'), flag('knife', 'sk')]], ['Keep it', []])]; },
  /* rolls against Stamina */
  r3st(c, s, h){ const t = num(F0(c).r3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  r3lt(c, s, h){ const t = num(F0(c).r3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t < num(c.st) ? s.y : s.n); },
  r4st(c, s, h){ const t = num(F0(c).r4); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  roll351(c, s, h){ const three = rulOf2(c, 'r351') === 'a'; return [dz('r351', three ? '3d6' : '2d6', `Run for the farmhouse: roll ${three ? 'three' : 'two'} dice against your Stamina`), fT('roll351b', {}, [])]; },
  roll351b(c, s, h){ const t = num(F0(c).r351); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return t <= num(c.st) ? [] : [end('dead', 'The skeletons catch you in the open and tear you to pieces.')]; },
  ropes37(c, s, h){ const F = F0(c), a = num(F.r1), b = num(F.r2); return [to([a, b].some(x => x === 1 || x === 6) ? 101 : 256)]; },
  wheel28(c, s, h){ const n = num(F0(c).wh); c.gold = num(c.gold) + n; h.say(c, `You win ${n} Gold Pieces: ${c.gold}.`); return [to(n >= 5 ? 329 : 388)]; },
  wolf235(c, s, h){ const e = Math.floor(num(c.prov) / 2); c.prov = num(c.prov) - e; h.say(c, `The wolf has eaten ${e} meal${e === 1 ? '' : 's'}: Provisions ${c.prov}.`); return []; },
  meal287(c, s, h){ if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; h.say(c, `You eat a meal (no Stamina): Provisions ${c.prov}.`); } else h.say(c, 'You have no Provisions to eat.'); return []; },
  burn282(c, s, h){ const L = ['Antique gilded arrow', 'Thread', 'Tinderbox', 'Sallow-seed oil'].filter(x => hasI(c, x)); L.forEach(x => H2.drop(c, x)); if(num(c.prov) > 0) c.prov = num(c.prov) - 1; h.say(c, `The fireball destroys ${L.length ? L.join(', ') + ' and ' : ''}a meal of Provisions.`); return []; },
  iron228(c, s, h){ if(hasI(c, 'Helmet (A)')){ H2.drop(c, 'Helmet (A)'); h.say(c, hasI(c, 'Helmet (A)') ? 'The Iron-eater consumes your helmet; you put on your spare.' : 'The Iron-eater consumes your helmet.'); } return []; },
  rebribe(c, s, h){ const n = num(F0(c).bribed); if(n){ c.gold = num(c.gold) + n + 1; h.say(c, `You take back the ${n} Gold Pieces you paid him, plus 1: ${c.gold}.`); } return []; },
  money378(c, s, h){ const n = num(c.gold); c.gold = 0; h.say(c, `You empty out ${n} Gold Pieces.`); return [to(n > 10 ? 248 : 143)]; },
  baron72(c, s, h){ if(num(F0(c).bw) === 1){ F0(c).prov3 = 1; h.say(c, 'The poison weakens you: from now on a meal restores only 3 Stamina.'); } return []; },
  /* counting visits */
  been(c, s, h){ const F = F0(c), k = 'n' + s.s, n = num(F[k]); F[k] = n + 1; return [to(n >= 1 ? s.y : s.n)]; },
  visit365(c, s, h){ const F = F0(c), n = num(F.n365); F.n365 = n + 1; if(n >= 2) return [to(288)]; return [ch('Are you walking in circles?', ['Turn to 55', [to(55)]], ['Turn to 342', [to(342)]], ['Turn to 76', [to(76)]])]; },
  /* six jumps */
  six(c, s, h){ if(s.dir && !s.d) return [ch('Count your jumps from 1 up to 6, or down from 6 to 1?', ['From 1 up to 6', [fn('six', Object.assign({}, s, {d:'up'}))]], ['From 6 down to 1', [fn('six', Object.assign({}, s, {d:'down'}))]])]; F0(c).sixI = 0; return [fn('six2', Object.assign({}, s, {d:s.d || 'up'}))]; },
  six2(c, s, h){ const F = F0(c), i = num(F.sixI) + 1; if(i > 6) return [to(s.done)]; F.sixI = i; const want = s.d === 'down' ? 7 - i : i; return [dz('sx', '1d6', `${s.what === 'hut' ? 'Hut' : 'Tussock'} ${i} of 6: roll one die (a ${want} and you are ${s.what === 'hut' ? 'discovered' : 'in the water'})`), fT('six3', Object.assign({}, s, {want}), [String(s.fail), String(s.done)])]; },
  six3(c, s, h){ const r = num(F0(c).sx); if(r === s.want){ h.say(c, `A ${r}!`); return [to(s.fail)]; } return [fn('six2', s)]; },
  plat269(c, s, h){ F0(c).plI = 0; return [fn('plat2')]; },
  plat2(c, s, h){ const F = F0(c), i = num(F.plI) + 1; if(i > 4) return [to(159)]; F.plI = i; const need = [5, 4, 3, 2][i - 1]; return [dz('pl', '1d6', `Platform ${i} of 4: roll one die (1–${need} to make the jump)`), fT('plat3', {need, i}, ['159', '220', '169'])]; },
  plat3(c, s, h){ const r = num(F0(c).pl); if(r <= s.need) return [fn('plat2')];
    const loss = [2, 4, 4, 2][s.i - 1], west = s.i >= 3; h.say(c, `You fall off platform ${s.i}.`); const o = [st(-loss, 'the poisonous water'), iff('st<=0', end('dead', 'The poisonous river kills you.'), [])];
    if(west) return o.concat([to(159)]); return o.concat([ch('Back on the eastern bank.', ['Try again', [fn('plat269')]], ['Give up and head south', [to(220)]], ['Investigate the grey-green cloud', [to(169)]])]); },
  /* the lava cavern */
  lava199(c, s, h){ const F = F0(c), t = num(F.l1) + num(F.l2) + num(F.l3); h.say(c, `Your rolls: ${F.l1}, ${F.l2}, ${F.l3} (total ${t}).`); return [to(t <= 9 ? 22 : 252)]; },
  second252(c, s, h){ const v = num(F0(c).l2); h.say(c, `Your second die was ${v}.`); return [to(v <= 5 ? 215 : 151)]; },
  third215(c, s, h){ const v = num(F0(c).l3); h.say(c, `Your third die was ${v}.`); return [to(v <= 4 ? 15 : 324)]; },
  /* the fire in the Baron’s house */
  fire192(c, s, h){ F0(c).fireN = 0; return []; },
  secIn(c, s, h){ const F = F0(c), k = String(s.n); if(F.fireN != null && k !== '192'){ if(OUT192.includes(k)){ delete F.fireN; return []; } F.fireN = num(F.fireN) + 1; if(F.fireN > 7){ delete F.fireN; return [end('dead', 'You are still in the blazing house: you are roasted alive.')]; } h.say(c, `The fire: section ${F.fireN} of 7.`); } return []; },
  /* the Hopeless Hills */
  hill288(c, s, h){ const r = num(F0(c)[s.k]) || 1, x = HILLS[r - 1]; h.say(c, `${r}: a ${x[0]}.`); return [fight0(foe(x[0], x[1], x[2]), {win:[]})]; },
  /* the market */
  shop150(c, s, h){ const F = F0(c), o = []; F.bought = F.bought || {};
    for(const [n, its] of SHOP) if(num(c.gold) >= 2 && !F.bought[n]) o.push([`${n} (2 Gold Pieces)`, [gold(-2), ...(its.length ? [item(...its)] : [prov(2)]), fn('shopMark', {n}), fn('shop150')]]);
    o.push(['Finish shopping', []]); return [ch(`The market stalls: each article costs 2 Gold Pieces. Gold ${num(c.gold)}.`, ...o)]; },
  shopMark(c, s, h){ F0(c).bought[s.n] = 1; return []; },
  /* fight hooks */
  dbl206(c, st, f, h){ if(f.yd && f.yd.length === 2 && f.yd[0] === f.yd[1] && f.as && f.as.rnd === f.rnd){ h.say(c, 'A double: you cut through the scythe’s handle.'); return [flag('gardener'), to(366)]; } return null; },
  semerle(c, st, f, r, h){ const x = f.foes[0]; if(!r){ if(f.last && f.last.t === 'hit' && x.st > 0) return {label:'The Semerle’s tail: roll one die (5–6 strikes you)', n:1}; return null; } if(r[0] >= 5){ h.chg(c, 'st', -2, {why:'the Semerle’s tail'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  even273(c, st, f, r, h){ if(f.rnd % 2 === 0 && f.foes.some(x => x.st > 0)){ h.chg(c, 'st', -1, {why:'the pack (an even-numbered round)'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  bh220(c, st, f, r, h){ if(!r) return {label:'You lost the round: roll one extra die (1, turn to 45; 6, turn to 259)', n:1}; if(r[0] === 1) return {end:[to(45)]}; if(r[0] === 6){ h.say(c, 'You stumble into the gorse bushes (259).'); h.chg(c, 'st', -1, {why:'the gorse bushes'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  baronW(c, st, f, r, h){ F0(c).bw = num(F0(c).bw) + 1; return null; },
  loss361(c, st, f, r, h){ const F = F0(c); F.l361 = num(F.l361) + num(f.pend && f.pend.d); if(F.l361 >= 4 && !F.l361done){ F.l361done = 1; F.k361 = f.foes.map(x => x.st); return {end:[to(43)]}; } return null; }
};
const book0 = {id:'ff:55', sys:'ff', title:'Deathmoor', series:'Fighting Fantasy', start:'start', S, fn:fnx,
  rulings:[{k:'r351', q:'Section 351 begins “If the total rolled is less than, or equal to, your current Stamina” without saying how many dice to roll.', why:'The book’s other races against Stamina use three or four dice.', a:'Roll three dice', b:'Roll two dice'}],
  kit:['Sword', 'Leather Armor', 'Backpack', 'Scarlet pearl'], potDoses:1,
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Roll two dice against your Skill', 2, ''], skLt:(c, st) => [st.q || 'Roll two dice: less than your Skill', 2, '']},
  kitText:'A sword and leather armor, a pouch and backpack, Provisions for 10 meals, 20 Gold Pieces and 1 scarlet pearl, and one magic potion of your choice.',
  startLine:'Arion, in Khul: the princess has been kidnapped.',
  onRoll(c){ c.gold = 20; c.prov = 10; F0(c); },
  test(c, t){ const F = F0(c);
    if(t === 'medFound') return hasI(c, 'Medallion') && !!F.medPack;
    if(t === 'kit236') return ['Lodestone', 'Needle', 'Thread'].every(x => hasI(c, x));
    if(t === 'symbol') return hasI(c, 'Moon branding-iron (112)') || hasI(c, 'Sun cylinder (55)');
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec);
    if(st._init) return; st._init = 1; st._m = 0;
    if(st.fightStart === 'relSk') for(const x of f.foes) x.sk = num(c.sk) + num(st.rel);
    if(st.fightStart === 'para136' && F.para136){ delete F.para136; st._m -= 2; h.say(c, 'Paralysis in your fighting arm: −2 to your Attack Strength in this fight.'); }
    if(st.fightStart === 'inv339'){ if(F.groggy240){ delete F.groggy240; st._m -= 1; h.say(c, 'Still groggy: −1 more to your Attack Strength.'); } if(F.inv182){ delete F.inv182; f.foes[0].st -= 1; h.say(c, 'You landed on him: his Stamina is 1 less.'); } }
    if(st.fightStart === 'mo361' && F.k361){ f.foes.forEach((x, i) => { x.st = F.k361[i]; }); h.say(c, 'The Marsh Orcs have the Stamina they had before.'); }
    if(sec === '72' && F.baron257){ delete F.baron257; f.foes[0].st -= 1; h.say(c, 'The winded Baron: Stamina 1 less.'); }
    if(sec === '14' && F.knife){ const x = f.foes[0]; if(F.knife === 'st') x.st -= 4; else x.sk -= 1; delete F.knife; h.say(c, 'Your throwing-knife strikes the Granochin.'); }
    if(sec === '65' || sec === '361'){ if(F.half65 && F.k361 && !F.h65done){ F.h65done = 1; f.foes.forEach(x => { if(x.st > 0) x.st = Math.ceil(x.st / 2); }); h.say(c, 'The collapsing hut halved their Stamina.'); } }
    f._shL = 0; },
  fightWon(c, st, h){ const F = F0(c); if(String(c.g.sec) === '361'){ delete F.k361; } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk') return v + num(st._m);
    if(kind === 'foeDmg'){ if(hasI(c, 'Shield') && f){ f._shL = num(f._shL) + 1; if(f._shL % 2 === 1){ return 0; } } return v; }
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(c.prov) > 0 && num(c.st) < num(c.stI)){ const n = F.prov3 ? 3 : 4; o.push([`Eat a meal of Provisions (+${n} Stamina; ${num(c.prov)} left)`, [prov(-1), st(n, 'a meal of Provisions')]]); }
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; if(F.well) r.push(['Notes', 'WELL']); if(F.fireN != null) r.push(['The fire', `${F.fireN} of 7 sections`]); if(F.dark) r.push(['Darkness', 'Skill −1']); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(fn('secIn', {n:k}), flag('v' + k));
const T2M = {plat269:['159', '220', '169'], lava199:['22', '252'], second252:['215', '151'], third215:['15', '324'], wheel28:['329', '388'], ropes37:['101', '256'], money378:['248', '143'], visit365:['288', '55', '342', '76'], been:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'fail', 'done']){ const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(x.f === 'pz' && PZA[x.key]) o.push(String(PZA[x.key])); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff55 = book0;
})();
