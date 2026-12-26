
/* ---------- spells, items and the games ---------- */
const SPELLS = [BT, BF, GW, ESP, MS, MI, DS, SE, DM, IV, DO, HE];
const U_ = c => (c.sf.used = c.sf.used || []);
const avail = (c, s) => !U_(c).includes(s);
const magic = (c, s) => avail(c, s) && !c.sf.nomagic;
const KEEP = ['sword', 'snapped sword', 'broadsword', ORB];
const spare = c => c.inv.filter(x => !KEEP.includes(x));
const LIQ = [FLASK, 'hipflask of Kraken ink', VINEGAR, 'bottle of Kraken ink', WIND, JAR, 'alabaster jar of Kraken ink'];
const pickItem = (q, list, f, o) => ch(q, ...list.map(x => [x, [fn(f, Object.assign({x}, o || {}))]]));
const FN = {
  cast(c, st, H){ if(!U_(c).includes(st.s)) U_(c).push(st.s); H.say(c, `You cast ${st.s}: cross it off your list.`); },
  regain(c, st, H){ const i = U_(c).indexOf(st.x); if(i >= 0) U_(c).splice(i, 1); H.say(c, `${st.x} is yours again.`); },
  forget(c, st, H){ if(!U_(c).includes(st.x)) U_(c).push(st.x); H.say(c, `You lose ${st.x}.`); },
  vanish(c, st, H){ const i = c.inv.indexOf(st.x); if(i >= 0) c.inv.splice(i, 1); H.say(c, `${st.x} vanishes.`); },
  /* 15: Finger of Fate */
  fof(c){ if(!fofOK(c)) return [note('You need a spell left and an item besides your sword and the Orb to play Finger of Fate.'), ch('Finger of Fate.', ['Back to 42 to choose another game', 42], ['Continue on your way', 208])];
    return [roll('Where does the finger come to rest? One die', 1, [[1, 1, [fn('fofWand'), fn('fofAgain')]], [2, 2, [note('The Hourglass.'), to(226)]], [3, 3, [note('The Dagger.'), vig(-3, 'the Dagger'), fn('fofAgain')]], [4, 4, [fn('fofAlembic'), fn('fofAgain')]], [5, 5, [note('The Staff.'), vig(3, 'the Staff'), fn('fofAgain')]], [6, 6, [fn('fofKnap'), fn('fofAgain')]]])]; },
  fofWand(c, st, H){ const u = U_(c).slice(); if(!u.length){ H.say(c, 'The Wand: you have used no spells, so nothing happens.'); return; } return [pickItem('The Wand: regain which spell?', u, 'regain')]; },
  fofAlembic(c){ const a = SPELLS.filter(s => avail(c, s)); if(!a.length) return; return [pickItem('The Alembic: lose which spell?', a, 'forget')]; },
  fofKnap(c){ const a = spare(c); if(!a.length) return; return [pickItem('The Knapsack: which item vanishes?', a, 'vanish')]; },
  fofAgain(c){ return [ch('Finger of Fate.', ['Play again', [fn('fof')], 'fofOK'], ['Back to 42 to choose another game', 42], ['Continue on your way', 208])]; },
  /* 77: Jacks */
  jacks(){ return [roll('Your grab between the bounces: one die', 1, [], {k:'jmax'}), fn('jacks2')]; },
  jacks2(c, st, H){ const m = H.num(c.sf.jmax); return [{t:'num', q:`How many caltrops will you grab (up to ${m}; each costs 2 VIGOR)?`, k:'jgot', min:0, max:m, btn:'Grab them'}, fn('jacks3')]; },
  jacks3(c, st, H){ const n = Math.max(0, Math.min(H.num(c.sf.jgot), H.num(c.sf.jmax))); c.sf.jgot = n; if(n) H.chg(c, 'vig', -2 * n, {why:'the poisoned caltrops'}); if(H.num(c.vig) <= 0) return [die('The poison on the caltrops kills you.')];
    return [roll('The Gloomvile\u2019s grab: one die', 1, [], {k:'jopp'}), fn('jacks4')]; },
  jacks4(c, st, H){ const a = H.num(c.sf.jgot), b = H.num(c.sf.jopp); H.say(c, `You have ${a} caltrops; the Gloomvile has ${b}.`); return [to(b > a ? 267 : a > b ? 118 : 159)]; },
  /* 82: Kraken ink */
  ink(c){ const b = c.inv.filter(x => LIQ.includes(x) || x === 'empty hipflask'); if(!b.length) return; return [ch('Collect some of the Kraken\u2019s ink?', ...b.map(x => [`In the ${x.replace(/ of .*$/, '')}`, [fn('inkIn', {x})]]), ['Leave it', []])]; },
  inkIn(c, st, H){ const i = c.inv.indexOf(st.x); if(i < 0) return; const n = /hipflask/.test(st.x) ? 'hipflask of Kraken ink' : /bottle/.test(st.x) ? 'bottle of Kraken ink' : 'alabaster jar of Kraken ink'; c.inv[i] = n; H.say(c, `Your ${st.x} now holds Kraken ink.`); },
  /* 87: the swim: every item but the sword, the Orb and the Glove may be lost */
  swim(c){ const L_ = c.inv.filter(x => !KEEP.includes(x) && x !== GLOVE); if(!L_.length) return; return L_.map(x => roll(`Your ${x}: one die (1 to 4 and it is lost)`, 1, [[1, 4, [drop(x)]], [5, 6, [note(`You still have the ${x}.`)]]])); },
  /* 89: the malignant ghost's fright */
  fright(c, st, H){ const h = Math.floor(H.num(c.vig) / 2); return [roll('The ghost\u2019s fright attack: two dice, doubled, against your VIGOR', 2, [[2, Math.max(1, h), [to(242)]], [h + 1, 12, DEATH('The terrible scare stops your heart.')]], {hint:`You survive if the dice show ${h} or less (twice that is ${2 * h}, within your VIGOR of ${H.num(c.vig)}).`})]; },
  /* 161, 286, 261: Chu's shell trick */
  wager(c){ return [pickItem('Stake which item?', spare(c), 'stake')]; },
  stake(c, st, H){ c.sf.stake = st.x; H.say(c, `You stake the ${st.x}.`); },
  loseWager(c, st, H){ const i = c.inv.indexOf(c.sf.stake); if(i >= 0){ c.inv.splice(i, 1); H.say(c, `Chu keeps your ${c.sf.stake}.`); } delete c.sf.stake; },
  wonShip(c, st, H){ c.inv.push('ship in a bottle'); H.say(c, 'You take: ship in a bottle.'); delete c.sf.stake; },
  /* 162: wash the blood from your boots */
  wash(c){ const L_ = c.inv.filter(x => LIQ.includes(x)); return [pickItem('Wash your boots with which liquid?', L_, 'washWith')]; },
  washWith(c, st, H){ const i = c.inv.indexOf(st.x); if(i < 0) return; if(/hipflask/.test(st.x)) c.inv[i] = 'empty hipflask'; else c.inv.splice(i, 1); H.say(c, `You wash your boots with the ${st.x}.`); },
  /* 149: the sword snaps; 160: a broadsword in its place */
  snap(c, st, H){ const i = c.inv.indexOf('sword'); if(i >= 0){ c.inv[i] = 'snapped sword'; c.wield = 'snapped sword'; } H.say(c, 'Your sword snaps: 1 off every combat roll from now on.'); },
  abandon(c, st, H){ for(const w of ['sword', 'snapped sword']){ const i = c.inv.indexOf(w); if(i >= 0) c.inv.splice(i, 1); } c.inv.push('broadsword'); c.wield = 'broadsword'; H.say(c, 'You take a broadsword: 1 off every combat roll.'); },
  loseGold(c, st, H){ H.say(c, `You drop all ${H.num(c.gold)} of your Gold Pieces.`); c.gold = 0; },
  /* 226: flung back to the start */
  reset(c, st, H){ c.vig = c.vigN; c.agi = c.agiN; c.psi = c.psiN; c.inv = ['sword', ORB, FLASK]; c.wield = 'sword'; c.gold = 10; c.sf.used = []; for(const k of ['glove', 'nomagic', 'guards', 'kap5', 'kap309', 'lich', 'kraken', 'devil', 'stake']) delete c.sf[k];
    H.say(c, 'Back at the gates of Thalios: normal scores, your sword, the Orb, your flask, 10 Gold Pieces and all your spells.'); },
  /* 235: Mix-Up */
  mixup(c){ const opts = ['agi', 'psi'].filter(k => mxMax(c, k) >= 1);
    if(!opts.length) return [note('You cannot stake any points within the limits of 3 and 10.'), ch('Mix-Up.', ['Back to 42 to choose another game', 42], ['Continue on your way', 208])];
    return [ch('Stake points of which?', ...opts.map(k => [k === 'agi' ? 'AGILITY (won points go to PSI)' : 'PSI (won points go to AGILITY)', [fn('mx1', {k})]]))]; },
  mx1(c, st){ c.sf.mxk = st.k; const m = mxMax(c, st.k); return [{t:'num', q:`How many points will you stake (1 to ${m})?`, k:'mxs', min:1, max:m, btn:'Stake them'}, {t:'num', q:'Guess a number from 2 to 12', k:'mxg', min:2, max:12, btn:'Guess'}, roll('Two dice', 2, [], {k:'mxr'}), fn('mx2')]; },
  mx2(c, st, H){ const k = c.sf.mxk, o = k === 'agi' ? 'psi' : 'agi', n = Math.max(1, Math.min(H.num(c.sf.mxs), mxMax(c, k))), g = H.num(c.sf.mxg), r = H.num(c.sf.mxr), N = {agi:'AGILITY', psi:'PSI'};
    if(r === g){ c[k] = H.num(c[k]) - n; c[o] = H.num(c[o]) + n; if(c[o] > H.num(c[o + 'N'])) c[o + 'N'] = c[o]; H.say(c, `You guessed it: ${n} points move from ${N[k]} to ${N[o]} (${N[k]} ${c[k]}, ${N[o]} ${c[o]}).`); }
    else if(Math.abs(r - g) === 1) H.say(c, 'One out: nothing is gained or lost.');
    else { c[k] = H.num(c[k]) - n; H.say(c, `You lose the ${n} points of ${N[k]} you staked (${c[k]}).`); }
    return [ch('Mix-Up.', ['Play another game of Mix-Up', [fn('mixup')]], ['Back to 42 to choose another game', 42], ['Continue on your way', 208])]; },
  /* 267: an item for another game */
  payItem(c){ return [pickItem('Hand over which item?', spare(c), 'vanish')]; },
  /* 301: unseen hands take two items */
  lose2(c){ const a = spare(c); if(a.length <= 2) return a.map(x => fn('vanish', {x})); return [pickItem('Unseen hands take an item: which?', a, 'vanish'), fn('lose1')]; },
  lose1(c){ return [pickItem('And a second item: which?', spare(c), 'vanish')]; },
  orbBack(c, st, H){ if(!c.inv.includes(ORB)){ c.inv.push(ORB); H.say(c, 'You take back the Orb of Illumination.'); } }
};
const mxMax = (c, k) => { const o = k === 'agi' ? 'psi' : 'agi'; return Math.min(+c[k] - 3, 10 - +c[o]); };
const fofOK = c => SPELLS.some(s => avail(c, s)) && spare(c).length > 0;
const book = {id:'gd:4', sys:'gd', title:'The Eye of the Dragon', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Sunset at the gates of Thalios, on the tidal flats.',
  kit:['sword', ORB, FLASK], gold:10,
  pregens:[{name:'Ragnor Runesword', vig:30, agi:7, psi:7}, {name:'Helgrim the Warlock', vig:27, agi:6, psi:9}, {name:'Sir Voodoo', vig:29, agi:8, psi:6}, {name:'Morgan le Fay', vig:28, agi:7, psi:8}],
  test(c, t){ let m;
    if((m = t.match(/^spell:(.+)$/))) return avail(c, m[1]);
    if(t === 'canWager' || t === 'hasSpare') return spare(c).length > 0;
    if(t === 'hasLiquid') return c.inv.some(x => LIQ.includes(x));
    if(t === 'fofOK') return fofOK(c);
    return undefined; },
  /* the weapon in hand: a snapped sword or the broadsword takes 1 off; the Glove adds 1; bare hands or the spine only the Glove */
  smod(c){ const st = c.g && c.g.q[0], g = c.sf.glove && c.inv.includes(GLOVE) ? 1 : 0; if(st && st.t === 'fight' && st.weapon) return g;
    const w = c.inv.includes('sword') ? 'sword' : c.inv.includes('snapped sword') ? 'snapped sword' : c.inv.includes('broadsword') ? 'broadsword' : null; return g + (w === 'sword' ? 0 : w ? -1 : 0); },
  dbl6(c){ return !!(c.sf.glove && c.inv.includes(GLOVE)); },
  hitPend(c, st, f, n, afterShield){ return {sh:!afterShield && c.inv.includes('shield'), ask:magic(c, IV) && H_num(c.vig) - n <= 0}; },
  acts(c, where, st, f){ if(c.sf.nomagic) return [];
    const L_ = [];
    if(where === 'fight'){ if(f && f.rnd === 0 && magic(c, DM)) L_.push({id:'dm', label:'Cast Dagger of the Mind', hint:'2 off your foe\u2019s VIGOR before the first roll'});
      if(f && f.undo && magic(c, IV)) L_.push({id:'ivu', label:'Cast Invulnerability', hint:`undo the ${f.undo.n} VIGOR you just lost`}); }
    if(where === 'pend' && magic(c, IV)) L_.push({id:'iv', label:'Cast Invulnerability', hint:'take no wound this round'});
    if(where === 'test' && st && st.k === 'agi' && magic(c, DO)) L_.push({id:'do', label:'Cast Dodge', hint:'succeed without rolling'});
    if(where === 'flee'){ if(magic(c, DO)) L_.push({id:'do', label:'Cast Dodge', hint:'no parting blow'}); if(magic(c, IV)) L_.push({id:'iv', label:'Cast Invulnerability', hint:'no parting blow'}); }
    return L_; },
  act(c, where, id, st, f, H){ const s = {dm:DM, ivu:IV, iv:IV, do:DO}[id]; if(!s) return; FN.cast(c, {s}, H);
    if(id === 'dm') return {pick:2, tot:'Dagger of the Mind'};
    if(id === 'ivu'){ H.chg(c, 'vig', f.undo.n, {why:'Invulnerability'}); if(f.undo.psi) H.chg(c, 'psi', f.undo.psi, {why:'Invulnerability'}); f.undo = null; return 'undone'; }
    if(id === 'iv') return where === 'flee' ? 'dodge' : 'cancel';
    if(id === 'do') return where === 'flee' ? 'dodge' : 'pass'; },
  uses:[{label:'Cast Healing (+15 VIGOR)', ok:c => magic(c, HE) && +c.vig < +c.vigN, run:(c, H) => { FN.cast(c, {s:HE}, H); H.chg(c, 'vig', 15, {why:'Healing'}); }}],
  rulings:[],
  simPool:[TICKET, WRIST, REINS, JAR, FORK, FIG, HARP, WIND, GAUNT, APPLE, VINEGAR, GLOVE, 'shield', SPINE, PEG, SNUFF, POM, 'ship in a bottle', 'sheet of silky white fabric', 'empty hipflask'],
  pdfPage(sec, np){ const n = PG[String(sec)] || 11; return Math.min(np || 999, n); }
};
const H_num = x => +x || 0;
window.BOOKS.gd4 = book;
})();
