const hasI = (c, n) => inv(c).includes(n);
const HELM = 'Royal Helmet';
let CUR = null;
const RULINGS = [
  ['Eating in the cold', 'From 39 or 67 (a rotted flask) or 227 (the cold), each meal of Provisions restores 3 Stamina instead of 4. A new flask at 132 ends the rotted-flask penalty; the cold does not end.'],
  ['The Horn of Hever', 'Once you hold the Horn, the guide sounds it in every fight: your opponent\u2019s Skill is 1 lower, except where the book says it has no power (the Ice Hulk, the Giant Bloodhawk, the Alligator).'],
  ['Magic weapons', 'The rules allow only one Skill bonus from a magic weapon at a time: the Wight\u2019s sword and the magical bow do not add up.'],
  ['The Tiger hunt (240)', 'Eight turns, each a roll for your hounds and then a roll for the Tiger. \u201cCloser\u201d means fewer king\u2019s moves from the Tiger; your hounds stay put if a move would take them off the map. The pit at C9 counts where a move ends.'],
  ['The Mordidas (375)', 'They take turns to attack you. The guide fights them one after the other, which gives each the same chance to wound you.'],
  ['Tentacles at 330', 'Two tentacles attack at once: pick the first remaining one as your target; the guide lets only the first two hurt you.']
];
const GRID = {cols:'ABCDEFGH', rows:12};
const sq = (x, y) => GRID.cols[x] + (y + 1);
const cheb = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
const SHOP = [['Potion of Luck', 3], ['Potion of Healing', 5], ['Cloak of Temporary Invisibility', 10], ['Antifreeze Potion', 5], ['Boots of Agility', 6]];
const fnx = {
  riddle(c, s, h){ return [{t:'num', q:s.q, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok, bad:s.bad})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [note('That paragraph would not make sense: the book sends you to ' + s.bad + '.'), to(s.bad)]; },
  stDie(c, s, h){ return [stDieS(s.why, s.plus)]; },
  noProv(c, s, h){ return num(c.prov) ? [prov(-num(c.prov))] : []; },
  tied(c, s, h){ return [flag('tied')]; },
  foeDie(c, s, h){ return [{t:'dice', d:'1d6', k:'fd', q:'Roll one die: the Nandibear starts that many Stamina down'}]; },
  alchemist(c, s, h){ const F = F0(c), back = F.alch || 236; const o = SHOP.filter(([n, p]) => num(c.gold) >= p && !(n === 'Cloak of Temporary Invisibility' && hasI(c, n)) && !(n === 'Boots of Agility' && hasI(c, n)))
      .map(([n, p]) => [`Buy the ${n} (${p} Gold Pieces)`, [pay(p), item(n), fn('alchemist')]]);
    return [ch(`Canches\u2019 wares. You have ${num(c.gold)} Gold Pieces.`, ...o, ['That is all: go back to ' + back, [to(back)]])]; },
  ateQ(c, s, h){ return [ch(`Have you stopped to eat Provisions during ${s.why}?`, ['Yes', []], ['No', [st(-(s.n || 2), 'going without food')]])]; },
  bonus(c, s, h){ const F = F0(c); if(F.wb){ h.say(c, 'Only one magic weapon bonus counts at a time.'); return [item(s.item)]; } F.wb = 1; return [item(s.item), {t:'sk', n:1, over:true, why:s.why}]; },
  brands(c, s, h){ const N = ['First', 'Second', 'Third', 'Fourth', 'Fifth']; let next = [to(346)];
    for(let i = 4; i >= 0; i--) next = [{t:'dice', d:'1d6', k:'br', q:`Reach for a flaming brand before the ${N[i].toLowerCase()} tentacle: roll one die`}, fn('brand2'), fight(foe(N[i] + ' Tentacle', 6, 6), {brand:true, flee:{to:361}, win:next, note:'With a burning brand (5 or 6) you inflict 3 Stamina each round you win.'})];
    return next; },
  brand2(c, s, h){ const F = F0(c), r = num(F.br); F.brand = r >= 5; if(r <= 2) return [st(-1, 'burning yourself on the brand')]; h.say(c, r <= 4 ? 'The brand sputters out.' : 'A securely flaming brand.'); return []; },
  fists(c, s, h){ F0(c).fh = 0; return [{t:'dice', d:'1d6', k:'fs', q:'Fisticuffs: roll one die (1\u20132 they hit you, 5\u20136 you land a blow)'}, fn('fists2')]; },
  fists2(c, s, h){ const F = F0(c), r = num(F.fs); const out = [];
    if(r <= 2) out.push(st(-1, 'a villager\u2019s fist')); else if(r >= 5){ F.fh = num(F.fh) + 1; h.say(c, `You land a blow (${F.fh} of 3).`); } else h.say(c, 'You dodge their blows, they block yours.');
    if(num(F.fh) >= 3) return out.concat([note('The villagers run away.'), to(78)]);
    return out.concat([{t:'dice', d:'1d6', k:'fs', q:`Fisticuffs: roll again (${num(F.fh)} of 3 blows landed)`}, fn('fists2')]); },
  getHelmet(c, s, h){ return hasI(c, HELM) ? [] : [item(HELM)]; },
  loseHelmet(c, s, h){ return hasI(c, HELM) ? [drop(HELM), note('Your helmet is lost.')] : []; },
  hoard(c, s, h){ const got = s.got || [], all = [['A plain brass ear-ring', [item('Brass Ear-ring')]], ['A Snattacat\u2019s engraved tusk', [item('Snattacat\u2019s Tusk')]], ['A leather pouch, tied shut', [item('Leather Pouch')]], ['5 Gold Pieces', [gold(5)]], ['A stone statuette of a goddess', [item('Statuette')]], ['An empty water-flask', [item('Water-flask'), unflag('badFlask')]]];
    if(got.length >= 3) return [note('You have taken three things.'), to(141)];
    const o = all.filter(([n]) => !got.includes(n)).map(([n, st]) => [n, st.concat([fn('hoard', {got:got.concat([n])})])]);
    return [ch(`Grab three things (${got.length} taken).`, ...o, ['Take nothing more and go east', [to(141)]])]; },
  hounds(c, s, h){ return [{t:'dice', d:'1d6', k:'hd', q:'Your hounds injure the Tiger: roll one die for its Stamina loss (5 or 6 also costs it 1 Skill)'}]; },
  loseOne(c, s, h){ const o = inv(c).filter(x => x !== HELM).map(x => [x, [drop(x)]]); if(num(c.prov)) o.unshift(['One meal of Provisions', [prov(-1)]]); return o.length ? [ch('In the fall you lost one thing from your pack: cross it off.', ...o)] : []; },
  loseProvDie(c, s, h){ return [{t:'dice', d:'1d6', k:'pd', q:'Roll one die: that many meals of Provisions are lost'}, fn('loseProv2')]; },
  loseProv2(c, s, h){ const n = Math.min(num(c.prov), num(F0(c).pd)); return n ? [prov(-n)] : [note('You had no Provisions to lose.')]; },
  rabid2(c, s, h){ const F = F0(c); if(!F.rabid) return []; delete F.rabid; return [st(-2, 'cutting out the rabid Mordida\u2019s poison')]; },
  rocks(c, s, h){ const out = []; for(let i = 0; i < s.n; i++) out.push({t:'dice', d:'1d6', k:'rk', q:`Rock ${i + 1} of ${s.n}: roll one die`}, fn('rock2', {die:s.die, helm:s.helm})); return out.concat([to(s.ok)]); },
  rock2(c, s, h){ const r = num(F0(c).rk); if(s.die && r === s.die) return [end('dead', 'You fall in and are swept over the falls.')]; if(r === s.helm) return [note(s.die ? 'You slip but cling on.' : 'You fall in; your rope holds and you haul yourself back.'), fn('loseHelmet')]; return []; },
  tiger(c, s, h){ const F = F0(c); F.hx = [4, 11]; F.tx = [4, 3]; F.tt = 0; return [note('You and your hounds enter the forest at E12; the Tiger lies in its lair at E4.'), fn('tigerH')]; },
  tigerH(c, s, h){ const F = F0(c); F.tt = num(F.tt) + 1; if(F.tt > 8) return [note('Eight turns gone: the Tiger has escaped.'), to(177)];
    return [{t:'dice', d:'1d6', k:'hr', q:`Turn ${F.tt} of 8: roll for your hounds (at ${sq(...F.hx)}; the Tiger is at ${sq(...F.tx)})`}, fn('tigerH2')]; },
  tigerH2(c, s, h){ const F = F0(c), r = num(F.hr), [x, y] = F.hx; const ok = (a, b) => a >= 0 && a < 8 && b >= 0 && b < 12;
    const mv = (dx, dy) => { const nx = x + dx, ny = y + dy; if(ok(nx, ny)) F.hx = [nx, ny]; else h.say(c, 'The hounds stay at the edge of the map.'); return [fn('tigerAfterH')]; };
    if(r === 2) return mv(1, 0); if(r === 3) return mv(0, -2); if(r === 5) return mv(-1, 0); if(r === 6){ h.say(c, 'The hounds lose the scent.'); return [fn('tigerAfterH')]; }
    const steps = r === 1 ? 1 : 2; let opts = [[x, y]];
    for(let k = 0; k < steps; k++){ const nx = []; for(const p of opts) for(let dx = -1; dx <= 1; dx++) for(let dy = -1; dy <= 1; dy++){ const q = [p[0] + dx, p[1] + dy]; if((dx || dy) && ok(...q) && cheb(q, F.tx) < cheb(p, F.tx) && !nx.some(z => z[0] === q[0] && z[1] === q[1])) nx.push(q); } opts = nx.length ? nx : opts; }
    if(opts.length === 1){ F.hx = opts[0]; return [fn('tigerAfterH')]; }
    return [ch(`Your hounds move ${steps === 1 ? 'one square' : 'two squares'} closer: where to?`, ...opts.map(p => [sq(...p) + (p[0] === 2 && p[1] === 8 ? ' (the pit at C9)' : ''), [fn('tigerSet', {p})]]))]; },
  tigerSet(c, s, h){ F0(c).hx = s.p; return [fn('tigerAfterH')]; },
  tigerAfterH(c, s, h){ const F = F0(c); h.say(c, `Your hounds are at ${sq(...F.hx)}.`); if(F.hx[0] === 2 && F.hx[1] === 8) return [to(262)]; if(cheb(F.hx, F.tx) <= 1) return [note('Your hounds have cornered the Tiger.'), to(371)];
    return [{t:'dice', d:'1d6', k:'tr', q:'Now roll for the Tiger'}, fn('tigerT')]; },
  tigerT(c, s, h){ const F = F0(c), r = num(F.tr), [x, y] = F.tx; const d = {1:[0, 1], 2:[0, -1], 3:[-1, 0], 4:[1, 0], 5:[0, 0], 6:[0, -1]}[r]; const nx = x + d[0], ny = y + d[1];
    if(nx < 0 || nx > 7 || ny < 0 || ny > 11) return [note('The Tiger moves off the map: it has escaped.'), to(177)];
    F.tx = [nx, ny]; h.say(c, r === 5 ? 'The Tiger stops to investigate a tree.' : `The Tiger moves to ${sq(nx, ny)}.`);
    if(cheb(F.hx, F.tx) <= 1) return [note('The Tiger has come within reach of your hounds.'), to(371)]; return [fn('tigerH')]; },
  provFull(c, s, h){ const n = 10 - num(c.prov); return n > 0 ? [prov(n)] : []; },
  /* fight hooks */
  orc5(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && f.rnd >= 5){ F0(c).k_orc = x.st; return [to(129)]; } },
  hulk(c, st, f, h){ const F = F0(c), x = f.foes[0]; if(!F.hulk && x.st > 0 && f.last && f.last.t === 'hit'){ F.hulk = 1; F.k_hulk = x.st; return [to(392)]; } },
  chimera(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && f.last && f.last.t === 'hit'){ h.chg(c, 'st', -1, {why:'the Chimera\u2019s fiery breath'}); if(num(c.st) <= 0) return [end('dead', 'The Chimera\u2019s breath.')]; } },
  cat4(c, st, f, h){ if(f.foes[0].st <= 0 && f.rnd <= 4 && !hasI(c, 'Wildcat\u2019s Pelt')){ c.inv = inv(c).concat(['Wildcat\u2019s Pelt']); h.say(c, 'You killed it quickly: its pelt is worth keeping.'); } },
  tiger4(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && f.rnd >= 4){ F0(c).k_tiger = x.st; return [to(348)]; } },
  rabid(c, st, f, h){ if(f.last && f.last.t === 'wound' && f.last.id === f.foes[0].id) F0(c).rabid = 1; },
  snow(c, st, f, h){ f.foes.forEach(x => { x._skip = x.st < x._pst && x.st > 0; x._pst = x.st; }); }
};
const fnDice = {};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor, your royal helmet and Provisions for ten meals; choose a potion.'), to(1));
const book0 = {id:'ff:23', sys:'ff', title:'Masks of Mayhem', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:[],
  get eatAny(){ const F = CUR ? F0(CUR) : {}; return F.badFlask || F.cold ? 3 : 4; },
  prov0:10, kit:[HELM],
  kitText:'Sword, leather armor, a backpack with Provisions for ten meals, and your royal helmet. Choose one potion: Skill, Strength or Fortune.',
  startLine:'You are the ruler of Arion, sent to slay the sorceress Morgana.',
  use:{'Potion of Healing':{st:6, fight:false, x:'You drink the Potion of Healing'}, 'Potion of Luck':{fight:false, x:'You drink the Potion of Luck', fn:(c) => { c.lk = Math.max(num(c.lk), num(c.lkI)); }}},
  onEnter(c, id){ CUR = c; return []; },
  fightStart(c, st, f, h){ const F = F0(c); CUR = c;
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; }
    if(st.snow) f.foes.forEach(x => { x._pst = x.st; x._skip = false; });
    if(st.foeDie && F.fd){ f.foes[0].st -= num(F.fd); delete F.fd; }
    if(st.hounds && F.hd){ f.foes[0].st -= num(F.hd); if(num(F.hd) >= 5) f.foes[0].sk -= 1; delete F.hd; } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foe' && hasI(c, 'Horn of Hever') && !st.noHorn) v -= 1;
    if(kind === 'foeDmg' && st.snow && x && x._skip) v = 0;
    if(kind === 'foeDmg' && st.twoAtTime && f && x){ const live = f.foes.filter(y => y.st > 0); if(live.indexOf(x) >= 2) v = 0; }
    if(kind === 'dmg' && st.brand && F.brand) v = 3;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; CUR = c;
    r.push(['Helmet', hasI(c, HELM) ? 'worn' : 'lost']);
    if(F.tied) r.push(['Hands', 'tied']);
    if(num(F.tribe)) r.push(['Tribesmen with you', String(F.tribe)]);
    if(num(F.comp)) r.push(['Companions', String(F.comp)]);
    if(F.galrin && !F.galrinUsed) r.push(['Galrin', 'may be called once']);
    if(hasI(c, 'Horn of Hever')) r.push(['Horn of Hever', 'opponents \u22121 Skill']);
    if(F.cold || F.badFlask) r.push(['Meals', 'restore 3 Stamina']);
    return r; }
};
window.BOOKS.ff23 = book0;
})();
