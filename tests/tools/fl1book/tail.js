
/* ---------- helpers for the hero's world ---------- */
const SH = {Barque:1, Brigantine:2, Galleon:3};
const nk = s => String(s||'').toLowerCase().replace(/[\u2018\u2019']/g, "'").replace(/[^a-z0-9']/g, '');
const WEAP = /\b(sword|axe|battle-axe|spear|staff|mace|dagger|trident|knife|hammer|club|bow|crossbow|scimitar|cutlass|flail|halberd|lance|pike|sabre|rapier|maul|weapon|blade)\b/i;
const iname = s => String(s).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*x\s*\d+$/, '').trim();
const isWpn = s => { const n = iname(s).toLowerCase(); if(/^(oak|willow) staff$/.test(n)) return false; return WEAP.test(n); };
const cbonus = s => { const m = String(s).match(/COMBAT\s*\+\s*(\d+)/i); return m ? +m[1] : 0; };
const dbonus = s => { const m = String(s).match(/Defen[cs]e\s*\+\s*(\d+)/i); return m ? +m[1] : 0; };
const aboardOf = c => (c.ships || []).find(s => s.id === (c.sf || {}).aboard);
const TITLES = ['Outcast', 'Commoner', 'Guildmember', 'Master', 'Gentleman', 'Baron', 'Count', 'Earl', 'Marquis', 'Duke'];
const TITLE_F = ['Outcast', 'Commoner', 'Guildmember', 'Mistress', 'Lady', 'Baroness', 'Countess', 'Viscountess', 'Marchioness', 'Duchess'];
const lostItems = c => { const keep = (c.sf || {}).keepRing ? (c.inv || []).filter(x => /royal ring/i.test(x)) : []; c.inv = keep; if(c.sf) delete c.sf.keepRing; };
const roll1 = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])}, o || {});

