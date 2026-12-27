
/* ---------- combat ---------- */
const WEAPONS = {'Greek sword':3, 'spear':5, 'driftwood club':2, 'rusty dagger':2, 'poison stiletto':1, 'Greek dagger':1, 'crossbow':0};
const curW = c => { const W = F_(c).wpn; if(W && W !== 'ej' && W !== 'fist' && WEAPONS[W] != null && hasC(c, W)) return W; if(W === 'fist') return 'fist'; return Object.keys(WEAPONS).find(k => hasC(c, k)) || 'fist'; };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > 5);
const FA = {
  knife(c, st, f, H){ const L_ = liveF(f), x = L_.find(y => y.i === f.tgt) || L_[0]; if(!x) return; if(st.mummy){ c.inv.splice(c.inv.indexOf('crystal knife'), 1); ask(f, {k:'knifeM', q:'The crystal knife against the Mummy\u2019s magic: 5 or more', n:2, hint:'Even a blade that never misses needs 5 against it'}); return; } x.lp = 0; x.dead = true; c.inv.splice(c.inv.indexOf('crystal knife'), 1); f.last = `The crystal knife never misses: ${x.n} is dead, and the blade shatters.`; H.say(c, f.last); f.myT = H.num(f.myT) + 1; return 'turn'; },
  spear(c, st, f, H){ ask(f, {k:'spear', q:'Throw the spear: 8 or more on two dice', n:2, hint:'+10 damage on a hit; three rounds to get it back'}); },
  wall(c, st, f, H){ c.inv.splice(c.inv.indexOf('Wallbanger scroll'), 1); const n = Math.floor(H.num(c.lp) / 2); H.chgLP(c, -n, {why:'the Wallbanger Ritual'}); f.wall = 6; f.wallOn = 1; f.last = 'The Wallbanger Ritual: your enemies are paralysed for six rounds, and strike only every second round after that.'; H.say(c, f.last); return 'turn'; },
  illu(c, st, f, H){ ask(f, {k:'illu', q:'The Illusion Spell: 11 or 12 on two dice', n:2, hint:'Only 11 or 12 activates it'}); },
  pig(c, st, f, H){ c.inv.splice(c.inv.indexOf('Pig Spell scroll'), 1); ask(f, {k:'pigsp', q:'The Pig Spell: 4 or more on two dice', n:2, hint:'Once only, whether it works or not'}); },
  weak(c, st, f, H){ c.inv.splice(c.inv.indexOf('weakening liquid'), 1); ask(f, {k:'weak', q:'Throw the weakening liquid: 6 or more', n:2, hint:'A hit halves your foe\u2019s damage this fight'}); },
  product(c, st, f, H){ delete c.sf.product; c.sf.productUsed = 1; c.g.fight = null; c.g.q = []; H.say(c, 'PRODUCTOVIT!'); H.enter(c, '34'); return 'flee'; },
  gnurl(c, st, f, H){ delete c.sf.gnurl; f.allies = (f.allies || []).concat([{k:'gnurl', n:'the Gnurlbash Monster', lp:30, hit:6, dmg:2, tank:true}]); f.last = 'The Gnurlbash Monster fights for you.'; H.say(c, f.last); }
};
for(const n of [1, 2, 3]) FA['teeth' + n] = (c, st, f, H) => { c.teeth = H.num(c.teeth) - n; f.teethPend = n; f.last = `You sow ${n} Dragon\u2019s Tooth${n > 1 ? '' : ''}${n > 1 ? ' teeth' : ''} instead of striking.`; H.say(c, f.last); f.myT = H.num(f.myT) + 1; return 'turn'; };
const SA = {
  product(c, H){ delete c.sf.product; c.sf.productUsed = 1; c.g.q = []; H.say(c, 'PRODUCTOVIT!'); H.enter(c, '34'); },
  quinine(c, H){ c.inv.splice(c.inv.indexOf('magical quinine'), 1); delete c.sf.malaria; H.say(c, 'The magical quinine cures your malaria.'); },
  mal6(c, H){ c.pot -= 6; c.salve -= 1; delete c.sf.malaria; H.chgLP(c, 0); H.say(c, 'Six doses of Healing Potion and one application of salve: your malaria is cured.'); },
  anti(c, H){ c.anti--; delete c.sf.poison2; delete c.sf.poison10; H.say(c, 'The anti-poison potion cures you.'); },
  egg(c, H){ c.cricri--; c.inv.splice(c.inv.indexOf('purple spinach'), 1); delete c.sf.poison2; delete c.sf.poison10; H.say(c, 'A Cricri egg with purple spinach: the poison is healed.'); }
};
const book = {id:'gq:4', sys:'gq', title:'Voyage of Terror', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, repeatHalf:true, freeShop:true, teleAny:false,
  startLine:'Merlin calls you to Avalon, to stand against the Saxons.',
  kit0:{inv:[], ff:0, fb:0, pot:0, salve:0}, kit:{inv:[], ff:0, fb:0, pot:0, salve:0},
  newNote:'No Excalibur Junior and no standard GrailQuest magic in this adventure: you find what you need on the way.',
  weapons:WEAPONS,
  armour:{'Greek breastplate':2, 'Greek helmet':2, 'Greek leg-guards':2, 'Greek arm-guards':2},
  shop:[['The gear store', ['Rope (50ft coil)', 'Grappling hook', 'Backpack', 'Flint and steel', 'Drinking horn', 'Blowing horn', 'Small rosewood box', 'Packet of salt crystals', 'Bone needle and thread', 'Cooking utensils', 'Leather belt', 'Spare sandals', 'Spare tunic', 'Container of olive oil', 'Ceramic lamp', 'Wooden mallet', 'Bone saw', 'Box of biscuits', 'Kite', 'Goosefeather quill and parchment', 'Small drum'].map(n => [n, 0, {one:true}])],
    ['The weapon store', [['Greek sword', 0, {one:true, note:'+3 damage; you hit on 6'}], ['spear', 0, {one:true, note:'jab: +5, but one jab for every two of their swipes; or throw it: 8 or more, +10, three rounds to get it back'}], ['Greek dagger', 0, {one:true, note:'+1, but two strikes for every one of theirs'}],
      ['Greek breastplate', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}], ['Greek helmet', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}], ['Greek leg-guards', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}], ['Greek arm-guards', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}]]]],
  shopNote(c){ return 'Take what you will carry. Up to three pieces of armor in this heat: after the first strike of every fight, two dice: 12 (one piece), 11 or 12 (two), 9 to 12 (three) and the armor shatters for 20 damage.'; },
  test(c, t){ let m; if((m = t.match(/^cricri>(\d+)$/))) return num(c.cricri) > +m[1]; if((m = t.match(/^keys>=(\d+)$/))) return nKeys(c) >= +m[1]; },
  needAdj(c, st, base){ const s = F_(c); if((st.you || {}).hit) return base; if(s.pig) return 6; if(s.beetle) return 7; if(curW(c) === 'crossbow' && num(c.bolts) > 0 && !(st.you || {}).noWeapons) return 3; return base; },
  firstStrike(c, st, f, H){ if(!(st.you || {}).noWeapons && curW(c) === 'crossbow' && num(c.bolts) > 0){ H.say(c, 'The crossbow gives you first strike.'); return 'you'; } },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14' || /^d\d/.test(id)) return out;
    if(num(s.ankle) > 0){ s.ankle--; if(!s.ankle) out.push(note('Your ankle has healed.')); }
    if(num(s.legN) > 0){ s.legN--; if(!s.legN) out.push(note('Your leg is no longer numb.')); }
    if(s.gopi){ if(num(c.gold) >= 10){ c.gold -= 10; H.say(c, 'Gopi Krishna\u2019s fee: 10 Gold Pieces.'); } else { delete s.gopi; out.push(note('You cannot pay Gopi, so he leaves you.')); } }
    if(s.poison10) out.push(lp(-10, 'the snake\u2019s poison'));
    if(s.poison2) out.push(lp(-2, 'the poison needle'));
    return out; },
  sheetActs(c, fi, H){ const s = F_(c), o = [];
    if(s.product && !fi) o.push(['Say PRODUCTOVIT (once): straight to 34', 'product']);
    if(s.malaria && hasC(c, 'magical quinine')) o.push(['Take the magical quinine (cures malaria)', 'quinine']);
    if(s.malaria && num(c.pot) >= 6 && num(c.salve) >= 1) o.push(['Use six doses of Healing Potion and one of salve to cure the malaria', 'mal6']);
    if((s.poison2 || s.poison10) && num(c.anti) > 0) o.push(['Drink the anti-poison potion', 'anti']);
    if((s.poison2 || s.poison10) && num(c.cricri) > 0 && hasC(c, 'purple spinach')) o.push(['Eat a Cricri egg with the purple spinach (cures poison)', 'egg']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [['Tiny golden keys', `${nKeys(c)} of 10`]];
    if(num(c.bolts)) r.push(['Crossbow bolts', c.bolts]); if(num(c.stil)) r.push(['Stiletto poison', `${c.stil} hits`]); if(num(c.teeth)) r.push(['Dragon\u2019s Teeth', c.teeth]); if(num(c.anti)) r.push(['Anti-poison potion', c.anti]); if(num(c.cricri)) r.push(['Cricri eggs', c.cricri]);
    const st = []; if(s.poison2 || s.poison10) st.push(`poisoned (${s.poison10 ? 10 : 2} a section)`); if(s.malaria) st.push('malaria'); if(num(s.ankle)) st.push(`sprained ankle (${s.ankle} sections)`); if(s.pig) st.push('a pig'); if(s.beetle) st.push('beetle-bitten'); if(s.gopi) st.push('Gopi Krishna with you'); if(s.product) st.push('PRODUCTOVIT unspoken');
    if(s.tonic) st.push('the blue draught (next fight)'); if(s.weak) st.push('weakened (next fight)'); if(st.length) r.push(['You', st.join(', ')]); return r; },
  fightStart(c, st, f, H){ const s = F_(c);
    if(s.tonic){ delete s.tonic; f.tonic = 1; H.say(c, 'The blue draught: your opponent scores only half damage this fight.'); }
    if(s.weak){ delete s.weak; f.weak = 1; H.say(c, 'The foul potion: you score only half damage this fight.'); }
    if(s.beetle && !s.beetleOn){ s.beetleOn = 1; if(s.lpS0 == null) s.lpS0 = c.lpS; c.lpS = 25 - num(c.perm); c.lp = 25; H.say(c, 'The beetle\u2019s bite takes hold: 25 LIFE POINTS, you hit on 7, and your colours confuse every opponent.'); }
    if(s.pig) s.wpn = 'fist';
    if(st.jason) f.allies = [{k:'jason', n:'Jason', lp:25, hit:5, dmg:0}]; },
  roundAdj(c, st, f, q, H){ const s = F_(c), nr = num(f.rnd) + 1, W = curW(c);
    if(nr === 1) f.youFirst = q[0] === 'you';
    for(const x of f.list) if(num(x.pois) > 0 && !x.dead && x.lp > 0){ x.lp = Math.max(0, x.lp - x.pois); H.say(c, `The poison costs ${x.n} ${x.pois} (${x.lp} left).`); }
    if(f.spearOut && nr >= f.spearOut){ delete f.spearOut; s.wpn = 'spear'; H.say(c, 'You have your spear back.'); }
    const foes = () => q.filter(t => /^foe:/.test(t));
    const dropYou = () => { const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); return true; } return false; };
    if(st.alt){ const L_ = f.list.filter(x => !x.dead && x.lp > 5); if(L_.length > 1){ const keep = 'foe:' + L_[(nr - 1) % L_.length].i; for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i]) && q[i] !== keep) q.splice(i, 1); } }
    if(st.headsFirst){ const n = q.filter(t => t === 'you').length; for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you') q.splice(i, 1); for(let i = 0; i < n; i++) q.push('you'); }
    if(f.list.some(x => x.slow && !x.dead) || W === 'Greek dagger'){ const i = q.indexOf('you'); if(i >= 0) q.splice(i, 0, 'you'); }
    if(W === 'spear' && nr % 2 === 0 && dropYou()) H.say(c, 'The unwieldy spear: one jab for every two of their swipes.');
    if(num(s.ankle) > 0){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 0, q[i]); }
    if(s.malaria && nr % 2 === 0 && dropYou()) H.say(c, 'The malaria shakes you: no strike this round.');
    if(st.drunk && nr % 2 === 0 && dropYou()) H.say(c, 'Drunk: you miss this strike.');
    if(num(s.legN) > 0){ f.myN = num(f.myN) + q.filter(t => t === 'you').length; if(f.myN >= 3){ f.myN -= 3; if(dropYou()) H.say(c, 'Your numb leg: you miss every third strike.'); } }
    if(s.beetle && nr % 2 === 0){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 1); H.say(c, 'Your colours confuse them: they cannot strike this round.'); }
    if(num(f.wall) > 0){ f.wall--; for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 1); H.say(c, `Paralysed by the Wallbanger Ritual (${f.wall} more round${f.wall === 1 ? '' : 's'}).`); }
    else if(f.wallOn){ f.wallN = num(f.wallN) + 1; if(f.wallN % 2 === 1){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 1); } }
    for(const a of (f.allies || [])) if(a.lp > 0) q.splice(q.lastIndexOf('you') + 1 || q.length, 0, 'ally:' + a.k);
    if(f.mumP){ H.chgLP(c, -5, {why:'the Mummy\u2019s poison'}); if(num(c.lp) <= 0){ q.length = 0; q.push('foe:0'); } }
    if(st.jason) s.ramR = nr; },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight, notes = []; let d = dm; const W = curW(c);
    if(W === 'crossbow' && num(c.bolts) > 0 && !(st.you || {}).noWeapons){ c.bolts--; d = Math.max(0, 15 - num(x.arm)); notes.push(`A crossbow bolt: 15 damage (${c.bolts} bolt${c.bolts === 1 ? '' : 's'} left).`); if(!c.bolts){ c.inv.splice(c.inv.indexOf('crossbow'), 1); notes.push('The crossbow is useless now.'); } }
    if(W === 'poison stiletto' && num(c.stil) > 0){ c.stil--; x.pois = num(x.pois) + 2; notes.push(`The poison: ${x.n} loses ${x.pois} every round from now on (${c.stil} hits of poison left).`); if(!c.stil){ c.inv.splice(c.inv.indexOf('poison stiletto'), 1); c.inv.push('Greek dagger'); } }
    if(f.weak){ d = Math.floor(d / 2); notes.push('Weakened: half damage.'); }
    f.myT = num(f.myT) + 1;
    return {dm:d, note:notes.join(' ')}; },
  foeAdd(c, st, x, f, H){ if(hasC(c, 'talisman') && !x.tal){ x.tal = 1; return -1; } return 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    const T = (f.allies || []).find(a => a.tank && a.lp > 0);
    if(T){ const dm = Math.max(0, tot - x.hit + num(x.dmg) - num(T.arm)); T.lp = Math.max(0, T.lp - dm); if(T.lp <= 0) f.queue = f.queue.filter(t => t !== 'ally:' + T.k); return `it hits ${T.n} for ${dm} (${T.lp} left)${T.lp <= 0 ? `, and ${T.n} falls` : ''}.`; }
    if(x.halfLP){ const n = Math.floor(num(c.lp) / 2); H.chgLP(c, -n, {why:x.n}); return `the ghostly touch drains half your LIFE POINTS (${n}).`; }
    if(x.evil && tot >= x.evil){ c.lp = 0; return 'the Evil Eye slays you.'; }
    if(x.pistol && !x.fired){ x.fired = 1; if(tot >= 6){ H.chgLP(c, -25, {why:'the flintlock'}); return 'the flintlock pistol fires: 25 damage.'; } return 'the flintlock misses, and he takes up his crutch.'; }
    if(x.mult){ const dm = Math.max(0, (tot - x.hit) * x.mult - (H.has(c, 'Vulcan\u2019s breastplate') ? 4 : 0)); H.chgLP(c, -dm, {why:x.n}); return `six times the dice: you lose ${dm}.`; }
    if(x.mummy && !f.mumP){ f.mumP = 1; }
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight; let d = dm;
    const g = nGreek(c); if(g > 1) d = Math.max(0, d - 2 * (g - 1));
    if(st.vulcan || H.has(c, 'Vulcan\u2019s breastplate')){ if(num(f.vbpN) < 2){ f.vbpN = num(f.vbpN) + 1; H.say(c, `The breastplate stops the blow completely (${f.vbpN} of 2).`); return 0; } d = Math.max(0, d - 4); }
    if(f.tonic || f.foeWeak) d = Math.floor(d / 2);
    return d; },
  afterStrike(c, st, f, who, H){ const g = nGreek(c);
    if(g > 0 && !f.armChk){ f.armChk = 1; const th = g === 1 ? 12 : g === 2 ? 11 : 9; ask(f, {k:'arm', th, q:`Will your Greek armor last? ${th} or more and it shatters`, n:2, hint:'Two dice'}); }
    if(st.roof) ask(f, {k:'roof', q:'The roof props: 2 or 3 and the cavern caves in', n:2, hint:'Above 3 and the fight goes on'});
    if(who === 'foe' && f.teethPend) ask(f, {k:'teeth', q:`The Dragon\u2019s Teeth germinate: 6 or more`, n:2, hint:`${f.teethPend} warrior${f.teethPend > 1 ? 's' : ''} if it works`}); },
  askRes(c, st, f, A_, v, d, H){ const L_ = liveF(f), x = L_.find(y => y.i === f.tgt) || L_[0]; let r;
    if(A_.k === 'arm'){ if(v >= A_.th){ c.inv = c.inv.filter(n => !GREEK.includes(n)); H.chgLP(c, -20, {why:'the shattering armor'}); H.say(c, `You roll ${v}: the armor shatters.`); if(num(c.lp) <= 0) r = 'dead'; } else H.say(c, `You roll ${v}: the armor holds.`); }
    if(A_.k === 'roof'){ if(v <= 3){ H.say(c, `You roll ${v}: a roof prop goes, and the cave-in buries you both.`); c.lp = 0; r = 'dead'; } else H.say(c, `You roll ${v}: the roof holds.`); }
    if(A_.k === 'teeth'){ const n = f.teethPend; delete f.teethPend; if(v >= 6){ for(let i = 1; i <= n; i++) (f.allies = f.allies || []).push({k:'w' + i + '_' + num(f.rnd), n:`Dragon-tooth warrior ${i}`, lp:30, hit:6, dmg:3, arm:3, tank:true}); H.say(c, `You roll ${v}: ${n} warrior${n > 1 ? 's' : ''} grow${n > 1 ? '' : 's'} up out of the ground to fight for you.`); } else H.say(c, `You roll ${v}: nothing grows.`); }
    if(A_.k === 'spear'){ if(x && v >= 8){ const dm = Math.max(0, v - 8 + 10 - num(x.arm)); x.lp = Math.max(0, x.lp - dm); H.say(c, `You throw the spear (${v}): ${x.n} loses ${dm} (${x.lp} left).`); } else H.say(c, `You throw the spear (${v}): a miss.`); f.spearOut = num(f.rnd) + 3; F_(c).wpn = 'fist'; r = 'turn'; }
    if(A_.k === 'illu'){ if(v >= 11){ H.say(c, `You roll ${v}: a massive illusory flamestorm.`); const imm = (c.pp = c.pp || {}).illu = (c.pp.illu || {}); const B_ = L_.filter(y => !imm[y.id || y.n]); if(B_.length){ B_.forEach(y => ask(f, {k:'bel', i:y.i, q:`Does ${y.n} believe it? Above 3`, n:1, hint:'One die'})); } else { H.say(c, 'None of them can be fooled by it any more.'); r = 'turn'; } } else { H.say(c, `You roll ${v}: the spell does not activate.`); r = 'turn'; } }
    if(A_.k === 'bel'){ const y = f.list[A_.i]; if(v > 3){ y.lp = 0; y.dead = true; H.say(c, `${y.n} believes it, and is destroyed.`); } else { const imm = (c.pp = c.pp || {}).illu = (c.pp.illu || {}); imm[y.id || y.n] = 1; H.say(c, `${y.n} disbelieves it, and will never be fooled by it again.`); } if(!f.ask && !(f.asks || []).some(a => a.k === 'bel')) r = 'turn'; }
    if(A_.k === 'pigsp'){ if(v >= 4 && x){ Object.assign(x, {lp:15, hit:6, dmg:0, arm:0, n:x.n + ', now a pig'}); H.say(c, `You roll ${v}: your foe is a pig.`); } else H.say(c, `You roll ${v}: the spell fails, and it is gone.`); r = 'turn'; }
    if(A_.k === 'knifeM'){ if(v >= 5 && x){ x.lp = 0; x.dead = true; H.say(c, `You roll ${v}: the crystal knife strikes home, and the Mummy is destroyed; the blade shatters.`); } else H.say(c, `You roll ${v}: the blade shatters against the Mummy\u2019s magic.`); f.myT = num(f.myT) + 1; r = 'turn'; }
    if(A_.k === 'weak'){ if(v >= 6){ f.foeWeak = 1; H.say(c, `You roll ${v}: it hits, and your foe will score only half damage.`); } else H.say(c, `You roll ${v}: a miss.`); r = 'turn'; }
    nextAsk(f); return r; },
  fightActs(c, st, f, H){ const s = F_(c), o = [], y = st.you || {};
    if(!y.noWeapons && hasC(c, 'crystal knife') && f.youFirst && !num(f.myT)) o.push(['Strike with the crystal knife: it never misses and kills anything, then shatters', 'knife']);
    if(!y.noWeapons && hasC(c, 'spear') && !f.spearOut) o.push(['Throw the spear: 8 or more, +10 damage', 'spear']);
    if(!y.noMagic && hasC(c, 'Wallbanger scroll') && !f.wallOn) o.push(['Work the Wallbanger Ritual (half your LIFE POINTS, once)', 'wall']);
    if(!y.noMagic && hasC(c, 'Illusion Spell scroll')) o.push(['Cast the Illusion Spell: 11 or 12', 'illu']);
    if(!y.noMagic && hasC(c, 'Pig Spell scroll')) o.push(['Read the Pig Spell (once): 4 or more', 'pig']);
    if(!y.noMagic && hasC(c, 'weakening liquid')) o.push(['Throw the weakening liquid: 6 or more', 'weak']);
    if(!y.noMagic && num(c.teeth) > 0 && !f.teethPend) for(let n = 1; n <= num(c.teeth); n++) o.push([`Sow ${n} Dragon\u2019s ${n === 1 ? 'Tooth' : 'Teeth'} instead of striking`, 'teeth' + n]);
    if(s.product) o.push(['Say PRODUCTOVIT: straight to 34', 'product']);
    if(s.gnurl && !/^d/.test(c.g.sec)) o.push(['Call the Gnurlbash Monster to fight for you', 'gnurl']);
    return o; },
  allyOf(c, f, t){ const k = String(t).slice(5); return (f.allies || []).find(a => a.k === k && a.lp > 0) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, '');
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; } const dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  fnTargets(x){ if(x.f === 'arrive') return [String(x.to)]; if(x.f === 'sail') return [String(x.to), 'ce1', 'ce2', 'ce3', 'ce4', 'ce5', 'ce6']; if(x.f === 'ce') return ['ce1', 'ce2', 'ce3', 'ce4', 'ce5', 'ce6']; if(x.f === 'ceBack') return ISLES.map(i => String(i[0])).concat(['sea']);
    if(x.f === 'dead14') return ['40', '113', '122']; if(x.f === 'restart') return [String(x.to)]; if(x.f === 'kimono' || x.f === 'kimBribe') return ISLES.map(i => String(i[0])).concat(['sea']); if(x.f === 'chart') return ISLES.map(i => String(i[0])).concat(['ce1', 'ce2', 'ce3', 'ce4', 'ce5', 'ce6']); if(x.f === 'trap24') return ['9', '24b']; if(x.f === 'lock72') return ['17', '72b']; if(x.f === 'lift69') return ['43', '88']; if(x.f === 'swim88') return ['46', '64']; if(x.f === 'chase42') return ['75', '39', '59'];
    if(x.f === 'pillars') return ['32', '48']; if(x.f === 'royalGo' || x.f === 'pipDown' || x.f === 'royalWin') return ['10']; if(x.f === 'six180' || x.f === 'guards180') return ['114', '110']; if(x.f === 'dice106' || x.f === 'dice106b' || x.f === 'dice106c') return ['110', '149']; if(x.f === 'lostBack') return ['at122']; if(x.f === 'rexBribe' || x.f === 'rexFight') return ['191', '115']; if(x.f === 'shadRound' || x.f === 'shadGrip' || x.f === 'shadDrain' || x.f === 'shadZap') return ['117']; if(x.f === 'plan1') return PLAN1.map(p => String(p[0]));
    if(x.f === 'plan2') return (P2DOORS[String(x.at)] || []).concat(String(x.at) === '80' ? ['98'] : [], String(x.at) === '160' ? ['39'] : []);
    if(x.f === 'isle39') return ['51', '61', '112', '65', '120', '97', '88', 'at137']; if(x.f === 'siren') return [String(x.to), '116']; if(x.f === 'royal') return ['10']; if(x.f === 'amazons') return ['136', '110', '160', '98'];
    if(x.f === 'rex') return ['191', '115']; if(x.f === 'lost122') return ['153', 'at122']; if(x.f === 'shadows') return ['117']; if(x.f === 'cell114') return ['159']; if(x.f === 'dodge155') return ['200', '171']; return []; },
  rulings:[{k:'r24', q:'At 24, what if your two throws for LUCK are level?', why:'The book says what happens if the second throw is lower or higher, but not if they are equal.', a:'Throw both again', b:'The needle gets you, as if higher'},
    {k:'r88', q:'At 88, where does swimming out to the sheep lead?', why:'The book prints 64, which is a store of foodstuffs on the Argo; 46 is the dive into the lake.', a:'To 46, the dive', b:'To 64, as printed'}],
  pdfPage(sec, np){ const n = PG[String(sec)] || (/^d/.test(String(sec)) ? 106 : /^ce/.test(String(sec)) ? 110 : PG.start); return Math.min(np || 999, n); }
};
/* returning to the ship from an island: you row back to the Argo where it lies off that island */
for(const [isle] of ISLES){ def('at' + isle, note('Back aboard the Argo, off the island.'), fn('chart')); ISLE_OF['at' + isle] = isle; }
const reSea = (x, I) => { if(Array.isArray(x)) return x.forEach(y => reSea(y, I)); if(!x || typeof x !== 'object') return; if(x.t === 'goto' && x.to === 'sea') x.to = 'at' + I; for(const k in x) reSea(x[k], I); };
for(const k in S){ const I = ISLE_OF[k]; if(I && !/^at/.test(k)){ S[k].s = JSON.parse(JSON.stringify(S[k].s)); reSea(S[k].s, I); } }
window.BOOKS.gq4 = book;
})();
