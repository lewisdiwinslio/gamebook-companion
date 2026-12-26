const RULINGS = [
  ['Talents', 'Before you set out, choose three of the seven Talents. Where the book asks whether you have a Talent, the guide offers it only if you do; you may always choose not to use one.'],
  ['EVIL', 'You start with 0 EVIL. The guide keeps your score and rolls against it where the book tells you to.'],
  ['Your equipment', 'Nightbane, your sword; no armor; 10 Gold Pieces; Provisions for 5 meals; a silver Cross; three vials of Holy Water.'],
  ['Eating and potions', 'Out of a fight you may eat a meal (up to 4 Stamina) or drink the Potion of Destiny whenever you like: they are offered among your choices. The Potion of Heroism is offered at the start of a fight.'],
  ['Numbers the book hides', 'Where the book tells you to turn to a paragraph you noted (the cave on the Parchment), the guide offers it in the place it applies once you have what it needs.']
];
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const TL = Object.keys(TN);
const TD = {tBanish:'repel or destroy some Undead', tVeil:'become unseen for a short while (each use adds EVIL)', tHeal:'heal wounds and illness in others', tCircle:'draw a circle most Demons cannot enter', tMed:'commune with your gods in a calm place', tSense:'feel when certain Demons are near', tSpeak:'understand the Demon tongue'};
const DEMON = /Demon|Myurr|Servant|Shape-shifter/;
const SWORD = n => ({n:n || 'Sword', atk:0, dmg:2, sword:true, edge:true});
const MAZE = {386:[['Circle', 365], ['Heptagon', 166], ['Hexagon', 341], ['Pentagon', 118], ['Square', 58], ['Triangle', 312]],
  365:[['Circle', 50], ['Heptagon', 15], ['Hexagon', 196], ['Pentagon', 39], ['Square', 11], ['Triangle', 167]],
  167:[['Circle', 389], ['Heptagon', 333], ['Hexagon', 26], ['Pentagon', 330], ['Square', 201], ['Triangle', 158]],
  201:[['Circle', 116], ['Heptagon', 385], ['Hexagon', 223], ['Pentagon', 396], ['Square', 179], ['Triangle', 187]],
  396:[['Circle', 193], ['Heptagon', 211], ['Hexagon', 279], ['Pentagon', 342], ['Square', 229], ['Triangle', 302]],
  279:[['Circle', 242], ['Heptagon', 79], ['Hexagon', 18], ['Pentagon', 37], ['Square', 56], ['Triangle', 327]]};
