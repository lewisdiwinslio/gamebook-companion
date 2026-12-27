
/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > (x.koAt != null ? x.koAt : 5));
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const allyList = f => f.allies || (f.allies = []);
const fighting = a => a.lp > 0;
const pickTank = (c, f, H) => { f.tank = H.test(c, 'rul:rAlly=b') ? null : (allyList(f).find(fighting) || null); };
const joinNow = (f, k) => { const i = f.queue.indexOf('you'); f.queue.splice(i >= 0 ? i + 1 : f.queue.length, 0, 'ally:' + k); };
const lastSum = f => f && f.atkD ? f.atkD.reduce((a, b) => a + b, 0) : 0;
const capOf = (c, H) => H.cap(c);
const PACK = ['Axe', 'Knife', 'Blanket', 'Lantern', 'Bandages', 'Rope', 'Cooking utensils', 'Sacks (6)', 'Container of oil', 'Saw', 'Climbing spikes', 'Tent', 'Change of clothes', 'Tinderbox', 'Change of boots', 'Waterbag', 'Food rations'];
/* the SECRET DOORS table (pages 186 and 187): what a successful search finds, by section */
const SD = {'54':[['North wall', '59']], '73':[['West wall (the table gives 122 (0))', '122']], '84':[['North wall', '96'], ['South wall', '127'], ['East wall', '143']], '88':[['West wall', '93']], '89':[['East wall', '94']], '96':[['North wall', '87']], '195':[['West wall', '211']]};
const POISONS = [['rot', 'galloping rot (3 a section, a swig of Healing Potion cures it)'], ['crabP', 'the Crab\u2019s poison (3 a section, three doses of Healing Potion cure it)'], ['needleP', 'the needle\u2019s poison (10 a section, three doses of Healing Potion cure it)'], ['lizP', 'the lizard men\u2019s poison'], ['ropeSick', 'fifty feet of rope inside you (1 a section, a Healing Potion cures it)']];
/* Section 14: deaths for the DEATHOMETER (page 185) */
const RATING = n => n <= 0 ? 'Adventurer Lord' : n <= 5 ? 'Adventurer Knight' : n <= 10 ? 'Master Adventurer' : n <= 15 ? 'Senior Adventurer' : n <= 20 ? 'Adventurer Novice' : 'Bungling Nincompoop';

