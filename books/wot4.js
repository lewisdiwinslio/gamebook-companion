/* Mark Smith and Jamie Thomson, Overlord! (The Way of the Tiger 4, 1986). Sections 1 to 420.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by wotg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const stat = (k, n, why) => ({t:'stat', k, n, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n});
const drop = (...n) => ({t:'drop', n});
const skill = n => ({t:'skill', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fate = (q, y, n, o) => Object.assign({t:'fate', q, y:A(y), n:A(n)}, o||{});
/* a roll of the dice: rows [lo, hi, steps] */
const roll = (q, n, ...rows) => { const o = rows.length && !Array.isArray(rows[rows.length-1]) ? rows.pop() : {}; return Object.assign({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])}, o); };
const foe0 = (id, n, end) => ({t:'foeSet', id, n, end});
/* your attack: kind punch | kick | throw | shuriken | other; the foe's Defense against it and Endurance (kept from section to section by id) */
const atk = (kind, id, n, def, end, o) => { const s = Object.assign({t:'atk', kind, id, n, def, end}, o||{}); for(const k of ['win','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
/* his attack on you: your Defense, his damage */
const fa = (n, def, dmg, o) => { const s = Object.assign({t:'fa', n, def, dmg}, o||{}); for(const k of ['dead','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
const hurtFoe = (id, n, end, hurt) => ({t:'foeSet', id, n, end, hurt});
const bonus = (n, why) => ({t:'bonus', n, why});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, q, o) => Object.assign({t:'lose', n, q}, o||{});
const S = {};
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
/* a choice with a way on when none of its options fits */
const chn = (q, none, ...o) => Object.assign(ch(q, ...o), {none:A(none)});
const guard = g => flag('guard', g);
/* the bodyguard (75, 145) */
const GUARDS = () => ch('Choose your personal bodyguard.', ['Keep the monks of Kwon', 175], ['Make Force-Lady Gwyneth Captain of a bodyguard of shieldmaidens', 185], ['Choose Onikaba\'s Samurai, who came to your aid in Usurper!', 195, 'f:samurai']);
/* the Grandmaster of Shadows: your next move */
const GMC = () => gmNext(['The Forked Lightning Strike', 30], ['The Cobra Strike punch', 18], ['The Teeth of the Tiger throw', 6]);
/* the blue dragon over the Haven of Tor (198, 228) */
const DRAG = () => ch('The dragon rears back to snap at you with its great jaws.', ['A Leaping Tiger kick at the tip of its nose, with Inner Force', 348, IF1], ['Drive your spear into its gaping maw', 294], ['Hurl two Shuriken into its mouth', 330, 'shur>=2']);
/* the Devil-Beast bounds at you: a Shuriken if you will, then your attack (264, 276, 302) */
const DEVC = () => devNext(['The Forked Lightning Strike', 314], ['The Whirlpool throw', 324], ['The Tiger\'s Paw chop', 338]);
const DEVSH = () => iff(SHUR, [ch('It gathers itself to leap: you may hurl a Shuriken as it bounds towards you (its Defense is 7).', ['Hurl a Shuriken', [atk('shuriken', 'dev', DEVB, 7, 14, {label:'A Shuriken as it bounds at you', then:[DEVC()]})]], ['Do not throw', [DEVC()]])], [DEVC()]);
/* the Ninja with the Kusarigama: your next move (268, 352 and on) */
const KUSC = () => ch('The Ninja whirls the sickle end of his Kusarigama.', ['The Forked Lightning Strike kick', 268], ['The Teeth of the Tiger throw', 280]);
/* 328, 340: hold back the blade, an Attack Roll against Defense 7 (Inner Force adds 2) */
const KUSHOLD = () => ch('Make an Attack Roll to force the blade back: his Defense is 7.', ['Use Inner Force: +2 to the roll', [stat('ifc', -1, 'Inner Force'), atk('punch', 'kus', KUS, 7, 14, {label:'Drive him back, with Inner Force (+2)', add:2, addWhy:'Inner Force', noDmg:true, noIF:true, hit:352, miss:364})], IF1], ['Without Inner Force', [atk('punch', 'kus', KUS, 7, 14, {label:'Drive him back', noDmg:true, noIF:true, hit:352, miss:364})]]);
/* the eunuchs: your next move */
const EUC = (...not) => euNext(...[['The Leaping Tiger kick', 66], ['The Iron Fist punch', 50], ['The Dragon\'s Tail throw', 114]].filter(o => !not.includes(o[1])));
/* the Cyclops: your next move */
const CYCKP = () => cycNext(['The Leaping Tiger kick', 250], ['The Iron Fist punch', 262]);
def(1, to(11));
def(2, restN(3), chn('The captain asks how much you are offering for the passage.', [ch('You have less gold than the book expects (the Grandmaster\'s chest at 42 held about forty pieces): offer what you have.', ['10 gold pieces', [gold(-10, 'the passage'), to(24)]], ['20 gold pieces', [gold(-20, 'the passage'), to(60)]])], ['10 gold pieces', [gold(-10, 'the passage'), to(24)], 'gold>=10'], ['20 gold pieces', [gold(-20, 'the passage'), to(60)], 'gold>=20']));
def(3, popGo(315, 325));
def(4, ch('"What, then, is the Word?" You know no password.', ['Dive towards the nearest rock outcrop', 406], ['Bluff: your mission is urgent, let you pass or know the Grandmaster\'s wrath', 136]));
def(5, flag('h5'), to(373));
def(6, atk('throw', 'gm', GM, 7, 15, {label:'The Teeth of the Tiger throw', hit:[bonus(2, 'he is thrown'), gmNext(['Kick him: the Forked Lightning Strike', 30], ['Punch him: the Cobra Strike', 18])], miss:[GMF(6, 'He sweeps your legs aside and drives the sickle at your back.'), gmNext(['The Forked Lightning Strike', 30], ['The Cobra Strike', 18])]}));
def(7, ch('The Privy Council on taxes: those with advice place their fists on the table.', ['Parsifal or Force-Lady Gwyneth', 19, ['!f:h19', 'f:cPar|f:cGwy']], ['The Lord High Steward', 37, ['!f:h37', 'f:cLHS']], ['Solstice', 183, ['!f:h183', 'f:cSol']], ['Golspiel', 193, ['!f:h193', 'f:cGol']], ['The Demagogue', 67, ['!f:h67', 'f:cDem']], ['Greystaff', 77, ['!f:h77', 'f:cGrey']], ['You have heard all you wish to hear', 87]));
def(8, atk('punch', 'sen2', 'The Scorpion Ninja', 7, 99, {label:'The Cobra Strike at his throat', noDmg:true, noIF:true, hit:20, miss:32}));
def(9, ch('The blue dragon hangs above Paladin; his son dashes towards it.', ['Head for the quayside and take a boat in the commotion', 402], ['Run forward to save the boy', 84]));
def(10, ch('The chasm before the Crags of Abandoned Hope.', ['Cross the thin bridge', 22], ['Climb up and across', 34, CLIMB]));
def(11, to(41));
def(12, restN(3), gold(-15, 'left on the tarpaulin for the boat'), restN(2, 'two restful days at sea'), ch('An island with a white-walled city-port: the Haven of Tor.', ['Put in at the port', 102], ['Sail east toward the Fangs of Nadir', 79]));
def(13, to(163));
def(14, restN(2, 'a day and a night in the forest'), fate('You swim out into the Elemental Sea.', 54, 74));
def(15, chn('Whose advice on the Watch will you follow?', [ch('Whose advice on the Watch will you follow?', ['Parsifal or Force-Lady Gwyneth', 25], ['Golspiel', 35], ['The Lord High Steward', 45], ['The Demagogue', 55, '!f:d55'])],
  ['Parsifal or Force-Lady Gwyneth: the shieldmaidens of Dama keep the Watch', 25, 'adv:cPar|adv:cGwy|f:w55'], ['Golspiel: his mercenaries', 35, 'adv:cGol|f:w55'], ['The Lord High Steward: the Temple to Nemesis', 45, 'adv:cLHS|f:w55'], ['The Demagogue: the people', 55, ['adv:cDem', '!f:d55']]));
def(16, iff(SHIN, [to(88)], [ch('A Ninja of the Way of the Scorpion bars your way.', ['Walk past him and climb the rock-face', 100], ['Attack him at once', 112])]));
def(17, pop(-1, 'Golspiel is made Guildmaster of Merchants'), to(7));
def(18, yatk('punch', 'gm', GM, 7, 15, {label:'The Cobra Strike punch', win:42, then:[GMF(7, 'He drops and tries to hamstring you with the sickle.'), gmNext(['The Forked Lightning Strike', 30], ['The Teeth of the Tiger throw', 6], ['Another Cobra Strike', 18])]}, 1));
def(19, flag('h19'), to(7));
def(20, to(44));
def(21, end('dead', 'Your banishment of the Orcs and Halvorcs turns the people against you; the priests of Nemesis come for you, and you are broken on the wheel.'));
def(22, ch('A Horned Cyclops hurls rocks at you on the bridge.', ['Scramble across as quickly as you can', 46], ['Inch forward slowly, ready to avoid the rocks', 58]));
def(23, iff([SHIN, '!f:s43'], [to(43)], [ch('Greystaff, High Priest of the Temple to Avatar.', ['Ask him into the Star Chamber', 53], ['Disappoint him', 63])]));
def(24, restN(2, 'two days at sea'), ch('"We shall arrive at the island tomorrow."', ['Ask him where you could find an Amulet of Nullaq', 72], ['Thank him and say nothing', 86]));
def(25, pop(1, 'the shieldmaidens restore calm'), watch('gwy'), flag('exempt'), note('The Temple to Dama pays its shieldmaidens\' wages and is exempt from temple tax: you cannot follow any advice to tax it.'), to(353));
def(26, ch('A Unicorn drinks at the stream.', ['Run forward and leap onto its back', 14], ['Stay where you are and do nothing', 36]));
def(27, iff('watch:merc', [to(57)], [to(7)]));
def(28, senNext(['The Dragon\'s Tail throw', 52], ['The Winged Horse kick', 64], ['The Cobra Strike', 76]));
def(29, fate('Swim on through the Elemental Sea: 2 off your Fate Modifier for this roll.', 246, 258, {add:-2, addWhy:'for this roll only'}));
def(30, yatk('kick', 'gm', GM, 7, 15, {label:'The Forked Lightning Strike', win:42, then:[GMF(7, 'A backhand strike at your midriff.'), gmNext(['The Cobra Strike punch', 18], ['The Teeth of the Tiger throw', 6], ['Another Forked Lightning Strike', 30])]}, 1));
def(31, ch('The Lord High Steward, first supplicant.', ['Order him into the Star Chamber', 51], ['Disappoint him', 61]));
def(32, ep(-2, 'The Sai strikes you at close quarters.'), to(44));
def(33, to(288));
def(34, ch('The Cyclops looks about but does not spot you.', ['Descend and attack it from above', 382], ['Climb down to the path behind it and head on up', 370]));
def(35, watch('merc'), pop(-2, 'tales of bribery and corruption'), to(353));
def(36, iff('f:elfFriend', [to(132)], [iff('has:Lion Signet Ring', [to(174)], [to(108)])]));
def(37, flag('h37'), to(7));
def(38, to(26));
def(39, ch('Smoke fills the Star Chamber; one shieldmaiden of your bodyguard kills the other.', ['Ignore Parsifal and kill the shieldmaiden who is preparing to attack you', 279], ['Knock Parsifal to the floor with the Dragon\'s Tail throw', 289]));
def(40, ep(-4, 'The Shuriken buries itself in your thigh.'), senNext(['The Dragon\'s Tail throw', 52], ['The Winged Horse kick', 64], ['The Cobra Strike', 76]));
def(41, note('The scroll of supplicants: the Lord High Steward, Force-Lady Gwyneth, Golspiel, the Demagogue, Greystaff, Foxglove, Solstice and Parsifal. Only four may become Privy Councillors.'), to(31));
def(42, {t:'fn', f:'eye'}, item('Healing Potion'), gold(40, 'a small chest of gold coins'), item('Gems'), note('The healing potion restores up to 5 Endurance, at any time; the other potion is poison.'), ch('The Ninja let you pass; your life is forfeit to them.', ['Cross the mountains to the east, to the shore of the Inner Sea', 12], ['Cross the mountains to the west', 2]));
def(43, flag('s43'), note('Heart Training: of all the supplicants so far, Greystaff is the most artless.'), to(23));
def(44, ch('Another Ninja, unarmed, faces you in the dim corridor.', ['A Flying Winged Horse kick', 56], ['Step back into a defensive posture', 68]));
def(45, watch('nem'), pop(-2, 'the followers of Nemesis still oppress'), to(353));
def(46, fate('Scramble forward in a low crouch.', 82, 94));
def(47, to(419));
def(48, iff('has:Amulet of Nullaq', [to(138)], [to(186)]));
def(49, ch('Parsifal staggers out of the smoke-filled Star Chamber.', ['Rush to him to see if he needs help', 229], ['Up-end him with the Dragon\'s Tail throw', 299]));
def(50, atk('punch', 'eu1', 'the bodyguards', 6, 9, {foes:EUS(6, 7), label:'The Iron Fist punch', win:78, then:[EUF, EUC()]}));
def(51, appoint('LHS', LHS), to(71));
def(52, {t:'fn', f:'sen', k:52, hint:HINT(76, 64)});
def(53, appoint('Grey', GREY), iff(FOUR, [to(13)], [to(73)]));
def(54, iff('has:Amulet of Nullaq', [to(29)], [to(204)]));
def(55, pop(1, 'the people\'s Watch is popular'), flag('d55'), iff('f:cPar|f:cGwy|f:cGol|f:cLHS', [], [flag('w55')]), note('Order collapses: you must form a new Watch on the advice of another Councillor (anyone named at 373, if none is at the table).'), to(373));
def(56, ep(-4, 'An old wound re-opens.'), ch('Make a Fate Roll to throw off his spell.', ['Spend a point of Inner Force: 2 more for this roll', [stat('ifc', -1, 'Inner Force'), fate('Throw off the wave of fatigue.', 80, 92, {add:2, addWhy:'Inner Force'})], IF1], ['Roll as you are', [fate('Throw off the wave of fatigue.', 80, 92)]]));
def(57, flag('extraT'), note('Golspiel will no longer pay for the Watch: you must find a further talent of gold in tax.'), to(7));
def(58, block('treat the rock as a blow.', 8, 310, 118));
def(59, iff(SHIN, [to(389)], [ch('The private confessional with Parsifal.', ['Kneel as normal', 319], ['Smash him to the matting with a Leaping Tiger kick', 329])]));
def(60, restN(2, 'two days at sea'), ch('"We shall arrive at the island tomorrow."', ['Ask him where you could find an Amulet of Nullaq', 72], ['Thank him and say nothing', 414]));
def(61, ch('The Lord High Steward stalks towards the exit.', ['Order him thrown into the dungeons', 81], ['Fell him from behind with a throwing star', 91, SHUR], ['Let him go free', 101]));
def(62, fate('Your boat is wrecked: swim for the island through the Elemental Sea.', 54, 74));
def(63, to(73));
def(64, {t:'fn', f:'sen', k:64, hint:HINT(148, 52, 76, 64, 160)});
def(65, ch('A messenger from Golspiel waits, with a message for your ears only.', ['Have him escorted out: Golspiel will stand trial at noon', 85], ['Send the Master of the Chamber out and admit him', 358], ['Keep them by you while he shouts his message from the far end of the hall', 105]));
def(66, atk('kick', 'eu1', 'the bodyguards', 7, 9, {foes:EUS(7, 6), label:'The Leaping Tiger kick', win:78, then:[EUF, EUC()]}));
def(67, flag('h67'), to(7));
def(68, ch('The priest of Nemesis reaches for his mace.', ['The Tiger\'s Paw chop', 104], ['The Leaping Tiger kick', 116], ['The Whirlpool throw', 128]));
def(69, end('dead', 'Mandrake\'s swordstick, carved with your name and the Rune of Everlasting Sleep, pierces your heart.'));
def(70, ch('The Cyclops topples into the chasm. The path runs past a cave mouth.', ['Enter the cave', 95], ['Continue up the path', 286]));
def(71, iff('f:b3', [iff('f:hadDama', [to(211)], [to(221)])], [to(211)]));
def(72, to(96));
def(73, ch('Foxglove, head of the Secret Informers.', ['Ask her into the Star Chamber', 83], ['Disappoint her', 93]));
def(74, end('dead', 'The Water Elementals plunge you to the depths and you drown in the Elemental Sea.'));
def(75, GUARDS());
def(76, {t:'fn', f:'sen', k:76, hint:HINT(148, 52, 64, 76, 160)});
def(77, flag('h77'), to(7));
def(78, ...NULLAQ, to(38));
def(79, to(38));
def(80, priNext(['The Whirlpool throw', 128], ['The Leaping Tiger kick', 116], ['The Tiger\'s Paw chop', 104]));
def(81, flag('lhsJail'), pop(-1, 'imprisoning him without trial'), to(71));
def(82, fate('Duck below the next rock: 1 off your Fate Modifier for this roll.', 106, 118, {add:-1, addWhy:'so little room to move'}));
def(83, appoint('Fox', FOX), pop(-1, 'you chose the head of the Yellow Lotus'), iff(FOUR, [to(13)], [to(103)]));
def(84, ch('The dragon descends towards the boy; you grab a dropped spear.', ['Drive the spear into the dragon\'s side', 396], ['Barge the boy aside and face the dragon yourself', 144]));
def(85, iff('f:cLHS|f:cFox', [to(115)], [flag('golFree'), note('The jury acquit Golspiel and set him free.'), to(145)]));
def(86, to(96));
def(87, chn('Whose advice on taxes will you heed?', [ch('Whose advice on taxes will you heed?', ['Parsifal and Force-Lady Gwyneth', 97], ['Greystaff', 107], ['Golspiel', 117, '!f:exempt'], ['The Lord High Steward', 127, '!f:exempt'], ['The Demagogue', 137], ['Solstice', 147, '!f:exempt'])],
  ['Parsifal and Force-Lady Gwyneth', 97, 'adv:cPar|adv:cGwy'], ['Greystaff', 107, 'adv:cGrey'], ['Golspiel', 117, ['adv:cGol', '!f:exempt']], ['The Lord High Steward', 127, ['adv:cLHS', '!f:exempt']], ['The Demagogue', 137, 'adv:cDem'], ['Solstice', 147, ['adv:cSol', '!f:exempt']]));
def(88, to(100));
def(89, end('dead', 'The false Parsifal\'s swordstick, carved with your name and the Rune of Everlasting Sleep, finds you: no-one has ever survived Mandrake.'));
def(90, stat('shur', -1, 'your Shuriken sinks with the Kraken'), iff(ACRO, [to(302)], [dodge('Something leaps at you out of the mist; you cannot block this magical attack.', 6, 276, 264)]));
def(91, roll('A Shuriken Roll at the Lord High Steward\'s head: two dice.', 2, [9, 12, 111], [6, 8, 121], [2, 5, 131], {shur:1}));
def(92, {t:'fn', f:'tired'}, priNext(['The Whirlpool throw', 128], ['The Leaping Tiger kick', 116], ['The Tiger\'s Paw chop', 104]));
def(93, to(103));
def(94, to(130));
def(95, ch('A heap of old clothes, weapons and bones in the cave.', ['Search through the heap', 274], ['Leave the cave and continue up the path', 286]));
def(96, ch('A priestess of Nullaq wears an Amulet of Nullaq.', ['Hide on the rooftops of the alley and ambush another priestess', 110], ['Try to break into the temple to steal one', 134], ['Wait until a ceremony is under way', 122]));
def(97, pop(1, 'the fine on the Temple to Nemesis'), iff('f:armyU', [to(157)], [tax(6, 'the plan of Parsifal and Gwyneth')]));
def(98, dodge('The dragon looses a bolt of electricity.', 6, 228, 198));
def(99, pop(-2, 'you forbid Gwyneth to march'), popGo(167, 109));
def(100, to(124));
def(101, to(71));
def(102, to(33));
def(103, ch('Solstice, High Priest of the Temple to Time: "Time is on your side."', ['Ask him into the Star Chamber', 113], ['Disappoint him', 123]));
def(104, atk('punch', 'pri', PRI, 8, 11, {label:'The Tiger\'s Paw chop', win:140, then:[PRIF(7, 'He swings his mace at your head.'), priNext(['The Leaping Tiger kick', 116], ['The Whirlpool throw', 128], ['Another chop', 104])]}));
def(105, iff('f:cLHS|f:cFox', [to(115)], [flag('golFree'), note('The jury acquit Golspiel and set him free.'), to(145)]));
def(106, to(142));
def(107, iff('f:armyU', [to(157)], [to(187)]));
def(108, ch('"Why should we aid you?" asks Galanwiel.', ['Offer him all your gold and gems', 216], ['Tell him a Devil-Beast guards the Orb and Sceptre, and you will slay it', 234], ['Promise that the Elves shall be forever welcome in Irsmuncast', 306]));
def(109, to(119));
def(110, ch('Another priestess of Nullaq, with two eunuchs, passes below you.', ['Jump down and spit a Poison Needle at her neck', 386, NEED], ['Jump down and drive a Tiger\'s Paw punch at her neck', 398, YUBI], ['Jump down behind her and use your Garotte', 408]));
def(111, flag('lhsDead'), item('Purple Jade Ring'), pop(-1, 'killing him out of hand'), to(71));
def(112, senNext(['The Dragon\'s Tail throw', 52], ['The Winged Horse kick', 64], ['The Cobra Strike', 76]));
def(113, appoint('Sol', SOL), iff(FOUR, [to(13)], [to(133)]));
def(114, atk('throw', 'eu1', 'the bodyguards', 5, 9, {foes:EUS(5, 6), label:'The Dragon\'s Tail throw (choose which one)',
  hit:[atk('punch', '$tgt', 'the toppled bodyguard', 4, 0, {grp:['eu1', 'eu2'], label:'A Tiger\'s Paw chop at his neck (Defense 4; 2 more damage)', win:78, then:[EUF, EUC(114)]})],
  miss:[EUF, EUC(114)]}));
def(115, ch('The Lord High Steward and Foxglove: watch the jurors, and strip Golspiel of his wealth.', ['Thank them and act on their advice', 155], ['Reject their plan: justice must find its true course', 165]));
def(116, atk('kick', 'pri', PRI, 7, 11, {label:'The Leaping Tiger kick', win:140, then:[PRIF(6, 'He swings the mace up at your stomach.'), priNext(['The Whirlpool throw', 128], ['The Tiger\'s Paw chop', 104], ['Another Leaping Tiger kick', 116])]}));
def(117, tax(7, 'temple taxes and the sale of Indulgences'));
def(118, ep(-3, 'A rock strikes you.'), to(130));
def(119, to(399));
def(120, end('dead', 'The needle is a speck of dust to the Kraken: it drops you, boat and all, into its beak.'));
def(121, ch('A spiral of silver flame pirouettes towards you.', ['Dive behind a group of royal servants', 141], ['Somersault over the fire', 151, ACRO], ['Try to disbelieve the fire', 161], ['Order him to dispel his magic fire', 171]));
def(122, ch('The lay worshippers enter the temple for the night\'s ceremony.', ['Climb one of the temple\'s turrets', 156, CLIMB], ['Join the throng of worshippers', 278]));
def(123, to(411));
def(124, ch('The Valley of Scorpions lies below.', ['Descend to the village straightaway', 196], ['Wait in hiding until nightfall', 208]));
def(125, flag('golBribe'), flag('golFree'), pop(-1, 'Golspiel has bought you off'), to(145));
def(126, to(79));
def(127, pop(-1, 'the priests of Nemesis are not punished'), tax(5, 'the Lord High Steward\'s equal tithe'));
def(128, ep(-2, 'A shock of energy from the priest\'s arm.'), priNext(['The Leaping Tiger kick', 116], ['The Tiger\'s Paw chop', 104]));
def(129, end('dead', 'It is not Parsifal but Mandrake, Guildmaster of Assassins: his swordstick pierces your heart.'));
def(130, iff(ESC, [to(154)], [to(166)]));
def(131, ch('Your star buries itself in the lintel above his head.', ['Wait in silence for the next supplicant', 71], ['Order him clapped in irons in the dungeon', 81]));
def(132, to(252));
def(133, ch('Parsifal, High Grandmaster of the Temple to Kwon.', ['Invite him into the Star Chamber', 143], ['Send a messenger to recall an earlier supplicant in his place', 153]));
def(134, ch('A servant\'s entrance at the rear of the temple.', ['Try the side door', 146], ['Scale the rooftops and then the temple spires', 156, CLIMB]));
def(135, flag('golFree'), note('The jury acquit Golspiel and set him free.'), to(145));
def(136, iff(ARROW, [to(28)], [to(40)]));
def(137, pop(1, 'you tax the rich to give to the poor'), tax(4, 'the Demagogue\'s window and stall taxes'));
def(138, iff(ACRO, [to(302)], [dodge('Something leaps at you out of the mist; you cannot block this magical attack.', 6, 276, 264)]));
def(139, iff(SHIN, [to(389)], [ch('The private confessional with Parsifal.', ['Kneel as normal', 319], ['Smash him to the matting with a Leaping Tiger kick', 329])]));
def(140, {t:'fn', f:'untired'}, ch('The Grandmaster of Shadows hurls the iron ring at your head.', ['Try to catch the ring', 152], ['Try to dodge it', 164]));
def(141, pop(-2, 'your servants burn while you hide'), to(71));
def(142, cycNext(['The Forked Lightning Strike kick', 322], ['The Iron Fist punch', 334], ['The Dragon\'s Tail throw', 346]));
def(143, appoint('Par', PAR), iff(FOUR, [to(163)], [to(153)]));
def(144, dodge('The dragon looses a bolt of electric energy.', 6, 228, 198));
def(145, GUARDS());
def(146, end('dead', 'You did not give the signal: the floor opens onto a thousand steel spikes.'));
def(147, tax(5, 'Solstice\'s taxes on the other temples'));
def(148, to(124));
def(149, iff('f:cLHS', [to(169)], [to(179)]));
def(150, end('dead', 'The Kraken\'s snapping beak slices you in two.'));
def(151, ch('You somersault over the silver flame.', ['Order him clapped in irons in the dungeon', 181], ['Wait in silence for the next supplicant', 71]));
def(152, ep(-4, 'The Grandmaster\'s dagger slides across your ribs.'), ch('He hurls the dagger at you, the corded hair streaking after it.', ['Catch the dagger and yank it away from him', 176], ['Dodge it', 188]));
def(153, {t:'fn', f:'recall', hint:HINT(163, 173, 153)});
def(154, ch('You cut yourself free of the net with a Shuriken.', ['Use your Garotte', 178], ['Spit a Poison Needle', 190, NEED], ['An Iron Fist punch at the back of its neck, with Inner Force', 202, IF1], ['An Iron Fist punch at its neck, without Inner Force', 214]));
def(155, flag('golBan'), note('Golspiel is found guilty and exiled; his wealth is seized by the Crown and the treasury is full.'), to(75));
def(156, iff(LOCK, [to(170)], [to(182)]));
def(157, iff('n:pop>=5', [to(197)], [end('dead', 'The priests of Nemesis lead the Usurper\'s army in counter-revolution; no-one lifts a finger to help you, and you are broken on the wheel.')]));
def(158, item('Lion Signet Ring'), note('Paladin gives you a gold signet ring with a carven lion, for Galanwiel of the Wood-Elves, and a boat.'), to(26));
def(159, ch('"Kill him, Avenger!" shouts Foxglove, as Parsifal staggers towards you.', ['Pull Parsifal to safety outside the room', 229], ['Bury a throwing star in his face', 309, SHUR]));
def(160, plain('Trap his blade under your arm: an attack against Defense 6.', 6, 184, 172));
def(161, iff(SHIN, [note('Heart Training: you triumph over the pain.')], [stat('ifc', -1, 'the silver fire')]), pop(-2, 'you were bested in your own Throne Room'), to(71));
def(162, iff(['watch:gwy', 'f:cGwy', 'f:armyD'], [to(201)], [to(341)]));
def(163, iff('f:cGwy', [to(203)], [to(213)]));
def(164, ch('He whips back the ring and sends the dagger hurtling at you.', ['Catch the dagger and yank it away from him', 176], ['Simply dodge it', 188]));
def(165, flag('golFree'), note('The jury acquit Golspiel and set him free.'), to(145));
def(166, end('dead', 'The Horned Cyclops takes up its club; death is instantaneous.'));
def(167, end('dead', 'Public support for your rule is at a low ebb: the priests of Nemesis storm the Palace and you are broken on the wheel.'));
def(168, ep(-4, 'The dragon\'s tail cracks across your legs.'), dodge('A lancing bolt of electricity.', 6, 228, 198));
def(169, ch('"Overlord, you may safely return. We have dealt with the imposter."', ['Go back in', 209], ['Follow your bodyguards\' advice and return to your study', 179]));
def(170, fate('Somersault into the corridor past the crossbow bolt.', 230, 254));
def(171, ch('The silver flame shivers and dies.', ['Order him clapped in irons in the dungeon', 181], ['Calmly await the next supplicant', 71]));
def(172, SENF(6, 'He twists his blade and slashes at your rib-cage.'), senNext(['The Dragon\'s Tail throw', 52], ['The Cobra Strike punch', 76], ['The Winged Horse kick', 64]));
def(173, appoint('Fox', FOX), pop(-1, 'you chose the head of the Yellow Lotus'), to(163));
def(174, to(252));
def(175, guard('monks'), to(205));
def(176, block('catch the dagger.', 6, 200, 212));
def(177, iff('f:cPar', [to(207)], [to(217)]));
def(178, iff(ACRO, [to(226)], [to(238)]));
def(179, ch('Mandrake attacks you with his swordstick.', ['Dodge aside and use the Whirlpool throw', 189], ['Try the Forked Lightning Strike kick', 199]));
def(180, end('dead', 'You leap right into the dragon\'s jaws.'));
def(181, flag('lhsJail'), pop(1, 'you are seen as a strong ruler'), to(71));
def(182, iff(POIS, [to(218)], [to(206)]));
def(183, flag('h183'), to(7));
def(184, fa('The Ninja Sentinel\'s dagger', 7, '1D', {id:'sen', note:'He darts in and slashes at your face.'}), flag('senDis'), note('He has no sword now: his Defense is 1 lower and 1 comes off his attack rolls.'), senNext(['The Dragon\'s Tail throw', 52], ['The Cobra Strike punch', 76], ['The Winged Horse kick', 64]));
def(185, guard('dama'), to(205));
def(186, ch('The Kraken rises before the boat.', ['Stay in the boat', 210], ['Leap out and take your chances in the sea', 242]));
def(187, ch('The Temple to Time refuses to pay; the Temple to Nemesis is bankrupt after four talents.', ['Force the Temple to Time to pay', 197], ['Take the four talents', [tax(4, 'from the Temple to Nemesis')]]));
def(188, ch('He lands before you, smiling, mocking you.', ['Jump up and lash your instep at his head', 224], ['Wait for him to make a move', 236]));
def(189, to(419));
def(190, bonus(2, 'it is briefly disoriented'), CYCKP());
def(191, end('dead', 'The poisoned crossbow bolt grazes your thigh.'));
def(192, dodge('The dragon looses a bolt of electricity.', 6, 228, 198));
def(193, flag('h193'), to(7));
def(194, to(33));
def(195, guard('samurai'), pop(-1, 'the people resent foreign bodyguards'), to(205));
def(196, end('dead', 'Scores of Scorpion Ninja surround you and cut you to ribbons.'));
def(197, pop(-2, 'fighting in the streets'), tax(4, 'squeezed from the Temple to Nemesis'));
def(198, ep(-3, 'The bolt sears you.'), DRAG());
def(199, end('dead', 'Mandrake\'s swordstick pierces your heart.'));
def(200, iff(SHIN, [to(272)], [to(296)]));
def(201, ch('The people idolize Gwyneth and cry for her to lead the army out.', ['Order her to march towards the Rift', 355], ['Order her to defend the walls of the city', 99]));
def(202, stat('ifc', -1, 'Inner Force'), ch('The Cyclops is dead.', ['Search the heap of bric-a-brac', 274], ['Leave the cave and head up the path', 286]));
def(203, to(373));
def(204, end('dead', 'A tentacle of the Kraken closes about your waist and draws you beneath the waves.'));
def(205, ch('The fate of the army: those with advice place their fists on the table.', ['The Demagogue', 215, ['!f:h215', 'f:cDem']], ['Force-Lady Gwyneth', 225, ['!f:h225', 'f:cGwy']], ['The Lord High Steward', 235, ['!f:h235', 'f:cLHS']], ['Greystaff', 245, ['!f:h245', 'f:cGrey']], ['Solstice', 255, ['!f:h255', 'f:cSol']], ['You have heard all you wish to hear', 265]));
def(206, end('dead', 'The poison reaches your heart.'));
def(207, ch('The fate of the Order of the Yellow Lotus: who will speak?', ['The Lord High Steward', 227, ['!f:h227', 'adv:cLHS']], ['Parsifal or Force-Lady Gwyneth', 237, ['!f:h237', 'adv:cPar|adv:cGwy']], ['Foxglove', 247, '!f:h247'], ['Greystaff or the Demagogue', 257, ['!f:h257', 'adv:cGrey|adv:cDem']], ['You have heard all you wish to hear', 267]));
def(208, iff(LOCK, [to(418)], [to(220)]));
def(209, end('dead', 'Foxglove and the Lord High Steward betray you to Mandrake.'));
def(210, ch('The Kraken\'s huge eyes stare at you.', ['Hurl a Shuriken at one of its eyes', 90, SHUR], ['Spit a Poison Needle at an eye', 120, NEED], ['Leap out of the boat into the sea', 150]));
def(211, ch('Force-Lady Gwyneth awaits your decision.', ['Invite her into the Star Chamber', 231], ['Disappoint her', 241]));
def(212, ep(-4, 'The dagger sinks into your shoulder.'), ch('He lands before you, smiling, mocking you.', ['Jump up and lash your instep at his head', 224], ['Wait for him to make a move', 236]));
def(213, to(223));
def(214, hurtFoe('cyc', CYC, 19, 6), CYCKP());
def(215, flag('h215'), to(205));
def(216, restN(2, 'a day and a night in the forest'), fate('You swim out into the Elemental Sea.', 54, 74));
def(217, ch('The fate of the Order of the Yellow Lotus: who will speak?', ['Force-Lady Gwyneth', 317, ['!f:h317', 'adv:cGwy']], ['Foxglove', 327, '!f:h327'], ['Greystaff or the Demagogue', 337, ['!f:h337', 'adv:cGrey|adv:cDem']], ['The Lord High Steward', 347, ['!f:h347', 'adv:cLHS']], ['You have heard all you wish to hear', 357]));
def(218, fate('Dive into the corridor past the crossbow bolt.', 230, 191));
def(219, ch('Mandrake\'s acid blinds both Samurai.', ['A Shuriken to make him drop the swordstick', 239, SHUR], ['A Winged Horse kick', 249]));
def(220, block('take the wooden shaft on your forearm.', 6, 328, 340, true));
def(221, ch('Force-Lady Gwyneth: "I can restore law for you, Avenger."', ['Invite her into the Star Chamber', 231], ['Disappoint her', 241]));
def(222, iff(ACRO, [to(98)], [dodge('The dragon lashes at you with its tail as you try to vault over it.', 6, 192, 168)]));
def(223, to(233));
def(224, ep(-4, 'His Winged Horse kick takes you in the chest.'), ch('He twirls the ring and edges closer.', ['Wait for the ring, entangle your wrist in it and drive a Leaping Tiger kick at his face', 248], ['Sweep his legs with a Dragon\'s Tail throw', 260]));
def(225, flag('h225'), to(205));
def(226, iff(SHUR, [ch('You have time to throw a Shuriken before it closes (its Defense is 6).', ['Hurl a Shuriken', [atk('shuriken', 'cyc', CYC, 6, 19, {label:'A Shuriken at the Cyclops', then:[CYCKP()]})]], ['Do not throw', [CYCKP()]])], [CYCKP()]));
def(227, flag('h227'), to(207));
def(228, DRAG());
def(229, end('dead', 'It is not Parsifal but Mandrake, Guildmaster of Assassins: his swordstick pierces your heart.'));
def(230, ...NULLAQ, to(79));
def(231, appoint('Gwy', GWY), to(251));
def(232, ep(-3, 'A blade cuts open your calf.'), KUSC());
def(233, ch('The Watch: those with advice place their fists on the table.', ['Parsifal', 243, ['!f:h243', 'f:cPar']], ['Golspiel', 253, ['!f:h253', 'f:cGol']], ['Foxglove', 263, ['!f:h263', 'f:cFox']], ['The Lord High Steward', 273, ['!f:h273', 'f:cLHS']], ['The Demagogue', 283, ['!f:h283', 'f:cDem']], ['You have heard all you wish to hear', 293]));
def(234, to(252));
def(235, flag('h235'), to(205));
def(236, block('the dagger driven at your chest.', 8, [], [ep(-5, 'The dagger strikes your chest.')]), ch('He twirls the ring again.', ['Wait for the ring, entangle your wrist in it and drive a Leaping Tiger kick at his face', 248], ['Sweep his legs with a Dragon\'s Tail throw', 260]));
def(237, flag('h237'), to(207));
def(238, ep(-4, 'The Cyclops throws you against the wall of the cave.'), CYCKP());
def(239, roll('A Shuriken Roll at Mandrake: his Defense at this range is only 5. Two dice, more than 5 hits.', 2, [6, 12, 259], [2, 5, 269], {shur:1}));
def(240, flag('armyD'), note('The army is strengthened by two thousand shieldmaidens of Dama; the Usurper\'s army remains.'), to(3));
def(241, ch('"Goodmorrow to you, Avenger."', ['Calmly await the next supplicant', 251], ['Tell her she must obey if you order her to keep the Watch', 261]));
def(242, fate('You leap out and take your chances in the sea.', 282, 318));
def(243, flag('h243'), to(233));
def(244, chn('He pulls up in surprise at seeing you facing him.', [note('You have neither a Shuriken nor the skill of Poison Needles: you fight him.'), KUSC()], ['Hurl a Shuriken', 292, SHUR], ['Spit a Poison Needle', 304, NEED]));
def(245, flag('h245'), to(205));
def(246, iff(ACRO, [to(302)], [dodge('Something lunges at you out of the mist; you cannot block this magical attack.', 6, 276, 264)]));
def(247, flag('h247'), to(207));
def(248, hurtFoe('gm', GM, 15, 4), iff(SHIN, [to(272)], [to(296)]));
def(249, block('bring your arm across to stop Mandrake\'s blade.', 6, 47, 69));
def(250, yatk('kick', 'cyc', CYC, 7, 19, {label:'The Leaping Tiger kick', win:298, then:[fa(CYC, 7, '2D', {id:'cyc', note:'It tries to smash its fist into your face.'}), cycNext(['The Iron Fist punch', 262], ['Another kick', 250])]}, 2));
def(251, iff(['f:b3', 'f:merchants|has:Red Coral Bracelet|has:Amber Pendant'], [to(301)], [iff('has:Jade Lotus Flower', [], [item('Jade Lotus Flower')]), note('Golspiel gave you a jade lotus blossom.'), to(311)]));
def(252, ch('The Fangs of Nadir crash together before you.', ['Pass nearest the left-hand mass of rock', 48], ['Pass nearest the right', 62]));
def(253, flag('h253'), to(233));
def(254, iff(POIS, [to(266)], [to(206)]));
def(255, flag('h255'), to(205));
def(256, block('twist away from the Shuriken.', 7, [], [ep(-3, 'The Shuriken embeds itself in your shoulder.')], true), KUSC());
def(257, flag('h257'), to(207));
def(258, end('dead', 'The Elementals hold you fast and drown you in the Elemental Sea.'));
def(259, to(419));
def(260, end('dead', 'He slices the dagger across the back of your neck.'));
def(261, ch('"At a price, Avenger; the treasury is empty."', ['Let her leave and await the next supplicant', 251], ['Order her clapped in irons', 271]));
def(262, yatk('punch', 'cyc', CYC, 6, 19, {label:'The Iron Fist punch', win:298, then:[fa(CYC, 7, '2D', {id:'cyc', note:'It lowers its head and tries to gore you.'}), cycNext(['The Leaping Tiger kick', 250], ['Another punch', 262])]}, 2));
def(263, flag('h263'), to(233));
def(264, ep(-6, 'Its talons rake you.'), DEVSH());
def(265, chn('Whose advice on the army will you act on?', [ch('Whose advice on the army will you act on?', ['The Demagogue', 275], ['Force-Lady Gwyneth', 285], ['The Lord High Steward', 240], ['Greystaff', 21], ['Solstice', 240])],
  ['The Demagogue', 275, 'adv:cDem'], ['Force-Lady Gwyneth', 285, 'adv:cGwy'], ['The Lord High Steward', 240, 'adv:cLHS'], ['Greystaff', 21, 'adv:cGrey'], ['Solstice', 240, 'adv:cSol']));
def(266, ...NULLAQ, to(79));
def(267, ch('Whose advice on the Yellow Lotus will you take?', ['Parsifal and Force-Lady Gwyneth', 277, 'adv:cPar|adv:cGwy'], ['The Demagogue and Greystaff', 287, 'adv:cDem|adv:cGrey'], ['The Lord High Steward', 297, 'adv:cLHS'], ['Foxglove\'s, by leaving the room', 307]));
def(268, yatk('kick', 'kus', KUS, 8, 14, {label:'The Forked Lightning Strike kick', win:316, hit:[fa(KUS, 7, '1D+1', {id:'kus', note:'He spins and whips the weighted chain at your face.'}), KUSC()], miss:[ep(-4, 'He wraps the chain around your leg.'), KUSC()]}, 1));
def(269, end('dead', 'Mandrake\'s swordstick enters your heart.'));
def(270, to(360));
def(271, ch('Gwyneth draws her longsword; the monks quail.', ['Attack her yourself', 281], ['Let her go', 291]));
def(272, ch('Darkness: something touches your chest.', ['Strike out with an Iron Fist punch', 332], ['Slide forward into a sweeping Dragon\'s Tail throw', 344]));
def(273, flag('h273'), to(233));
def(274, item('Scorpion Ring'), to(286));
def(275, end('dead', 'The citizen militia is cut down by the Spawn of the Rift; you are taken and broken on the wheel.'));
def(276, DEVSH());
def(277, flag('lotusGone'), to(407));
def(278, ch('A priestess of Nullaq stares at you in astonishment.', ['Spit a Poison Needle at her', 290, NEED], ['Run to attack her', 300]));
def(279, end('dead', 'The man beside you is Mandrake, not Parsifal.'));
def(280, to(316));
def(281, end('fail', 'Gwyneth dies, but the three most powerful factions and the common people are against you: you return to the Island of Tranquil Dreams to live as a hermit.'));
def(282, fate('Make another Fate Roll: 2 off your Fate Modifier for this roll.', 246, 258, {add:-2, addWhy:'for this roll only'}));
def(283, flag('h283'), to(233));
def(284, ch('Darkness: something touches your chest.', ['Strike out with an Iron Fist punch', 332], ['Slide forward into a Dragon\'s Tail sweep', 344]));
def(285, pop(1, 'the shieldmaidens replace the army'), unflag('armyU'), flag('armyD'), iff('watch:gwy', [to(3)], [iff('watch:merc', [to(295)], [iff('watch:fox', [to(305)], [{t:'fn', f:'nemWatch', hint:HINT(3, 305)}])])]));
def(286, ch('Cold, hostile eyes watch you in the clearing below the crags.', ['Ignore the feeling and climb the crags', 394], ['Dive for the cover of an outcrop', 406], ['Hold up the ring: "returning from a mission for the Grandmaster of Shadows"', 4, 'has:Scorpion Ring'], ['Hold up the ring: "with messages from the Island of Plenty"', 16, 'has:Scorpion Ring']));
def(287, flag('lotusGone'), to(407));
def(288, to(9));
def(289, ch('Parsifal is down; a shieldmaiden\'s sword is raised to smite you.', ['Attack the shieldmaiden', 89], ['Finish off your fallen victim', 359]));
def(290, ...NULLAQ, to(342));
def(291, pop(-2, 'you backed down before Gwyneth'), to(251));
def(292, hurtFoe('kus', KUS, 14, 3), KUSC());
def(293, chn('Whose advice on the Watch will you act on?', [ch('Whose advice on the Watch will you act on?', ['Parsifal', 303], ['Golspiel', 313], ['Foxglove', 323], ['The Lord High Steward', 333], ['The Demagogue', 343, '!f:d343'])],
  ['Parsifal: Gwyneth and the shieldmaidens', 303, 'adv:cPar'], ['Golspiel: his mercenaries', 313, 'adv:cGol'], ['Foxglove: the Yellow Lotus', 323, 'adv:cFox'], ['The Lord High Steward: the Temple to Nemesis', 333, 'adv:cLHS'], ['The Demagogue: the people', 343, ['adv:cDem', '!f:d343']]));
def(294, plain('Thrust the spear into its maw: the dragon\'s Defense is 8.', 8, 384, 374));
def(295, pop(-2, 'Golspiel wrests power from your hands'), to(3));
def(296, iff(ACRO, [to(284)], [fate('A mist of dust and liquid: cover your eyes in time.', 308, 320)]));
def(297, pop(-2, 'you keep the Secret Informers'), popGo(315, 407));
def(298, ch('The Cyclops is dead.', ['Search the pile of bric-a-brac', 274], ['Leave the cave and move on up the path', 286]));
def(299, ch('Parsifal shouts to the monks to kill you; one leaps at you.', ['Block the kick', 129], ['A killing blow to the neck of the fallen Parsifal', 359]));
def(300, dodge('A web of glutinous strands; you cannot block it.', 7, 336, 350));
def(301, ch('Golspiel offers money, influence, good counsel.', ['Invite him into the Star Chamber', 351], ['Disappoint him', 321]));
def(302, DEVSH());
def(303, watch('gwy'), pop(1, 'Gwyneth restores order impartially'), to(353));
def(304, to(316));
def(305, end('dead', 'Foxglove\'s Order fans the flames of counter-revolution; you are broken on the wheel.'));
def(306, restN(2, 'a day and a night in the forest'), fate('You swim out into the Elemental Sea.', 54, 74));
def(307, ch('Foxglove is on her feet, making a strange gesture.', ['Run out of the Star Chamber', 149], ['Wait to see what is going on', 159]));
def(308, ch('Darkness: something touches your chest.', ['Strike out with an Iron Fist punch', 332], ['Slide forward into a sweeping Dragon\'s Tail throw', 344]));
def(309, to(419));
def(310, fate('Throw yourself forward under the flying rock: 1 more on your Fate Modifier for this roll.', 106, 118, {add:1, addWhy:'for this roll only'}));
def(311, ch('Golspiel sent the werewolf to slay you.', ['Order the monks to clap him in irons', 361], ['Order him to stand trial for high treason tomorrow', 371], ['Wait to hear what he has to say', 381]));
def(312, flag('elfFriend'), note('Lithuel names you Elf-Friend.'), to(79));
def(313, watch('merc'), pop(-2, 'bribery and corruption'), to(353));
def(314, atk('kick', 'dev', DEVB, 8, 14, {label:'The Forked Lightning Strike', winAt:4, win:354, then:[fa(DEVB, 7, '1D+3', {id:'dev', note:'Its talons.'}), devNext(['The Tiger\'s Paw chop', 338], ['The Whirlpool throw', 324], ['Another kick', 314])]}));
def(315, end('dead', 'Agitators turn the city against you; the priests of Nemesis come for you, and you are broken on the wheel.'));
def(316, iff('has:Scorpion Ring', [to(376)], [iff(LOCK, [to(388)], [to(400)])]));
def(317, flag('h317'), to(217));
def(318, end('dead', 'The Kraken draws you into its mouth.'));
def(319, dodge('The acid spurts from the swordstick\'s tip.', 5, 369, 379));
def(320, end('dead', 'Blinded, you block a few lunges by sound alone, but the blade gets through.'));
def(321, to(331));
def(322, yatk('kick', 'cyc', CYC, 7, 19, {label:'The Forked Lightning Strike kick', win:70, then:[fa(CYC, 7, '1D+3', {id:'cyc', note:'It tries to bring its fists together on your head.'}), cycNext(['The Dragon\'s Tail throw', 346], ['The Iron Fist punch', 334], ['Another kick', 322])]}, 2));
def(323, watch('fox'), pop(-2, 'the people never trust Foxglove\'s Watch'), to(353));
def(324, atk('throw', 'dev', DEVB, 6, 14, {label:'The Whirlpool throw', winAt:4, win:354,
  hit:[bonus(2, 'it is thrown'), iff('rul:rDev=b', [devNext(['Kick it as it rises', 314], ['Punch it as it rises', 354])], [devNext(['Kick it as it rises: the Forked Lightning Strike', 314], ['Punch it as it rises: the Tiger\'s Paw chop', 338])])],
  miss:[fa(DEVB, 5, '1D+3', {id:'dev', note:'It tries to choke you with its taloned hands.'}), devNext(['The Tiger\'s Paw chop', 338], ['The Forked Lightning Strike', 314])]}));
def(325, ch('Foxglove calls at the Palace.', ['Call your bodyguard close and have her brought to your study', 335], ['Tell her never to call on you uninvited', 345]));
def(326, to(79));
def(327, flag('h327'), to(217));
def(328, KUSHOLD());
def(329, atk('kick', 'mand', 'Mandrake', 6, 99, {label:'The Leaping Tiger kick (his Defense is only 6)', noDmg:true, noIF:true, hit:339, miss:349}));
def(330, stat('shur', -2, 'two Shuriken hurled into the dragon\'s mouth'), to(360));
def(331, ch('The Demagogue: "With the people behind you, all things become possible."', ['Ask him into the Star Chamber', 391], ['Disappoint him', 401]));
def(332, ep(-6, 'His sword bites into your thigh.'), ch('He is in front of you now.', ['A high Winged Horse kick at head height', 356], ['A low kick, three feet off the ground', 368]));
def(333, watch('nem'), pop(-2, 'the followers of Nemesis still oppress'), to(353));
def(334, yatk('punch', 'cyc', CYC, 6, 19, {label:'The Iron Fist punch', win:70, then:[fa(CYC, 7, '1D+3', {id:'cyc', note:'You dive aside from its blow.'}), cycNext(['The Dragon\'s Tail throw', 346], ['The Forked Lightning Strike kick', 322], ['Another punch', 334])]}, 2));
def(335, to(365));
def(336, ...NULLAQ, to(342));
def(337, flag('h337'), to(217));
def(338, atk('punch', 'dev', DEVB, 7, 14, {label:'The Tiger\'s Paw chop', winAt:4, win:354, then:[fa(DEVB, 6, '1D+3', {id:'dev', note:'It tries to rip open your stomach.'}), devNext(['The Forked Lightning Strike', 314], ['The Whirlpool throw', 324], ['Another chop', 338])]}));
def(339, to(419));
def(340, ep(-6, 'The sickle blade cuts you.'), KUSHOLD());
def(341, to(119));
def(342, ch('"Who are you, Mortal?" asks Lithuel.', ['Tell her your tale', 312], ['Wish her well and say you cannot tarry', 326]));
def(343, pop(1, 'the people\'s Watch is popular'), flag('d343'), note('Order collapses on the Edgeside: you must choose again.'), to(293));
def(344, iff(ARROW, [to(380)], [to(392)]));
def(345, pop(-1, 'agitators spread lies about you'), to(365));
def(346, ep(-6, 'Its massive foot cracks a rib.'), cycNext(['The Forked Lightning Strike kick', 322], ['The Iron Fist punch', 334]));
def(347, flag('h347'), to(217));
def(348, stat('ifc', -1, 'Inner Force'), atk('kick', 'dragon', 'The blue dragon', 7, 99, {label:'The Leaping Tiger kick at its snout, with Inner Force', noDmg:true, noIF:true, hit:270, miss:180}));
def(349, end('dead', 'Mandrake\'s swordstick finds your heart.'));
def(350, ep(-4, 'The burning web.'), iff(FEIGN, [to(362)], [to(372)]));
def(351, appoint('Gol', GOL), to(331));
def(352, KUSC());
def(353, to(363));
def(354, atk('kick', 'skel', 'The Animated Skeleton', 6, 10, {label:'The Winged Horse kick', win:366, then:[fa('The Animated Skeleton', 7, '1D+1', {id:'skel'}), to(354)]}));
def(355, end('dead', 'The army is destroyed and the Force-Lady with it; the black tide engulfs the city.'));
def(356, end('dead', 'A sword is driven up into your vitals.'));
def(357, ch('Whose advice on the Yellow Lotus will you take?', ['Parsifal and Gwyneth', 367, 'adv:cPar|adv:cGwy'], ['The Demagogue and Greystaff', 377, 'adv:cDem|adv:cGrey'], ['The Lord High Steward', 387, 'adv:cLHS'], ['Foxglove\'s, by summoning her to your study', 397]));
def(358, ch('Antocidas the One-Eyed offers ten talents of gold for Golspiel\'s freedom.', ['Golspiel will be set free forthwith', 125], ['No-one in the city is above your law', 135]));
def(359, to(419));
def(360, ch('"How can I repay you?" asks Paladin.', ['Ask him for an Amulet of Nullaq', 410], ['Tell him who you are and what you seek to do', 158]));
def(361, flag('golJail'), to(331));
def(362, ...NULLAQ, to(342));
def(363, iff('f:golTrial|f:golJail', [to(65)], [to(75)]));
def(364, end('dead', 'The blade buries itself in your neck.'));
def(365, ch('A stone with a message is thrown into the Palace gardens.', ['Order the random arrest of fifty people a day until the culprits are found', 375], ['Ignore the incident', 385]));
def(366, dodge('The Devil-Beast\'s magic; you cannot block it.', 6, 378, 390));
def(367, flag('lotusGone'), to(59));
def(368, hurtFoe('gm', GM, 15, 3), iff(ARROW, [to(380)], [to(392)]));
def(369, to(419));
def(370, to(286));
def(371, flag('golTrial'), to(331));
def(372, end('dead', 'The Breath of Nullaq turns your lungs to water.'));
def(373, ch('The Watch: those with advice place their fists on the table.', ['Parsifal', 383, ['!f:h383', 'f:cPar|f:w55']], ['Golspiel', 393, ['!f:h393', 'f:cGol|f:w55']], ['Force-Lady Gwyneth', 403, ['!f:h403', 'f:cGwy|f:w55']], ['The Lord High Steward', 413, ['!f:h413', 'f:cLHS|f:w55']], ['The Demagogue', 5, ['!f:h5', 'f:cDem']], ['You have heard all you wish to hear', 15]));
def(374, end('dead', 'The dragon\'s jaws close about your midriff.'));
def(375, end('dead', 'Your tyranny turns the people against you; the followers of Nemesis rise up and you are broken on the wheel.'));
def(376, ch('A sentry stands, unmoving, in the dim corridor.', ['Creep forward and garotte the sentry', 412], ['Hurl a Shuriken at his head from the corner', 8, SHUR]));
def(377, flag('lotusGone'), to(59));
def(378, to(420));
def(379, end('dead', 'The acid blinds you and the swordstick pierces your heart.'));
def(380, ch('A short wooden stick drops from his sleeve; he darts in.', ['Try to block it', 404], ['Let him hit you and drive a Leaping Tiger kick into his face', 416]));
def(381, ch('Golspiel offers money, influence, good counsel.', ['Invite him into the Star Chamber', 351], ['Disappoint him', 321]));
def(382, iff(SHUR, [atk('shuriken', 'cyc', CYC, 6, 19, {label:'A Shuriken at the Cyclops', then:[to(142)]})], [to(142)]));
def(383, flag('h383'), to(373));
def(384, to(360));
def(385, {t:'fn', f:'t385', hint:HINT(395, 415)});
def(386, EUC());
def(387, pop(-2, 'you keep the Secret Informers'), popGo(315, 59));
def(388, ch('A sentry stands, unmoving, in the dim corridor.', ['Creep forward and garotte the sentry', 412], ['Hurl a Shuriken at his head from the corner', 8, SHUR]));
def(389, ch('Heart Training: this may be an imposter.', ['Kneel before him as usual', 319], ['Knock him to the matting with a Leaping Tiger kick', 329]));
def(390, ep(-6, 'The Devil-Beast\'s magic strikes you.'), to(420));
def(391, appoint('Dem', DEM), iff(FOUR, [to(13)], [to(23)]));
def(392, ep(-3, 'The flying sword gashes your arm.'), ch('A short wooden stick drops from his sleeve; he darts in.', ['Try to block it', 404], ['Let him hit you and drive a Leaping Tiger kick into his face', 416]));
def(393, flag('h393'), to(373));
def(394, iff(ARROW, [to(28)], [to(40)]));
def(395, iff(['f:b3', 'has:Red Coral Bracelet'], [to(405)], [to(7)]));
def(396, plain('Drive the spear between two scales: the dragon\'s Defense is 7.', 7, 222, 126));
def(397, to(139));
def(398, EUC());
def(399, ch('Kwon bids you bring back the Orb and Sceptre of Telmain.', ['Do as your god bids', 409], ['Stand beside your people in their hour of need', 315]));
def(400, end('dead', 'Scorpion Ninja come at you from front and behind, and at last you are overwhelmed.'));
def(401, to(23));
def(402, to(79));
def(403, flag('h403'), to(373));
def(404, GMC());
def(405, iff('f:golBan', [to(7)], [ch('Golspiel would be Guildmaster of Merchants, as you agreed.', ['Honor your agreement with him', 17], ['Go back on your word', 27])]));
def(406, senNext(['The Dragon\'s Tail throw', 52], ['The Winged Horse kick', 64], ['The Cobra Strike', 76]));
def(407, iff('guard:samurai', [to(417)], [iff('guard:dama', [to(39)], [to(49)])]));
def(408, end('dead', 'The eunuchs hack you to pieces as the priestess\'s web holds you.'));
def(409, to(10));
def(410, to(79));
def(411, ch('Solstice materializes once again: "Time is on your side."', ['Reverse your decision and invite him to be a Councillor', 113], ['Stick by your earlier decision', 123], ['Tell him your answer will always be the same', 133]));
def(412, ep(-5, 'A Ninja drops from a trap-door with a Sai in each hand.'), atk('punch', 'sen2', 'The Scorpion Ninja', 7, 99, {label:'Your attack on the Scorpion Ninja', noDmg:true, noIF:true, hit:20, miss:32}));
def(413, flag('h413'), to(373));
def(414, ch('"Perhaps you would like me to drop you here, sir?"', ['Into the island\'s harbor', 96], ['On to the Haven of Tor', 194]));
def(415, pop(1, 'you abolish the marriage licenses'), to(177));
def(416, ep(-4, 'The sickle blade sinks into your shoulder.'), GMC());
def(417, ch('Parsifal staggers out of the smoke-filled Star Chamber.', ['Order the Samurai to arrest him', 219], ['Rush to him to see if he needs help or healing', 229]));
def(418, ch('A turfed-over pit lies ahead.', ['Walk up to it and open it', 232], ['Turn around and walk backwards past it, facing it', 244], ['Walk past it a few feet and crouch down, facing it', 256]));
def(419, to(162));
def(420, end('win', 'You hold the Orb and Sceptre of Telmain. But Honoric\'s raven brings word: the Legion of the Sword of Doom shall conquer Irsmuncast. Your adventure continues in Warbringer!'));
S.start = {s:[{t:'fn', f:'init'},
  iff(['!skill:ShinRen', '!skill:Yubi-Jutsu'], [ch('Special Rules for Book 4: you may also have learned just one of the two superior skills taught by the Grandmaster of the Dawn.', ['Shin-Ren, Heart Training', [skill('Shin-Ren')]], ['Yubi-Jutsu, Nerve Striking', [skill('Yubi-Jutsu')]], ['Neither', []])]),
  note('Read the opening of the book (Background, The New Overlord and the Special Rules for Book 4) in your copy. Your Popularity Rating begins at 2, as the Charter of Rulership shows.'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const num = v => Number(v) || 0;
const g = n => ({t:'goto', to:String(n)});
const rulOf = (c, k) => (((c.sf || {}).rul || {})[k]) || 'a';
const CN = {LHS:'the Lord High Steward', Gwy:'Force-Lady Gwyneth', Gol:'Golspiel', Dem:'the Demagogue', Grey:'Greystaff', Fox:'Foxglove', Sol:'Solstice', Par:'Parsifal'};
const WATCH = {gwy:'Force-Lady Gwyneth and the shieldmaidens of Dama', merc:'Antocidas the One-Eyed and Golspiel\'s mercenaries', nem:'the Temple to Nemesis', fox:'Foxglove and the Order of the Yellow Lotus', people:'the people'};
const GUARD = {monks:'the monks of Kwon', dama:'the shieldmaidens of Dama', samurai:'Onikaba and the Samurai'};
const council = F => Object.keys(CN).filter(k => F['c' + k]);
/* the costs facing the Crown (385) */
function costs(c){ const F = c.sf || {}, L = [];
  if(F.armyU) L.push(['the Usurper\'s army', 3]);
  if(F.armyD) L.push(['the shieldmaidens of Dama in the army', 2]);
  if(F.watch === 'gwy' && !F.exempt) L.push(['the shieldmaidens of Dama as City Watch', 1]);
  if(!F.lotusGone && (F.watch === 'fox' || rulOf(c, 'rLotus') === 'b')) L.push(['the Order of the Yellow Lotus', 1]);
  if(F.extraT) L.push(['the mercenaries\' Watch, now that Golspiel will not pay for it', 1]);
  L.push(['Palace servants and messengers', 1], ['living in state in the Palace', 1], ['returning property confiscated by the Usurper', 1]);
  return L; }
const treasury = F => F.golBan ? 25 : F.golBribe ? 10 : 0;
const fnx = {
  init(c, st, H){ const F = H.F(c); F.pop = 2; F.nC = 0; F.armyU = 1; },
  pen(c){ c.g.blockPen = 1; },
  pop(c, st, H){ const F = H.F(c); F.pop = num(F.pop) + num(st.n); H.say(c, `Popularity ${st.n > 0 ? '+' : '−'}${Math.abs(st.n)}${st.why ? ' · ' + st.why : ''} (now ${F.pop}).`); },
  appoint(c, st, H){ const F = H.F(c); if(F['c' + st.k]) return; F['c' + st.k] = 1; F.nC = council(F).length; H.say(c, `${st.name} is one of your Privy Councillors (${F.nC} of 4).`); },
  watch(c, st, H){ const F = H.F(c); F.watch = st.w; H.say(c, `The Watch is kept by ${WATCH[st.w]}.`); },
  /* 153: recall an earlier supplicant (not Parsifal, nor anyone imprisoned or killed, nor Golspiel if he is to stand trial) */
  recall(c, st, H){ const F = H.F(c), o = [];
    const ok = {LHS:!F.lhsJail && !F.lhsDead, Gwy:true, Gol:!F.golJail && !F.golTrial, Dem:true, Grey:true, Fox:true, Sol:true};
    for(const k of Object.keys(ok)) if(ok[k] && !F['c' + k]) o.push([`Recall ${CN[k]}`, k === 'Fox' ? [g(173)] : [{t:'fn', f:'appoint', k, name:CN[k][0].toUpperCase() + CN[k].slice(1)}, {t:'if', c:'n:nC>=4', y:[g(163)], n:[g(153)]}]]);
    if(!o.length) return [{t:'note', x:'There is no-one left to recall.'}, g(163)];
    return [{t:'choose', q:`Send a royal messenger to recall an earlier supplicant (${num(F.nC)} of 4 seats filled). Foxglove's recall takes you straight to the Star Chamber.`, o:o.map(x => [x[0], x[1]])}]; },
  /* 385: the treasury and the costs of the Crown */
  t385(c, st, H){ const F = H.F(c), L = costs(c), need = L.reduce((a, x) => a + x[1], 0), t = treasury(F); F.treas = t; F.need = need;
    H.say(c, `The costs of the Crown: ${L.map(x => `${x[0]} ${x[1]}`).join(', ')}: ${need} talents in all. The treasury holds ${t} talent${t === 1 ? '' : 's'}.`);
    return [g(t >= need ? 415 : 395)]; },
  tax(c, st, H){ const F = H.F(c), need = num(F.need) || costs(c).reduce((a, x) => a + x[1], 0), have = num(F.treas) + num(st.n), short = Math.max(0, need - have); F.taxes = num(st.n);
    H.say(c, `You raise ${st.n} talents${st.why ? ' (' + st.why + ')' : ''}: with the treasury, ${have} against costs of ${need}.`);
    if(short){ F.pop = num(F.pop) - short; H.say(c, `${short} talent${short > 1 ? 's' : ''} you cannot pay: Popularity −${short} (now ${F.pop}).`); } else H.say(c, 'You have raised enough to meet the costs of the Crown.');
    return [g(num(F.pop) <= 0 ? 167 : 415)]; },
  /* 285 when the Temple to Nemesis keeps the Watch: the book gives no way on (ruling rNem) */
  nemWatch(c){ return [g(rulOf(c, 'rNem') === 'b' ? 305 : 3)]; },
  /* the Ninja Sentinel (52, 64, 76): 1 off his Defense and his attack once disarmed (184) */
  sen(c, st, H){ const F = H.F(c), dis = F.senDis ? 1 : 0, aa = dis ? -1 : 0, Y = H.hasS(c, 'Yubi-Jutsu');
    const SF = (d, why) => ({t:'fa', n:SEN, def:d, dmg:'1D+1', id:'sen', note:why, atkAdd:aa});
    const nx = (...o) => ({t:'choose', q:'Your next attack on the Ninja Sentinel.', o:o.filter(x => !x[2] || !dis).map(x => [x[0], [g(x[1])]])});
    const opts = (self) => nx(...[['The Dragon\'s Tail throw', 52], ['The Winged Horse kick', 64], ['The Cobra Strike punch', 76], ['Try to relieve him of his sword', 160, 1]].map(x => x[1] === self ? [x[1] === 64 ? 'Another Winged Horse kick' : 'Another Cobra Strike punch', x[1], x[2]] : x));
    if(st.k === 52){ const d = (F.thr52 ? 8 : 7) - dis; F.thr52 = 1;
      return [{t:'atk', kind:'throw', id:'sen', n:SEN, def:d, end:13, label:'The Dragon\'s Tail throw' + (d + dis > 7 ? ' (your second try: his Defense is 1 higher)' : ''), hit:[{t:'bonus', n:1, why:'he is off balance'}, g(76)], miss:[SF(7, 'He hops back and cuts down at your head.'), nx(['Another Cobra Strike punch', 76], ['The Winged Horse kick', 64])]}]; }
    if(st.k === 64) return [{t:'atk', kind:'kick', id:'sen', n:SEN, def:8 - dis, end:13, label:'The Winged Horse kick' + (Y ? ' (Yubi-Jutsu: +1 damage)' : ''), dmg:Y ? '1D+3' : '1D+2', win:[g(148)], hit:[opts(64)], miss:[{t:'ep', n:-4, why:'He slices open your calf.'}, opts(64)]}];
    return [{t:'atk', kind:'punch', id:'sen', n:SEN, def:8 - dis, end:13, label:'The Cobra Strike punch' + (Y ? ' (Yubi-Jutsu: +1 damage)' : ''), dmg:Y ? '1D+1' : '1D', win:[g(148)], then:[SF(7, 'He tries to gut you.'), opts(76)]}]; },
  eye(c, st, H){ const F = H.F(c); F.eye = 1; const ks = rulOf(c, 'rEye') === 'b' ? ['pm', 'km', 'tm'] : ['pm', 'km', 'tm', 'fate']; for(const k of ks) c[k] = num(c[k]) - 1;
    H.say(c, `You have lost the sight of your left eye: ${rulOf(c, 'rEye') === 'b' ? 'your Punch, Kick and Throw Modifiers are' : 'all your Modifiers (Punch, Kick, Throw and Fate) are'} reduced by 1.`); },
  tired(c, st, H){ const F = H.F(c); if(F.tired) return; F.tired = 1; for(const k of ['pm', 'km', 'tm', 'fate']) c[k] = num(c[k]) - 2; H.say(c, 'The priest\'s spell: 2 off all your Modifiers for this fight.'); },
  untired(c, st, H){ const F = H.F(c); if(!F.tired) return; delete F.tired; for(const k of ['pm', 'km', 'tm', 'fate']) c[k] = num(c[k]) + 2; H.say(c, 'The priest is dead and his spell dissipates: your Modifiers are restored.'); },
  nullaq(c, st, H){ const F = H.F(c); F.nullaq = 1; c.ifc = Math.min(4, Math.max(0, num(c.ifc) - 1)); c.ifcI = Math.min(num(c.ifcI) || 5, 4); H.say(c, `The Amulet of Nullaq taints you: 1 Inner Force lost for good, and never more than 4 until you find redemption (${c.ifc}).`); }
};

const PG = '13 13 14 14 14 14 15 15 15 17 17 18 18 18 19 19 19 19 20 20 20 20 21 22 22 22 22 23 23 23 23 24 24 24 25 25 25 26 26 26 27 27 28 28 28 29 29 29 29 30 30 30 30 30 31 32 32 32 32 33 33 33 34 34 34 34 34 35 35 36 36 36 36 37 37 38 38 38 38 39 39 39 39 39 39 39 40 40 40 40 41 41 41 41 41 41 43 43 43 43 44 44 44 44 45 45 45 45 46 46 46 46 47 47 47 47 48 48 48 48 49 49 49 50 50 50 50 50 51 51 52 52 52 53 53 53 53 53 54 55 56 56 56 56 56 57 57 57 57 58 58 58 58 58 59 59 59 60 60 60 60 61 61 61 61 61 61 62 62 62 62 62 62 62 63 63 63 63 64 64 64 65 65 65 65 65 66 66 66 66 66 67 67 68 68 68 68 69 69 69 70 70 70 70 70 71 71 72 72 72 72 73 74 74 74 74 74 75 75 75 76 76 76 76 77 77 77 77 77 78 78 78 79 79 79 80 80 80 80 80 80 81 81 81 81 81 82 82 83 83 83 83 84 84 85 85 85 85 85 86 86 86 86 86 87 87 87 87 88 88 88 88 89 89 89 90 90 90 91 91 91 92 92 92 93 93 93 93 94 94 95 95 96 96 96 96 96 96 96 96 97 97 97 97 98 98 98 98 99 99 99 99 100 100 100 101 101 101 101 102 102 102 102 102 103 103 103 103 103 104 104 105 105 105 105 106 106 106 107 107 107 107 108 108 108 108 109 109 109 109 109 109 110 110 110 110 110 111 111 111 112 112 112 112 113 113 113 113 113 114 114 114 114 114 115 115 115 115 116 116 116 116 117 117 117 117 118 118 118 118 119 119 119 119 119 119 120 120 120 120 121 121 121 121 121 122 122 122 122 123 123 124 124 124 124 125 125 125 125 125'.split(' ').map(Number);
const book = {id:'wot:4', sys:'wot', title:'Overlord', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'In the royal bedroom of the Palace of Irsmuncast, on the night of your crowning.',
  prev:'wot3', next:'wot5',
  carryFlags:['pop', 'cLHS', 'cGwy', 'cGol', 'cDem', 'cGrey', 'cFox', 'cSol', 'cPar', 'watch', 'guard', 'armyU', 'armyD', 'golBan', 'lhsDead', 'lhsJail', 'lotusGone', 'elfFriend', 'nullaq', 'eye', 'samurai', 'hadDama', 'b3', 'lycanthropy'],
  hero:{shur:5},
  carryIn(c, H){ c.end = num(c.endI) || 20; c.ifc = Math.max(5, num(c.ifcI)); const r = rulOf(c, 'rShur4');
    c.shur = r === 'b' ? num(c.shur) + 5 : Math.max(5, num(c.shur)); const F = (c.sf = c.sf || {}); F.b3 = 1;
    return `Your Endurance and Inner Force are restored by rest and the court surgeon, and you have ${c.shur} Shuriken.`; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rShur4', q:'A ninja carried on from Usurper! "will have regained five Shuriken". How many is that?', why:'The Special Rules can be read as five in all, or five more than you had.', a:'Five in all (or more, if you had more)', b:'Five more than you had'},
    {k:'rAdv', q:'Whose advice may you follow when the Privy Council decides (on taxes, the army, the Watch and the Yellow Lotus)?', why:'Only those at the table who place their fists on it give advice, but the lists of whose advice to follow name everyone.', a:'Only your Privy Councillors\' (and Foxglove\'s, on her Order)', b:'Anyone the list names'},
    {k:'rLotus', q:'"Cost of maintaining the Order of the Yellow Lotus: one talent." When must you pay it?', why:'It is listed among the costs of the Watch, but the Order exists whatever Watch you choose until its fate is decided.', a:'Only when the Yellow Lotus keeps the Watch', b:'Always, while the Order exists'},
    {k:'rNem', q:'At 285, the book says where to turn if the shieldmaidens, the mercenaries or the Yellow Lotus keep the Watch, but not if the Temple to Nemesis does.', why:'No section is given for the Watch of Nemesis.', a:'Its Watch keeps order: turn to 3', b:'It betrays you like the Yellow Lotus: turn to 305'},
    {k:'rDev', q:'At 324, a successful throw lets you "kick (314) or punch the beast as it rises (354)". Section 354 begins once the Devil-Beast is badly wounded. Where does the punch lead?', why:'354 is where you go once the Devil-Beast is down to 4 Endurance or less; 338 is the punch (the Tiger\'s Paw chop).', a:'To 338, the chop, with the thrown bonus', b:'As printed, to 354'},
    {k:'rEye', q:'At 42 you lose an eye: "All your Modifiers are reduced by 1". Which?', why:'Your Character Sheet has Punch, Kick, Throw and Fate Modifiers.', a:'All four, Fate as well', b:'Punch, Kick and Throw only'}],
  test(c, t){ const F = c.sf || {}; let m;
    if((m = t.match(/^adv:(\w+)$/))) return rulOf(c, 'rAdv') === 'b' || !!F[m[1]];
    if((m = t.match(/^watch:(\w+)$/))) return F.watch === m[1];
    if((m = t.match(/^guard:(\w+)$/))) return F.guard === m[1]; },
  use:{'Healing Potion':{label:'Drink the healing potion (up to 5 Endurance)', ep:5}},
  statusLines(c){ const F = c.sf || {}, L = [];
    L.push(['Popularity Rating', String(num(F.pop))]);
    const cc = council(F); if(cc.length) L.push(['Privy Councillors', cc.map(k => CN[k]).join(', ')]);
    if(F.watch) L.push(['The Watch', WATCH[F.watch]]);
    if(F.guard) L.push(['Your bodyguard', GUARD[F.guard]]);
    if(F.armyU || F.armyD) L.push(['The army', [F.armyU ? 'the Usurper\'s army' : '', F.armyD ? 'the shieldmaidens of Dama' : ''].filter(Boolean).join(' and ')]);
    if(F.treas != null) L.push(['The treasury', `${num(F.treas)} talents; the Crown's costs ${num(F.need)}`]);
    if(F.golBan) L.push(['Golspiel', 'exiled, his wealth seized']); else if(F.golTrial) L.push(['Golspiel', 'to stand trial for treason']); else if(F.golJail) L.push(['Golspiel', 'in the dungeons']);
    if(F.eye) L.push(['Your left eye', 'blind: your Modifiers are 1 lower']);
    if(F.nullaq) L.push(['The Amulet of Nullaq', 'Inner Force never more than 4']);
    if(F.elfFriend) L.push(['Elf-Friend', 'named by Lithuel']);
    if(F.tired) L.push(['The priest\'s spell', '2 off all your Modifiers for this fight']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 13; return Math.min(np || 999, n || 13); }
};
window.BOOKS.wot4 = book;
})();