const FN = {
  visit(c, st, H){ const F = H.F(c);
    const arrived = F.arrivePend === st.city; if(arrived) delete F.arrivePend;
    F.arrived4 = false; if(arrived && st.box){ c.ticks = c.ticks || {}; const T = c.ticks[c.g.book] = c.ticks[c.g.book] || {}; T[c.g.sec] = (T[c.g.sec] || 0) + 1; if(T[c.g.sec] === st.box) F.arrived4 = true; } },
  buyHouse(c, st, H){ c.gold -= 200; c.houses = c.houses || {}; c.houses[st.city] = {items:[], gold:0}; H.say(c, `You buy a town house in ${st.city} for 200 Shards.`); },
  ensureHouse(c, st){ c.houses = c.houses || {}; if(!c.houses[st.city]) c.houses[st.city] = {items:[], gold:0}; },
  houseRoll(c, st, H){ const h = (c.houses || {})[st.city]; if(!h || (!h.items.length && !h.gold)) return [];
    const money = [note('Your possessions are safe.')], thief = [fn('houseLose', {city:st.city, gold:1})], all = [fn('houseLose', {city:st.city, items:1})];
    if(st.city === 'Marlock City') return [roll1('Your town house in Marlock City: is all safe?', 2, [[2, 10, money], [11, 11, thief], [12, 12, [fn('houseLose', {city:st.city, items:1, house:1})]]])];
    return [roll1(`Your town house in ${st.city}: is all safe?`, 2, [[2, 9, money], [10, 11, thief], [12, 12, all]])]; },
  houseLose(c, st, H){ const h = (c.houses || {})[st.city]; if(!h) return; if(st.gold){ H.say(c, `A thief has taken the ${h.gold} Shards you left in ${st.city}.`); h.gold = 0; }
    if(st.items){ H.say(c, st.city === 'Caran Baru' ? 'Raiding nomads have taken everything you left in your house.' : st.house ? 'An earthquake! Everything you left is lost, and the house with it.' : 'Burglars have taken everything you left in your house.'); h.items = []; }
    if(st.house){ delete c.houses[st.city]; } },
  houseLoot(c, st, H){ const h = (c.houses || {})[st.city]; if(h && h.items.length){ H.say(c, 'Your town house in Yellowport has been looted: everything stored there is gone.'); h.items = []; } },
  inn(c, st, H){ if(H.num(c.end) >= H.num(c.endI) || H.num(c.gold) < st.cost) return [];
    return [ch(`Stay a day for ${st.cost} Shard${st.cost > 1 ? 's' : ''} and recover 1 Stamina? (${c.end} of ${c.endI})`, ['Stay a day', [pay(st.cost, 'a day\u2019s lodging'), ep(1, 'a day\u2019s rest'), fn('inn', st)]], ['Go on', []])]; },
  blessing(c, st, H){ const init = nk(c.god) === nk(st.god), cost = init ? st.cost[0] : st.cost[1], has = (c.bless || []).some(b => nk(b) === nk(st.k));
    if(has) return [note(`You already have the ${st.k} blessing.`)];
    return [ch(`The blessing of ${st.god} (${st.k}): ${cost} Shards${init ? ' for an initiate' : ''}.`, ['Buy the blessing', [pay(cost, 'the blessing'), bless(st.k)], 'gold>=' + cost], ['Not now', []])]; },
  initiate(c, st, H){ if(c.god) return [note(`You are already an initiate of ${c.god}.`)];
    return [ch(`Become an initiate of ${st.god} for ${st.cost} Shards?`, ['Become one', [pay(st.cost, 'the initiation'), god(st.god)], 'gold>=' + st.cost], ['Not now', []])]; },
  cureAt(c, st, H){ const L = (c.ills || []).filter(x => st.k.includes(x.k)); if(!L.length) return [note('You have no disease or poison to cure.')];
    const cost = nk(c.god) === nk(st.god) ? st.cost[0] : st.cost[1];
    return [ch(`A cure costs ${cost} Shards.`, ...L.map(x => [`Cure the ${x.n}`, [pay(cost, 'the cure'), cure(null, x.n), fn('cureAt', st)], 'gold>=' + cost]), ['Not now', []])]; },
  cureOne(c, st, H){ const b = (c.ills || []).length; c.ills = (c.ills || []).filter(x => !st.k.includes(x.k)); if(c.ills.length < b) H.say(c, 'You are cured.'); },
  cureCurses(c){ c.ills = (c.ills || []).filter(x => x.k !== 'curse'); },
  cancelRes(c, st, H){ if(c.res && String(c.res.sec) === String(st.sec)){ c.res = null; H.say(c, 'Your resurrection deal here is cancelled.'); } },
  setStam(c, st, H){ c.end = Math.min(st.n, Math.max(1, H.num(c.endI))); H.say(c, `You have ${c.end} Stamina.`); },
  stamUp(c, st, H){ c.endI = H.num(c.endI) + st.n; c.end = H.num(c.end) + st.n; H.say(c, `+${st.n} Stamina, permanently (${c.end} of ${c.endI}).`); },
  saveStam(c){ c.sf.stam0 = c.end; },
  restoreStam(c, st, H){ if(c.sf.stam0 != null){ c.end = c.sf.stam0; delete c.sf.stam0; H.say(c, `Your Stamina is back to ${c.end}.`); } },
  rob(c, st, H){ const n = Math.min(st.n, H.num(c.gold)); c.gold = H.num(c.gold) - n; H.say(c, `You are robbed of ${n} Shards.`); },
  loseItems(c, st, H){ lostItems(c); H.say(c, 'You lose everything you were carrying.'); },
  poison(c, st, H){ c.sf.poisoned = false; if(!H.has(c, 'rat poison')) return [];
    return [ch('Smear your rat poison on your weapon (+3 to your rolls in this fight)?', ['Use the rat poison', [drop('rat poison'), flag('poisoned')]], ['Keep it', []])]; },
  gamble(c, st, H){ if(H.num(c.gold) < 1) return [note('You have no money to bet.')];
    return [num(`How much do you bet? (1 to ${Math.min(st.max, c.gold)} Shards)`, 'bet', {min:1, max:Math.min(st.max, c.gold), btn:'Bet'}),
      roll1('Roll for your bet', 2, [[2, 2, [fn('gambleWin', {m:5})]], [3, 4, [fn('gambleWin', {m:2})]], [5, 9, [fn('gambleWin', {m:-1})]], [10, 11, [fn('gambleWin', {m:2})]], [12, 12, [fn('gambleWin', {m:5})]]]),
      ch('The Gambler\u2019s Den.', ['Bet again', [fn('gamble', st)], 'gold>=1'], ['Stop gambling', []])]; },
  gambleWin(c, st, H){ const b = H.num(c.sf.bet); if(st.m < 0){ c.gold = Math.max(0, c.gold - b); H.say(c, `You lose your bet of ${b} Shards.`); } else { c.gold += b * st.m; H.say(c, `You win ${st.m} times your bet: +${b * st.m} Shards.`); } },
  investRoll(c, st, H){ c.invest = c.invest || {}; const v = H.num(c.invest[st.guild]); if(!v) return [note('You have nothing invested with this guild.')];
    const mods = [[1, 'god:The Three Fortunes', 'an initiate of the Three Fortunes'], [1, CW('Almanac'), 'Almanac'], [2, CW('Brush'), 'Brush'], [3, CW('Eldritch'), 'Eldritch']];
    const R = m => [fn('investApply', {guild:st.guild, m})];
    return [roll1(`How have your ${v} Shards done?`, 2, [[-9, 4, R(0)], [5, 6, R(0.5)], [7, 8, R(0.9)], [9, 10, R(1)], [11, 12, R(1.1)], [13, 14, R(1.5)], [15, 16, R(2)], [17, 99, R(3)]], {mods})]; },
  investApply(c, st, H){ const v = H.num(c.invest[st.guild]), n = Math.floor(v * st.m); c.invest[st.guild] = n; H.say(c, n === v ? 'Your investment is unchanged.' : n > v ? `Your investment grows to ${n} Shards.` : n ? `Your investment falls to ${n} Shards.` : 'You have lost the whole sum invested.'); },
  ransom(c){ return [to(501)]; },
  ifBroke(c, st, H){ c.gold = H.num(c.gold) + st.n; H.say(c, `The guildmaster gives you ${st.n} Shards.`); },
  generalAid(c, st, H){ const all = [...(c.inv || []), ...Object.values(c.houses || {}).flatMap(h => h.items)];
    if(!all.some(x => isWpn(x) || dbonus(x))){ const am = rul(c, 'r574') === 'b' ? 'chain mail (Defense +3)' : 'chain mail (Defense +1)'; c.inv.push('sword', am); H.say(c, `The general gives you a sword and ${am}.`); }
    const money = H.num(c.gold) + H.num(c.bank) + Object.values(c.invest || {}).reduce((a, v) => a + H.num(v), 0) + Object.values(c.houses || {}).reduce((a, h) => a + H.num(h.gold), 0);
    if(!money){ c.gold = 200; H.say(c, 'The general gives you 200 Shards.'); } },
  loseBlessing(c, st, H){ const B = c.bless || []; if(!B.length) return [note('You have no blessing to lose.')]; if(B.length === 1) return [unbless(B[0])];
    return [ch('You lose one blessing: which?', ...B.map(b => [b, [unbless(b)]]))]; },
  stormSafe(c, st, H){ if((c.bless || []).some(b => nk(b) === nk('Safety from Storms'))) return [unbless('Safety from Storms')];
    const i = (c.inv || []).findIndex(x => /^conch of safety from storms/i.test(x)); if(i < 0) return []; const m = c.inv[i].match(/x\s*(\d+)$/), n = m ? +m[1] : 1;
    if(n > 1) c.inv[i] = 'conch of safety from storms x ' + (n - 1); else c.inv.splice(i, 1); H.say(c, `You blow the conch: the storm passes you by${n > 1 ? ` (${n - 1} charge${n - 1 > 1 ? 's' : ''} left)` : ''}.`); },
  throwWeapon(c, st, H){ const L = (c.inv || []).filter(x => isWpn(x) && (rul(c, 'r593') === 'b' ? cbonus(x) >= 1 : cbonus(x) === 1));
    if(L.length === 1){ c.inv.splice(c.inv.indexOf(L[0]), 1); H.say(c, `You throw the ${L[0]} into the waters.`); return []; }
    return [ch('Which weapon do you throw?', ...L.map(x => [x, [drop(x)]]))]; },
  chooseGear(c, st, H){ const W = (c.inv || []).filter(isWpn), Am = (c.inv || []).filter(x => dbonus(x));
    return [ch('Which weapon do you bet?', ...W.map(x => [x, [flag('betW', x)]])), ch('Which armor do you bet?', ...Am.map(x => [x, [flag('betA', x)]]))]; },
  loseGear(c, st, H){ for(const k of ['betW', 'betA']){ const x = c.sf[k]; const i = (c.inv || []).indexOf(x); if(i >= 0){ c.inv.splice(i, 1); H.say(c, `You lose the ${x}.`); } delete c.sf[k]; } },
  winGear(c, st, H){ delete c.sf.betW; delete c.sf.betA; },
  fishRoll(c, st, H){ return [roll1('How many smolder fish do you catch?', 1, [[1, 6, [fn('fishAdd')]]])]; },
  fishAdd(c, st, H){ const n = c.g.lastRoll || 0; const add = []; for(let i = 0; i < n; i++) add.push(item('smolder fish')); return add; },
  nextTitle(c, st, H){ const r = Math.min(9, H.num(c.rank)); const t = (c.sex === 'f' ? TITLE_F : TITLES)[r]; return [title(t)]; },
  daggers(c, st, H){ const d = H.F(c) && 0; const D = defense(c);
    return [roll1(`The daggers: two dice; more than your Defense of ${D} and one hits you`, 2, [[2, D, [note('The daggers all miss.')]], [D + 1, 99, [{t:'roll', q:'A dagger hits you: lose one die of Stamina', n:1, hurt:true, why:'a silver dagger', tbl:[]}]]])]; },
  /* ships */
  board(c, st, H){ const L = (c.ships || []).filter(s => s.port === st.port); if(!L.length) return; if(L.length === 1){ c.sf.aboard = L[0].id; L[0].port = null; H.say(c, `You go aboard ${L[0].name}.`); return; }
    return [ch('Which ship do you sail?', ...L.map(s => [`${s.name} (${s.type}, ${s.crew} crew)`, [fn('boardId', {id:s.id})]]))]; },
  boardId(c, st, H){ const s = (c.ships || []).find(x => x.id === st.id); if(s){ c.sf.aboard = s.id; s.port = null; H.say(c, `You go aboard ${s.name}.`); } },
  dock(c, st, H){ const s = aboardOf(c); if(s){ s.port = st.port; delete c.sf.aboard; H.say(c, `${s.name} docks at ${st.port}.`); } },
  undock(c, st, H){ FN.dock(c, st, H); },
  shipTo(c, st, H){ const s = aboardOf(c); if(s){ s.port = st.port; delete c.sf.aboard; H.say(c, `${s.name} sails to ${st.port} to wait for you.`); } },
  addCargo(c, st, H){ const s = aboardOf(c); if(!s) return; s.cargo = s.cargo || []; if(s.cargo.length >= SH[s.type]){ H.say(c, `There is no room in the hold for the ${st.k}.`); return; } s.cargo.push(st.k); H.say(c, `1 Cargo Unit of ${st.k} goes into the hold.`); },
  loseCargo(c, st, H){ const s = aboardOf(c); if(!s || !(s.cargo || []).length) return; const K = [...new Set(s.cargo)];
    if(K.length === 1){ s.cargo.splice(0, 1); H.say(c, `1 Cargo Unit of ${K[0]} is swept overboard.`); return; }
    return [ch('Which Cargo Unit is swept overboard?', ...K.map(k => [k, [fn('cargoOff', {k})]]))]; },
  cargoOff(c, st, H){ const s = aboardOf(c); const i = s ? s.cargo.indexOf(st.k) : -1; if(i >= 0){ s.cargo.splice(i, 1); H.say(c, `1 Cargo Unit of ${st.k} is lost.`); } },
  loseAll(c, st, H){ if(st.gold){ c.gold = 0; } const s = aboardOf(c); if(st.cargo && s) s.cargo = []; H.say(c, 'They take all your money and cargo.'); },
  crewPoor(c, st, H){ const s = aboardOf(c); if(s && s.crew !== 'poor'){ s.crew = 'poor'; H.say(c, 'Your crew is now of poor quality.'); } },
  sink(c, st, H){ const s = aboardOf(c); if(s){ c.ships = c.ships.filter(x => x !== s); delete c.sf.aboard; H.say(c, `${s.name} is lost, with her crew and cargo.`); } },
  loseShip(c, st, H){ if(st.all){ c.ships = []; delete c.sf.aboard; H.say(c, 'You no longer own a ship.'); } else FN.sink(c, st, H); },
  backHarbor(c){ return [to(c.g.prev === '555' ? '555' : '142')]; },
  dead680(c, st, H){ if(c.res && c.res.sec){ const to_ = String(c.res.sec); lostItems(c); c.gold = 0; c.ships = []; delete c.sf.aboard; H.say(c, `You die, but your resurrection deal holds: ${c.res.at}.`); return [to(to_)]; }
    H.finish(c, 'dead', 'You are dead, with no resurrection deal. This is the end: start afresh with a new adventurer.'); return 'stop'; }
};

