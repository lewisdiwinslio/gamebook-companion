const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const ACRO = 'skill:Acrobatics', ARROW = 'skill:Arrow Cutting', POIS = 'skill:Immunity to Poisons', FEIGN = 'skill:Feigning Death', ESC = 'skill:Escapology', NEED = 'skill:Poison Needles', LOCK = 'skill:Picking Locks', CLIMB = 'skill:Climbing', SHUR = 'shur>=1';
const SHIN = 'skill:ShinRen', YUBI = 'skill:Yubi-Jutsu', IF1 = 'ifc>=1';
/* the Charter of Rulership: Popularity, the Privy Councillors (cLHS, cGwy, cGol, cDem, cGrey, cFox, cSol, cPar), the Watch, the bodyguard, the army and the treasury */
const pop = (n, why) => ({t:'fn', f:'pop', n, why});
const popGo = (lo, hi) => iff('n:pop<=0', lo, hi);
const appoint = (k, name) => ({t:'fn', f:'appoint', k, name});
const FOUR = 'n:nC>=4';
const LHS = 'The Lord High Steward', GWY = 'Force-Lady Gwyneth', GOL = 'Golspiel', DEM = 'The Demagogue', GREY = 'Greystaff', FOX = 'Foxglove', SOL = 'Solstice', PAR = 'Parsifal';
/* whose advice you may take: those at the table (or, by the ruling rAdv, anyone named) */
const at = c => 'adv:' + c;
const HINT = (...n) => n.map(x => ({t:'goto', to:String(x)}));
const tax = (n, why) => ({t:'fn', f:'tax', n, why, hint:HINT(167, 415)});
const watch = (w, why) => ({t:'fn', f:'watch', w, why});
/* a Yubi-Jutsu bonus to your damage in this fight */
const DMG = (kind, plus) => { const b = kind === 'kick' ? 2 : 0; return `1D+${b + plus}`; };
const yatk = (kind, id, n, d, end, o, plus) => iff(YUBI, [atk(kind, id, n, d, end, Object.assign({}, o, {dmg:DMG(kind, plus), label:(o.label || '') + ` (Yubi-Jutsu: +${plus} damage)`}))], [atk(kind, id, n, d, end, o)]);
/* a roll of two dice against a Defense: more than it and the blow lands (on you, or by you) */
const dodge = (q, d, miss, hit) => roll(`${q} Your Defense is ${d}: two dice, more than ${d} and you are hit.`, 2, [2, d, A(miss)], [d + 1, 12, A(hit)]);
const block = (q, d, ok, bad, pen) => { const P = pen ? [{t:'fn', f:'pen'}] : []; return roll(`Block: ${q} Two dice, less than ${d} and you succeed.`, 2, [2, d - 1, P.concat(A(ok))], [d, 12, P.concat(A(bad))]); };
const plain = (q, d, hit, miss) => roll(`${q} Two dice, with no Modifiers: more than ${d} succeeds.`, 2, [d + 1, 12, A(hit)], [2, d, A(miss)]);
/* the Amulet of Nullaq: 1 Inner Force lost for good; never more than 4 */
const NULLAQ = [item('Amulet of Nullaq'), {t:'fn', f:'nullaq'}];
const restN = (n, why) => ep(n, why || 'restful nights');
/* the Ninja Sentinel of the Way of the Scorpion (52, 64, 76; disarmed at 184) */
const SEN = 'The Ninja Sentinel', SENF = (d, why) => fa(SEN, d, '1D+1', {id:'sen', note:why});
const senNext = (...o) => ch('Your next attack on the Ninja Sentinel.', ...o);
/* the Grandmaster of Shadows (6, 18, 30) */
const GM = 'The Grandmaster of Shadows', GMF = (d, why) => fa(GM, d, '1D+1', {id:'gm', note:why});
const gmNext = (...o) => ch('Your next attack on the Grandmaster of Shadows.', ...o);
/* the Horned Cyclops (142 and on) */
const CYC = 'The Horned Cyclops';
const cycNext = (...o) => ch('Your next attack on the Horned Cyclops.', ...o);
/* the priest of Nemesis (104, 116, 128) */
const PRI = 'The priest of Nemesis', PRIF = (d, why) => fa(PRI, d, '1D+1', {id:'pri', note:why});
const priNext = (...o) => ch('Your next attack on the priest.', ...o);
/* the eunuch bodyguards (50, 66, 114) */
const EU = [{id:'eu1', n:'The first bodyguard', end:9}, {id:'eu2', n:'The second bodyguard', end:8}];
const EUS = (d1, d2) => EU.map((y, i) => Object.assign({}, y, {def:i ? d2 : d1}));
const EUF = fa('The bodyguards', {2:6, 1:8}, '1D+2', {ids:['eu1', 'eu2'], blockOne:true, note:'They slash at you with their serrated scimitars: Defense 6 against each while both live (you may block only one), 8 against the last.'});
const euNext = (...o) => ch('The bodyguards: your next attack.', ...o);
/* the Devil-Beast (314, 324, 338) */
const DEVB = 'The Devil-Beast';
const devNext = (...o) => ch('Your next attack on the Devil-Beast.', ...o);
/* the Ninja with the Kusarigama (268) */
const KUS = 'The Ninja with the Kusarigama';
