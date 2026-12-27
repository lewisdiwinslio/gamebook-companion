
/* death: Section 14 */
def(14, fn('dead14'));
FN.dead14 = (c, st, H) => [ch('That background music is a choir of angels: you are dead. Re-roll your LIFE POINTS and start your adventure again, with no more than old EJ. Enemies you killed come back, with half their LIFE POINTS.', ['Re-roll your LIFE POINTS and start again', [fn('restart')]])];
FN.restart = (c, st, H) => { H.rollLP(c); const keep = {};
  for(const k of ['rul', 'known', 'noBolt']) if(c.sf[k] != null) keep[k] = c.sf[k];
  const sphere = hasC(c, 'Sphere of Warning'); keep.got_sphere = sphere ? 1 : undefined;
  c.sf = keep; c.inv = ['Excalibur Junior'].concat(sphere ? ['Sphere of Warning'] : []); c.sf.wpn = 'ej'; c.gold = 0; c.pot = 0; c.salve = 0;
  for(const k of Object.values(MAGIC_K).concat(['bolt', 'kang', 'pills', 'cryst', 'copper', 'pewter', 'boneN', 'maskN', 'lrodN', 'helmN', 'resN', 'xeroxN', 'horusN', 'wandN', 'coinN', 'friendN', 'sancN', 'ropeN', 'helmU'])) c[k] = 0;
  c.sf.known = {}; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).${sphere ? ' The Sphere of Warning stays with you, even in death.' : ''}`);
  return [to(H.test(c, 'rul:r14=b') ? 50 : 3)]; };

/* ---------- fight actions: magic and the witches' things ---------- */
const MAGICK = ['bone', 'bell', 'dmask', 'horus', 'laugh', 'wand', 'fireball', 'orb', 'helm', 'sanc', 'needle', 'globe1', 'globe2', 'globe3', 'globe6', 'globe12', 'oil', 'xerox', 'tbolt', 'kang', 'pills', 'friend'];
const m7 = (f, st, k) => { if(st.magic7){ ask(f, {k:'m7', then:k, q:'Magic against the Berkwaddle: 7 or more on two dice', n:2, hint:'Under 7 and it does not work'}); return true; } return false; };
const EFFECT = {
  bone(c, st, f, H){ const x = tgtOf(f); if(!x) return; x.lp = 0; x.dead = true; H.say(c, `The pointing bone: ${x.n} dies.`); },
  bell(c, st, f, H){ ask(f, {k:'fred', q:'Fred comes: one die, 3 to 6 and he fights for you', n:1, hint:'1 or 2 and he joins your opponent'}); },
  dmask(c, st, f, H){ H.say(c, 'You appear stone dead: you go on as if you had won.'); return 'win'; },
  horus(c, st, f, H){ f.free = num(f.free) + 6; H.say(c, 'The Eye of Horus: a hypnotic trance, six free hacks.'); },
  laugh(c, st, f, H){ const n = Math.min(3, liveF(f).length); f.free = num(f.free) + 3 * n; H.say(c, `The Laughing Globe: ${n} opponent${n > 1 ? 's' : ''} helpless with laughter, three strikes at each.`); },
  wand(c, st, f, H){ const x = tgtOf(f); if(!x) return; const d = H.roll(2), v = H.sum(d); H.rec('Lightning Wand', d, 6, 0, ''); x.lp = Math.max(0, x.lp - v); H.say(c, `A lightning bolt that never misses: ${x.n} loses ${v} (${x.lp} left).`); return 'turn'; },
  fireball(c, st, f, H){ ask(f, {k:'fireball', q:'Throw the Magic Fireball: 6 or more', n:2, hint:'75 damage if it hits; gone either way'}); },
  orb(c, st, f, H){ ask(f, {k:'orb', q:'The Orb of Incredible Destruction: one die, 4 to 6', n:1, hint:'1 to 3 and it wipes you out as well'}); },
  helm(c, st, f, H){ c.helmU = num(c.helmU) + 1; if(c.helmU > num(c.helmN)){ H.say(c, 'The Psionic Helm scrambles your brains.'); c.lp = 0; return 'dead'; } const x = tgtOf(f); if(x){ x.helm = 7; H.say(c, `A blast of mental energy: ${x.n} scores only half damage for seven rounds.`); } },
  sanc(c, st, f, H){ f.sanc = 4; H.say(c, 'The Sanctuary Scroll: an invisible bubble for four rounds.'); },
  needle(c, st, f, H){ const x = tgtOf(f); if(!x) return; const n = Math.floor(x.lp / 2); x.lp -= n; H.say(c, `The Seeker Needle finds ${x.n}: half its LIFE POINTS (${n}).`); },
  oil(c, st, f, H){ H.say(c, 'Smarm Oil: a Friendly Reaction from your opponent.'); f.friendly = true; return 'win'; },
  xerox(c, st, f, H){ f.xerox = 1; H.say(c, 'A replica of you: your opponent can strike the real you only every other round.'); },
  tbolt(c, st, f, H){ ask(f, {k:'tbolt', q:'Minnie\u2019s Thunderbolt: 6 or more', n:2, hint:'Half your opponent\u2019s LIFE POINTS; once'}); },
  kang(c, st, f, H){ ask(f, {k:'kang', q:'Sound the Kangling: 6 or more', n:2, hint:'A jelly cube eats 10 of your opponent\u2019s LIFE POINTS every round'}); },
  pills(c, st, f, H){ const x = tgtOf(f); if(!x) return; x.lp = Math.max(0, x.lp - 35); H.say(c, `A Dragonfire pill: you breathe fire, ${x.n} loses 35 (${x.lp} left).`); return 'turn'; },
  friend(c, st, f, H){ H.say(c, 'The Mask of Friendship: an automatic Friendly Reaction.'); f.friendly = true; return 'win'; }
};
for(const n of [1, 2, 3, 6, 12]) EFFECT['globe' + n] = (c, st, f, H) => { const R = {1:12, 2:6, 3:4, 6:2, 12:1}[n]; const L_ = liveF(f).slice(0, n); for(const x of L_) x.sleep = R; H.say(c, `The Sleep Globe: ${L_.map(x => x.n).join(', ')} asleep for ${R} round${R > 1 ? 's' : ''}.`); };
const COST = {bone:c => { c.boneN--; return 5; }, bell:c => { dropC(c, 'Deathbell of Demonic Summoning'); c.inv.push('burned-out Deathbell'); }, dmask:c => { c.maskN--; return 1; }, horus:c => { c.horusN--; return 10; }, laugh:c => { c.laugh--; }, wand:c => { c.wandN--; }, fireball:c => { c.fireball--; }, orb:c => { dropC(c, 'Orb of Incredible Destruction'); }, helm:c => {}, sanc:c => { c.sancN--; }, needle:c => { dropC(c, 'Seeker Needle'); }, oil:c => { c.oil--; }, xerox:c => { c.xeroxN--; }, tbolt:c => { c.bolt--; }, kang:c => { c.kang--; }, pills:c => { c.pills--; }, friend:c => {}};
for(const n of [1, 2, 3, 6, 12]) COST['globe' + n] = c => { c.globe--; };
const FA = {};
for(const k of Object.keys(EFFECT)) FA[k] = (c, st, f, H) => { const lpc = COST[k] ? COST[k](c) : 0; if(lpc) H.chgLP(c, -lpc, {why:'the magic'}); if(num(c.lp) <= 0) return 'dead';
  if(m7(f, st, k)) return; return EFFECT[k](c, st, f, H); };
FA.bolt12 = (c, st, f, H) => { c.sf.boltOn = 1; H.say(c, 'You touch the right side of the bolt.'); };
FA.cryst = (c, st, f, H) => { c.cryst--; ask(f, {k:'cryst', q:'A dose of the invisibility crystals: one die', n:1, hint:'6 totally invisible; 5 your head only'}); };
FA.coin2 = (c, st, f, H) => { c.coinN--; f.plus2 = 1; H.say(c, 'The Lucky Coin: +2 on your next roll to hit.'); };
FA.gnurl = (c, st, f, H) => { delete c.sf.gnurl; f.allies = (f.allies || []).concat([{k:'gnurl', n:'the Gnurlbash Monster', lp:30, hit:6, dmg:2, tank:true}]); f.last = 'The Gnurlbash Monster fights for you.'; H.say(c, f.last); };

const SA = {
  mh(c, H){ c.sf.mhAt = c.g.sec; c.sf.mhQ = H.clone(c.g.q); c.g.q = []; return [fn('mhRoll')]; },
  yarrow(c, H){ dropC(c, 'yarrow'); delete c.sf.scorp; H.say(c, 'You munch the yarrow: the scorpion\u2019s poison is cured.'); },
  boots(c, H){ c.bootsP--; c.sf.boots = 3; H.say(c, 'You put on a pair of Boots of Speed: three combats.'); },
  ball(c, H){ c.sf.ballTried = 1; return [roll('Con a sucker into buying the Crystal Ball: 9 or more', 2, [[2, 8, [note('No takers.')]], [9, 12, [roll('He pays two dice times 10', 2, [], {k:'ballG', luck:false}), {t:'fn', f:'ballSold'}]]])]; },
  bellSell(c, H){ dropC(c, 'burned-out Deathbell'); c.gold = num(c.gold) + 500; H.say(c, 'You sell the burned-out Deathbell as a curio: 500 Gold Pieces.'); },
  coinSell(c, H){ dropC(c, 'Lucky Coin'); return [roll('Sell the Lucky Coin: two dice times 5', 2, [], {k:'coinG', luck:false}), {t:'fn', f:'coinSold'}]; },
  mask(c, H){ c.friendN--; c.sf.maskNext = 1; H.say(c, 'You put on the Mask of Friendship: whatever you meet in the next section will be friendly.'); },
  bolt(c, H){ c.sf.boltOn = 1; H.say(c, 'You touch the right side of the bolt: a charge of stored lightning is ready, for the whole adventure.'); },
  charge(c, H){ H.chgLP(c, -15, {why:'charging the Resurrection Wand'}); c.sf.resCharged = 1; H.say(c, 'The Resurrection Wand is charged.'); },
  unscrew(c, H){ c.sf.noBolt = 1; delete c.sf.boltOn; H.say(c, 'You unscrew the bolt from the left side.'); }
};
FN.ballSold = (c, st, H) => { dropC(c, 'Crystal Ball'); const n = num(c.sf.ballG) * 10; c.gold = num(c.gold) + n; H.say(c, `Sold, for ${n} Gold Pieces.`); };
FN.coinSold = (c, st, H) => { const n = num(c.sf.coinG) * 5; c.gold = num(c.gold) + n; H.say(c, `Sold, for ${n} Gold Pieces.`); };

const book = {id:'gq:5', sys:'gq', title:'Kingdom of Horror', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, repeatHalf:true, freeShop:true, shopKeep:true, teleAny:false,
  startLine:'Merlin calls you to Avalon: a rebellion, and Excalibur stolen.',
  kit0:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you; Merlin\u2019s magic and equipment were smashed by the peasants. Once he has explained it, roll for MERLIN\u2019S HOUSE from your Quest Journal to fetch things.',
  weapons:{'Vorpal Sword':0},
  armour:{'Breastplate':2},
  shop:[['Merlin\u2019s equipment store', ['Axe', 'Bandages', 'Boots', 'Breastplate', 'False Beard and Moustache', 'Hammer', 'Harp', ['Healing Potion (flask)', 0, {one:true, k:'pot', n:6, note:'six doses'}], ['Healing Salve (1 jar)', 0, {one:true, k:'salve', n:6, note:'six rubs'}], 'Knife', 'Lantern', 'Lute', 'Lyre', 'Mallet', 'Map of Fairy Kingdom', 'Nails (half pound)', 'Parchment (5 sheets)', 'Pipes of Pan', 'Powdered Ink', 'Pumpkin', 'Quartz Crystal', 'Quill Pen', 'Rations (week\u2019s supply)', 'Rope (50 feet coil)', 'Sack of Grain', 'Sandals', 'Saw', 'Sheepskin Jacket', 'Spikes (one dozen)', 'String (100 feet ball)', 'Tinderbox', 'Waterbag (full)', 'Wooden Plank (20 feet long)'].map(x => Array.isArray(x) ? x : [x, 0, {one:true}])],
    ['Merlin\u2019s magic store', MAGIC.map(n => MAGIC_K[n] ? [n, 0, {k:MAGIC_K[n], n:n === 'Smarm Oil' ? 2 : 1, stock:{'Boots of Speed':2, 'Magic Fireball':2, 'Laughing Globe':2, 'Sleep Globe':3, 'Smarm Oil':2}[n]}] : [n, 0, {one:true}])]],
  shopNote(c){ return c.g && c.g.sec === 'mh3' ? 'Choose by the name alone: what it does is told only once you have it. When an item runs out you may not pick it again, unless the store holds more.' : 'Mark off what you take: two items a visit.'; },
  test(c, t){ let m; if((m = t.match(/^(copper|pewter)>=(\d+)$/))) return num(c[m[1]]) >= +m[2]; if((m = t.match(/^toks>=(\d+)$/))) return num(c.copper) + num(c.pewter) >= +m[1]; },
  needAdj(c, st, base){ const f = c.g.fight; if((st.you || {}).hit) return base; if(F_(c).wpn === 'Vorpal Sword' && hasC(c, 'Vorpal Sword')) return 6; return base; },
  firstStrike(c, st, f, H){ if(f.bootsOn && st.first === 'foe'){ H.say(c, 'Boots of Speed: you cannot be surprised.'); return 'roll'; } if(f.invisMe){ return 'you'; } },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14' || /^(d\d|mh)/.test(id)) return out;
    if(num(s.legN) > 0){ s.legN--; if(!s.legN) out.push(note('Your leg is no longer numb.')); }
    if(s.scorp) out.push(lp(-2, 'the scorpion\u2019s poison'));
    if(s.maskNext){ delete s.maskNext; s.maskAt = id; } else if(s.maskAt && s.maskAt !== id) delete s.maskAt;
    if(s.fk && hasC(c, 'Sphere of Warning') && !s.fkSaid){ s.fkSaid = 1; }
    return out; },
  onDeath(c, why, H){ const s = F_(c); if(!s.resCharged || num(c.resN) < 1) return null;
    delete s.resCharged; c.resN--; const d = H.roll(2), v = H.sum(d); H.rec('Resurrection Wand', d, 9, 0, '9 or more'); if(v >= 9){ H.say(c, `The Resurrection Wand (${v}): you rise again, with your LIFE POINTS intact.`); c.lp = c.lpS + num(c.perm); c.g.fight = null; c.g.q = JSON.parse(JSON.stringify(S[c.g.sec].s)); H.say(c, 'You start this section again.'); H.run(c); return true; } H.say(c, `The Resurrection Wand fails (${v}).`); return null; },
  sheetActs(c, fi, H){ const s = F_(c), o = [];
    if(s.mhOk && !fi && !s.mhAt && !s.sleptAt && c.g.q[0] && c.g.q[0].t === 'choose' && !/^(d\d|mh)/.test(c.g.sec)) o.push(['Roll for MERLIN\u2019S HOUSE (one die)', 'mh']);
    if(s.scorp && hasC(c, 'yarrow')) o.push(['Munch some yarrow (cures the scorpion\u2019s poison)', 'yarrow']);
    if(!fi && num(c.bootsP) > 0 && !num(s.boots)) o.push(['Put on a pair of Boots of Speed (three combats)', 'boots']);
    if(!fi && hasC(c, 'Crystal Ball') && !s.ballTried) o.push(['Try to sell the Crystal Ball to some poor sucker', 'ball']);
    if(!fi && hasC(c, 'burned-out Deathbell')) o.push(['Sell the burned-out Deathbell (500 Gold Pieces)', 'bellSell']);
    if(!fi && hasC(c, 'Lucky Coin') && !s.coinWin && !num(c.coinN)) o.push(['Sell the spent Lucky Coin', 'coinSell']);
    if(!fi && num(c.friendN) > 0 && !s.maskNext) o.push([`Put on the Mask of Friendship before the next section (${c.friendN} charges)`, 'mask']);
    if(!fi && hasC(c, 'Bolt Through Neck Instructions') && !s.noBolt && !s.boltOn) o.push(['Touch the right side of the bolt through your neck', 'bolt']);
    if(!fi && hasC(c, 'Bolt Through Neck Instructions') && !s.noBolt) o.push(['Unscrew the bolt from the left side', 'unscrew']);
    if(!fi && num(c.resN) > 0 && !s.resCharged && num(c.lp) > 15) o.push(['Charge the Resurrection Wand with 15 LIFE POINTS', 'charge']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [];
    if(num(c.copper) || num(c.pewter)) r.push(['Palace tokens', `${num(c.copper)} copper, ${num(c.pewter)} pewter`]);
    const M = []; for(const [k, n] of [['globe', 'Sleep Globe'], ['fireball', 'Magic Fireball'], ['laugh', 'Laughing Globe'], ['oil', 'Smarm Oil'], ['bootsP', 'pair of Boots of Speed'], ['bolt', 'Thunderbolt'], ['kang', 'Kangling blast'], ['pills', 'Dragonfire pill'], ['cryst', 'dose of crystals'], ['boneN', 'Pointing Bone use'], ['maskN', 'Death Mask use'], ['horusN', 'Eye of Horus use'], ['wandN', 'Lightning Wand charge'], ['coinN', 'Lucky Coin +2'], ['friendN', 'Mask of Friendship charge'], ['sancN', 'Sanctuary Scroll use'], ['xeroxN', 'Xerox Copy use'], ['lrodN', 'Lightning Rod charge'], ['resN', 'Resurrection Wand use']]) if(num(c[k]) > 0) M.push(`${c[k]} ${n}${c[k] > 1 && !/s$/.test(n) ? 's' : ''}`);
    if(M.length) r.push(['Magic', M.join(', ')]);
    const st = []; if(s.scorp) st.push('scorpion poison (2 a section)'); if(num(s.conf)) st.push(`confused (${s.conf} combats)`); if(num(s.legN)) st.push('numb leg'); if(num(s.boots)) st.push(`Boots of Speed (${s.boots} combats)`); if(s.boltOn) st.push('the bolt charged'); if(s.noBolt) st.push('no bolt'); if(s.beard) st.push('false beard'); if(s.resCharged) st.push('Resurrection Wand charged'); if(num(s.ejRefuse)) st.push(`EJ sulking (${s.ejRefuse} fights)`); if(s.maskNext || s.maskAt) st.push('Mask of Friendship on');
    if(st.length) r.push(['You', st.join(', ')]); return r; },
  fightStart(c, st, f, H){ const s = F_(c);
    if(num(s.conf) > 0){ s.conf--; f.conf = 1; H.say(c, 'Confused by the mountains: you miss every second blow this fight.'); }
    if(num(s.boots) > 0){ s.boots--; f.bootsOn = 1; }
    if(num(s.ejRefuse) > 0){ s.ejRefuse--; f.ejNo = 1; if(!s.wpn || s.wpn === 'ej') s.wpn = hasC(c, 'Vorpal Sword') ? 'Vorpal Sword' : 'fist'; H.say(c, 'EJ is jealous of the Vorpal Sword and will not fight this time.'); }
    if(s.wpn === 'Vorpal Sword') f.vorp = 1; },
  roundAdj(c, st, f, q, H){ const s = F_(c), nr = num(f.rnd) + 1;
    const dropYou = () => { const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); return true; } return false; };
    const dropFoes = test => { for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i]) && test(f.list[+q[i].slice(4)])) q.splice(i, 1); };
    if(num(f.free) > 0){ const n = f.free; f.free = 0; q.length = 0; for(let i = 0; i < n; i++) q.push('you'); H.say(c, `${n} free strike${n > 1 ? 's' : ''}.`); return; }
    for(const x of f.list) if(num(x.sleep) > 0 && !x.dead){ x.sleep--; dropFoes(y => y === x); }
    if(f.bootsOn){ const n = q.filter(t => t === 'you').length; for(let i = 0; i < n; i++) q.splice(q.indexOf('you'), 0, 'you'); }
    for(const x of f.list) if(x.fast && !x.dead && x.lp > 5){ const t = 'foe:' + x.i, i = q.indexOf(t); if(i >= 0) q.splice(i, 0, t); }
    if(f.xerox && nr % 2 === 0){ dropFoes(() => true); H.say(c, 'Your replica: they strike at it this round.'); }
    if(f.invisMe && nr % 2 === 0) dropFoes(() => true);
    if(num(f.sanc) > 0){ f.sanc--; if(!f.sanc) H.say(c, 'You break the bubble.'); }
    if(f.cube){ const x = tgtOf(f); if(x){ x.lp = Math.max(0, x.lp - 10); H.say(c, `The jelly cube eats 10 of ${x.n}\u2019s LIFE POINTS (${x.lp} left).`); } }
    if(f.cubeMe) H.chgLP(c, -10, {why:'Aggie\u2019s jelly cube'});
    if(f.ghoulP) H.chgLP(c, -3, {why:'the Ghoul\u2019s poison'});
    if(num(c.lp) <= 5){ const a_ = f.list.find(x => !x.dead && x.lp > 0); if(a_){ q.length = 0; q.push('foe:' + a_.i); return; } }
    const mine = () => { f.myN = num(f.myN) + 1; return f.myN; };
    if(f.conf || st.grip0 || st.third || num(s.legN) > 0 || st.invisFoe){ for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you'){ const n = mine();
      if((f.conf && n % 2 === 0) || (st.invisFoe && f.free_ && n % 2 === 0) || (st.third && n % 3 === 0) || (num(s.legN) > 0 && n % 3 === 0)){ q.splice(i, 1); H.say(c, f.conf ? 'Confused: you miss this blow.' : st.third ? 'One hand tied: you miss every third strike.' : st.invisFoe ? 'It is invisible: you miss every second strike.' : 'Your numb leg: you miss every third strike.'); } } }
    if(st.grip && !f.free_){ for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you') q.splice(i, 1); if(!f.gripAsk){ f.gripAsk = 1; ask(f, {k:'grip', q:'Break its grip: 7 or more', n:2, hint:'Each failure crushes 6 LIFE POINTS out of you'}); } }
    for(const a of (f.allies || [])) if(a.lp > 0) q.splice(q.lastIndexOf('you') + 1 || q.length, 0, 'ally:' + a.k);
    for(const x of f.list) if(num(x.helm) > 0) x.helm--;
    if(!q.length) q.push('you'); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight, notes = []; let d = dm;
    if(F_(c).wpn === 'Vorpal Sword' && hasC(c, 'Vorpal Sword') && !(st.you || {}).noWeapons){ const L = c.g.lastDice || []; if(H.sum(L) >= 11 && L.length === 2){ d = x.lp; notes.push('A natural ' + H.sum(L) + ': the Vorpal Sword kills outright.'); } }
    if(x.borfax && x.lp - d <= 0) c.sf.borfaxKilled = 1;
    return {dm:d, note:notes.join(' ')}; },
  foeAdd(c, st, x, f, H){ if(x.whistle && !x.blew){ x.blew = 1; H.say(c, `${x.n} blows his whistle.`); return -99; }
    if(x.scrog){ if(num(x.pills) > 0){ x.pills--; } else x.auto = 0; }
    if(f.plus2){ } return 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    const T = (f.allies || []).find(a => a.tank && a.lp > 0);
    if(T){ const dm = Math.max(0, tot - x.hit + num(x.dmg) - num(T.arm)); T.lp = Math.max(0, T.lp - dm); if(T.lp <= 0) f.queue = f.queue.filter(t => t !== 'ally:' + T.k); return `it hits ${T.n} for ${dm} (${T.lp} left)${T.lp <= 0 ? `, and ${T.n} falls` : ''}.`; }
    if(F_(c).boltOn && !F_(c).noBolt && tot === 12){ x.lp = 0; x.dead = true; return 'a 12: the weapon strikes your bolt and the stored lightning kills it instantly.'; }
    if(num(f.sanc) > 0) return 'the Sanctuary bubble stops the blow.';
    if(x.minnie && !x.used && tot >= 6){ x.used = 1; if(num(c.lrodN) > 0){ c.lrodN--; return 'the Jovian thunderbolt: your Lightning Rod absorbs it.'; } const n = Math.floor(num(c.lp) / 2); H.chgLP(c, -n, {why:'Minnie\u2019s thunderbolt'}); return `the Jovian thunderbolt takes half your LIFE POINTS (${n}).`; }
    if(x.aggie && !x.used && tot >= 6){ x.used = 1; f.cubeMe = 1; return 'the Kangling: you are encased in a jelly cube that eats 10 LIFE POINTS every round.'; }
    if(x.ghoulP && !f.ghoulP){ f.ghoulP = 1; }
    if(x.poisonSc){ F_(c).scorp = 1; }
    return null; },
  foeDmg(c, st, x, dm, H){ let d = dm; if(x.borfax){ x.bh = num(x.bh) + 1; if(x.bh % 2 === 0) d += 1; } if(num(x.helm) > 0) d = Math.floor(d / 2); return d; },
  afterStrike(c, st, f, who, H){ if(f.plus2 && who === 'you') delete f.plus2;
    if(who === 'you' && f.vorp && !f.vorpN){ f.vorpN = 1; } },
  askRes(c, st, f, A_, v, d, H){ const x = tgtOf(f); let r;
    if(A_.k === 'm7'){ if(v >= 7){ H.say(c, `You roll ${v}: the magic works.`); r = EFFECT[A_.then](c, st, f, H); } else { H.say(c, `You roll ${v}: the Berkwaddle\u2019s immunity defeats your magic.`); r = 'turn'; } }
    if(A_.k === 'fred'){ const F = {k:'fred', n:'Fred', lp:66, hit:4, dmg:7}; if(v >= 3){ f.allies = (f.allies || []).concat([F]); H.say(c, `You roll ${v}: Fred fights to the death for you.`); } else { f.list.push(Object.assign({i:f.list.length, hits:0, lp0:66}, F, {k:undefined})); H.say(c, `You roll ${v}: Fred joins your opponent.`); } }
    if(A_.k === 'fireball'){ if(v >= 6 && x){ x.lp = Math.max(0, x.lp - 75); H.say(c, `You roll ${v}: the fireball does 75 (${x.lp} left).`); } else H.say(c, `You roll ${v}: the fireball misses.`); r = 'turn'; }
    if(A_.k === 'orb'){ if(v >= 4){ for(const y of f.list){ y.lp = 0; y.dead = true; } H.say(c, `You roll ${v}: the Orb wipes them all out.`); } else { for(const y of f.list){ y.lp = 0; y.dead = true; } c.lp = 0; H.say(c, `You roll ${v}: the Orb wipes you out as well.`); r = 'dead'; } }
    if(A_.k === 'tbolt'){ if(v >= 6 && x){ const n = Math.floor(x.lp / 2); x.lp -= n; H.say(c, `You roll ${v}: the thunderbolt takes ${n} (${x.lp} left).`); } else H.say(c, `You roll ${v}: the thunderbolt misses.`); r = 'turn'; }
    if(A_.k === 'kang'){ if(v >= 6){ f.cube = 1; H.say(c, `You roll ${v}: a jelly cube engulfs your opponent.`); } else H.say(c, `You roll ${v}: the Kangling will not sound.`); r = 'turn'; }
    if(A_.k === 'cryst'){ if(v === 6){ f.invisMe = 1; H.say(c, 'A 6: you are totally invisible. Your opponent misses every second strike.'); } else if(v === 5){ ask(f, {k:'flee', q:'Your head has vanished: your opponent must roll 6 or more, or run away in terror', n:2, hint:'Rolled for your opponent'}); } else H.say(c, `A ${v}: bits of you vanish, to your opponent\u2019s mild amusement.`); }
    if(A_.k === 'flee'){ if(v < 6){ H.say(c, `They roll ${v}, and run away in terror.`); r = 'win'; } else H.say(c, `They roll ${v}, and stand their ground.`); }
    if(A_.k === 'grip'){ if(v >= 7){ f.free_ = 1; H.say(c, `You roll ${v}: you break free.`); } else { H.chgLP(c, -6, {why:'the crushing grip'}); H.say(c, `You roll ${v}: 6 LIFE POINTS crushed out of you.`); delete f.gripAsk; if(num(c.lp) <= 0) r = 'dead'; } }
    nextAsk(f); return r; },
  fightActs(c, st, f, H){ const s = F_(c), o = [], y = st.you || {}, mg = !y.noMagic;
    if(mg && num(c.boneN) > 0 && hasC(c, 'Aborigine Pointing Bone') && liveF(f).some(x => x.hum) && st.first !== 'foe') o.push([`Point the bone (5 LIFE POINTS; ${c.boneN} left)`, 'bone']);
    if(mg && hasC(c, 'Deathbell of Demonic Summoning')) o.push(['Flick the Deathbell (once)', 'bell']);
    if(mg && num(c.maskN) > 0 && !st.noFeign) o.push([`Put on the Egyptian Death Mask (1 LIFE POINT; ${c.maskN} left)`, 'dmask']);
    if(mg && num(c.horusN) > 0 && liveF(f).some(x => x.hum)) o.push([`The Eye of Horus (10 LIFE POINTS; ${c.horusN} left)`, 'horus']);
    if(mg && num(c.laugh) > 0) o.push(['Throw the Laughing Globe', 'laugh']);
    if(mg && num(c.wandN) > 0) o.push([`The Lightning Wand (${c.wandN} charges)`, 'wand']);
    if(mg && num(c.fireball) > 0) o.push(['Throw a Magic Fireball', 'fireball']);
    if(mg && hasC(c, 'Orb of Incredible Destruction')) o.push(['Throw the Orb of Incredible Destruction', 'orb']);
    if(mg && hasC(c, 'Psionic Helm') && num(c.helmN) >= 0) o.push(['A blast from the Psionic Helm', 'helm']);
    if(mg && num(c.sancN) > 0 && !num(f.sanc)) o.push([`Read the Sanctuary Scroll (${c.sancN} left)`, 'sanc']);
    if(mg && hasC(c, 'Seeker Needle')) o.push(['Discharge the Seeker Needle', 'needle']);
    if(mg && num(c.globe) > 0){ const n = liveF(f).length; for(const k of [1, 2, 3, 6, 12]) if(k <= Math.max(1, n) || k === 1) o.push([`Throw a Sleep Globe at ${k} ${k === 1 ? 'enemy' : 'enemies'}`, 'globe' + k]); }
    if(mg && num(c.oil) > 0 && s.sex && liveF(f).some(x => x.hum && x.sex && x.sex !== s.sex) && st.fr !== false) o.push(['Anoint yourself with Smarm Oil', 'oil']);
    if(mg && num(c.xeroxN) > 0 && !f.xerox) o.push([`The Xerox Copy (${c.xeroxN} left)`, 'xerox']);
    if(mg && num(c.bolt) > 0) o.push(['Hurl Minnie\u2019s Thunderbolt (once)', 'tbolt']);
    if(mg && num(c.kang) > 0 && !f.cube) o.push([`Sound the Kangling (${c.kang} left)`, 'kang']);
    if(mg && num(c.pills) > 0) o.push([`Swallow a Dragonfire pill (${c.pills} left)`, 'pills']);
    if(mg && num(c.cryst) > 0 && !f.invisMe) o.push([`Take a dose of the invisibility crystals (${c.cryst} left)`, 'cryst']);
    if(mg && num(c.coinN) > 0 && !f.plus2) o.push([`The Lucky Coin: +2 on your next roll (${c.coinN} left)`, 'coin2']);
    if(s.maskAt === c.g.sec && !st.noMagicFR) o.push(['Your Mask of Friendship: an automatic Friendly Reaction', 'friend']);
    if(s.gnurl && !/^d/.test(c.g.sec)) o.push(['Call the Gnurlbash Monster to fight for you', 'gnurl']);
    return o; },
  allyOf(c, f, t){ const k = String(t).slice(5); return (f.allies || []).find(a => a.k === k && a.lp > 0) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, '');
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; } const dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  fnTargets(x){ const T = {door7:['28'], cube89:['29', '50', '87', '13', '58'], edge:['29', '76', '13', '99', '58'], run:['87', '29', '76', '99', '38'], swim:['40', '13'], r38:['53', '153'], borfax:['42', '17', '38', '53', '59', '24'], borfaxEnd:['42', '17', '38', '53', '59', '24'],
      tower86:['106', '40', '13'], peasants70:['111', '4', '37', '10'], druids:['8'], giant:['132', '144'], fiend:['6', '4', '37', '70', '18', '10'], ghoul:['22'], rations11:['19', '58'], barbs:['65', '87', '58', '29', '76', '99', '38'], witches:['97'], bog:['87', '29', '11', '17', '67'],
      bridge54:['76', '40', '99'], tossDo:[], toss:[], dead14:['3', '50'], restart:['3', '50'], mhGo:['mh1', 'mh2', 'mh3', 'mh4', 'mh5', 'mh6'], mhRoll:['mh1', 'mh2', 'mh3', 'mh4', 'mh5', 'mh6'], mhNeed:['mh1', 'mh2', 'mh3', 'mh4', 'mh5', 'mh6'], berk:['171'],
      dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], alfDo:['170', '175'], alfR:['170', '175'], alf:['170', '175']};
    if(x.f === 'raft') return [String(x.to)].concat(x.alt.map(a => String(a[1]))); if(x.f === 'vron' || x.f === 'vronF') return x.to.map(a => String(a[1]));
    if(x.f === 'dance') return ['5', '16', '15', '26', '56', '72', '51', '62', '4', '37', '70', '18', '10'];
    if(x.f === 'city' || x.f === 'patrol') return CITYS.map(n => String(n[0])).concat(['85']).concat(x.to ? [String(x.to)] : []); if(x.f === 'cgo') return [String(x.to)];
    if(x.f === 'guards') return [String(x.a), String(x.b)];
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, where do you start again?', why:'Section 14 says only to start your adventure again.', a:'From the beginning, in the hamper (3)', b:'At the fork in the road (50), with Merlin\u2019s House open'},
    {k:'r38', q:'At 38, where does south go?', why:'The book prints 153, which is Blogwort Keep inside Scroghollow City; the river to the south of the salt flats is 53.', a:'To 53, the river', b:'To 153, as printed'},
    {k:'r120', q:'At 120, when you come back with the coin and the instructions, how is the Fiend\u2019s 500 paid?', why:'The book calls it a Bribe of 500 Gold Pieces, marked Special.', a:'Pay it and pass', b:'A bribe roll, 8 or more'}],
  pdfPage(sec, np){ const n = PG[String(sec)] || (/^d/.test(String(sec)) ? 101 : /^mh/.test(String(sec)) ? 98 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq5 = book;
})();
