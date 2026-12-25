/* Keith Martin, Master of Chaos (Fighting Fantasy 41, Puffin, 1990). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why, o) => Object.assign({t:'sk', n, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn'}, o||{}, {f});
const end = (k, x) => ({t:'end', k, x});
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const SK = (y, n, q, mod) => ({t:'skill', y:A(y), n:A(n), q, mod});
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const prov = n => ({t:'prov', n});
const pay = n => ({t:'pay', n});
const has = x => 'has:' + x;
const luckM = (y, n, mod, q) => Object.assign(luck(y, n, q), {mod});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const dz = (k, d, q) => ({t:'dice', d, k, q});
const W = n => fn('wall', {n:n || 1});
const K = (f, o) => fn(f, o);
const HEAR = 'f:hear', ANIM = 'f:animal', BLIND = 'f:blind', CLIMB = 'f:climb', SIL = 'f:silent|has:Boots of Stealth', TRACK = 'f:track', JES = 'has:Jesper';
const N = n => fn('noto', {n});
const ML = n => fn('meal', {n});
const HEAT = n => iff('has:Ring of Endurance', note('The Ring of Endurance keeps the heat from harming you.'), st(-n, 'the heat'));
const PROV = (p, per) => fn('provBuy', {p, per});
const TRI = (foes, o) => fn('tri', Object.assign({foes}, o || {}));
def(1, st(-3, 'the galley slops'), ch('The Orc Second Mate is flogging Ramon.', ['Stay quiet and ignore it', 375], ['Try to stop the flogging', 62]));
def(2, iff(HEAR, 96, 208));
def(3, K('secs', {s:30, to:'68'}));
def(4, K('ruins'));
def(5, iff('f:dock', 262, [flag('dock'), to(104)]));
def(6, st(2, 'the spring'), ML(2), HEAT(3), ML(2), to(341));
def(7, N(1), gold(10), to(193));
def(8, gold(4), to(394));
def(9, iff('seen:49', 314, 208));
def(10, luck(359, 112));
def(11, K('necAlly'));
def(12, fight([foe('First Guard', 7, 7), foe('Second Guard', 8, 6)], {win:271}));
def(13, st(-4, 'the baking heat'), to(329));
def(14, ch('A steward offers paid work as a bodyguard.', ['Accept the job', 184], ['Decline it', 242]));
def(15, to(183));
def(16, gold(5), to(179));
def(17, iff(ANIM, 144, 249));
def(18, iff(TRACK, SK(30, 4, 'Roll two dice, less 2 for Tracking: follow the footprints', -2), SK(30, 4, 'Roll two dice, plus 2 without Tracking: follow the footprints', 2)));
def(19, iff(JES, 283, 223));
def(20, ML(1), to(4));
def(21, flag('delf'), fn('addK', {k:'potH', n:1, x:'A Potion of Healing: 5 Stamina, at any time except in a fight.'}), item('Bronze Bracelet'), ch('The Dark Elf has gone.', ['Head for the Gambling Hall', 311], ['Find somewhere to sleep', 27]));
def(22, st(-4, 'keel-hauling'), to(191));
def(23, ch('A boy runs past with a sack, chased by a merchant.', ['Stop the thief', 218], ['Let him run past', 57]));
def(24, st(-3, 'a falling packing case'), to(290));
def(25, R6([[1, 3, 221], [4, 6, 254]], 'Roll one die: a grey, wet day'));
def(26, iff('f:oldq', iff('f:necro', 101, 351), [flag('oldq'), to(337)]));
def(27, ch('Bed and breakfast costs 1 Gold Piece.', ['Pay 1 Gold Piece', [gold(-1), to(220)], 'afford:1'], ['Do not pay', 175]));
def(28, st(3, 'a safe night'), to(399));
def(29, ch('Zoalinth takes you for a friend and points to the door.', ['Attack it anyway', 296], ['Head for the door', 382]));
def(30, ch('A man with a warhammer hisses at you to be gone.', ['Attack the man', 324], ['Try to talk with him', 383], ['Leave and search elsewhere', 4]));
def(31, note('You must leave Ashkyos now.'), PROV(1, 2), to(388));
def(32, flag('necro'), K('nec32'));
def(33, PROV(1, 2), ch('After the food shops:', ['Shop elsewhere', 384], ['Visit another part of town', 229]));
def(34, ch('Buy and sell small items in the market?', ['Trade (you need 4 Gold Pieces)', [R6([[1, 1, gold(3)], [2, 2, gold(2)], [3, 3, gold(1)], [4, 4, []], [5, 5, gold(-1)], [6, 6, gold(-2)]], 'Roll one die: 4 less the roll is your profit'), N(1), flag('noMarket'), to(229)], 'gold>=4'], ['Go somewhere else', 229]));
def(35, ML(2), fight(foe('Two-headed Troll', 8, 10), {onWound:'d12x2', win:124}));
def(36, to(162));
def(37, stDieS('flung weapons', 1), to(199));
def(38, to(303));
def(39, to(135));
def(40, iff('f:mark', 226, 366));
def(41, st(2, 'food and herbal tea'), iff(BLIND, 291, 362));
def(42, ch('Lettering is carved above the Senate House door.', ['Climb up to read it', 224], ['Go straight into the building', 106]));
def(43, iff('f:delf', 100, 325));
def(44, ch('Jesper does not want to do tricks.', ['Tell him he need not', 282], ['Let him go ahead', 232]));
def(45, end('dead', 'You walk the plank and the shark takes you.'));
def(46, fight(foe('Venomous Snake', 6, 6), {onWound:'bitF', win:211}));
def(47, luck(98, 196));
def(48, iff(HEAR, 233, 152));
def(49, flag('glad'), K('loan'), fight(foe('Gladiator', 9, 14), {win:389}));
def(50, flag('shanRing'), item('Shanzikuul\u2019s Ring'), sk(2, 'Shanzikuul\u2019s ring', {over:true}), to(267));
def(51, iff(HEAR, 36, 132));
def(52, K('necHit', {n:2, dead:'177', live:'11'}));
def(53, iff(JES, 44, iff('f:ent', 9, [flag('ent'), to(2)])));
def(54, iff('f:rahLeave', [unflag('rahLeave'), PROV(1, 1), to(114)], []), PROV(1, 1), ch('In Rahasta:', ['Find somewhere to sleep', 166, '!seen:166'], ['Go to a tavern', 272, '!seen:272'], ['Try to buy a mount', 186], ['Leave for Kabesh', 114]));
def(55, iff(CLIMB, 281, 365));
def(56, lk(1, 'Baalberith\u2019s blessing'), K('nomadGift'));
def(57, N(1), to(229));
def(58, flag('necro'), iff('f:mark', 133, 322));
def(59, st(-8, 'the fiery missile'), to(358));
def(60, ch('A room at the Plague House costs 2 Gold Pieces.', ['Pay 2 Gold Pieces', [gold(-2), to(48)], 'afford:2'], ['Sleep in the open', 152]));
def(61, gold(2), ch('The Gnomes offer a night\u2019s work keeping look-out.', ['Agree to help', 273], ['Refuse', 293]));
def(62, st(-3, 'the flogging'), to(375));
def(63, flag('necClaw'), K('nec32'));
def(64, ch('A huge bouncer guards Kanstrin\u2019s Guursh Bar.', ['Try to bribe your way in', 259], ['Try to bluff your way in', 47], ['Try Koyala\u2019s Bar instead', 360], ['Try the Gambling Hall instead', 311]));
def(65, K('deer'));
def(66, flag('shopTo', '388'), to(384));
def(67, st(-1, 'the poisoned dart'), to(303));
def(68, K('shanBack'));
def(69, note('A Potion of Stamina restores Stamina equal to half your Initial score, rounded up; drink it at any time except in a fight.'), to(275));
def(70, ch('Captain Shagrot and his crew surround you.', ['Fight', 93], ['Make a run for it', 385]));
def(71, ch('A ten-legged scorpion is slow to notice you.', ['Run away and search elsewhere', 4], ['Stay and fight', 97]));
def(72, ch('How will you get out of this?', ['Fight the locals', 371], ['Talk your way out', 176], ['Offer them money', 350], ['Show them an item', 142]));
def(73, iff('n:noto>=8', 31, 66));
def(74, iff(ANIM, 165, 369));
def(75, to(135));
def(76, st(-4, 'a falling pillar'), ch('In the Coliseum:', ['Keep looking here', 20], ['Leave the Coliseum', 4]));
def(77, iff(SIL, 244, 138));
def(78, to(190));
def(79, K('spikes', {to:'102'}));
def(80, fight(foe('Assassin', 9, 9), {tag:'pois3', win:348}));
def(81, fight(foe('Pirate Captain', 8, 9), {win:201}));
def(82, ch('A chamber of sludge vats.', ['Enter and eat some sludge', 339], ['Head for the portcullis', 352], ['Go back right round the ledge', 117, '!seen:117']));
def(83, gold(4), iff(CLIMB, 281, 365));
def(84, K('kanestin'));
def(85, iff('has:Lantern|light', 71, 198));
def(86, gold(4), st(4, 'a night\u2019s sleep'), ch('In the morning:', ['Stay in this district', 279], ['Go elsewhere', 229]));
def(87, ch('A brute says this is a place for drinkers.', ['Order some white wine', 212], ['Order some red wine', 113], ['Go to the Guursh Bar', 64], ['Go to the Gambling Hall', 311]));
def(88, flag('demonHit'), to(302));
def(89, gold(-1), to(287));
def(90, end('dead', 'Mutants rush in, and the Dark Elf has the Staff of Power.'));
def(91, K('ali'));
def(92, lk(1, 'a narrow escape'), ch('In the Coliseum:', ['Check the pillars and the entrance passage', 20], ['Go elsewhere', 4]));
def(93, ch('A parakeet flies at your face as Shagrot attacks.', ['Ignore the parakeet (Skill −1 until Shagrot dies)', fight(foe('Captain Shagrot', 9, 11), {skMod:-1, win:278})], ['Kill the parakeet first (Shagrot strikes you twice: −4 Stamina)', [st(-4, 'two blows from Shagrot'), fight(foe('Captain Shagrot', 9, 11), {win:278})]]));
def(94, iff(ANIM, 15, 171));
def(95, st(-3, 'the Chaos horror'), to(289));
def(96, ch('You hear: \u201cTonight at Kanstrin\u2019s... kidnap\u201d.', ['Spend more time in Entertainer\u2019s Square', 9], ['Ask discreetly about Kanstrin', 168], ['Go elsewhere in town', 229]));
def(97, fight(foe('Mutant Scorpion', 7, 8), {onWound:'d12x2', win:236}));
def(98, to(148));
def(99, prov(-1), st(-1, 'a sleepless night'), to(390));
def(100, to(325));
def(101, end('dead', 'You are caught and left to rot in the town dungeon.'));
def(102, fight(foe('Chaos Manticore', 8, 10), {win:251}));
def(103, K('handItem'));
def(104, ch('A robed figure counts gold in a passageway.', ['Try to steal the gold', 80], ['Ignore him and look around', 70]));
def(105, ch('You have snatched the ring; Shanzikuul backs away.', ['Attack him at once', 187], ['Put the ring on first', 241]));
def(106, ch('Stairs lead down from the Senate House.', ['Descend the stairs', 85], ['Leave and go elsewhere', [iff('has:Lantern', [], flag('sen106')), to(4)]]));
def(107, end('dead', 'The Captain finds you eating the feathers.'));
def(108, st(-5, 'the poison'), to(183));
def(109, st(-2, 'forcing the doors'), iff('has:Lantern', [], item('Lantern')), TRI([foe('First Skeleton', 6, 5), foe('Second Skeleton', 6, 6)], {win:'333'}));
def(110, st(10, 'the Spell of Fortifying'), lk(2, 'a fluke success'), to(68));
def(111, ch('Vesper must go to work.', ['Head for the markets to sell the saffron', 240, 'saffron'], ['Go to the Old Quarter', 26], ['Go somewhere else in town', 229]));
def(112, to(4));
def(113, gold(-1, 'a goblet of red wine'), ch('Two men offer you a drink and an illegal job.', ['Accept the drink', 38], ['Leave for the Guursh Bar', 64], ['Leave for the Gambling Hall', 311]));
def(114, iff('seen:166', 327, 152));
def(115, iff('armed', [], K('takeSword')), ch('The starving Mutant Orc has been to Kabesh.', ['Give it some food', 99, 'prov>=1'], ['Do not', 200]));
def(116, iff('f:mkt', 53, [flag('mkt'), to(17)]));
def(117, ch('A guard in an unusual helm stands in the weapons chamber.', ['Double back to the left side of the ledge', 82, '!seen:82'], ['Sneak past the guard to the portcullis', 332], ['Attack the guard', 248]));
def(118, ch('A man holds a dagger to an unconscious Dark Elf\u2019s throat.', ['Attack him', 210], ['Do as he says', 43]));
def(119, N(1), to(229));
def(120, item('Dull Amulet'), to(267));
def(121, K('camel', {p:13}));
def(122, drop('Camel'), iff(['has:Crossbow', 'n:bolts>=1'], 192, 79));
def(123, iff('f:necPaid', 179, 16));
def(124, iff(TRACK, 361, 213));
def(125, to(163));
def(126, K('saffron'));
def(127, K('helm'));
def(128, to(27));
def(129, end('dead', 'The Mutants throw you into the Pit.'));
def(130, st(4, 'the grog'), to(215));
def(131, flag('sphereNote'), note('Baalberith asks for the Sacred Sphere of Hazdur. To give it to him, multiply the Skill and Stamina of the last monster you fought before finding it, and turn to that number.'), iff(JES, 263, 28));
def(132, st(-2, 'the python\u2019s squeeze'), fight(foe('River Python', 7, 7), {skMod:-2, postRound:'sq1', win:254, note:'The coils: −2 Skill, and −1 Stamina every Attack Round'}));
def(133, luck(322, 256));
def(134, ML(1), N(1), to(229));
def(135, iff('f:body', 214, 170));
def(136, prov(2), to(190));
def(137, iff('magic', 88, 145));
def(138, stDieS('daggers and a harpoon', 1), to(178));
def(139, luck(304, 202));
def(140, fight(foe('Snake Swarm', 6, 7), {onWound:'d12x2', win:228}));
def(141, gold(2), to(394));
def(142, iff('iron', 297, 205));
def(143, iff(BLIND, K('xbowFight'), to(246)));
def(144, to(249));
def(145, end('dead', 'Only magic can harm the Demon; its fiery whip drags you in.'));
def(146, ML(1), iff(HEAR, SK(391, 336, 'Roll two dice, less 2 for Acute Hearing', -2), SK(391, 336, 'Roll two dice, plus 2 without Acute Hearing', 2)));
def(147, to(216));
def(148, ch('Two ruffians dash out of the kitchen.', ['Stay where you are', 14], ['Check the back of the building', 317]));
def(149, to(216));
def(150, K('bokhannon'));
def(151, to(254));
def(152, end('dead', 'A Mutant kills you as you sleep.'));
def(153, ch('A Kraken\u2019s tentacle lunges at Captain Shagrot.', ['Retreat to safety', 22], ['Attack the tentacle with your ball and chain', 299]));
def(154, ch('The guards give chase.', ['Stand and fight', 12], ['Run for it', SK(134, 12, 'Roll two dice plus 2 to outrun them', 2)]));
def(155, ML(1), ch('A dark figure moves inside a large house.', ['Enter and investigate', 30], ['Search other houses', 284], ['Go elsewhere in the ruins', 4]));
def(156, item('Iron Key'), ch('The Necromancer carried a book of The Three Hundred and Thirty Incantations of Ssassuzlit.', ['Keep the book', item('Book of 330 Incantations')], ['Leave it']), K('giveBook', {back:'4'}));
def(157, luck(92, 76));
def(158, to(329));
def(159, fight(foe('Insane Warrior', 8, 10), {win:345}));
def(160, item('Jesper', 'Silver Whistle'), lk(1, 'a talking mongoose'), to(181));
def(161, end('fail', 'You cannot open the barrier and have failed at the last.'));
def(162, fight(foe('River Python', 7, 7), {win:254}));
def(163, st(-4, 'the Wall of Bones'), to(316));
def(164, iff(BLIND, 368, 318));
def(165, SK(288, 369, 'Roll two dice plus 1 to stop the mule', 1));
def(166, iff(JES, 301, 60));
def(167, K('necSpell'));
def(168, R6([[1, 4, []], [5, 6, N(1)]], 'Roll one die: how strongly the locals react'), ch('Kanstrin\u2019s is in the Old Quarter.', ['Hang around, taking in the sights', 9], ['Visit another district', 229]));
def(169, iff(BLIND, 374, 246));
def(170, to(194));
def(171, st(-2, 'thrown by the camel'), st(-2, 'the snake\u2019s bite'), flag('bitten'), drop('Camel'), to(46));
def(172, st(-2, 'the poor food'), ch('The drunken Second Mate picks on you.', ['Suffer the beating', 237], ['Knock him down with your chains', 45]));
def(173, ch('A ledge round a cavern with a pit of Chaos below.', ['Go down the spiral stairway', 129], ['Step round the ledge to the right', 117], ['Move round the ledge to the left', 82]));
def(174, fight(foe('Small Troll', 6, 5), {win:245}));
def(175, ML(1), to(229));
def(176, to(371));
def(177, st(4, 'Naas\u2019s flask'), to(156));
def(178, st(2, 'a deep sleep'), to(229));
def(179, item('Iron Key'), to(27));
def(180, lk(-1, 'a foolish act'), st(-4, 'blue fire'), sk(-1, 'blue fire'), to(4));
def(181, iff(JES, 323, 34));
def(182, ch('A large building with many dark corners.', ['Search it thoroughly', 378], ['Leave and go elsewhere', 4]));
def(183, ML(2), iff(JES, 250, iff('has:Camel', 235, 152)));
def(184, gold(2), st(4, 'a hearty breakfast'), unflag('tipsy'), to(229));
def(185, iff('f:vesper', 300, iff('f:wh', 279, [flag('wh'), to(23)])));
def(186, ch('No mount is to be had in Rahasta.', ['Buy some food', 54], ['Look for an inn', 272, '!seen:272'], ['Look for a place to sleep', 166, '!seen:166'], ['Leave for Kabesh', 114]));
def(187, flag('shanRing'), to(289));
def(188, iff('gold>=3', ch('Who will you gamble with?', ['Men', 397], ['Dwarfs', 265], ['Gnomes', 61], ['Do not gamble: find somewhere to sleep', 27]), [note('You need at least 3 Gold Pieces to gamble.'), to(27)]));
def(189, fight([foe('First Pirate', 6, 5), foe('Second Pirate', 6, 6)], {onWound:'dagger', win:81}));
def(190, iff('has:Ring of Endurance', 158, 13));
def(191, ch('The Captain\u2019s parrot lands close to you.', ['Strangle it', 266], ['Ignore it', 393]));
def(192, to(102));
def(193, flag('jdeal'), to(53));
def(194, fight(foe('Necromancer', 9, 13), {lowFoe:5, lowFoeTo:342, win:342}));
def(195, K('hotsalt'));
def(196, ch('The doorman wants 4 Gold Pieces.', ['Pay 4 Gold Pieces', [gold(-4), to(344)], 'afford:4'], ['Push past him', 295], ['Check the back of the building', 317], ['Try Koyala\u2019s Bar', 360], ['Try the Gambling Hall', 311]));
def(197, iff('n:herbs>=1', 370, 108));
def(198, iff(BLIND, 71, 363));
def(199, gold(2), prov(2), gold(4, 'your share for the boat'), to(229));
def(200, lk(-1, 'a cruel act'), st(-1, 'no sleep'), to(390));
def(201, restore(['st']), gold(15), to(364));
def(202, st(-4, 'the fall'), ch('You will not try again.', ['Walk into the building', 106], ['Go elsewhere', 4]));
def(203, fight(foe('Man-Orc', 8, 8), {win:[N(4), to(229)]}));
def(204, to(289));
def(205, st(-2, 'a shortsword'), to(371));
def(206, to(228));
def(207, note('The Luck Ring works once: roll one die and halve it, rounding up, for the Luck you regain. Use it at any time except in a fight.'), to(275));
def(208, ch('Anyone may challenge the Half-Ogre to a fight to the death (12 Gold Pieces to the victor).', ['Challenge the Gladiator', 49, '!f:noGlad'], ['Go elsewhere in town', [flag('noGlad'), to(229)]]));
def(209, st(4, 'Shanzikuul\u2019s food and wine'), ch('Shanzikuul offers you power.', ['Accept his offer', 298], ['Grab his ring', 274], ['Knock the Staff from his hand', 326], ['Attack him now', 289]));
def(210, fight(foe('Kidnapper', 7, 7), {win:83}));
def(211, iff('f:bitten', 197, 183));
def(212, gold(-1, 'a jug of white wine'), st(2, 'the wine'), flag('tipsy'), ch('The bar is a dead-end.', ['Go to Kanstrin\u2019s Guursh Bar', 64], ['Go to Stavian\u2019s Gambling Hall', 311]));
def(213, to(6));
def(214, gold(5), flag('necPaid'), unflag('body'), ch('The Necromancer walks away.', ['Attack him', 194], ['Leave without attacking', 238]));
def(215, ch('A trusty slave plans to take a lifeboat tonight.', ['Join the escape', 164], ['Decline', 77]));
def(216, fight(foe('Dark Elf', 10, 13), {win:400}));
def(217, N(2), iff('gold>=1', 89, 377));
def(218, iff(TRACK, 328, 387));
def(219, SK(312, 190, 'Roll two dice plus 1 to bring down a deer', 1));
def(220, st(4, 'a comfortable night'), unflag('tipsy'), to(229));
def(221, iff(JES, 151, 51));
def(222, note('Boots of Stealth work as the Move Silently Skill.'), to(275));
def(223, iff('has:Camel', 94, 46));
def(224, iff(CLIMB, 268, 380));
def(225, TRI([foe('First Crewman', 7, 6), foe('Second Crewman', 6, 7)], {win:'252'}));
def(226, drop('Jesper'), to(73));
def(227, fight(foe('Dark Elf', 10, 13), {lowFoe:5, lowFoeTo:55, win:55, lowSt:5, lowTo:55}));
def(228, iff('has:Silver Amulet', K('amulet'), to(296)));
def(229, K('town'));
def(230, ch('The Demon is dead.', ['Pick up the Demon\u2019s sword', 180], ['Take a metal torch', 343, '!has:Metal Torch'], ['Leave and go elsewhere', 4]));
def(231, ch('The Gnomes want the fresh corpse carried up.', ['You have had enough', 39], ['Do as they ask', [flag('body'), to(75)]]));
def(232, gold(2), N(1), K('jesGo'), ch('Jesper goes off; you keep the Silver Whistle.', ['Stay in this district', 2], ['Go to the shops for supplies', 384], ['Go elsewhere in town', 229]));
def(233, iff(BLIND, fight(foe('Nightprowler', 7, 7), {win:276}), fight(foe('Nightprowler', 7, 7), {skMod:-2, win:276, note:'In the dark: −2 Skill'})));
def(234, K('footpad2'));
def(235, st(-2, 'a blade nicks your leg'), to(292));
def(236, iff('has:Lantern|light|' + BLIND, 359, 10));
def(237, st(-3, 'the flogging'), to(153));
def(238, lk(-2, 'abetting the Necromancer'), flag('mark'), N(3), to(27));
def(239, gold(-1, 'bread, cheese and ale'), st(4, 'the meal'), to(188));
def(240, K('dropSaffron'), gold(15), ch('The spice seller paid 15 Gold Pieces.', ['Stay in the Market district', 116], ['Go to the shops', 384], ['Visit another part of town', 229]));
def(241, flag('shanRing'), item('Shanzikuul\u2019s Ring'), sk(2, 'Shanzikuul\u2019s ring', {over:true}), to(163));
def(242, to(27));
def(243, iff('has:Silver Whistle', 40, 73));
def(244, to(178));
def(245, gold(5), K('brandy'), note('A scrap of a letter warns of Naas the Dark One, who also seeks the Staff of Power, and says the Sacred relic is within the Pilla\u2026'), to(6));
def(246, st(-4, 'caltrops'), R6([[1, 5, to(392)], [6, 6, to(67)]], 'Roll one die: the blowgun dart'));
def(247, st(-4, 'the acid'), to(382));
def(248, ch('His helm of swirling snakes confuses you: Skill −1 while he wears it.', ['Try to snatch the helm', 127], ['Fight him as he is', 159]));
def(249, ch('The man wants 3 Gold Pieces for the mongoose.', ['Buy it', [gold(-3), to(160)], 'afford:3'], ['Do not', 181]));
def(250, to(292));
def(251, item('Silver Amulet'), note('The Silver Amulet has twenty-nine rays.'), gold(3), K('provCap'), HEAT(3), to(364));
def(252, note('The silver neck-chain is worth 5 Gold Pieces in barter: the guide adds it to your Treasure.'), gold(5), N(1), to(229));
def(253, st(-6, 'spectral darts'), to(167));
def(254, ML(2), SK(307, 59, 'Roll two dice: the flaming ballista bolt'));
def(255, to(289));
def(256, end('dead', 'The Necromancer makes you his servant in Undeath.'));
def(257, st(4, 'the Dark Elf\u2019s potion'), iff('seen:166', ch('Get out of here, the Dark Elf says.', ['Buy some food', 54], ['Buy a mount', 186], ['Leave for Kabesh at once', 114]), [note('You have not slept here yet, so you must do so now.'), to(166)]));
def(258, to(353));
def(259, ch('A bribe of 2 Gold Pieces will get you in.', ['Pay the bribe', [gold(-2), to(344)], 'afford:2'], ['Go to Koyala\u2019s Bar', 360], ['Go to the Gambling Hall', 311]));
def(260, st(-4, 'tail spikes'), iff(['has:Crossbow', 'n:bolts>=1'], 192, 79));
def(261, K('r3', {y:'312', n:'190', q:'Roll three dice: grab a straggling deer'}));
def(262, luck(305, 310));
def(263, drop('Jesper'), prov(10), to(399));
def(264, fight(foe('Chaos Mutant', 7, 8), {win:182}));
def(265, ch('The Dwarfs do not want your company.', ['Gamble with the men', 397, '!seen:397'], ['Gamble with the Gnomes', 61], ['Find somewhere to sleep', 27]));
def(266, st(2, 'raw parrot'), SK(346, 107, 'Roll two dice: are you seen?'));
def(267, K('secs', {s:30, to:'216', mage:1}));
def(268, to(304));
def(269, iff('f:mark', 335, 72));
def(270, ch('The Mutant Orc drops its weapon and spreads its arms.', ['Kill it', 354], ['Spare its life', 115]));
def(271, gold(1), K('guardSwords'), to(27));
def(272, gold(-1, 'the local beer'), st(1, 'the beer'), iff('has:Bronze Bracelet', 257, 269));
def(273, ch('The Gnomes beckon you down into the crypt.', ['Get out of this', 293], ['Enter the tomb with them', 231]));
def(274, SK(105, 294, 'Roll two dice plus 2 to grab the ring', 2));
def(275, K('suki'));
def(276, gold(1), iff('armed', [], K('takeSword')), ch('Dawn breaks in Rahasta.', ['Leave for Kabesh', 114], ['Buy some food first', 54], ['Buy a mount first', 186]));
def(277, to(290));
def(278, N(2), K('scimitar'), lk(1, 'an excellent find'), to(229));
def(279, flag('vesper'), ch('Vesper wants a look-out for a job tonight.', ['Agree', 41], ['Decline and go shopping', 384], ['Decline and go elsewhere', 229]));
def(280, iff('f:handTorch', 206, 140));
def(281, to(27));
def(282, gold(5), K('jesGo'), ch('Jesper runs off; the merchant dropped 5 Gold Pieces.', ['Stay in this district', 2], ['Go to the shops for supplies', 384], ['Go to another district', 229]));
def(283, roll('2d6', [[2, 9, 183], [10, 12, 223]], 'Roll two dice: can Jesper stop the snake?'));
def(284, ML(1), gold(2), ch('Not what you are looking for.', ['Go back to the house where you saw someone', 18], ['Try another part of the ruins', 4]));
def(285, to(199));
def(286, lk(2, 'releasing the warrior'), K('moonSword'), ch('You have the Moon Sword.', ['Head for the portcullis', 352], ['Go back round the ledge to the other door', 82, '!seen:82']));
def(287, item('Iron Ring'), to(229));
def(288, to(8));
def(289, K('shan'));
def(290, flag('pits'), ch('Steps lead down to the Chaos Pits.', ['Go down now', 173], ['Visit another part of the ruins first', 4]));
def(291, to(353));
def(292, fight(foe('Mutant Orc', 7, 7), {lowFoe:2, lowFoeTo:270, win:270}));
def(293, TRI([foe('First Gnome', 6, 6), foe('Second Gnome', 7, 5)], {win:'355'}));
def(294, to(163));
def(295, st(-2, 'the bouncer\u2019s fist'), flag('noGuursh'), ch('You cannot get in here, nor come back.', ['Go to Koyala\u2019s Bar', 360], ['Go to the Gambling Hall', 311]));
def(296, fight(foe('Zoalinth', 9, 14), {lowFoe:2, lowFoeTo:309, win:309}));
def(297, iff('seen:166', ch('The locals back away in grudging awe.', ['Buy some food', 54], ['Buy a mount', 186], ['Leave for Kabesh', 114]), [note('You have not slept in Rahasta, so you must do so now.'), to(166)]));
def(298, end('dead', 'You become a warped servant of Chaos.'));
def(299, fight(foe('Tentacle', 7, 6), {skMod:-1, tag:'ball', lowSt:3, lowTo:357, win:130, note:'The ball and chain: −1 Skill, but it wounds as a sword does'}));
def(300, SK(203, 310, 'Roll two dice plus 1 to get away', 1));
def(301, st(4, 'porridge and a good sleep'), ch('Morning in Rahasta.', ['Buy some food', 54], ['Buy a mount', 186], ['Leave for Kabesh at once', 114]));
def(302, K('demon'));
def(303, K('robbed'), to(229));
def(304, note('Above the door: PILLASTRIUM, and an arrow with flames on its shaft pointing a little east of south, inside a circle with many uneven rays.'), ch('You climb down.', ['Enter the building', 106], ['Go somewhere else in the ruins', 4]));
def(305, st(-4, 'crossbow bolts'), N(2), to(229));
def(306, K('shanAmulet'));
def(307, to(358));
def(308, to(248));
def(309, SK(382, 247, 'Roll two dice: kill the Zoalinth before it spits'));
def(310, end('dead', 'You are overpowered and garrotted at a public execution.'));
def(311, ch('Stavian\u2019s Gambling Hall.', ['Sit down and gamble', 188], ['Order food and drink at the bar', 239, 'afford:1'], ['Leave and find a place to sleep', 27]));
def(312, iff('has:Lantern', 376, 190));
def(313, lk(1, 'a priest of Evil overcome'), iff('armed', [], ch('His warhammer wounds as a sword does.', ['Take the warhammer', {t:'wpnAdd', w:{n:'Warhammer', dmg:2}}], ['Leave it'])), note('The jade neck-chain is worth 10 Gold Pieces: the guide adds it to your Treasure.'), gold(10), to(4));
def(314, to(229));
def(315, ch('Bring me the Dark Elf\u2019s head, the Necromancer says.', ['Agree to the deal', 253], ['Attack him', 167]));
def(316, luck(204, 95));
def(317, ch('A figure at the top of the stairs fires a blowgun dart.', ['Run away', 128], ['Run up the stairs to attack', 169], ['Fire back with your crossbow', 143, ['has:Crossbow', 'n:bolts>=1']]));
def(318, luck(285, 37));
def(319, to(131));
def(320, ML(2), to(367));
def(321, ch('An altar in a circle of ten metal torches.', ['Investigate the altar', 302], ['Take one of the torches', 343], ['Leave and go elsewhere', 4]));
def(322, ch('Will you not serve me, the Necromancer whispers.', ['Listen', 315], ['Attack', 167]));
def(323, ch('The two eggs cost 2 Gold Pieces.', ['Pay 2 Gold Pieces', [gold(-2), to(7)], 'afford:2'], ['You want them but cannot pay', 193, '!afford:2'], ['You will not pay', 373, 'afford:2']));
def(324, fight(foe('Evil Priest', 10, 11), {tag:'priest3', win:313}));
def(325, gold(4), ch('The Dark Elf has woken and waits for your reply.', ['Attack him', 227], ['Talk with him', 21]));
def(326, SK(255, 125, 'Roll two dice plus 1 to knock the Staff away', 1));
def(327, ML(2), ML(2), HEAT(3), iff('f:mark', 395, 319));
def(328, gold(6), ch('The merchant offers a day\u2019s work.', ['Accept the job', 86], ['Decline and go shopping', 384], ['Decline and head elsewhere', 229]));
def(329, ML(2), iff('has:Camel', 122, 35));
def(330, drop('Book of 330 Incantations'), lk(-1, 'helping an evil man'), flag('kanTold'), note('The entrance to the Chaos Pits is in the warehouses; magical fire avoids the portcullis trap.'), ch('Kanestin vanishes.', ['Head for the warehouses', 146, '!seen:146'], ['Search elsewhere in the ruins', 4]));
def(331, ML(2), to(25));
def(332, iff(SIL, 352, 308));
def(333, iff('has:Iron Key', 396, 58));
def(334, to(172));
def(335, to(371));
def(336, st(-3, 'the choking tentacle'), fight(foe('Chaos Mutant', 7, 8), {skMod:-2, postRound:'sq1', win:182, note:'The tentacle at your throat: −2 Skill, and −1 Stamina every Attack Round'}));
def(337, ch('A runaway mule charges straight at you.', ['Try to stop the mule', 74], ['Get out of the way', 394]));
def(338, flag('kanBook'), ch('The tome is in the old mausoleum, Kanestin says.', ['Head for the mausoleum', 109, '!seen:109'], ['Go elsewhere in the ruins', 4]));
def(339, st(6, 'the sludge'), prov(2), ch('Footfalls are coming.', ['Head for the portcullis', 352], ['Go back round to the right side of the ledge', 117, '!seen:117']));
def(340, note('The Ring of Endurance resists extreme cold and heat; later sections say what it does.'), to(275));
def(341, to(260));
def(342, K('necCast'));
def(343, item('Metal Torch'), ch('You have a metal torch.', ['Investigate the altar', 302, '!seen:302'], ['Leave and go elsewhere', 4]));
def(344, to(148));
def(345, ch('Racks of weapons; no telling which might be magic.', ['Make straight for the portcullis', 352], ['Double back round the left side of the ledge', 82, '!seen:82']));
def(346, to(77));
def(347, K('spiceMeat'), to(190));
def(348, N(3), gold(8), to(229));
def(349, to(267));
def(350, K('bribe'));
def(351, to(229));
def(352, iff('has:Iron Key', 103, 161));
def(353, st(4, 'cold lamb and mulled wine'), item('Saffron (240 grammes)'), flag('noWh'), ch('Vesper lets you sleep on his floor. In the morning:', ['Talk further with Vesper', 111], ['Head for the markets to sell the saffron', 240], ['Go somewhere else in town', 229]));
def(354, iff('armed', [], K('takeSword')), to(390));
def(355, gold(5), K('bolts2'), to(27));
def(356, ch('The entrance passage of the Coliseum has unsteady pillars.', ['Investigate the entrance', 157], ['Go elsewhere', 4]));
def(357, to(130));
def(358, K('oneAct'), ch('A path is clear to Captain Grotniss.', ['Go straight for the Captain', 81], ['Pick off one or two other pirates', 189]));
def(359, item('Sacred Sphere of Hazdur'), K('giveSphere'));
def(360, ch('The militia have chased thieves into Koyala\u2019s.', ['Go back to the Guursh Bar and bribe your way in', 259, '!f:noGuursh'], ['Go back to the Guursh Bar and bluff', 47, '!f:noGuursh'], ['Make for the Gambling Hall', 311]));
def(361, ch('The Troll has left tracks.', ['Follow them westwards', 174], ['Do not bother', 6]));
def(362, iff(SIL, 258, 154));
def(363, st(-2, 'a lashing blow in the dark'), ch('Something large moves in the dark.', ['Run away (it strikes again: −2 Stamina)', [st(-2, 'another strike as you run'), to(4)]], ['Stand and fight in the dark (Skill −2)', fight(foe('Mutant Scorpion', 7, 8), {skMod:-2, onWound:'d12x2', win:236, note:'In the dark: −2 Skill'})]));
def(364, ch('Rahasta.', ['Buy some food', 54], ['Find somewhere to sleep', 166, '!seen:166'], ['Go to a tavern', 272, '!seen:272'], ['Try to buy a mount', 186]));
def(365, end('dead', 'The militia pin the kidnap on you; you are garrotted.'));
def(366, item('Jesper'), unflag('jesAway'), to(73));
def(367, ML(2), to(19));
def(368, to(199));
def(369, ch('The mule lashes out with its hoofs.', ['Wrestle it down (Skill −2; two rounds won in a row subdue it)', fight(foe('Mule', 7, 99), {skMod:-2, noDmg:true, winRow:2, winRowTo:288, flee:{to:141, free:true}, note:'You are subduing it: your wins do it no harm; two in a row and it is subdued. You may give up at any time.'})], ['Give up', 141]));
def(370, fn('addK', {k:'herbs', n:-1}), st(-2, 'the venom'), to(183));
def(371, fight(foe('Tavern Thugs', 7, 9), {win:114}));
def(372, iff('has:Bronze Bracelet', 52, K('necResume')));
def(373, drop('Jesper'), ch('Jesper has run off.', ['Hang around in the Market Quarter', 34, '!f:noMarket'], ['Go to the shops for supplies', 384], ['Go somewhere else in town', 229]));
def(374, to(234));
def(375, iff(HEAR, 334, 172));
def(376, restore(['st']), iff('n:spice>=1', 347, 136));
def(377, st(-2, 'nightmares'), to(287));
def(378, iff(TRACK, 277, 24));
def(379, iff(ANIM, 121, K('camel', {p:18})));
def(380, ch('You cannot climb this without help.', ['Try it with your rope', 139, 'has:Rope'], ['Go into the building', 106], ['Go elsewhere in the ruins', 4]));
def(381, ch('Koyala\u2019s Bar: you must drink here.', ['Order red wine (1 Gold Piece)', 113, 'afford:1'], ['Order white wine (1 Gold Piece)', 212, 'afford:1'], ['Hang around doing nothing', 87], ['Try the Guursh Bar', 64, '!f:noGuursh'], ['Try the Gambling Hall', 311]));
def(382, ch('Shanzikuul invites you to dinner.', ['Race to attack him', 163], ['Sit by him', 209]));
def(383, iff('f:mark', 324, 84));
def(384, K('shops'));
def(385, iff(CLIMB, 119, 225));
def(386, st(-2, 'no sleep'), flag('noNomads'), to(4));
def(387, gold(4), ch('The merchant offers a job shifting cargo.', ['Accept', 86], ['Decline and go elsewhere', 229]));
def(388, iff('has:Riverboat Ticket', 331, iff('has:Camel', 367, 320)));
def(389, gold(12), N(2), st(4, 'a meal'), K('unloan'), to(229));
def(390, K('spoil'), iff(['has:Crossbow', 'n:bolts>=1'], 65, iff(ANIM, 219, iff(SIL, 261, 78))));
def(391, to(264));
def(392, st(-1, 'the dart'), to(234));
def(393, to(77));
def(394, ch('Three places draw many comings and goings.', ['Koyala\u2019s Bar', 381], ['Kanstrin\u2019s Guursh Bar', 64, '!f:noGuursh'], ['Stavian\u2019s Gambling Hall', 311]));
def(395, iff(HEAR, 386, 152));
def(396, gold(5), ch('A book: The Three Hundred and Thirty Incantations of Ssassuzlit.', ['Take the book', item('Book of 330 Incantations')], ['Leave it']), K('giveBook', {back:'4'}));
def(397, R6([[1, 1, gold(3)], [2, 2, gold(2)], [3, 3, gold(1)], [4, 4, []], [5, 5, gold(-1)], [6, 6, gold(-2)]], 'Roll one die: gambling with the men'), ch('Gamble with another group (you need 2 Gold Pieces)?', ['Gamble with the Dwarfs', 265, 'gold>=2'], ['Gamble with the Gnomes', 61, 'gold>=2'], ['Find somewhere to sleep', 27]));
def(398, K('nomadFood'));
def(399, st(4, 'rest and breakfast'), to(4));
def(400, end('win', 'You kill Naas and the amulet carries you and the Staff of Power home to Amberon and the wizards.'));
const PG0 = 5, PGN = 122;
const PG = [0, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 26, 26, 26, 27, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 34, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 38, 39, 39, 39, 39, 40, 40, 40, 40, 41, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 47, 47, 47, 47, 48, 48, 48, 49, 49, 50, 50, 50, 50, 51, 51, 51, 51, 51, 51, 51, 52, 53, 53, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 58, 58, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 60, 60, 60, 60, 61, 62, 62, 62, 63, 63, 63, 63, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 66, 67, 67, 68, 68, 68, 68, 69, 69, 69, 70, 70, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 75, 75, 75, 76, 76, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 84, 84, 84, 84, 84, 84, 85, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 88, 89, 89, 89, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 92, 92, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 96, 97, 97, 97, 97, 97, 98, 98, 98, 98, 98, 99, 99, 99, 99, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 104, 104, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 114, 114, 114, 114, 114, 115, 115, 115, 116, 116, 116, 116, 116, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 119];
const PE = [0, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 26, 26, 26, 27, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 34, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 38, 39, 39, 39, 39, 40, 40, 40, 40, 41, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 47, 47, 47, 47, 48, 48, 48, 49, 49, 50, 50, 50, 50, 51, 51, 51, 51, 51, 51, 51, 52, 53, 53, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 58, 58, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 60, 60, 60, 60, 61, 62, 62, 62, 63, 63, 63, 63, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 66, 67, 67, 68, 68, 68, 68, 69, 69, 69, 70, 70, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 75, 75, 75, 76, 76, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 84, 84, 84, 84, 84, 84, 85, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 88, 89, 89, 89, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 92, 92, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 96, 97, 97, 97, 97, 97, 98, 98, 98, 98, 98, 99, 99, 99, 99, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 104, 104, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 114, 114, 114, 114, 114, 115, 115, 115, 116, 116, 116, 116, 116, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 119, 120];
const RULINGS = [
  ['Starting with nothing', 'You start with no weapon, armor, Provisions or Gold. Bare fists wound for 1; a Lucky punch wounds for 2 in all and an Unlucky one does no harm. Without leather armor and a shield you fight at Skill \u22122. The Half-Ogre\u2019s arena lends you armor, shield and sword for that fight only.'],
  ['Your three Skills', 'You choose three of the six Skills before the first section. Boots of Stealth count as the Move Silently Skill.'],
  ['Notoriety', 'The guide keeps your NOTORIETY. Once it is 8 or more, the next time you choose where to go in Ashkyos you must leave the city (243).'],
  ['Meals you must eat', 'Where the book says you must eat a meal, the guide takes 1 Provision for each, or 2 Stamina for each you cannot eat. These meals restore nothing.'],
  ['Carrying Provisions', 'You can carry 12 Provisions in a backpack, 4 without one, and 12 more in a camel\u2019s saddle-bags. Any more are left behind.'],
  ['Fights where only the highest strikes (109, 225, 293, 11)', 'Each fighter rolls; only the one with the highest Attack Strength does damage that round. If the highest is tied, no one is hurt. When you are highest you strike the first foe still standing.'],
  ['Thirty seconds (3, 267)', 'The guide counts the seconds for you: each action you take uses the time the book gives, and you go on when the time is used or you choose to stop.'],
  ['Shanzikuul at 2 Stamina (289)', 'If a blow takes him from above 2 to 0 or below, the guide still turns to 306, as the book gives no other way on.'],
  ['Robbed (303)', 'You lose all your Gold except 2 Pieces (if you had them), every magic item and potion, and your weapons.']
];
const SKL = [['hear', 'Acute Hearing'], ['animal', 'Animal Wisdom'], ['blind', 'Blindsight'], ['climb', 'Climbing'], ['silent', 'Move Silently'], ['track', 'Tracking']];
const MAGIC = ['Luck Ring', 'Ring of Endurance', 'Boots of Stealth', 'Shanzikuul\u2019s Ring', 'Moon Sword', 'Book of 330 Incantations', 'Silver Amulet', 'Metal Torch', 'Bronze Bracelet', 'Dull Amulet'];
const noto = c => num(F0(c).noto);
const provMax = c => (hasI(c, 'Backpack') ? 12 : 4) + (hasI(c, 'Camel') ? 12 : 0);
const armorOn = c => hasI(c, 'Leather Armor and Shield') || F0(c).loanA;
const curW = c => c.sorW;
const magicW = c => [c.sorW].concat(c.sorWs || []).some(w => w && w.magic);
const SWORD = {n:'Sword', dmg:2, sword:true, edge:true};
const out = (c, alt) => F0(c).shopTo ? to(F0(c).shopTo) : to(alt || 229);
const capProv = c => { const m = provMax(c); if(num(c.prov) > m){ const x = num(c.prov) - m; c.prov = m; return x; } return 0; };
const mySk = c => { let k = num(c.sk); const w = curW(c); if(w && w.atk){ k += num(w.atk); if(w.capInit && num(c.skI) >= 11) k = Math.min(k, Math.max(num(c.sk), num(c.skI))); } if(!armorOn(c)) k -= 2; if(F0(c).tipsy) k -= 1; return k; };
const myHit = c => curW(c) || F0(c).loanW ? 2 : 1;
const fnx = {
  noto(c, s, h){ const F = F0(c); F.noto = noto(c) + num(s.n); h.say(c, `+${s.n} NOTORIETY: ${F.noto}${F.noto >= 8 ? ' \u2014 you must leave Ashkyos as soon as you can' : ''}.`); return []; },
  meal(c, s, h){ const o = []; for(let i = 0; i < num(s.n); i++){ if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; h.say(c, `You eat a meal you must eat: Provisions left ${c.prov}.`); } else o.push(st(-2, 'going without a meal')); } return o; },
  skPick(c, s, h){ const F = F0(c), got = SKL.filter(([k]) => F[k]).length; if(got >= 3) return [note(`Your Skills: ${SKL.filter(([k]) => F[k]).map(x => x[1]).join(', ')}.`), to(1)];
    return [ch(`Choose your ${['first', 'second', 'third'][got]} Skill (of three)`, ...SKL.filter(([k]) => !F[k]).map(([k, n]) => [n, [flag(k), fn('skPick')]]))]; },
  provBuy(c, s, h){ const F = F0(c), m = provMax(c), room = m - num(c.prov), lim = s.lim ? num(s.limN) - num(F[s.lim + 'B']) : 99, o = [];
    if(room > 0 && lim > 0 && num(c.gold) >= num(s.p)){ const n = Math.min(num(s.per), room, lim); o.push([`Buy ${n} meal${n > 1 ? 's' : ''} of Provisions for ${s.p} Gold Piece${s.p > 1 ? 's' : ''}`, [gold(-num(s.p)), prov(n), fn('provAdd', {k:s.lim, n}), fn('provBuy', s)]]); }
    o.push(['Buy no more', []]); return [ch(`Provisions: you carry ${num(c.prov)} of ${m}.`, ...o)]; },
  provAdd(c, s, h){ if(s.k){ const F = F0(c); F[s.k + 'B'] = num(F[s.k + 'B']) + num(s.n); } return []; },
  foeKeep(c, s, h){ F0(c)[s.k] = num(F0(c)._foeSt); return []; },
  takeSword(c, s, h){ return [ch('A sword lies here.', ['Take the sword', {t:'wpnAdd', w:SWORD}], ['Leave it'])]; },
  guardSwords(c, s, h){ return [ch('Both guards carry swords.', ['Take one sword', {t:'wpnAdd', w:SWORD}], ['Take both (one to sell)', [{t:'wpnAdd', w:SWORD}, {t:'wpnAdd', w:SWORD}]], ['Take neither'])]; },
  loan(c, s, h){ const F = F0(c); if(!armorOn(c)){ F.loanA = 1; h.say(c, 'You are lent leather armor and a shield for the fight.'); } if(!curW(c)){ F.loanW = 1; c.sorW = Object.assign({}, SWORD, {n:'Lent sword'}); h.say(c, 'You are lent a sword for the fight.'); } return []; },
  unloan(c, s, h){ const F = F0(c); if(F.loanA){ delete F.loanA; h.say(c, 'You hand back the lent armor and shield.'); } if(F.loanW){ delete F.loanW; if(c.sorW && c.sorW.n === 'Lent sword') c.sorW = null; h.say(c, 'You hand back the lent sword.'); } return []; },
  jesGo(c, s, h){ if(hasI(c, 'Jesper')){ h.dropItem(c, 'Jesper'); F0(c).jesAway = 1; h.say(c, 'Jesper goes off; the Silver Whistle will call him when you leave town.'); } return []; },
  brandy(c, s, h){ F0(c).brandy = 2; h.say(c, 'You keep the hip-flask of brandy: two nips, 4 Stamina each.'); return []; },
  dropSaffron(c, s, h){ h.dropItem(c, 'Saffron (240 grammes)'); return []; },
  saffron(c, s, h){ return hasI(c, 'Saffron (240 grammes)') ? [note('Your saffron weighs 240 grammes.'), to(240)] : [to(116)]; },
  scimitar(c, s, h){ h.say(c, 'Captain Shagrot\u2019s scimitar is a Magic Sword: +1 Skill when you use it (above your Initial Skill only if that is below 11), and it gives light.'); F0(c).light = 1; return [{t:'wpnAdd', w:{n:'Shagrot\u2019s Magic Scimitar', atk:1, dmg:2, magic:true, capInit:true, sword:true}}]; },
  moonSword(c, s, h){ F0(c).moon = 3; h.say(c, 'The Moon Sword: +1 Skill when you use it, and three charges (each restores one die plus 1 Stamina, not in a fight).'); return [{t:'wpnAdd', w:{n:'Moon Sword', atk:1, dmg:2, magic:true, sword:true}}]; },
  moonDraw(c, s, h){ const r = h.roll(1); h.rec('Draw a charge from the Moon Sword', r, 6, 1); F0(c).moon = num(F0(c).moon) - 1; h.chg(c, 'st', r[0] + 1, {why:'the Moon Sword\u2019s charge'}); h.say(c, `${num(F0(c).moon)} charge${F0(c).moon === 1 ? '' : 's'} left.`); return []; },
  luckRing(c, s, h){ const r = h.roll(1); h.rec('Use the Luck Ring', r, 6, 0); h.dropItem(c, 'Luck Ring'); h.chg(c, 'lk', Math.ceil(r[0] / 2), {why:'the Luck Ring'}); return []; },
  drink(c, s, h){ const F = F0(c); F[s.k] = num(F[s.k]) - 1; if(s.k === 'potH') h.chg(c, 'st', 5, {why:'a Potion of Healing'}); else if(s.k === 'potS') h.chg(c, 'st', Math.ceil(num(c.stI) / 2), {why:'the Potion of Stamina'}); else if(s.k === 'brandy') h.chg(c, 'st', 4, {why:'a nip of brandy'}); return []; },
  spiceMeat(c, s, h){ const F = F0(c); F.spice = num(F.spice) - 1; const room = Math.max(0, provMax(c) - num(c.prov)), n = Math.min(6, room); return [prov(n), note(`The spices preserve ${n} meal${n === 1 ? '' : 's'} of venison.`)]; },
  spoil(c, s, h){ return [dz('sp390', '1d6', 'Roll one die and halve it, rounding up: the Provisions that spoil'), fn('spoilB')]; },
  spoilB(c, s, h){ const n = Math.ceil(num(F0(c).sp390) / 2), l = Math.min(n, num(c.prov)); c.prov = num(c.prov) - l; h.say(c, `${n} Provision${n === 1 ? '' : 's'} spoil in the heat; you throw away ${l}. Provisions left ${c.prov}.`); return []; },
  robbed(c, s, h){ const F = F0(c); c.gold = Math.min(num(c.gold), 2); for(const m of MAGIC) while(hasI(c, m)) h.dropItem(c, m); for(const k of ['potH', 'potS', 'brandy', 'moon']) delete F[k]; if(hasI(c, 'Book of 330 Incantations')) h.dropItem(c, 'Book of 330 Incantations');
    if(F.shanRing && num(c.sk) > num(c.skI)) c.sk = Math.max(num(c.skI), num(c.sk) - 2); c.sorW = null; c.sorWs = []; delete F.light;
    h.say(c, `You have been robbed: ${num(c.gold)} Gold Pieces left in your boot-heels, and no magic items or weapons.`); return []; },
  r3(c, s, h){ const r = h.roll(3), t = r[0] + r[1] + r[2], ok = t <= num(c.sk); h.rec(s.q, r, 6, 0, ok ? 'Success' : 'Failure'); h.say(c, `${t}: ${ok ? 'you succeed' : 'you fail'}.`); return [to(ok ? s.y : s.n)]; },
  spikes(c, s, h){ const F = F0(c); F.sp79 = num(F.sp79) + 1; const r = h.roll(2), t = r[0] + r[1], hit = t > num(c.sk); h.rec(`Spike ${F.sp79} of 4: two dice against your Skill`, r, 6, 0, hit ? 'Hit' : 'Missed');
    const o = hit ? [st(-2, 'a Manticore spike')] : [note(`${t}: the spike misses.`)]; if(F.sp79 < 4) o.push(fn('spikes', s)); else { delete F.sp79; o.push(to(s.to)); } return o; },
  deer(c, s, h){ const F = F0(c); F.dShots = 0; F.dHits = 0; return [fn('deerAsk')]; },
  deerAsk(c, s, h){ const F = F0(c), o = [];
    if(num(F.dShots) < 3 && num(F.bolts) + num(F.mbolts) > 0){ if(num(F.bolts) > 0) o.push([`Shoot a bolt (shot ${num(F.dShots) + 1} of 3)`, [fn('deerShot', {m:0})]]); if(num(F.mbolts) > 0) o.push([`Shoot a magic bolt (+1 Skill; shot ${num(F.dShots) + 1} of 3)`, [fn('deerShot', {m:1})]]); }
    o.push([num(F.dShots) ? 'Stop shooting' : 'Do not shoot', [fn('deerEnd')]]); return [ch(`Hits so far: ${num(F.dHits)}. Two hits kill a deer.`, ...o)]; },
  deerShot(c, s, h){ const F = F0(c); F.dShots = num(F.dShots) + 1; if(s.m) F.mbolts = num(F.mbolts) - 1; else F.bolts = num(F.bolts) - 1; const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk) + (s.m ? 1 : 0);
    h.rec('Shoot at a deer: two dice against your Skill', r, 6, 0, ok ? 'Hit' : 'Miss'); if(ok) F.dHits = num(F.dHits) + 1; h.say(c, `${t}: ${ok ? 'a hit' : 'a miss'}.`); return [fn('deerAsk')]; },
  deerEnd(c, s, h){ const F = F0(c), k = num(F.dHits) >= 2; if(k){ F.bolts = Math.min(10, num(F.bolts) + num(F.dShots)); h.say(c, 'You kill a deer and get your bolts back.'); } return [to(k ? 312 : 190)]; },
  bolts2(c, s, h){ F0(c).mbolts = num(F0(c).mbolts) + 2; h.say(c, 'Two magic crossbow bolts: each +1 Skill when fired, once.'); return []; },
  helm(c, s, h){ const F = F0(c); F.helmN = num(F.helmN);
    return [ch(`Grab the helm (try ${F.helmN + 1} of 3)? Two dice plus 2 against your Skill; a miss gives the guard a free strike (\u22122 Stamina).`, ['Try to grab it', [fn('helmTry')]], ['Fight him normally', [to(159)]])]; },
  helmTry(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1] + 2, ok = t <= num(c.sk); h.rec('Grab the helm: two dice plus 2', r, 6, 2, ok ? 'Success' : 'Failure'); F.helmN = num(F.helmN) + 1;
    if(ok){ delete F.helmN; return [to(286)]; } const o = [st(-2, 'the guard\u2019s free strike')]; if(F.helmN >= 3){ delete F.helmN; o.push(note('Three tries: you cannot grab it.'), to(159)); } else o.push(fn('helm')); return o; },
  handItem(c, s, h){ const it = inv(c).filter(x => x !== 'Iron Key' && x !== 'Jesper'); const w = [c.sorW].concat(c.sorWs || []).filter(Boolean).map(x => x.n);
    const o = it.concat(w).map(x => [x, [x === 'Metal Torch' ? flag('handTorch') : unflag('handTorch'), note(`You hold the ${x} ready.`), to(280)]]); o.push(['Nothing', [unflag('handTorch'), to(280)]]);
    return [ch('Which item will you hold ready in your other hand?', ...o)]; },
  amulet(c, s, h){ return [ch('The Silver Amulet: turn to the number of its rays.', ['Turn to 29 (twenty-nine rays)', 29])]; },
  giveBook(c, s, h){ const o = []; if(hasI(c, 'Book of 330 Incantations') && (h.test(c, 'seen:84') || h.test(c, 'seen:338')) && !h.test(c, 'seen:330')) o.push(['Give the book to Kanestin (turn to 330)', 330]); if(!o.length) return [to(s.back)]; o.push(['Go elsewhere in the ruins', s.back]); return [ch('You know where the book is wanted.', ...o)]; },
  giveSphere(c, s, h){ const o = []; if(h.test(c, 'seen:131') && !h.test(c, 'seen:56') && !F0(c).noNomads) o.push(['Give the Sphere to Baalberith (Skill \u00d7 Stamina of the Mutant Scorpion: 7 \u00d7 8, turn to 56)', 56]); o.push(['Visit another area in the ruins', 4]); return [ch('The golden ball reads Hazdur.', ...o)]; },
  kanestin(c, s, h){ const b = hasI(c, 'Book of 330 Incantations');
    return [b ? ch('Kanestin wants the lost tome.', ['Give him the book (turn to 330, the number in its title)', 330], ['Attack him', 324], ['Leave and search elsewhere', 4]) : ch('Kanestin wants the lost tome.', ['Promise to help find it', 338], ['Refuse and go elsewhere', 4])]; },
  nomadGift(c, s, h){ const o = [];
    return [ch('Baalberith gives you any of: a lantern with oil, some rope, a sword, Provisions for 6 meals.', ['Take all you need', [fn('ngAll')]], ['Take nothing', []]), ch('And one magic item:', ['A Potion of Stamina', [fn('addK', {k:'potS', n:1, x:'A Potion of Stamina (restores half your Initial Stamina, rounded up).'})]], ['A fine scimitar, a Magic Sword (+1 Skill in fights)', {t:'wpnAdd', w:{n:'Baalberith\u2019s Magic Scimitar', atk:1, dmg:2, magic:true, sword:true}}]), st(4, 'a night with the nomads'), to(4)]; },
  ngAll(c, s, h){ const o = []; if(!hasI(c, 'Lantern')) o.push(item('Lantern')); if(!hasI(c, 'Rope')) o.push(item('Rope')); if(!h.test(c, 'w:sword')) o.push({t:'wpnAdd', w:SWORD}); o.push(prov(6)); return o; },
  addK(c, s, h){ const F = F0(c); F[s.k] = num(F[s.k]) + num(s.n); if(s.x) h.say(c, s.x); return []; },
  nomadFood(c, s, h){ return [fn('provBuy', {p:1, per:2, lim:'nom', limN:10}), to(4)]; },
  camel(c, s, h){ const o = []; if(!hasI(c, 'Camel') && num(c.gold) >= num(s.p)) o.push([`Buy the camel for ${s.p} Gold Pieces (stabled until you leave)`, [gold(-num(s.p)), item('Camel'), note('A camel: 12 more Provisions in its saddle-bags.'), fn('camel', s)]]);
    o.push(['Continue shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch(s.p === 13 ? 'Bokhannon comes down to 13 Gold Pieces. You may come back and buy it later.' : 'The camel costs 18 Gold Pieces.', ...o)]; },
  bokhannon(c, s, h){ const o = []; if(!hasI(c, 'Riverboat Ticket') && num(c.gold) >= 10) o.push(['Buy passage on the riverboat to Rahasta (10 Gold Pieces)', [gold(-10), item('Riverboat Ticket'), fn('bokhannon')]]);
    if(!hasI(c, 'Camel')) o.push(['Buy the camel (18 Gold Pieces)', [to(379)], 'gold>=18']); if(!hasI(c, 'Camel') && h.test(c, 'seen:121')) o.push(['Buy the camel at the haggled price (13 Gold Pieces)', [to(121)], 'gold>=13']);
    o.push(['Continue shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch('Bokhannon\u2019s Stables and Travel Shop.', ...o)]; },
  ali(c, s, h){ const F = F0(c), o = [], buy = (lab, p, steps, cond) => { if(num(c.gold) >= p && cond) o.push([`${lab} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), ...steps, ...(p > 2 && !hasI(c, 'Waterskin') ? [item('Waterskin')] : []), fn('ali')]]); };
    buy('Backpack', 2, [item('Backpack'), item('Waterskin')], !hasI(c, 'Backpack')); buy('Crossbow', 4, [item('Crossbow'), N(1)], !hasI(c, 'Crossbow')); buy('Five crossbow bolts', 1, [fn('addK', {k:'bolts', n:5})], num(F.bolts) <= 5);
    buy('Lantern with oil', 4, [item('Lantern')], !hasI(c, 'Lantern')); buy('Leather armor with shield', 8, [item('Leather Armor and Shield'), N(1)], !hasI(c, 'Leather Armor and Shield')); buy('Sword', 5, [{t:'wpnAdd', w:SWORD}, N(1)], !h.test(c, 'w:sword'));
    const sw = [c.sorW].concat(c.sorWs || []).filter(w => w && w.n === 'Sword').length; if(sw) o.push(['Sell a sword (3 Gold Pieces)', [{t:'wDrop', n:'Sword'}, gold(3), fn('ali')]]); if(hasI(c, 'Lantern')) o.push(['Sell a lantern (2 Gold Pieces)', [drop('Lantern'), gold(2), fn('ali')]]);
    o.push(['More shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch(`Ali Haji-Sheikh\u2019s Weapons Store. Bolts carried: ${num(F.bolts)} (up to 10).`, ...o)]; },
  hotsalt(c, s, h){ const F = F0(c), o = [], b = (lab, k, p) => { if(num(F[k]) < 2 && num(c.gold) >= p) o.push([`${lab} (${p} Gold Pieces)`, [gold(-p), fn('addK', {k, n:1}), fn('hotsalt')]]); };
    b('A bag of medicinal herbs', 'herbs', 2); b('A bag of preservative spices', 'spice', 2); b('A Potion of Healing (restores 5 Stamina)', 'potH', 4);
    o.push(['Continue shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch('Hotsalt the Herbalist: up to two of each.', ...o)]; },
  suki(c, s, h){ const F = F0(c), o = []; const first = !F.sukiIn; if(first){ F.sukiIn = 1; F.sukiN = 0; }
    const b = (lab, p, steps, cond, inf) => { o.push([`Read about the ${lab} (turn to ${inf})`, [to(inf)]]); if(cond && num(c.gold) >= p) o.push([`Buy the ${lab} (${p} Gold Pieces${num(F.sukiN) === 1 ? ', 2 off for a second item' : ''})`, [gold(-p), ...steps, fn('sukiBuy'), fn('suki')]]); };
    b('Luck Ring', 6, [item('Luck Ring')], !hasI(c, 'Luck Ring'), 207); b('Potion of Stamina', 7, [fn('addK', {k:'potS', n:1})], true, 69); b('Ring of Endurance', 9, [item('Ring of Endurance')], !hasI(c, 'Ring of Endurance'), 340); b('Boots of Stealth', 12, [item('Boots of Stealth')], !hasI(c, 'Boots of Stealth'), 222);
    o.push(['Continue shopping', [unflag('sukiIn'), to(384)]], ['Go elsewhere', [unflag('sukiIn'), out(c)]]); return first ? [N(1), ch('Sukifiri\u2019s Magic Shop.', ...o)] : [ch('Sukifiri\u2019s Magic Shop.', ...o)]; },
  sukiBuy(c, s, h){ const F = F0(c); F.sukiN = num(F.sukiN) + 1; if(F.sukiN === 2){ c.gold = num(c.gold) + 2; h.say(c, 'Two items this visit: Suki knocks 2 Gold Pieces off.'); } return []; },
  shops(c, s, h){ const F = F0(c);
    return [ch('The shops of Ashkyos.', ['Food shops', 33], ['Bokhannon\u2019s Stables and Travel Shop', 150], ['Ali Haji-Sheikh\u2019s Weapons Store', 91], ['Hotsalt the Herbalist', 195], ['Sukifiri\u2019s Magic Shop', 275], [F.shopTo ? 'Finish your last-minute shopping' : 'Leave the shops', [out(c)]])]; },
  town(c, s, h){ const F = F0(c); F.town = 1; if(noto(c) >= 8) return [note(`Your NOTORIETY is ${noto(c)}: you must leave Ashkyos at once.`), to(243)];
    return [ch('Where in Ashkyos will you go?', ['The shops', 384], ['The warehouses', 185], ['Entertainer\u2019s Square', 53], ['The markets', 126, '!f:noMarket'], ['The docks', 5], ['The infamous Old Quarter', 26], ['Leave the city', 243])]; },
  ruins(c, s, h){ const F = F0(c), A = ['Ruined Senate House (NW)', 42], o = [];
    const area = (lab, n, cond) => { if(cond) o.push([lab, n]); };
    area('Ruined Senate House (NW)', 42, !h.test(c, 'seen:42')); area('Back to the Senate House stairs, with a light', 85, F.sen106 && h.test(c, 'has:Lantern|light') && !h.test(c, 'seen:85'));
    area('Ruined houses (W)', 155, !h.test(c, 'seen:155')); area('Old Temple (SSW)', 321, !h.test(c, 'seen:321')); area('Mausoleum (S)', 109, !h.test(c, 'seen:109')); area('Warehouses (SE)', 146, !h.test(c, 'seen:146'));
    area('Ruined Coliseum (E/SE)', 356, !h.test(c, 'seen:356')); area('Nomad camp (E and NE)', 398, !F.noNomads && !h.test(c, 'seen:56'));
    if(F.pits) o.push(['Enter the Chaos Pits (173)', 173]);
    if(hasI(c, 'Book of 330 Incantations') && (h.test(c, 'seen:84') || h.test(c, 'seen:338')) && !h.test(c, 'seen:330')) o.push(['Give the book to Kanestin (330)', 330]);
    if(hasI(c, 'Sacred Sphere of Hazdur') && h.test(c, 'seen:131') && !h.test(c, 'seen:56') && !F.noNomads) o.push(['Give the Sphere to Baalberith (56)', 56]);
    if(!o.length) return [end('fail', 'You have searched every part of the ruins without finding the way into the Chaos Pits.')];
    return [ch('The ruins of Kabesh: each area may be visited once.', ...o)]; },
  secs(c, s, h){ const F = F0(c), key = 'secs' + s.to; if(F[key] == null) F[key] = num(s.s); const left = num(F[key]), o = [];
    const use = (lab, t, steps, cond) => { if(cond && left >= t) o.push([`${lab} (${t} seconds)`, [fn('secsUse', {k:key, dt:t}), ...steps, fn('secs', s)]]); };
    const jump = (lab, t, n, cond) => { if(cond && left >= t) o.push([`${lab} (${t} seconds)`, [fn('secsUse', {k:key, dt:t}), to(n)]]); };
    use(num(c.prov) > 0 ? 'Eat a meal of Provisions' : 'Eat a meal from the table', 30, [num(c.prov) > 0 ? prov(-1) : note('You eat from the table.'), st(4, 'a hasty meal')], true);
    use('Drink a Potion of Healing', 10, [fn('drink', {k:'potH'})], num(F.potH) > 0); use('Drink a Potion of Stamina', 10, [fn('drink', {k:'potS'})], num(F.potS) > 0);
    use('Use the Luck Ring', 10, [fn('luckRing')], hasI(c, 'Luck Ring')); use('Draw a charge from the Moon Sword', 10, [fn('moonDraw')], num(F.moon) > 0);
    if(!s.mage){ use('Gulp down a goblet of wine', 10, [st(4, 'a goblet of wine')], true); jump('Leaf through the magical book: 330 divided by 3', 30, 110, hasI(c, 'Book of 330 Incantations')); }
    else { jump('Read the magical book', 30, 149, hasI(c, 'Book of 330 Incantations')); jump('Take a ring from Shanzikuul\u2019s hand', 10, 50, !F.shanRing); jump('Run like the wind out of here', 30, 90, true); jump('Retrieve the Staff of Power', 30, 147, true); jump('Take the amulet from Shanzikuul\u2019s neck', 10, 120, !hasI(c, 'Dull Amulet')); }
    o.push([left > 0 ? 'Do nothing more' : 'Your time is up', [to(s.to)]]); return [ch(`You have ${left} seconds left.`, ...o)]; },
  secsUse(c, s, h){ F0(c)[s.k] = num(F0(c)[s.k]) - num(s.dt); return []; },
  provCap(c, s, h){ return []; },
  bribe(c, s, h){ return [dz('b350', '1d6', 'Roll one die, rolling again on a 1: the Gold Pieces they demand'), fn('bribeB')]; },
  bribeB(c, s, h){ const F = F0(c), v = num(F.b350); if(v === 1) return [note('A 1: roll again.'), fn('bribe')];
    return [ch(`They want ${v} Gold Pieces.`, ['Pay them', [gold(-v), flag('rahLeave'), ch('You must leave Rahasta at once.', ['Buy food first (54)', 54], ['Leave for Kabesh (114)', 114])], `gold>=${v}`], ['You cannot or will not pay', [to(371)]])]; },
  oneAct(c, s, h){ h.say(c, 'You have time for one quick action, such as drinking a potion, but not a meal.'); return []; },
  tri(c, s, h){ F0(c).tri = {foes:s.foes.map(x => ({n:x.n, sk:x.sk, st:x.st})), ally:s.ally || null, win:s.win, rnd:0}; return [fn('triR')]; },
  triR(c, s, h){ const T = F0(c).tri, live = T.foes.filter(x => x.st > 0); if(!live.length) return [fn('triNext')]; T.rnd++;
    const yr = h.roll(2), ys = mySk(c), you = yr[0] + yr[1] + ys, tgt = live[0]; h.rec(`Attack round ${T.rnd}`, yr, 6, ys, '', {you, name:tgt.n});
    const all = [{w:'you', a:you}].concat(live.map(x => { const r = h.roll(2); return {w:x, a:r[0] + r[1] + num(x.sk)}; })); if(T.ally && T.ally.st > 0){ const r = h.roll(2); all.push({w:'ally', a:r[0] + r[1] + num(T.ally.sk)}); }
    const top = Math.max(...all.map(x => x.a)), best = all.filter(x => x.a === top), txt = all.map(x => `${x.w === 'you' ? 'you' : x.w === 'ally' ? T.ally.n : x.w.n} ${x.a}`).join(', ');
    T.last = null;
    if(best.length > 1) h.say(c, `Round ${T.rnd}: ${txt}. The highest is tied: no one is hurt.`);
    else if(best[0].w === 'you'){ const d = myHit(c); tgt.st -= d; T.last = {t:'hit', x:T.foes.indexOf(tgt), d}; h.say(c, `Round ${T.rnd}: ${txt}. You are highest: you wound ${tgt.n}, \u2212${d}, Stamina ${Math.max(0, tgt.st)}.`); }
    else if(best[0].w === 'ally'){ tgt.st -= 2; h.say(c, `Round ${T.rnd}: ${txt}. ${T.ally.n} is highest and wounds ${tgt.n}, \u22122, Stamina ${Math.max(0, tgt.st)}.`); }
    else { h.chg(c, 'st', -2, {quiet:true}); T.last = {t:'wound'}; h.say(c, `Round ${T.rnd}: ${txt}. ${best[0].w.n} is highest and wounds you, \u22122, Stamina ${num(c.st)}.`); }
    return [fn('triNext')]; },
  triNext(c, s, h){ const T = F0(c).tri; if(num(c.st) <= 0) return [end('dead', 'You fall in the fight.')];
    if(!T.foes.some(x => x.st > 0)){ const w = T.win; F0(c)._foeSt = 0; delete F0(c).tri; return [note('You win the fight.'), to(w)]; }
    if(T.last && !T.last.luck && num(c.lk) > 0) return [ch(T.last.t === 'hit' ? 'Test your Luck on that wound?' : 'Test your Luck on that blow?', ['Test your Luck', [fn('triLuck')]], ['Fight on', [fn('triR')]])];
    return [fn('triR')]; },
  triLuck(c, s, h){ const T = F0(c).tri, L = T.last; L.luck = 1; const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.rec('Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky');
    if(L.t === 'hit'){ const x = T.foes[L.x], fist = L.d === 1; if(ok){ x.st -= fist ? 1 : 2; h.say(c, `Lucky: ${fist ? 'the punch does 2 in all' : 'a severe wound, 2 more'}. ${x.n} Stamina ${Math.max(0, x.st)}.`); } else { x.st += 1; h.say(c, `Unlucky: ${fist ? 'the punch glances off' : 'only a graze'}. ${x.n} Stamina ${x.st}.`); } }
    else { if(ok){ c.st = num(c.st) + 1; h.say(c, `Lucky: you take 1 less. Stamina ${c.st}.`); } else { h.chg(c, 'st', -1, {quiet:true}); h.say(c, `Unlucky: 1 more lost. Stamina ${c.st}.`); } }
    return [fn('triNext')]; },
  necAlly(c, s, h){ const F = F0(c); return [fn('tri', {foes:[{n:'Necromancer', sk:10, st:F.necSt == null ? 15 : num(F.necSt)}], ally:{n:'Your unseen helper', sk:10, st:99}, win:'177'})]; },
  necHit(c, s, h){ const F = F0(c); F.necSt = num(F.necSt) - num(s.n); h.say(c, `The black blade wounds the Necromancer: \u2212${s.n}, Stamina ${Math.max(0, F.necSt)}.`); return [to(F.necSt <= 0 ? s.dead : s.live)]; },
  nec32(c, s, h){ const F = F0(c), o = {key:'nec', win:156}; if(F.necClaw){ o.skMod = -1; o.postRound = 'claw'; o.note = 'The spectral hand: \u22121 Skill, and a die each round'; } if(!F.nec372){ o.lowSt = 4; o.lowTo = [fn('foeKeep', {k:'necSt'}), to(372)]; }
    return [fight(foe('Necromancer', 10, F.necSt == null ? 15 : num(F.necSt)), o)]; },
  necSpell(c, s, h){ const F = F0(c); return [fight(foe('Necromancer', 10, F.necSt == null ? 15 : num(F.necSt)), {tag:'necSpell', rounds:1, postRound:'nsWho', after:[fn('foeKeep', {k:'necSt'}), fn('necSpellB')], win:[fn('foeKeep', {k:'necSt'}), to(156)], note:'First round: if he has the higher Attack Strength he casts a spell instead of striking'})]; },
  necSpellB(c, s, h){ const F = F0(c), w = F.nsWho; delete F.nsWho; if(w === 'him') return [note('He has the higher Attack Strength and casts his spell.'), to(63)]; if(w === 'you') return [note('You strike him and stop the spell.'), to(32)]; return [note('Neither is higher: he tries again.'), fn('necSpell')]; },
  necResume(c, s, h){ F0(c).nec372 = 1; return [to(32)]; },
  necCast(c, s, h){ if(num(F0(c)._foeSt) <= 0) return [to(123)]; return [fight(foe('Necromancer', 9, num(F0(c)._foeSt)), {tag:'necCast', loseRow:1, loseRowTo:217, win:123, note:'If he has the higher Attack Strength in any round, he casts his spell'})]; },
  footpad2(c, s, h){ const F = F0(c), d = F.footSt == null ? 0 : 6 - num(F.footSt); if(d > 0) h.say(c, `Your bolts have already taken ${d} from him.`); return [fight(foe('Footpad', 8, 7 - d), {win:118})]; },
  xbowFight(c, s, h){ const F = F0(c); if(F.footSt == null) F.footSt = 6; return [fn('xbowAsk')]; },
  xbowAsk(c, s, h){ const F = F0(c), o = []; if(num(F.bolts) > 0) o.push(['Shoot a bolt (one Attack Round)', [fight(foe('Footpad', 7, num(F.footSt)), {tag:'xbow', rounds:1, onWound:'dart6', after:[fn('foeKeep', {k:'footSt'}), fn('xbowBolt0'), fn('xbowAsk')], win:[fn('xbowBolt0'), to(118)]})]]);
    o.push(['Charge up the stairs with your sword', [to(374)]]); return [ch(`The blowgun user (Stamina ${num(F.footSt)}). Bolts left: ${num(F.bolts)}.`, ...o)]; },
  shan(c, s, h){ const F = F0(c), o = {key:'shan'}; if(F.shan68){ o.win = 349; } else { o.lowFoe = 2; o.lowFoeTo = [fn('foeKeep', {k:'shanSt'}), to(306)]; o.win = [to(306)]; }
    return [fight(foe('Shanzikuul', 13, F.shan68 ? num(F.shanSt) : 16), o)]; },
  shanBack(c, s, h){ const F = F0(c); F.shan68 = 1; F.shanSt = num(F.shanSt) + 6; h.say(c, `Shanzikuul has healed himself: Stamina ${F.shanSt}. If you win, turn at once to 349.`); return [to(289)]; },
  shanAmulet(c, s, h){ return [dz('sa1', '2d6', 'Your Attack Strength: two dice plus your Skill'), dz('sa2', '2d6', 'Shanzikuul\u2019s: two dice plus his Skill'), fn('shanAmuletB')]; },
  shanAmuletB(c, s, h){ const F = F0(c), y = num(F.sa1) + mySk(c), m = num(F.sa2) + 13 - (F.shanRing ? 2 : 0); h.say(c, `You ${y}, Shanzikuul ${m}.`); if(y > m) return [to(349)]; if(m > y) return [to(3)]; return [note('Equal: roll again.'), fn('shanAmulet')]; },
  demon(c, s, h){ const F = F0(c); const ds = F.demonSt == null ? 8 : num(F.demonSt); if(F.demonHit && ds <= 0) return [to(230)]; if(F.demonHit) return [fight(foe('Fire Demon', 10, ds), {postRound:'fire', win:230, note:'Its breath: roll a die each round'})];
    return [fight(foe('Fire Demon', 10, 10), {postRound:'fire', winRow:1, winRowTo:[fn('foeKeep', {k:'demonSt'}), to(137)], win:[fn('foeKeep', {k:'demonSt'}), to(137)], note:'Its breath: roll a die each round. The first time you wound it, turn to 137.'})]; },
  /* fight hooks */
  d12x2(c, st, f, r, h){ if(!r) return {label:'Roll one die: on a 1 or 2 the wound is doubled', n:1}; if(r[0] <= 2){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, `${r[0]}: double damage, 2 more. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: the usual wound.`); },
  dagger(c, st, f, r, h){ if(!r) return {label:'Roll one die: on 4 to 6 the dagger does only 1', n:1}; if(r[0] >= 4){ c.st = num(c.st) + 1; h.say(c, `${r[0]}: only 1 point. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: the full 2 points.`); },
  dart6(c, st, f, r, h){ if(!r) return {label:'Roll one die: on a 6 the dart is poisoned', n:1}; if(r[0] === 6) return {end:[fn('foeKeep', {k:'footSt'}), fn('xbowBolt0'), to(67)]}; h.say(c, `${r[0]}: the little dart costs you only 1 point.`); },
  claw(c, st, f, r, h){ if(!r) return {label:'Roll one die for the spectral claw: 1 to 3 costs 1 Stamina', n:1}; if(r[0] <= 3){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `${r[0]}: the claw\u2019s pain, \u22121. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: you bear the pain.`); },
  fire(c, st, f, r, h){ if(!r) return {label:'Roll one die for the Demon\u2019s breath: 1 to 4 burns you for 2', n:1}; if(r[0] <= 4){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, `${r[0]}: its fiery breath, \u22122. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: the breath misses.`); },
  bitF(c, st, f, r, h){ F0(c).bitten = 1; },
  sq1(c, st, f, r, h){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `The squeeze: \u22121 Stamina, ${num(c.st)}.`); },
  nsWho(c, st, f, r, h){ const a = f.as; if(!a) return; const m = Math.max(...Object.values(a.them)); F0(c).nsWho = a.you > m ? 'you' : m > a.you ? 'him' : 'tie'; },
  fx(c, st, f, H){ const L = f.last, x = L && f.foes.find(y => y.id === L.id);
    if(L && L.t === 'hit' && x){ if(!L.luck) f._fx = {id:x.id, st:x.st}; else if(!L.fx && L.d === 1 && f._fx && f._fx.id === x.id && x.st === f._fx.st - 2){ x.st += 1; L.fx = 1; H.say(c, 'Bare fists: a Lucky punch does 2 in all, so 1 of that comes back.'); } }
    if(st.lowFoe != null && f.foes.some(y => y.st <= st.lowFoe) ) return st.lowFoeTo; }
};
fnx.xbowBolt0 = (c, s, h) => { const F = F0(c); F.bolts = Math.max(0, num(F.bolts) - 1); return []; };
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You start with nothing but the clothes you stand up in: no weapon, armor, Provisions or Gold.'), fn('skPick'));
const book0 = {id:'ff:41', sys:'ff', title:'Master of Chaos', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:0, eatAny:4, potion:false, w0:null, kit:[],
  fnDice:{triR:(c, st) => ['Roll the dice for this Attack Round (two dice for each fighter)', 2, ''], spikes:(c, st) => ['Roll two dice: does the spike hit?', 2, ''], helmTry:(c, st) => ['Roll two dice plus 2 to grab the helm', 2, ''], deerShot:(c, st) => ['Roll two dice: do you hit?', 2, ''], r3:(c, st) => [st.q, 3, ''], moonDraw:(c, st) => ['Roll one die plus 1 for the charge', 1, ''], luckRing:(c, st) => ['Roll one die for the Luck Ring', 1, ''], triLuck:(c, st) => ['Test your Luck', 2, '']},
  kitText:'You begin with nothing at all: you must find, earn or steal a weapon, armor, Provisions and Gold in Ashkyos. Before the first section you choose three of the six Skills.',
  startLine:'A galley-slave on the Diablo, you must escape, equip yourself in Ashkyos and take the Staff of Power from Shanzikuul, the Master of Chaos.',
  noWeapon:c => 0,
  bareLabel:'bare fists <small>(a punch wounds for 1)</small>',
  weapon:c => c.sorW ? c.sorW.n : 'Bare fists',
  begin(c){ const F = F0(c); F.noto = noto(c); F.bolts = num(F.bolts); },
  fightStart(c, st, f){ if(!st.onRound) st.onRound = 'fx'; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(!armorOn(c)) v -= 2; if(F.tipsy) v -= 1; const w = curW(c); if(w && w.capInit && w.atk && num(c.skI) >= 11) v -= (num(c.sk) + 1) - Math.min(num(c.sk) + 1, Math.max(num(c.sk), num(c.skI))); return v; }
    if(kind === 'dmg'){ if(st.tag === 'ball' || st.tag === 'xbow') return 2; return curW(c) ? v : 1; }
    if(kind === 'foe'){ if(x && x.n === 'Shanzikuul' && F.shanRing) return v - 2; return v; }
    if(kind === 'foeDmg'){ if(st.tag === 'pois3' && x && x.wins < 3) return 4; if(st.tag === 'priest3' && x && x.wins < 3) return 3; if(st.tag === 'xbow') return 1; if((st.tag === 'necSpell' || st.tag === 'necCast')) return 0; return v; }
    return v; },
  onEnter(c, id){ const F = F0(c), n = parseInt(id, 10), o = [];
    if([220, 175, 184, 48, 233, 301, 86, 353, 287, 377, 89].includes(n)) delete F.tipsy;
    const x = capProv(c); if(x) o.push(note(`You cannot carry more than ${provMax(c)} Provisions: ${x} left behind.`));
    if(n === 66) F.shopTo = '388';
    if(n === 388) delete F.shopTo;
    return o; },
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c), o = [];
    if(num(F.potH) > 0) o.push(['Drink a Potion of Healing (+5 Stamina)', [fn('drink', {k:'potH'})]]);
    if(num(F.potS) > 0) o.push(['Drink the Potion of Stamina (half your Initial Stamina)', [fn('drink', {k:'potS'})]]);
    if(num(F.brandy) > 0) o.push(['A nip of brandy (+4 Stamina)', [fn('drink', {k:'brandy'})]]);
    if(num(F.moon) > 0) o.push(['Draw a charge from the Moon Sword', [fn('moonDraw')]]);
    if(hasI(c, 'Luck Ring')) o.push(['Use the Luck Ring', [fn('luckRing')]]);
    return o; },
  test(c, t){ const F = F0(c);
    if(t === 'iron') return hasI(c, 'Iron Key') || hasI(c, 'Iron Ring');
    if(t === 'light') return !!F.light;
    if(t === 'magic') return magicW(c);
    if(t === 'saffron') return hasI(c, 'Saffron (240 grammes)'); },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Skills', SKL.filter(([k]) => F[k]).map(x => x[1]).join(', ') || 'not chosen yet'], ['NOTORIETY', String(noto(c))]];
    if(!armorOn(c)) r.push(['Armor', 'none: Skill \u22122 in fights']);
    if(num(F.bolts) || num(F.mbolts)) r.push(['Crossbow bolts', `${num(F.bolts)}${num(F.mbolts) ? ` and ${num(F.mbolts)} magic` : ''}`]);
    const k = [['potH', 'Potions of Healing'], ['potS', 'Potions of Stamina'], ['herbs', 'bags of medicinal herbs'], ['spice', 'bags of preservative spices'], ['brandy', 'nips of brandy'], ['moon', 'Moon Sword charges']].filter(([x]) => num(F[x]) > 0).map(([x, n]) => `${num(F[x])} ${n}`);
    if(k.length) r.push(['Also', k.join(', ')]); if(F.mark) r.push(['Mark', 'the Mark of the Death Stealer on your forehead']);
    return r; }
};
window.BOOKS.ff41 = book0;
})();