const RIGHT = new Set([365, 167, 201, 396, 279, 79]);
const OBJ = [['the candles', 111, 'd111'], ['the chalice', 284, 'd284'], ['the crystal ball', 77, 'd77'], ['the dagger', 355, 'd355'], ['the book', 210, 'd210'], ['the pyramid of bones', 273, '']];
const FARM = ['You', 'Your Cross', 'Tom', 'Gertrude', 'Kate'];
const ZOMB = [['First Zombie', 6, 6], ['Second Zombie', 7, 5], ['Third Zombie', 5, 7]];
const fnx = {
  evil(c, s, h){ const F = F0(c); F.evil = num(F.evil) + num(s.n); h.say(c, `EVIL +${s.n}${s.why ? ' (' + s.why + ')' : ''}: now ${F.evil}.`); return []; },
  hw(c, s, h){ const F = F0(c), b = num(F.hw); F.hw = Math.max(0, b + num(s.n)); if(F.hw < b) h.say(c, `You use ${b - F.hw} vial${b - F.hw === 1 ? '' : 's'} of Holy Water (${F.hw} left).`); return []; },
  evT(c, s, h){ const F = F0(c), r = h.roll(s.d), t = r.reduce((a, b) => a + b, 0) + num(s.add), e = num(F.evil), ok = t <= e; h.rec(s.q || 'Roll against your EVIL', r, 6, num(s.add), ok ? 'not over your EVIL' : 'over your EVIL'); h.say(c, `You roll ${t} against your EVIL of ${e}.`); return [to(ok ? s.y : s.n)]; },
  talPick(c){ const F = F0(c), have = TL.filter(k => F[k]); if(have.length >= 3) return [note('Your Talents: ' + have.map(k => TN[k]).join(', ') + '.')];
    return [ch(`Choose your Talents (${have.length + 1} of 3)`, ...TL.filter(k => !F[k]).map(k => [`${TN[k]}: ${TD[k]}`, [flag(k), fn('talPick')]]))]; },
  talGain(c){ const F = F0(c), L = TL.filter(k => !F[k]); if(!L.length) return [note('You already have every Talent.')]; return [ch('You gain one extra Talent of your choice.', ...L.map(k => [TN[k], [flag(k), note(`You now have the ${TN[k]} Talent.`)]]))]; },
  loseTal(c){ const F = F0(c), L = TL.filter(k => F[k]); if(!L.length) return []; return [ch('Cross one Talent of your choice off your Adventure Sheet.', ...L.map(k => [TN[k], [unflag(k), note(`You can no longer use ${TN[k]}.`)]]))]; },
  lose9(c, s, h){ const F = F0(c); if(c.sorW){ c.sorW = null; F.sk9 = 1; h.chg(c, 'sk', -1, {why:'no sword'}); } c.gold = 0; h.say(c, 'Your sword and all your gold are gone: Skill −1 until you find another weapon.'); return []; },
  newSword(c, s, h){ const F = F0(c); if(!c.sorW){ c.sorW = SWORD('Sword'); h.say(c, 'You are given a new sword.'); if(F.sk9){ delete F.sk9; h.chg(c, 'sk', 1, {why:'a sword again'}); } } return []; },
  mill293(c, s, h){ h.addItem(c, 'Potion of Destiny'); h.say(c, 'Potion of Destiny: drink it at any time except in a battle to restore 4 Luck.'); fnx.newSword(c, s, h); c.gold = num(c.gold) + 5; h.say(c, `+5 Gold Pieces. Gold ${c.gold}.`); return []; },
  drop106(c, s, h){ if(h.rul(c, 'r106') !== 'b' || !c.sorW) return []; c.sorW = null; h.say(c, 'Your sword is lost: −1 in battle until you find another weapon.'); return []; },
  belong46(c, s, h){ if(h.rul(c, 'r46') !== 'b') return []; const F = F0(c); c.inv = []; c.prov = 0; F.hw = 0; h.say(c, 'You leave your backpack and all it holds by the fire.'); return []; },
  seize369(c, s, h){ const F = F0(c); const b = h.rul(c, 'r369') === 'b'; c.inv = []; c.sorW = null; if(!b){ c.gold = 0; c.prov = 0; F.hw = 0; } h.say(c, b ? 'The Orc takes your sword and every item you carry.' : 'The Orc takes all your equipment: sword, gold, Provisions, Holy Water and every item.'); h.say(c, 'In any battle, −1 to your Skill until you find a new weapon.'); return []; },
  strip336(c, s, h){ const F = F0(c); h.dropItem(c, 'Cross'); h.dropItem(c, 'Demon-Slaying Sword'); if(num(F.hw)) h.say(c, 'Your Holy Water is torn away.'); F.hw = 0; if(num(c.prov)) h.say(c, 'Your Provisions are snatched away.'); c.prov = 0; return []; },
  hw50(c){ const F = F0(c); if(num(F.hw) > 0) return [hwUse(1), SKT(359, 50, 'Throw another vial: two dice against your Skill')]; return [note('You have no Holy Water left.'), to(70)]; },
  trap286(c){ const F = F0(c), o = [];
    if(hasI(c, 'Holy Amulet')) o.push(['Place the Holy Amulet here', [drop('Holy Amulet'), to(359)]]);
    if(num(F.hw) > 0) o.push(['Throw a vial of Holy Water in front of the trapdoor', [hwUse(1), SKT(359, 50, 'The vial: two dice against your Skill')]]);
    if(!o.length) o.push(['You have neither the Amulet nor any Holy Water', [to(70)]]);
    return [ch('You must seal the trapdoor with a magical barrier.', ...o)]; },
  fail164(c){ const F = F0(c); return [ch('The Holy Water has no effect.', ['Throw in another vial', 164, 'n:hw>=1'], ['Attack the mouth with your sword', 305], ['Throw your Cross into it', 27, 'has:Cross'], ['Leave it and face the Death-Stone', 191])]; },
  words59(c){ const F = F0(c), n = num(F.hw); return n > 0 ? [{t:'num', q:`How many of your ${n} vials of Holy Water will you use? (1 point each)`, k:'v59', min:0, max:n, btn:'Use them', simAns:n}, fn('w59b')] : [fn('w59b')]; },
  w59b(c, s, h){ const F = F0(c), v = Math.min(num(F.v59), num(F.hw)); delete F.v59; F.hw = num(F.hw) - v; const P = [];
    if(hasI(c, 'Cross')) P.push(['a Cross', 1]); if(v) P.push([`${v} vial${v === 1 ? '' : 's'} of Holy Water`, v]); if(F.tSpeak) P.push(['SPEAK DEMON', 1]); if(F.tCircle) P.push(['HOLY CIRCLE', 2]);
    if(F.mouth) P.push(['sealing the worm-mouth', 2]); if(F.red) P.push(['the Red Dial', 4]); if(F.blue) P.push(['the Blue Dial', 2]); if(F.green) P.push(['the Green Dial', 1]);
    F.pts59 = P.reduce((a, x) => a + x[1], 0); h.say(c, `Your points: ${P.length ? P.map(x => `${x[0]} ${x[1]}`).join(', ') : 'none'}. Total ${F.pts59}.`); return [fn('w59r')]; },
  w59r(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], ok = t <= num(F.pts59); h.rec('The Seven Words: two dice against your points', r, 6, 0, ok ? 'not over your points' : 'over your points'); h.say(c, `You roll ${t} against ${num(F.pts59)} points.`); return [to(ok ? 287 : 52)]; },
  words287(c){ const F = F0(c); return [sk(1, 'the Seven Words', {init:true}), lk(2, 'the Seven Words', {init:true})].concat(F.tCircle ? [note('Your HOLY CIRCLE Talent spares you the taint.')] : [ev(1, 'touching the ancient dark gods')]).concat([ch('A raft floats on a stream two miles north.', ['Take the raft downriver towards Stanford', 223], ['Follow the road north', 229])]); },
  blast163(c){ if(hasI(c, 'Demon-Slaying Sword') || hasI(c, 'Branner’s Ring')) return [note(hasI(c, 'Demon-Slaying Sword') ? 'The Demon-Slaying sword protects you.' : 'Branner’s Ring protects you.'), to(400)]; return [fn('blast163r')]; },
  blast163r(c, s, h){ const r = h.roll(2), t = r[0] + r[1]; h.rec('The blast: two dice from your Stamina', r, 6, 0); c.st = num(c.st) - t; h.say(c, `The blast costs you ${t} Stamina.`); if(num(c.st) <= 0){ c.st = 0; return [to(384)]; } h.say(c, `Stamina ${c.st}.`); return [to(400)]; },
  sludge304(c){ return [st(-2, 'the black sludge'), sk(-1, 'the black sludge'), LK(372, [fn('sludge304')], 'Test your Luck')]; },
  skull208(c){ return [LK(371, [st(-3, 'the eye beams'), ch('The skull blasts you.', ['Test your Luck again', [fn('skull208')]], ['Run from the cave to the northerly road', 58])], 'Fight the flying skull: Test your Luck')]; },
  knives(c, s){ const F = F0(c); F.kDest = s.go || s.to; return [{t:'roll', d:'1d6', k:'kN', q:'Roll one die: how many knives attack you', tbl:[[1, 6, [fn('knife')]]]}]; },
  knife(c, s, h){ const F = F0(c); if(num(F.kN) <= 0){ const d = F.kDest; delete F.kDest; return num(d) === 256 ? [ch('The knives are spent.', ['Rush over to the armor', 109], ['Leave the room', 169])] : [to(d)]; } return [fn('knifeR')]; },
  knifeR(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec(`A knife: two dice against your Skill (${F.kN} left)`, r, 6, 0, ok ? 'deflected' : 'hit'); F.kN = num(F.kN) - 1; if(!ok){ if(h.hurt(c, 2, 'a knife')) return 'stop'; } else h.say(c, `You deflect the knife (${t}).`); return [fn('knife')]; },
  eye(c, s){ const F = F0(c); F.eyeMax = s.max; F.eyeHit = s.hit; F.eyeMiss = s.miss; F.eyeK = 0; return [ch(`The Baleful Eye’s gaze sweeps towards you. Choose a number from 1 to 6; you then roll one die up to ${s.max} times.`, ...[1, 2, 3, 4, 5, 6].map(n => [String(n), [flag('eyeN', n), fn('eyeR')]]))]; },
  eyeR(c, s, h){ const F = F0(c), r = h.roll(1), n = num(F.eyeN); F.eyeK = num(F.eyeK) + 1; h.rec(`The Eye: roll ${F.eyeK} of ${F.eyeMax} (you chose ${n})`, r, 6, 0, r[0] === n ? 'the Eye sees you' : 'missed'); if(r[0] === n) return [to(F.eyeHit)]; if(F.eyeK >= num(F.eyeMax)){ h.say(c, 'The Eye’s gaze passes you by.'); return [to(F.eyeMiss)]; } return [fn('eyeR')]; },
  coins194(c, s, h){ const F = F0(c), n = Math.min(num(F.coins), num(c.gold)); c.gold = num(c.gold) - n; F.thrown = n; delete F.coins; h.say(c, `You throw ${n} Gold Piece${n === 1 ? '' : 's'}. Gold ${c.gold}.`); return [to(340)]; },
  roll340(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], ok = t <= num(F.thrown); h.rec('Two dice against the coins you threw', r, 6, 0, ok ? 'they scramble for the gold' : 'not enough'); return [to(ok ? 276 : 296)]; },
  offer320(c, s, h){ const F = F0(c); F.offer = Math.min(num(F.offer), num(c.gold)); h.say(c, `You offer ${F.offer} Gold Piece${F.offer === 1 ? '' : 's'}.`); return [to(84)]; },
  bribe84(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], n = num(F.offer), ok = t <= n; h.rec('Two dice against the Gold Pieces you offered', r, 6, 0, ok ? 'he takes the bribe' : 'he refuses'); if(ok){ c.gold = Math.max(0, num(c.gold) - n); h.say(c, `He takes your ${n} Gold Pieces. Gold ${c.gold}.`); } return [to(ok ? 209 : 106)]; },
  farm156(c){ const F = F0(c); F.fp = {}; return [fn('farmPos', {i:0})]; },
  farmPos(c, s){ const F = F0(c), used = Object.values(F.fp || {}), i = num(s.i); if(i >= FARM.length) return [note(`Entrances: ${FARM.map((w, j) => `${w} ${F.fp[j]}`).join(', ')}; entrance ${[1, 2, 3, 4, 5, 6].find(n => !used.includes(n))} is unguarded.`), fn('farmRoll')];
    return [ch(`Which entrance will ${i === 0 ? 'you guard' : i === 1 ? 'your Cross hang over' : FARM[i] + ' guard'}?`, ...[1, 2, 3, 4, 5, 6].filter(n => !used.includes(n)).map(n => [`Entrance ${n}`, [fn('farmSet', {i, n})]]))]; },
  farmSet(c, s){ const F = F0(c); F.fp[s.i] = s.n; return [fn('farmPos', {i:num(s.i) + 1})]; },
  farmRoll(c, s, h){ const F = F0(c), r = h.roll(8), at = n => r.filter(x => x === n).length; h.rec('Eight Skeletons: one die each for the entrance it attacks', r, 6, 0);
    const p = F.fp, you = at(p[0]), inn = Math.max(0, at(p[2]) - 1) + Math.max(0, at(p[3]) - 2) + Math.max(0, at(p[4]) - 1) + at([1, 2, 3, 4, 5, 6].find(n => !Object.values(p).includes(n)));
    F.ent156 = inn; h.say(c, `${at(p[1])} pass under your Cross and are destroyed. ${you} come at you. ${inn} get into the farmhouse.`);
    const next = inn > 0 ? 193 : 129;
    if(!you) return [to(next)];
    return [fight(Array.from({length:you}, (_, k) => foe(`Skeleton ${k + 1}`, 7, 6)), {skMod:1, win:next})]; },
  sk117(c){ return [{t:'roll', d:'1d6', k:'ban117', q:'BANISH UNDEAD: one die for the Skeletons you destroy', tbl:[[1, 6, [fn('sk117b')]]]}]; },
  sk117b(c, s, h){ const F = F0(c), n = Math.max(0, num(F.ent156) - num(F.ban117)); h.say(c, n ? `${n} Skeleton${n === 1 ? '' : 's'} remain.` : 'You destroy them all.'); return n ? [fight(Array.from({length:n}, (_, k) => foe(`Skeleton ${k + 1}`, 7, 6)), {mode:'all', win:129})] : [to(129)]; },
  sk211(c){ const F = F0(c), n = Math.max(1, num(F.ent156)); return [fight(Array.from({length:n}, (_, k) => foe(`Skeleton ${k + 1}`, 7, 6)), {mode:'all', win:129})]; },
  z204(c){ return [{t:'roll', d:'1d6', k:'z204', q:'BANISH UNDEAD: one die for the Zombies that succumb', tbl:[[1, 2, [fn('z204b')]], [3, 6, [note('All three Zombies are banished.'), to(182)]]]}]; },
  z204b(c, s, h){ const F = F0(c); F.zDone = num(F.z204); h.say(c, `${F.zDone} Zombie${F.zDone === 1 ? '' : 's'} succumb.`); return [to(328)]; },
  z328(c){ const F = F0(c), d = num(F.zDone); delete F.zDone; F.zL = d === 1 ? [2, 1] : d === 2 ? [2] : [0, 1, 2]; F.zDmg = [0, 0, 0];
    const n = num(F.hw); return n > 0 ? [{t:'num', q:`Throw vials of Holy Water first: how many of your ${n}?`, k:'v328', min:0, max:n, btn:'Throw them', simAns:Math.min(n, 2)}, fn('z328b')] : [fn('z328f')]; },
  z328b(c, s, h){ const F = F0(c), v = Math.min(num(F.v328), num(F.hw)); delete F.v328; if(!v) return [fn('z328f')]; F.hw = num(F.hw) - v; F.zV = v; h.say(c, `You throw ${v} vial${v === 1 ? '' : 's'} (${F.hw} left).`); return [fn('z328r')]; },
  z328r(c, s, h){ const F = F0(c), r = h.roll(F.zV), t = r.reduce((a, b) => a + b, 0); h.rec('The Holy Water: one die per vial', r, 6, 0); F.zLeft = t; h.say(c, `${t} Stamina to divide among the Zombies as you like.`); return [fn('zA', {i:0})]; },
  zA(c, s){ const F = F0(c), i = num(s.i), L = F.zL; if(i >= L.length || num(F.zLeft) <= 0) return [fn('z328f')]; const z = ZOMB[L[i]];
    if(i === L.length - 1){ F.zDmg[L[i]] += num(F.zLeft); F.zLeft = 0; return [fn('z328f')]; }
    return [{t:'num', q:`How much of the ${F.zLeft} goes to the ${z[0]} (Stamina ${z[2]})?`, k:'zv', min:0, max:F.zLeft, btn:'Give it', simAns:Math.min(z[2], num(F.zLeft))}, fn('zB', {i})]; },
  zB(c, s){ const F = F0(c), i = num(s.i), v = Math.min(num(F.zv), num(F.zLeft)); delete F.zv; F.zDmg[F.zL[i]] += v; F.zLeft = num(F.zLeft) - v; return [fn('zA', {i:i + 1})]; },
  z328f(c, s, h){ const F = F0(c), L = F.zL.filter(k => ZOMB[k][2] - F.zDmg[k] > 0), dead = F.zL.filter(k => ZOMB[k][2] - F.zDmg[k] <= 0);
    if(dead.length) h.say(c, `${dead.map(k => ZOMB[k][0]).join(' and ')} ${dead.length === 1 ? 'is' : 'are'} destroyed by the Holy Water.`);
    const foes = L.map(k => foe(ZOMB[k][0], ZOMB[k][1], ZOMB[k][2] - F.zDmg[k])); delete F.zL; delete F.zDmg; delete F.zLeft; delete F.zV;
    return foes.length ? [fight(foes, {win:182})] : [to(182)]; },
  abSave(c){ const F = F0(c); F.abSt = Math.max(1, num(F._foeSt) || 13); return []; },
  ab248(c){ const F = F0(c), n = num(F.abSt) || 13; return [note(`The Abomination keeps its Stamina of ${n}. If its Attack Strength is ever 5 or more higher than yours, it drags you to its jaws.`), fight(foe('Abomination', 10, n), {onRound:'ab54', win:285})]; },
  ab54(c, st, f){ const a = f.as; if(!a || a.rnd !== f.rnd || f._t54 === f.rnd) return; f._t54 = f.rnd; const t = Object.values(a.them)[0]; if(num(t) - num(a.you) >= 5) return [to(54)]; },
  knock250(c, st, f, H){ const a = f.as; if(!a || a.rnd !== f.rnd || f._t250 === f.rnd) return; f._t250 = f.rnd; const t = Object.values(a.them)[0]; if(num(a.you) - num(t) >= 5){ H.say(c, 'You knock the Orc from the cart.'); return [to(294)]; } },
  twoRow(c, st, f, H){ if(f._tr === f.rnd) return; f._tr = f.rnd; const L = f.last, id = L && L.t === 'hit' ? L.id : null;
    if(id != null && f._ph === id && f._phr === f.rnd - 1){ const x = f.foes.find(y => y.id === id); if(x && x.st > 0){ x.st = 0; H.say(c, `Two wounds in a row: ${x.n} is destroyed.`); } f._ph = null; }
    else { f._ph = id; f._phr = f.rnd; } },
  eye307(c, st, f, r, H){ if(!f.foes.some(x => x.st > 0)) return null; if(!r) return {label:'Roll one die: on a 6 the tentacles drag you into the Eye’s gaze', n:1}; if(r[0] === 6) return {end:[end('dead', 'The tentacles pull you into the Eye’s gaze.')]}; H.say(c, 'The tentacles do not get a grip on you.'); return null; },
  maze386(c, s, h){ const F = F0(c); F.m386 = num(F.m386) + 1; const lim = h.rul(c, 'r386') === 'b' ? 4 : 3; if(F.m386 >= lim) return [end('dead', 'You are trapped in the Sorcerer’s prison for all eternity.')];
    if(F.m386 > 1) h.say(c, `Back in the Sorcerer’s prison: attempt ${F.m386} of ${lim - 1}.`); return [fn('door', {at:386})]; },
  door(c, s){ const at = num(s.at), O = MAZE[at]; return [ch(at === 386 ? 'Six portals float round the Key to Space.' : 'You have passed through the correct door. Choose the next.', ...O.map(([nm, t]) => [`The ${nm}`, RIGHT.has(t) ? [to(t)] : [note(`The ${nm} leads to a paragraph from elsewhere in the adventure (${t}). As the book says, you do not follow it: you are back in the Sorcerer’s prison.`), to(386)]]))]; },
  my398(c){ const F = F0(c), m = F._mid && F._mid.my398; return [note(m ? 'The fight with Myurr goes on.' : 'Only a magical weapon harms Myurr: win a round with an ordinary one and nothing happens. His four arms attack twice a round; only your first attack can wound him. Each round you may instead throw a vial of Holy Water or try to destroy one of the objects.'), fight([foe('Myurr', 14, 25), foe('Myurr (his second pair of arms)', 14, 25)], {mode:'all', shared:1, key:'my398', my:1, win:400})]; },
  mySave(c){ const F = F0(c); F._mid = F._mid || {}; F._mid.my398 = {foes:(F._foeSts || []).slice(), champs:[], allies:[], rnd:num(F._fRounds)}; return []; },
  newKit(c){ return []; }
};
const fnDice = {evT:(c, s) => [s.q || 'Roll against your EVIL', s.d, `EVIL ${num(F0(c).evil)}`], w59r:(c) => ['The Seven Words: two dice against your points', 2, `${num(F0(c).pts59)} points`], blast163r:() => ['The blast: two dice from your Stamina', 2, ''],
  knifeR:(c) => [`A knife: two dice against your Skill (${num(F0(c).kN)} left)`, 2, `Skill ${num(c.sk)}`], eyeR:(c) => [`The Eye: roll ${num(F0(c).eyeK) + 1} of ${num(F0(c).eyeMax)} (you chose ${num(F0(c).eyeN)})`, 1, ''],
  roll340:() => ['Two dice against the coins you threw', 2, ''], bribe84:() => ['Two dice against the Gold Pieces you offered', 2, ''], farmRoll:() => ['Eight Skeletons: one die each for the entrance it attacks', 8, ''], z328r:(c) => ['The Holy Water: one die per vial', num(F0(c).zV), '']};