const PG = [18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 32, 32, 32, 32, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 35, 35, 35, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 43, 43, 43, 43, 43, 44, 44, 44, 44, 44, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 53, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 60, 60, 60, 60, 60, 60, 60, 60, 60, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 65, 65, 65, 65, 65, 65, 65, 65, 65, 66, 66, 66, 66, 66, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 69, 69, 69, 69, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 74, 74, 74, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 76, 76, 76, 76, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 77, 77, 77, 77, 77, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 81, 81, 81, 81, 81, 82, 82];
const book = {
  id:'fl:1', title:'The War-Torn Kingdom', sys:'fl', series:'Fabled Lands', start:'1', death:'680',
  startLine:'You begin The War-Torn Kingdom: Fabled Lands, book 1.',
  S,
  pregens:[
    {n:'Liana the Swift', prof:'Wayfarer', ab:[2, 5, 2, 3, 6, 4], inv:['spear', 'leather jerkin (Defense +1)', 'map'], sex:'f'},
    {n:'Andriel the Hammer', prof:'Warrior', ab:[3, 6, 2, 4, 3, 2], inv:['battle-axe', 'leather jerkin (Defense +1)', 'map']},
    {n:'Chalor the Exiled One', prof:'Mage', ab:[2, 2, 6, 1, 5, 3], inv:['staff', 'leather jerkin (Defense +1)', 'map']},
    {n:'Marana Fireheart', prof:'Rogue', ab:[5, 4, 4, 1, 2, 6], inv:['sword', 'leather jerkin (Defense +1)', 'map'], sex:'f'},
    {n:'Ignatius the Devout', prof:'Priest', ab:[4, 2, 3, 6, 4, 2], inv:['mace', 'leather jerkin (Defense +1)', 'map']},
    {n:'Astariel Skysong', prof:'Troubadour', ab:[6, 3, 4, 3, 2, 4], inv:['sword', 'leather jerkin (Defense +1)', 'map']}],
  anySell:[['Silver flute (CHARISMA +2)', null, 500, 'item', 0, 'Your silver flute (sold at any market)']],
  use:{
    'potion of healing':{label:'Drink the potion of healing (+5 Stamina)', ep:5, fight:true, any:true},
    'potion of restoration':{label:'Drink the potion of restoration', any:true, fight:true, fn:(c, H) => { c.end = Math.max(c.end, c.endI); c.ills = (c.ills || []).filter(x => x.k === 'curse'); H.say(c, 'You are fully restored and cured.'); }},
    'potion of strength':{label:'Drink the potion of strength (COMBAT +1 for one roll or fight)', any:true, fn:(c, H) => { c.sf.temp = {k:'COMBAT', n:1, why:'the potion of strength'}; }},
    'potion of comeliness':{label:'Drink the potion of comeliness (CHARISMA +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'CHARISMA', n:1, why:'the potion of comeliness'}; }},
    'potion of intellect':{label:'Drink the potion of intellect (MAGIC +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'MAGIC', n:1, why:'the potion of intellect'}; }},
    'potion of godliness':{label:'Drink the potion of godliness (SANCTITY +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'SANCTITY', n:1, why:'the potion of godliness'}; }},
    'potion of stealth':{label:'Drink the potion of stealth (THIEVERY +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'THIEVERY', n:1, why:'the potion of stealth'}; }},
    'potion of nature':{label:'Drink the potion of nature (SCOUTING +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'SCOUTING', n:1, why:'the potion of nature'}; }},
    'scorpion antidote':{label:'Take the scorpion antidote', any:true, if:'ill:Scorpion venom', fn:(c, H) => { c.ills = (c.ills || []).filter(x => x.n !== 'Scorpion venom'); H.say(c, 'The antidote cures the venom.'); }},
    'moonstone of teleportation':{label:'Rub the moonstone (to section 650)', keep:true, fn:(c, H) => { c.g.q = [to('650')]; c.g.q[0].w = 0; }}
  },
  rulings:[
    {k:'rBless', q:'Does an ability blessing (such as COMBAT) let you reroll a missed attack in a fight?', why:'The temples say the blessing lets you try again when you fail a roll of that ability; the rules never call an attack in a fight a \u2018COMBAT roll\u2019.', a:'No: only ability rolls against a Difficulty', b:'Yes: also a missed attack in a fight'},
    {k:'r166', q:'On the road at 166, what does a roll of 2 mean?', why:'The book lists 1 or 2 as a pickpocket and 2 or 3 as nothing happens, and leaves 4 out.', a:'1 or 2: the pickpocket; 3 or 4: nothing', b:'1: the pickpocket; 2 to 4: nothing'},
    {k:'r310', q:'High Therys (310) has a box that sends you to 614 once ticked, but the book never says when to tick it. When?', why:'Every other box in the book is ticked on the first visit; but 614 shows the ghosts already unmasked and hanged, which only happens at 671.', a:'On your first visit, like the other boxes', b:'Once you have unmasked the ghosts (671)'},
    {k:'r473', q:'The slave market (473) has a box that sends you to 610 once ticked, but the book never says when to tick it. When?', why:'Every other box in the book is ticked on the first visit; but the box could also be meant to mark that the Mannekyn has been sold.', a:'On your first visit, like the other boxes', b:'Once you buy the Mannekyn (459)'},
    {k:'r574', q:'What armor does the general give at 574 if you have none?', why:'The book prints \u2018chain mail (Defense+1)\u2019, though chain mail is +3 everywhere else.', a:'As printed: chain mail (Defense +1)', b:'Chain mail (Defense +3)'},
    {k:'r593', q:'To lift Tyrnai\u2019s curse, which weapon can you throw into the waters?', why:'The book asks for \u2018a weapon (COMBAT +1)\u2019: it could mean exactly +1, or at least +1.', a:'Exactly a COMBAT +1 weapon', b:'Any weapon of COMBAT +1 or better'}],
  test(c, t){ let m; const s = aboardOf(c);
    if((m = t.match(/^crew:(\w+)$/))) return !!s && s.crew === m[1];
    if((m = t.match(/^shiptype:(\w+)$/))) return !!s && s.type === m[1];
    if(t === 'arrived4') return !!(c.sf || {}).arrived4;
    if(t === 'weapon') return (c.inv || []).some(isWpn);
    if(t === 'armor') return (c.inv || []).some(x => dbonus(x) > 0);
    if(t === 'wpn1') return (c.inv || []).some(x => isWpn(x) && cbonus(x) >= 1);
    if(t === 'wpnExact1') return (c.inv || []).some(x => isWpn(x) && (rul(c, 'r593') === 'b' ? cbonus(x) >= 1 : cbonus(x) === 1));
    if((m = t.match(/^invested:(.+)$/))) return !!((c.invest || {})[m[1]]);
    if(t === 'poisoned') return (c.ills || []).some(x => x.k === 'poison');
    return undefined; },
  fn:FN,
  portOf:{'142':'Marlock City', '555':'Yellowport', '332':'Trading Post'},
  begin(c){ c.sf = c.sf || {}; },
  regionOf:REG,
  onEnter(c, id, prev){ const CITY = {yellowport:'Yellowport', marlock:'Marlock City', caranbaru:'Caran Baru'}; const here = CITY[REG[id]], was = REG[prev];
    if(!here){ delete c.sf.arrivePend; return; } if(!prev || prev === 'start' || CITY[was] !== here) c.sf.arrivePend = here; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 17; return Math.min(np || 999, n || 17); },
  next:null
};
const rul = (c, k) => (((c.sf || {}).rul || {})[k]) || 'a';
const defense = c => { const E = window.FLG_EFF; return E ? E.defense(c) : 0; };
window.BOOKS.fl1 = book;
})();