const FN = {
  lossK(c, st, H){ H.chgLP(c, -num(c.sf[st.k]) * (st.mult || 1), {why:st.why}); return num(c.lp) <= 0 ? [die()] : []; },
  lossDouble(c, st, H){ const v = num(c.g.lastRoll); H.chgLP(c, -2 * v, {why:'the drop into the pit'}); return num(c.lp) <= 0 ? [die()] : []; },
  fullLP(c, st, H){ const n = capOf(c, H) - num(c.lp); if(n > 0) H.chgLP(c, n, {why:'every LIFE POINT restored'}); return []; },
  halfGold(c, st, H){ const b = num(c.gold), n = Math.floor(b / 2); c.gold = b - n; H.say(c, `You lose ${n} Gold Pieces (${c.gold} left).`); return []; },
  /* two throws, the second must be higher: a, b keys; y if higher, n if not (a tie throws again) */
  higher(c, st, H){ const a = num(c.sf[st.a]), b = num(c.sf[st.b]);
    if(a === b && st.tie === 'n'){ H.say(c, `${a} each: not higher.`); return [to(st.n)]; }
    if(a === b){ H.say(c, `${a} each: throw again.`); return [roll('Throw again: the first', st.a.startsWith('str') ? 1 : 2, [], {k:st.a, luck:false}), roll('And again: the second', st.a.startsWith('str') ? 1 : 2, [], {k:st.b, luck:false}), fn('higher', st)]; }
    if(b > a){ H.say(c, `${b} beats ${a}.`); return [to(st.y)]; } H.say(c, `${b} against ${a}: not enough.`); return [to(st.n)]; },
  /* swimming across or back: 2-4 back where you were, 5-8 you drown at 92, 9-12 you make it */
  swim(c, st, H){ return [roll('Swim: two dice. 2 to 4 and you are back where you were, 5 to 8 and you go to 92, 9 to 12 and you make it', 2, [[2, 4, [note('Round in circles: right back where you were.'), to(st.here)]], [5, 8, [fn('drown', {to:st.to})]], [9, 12, [note(st.to === '59' ? 'You get back safely, and retrace your steps.' : 'Across!'), to(st.to)]]], {luck:false})]; },
  swim76(c, st, H){ return [roll('Swim for it: two dice. 2 to 4 at 81, 5 to 8 at 92, 9 to 12 at 107', 2, [[2, 4, [to(81)]], [5, 8, [fn('drown', {to:'107'})]], [9, 12, [to(107)]]], {luck:false})]; },
  drown(c, st, H){ if(F_(c).gills){ H.say(c, 'You cannot drown: your gills see you across.'); return [to(st.to)]; } return [to(92)]; },
  needle101(c, st, H){ if(F_(c).immuneP) return [note('A poison needle, but you are immune to poison.'), to(106)]; if(F_(c).pip){ delete F_(c).pip; return [note('A poison needle: but your P.I.P. spell makes you immune to it.'), to(106)]; } return [die('The poison needle.')]; },
  needle(c, st, H){ const a = num(c.sf.nd1), b = num(c.sf.nd2);
    if(a === b){ H.say(c, `${a} each: throw again.`); return [roll('The needle-setter\u2019s cunning again: two dice', 2, [], {k:'nd1', luck:false}), roll('Your own again: two dice', 2, [], {k:'nd2', luck:false}), fn('needle')]; }
    if(b > a){ H.say(c, `${b} beats ${a}: the trap is disarmed.`); return [to(106)]; } H.say(c, `${b} against ${a}.`); return [to(116)]; },
  needlePoison(c, st, H){ const s = F_(c); if(s.pip){ delete s.pip; return [note('Your P.I.P. spell makes you immune to the needle’s poison.'), to(106)]; } s.needleP = 1;
    const o = [['Go on and take the gem, at 106', [to(106)]]];
    if(num(c.pot) >= 3) o.unshift(['Take three doses of Healing Potion now (no loss), then the gem at 106', [fn('needleCure'), to(106)]]);
    return [{t:'choose', q:'The poison: 10 LIFE POINTS each time you enter a new section.', o}]; },
  needleCure(c, st, H){ c.pot = num(c.pot) - 3; delete F_(c).needleP; H.say(c, `Three doses of Healing Potion: the poison is gone (${c.pot} left).`); return []; },
  lizmen(c, st, H){ const n = 1 + num(c.sf.lizN); return [fight(Array.from({length:n}, (_, i) => ({n:`lizard man ${i + 1}`, lp:15, hit:6, dmg:3, lizP:true})), {note:`${n} lizard men, 15 LIFE POINTS each, strike on 6, +3. A double 6 from any poisons you: 3 LIFE POINTS more every round the fight goes on.`, win:[note('Bruised and bleeding, you stagger back.'), to(47)]})]; },
  bats(c, st, H){ const n = Math.max(1, num(c.sf.batN)); return [fight(Array.from({length:n}, (_, i) => ({n:`vampire bat ${i + 1}`, lp:5, hit:4, drainBat:true})), {note:`${n} vampire bats, 5 LIFE POINTS each, strike on 4. A bat that has struck you drains 3 LIFE POINTS every round, whatever the dice, until you kill it.`, win:[note('You beat them off.'), to(75)]})]; },
  vamps144(c, st, H){ const n = Math.max(1, num(c.sf.vampN));
    if(hasC(c, 'Golden Garlic')) return [note(`${n} wandering ${n === 1 ? 'vampire' : 'vampires'}: they flee from your Golden Garlic as if from the plague.`), to(160)];
    return [fight(Array.from({length:n}, (_, i) => ({n:`wandering vampire ${i + 1}`, lp:20, hit:5, dmg:2, para12:true})), {note:`${n} wandering ${n === 1 ? 'vampire' : 'vampires'}, 20 LIFE POINTS each, fangs on 5, +2. A 12 paralyses you for three combat rounds.`, win:160})]; },
  bolts109(c, st, H){ let v = num(c.sf.bolts); if(v > 10) v = 1; H.say(c, `${v} ${v === 1 ? 'bolt' : 'bolts'}: ${v * 10} LIFE POINTS.`); H.chgLP(c, -10 * v, {why:'the Firefinger bolts'}); return num(c.lp) <= 0 ? [die('The lightning.')] : []; },
  bees(c, st, H){ const n = 2 * num(c.sf.bees); H.say(c, `${n} bees sting you once each.`); H.chgLP(c, -2 * n, {why:'the crystal bees'}); return num(c.lp) <= 0 ? [die('Stung to death.')] : []; },
  haul(c, st, H){ return [roll('Your haul: two dice ten times (tap ten throws)', 2, [], {k:'h1', luck:false}), ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => roll(`Throw ${i} of ten`, 2, [], {k:'h' + i, luck:false})), fn('haulSum')]; },
  haulSum(c, st, H){ let t = 0; for(let i = 1; i <= 10; i++) t += num(c.sf['h' + i]); const v = t * 1000000 + 500000; F_(c).haul = v; H.say(c, `Your haul: ${t} million, plus 500,000 for the wheelbarrow: ${v.toLocaleString('en-US')} gold pieces.`); return []; },
  fakeLoot(c, st, H){ H.say(c, 'The haul is worthless: chocolate, jelly babies and sugar.'); delete F_(c).haul; return []; },
  fiendPay(c, st, H){ const g = num(c.gold), o = [];
    if(g >= 10) o.push(['Offer him 10 gold pieces, at 128', [to(128)]]);
    if(g >= 100) o.push(['Offer him 100 gold pieces, at 139', [to(139)]]);
    if(g >= 500) o.push(['Offer him 500 gold pieces, at 155', [to(155)]]);
    o.push([g ? `Offer everything you have (${g} gold pieces), at 166` : 'You genuinely have no money: 166', [to(166)]]);
    return [{t:'choose', q:`What will you offer the Fiend? You have ${g} gold pieces.`, o}]; },
  fiendAll(c, st, H){ const g = num(c.gold); if(g){ c.gold = 0; H.say(c, `You hand over all ${g} gold pieces.`); } return []; },
  odeCheck(c, st, H){ const s = F_(c);
    if(s.ode){ s.odeRead = 1; return [note('You read your Death Ode aloud before any spells or combat: Grott\u2019s magic protection is gone.')]; }
    if(H.test(c, 'rul:r137=b')) return [];
    return [note('You have no Death Ode: none of your magic will work against Grott, and you fight him at -3 on any damage you score.')]; },
  gvampJoin(c, st, H){ c.gv = 50; return []; },
  score(c, st, H){ const d = num(c.deaths); H.say(c, `DEATHOMETER: ${d} ${d === 1 ? 'death' : 'deaths'}. Adventure Score ${1000 - d}: ${RATING(d)}.`); return []; },
  wand8(c, st, H){ const v = num(c.sf.wand8); if(v > 6){ const n = Math.min(v, Math.max(0, capOf(c, H) - num(c.lp))); H.chgLP(c, n, {why:'the faulty wand'}); H.say(c, `${v}: the wand adds.`); return []; }
    H.chgLP(c, -v, {why:'the faulty wand'}); return num(c.lp) <= 0 ? [die('The faulty wand.')] : []; },
  fruit(c, st, H){ const n = Math.max(1, num(c.sf.fruit)); return Array.from({length:n}, (_, i) => roll(`Fruit ${i + 1} of ${n}: two dice of LIFE POINTS back`, 2, [], {heal:true, why:'the jungle fruit', luck:false})); },
  maze11(c, st, H){ return [roll('The gem in the maze: two dice. 2 to 4 again, 5 to 8 and the maze takes you, 9 to 12 all your LIFE POINTS back', 2, [[2, 4, [to('d11')]], [5, 8, [die('Lost in the maze.')]], [9, 12, [fn('fullLP'), ...WAKE]]], {luck:false})]; },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('47')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  /* a search for a secret door (the rule on the inside cover, and the table on pages 186 and 187) */
  search(c, st, H){ const s = F_(c), id = c.g.sec; s.searched = s.searched || {}; s.searched[id] = 1; const v = num(c.g.lastRoll);
    if(v < 4){ H.say(c, `${v}: you find nothing. You may search here again only after leaving and coming back.`); return []; }
    const D = (SD[id] || []).filter(([w, to_]) => !(id === '84' && to_ === '143' && H.test(c, 'rul:r143=b')));
    if(!D.length){ H.say(c, `${v}: you searched well, but the table says NSD: there is no secret door here.`); return []; }
    return [{t:'choose', q:`${v}: you find ${D.length > 1 ? `${D.length} secret doors` : 'a secret door'}.`, o:D.map(([w, to_]) => [`${w}: the secret door, to ${to_}`, [to(to_)]]).concat([['Leave it, and carry on here', []]])}]; },
  /* Section 14 */
  dead14(c, st, H){ c.deaths = num(c.deaths) + 1; const back = F_(c).diedAt || c.g.prev;
    const o = [];
    if(back && back !== '14' && back !== 'start') o.push([`Re-roll your LIFE POINTS and return to the section you just left (${/^d/.test(back) ? 'the Dreamtime' : back})`, [fn('restart', {to:/^d/.test(back) ? (F_(c).sleptAt || '47') : back})]]);
    o.push(['Re-roll your LIFE POINTS and start again from the beginning (1)', [fn('restart', {to:'1', fresh:true})]]);
    return [note(`DEATHOMETER: box ${c.deaths} blocked in.`), {t:'choose', q:'Knackered yet again. Re-roll your LIFE POINTS, then choose.', o}]; },
  restart(c, st, H){ H.rollLP(c); const s = F_(c), fresh = st.fresh || H.test(c, 'rul:r14=b'), keep = {};
    for(const k of ['rul', 'ode', 'odeown', 'odehalf', 'odefiend', 'odefree']) if(s[k] != null) keep[k] = s[k];
    if(!fresh) for(const k of Object.keys(s)) if(!['diedAt', 'sleptAt', 'dreamQ', 'rot', 'crabP', 'needleP', 'needleSkip', 'lizP', 'ropeSick', 'holo'].includes(k)) keep[k] = s[k];
    if(fresh){ c.inv = ['Excalibur Junior'].concat(c.jacket ? ['Dragonskin jacket'] : []).concat(PACK); H.kit(c, book, true); c.inv = c.inv.concat(c.jacket ? ['Dragonskin jacket'] : []).concat(PACK); c.pearl = 0; c.pong = 0; c.gv = 0; }
    c.sf = keep; c.sf.wpn = 'ej';
    H.say(c, `New LIFE POINTS: ${c.lp} (best of ${c.lpTries.join(', ')}).${fresh ? ' A repeat journey: what you found is lost, and enemies you killed are back with half their LIFE POINTS.' : ' You keep what you carried.'}`);
    if(fresh) delete c.sf.lifeKilled;
    return [to(st.to)]; }
};