const book0 = {id:'ff:40', sys:'ff', title:'Dead of Night', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, potion:false, gold0:10, prov0:5,
  rulings:[
    {k:'r386', q:'Paragraph 386: you are allowed two attempts to escape the Sorcerer’s prison, and fail “if you return to this paragraph for a third time”.', why:'Two attempts suggests you fail on your second return (your third visit); the words “return for a third time” suggest a third return.', a:'Two attempts: you are trapped on your third visit', b:'You are trapped on your third return (fourth visit)'},
    {k:'r46', q:'Paragraph 46: you flee the monster “leaving all your belongings behind”.', why:'The book does not say whether this means your camp things or your backpack and all it holds.', a:'Your camp things only: you keep your sword and pack', b:'Your backpack and all it holds (you keep your sword)'},
    {k:'r369', q:'Paragraph 369: the Orc “takes all your equipment, leaving only your clothes behind”.', why:'The book does not say whether this includes your gold, Provisions and Holy Water.', a:'Everything: sword, items, gold, Provisions and Holy Water', b:'Your sword and items only'},
    {k:'r106', q:'Paragraph 106: knowing it is useless to resist, you throw down your sword before the Orcs tie you up.', why:'The book does not tell you to cross the sword off, as it does at 369.', a:'You keep your sword: the book does not tell you to cross it off', b:'The sword is lost: −1 in battle until you find another weapon'},
    {k:'r84', q:'Paragraphs 320 and 84: you offer the Orc a bribe.', why:'The book does not say whether he keeps the gold if he refuses.', a:'He takes the gold only if he accepts', b:'He takes the gold only if he accepts'},
    {k:'r286', q:'Paragraph 286: you must seal the trapdoor with the Holy Amulet or a vial of Holy Water.', why:'The book does not say what happens if you have neither.', a:'With neither, the trapdoor cannot be sealed: turn to 70', b:'With neither, the trapdoor cannot be sealed: turn to 70'}],
  kit:['Cross'], weapon:'Nightbane',
  kitText:'Nightbane, your sword; no armor; 10 Gold Pieces; a backpack with Provisions for 5 meals, a silver Cross and three vials of Holy Water. EVIL starts at 0. You choose three Talents before you set out.',
  startLine:'Riding home to Crowford on Godsfire.',
  onRoll(c){ const F = F0(c); F.evil = 0; F.hw = 3; c.gold = 10; c.prov = 5; c.inv = ['Cross']; c.sorW = SWORD('Nightbane'); },
  setupRows(c){ const F = F0(c); return [['Holy Water', `${num(F.hw)} vials`], ['EVIL', String(num(F.evil))]]; },
  noWeapon(c){ return F0(c).sk9 ? 0 : -1; },
  test(c, t){ const F = F0(c); if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk'){ if(hasI(c, 'Demon-Slaying Sword') && x && DEMON.test(x.n)) return v + 4; return v; }
    if(kind === 'dmg'){ if(st.my && !hasI(c, 'Demon-Slaying Sword')) return 0; return v; }
    return v; },
  fightActs(c, st, f){ const A2 = [], L = f.last, F = F0(c);
    if(f.rnd === 0 && hasI(c, 'Potion of Heroism') && !st._hero) A2.push({label:'Drink the Potion of Heroism (2 Stamina, and Skill +2 for this battle)', noRoll:1, run:(c, f, r, h) => { st._hero = 1; h.dropItem(c, 'Potion of Heroism'); h.chg(c, 'st', 2, {why:'the Potion of Heroism'}); f.skB = num(f.skB) + 2; h.say(c, 'Skill +2 for this battle.'); return null; }});
    if(st.ogre && L && !L.luck && f.foes[0].st > 0 && num(c.lk) > 0){
      if(L.t === 'hit') A2.push({label:'Test your Luck on that wound: Lucky, it does 2; Unlucky, none', n:2, run:(c, f, r, h) => { L.luck = 1; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); const x = f.foes[0]; if(ok){ x.st -= 1; h.say(c, `Lucky (${t}): 2 points in all. Ogre Stamina ${Math.max(0, x.st)}. Luck ${c.lk}.`); } else { x.st += 1; h.say(c, `Unlucky (${t}): the blow does nothing. Ogre Stamina ${x.st}. Luck ${c.lk}.`); } if(x.st <= 0) return [ch('The Ogre is dead.', ['Tip the scales to the left', 29], ['Tip the scales to the right', 397])]; return null; }});
      if(L.t === 'wound') A2.push({label:'Test your Luck on that wound: Lucky, 1 less; Unlucky, 1 more', n:2, run:(c, f, r, h) => { L.luck = 1; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ c.st = num(c.st) + 1; h.say(c, `Lucky (${t}): you take 1 less. Stamina ${c.st}. Luck ${c.lk}.`); } else { h.chg(c, 'st', -1, {quiet:true}); h.say(c, `Unlucky (${t}): 1 more. Stamina ${c.st}. Luck ${c.lk}.`); if(num(c.st) <= 0) return 'dead'; } return null; }}); }
    if(st.my){
      if(num(F.hw) > 0) A2.push({label:`Throw a vial of Holy Water at Myurr this round instead (${F.hw} left): two dice against your Skill; a hit takes one die from his Stamina, and he cannot attack you this round`, n:3, hint:'The first two dice are the throw, the third the damage.', run:(c, f, r, h) => { F.hw = num(F.hw) - 1; f.rnd++; const t = r[0] + r[1]; if(t <= num(c.sk)){ for(const x of f.foes) x.st -= r[2]; h.say(c, `Round ${f.rnd}: a direct hit (${t}): Myurr −${r[2]}, Stamina ${Math.max(0, f.foes[0].st)}. He is held at bay.`); if(f.foes[0].st <= 0) return [to(400)]; } else h.say(c, `Round ${f.rnd}: the vial misses (${t}). Myurr is held at bay.`); return null; }});
      for(const [nm, to_, k] of OBJ) if(!k || !F[k]) A2.push({label:`Dodge him and destroy ${nm}`, noRoll:1, run:() => [fn('mySave'), to(to_)]});
      if(F.tVeil) A2.push({label:'Use the DARK VEIL Talent to attack Myurr unseen', noRoll:1, run:() => [to(278)]}); }
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(hasI(c, 'Potion of Destiny') && num(c.lk) < num(c.lkI)) o.push(['Drink the Potion of Destiny (4 Luck)', [drop('Potion of Destiny'), lk(4, 'the Potion of Destiny')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['EVIL', String(num(F.evil))], ['Holy Water', `${num(F.hw)} vial${num(F.hw) === 1 ? '' : 's'}`]];
    const t = TL.filter(k => F[k]).map(k => TN[k]); r.push(['Talents', t.length ? t.join(', ') : 'none yet']);
    const n = []; if(F.samatz) n.push('the name Samatz'); if(F.parch) n.push('the cave on the Parchment (150)'); if(F.orc) n.push('disguised as an Orc'); if(F.mouth) n.push('worm-mouth sealed'); if(F.red) n.push('Red Dial turned'); if(F.blue) n.push('Blue Dial turned'); if(F.green) n.push('Green Dial turned'); if(F.eyeFire) n.push('the watchtower burns');
    if(n.length) r.push(['Notes', n.join('; ')]); if(F.sk9) r.push(['No sword', 'Skill −1 until you find one']); else if(!c.sorW) r.push(['No weapon', '−1 in battle']); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {lose9:[], talPick:['1'], hw50:['359', '50', '70'], trap286:['359', '50', '70'], fail164:['164', '305', '27', '191'], words59:['287', '52'], w59b:['287', '52'], w59r:['287', '52'], words287:['223', '229'], blast163:['400', '384'], blast163r:['400', '384'],
  sludge304:['372'], skull208:['371', '58'], coins194:['340'], roll340:['276', '296'], offer320:['84'], bribe84:['209', '106'], farm156:['193', '129'], farmPos:['193', '129'], farmSet:['193', '129'], farmRoll:['193', '129'],
  sk117:['129'], sk117b:['129'], sk211:['129'], z204:['182', '328'], z204b:['328'], z328:['182'], z328b:['182'], z328r:['182'], zA:['182'], zB:['182'], z328f:['182'], ab248:['54', '285'], maze386:['365', '386'], my398:['400', '111', '284', '77', '355', '210', '273', '278']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to', 'hit', 'miss', 'go']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); } if(x.f === 'knives'){ x.to2 = x.go ? ['109', '169'] : [String(x.to)]; return; } if(x.f === 'door'){ for(const [, t] of MAZE[x.at]) if(RIGHT.has(t)) o.push(String(t)); o.push('386'); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff40 = book0;
})();
