const RULINGS = [
  ['Faith', 'You start with 1 Faith point; it has no Initial score and can rise or fall without limit. Where the book has you roll one die (plus a number) against your Faith, the guide asks you to roll and compares it for you.'],
  ['Infection', 'Your Infection score starts when you enter Aryll (162). The guide adds to it where the book says. The Beggar’s Curse adds 1 more to every addition; eating Aramance or Tagrin takes 1 off every addition. If it reaches 15 the guide takes you to 13 (out of a fight), and the Heal-all brings you back where you were.'],
  ['Herbs and potions', 'The guide keeps every herb you gather or buy as an item. Sam Boggart (380) can make two potions from them, each ingredient used once; mistletoe counts for a potion only if you cut it with the Golden Sickle. The potions, the Heal-all, the Healing Salve and the spring water are offered among your choices when they can be used.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Equinox Stone, the hags’ chant, Cynric’s riddle, the password, the falconer’s command, a page in Sam’s book or of the Grimoire, the number on a key), the guide asks you for it and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['The Amulet of Bravery', 'For the two fights after you put it on, the guide adds 1 to your Attack Strength.'],
  ['Fights with extra rules', 'The guide rolls the extra dice the book asks for: the Lurcher’s throttling, the Master Brigand’s second sword, the Enchantress’s spellbinding glance, the Kurakil’s tail, the Barrow Guard’s battle-axe, the Bedlam Hags’ gale and the Demon Bat’s grip. When the Rogue Captain wins two rounds in a row, his free blow (2 Stamina) is taken at once.'],
  ['The Giant Cockroach (74)', 'Each of your hits does 1 Stamina. If you use Luck after a hit the guide gives 2 when Lucky and none when Unlucky, as the book says.'],
  ['The Fetch (5)', 'If you fight the Fetch with Deliverer, the Blessed Blade loses its powers: the guide treats it as an ordinary sword from then on.'],
  ['No token of Goodness (276)', 'If you have neither the Ilithorn Rose nor any token of Good, the book gives no way on; the guide has Karad storm out, as when you are Unlucky (48).'],
  ['Eclipse (246)', 'The guide plays Drogo’s board game with you on the board shown in the book: you roll for yourself and for Drogo in turn, and the guide moves the tokens and keeps the counters.']
];
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const HERBS = ['Madder', 'Belladonna', 'Scarlet Lady', 'Drake Nettle', 'Phoenix Grass', 'Tagrin', 'Sprite Weed', 'Frostflower', 'Eyebright', 'Toadwort', 'Scrallus', 'Mudcap', 'Driggen', 'Malague', 'Death’s Shroud', 'Mistletoe', 'Mistletoe (cut with the Golden Sickle)', 'Skullsgrig', 'Glebe Balm', 'Aramance', 'Garlic', 'Wolfsbane'];
const PZA = {equinox:7, hags:27, riddle151:41, password:200, falcon:12, clearsee:385, salamander:116, venomsbane:331, key252:252, page376:376};
const meal = c => { if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } return ''; };
const skNow = c => num(c.sk);
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const d6r = () => 1 + Math.floor(Math.random() * 6);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, num(s.add), ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod) + num(s.add), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  skPlus(c, s, h){ return [fn('skR', {y:A(s.y), n:A(s.n), add:s.add, q:s.q || `Test your Skill, adding ${s.add}`})]; },
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:a || 1}]; },
  provUp(c, s, h){ c.prov = num(c.prov) + num(s.n); h.say(c, `Provisions: ${c.prov}.`); return []; },
  faith(c, s, h){ const F = F0(c); F.faith = num(F.faith) + num(s.by); h.say(c, `Faith ${s.by >= 0 ? '+' : ''}${s.by}: ${F.faith}.`); return []; },
  skBoth(c, s, h){ c.skI = num(c.skI) + num(s.n); c.sk = Math.min(num(c.skI), num(c.sk) + num(s.n)); h.say(c, `Initial Skill ${c.skI}, Skill ${c.sk}.`); return []; },
  goldDie(c, s, h){ return [dz('gd', '1d6', `Roll one die and add ${s.plus}: the Gold Pieces you pick up`), fn('goldDie2', s)]; },
  goldDie2(c, s, h){ return [gold(num(F0(c).gd) + num(s.plus))]; },
  inf(c, s, h){ const F = F0(c); let n = num(s.by); if(F.beggarCurse) n += 1; if(F.herbWard) n = Math.max(0, n - 1); F.inf = num(F.inf) + n; h.say(c, `Infection +${n}: ${F.inf}.`); if(F.inf >= 15 && !c.g.fight && !F.plague13){ F.plague13 = 1; return [callTo(13)]; } return []; },
  infStart(c, s, h){ const F = F0(c); F.inf = Math.max(1, num(F.inf)); F.infOn = 1; h.say(c, `Infection ${F.inf}.`); return []; },
  cureInf(c, s, h){ const F = F0(c); F.inf = 0; delete F.plague13; h.say(c, 'Your Infection is 0.'); return []; },
  dFaith(c, s, h){ return [dz('df', '1d6', s.q), fn('dFaith2', s)]; },
  dFaith2(c, s, h){ const F = F0(c), t = num(F.df) + num(s.add) - num(s.sub); h.say(c, `${t} against your Faith of ${num(F.faith)}.`); return A(t <= num(F.faith) ? s.y : s.n); },
  d1faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:0}))]; },
  d3faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:3}))]; },
  d4faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:4}))]; },
  d7faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:7}))]; },
  d8faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:8}))]; },
  d3st(c, s, h){ return [dz('d3', '3d6', 'Roll three dice against your Stamina'), fn('d3st2', s)]; },
  d3st2(c, s, h){ const t = num(F0(c).d3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return [to(t <= num(c.st) ? s.y : s.n)]; },
  st2each(c, s, h){ return [dz('se', s.d, s.q), fn('st2each2', s)]; },
  st2each2(c, s, h){ const n = num(F0(c).se); return [st(-n * num(s.per), `${n} ${s.why}`)]; },
  bravery(c, s, h){ F0(c).brave = num(s.n); return []; },
  offer14(c, s, h){ const o = []; for(let n = 0; n <= Math.min(10, num(c.gold)); n++) o.push([n ? `Offer ${n} Gold Piece${n > 1 ? 's' : ''}` : 'Offer nothing', [gold(-n), flag('offer14', n)]]); return [ch('How many Gold Pieces will you place in the coffer?', ...o)]; },
  offer175(c, s, h){ const o = []; for(let n = 0; n <= Math.min(6, num(c.gold)); n++) o.push([n ? `Offer ${n} Gold Piece${n > 1 ? 's' : ''}` : 'Offer nothing', [gold(-n), flag('off175', n), dz('of', '1d6', 'Roll one die against your offering'), fT('offer175b', {}, ['347', '226'])]]); return [ch('How many Gold Pieces will you place on the altar of Fulkra?', ...o)]; },
  offer175b(c, s, h){ const F = F0(c); return [to(num(F.of) <= num(F.off175) ? 347 : 226)]; },
  robbed35(c, s, h){ c.gold = 0; c.inv = inv(c).filter(x => !HERBS.includes(x) && x !== 'Heal-all'); h.say(c, 'Your gold, herbs and Heal-all are gone.'); return []; },
  steal2(c, s, h){ const F = F0(c); F.st62 = num(F.st62); if(F.st62 >= 2 || !inv(c).length){ delete F.st62; return []; } return [ch(`The thief takes an item (${2 - F.st62} to cross off):`, ...[...new Set(inv(c))].map(x => [x, [drop(x), flag('st62', F.st62 + 1), fn('steal2')]]))]; },
  fetchDrain(c, s, h){ const F = F0(c); if(F.fetchDeliv){ H2.drop(c, 'Deliverer'); c.inv.push('Sword (once Deliverer)'); c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), num(c.skI)); h.say(c, 'Deliverer has lost its powers.'); } delete F.fetchDeliv; return []; },
  grim121(c, s, h){ const F = F0(c); if(num(F.grimHits) >= 3){ c.sk = num(c.sk) - 1; h.say(c, 'The Imp’s tainted touch costs you 1 Skill.'); } delete F.grimHits; return []; },
  grim132end(c, s, h){ return fnx.grim121(c, s, h); },
  gourd122(c, s, h){ return [dz('gr', '1d6', 'Roll one die and add 4, against your Faith'), fT('gourd2', {}, ['49', '352'])]; },
  gourd2(c, s, h){ const F = F0(c), t = num(F.gr) + 4; h.say(c, `${t} against your Faith of ${num(F.faith)}.`); return [to(t <= num(F.faith) ? 49 : 352)]; },
  flies216(c, s, h){ return [dz('fl', '1d6', 'Roll one die: half (rounded up) plus 1 is added to your Infection'), fn('flies2')]; },
  flies2(c, s, h){ return [fn('inf', {by:Math.ceil(num(F0(c).fl) / 2) + 1})]; },
  rats241(c, s, h){ return [dz('rt', '1d6', 'The plague-rats bite: roll one die and add 1'), fn('rats2')]; },
  rats2(c, s, h){ const n = num(F0(c).rt) + 1; return [fn('inf', {by:n}), st(-n, 'rat bites'), fn('lkT', {y:[to(17)], n:[to(329)], q:'Run for the hayloft opening: Test your Luck'})]; },
  scorp201(c, s, h){ F0(c).sc = 0; return [fn('scorp2')]; },
  scorp2(c, s, h){ const F = F0(c); if(num(F.sc) >= 3) return [lk(1, 'perfectly still'), to(42)]; F.sc = num(F.sc) + 1; return [fn('skR', {y:[fn('scorp2')], n:[to(391)], add:2, q:`Lie perfectly still (test ${F.sc} of 3): Test your Skill, adding 2`})]; },
  scorp391(c, s, h){ return [dz('sp', '1d6', 'The scorpions sting: roll one die and add 2'), fT('scorp3', {}, ['32', '42'])]; },
  scorp3(c, s, h){ const n = num(F0(c).sp) + 2; c.st = num(c.st) - n; h.say(c, `−${n} Stamina: ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The scorpions’ venom kills you.')]; return [to(num(c.st) < 4 ? 32 : 42)]; },
  bet211(c, s, h){ const o = [['Bet nothing', [to(337)]]]; for(const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) if(n <= num(c.gold)) { o.push([`Bet ${n} on Old Growler (2–1)`, [gold(-n), flag('stake', n), to(337)]]); o.push([`Bet ${n} on the mastiffs (3–1)`, [gold(-n), flag('stake', n), to(337)]]); }
    return [ch('Place your bet (up to 10 Gold Pieces).', ...o)]; },
  loseStake(c, s, h){ const F = F0(c); if(num(F.stake)) h.say(c, `Your stake of ${F.stake} is lost.`); delete F.stake; return []; },
  fens43(c, s, h){ return [dz('fe', '1d6', 'Wandering the fens: roll one die'), fT('fens2', {}, ['237'])]; },
  fens2(c, s, h){ const F = F0(c), r = num(F.fe); F.fens = F.fens || {}; if(F.fens[r] && Object.keys(F.fens).length < 6){ h.say(c, 'That encounter has already happened: roll again.'); return [fn('fens43')]; } F.fens[r] = 1;
    if(r === 1) return [fn('skR', {y:[], n:[st(-5, 'the Slug’s acid spit')], q:'Avoid the Giant Slug’s spit: Test your Skill'}), fight0(foe('Giant Slug', 7, 13), {win:[to(237)]})];
    if(r === 2) return [fight0([foe('First Mudclaw', 5, 4), foe('Second Mudclaw', 5, 4), foe('Third Mudclaw', 5, 4), foe('Fourth Mudclaw', 5, 4)], {mode:'all', win:[to(237)]})];
    if(r === 3) return [st(-4, 'a Marsh Viper’s bite'), to(237)];
    if(r === 4) return [st(-2, 'the roots'), fight0(foe('Roots', 7, 8), {win:[to(237)]})];
    if(r === 5) return [dz('le', '1d6', 'Swamp Leeches: roll one die for the Stamina they drain'), fn('leech')];
    return [to(237)]; },
  leech(c, s, h){ return [st(-num(F0(c).le), 'swamp leeches'), to(237)]; },
  zombies320(c, s, h){ const F = F0(c); if(!F.crypt){ F.crypt = 1; c.sk = num(c.sk) - 2; h.say(c, 'The stench of the crypt: −2 Skill while you are here.'); } return [dz('zn', '1d6', 'Roll one die: the Plague Zombies between you and the sarcophagus'), fn('zom2')]; },
  zom2(c, s, h){ F0(c).zl = num(F0(c).zn); return [fn('zom3')]; },
  zom3(c, s, h){ const F = F0(c); if(num(F.zl) <= 0) return [to(395)]; F.zl = num(F.zl) - 1; return [dz('zf', '1d6', 'A Plague Zombie: roll one die and add 4, against your Faith'), fT('zom4', {}, ['395'])]; },
  zom4(c, s, h){ const F = F0(c), t = num(F.zf) + 4; h.say(c, `${t} against your Faith of ${num(F.faith)}.`); if(t <= num(F.faith)){ h.say(c, 'Your aura of Goodness repels it.'); return [fn('zom3')]; } return [fight0(foe('Plague Zombie', 6, 6), {win:[fn('inf', {by:2}), fn('zom3')]})]; },
  outlaw312(c, s, h){ const L = [['Veteran Brigand', 8, 6], ['Scarred Ruffian', 6, 7], ['Dwarf Rogue', 6, 5], ['Staff-wielding Outlaw', 8, 7], ['Blackguard', 7, 5], ['Outlaw Leader', 7, 7]].slice(num(s.skip));
    return [fight0(L.map(x => foe(x[0], x[1], x[2])), {mode:'all', front:2, onRound:'lead312', note:'Fight them two at a time. Defeat the others and bring the Outlaw Leader to 3 Stamina or less.', win:[to(223)]})]; },
  relics80(c, s, h){ const o = [], L = [['Sage’s bones', 20, 140], ['Analand tapestry', 15, 244], ['Priest’s blood', 8, 398], ['Bishop’s portrait', 6, 303], ['Shroud', 3, 197], ['Topaz pendant', 12, 16]];
    for(const [n, p, t] of L) if(!F0(c)['r' + t] && num(c.gold) >= p) o.push([`${n} (${p} Gold Pieces)`, [gold(-p), flag('r' + t), to(t)]]);
    o.push(['Finish at this stall and go on round the market', [to(218)]]); return [ch(`The half-Elf’s relics. Gold ${num(c.gold)}.`, ...o)]; },
  herbs97(c, s, h){ const o = []; for(const x of ['Frostflower', 'Eyebright', 'Toadwort', 'Scrallus']) if(!hasI(c, x)) o.push([`Gather ${x}`, [item(x), fn('herbs97')]]);
    o.push(['Go left', [to(174)]], ['Go right', [to(59)]], ['Go straight ahead', [to(198)]]); return [ch('Gather as many plants as you like.', ...o)]; },
  herbShop(c, s, h){ const o = []; for(const x of s.L) if(num(c.gold) >= s.p && !hasI(c, x)) o.push([`A bunch of ${x} (${s.p} Gold Piece${s.p > 1 ? 's' : ''})`, [gold(-s.p), item(x), fn(s.self)]]);
    for(const [l, t, cond] of s.next) if(!cond || num(c.gold) >= cond) o.push([l, [to(t)]]); return [ch(`${s.q} Gold ${num(c.gold)}.`, ...o)]; },
  herbs290(c, s, h){ return [fn('herbShop', {self:'herbs290', p:1, q:'Common herbs.', L:['Madder', 'Belladonna', 'Scarlet Lady', 'Drake Nettle'], next:[['Buy some rarer herbs', 113], ['A tot of Healing Infusion (2 Gold Pieces)', 35, 2], ['Leave the apothecaries’ stall', 389]]})]; },
  herbs113(c, s, h){ return [fn('herbShop', {self:'herbs113', p:3, q:'Rarer herbs.', L:['Phoenix Grass', 'Tagrin', 'Sprite Weed'], next:[['Buy some common herbs', 290], ['A tot of Healing Infusion (2 Gold Pieces)', 35, 2], ['Leave the apothecaries’ stall', 389]]})]; },
  shop262(c, s, h){ const o = [], L = [['Mummified Hand', 5, 'Mummified Hand', 1], ['Sleeping Grass Pollen (a pouch)', 3, 'Sleeping Grass Pollen', 3], ['Driggen', 2, 'Driggen', 1], ['Silver Sickle', 6, 'Silver Sickle', 1]];
    for(const [n, p, it, mx] of L) if(num(c.gold) >= p && cnt(c, it) < mx) o.push([`${n} (${p} Gold Pieces)`, [gold(-p), item(it), fn('shop262')]]);
    o.push(['Finish: the merchant and the Lurcher leave', [to(383)]], ['Change your mind and attack the man', [to(163)]]); return [ch(`The necromancers’ merchant. Gold ${num(c.gold)}.`, ...o)]; },
  sam380(c, s, h){ const F = F0(c); F.sam = num(F.sam); const mist = c => hasI(c, 'Mistletoe (cut with the Golden Sickle)');
    const P = [['Boggart’s Brew', ['Madder', 'Glebe Balm', 'Mudcap']], ['Salamander', ['Skullsgrig', 'Drake Nettle', 'Phoenix Grass']], ['Chillwarm', ['Frostflower', 'Toadwort', 'Driggen']], ['Aylmer’s Elixir', ['Mistletoe (cut with the Golden Sickle)', 'Sprite Weed', 'Scrallus']], ['Venom’s Bane', ['Malague', 'Death’s Shroud', 'Mistletoe (cut with the Golden Sickle)']], ['Clearsee', ['Phoenix Grass', 'Eyebright', 'Sprite Weed']]];
    const o = F.sam >= 2 ? [] : P.filter(([n, ing]) => ing.every(x => hasI(c, x))).map(([n, ing]) => [`${n} (${ing.join(', ')})`, [...ing.map(x => drop(x)), item(n), flag('sam', F.sam + 1), fn('sam380')]]);
    o.push(['Done: be on your way', [to(236)]]); return [ch(`Sam can make up to two potions (${2 - F.sam} left).`, ...o)]; },
  eclipse246(c, s, h){ const o = []; for(let n = 5; n <= Math.min(10, num(c.gold)); n++) o.push([`Stake ${n} Gold Pieces`, [gold(-n), fn('ecStart', {n})]]); o.push(['Leave the tavern', [to(313)]]); return [ch('Eclipse: Drogo matches your stake (5 to 10 Gold Pieces).', ...o)]; },
  ecStart(c, s, h){ const F = F0(c); F.ec = {stake:s.n, b:'MSSSMSSSMSSSMSSSMSSS'.split(''), me:0, dr:10, my:[], his:[], r:0}; F.ec.b[0] = ''; F.ec.b[10] = ''; return [fn('ecTurn')]; },
  ecTurn(c, s, h){ return [dz('em', '1d6', 'Eclipse: roll for yourself'), fn('ecMove', {who:'me'}), dz('ed', '1d6', 'Eclipse: roll for Drogo'), fn('ecMove', {who:'dr'})]; },
  ecMove(c, s, h){ const F = F0(c), E = F.ec; if(!E || E.done) return []; const n = num(s.who === 'me' ? F.em : F.ed), mine = s.who === 'me', key = mine ? 'me' : 'dr', other = mine ? 'dr' : 'me';
    E[key] = (E[key] - n + 20) % 20; const cnt0 = E.b[E[key]]; let msg = `${mine ? 'You move' : 'Drogo moves'} ${n}`;
    if(cnt0){ (mine ? E.my : E.his).push(cnt0); E.b[E[key]] = ''; msg += `, taking a ${cnt0 === 'S' ? 'sun' : 'moon'}`; }
    if(E[key] === E[other]){ const from = mine ? E.his : E.my, i = from.indexOf('S'); if(i >= 0){ from.splice(i, 1); (mine ? E.my : E.his).push('S'); msg += ' and lands on the other token: a sun changes hands'; } }
    const sc = a => a.filter(x => x === 'S').length - a.filter(x => x === 'M').length; h.say(c, `${msg}. You ${sc(E.my)}, Drogo ${sc(E.his)}.`);
    E.r++; if(E.b.every(x => !x) || E.r > 400){ E.done = 1; c.g.q = c.g.q.filter(x => !(x.t === 'fn' && x.f === 'ecMove') && !(x.t === 'dice' && (x.k === 'ed' || x.k === 'em'))); return [fn('ecEnd')]; }
    return mine ? [] : [fn('ecTurn')]; },
  ecEnd(c, s, h){ const F = F0(c), E = F.ec, sc = a => a.filter(x => x === 'S').length - a.filter(x => x === 'M').length, a = sc(E.my), b = sc(E.his); delete F.ec;
    if(a > b){ h.say(c, `You win ${a} to ${b}!`); return [gold(2 * E.stake), to(313)]; } if(b > a){ h.say(c, `Drogo wins ${b} to ${a}.`); return [to(313)]; }
    return [ch(`A draw, ${a} each.`, ['Play again for the same stakes', [fn('ecStart', {n:E.stake})]], ['Pick up your stake and leave', [gold(E.stake), to(313)]])]; },
  /* fight hooks */
  fetchHit(c, st, f, r, h){ h.chg(c, 'st', -2, {why:'the Fetch’s energy'}); return num(c.st) <= 0 ? 'dead' : null; },
  axe267(c, st, f, r, h){ if(!r) return {label:'The battle-axe: roll one die (a 6 does 3)', n:1}; if(r[0] === 6){ h.chg(c, 'st', -1, {why:'the battle-axe'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  grim132(c, st, f, r, h){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.from)); if(x && x.n === 'Grimalkin') F0(c).grimHits = num(F0(c).grimHits) + 1; return null; },
  knock154(c, st, f, r, h){ if(f.lostRow === 2){ h.chg(c, 'st', -2, {why:'knocked down: his unopposed strike'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  throttle(c, st, f, r, h, lid){ const lw = f.as && f.as.rnd === f.rnd && f.as.them[lid] > f.as.you; f._lw = lw ? num(f._lw) + 1 : 0; if(f.as && f.as.you > Math.max(...Object.values(f.as.them))) f._thr = 0;
    if(!r){ if(num(f._lw) >= 2 && !f._thr) f._thr = 1; else if(!f._thr) return null; else if(f.as && f.as.you > (f.as.them[lid] || 0)){ f._thr = 0; return null; } return {label:'The Lurcher throttles you: roll one die for the Stamina you lose', n:1}; }
    h.chg(c, 'st', -r[0], {why:'throttled'}); return num(c.st) <= 0 ? 'dead' : null; },
  throttle163(c, st, f, r, h){ return fnx.throttle(c, st, f, r, h, 0); },
  throttle183(c, st, f, r, h){ return fnx.throttle(c, st, f, r, h, 1); },
  twin381(c, st, f, r, h){ if(!r) return {label:`His second sword: two dice + 10 against your Attack Strength of ${f.as ? f.as.you : 0}`, n:2}; const t = r[0] + r[1] + 10; if(f.as && t > f.as.you){ h.chg(c, 'st', -2, {why:'the second sword'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `${t}: you parry the second sword.`); return null; },
  spell384(c, st, f, r, h){ const x = f.foes[0]; if(!(f.as && f.as.rnd === f.rnd && f.as.them[x.id] > f.as.you)) return null; if(!r) return {label:'The Enchantress’s glance: roll one die (5–6 spellbinds you)', n:1}; if(r[0] >= 5){ f._bound = f.rnd + 1; h.say(c, 'She spellbinds you: she wins the next Attack Round.'); } return null; },
  gale390(c, st, f, r, h){ if(!(f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you))) return null; if(!r) return {label:'The gale tugs at you: roll one die (5–6 and you are swept away)', n:1}; if(r[0] >= 5) return {end:[to(93)]}; return null; },
  tail263(c, st, f, r, h){ if(!r) return {label:'The Kurakil’s tail: roll one die (5–6 does 2 more)', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -2, {why:'the Kurakil’s tail'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  row288(c, st, f, h){ if(f.as && f.as.rnd === f.rnd && !(f.as.you > Math.max(...Object.values(f.as.them)))) f.wonRow = 0; return null; },
  flies354(c, st, f, h){ if(f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you)){ const F = F0(c); let n = 2; if(F.beggarCurse) n++; if(F.herbWard) n--; F.inf = num(F.inf) + n; h.say(c, `The flies sting you: Infection ${F.inf}.`); } return null; },
  dbl119(c, st, f, h){ if(f.yd && f.yd.length === 2 && f.yd[0] === f.yd[1] && f.as && f.as.rnd === f.rnd) return [to(172)]; return null; },
  lead312(c, st, f, h){ const L = f.foes.find(x => x.n === 'Outlaw Leader'); if(L && L.st <= 3 && f.foes.every(x => x === L || x.st <= 0)){ L.st = 0; return [to(223)]; } return null; }
};
const T2M = {fens43:['237'], zombies320:['395'], outlaw312:['223'], relics80:['140', '244', '398', '303', '197', '16', '218'], herbs97:['174', '59', '198'], herbs290:['113', '35', '389'], herbs113:['290', '35', '389'], shop262:['383', '163'], sam380:['236'], eclipse246:['313'], bet211:['337'], offer175:['347', '226'], gourd122:['49', '352'], scorp201:['42', '391'], scorp391:['32', '42'], rats241:['17', '329'], d3st:[], inf:['13']};
const PZT = {equinox:'7', hags:'27', riddle151:'41', password:'200', falcon:'12', clearsee:'385', salamander:'116', venomsbane:'331', key252:'252', page376:'376'};
const book0 = {id:'ff:53', sys:'ff', title:'Spellbreaker', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[{k:'r83', q:'Section 83 ends “turn to 132”, but 132 is the fight with Mistress Crowfoot’s familiars in her cottage, far from the blockhouse; refusing Tira (206) leads out of town to 300.', why:'The printed 132 looks like a misprint for 300.', a:'Go to 300, outside the town walls', b:'Follow the print to 132'}, {k:'r144', q:'Section 144 gives the Pilgrim’s Staff a Faith bonus, but the number is cut off at the page edge in this copy (“add 2” is the likeliest reading).', why:'The right-hand edge of the scan is lost.', a:'Add 2 Faith', b:'Add 1 Faith'}], prov0:5, gold0:0, eatAny:4, potion:false,
  kit:['Sword', 'Lantern', 'Tinderbox', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, a lantern and tinderbox, a backpack with Provisions for 5 meals, and one die + 4 Gold Pieces. You start with 1 Faith point.',
  startLine:'Rassin Abbey, the night of the storm.',
  onRoll(c){ c.gold = 1 + Math.floor(Math.random() * 6) + 4; const F = F0(c); F.faith = 1; },
  test(c, t){ const F = F0(c);
    if(t === 'silver') return ['Silver Sickle', 'Holy Amulet', 'Silver key (252)'].some(x => hasI(c, x));
    if(t === 'token276') return ['Pilgrim’s Staff', 'Bishop’s portrait', 'Shroud of Aline the Innocent', 'Gwythain’s shield', 'Elven prayer-beads'].some(x => hasI(c, x));
    if(t === 'herbsAny') return inv(c).some(x => HERBS.includes(x)); },
  fightStart(c, st, f, h){ const F = F0(c);
    if(!st._init){ st._init = 1; st._m = 0; F._st0 = num(c.st);
      if(num(F.brave) > 0){ st._m += 1; F.brave = num(F.brave) - 1; h.say(c, 'The Amulet of Bravery: +1 to your Attack Strength.'); }
      if(st.fetch5){ st.onHit = 'fetchHit'; if(hasI(c, 'Deliverer')) F.fetchDeliv = 1; }
      if(st.foes && st.foes.some(x => x.n === 'Grimalkin')) st.onWound = st.onWound || 'grim132';
      if(st.foes && st.foes.some(x => x.n === 'Lurcher') && !st.postRound) st.postRound = st.foes.length > 1 ? 'throttle183' : 'throttle163'; } },
  fightWon(c, st, h){},
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), r = f ? f.rnd + 1 : 1;
    if(kind === 'sk'){ let k = v + num(st._m) + num(st.skMod); if(f && f._bound === r) k -= 99; return k; }
    if(kind === 'dmg'){ if(st.cockroach) return 1; return v; }
    if(kind === 'foeDmg'){ let d = v; if(st.bat159 && f && f.lostRow >= 2 && !f._batUsed){ f._batUsed = 1; d += 5; } return d; }
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(hasI(c, 'Heal-all') && (num(c.st) < num(c.stI) || num(c.sk) < num(c.skI))) o.push(['Use the Heal-all (Stamina and Skill to Initial, up to 2 Luck)', [drop('Heal-all'), st(num(c.stI) - num(c.st), 'the Heal-all'), {t:'sk', n:num(c.skI) - num(c.sk), why:'the Heal-all'}, lk(2, 'the Heal-all')]]);
    if(hasI(c, 'Healing Salve') && num(c.st) < num(c.stI)) o.push(['Use the Healing Salve (up to 6 Stamina)', [drop('Healing Salve'), st(6, 'the Healing Salve')]]);
    if(hasI(c, 'Spring water') && num(c.st) < num(c.stI)) o.push(['Drink the spring water (up to 5 Stamina)', [drop('Spring water'), st(5, 'the spring water')]]);
    if(hasI(c, 'Boggart’s Brew') && num(F._st0) > num(c.st)) o.push([`Drink Boggart’s Brew (half the ${num(F._st0) - num(c.st)} Stamina lost in your last fight)`, [drop('Boggart’s Brew'), st(Math.ceil((num(F._st0) - num(c.st)) / 2), 'Boggart’s Brew')]]);
    if(hasI(c, 'Aylmer’s Elixir')) o.push(['Drink Aylmer’s Elixir (+2 Faith)', [drop('Aylmer’s Elixir'), fn('faith', {by:2})]]);
    if(hasI(c, 'Salamander')) o.push(['Drink the Salamander potion (fire will not burn you)', [drop('Salamander'), flag('salamander')]]);
    if(hasI(c, 'Chillwarm')) o.push(['Drink Chillwarm (you resist cold)', [drop('Chillwarm'), flag('chillwarm')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Faith', String(num(F.faith))]]; if(F.infOn || num(F.inf)) r.push(['Infection', String(num(F.inf))]); if(F.beggarCurse || F.beggarCursed) r.push(['Curse', 'the Beggar’s']); if(num(F.brave)) r.push(['Amulet of Bravery', `${F.brave} fight${F.brave > 1 ? 's' : ''}`]); return r; }
};
/* every section marks itself visited */
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['6'].s.unshift(fn('cryptOut')); fnx.cryptOut = (c, s, h) => { const F = F0(c); if(F.crypt){ delete F.crypt; c.sk = Math.min(num(c.skI), num(c.sk) + 2); } return []; };
S['72'].s.forEach(x => { if(x.t === 'fight') x.onWound = 'grim132'; });
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'done']){ if(k === 'n' && ['provUp', 'skBoth', 'bravery'].includes(x.f)) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && PZT[x.key]) o.push(PZT[x.key]); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff53 = book0;
})();
