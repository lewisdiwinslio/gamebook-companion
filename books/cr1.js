/* J. Butterfield, D. Honigmann and P. Parker, Bloodfeud of Altheus (The Cretan Chronicles 1, 1985). Paragraphs 1 to 620.
   Game mechanics only: no text from the book is reproduced here; read each paragraph in your copy. Step types are run by crg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const hon = (n, why) => ({t:'hon', n, why}), sh = (n, why) => ({t:'sh', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const weapon = (n, m, p, o) => Object.assign({t:'weapon', n, m, p}, o||{}), armor = (n, m, p, k) => ({t:'armor', n, m, p, k});
const god = (g, v, o) => Object.assign({t:'god', g, v}, o||{}), patron = g => ({t:'patron', g});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const pat = (g, y, n) => iff('patron:' + g, y, n);
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const wound = (n, why, zeus) => ({t:'wound', n, why, zeus});
const strip = k => ({t:'strip', k});
/* a fight: foes [[name, Might, Protection, {human, wd}]...]; o: see crg.js */
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:foes.map(([n, m, p, x]) => Object.assign({n, m, p}, x||{}))}, o||{});
  for(const k of ['win']) if(f[k]!=null) f[k] = A(f[k]); for(const k of ['retreat','surrender','atSW','atSW1','zeus']) if(f[k]!=null) f[k] = String(f[k]); return f; };
const aid = (q, cost, y, n, o) => Object.assign({t:'aid', q, y:A(y), n:A(n)}, typeof cost === 'string' ? {dice:cost} : {cost}, o||{});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = (x, zeus) => ({t:'die', x, zeus:zeus != null ? String(zeus) : undefined});
const nohint = (h, s, back, why) => fn('nohint', {h, s, back:String(back), why});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const hu = {human:true};
def(1, ch('The High Priest bids you choose a patron.', ['Aphrodite', 42], ['Ares', 71], ['Poseidon', 117], ['Athena', 168], ['Hera', 203], ['Apollo', 352]));
def(2, ch('The path forks.', ['Left', 309], ['Right', 410]));
def(3, ch('Corinth or Cenchraea?', ['Bustling Corinth', 152], ['Quiet seafaring Cenchraea', 589]));
def(4, to(120));
def(5, end('dead', 'A life of petty crime: your adventure is over.'));
def(6, sh(1, 'cowardice'), pat('Ares', 157, 228));
def(7, ch('The cook demands your name.', ['\u2018Altheus\u2019', 280], ['\u2018Pyraphas\u2019', 604]));
def(8, item('Antiope\u2019s golden brooch'), hon(5, 'preventing the war'), to(25));
def(9, to(474));
def(10, to(232));
def(11, item('javelin'), weapon('javelin', 1, 0), note('In a fight you may throw the javelin as your first action and still have the first thrust; you get it back if you win.'), to(92));
def(12, to(73));
def(13, ch('Thebes. Your belly pleads for food.', ['Eat', 238], ['Leave the town hungry', 134]));
def(14, hon(5, 'winning the race'), to(474));
def(15, wound(1, 'the dog\u2019s bite'), to(440));
def(16, strip('weapons'), hon(-1, 'being mugged'), to(331));
def(17, to(134));
def(18, flag('oracleQueen'), to(191));
def(19, to(212));
def(20, wound(1, 'a brigand\u2019s knife'), to(462));
def(21, fight([['Procrustes', 12, 5, {human:true, wd:2}]], {win:315, zeus:263, note:'Berserk: he rolls only one die, without his axe, Might 12, Protection 5.'}));
def(22, nohint(0, 1, 2, 'fear so soon after leaving home'));
def(23, hon(-1, 'a night in the street'), to(3));
def(24, sh(7, 'slaying a king'), ch('The king\u2019s sword (Might 3, Protection 1).', ['Take it and escape out of the window', [weapon('the king\u2019s sword', 3, 1), to(472)]], ['Take it and leave by the door', [weapon('the king\u2019s sword', 3, 1), to(249)]], ['Escape out of the window without it', 472], ['Leave by the door without it', 249]));
def(25, to(441));
def(26, to(543));
def(27, die('The lynch mob tears you apart.', 138));
def(28, fight([['Talos', 14, 18, {divine:true}]], {hits:[3, '617'], surrender:443, dieTo:'174', note:'No retreat. Hit him three times and he falls.'}));
def(29, ch('Zeus has healed you; fight on.', ['Remain on deck', 484], ['Plunge into the sea', 361]));
def(30, sh(1), to(107));
def(31, sh(2), pat('Aphrodite', 587, 395));
def(32, to(300));
def(33, fn('storm33'), to(363));
def(34, god('Poseidon', 'N', {evenPatron:true}), to(349)); /*CHK 34 target*/
def(35, sh(4), to(608));
def(36, ch('The innkeeper offers you a room.', ['Pay and go up to bed', 199], ['Seek the bandits at once', 508]));
def(37, fight([['First plotter', 6, 13, hu], ['Second plotter', 6, 13, hu]], {atSW:301, surrender:450, zeus:134, retreat:134}));
def(38, ch('You have the stolen loaf.', ['Eat it', 346], ['Sell it to a passer-by', 594]));
def(39, die('You fall to your death: not even Zeus will save you.'));
def(40, ch('Into the city: which way?', ['Left along the road', 90], ['Right', 580], ['Ask the way to the palace', 426]));
def(41, weapon('axe', 5, 3), to(263)); /* hint from 21 */
def(42, patron('Aphrodite'), ch('A lone horseman gallops toward you.', ['Hide in the ditch', 30], ['Carry on as normal', 107]));
def(43, to(126));
def(44, note('The race: with Poseidon your patron, a 5 also moves your chariot; in his Favor, a 5 moves it if you spend 1 Honor.'), to(391));
def(45, to(200));
def(46, flag('heraZeusAfter6'), note('Zeus may save you one extra time, once you have sacrificed 6 Honor to Hera.'), to(146));
def(47, fight([['the Marathonian bull', 10, 16]], {win:225, retreat:515, note:'Zeus has saved you: you must kill the bull.'}));
def(48, fight([['Talos', 14, 18, {divine:true}]], {hits:[3, '617'], surrender:443, dieTo:'174', resume:true, extra:[['go365', 'Try to pry open the plug in his ankle']], drain:'469', note:'Hit him three times and he falls.'}));
def(49, to(236));
def(50, ch('Aegeus will draw up the documents.', ['Wait in the hall', 364], ['Follow your father', 123]));
def(51, ch('The statue of Hecate at the fork.', ['Right, to Eleusis', 86], ['Left, to Delphi', 478]));
def(52, to(411));
def(53, aid('Your patron offers succor for your faith.', 4, [247], [iff('zeus', [fn('zeusSave', {to:'247'})], [die('You drown, a homeless shade.')])], {noCost:0, noLabel:'You cannot or will not pay'}));
def(54, to(569));
def(55, to(272));
def(56, to(39));
def(57, to(339));
def(58, ch('The water in the ceremony.', ['Drink the water', 435], ['Quench the flame', 306], ['Sprinkle it on the corn', 101], ['Sprinkle it on the crowd', 27]));
def(59, ch('How to catch a cow?', ['Throw the barbed spear', 535], ['Wrestle a cow down unarmed', 565]));
def(60, hon(2, 'Hera\u2019s Favor'), god('Hera', 'F'), to(294));

def(61, armor('breastplate', 0, 2, 'breast'), to(263)); /* hint from 41 */
def(62, to(394));
def(63, fight([['the fruit-stall robber', 6, 10, {human:true, wd:1}]], {atSW1:438, surrender:149, zeus:86, retreat:86}));
def(64, ch('Lachesis points the way.', ['Warn the king at the palace', 506], ['Tackle the men yourself', 372]));
def(65, nohint(1, 0, 45, 'being timid'));
def(66, flag('aphroditeAriadne'), to(154));
def(67, god('Poseidon', 'F'), hon(3), to(100));
def(68, to(348));
def(69, sh(1, 'failing to defend your mother\u2019s honor'), to(134));
def(70, sh(2, 'not preventing the murder'), to(134));
def(71, patron('Ares'), note('Ares adds 2 to your natural Might in every combat.'), to(2));
def(72, pat('Apollo', 521, 56));
def(73, ch('A beggar near the shrine.', ['Give him a coin', 233], ['Walk on toward Cleonae', 536]));
def(74, to(241));
def(75, to(310));
def(76, sh(2), iff('patron:Hera', [flag('heraSpite'), note('Whenever you call on Hera\u2019s aid, on a roll of 1 to 3 on one die she will not help, and you lose 2 Honor.')], [god('Hera', 'D')]), to(294));
def(77, sh(1, 'being duped'), to(334));
def(78, sh(2), to(230));
def(79, to(595));
def(80, to(8));
def(81, nohint(2, 0, 263, 'greed'));
def(82, flag('eliduros'), to(394));
def(83, sh(1, 'attacking divinities'), hon(2, 'your prowess'), god('Furies', 'D'), to(501));
def(84, nohint(1, 0, 64, 'not knowing the Fates'));
def(85, to(561));
def(86, to(416));
def(87, ch('Round the back of the palace.', ['Knock', 7], ['Go straight into the kitchen', 270]));
def(88, ch('Pray to Poseidon before the voyage?', ['Offer a prayer', 194], ['No prayer', 348]));
def(89, ch('The bowl of corn.', ['Eat the corn', 269], ['Burn it on the brazier', 404], ['Sprinkle it on the water', 4], ['Scatter it into the crowd', 32]));
def(90, ch('A mob is stoning two foreigners.', ['Turn away and carry on', 394], ['Intervene to save them', 489]));
def(91, aid('Athena\u2019s aid', 3, [405], [hon(-1), to(325)]));
def(92, to(511));
def(93, hon(1, 'your piety'), to(73));
def(94, to(198));
def(95, item('twig'), note('Once in a fight you may cast the twig as a great spear (Might 6); then it is a twig again and useless.'), to(492));
def(96, ch('Marathon is in sight.', ['Go into the town and ask about the bull', 201], ['Wait here for a glimpse of the bull', 397]));
def(97, strip('weapons'), to(150));
def(98, flag('plague'), wound(0, '', null), fn('plagueSet'), to(213));
def(99, sh(5, 'crashing'), hon(5, 'surviving'), to(474));
def(100, ch('The Crommyonian sow!', ['Run away', 493], ['Stand at bay and fight', 176]));
def(101, to(120));
def(102, ch('Which Amazon do you attack?', ['The lionskin', 353, '!f:fought353'], ['The leopardskin', 124, '!f:fought124'], ['The bearskin', 262, '!f:fought262']));
def(103, to(237));
def(104, to(77));
def(105, fn('lastCoins'), sh(1, 'giving in to threats'), to(92));
def(106, sh(1), to(475));
def(107, ch('The beautiful rider offers you a ride.', ['Accept', 66], ['Refuse', 135]));
def(108, item('golden hairpin'), ch('To the Amazon camp.', ['Go fully armed', 573], ['Go unarmed, as a token of peace', 367]));
def(109, to(15));
def(110, hon(6, 'your victory'), to(216));
def(111, to(467));
def(112, nohint(0, 1, 511, 'asking in the wrong place'));
def(113, ch('What do you wager?', ['The corn-ear brooch', 610, 'has:corn-ear brooch'], ['The golden cup', 246], ['Your mother\u2019s gem', 288, 'has:mother\u2019s gem'], ['The jeweled mirror', 481, 'has:jeweled mirror'], ['Nothing, or you will not risk it', 9]));
def(114, iff('zeus', [fn('zeusSave', {to:'144'})], [die('You drown in the vat: Zeus has already been called.')]));
def(115, hon(-2, 'being expelled from the temple'), to(191));
def(116, ch('Men about to sacrifice a black puppy.', ['Pass quickly by', 188], ['Intervene to save it', 576]));
def(117, patron('Poseidon'), to(2));
def(118, to(263));
def(119, strip('weapons'), to(459));
def(120, to(138));
def(121, die('The man shows no mercy; Zeus will not help.'));
def(122, item('documents for Minos'), sh(1), to(575));
def(123, to(155));
def(124, fight([['the Amazon in the leopardskin', 8, 15, hu]], {atSW1:366, surrender:376, retreat:97, zeus:572}));
def(125, roll('Roll a die: the Honor you may spend in prayer', 1, [[1, 6, [fn('poseidonPray125')]]]));
def(126, to(191));
def(127, to(23));
def(128, to(8));
def(129, nohint(1, 0, 15, 'fearing a dog'));
def(130, weapon('bandit\u2019s knife', 2, 0), note('You may pick up their knives (Might 2).'), to(110)); /* hint from 110 */

def(131, ch('Revels in the moonlit clearing.', ['Step out and seek their hospitality', 10], ['Press on into the night toward Thebes', 616])); /* hint from 111 */
def(132, iff('zeus', [fn('zeusSave', {to:'170'})], [die('Poisoned: you dwell a shade in Hades.')]));
def(133, to(86));
def(134, to(116));
def(135, patron('Aphrodite'), ch('It is getting dark.', ['Bed down beside the road', 237], ['Press on regardless', 103]));
def(136, fn('bull136'));
def(137, ch('The street divides.', ['Left, among poor dwellings', 394], ['Right, where there are few houses', 109]));
def(138, ch('A track joins the road on your left.', ['Take the track', 531], ['Carry on down the road', 474]));
def(139, to(543));
def(140, to(560));
def(141, hon(3), to(608));
def(142, to(327));
def(143, to(495));
def(144, strip('all'), to(536));
def(145, sh(1), god('Asclepius', 'D'), to(536));
def(146, to(294));
def(147, to(585));
def(148, god('Aphrodite', 'D'), to(86));
def(149, ch('The robber invites you to join his band.', ['Take up his offer', 522], ['Leave Megara for Eleusis', 86]));
def(150, sh(2, 'being captured'), to(441));
def(151, hon(3, 'a victory over feeble foes'), to(230));
def(152, to(211));
def(153, sh(1, 'fighting the Furies'), god('Furies', 'D'), to(167));
def(154, to(223));
def(155, item('documents for Minos'), ch('Aegeus seals the letters for Minos.', ['Go to bed and await the attack', 52], ['Stay awake lest it come at night', 497]));
def(156, flag('noAthena'), note('Until you reach Athens Athena gives no Protection bonus, and you pay the full Honor for a hint that is not there.'), to(51));
def(157, ch('Ares bars your way: attack, or take 3 Shame.', ['Attack', 333], ['Do not attack', [sh(3, 'ignoring Ares'), to(228)]]));
def(158, pat('Aphrodite', 471, 28));
def(159, hon(4, 'your victory'), ch('The Amazon in the lionskin begs for mercy.', ['Kill her and go on', 252], ['Spare her and take her spear (Might 2)', [weapon('Amazon spear', 2, 0), to(80)]]));
def(160, flag('bullMinus'), to(136));
def(161, ch('Megara by midday.', ['The famous market', 470], ['Wander about the town', 539]));
def(162, to(384));
def(163, god('Asclepius', 'F'), hon(6, 'your victory'), to(536));
def(164, ch('Guards bar your way with swords.', ['Attack them', 226], ['Submit to arrest', 459]));
def(165, sh(1), to(102));
def(166, strip('all'), to(459));
def(167, to(327));
def(168, patron('Athena'), note('Athena adds 1 to your Protection, and you pay no Honor when you take a hint that is not there (Shame you still take).'), to(2));
def(169, {t:'race', mode:'drive', win:'14', lose:'271', crash:'321', all:'99'});
def(170, ch('The king asks who you are.', ['Hesitate, and wait for him to speak again', 389], ['Reply \u2018Altheus\u2019 at once', 546]));
def(171, ch('The two plotters beg for mercy.', ['Accept their offer', 110], ['Kill them anyway', 403]));
def(172, nohint(1, 0, 211, 'needless caution'));
def(173, sh(1), ch('You hear a noise.', ['Examine the other table', 122], ['Leave for the harbor at once', 326]));
def(174, end('dead', 'Talos has slain you: your swordquest is over.'));
def(175, to(222));
def(176, fight([['the Crommyonian sow', 12, 6]], {win:[to(615)], retreat:493, zeus:378}));
def(177, sh(2), to(415));
def(178, fight([['Talos', 0, 18, {divine:true}]], {hits:[3, '464'], rounds:[5, '162'], retreat:549, surrender:443, dieTo:'174', weaponOnly:{n:'harpoon', m:2, p:0}, note:'Five rounds: you can only use the captain\u2019s harpoons (Might 2), and his rocks count as Might 0.'})); /* hint from 158 */
def(179, flag('serpent', {m:22, p:14}), ch('The monster: Might 22, Protection 14.', ['Attack it', 533], ['Wait, and hope it will not attack', 562]));
def(180, to(102));
def(181, ch('A withered man peers behind the curtain.', ['Look behind the curtain yourself', 72], ['Take no action', 442], ['Pull him away', 284]));
def(182, ch('What do you do with the corn?', ['Eat from the bowl', 269], ['Burn it on the brazier', 404], ['Sprinkle some on the water', 4], ['Scatter it into the crowd', 19]));
def(183, flag('asclepius'), note('In your next combat the first hit on you does not wound you.'), to(536)); /* hint from 163 */
def(184, sh(4), to(415));
def(185, iff('patron:Aphrodite', [ch('Ask Aphrodite for help?', ['Yes', 491], ['No', 54])], [to(54)]));
def(186, to(198));
def(187, god('Athena', 'F'), hon(4), to(51));
def(188, ch('Acharnae, at the chariot races.', ['Go to bed', 513], ['Go to the chariot races', 423]));
def(189, ch('The farmer\u2019s cart to Crommyon.', ['Take some cheese without asking', 555], ['Bide your time', 268]));
def(190, iff('has:mother\u2019s gem', [to(505)], [to(389)]));
def(191, to(392));
def(192, fight([['the innkeeper', 4, 10, {human:true, wd:1}]], {retreat:304, surrender:127, atSW1:401, zeus:23}));
def(193, to(73));
def(194, to(100));
def(195, nohint(1, 1, 222, 'fear in the dark'));
def(196, to(100));
def(197, ch('They pour wine for you.', ['Join in and drink', 140], ['Refuse their drink', 351]));
def(198, ch('The road turns sharply right.', ['Straight ahead', 109], ['Follow the road right', 440]));
def(199, to(446));
def(200, pat('Apollo', 55, 500));

def(201, fight([['the Marathonian bull', 10, 16]], {win:[to(225)], retreat:515, zeus:47, mMod:-2, note:'You hurt your sword-arm: your Might is 2 less in this fight.'}));
def(202, nohint(1, 0, 182, 'a mystery even to your patron'));
def(203, patron('Hera'), to(2));
def(204, to(16));
def(205, nohint(1, 0, 185, 'fear of the dark'));
def(206, iff('god:Asclepius=F', [to(187)], [to(369)]));
def(207, ch('You cannot match their wagers.', ['Offer a gift instead', 113], ['Just watch the races', 9]));
def(208, fight([['the wolf', 2, 12]], {win:[to(400)], zeus:277, note:'An animal: it will not surrender, and it is too late to retreat.'}));
def(209, to(588));
def(210, wound(1, 'the bear\u2019s blow'), to(616));
def(211, ch('Corinth: where next?', ['Through Pagae to Delphi', 302], ['To Crommyon', 189], ['Stay in Corinth for the night', 204]));
def(212, ch('Now the water.', ['Drink it', 607], ['Quench the fire with it', 356], ['Sprinkle it on the seed', 101]));
def(213, god('Athena', 'F'), to(51));
def(214, die('Stoned by the mob.', 394));
def(215, fn('lastCoins'), to(92));
def(216, ch('Two bandits step forward from the gloom.', ['Retreat now (you may not later)', 145], ['Attack', 388]));
def(217, nohint(1, 0, 197, 'wine connoisseurship ahead of its time'));
def(218, item('golden amulet'), to(597));
def(219, roll('Roll one die: has anyone noticed?', 1, [[1, 4, [to(38)]], [5, 6, [to(460)]]]));
def(220, to(272)); /* hint from 200 */
def(221, hon(-1, 'attacking from behind'), flag('brigandWd'), to(462));
def(222, ch('Antiope\u2019s speaker sees you.', ['Attack her before she calls for aid', 544], ['Escape out of the other end of the tent', 343]));
def(223, to(263));
def(224, nohint(0, 0, 331, 'avoiding the alley')); /* hint from 204: a real action */
def(225, item('piece of the bull\u2019s horn'), hon(7), to(456));
def(226, sh(2), strip('weapons'), to(185));
def(227, sh(1, 'clumsiness'), to(170));
def(228, god('Asclepius', 'D'), to(536));
def(229, nohint(1, 1, 588, 'distrust'));
def(230, to(49));
def(231, fight([['Tisiphone', 4, 18, {divine:true}], ['Alecto', 4, 18, {divine:true}], ['Megaera', 4, 18, {divine:true}]], {atSW1:83, surrender:153, retreat:520, zeus:463}));
def(232, sh(2), god('Dionysus', 'F'), to(13));
def(233, fn('lastCoins'), hon(1, 'your pity'), to(536));
def(234, sh(3, 'serving in your father\u2019s house'), to(383));
def(235, flag('talosEast'), to(583));

def(236, ch('The guard asks your name.', ['\u2018Styrikon\u2019', 164], ['\u2018Altheus\u2019', 328], ['\u2018Pyraphas\u2019', 87]));
def(237, to(2));
def(238, to(70));
def(239, ch('Caught: you have only yourself to blame.', ['Lose 1 Honor and go back to 219', [fn('hintPay', {h:1, s:0}), to(219)]], ['Spend your life stealing in the markets of Megara', 5]));
def(240, iff('patron:Apollo|patron:Aphrodite|patron:Athena', [to(197)], [to(354)]));
def(241, to(350));
def(242, hon(1), ch('The Amazon has escaped.', ['Stride out of the front of the tent to fight on', 613], ['Escape out of the back', 259]));
def(243, ch('Two tables of private documents by the door.', ['Read the right-hand documents', 173], ['Do not sully your honor: back to the ship', 326], ['Read the left-hand documents', 368]));
def(244, ch('A wailing crowd carries something.', ['Move closer and investigate', 494], ['Turn aside and avoid them', 78]));
def(245, nohint(1, 0, 456, 'fear in victory'));
def(246, sh(1, 'offering what you do not have'), to(113));
def(247, strip('weapons'), to(100));
def(248, ch('The rite of corn, water and flame.', ['Deal with the corn first', 182], ['The water first', 58]));
def(249, fight([['First guard', 5, 14, hu], ['Second guard', 5, 14, hu], ['Third guard', 5, 14, hu], ['Fourth guard', 5, 14, hu], ['Fifth guard', 5, 14, hu]], {win:[to(267)], retreat:472, zeus:134, noSurrender:true, note:'No quarter: you cannot surrender.'}));
def(250, aid('Your patron hurls the fountain\u2019s blood in their faces', 'd6', [strip('all'), to(536)], [to(422)]));
def(251, to(265));
def(252, sh(2, 'killing one who surrendered'), to(165));
def(253, hon(-1), flag('oldManCurse'), to(583));
def(254, iff('patron:Apollo|god:Apollo=F', [to(305)], [iff('god:Apollo=D', [to(360)], [to(552)])]));
def(255, hon(-2, 'refusing hospitality'), to(536));
def(256, nohint(0, 1, 236, 'forgetting your own name'));
def(257, end('dead', 'The sea god\u2019s wave overwhelms the ship, and you with it.'));
def(258, ch('A plot to kill the king of Thebes.', ['Let sleeping dogs lie', 70], ['Take the king\u2019s part', 64], ['Take the conspirators\u2019 part', 240])); /* hint from 238 */
def(259, strip('all'), hon(-4), to(320));
def(260, iff('rul:rStatue=b', [], [item('statuette of Apollo')]), iff('patron:Apollo', [hon(-2)], [god('Apollo', 'D')]), to(339));
def(261, god('Hera', 'D'), to(294));
def(262, fight([['the Amazon in the bearskin', 7, 14, hu]], {atSW1:375, surrender:355, retreat:275, zeus:180}));
def(263, ch('A track joins the road.', ['The track east to Epidaurus', 324], ['On to Mycenae', 503]));
def(264, hon(1), ch('Twenty well-armed men.', ['Pay the money', 215], ['Agree to yoke the bull', 413]));
def(265, to(13));
def(266, to(3));
def(267, hon(8, 'defeating the guards'), to(472));
def(268, item('hunk of cheese'), to(100));
def(269, to(120));
def(270, to(382));
def(271, hon(-2), to(474));
def(272, fight([['Procrustes', 6, 7, {human:true, wd:1}]], {atSW1:21, surrender:571, zeus:263, note:'Cornered: you cannot retreat. You strike first.'}));
def(273, ch('The Amazon begs for mercy.', ['Spare her', 507], ['Kill her anyway', 516]));
def(274, to(433));
def(275, sh(1, 'abandoning the fight'), to(102));

def(276, ch('Stung by bees on Melos.', ['Back to the ship to await sailing', 595], ['Try to kill a cow with some sailors', 59]));
def(277, ch('A scruffy tavern in Epidaurus.', ['Go in', 36], ['Go away', 341]));
def(278, flag('patronLost'), sh(6), note('Until you reach Crete, Aphrodite is no longer your patron.'), to(608));
def(279, ch('The documents for Minos are gone!', ['Investigate the inn of Cythnos', 380], ['A large whitewashed house nearby', 545]));
def(280, fight([['First guard', 5, 14, hu], ['Second guard', 5, 14, hu]], {atSW:119, surrender:457, retreat:289, zeus:166}));
def(281, to(24));
def(282, item('piece of the bull\u2019s horn'), hon(7), to(456));
def(283, to(441));
def(284, god('Apollo', 'F'), to(299));
def(285, sh(1, 'the slops'), ch('Drenched in slops.', ['Control your anger and go on your way', 304], ['Force your way in', 192]));
def(286, to(170));
def(287, to(414));
def(288, drop('mother\u2019s gem'), flag('betRed'), to(391));
def(289, strip('weapons'), to(459));
def(290, iff('patron:Ares', [hon(5)], [god('Ares', 'F'), hon(3)]), sh(2, 'killing a man who surrendered'), to(3));
def(291, fight([['the Amazon in the lionskin', 7, 13, {human:true, wd:2, noKill:true}]], {win:[to(527)], retreat:275, surrender:355, zeus:180, note:'She will not surrender.'}));
def(292, hon(1), to(583));
def(293, item('silver earring'), flag('knowReason'), to(507));
def(294, to(417));
def(295, iff('patron:Hera', [to(26)], [iff('patron:Ares', [to(139)], [to(543)])]));
def(296, sh(5), to(492));
def(297, to(126));
def(298, fn('roll298'));
def(299, to(191));
def(300, item('corn-ear brooch'), hon(3), god('Demeter', 'F'), to(138));
def(301, hon(6, 'your victory'), weapon('dagger', 1, 0), ch('The plotters beg for clemency.', ['Spare them', [flag('sparedPlotters'), to(429)]], ['Kill them anyway', [flag('killedPlotters'), to(177)]]));
def(302, ch('Plague in Pagae.', ['Leave Pagae as quickly as possible', 490], ['Agree to help Athena\u2019s town', 206]));
def(303, hon(-1, 'interrupting divine justice'), to(501));
def(304, iff('patron:Ares', [flag('aresOffNext')], [god('Ares', 'D')]), sh(1), to(23));
def(305, to(449));
def(306, to(89));
def(307, flag('bullPlus'), to(136));
def(308, drop('mother\u2019s gem'), iff('god:Apollo=D', [god('Apollo', 'N')]), to(181));
def(309, ch('Tiryns by nightfall.', ['Look around', 45], ['Look for a place to spend the night', 200]));
def(310, item('jeweled mirror'), to(134));
def(311, sh(3), to(265));
def(312, to(394));
def(313, strip('weapons'), fn('returnArms'), iff('f:sparedPlotters', [to(274)], [to(566)]));
def(314, to(266)); /* hint from 294 */
def(315, sh(2, 'killing a host'), hon(4), weapon('Procrustes\u2019 axe', 5, -3), to(263));

def(316, pat('Hera', 584, 60));
def(317, ch('The priest waits for a gift for Apollo.', ['Offer the statuette', 554, 'has:statuette of Apollo'], ['Offer your mother\u2019s gem', 308, 'has:mother\u2019s gem'], ['Offer him money', 480], ['Offer none of these', 43])); /* hint from 297 */
def(318, ch('The serpent attacks.', ['Plunge into the water to fight it', 361], ['Stand your ground on deck', 484]));
def(319, to(125));
def(320, ch('You have warned your father.', ['Stay awake in case of a night attack', 497], ['Sleep, to be fresh for battle', 52]));
def(321, sh(1), hon(-2), to(474));
def(322, die('Your armor drags you down to a watery grave.', 579));
def(323, to(295));
def(324, to(277));
def(325, to(244));
def(326, hon(1, 'your decision'), drop('documents for Minos'), to(475));
def(327, iff('patron:Poseidon', [to(448)], [iff('god:Poseidon=D', [to(179)], [iff('god:Poseidon=F', [to(547)], [to(577)])])]));
def(328, strip('weapons'), to(185));
def(329, ch('Ares urges you to fight.', ['Attack the Amazon', 517], ['Lose 2 Honor and refuse', [hon(-2), to(445)]]));
def(330, nohint(1, 1, 134, 'looking'));
def(331, ch('Your doubts allayed.', ['To Delphi via Pagae', 302], ['To Crommyon', 189]));
def(332, nohint(0, 1, 312, ''));
def(333, fight([['First bandit', 6, 10, hu], ['Second bandit', 6, 10, hu]], {atSW:171, surrender:374, zeus:553, retreat:228}));
def(334, ch('A pigsty.', ['Ask the swineherd the way', 209], ['Leave quickly and find your own way', 90]));
def(335, fight([['the Marathonian bull', 10, 18]], {win:[to(282)], retreat:515, carry:true, note:'Zeus has saved you: fight on.'}));
def(336, end('win', 'Crete fills the horizon. Your journey is over; your quest has just begun. The adventure continues in At the Court of King Minos.'));
def(337, to(142));
def(338, to(194));
def(339, ch('Pay for your passage in coin or labor.', ['Pay the money', 105], ['Fight the men', 264], ['Yoke the bull and plow', 413]));
def(340, drop('hunk of cheese'), hon(1), to(583));
def(341, ch('Every hostel is full.', ['Back to the first tavern', 36], ['Sleep in the street', 255]));
def(342, ch('The storm abates.', ['Offer thanks and lose 1 Honor', [hon(-1), to(524)]], ['Trust in your own virtue', 319]));
def(343, sh(1), to(320));
def(344, armor('rusty helmet', 0, 2, 'helmet'), to(277)); /* hint from 324 */
def(345, nohint(1, 0, 244, 'fear of warmth and light'));
def(346, drop('stolen loaf'), sh(1, 'gluttony and theft'), to(86));
def(347, ch('Four brigands still hold the temple.', ['Deliver the temple', 508], ['Do not', 228]));
def(348, pat('Poseidon', 338, 393));
def(349, ch('Cythnos, for repairs.', ['Go round Cythnos with the captain', 408], ['Explore the interior alone', 432], ['Stay at the quayside', 611]));
def(350, ch('Your goblet is still empty.', ['Carry on with the meal and wait', 561], ['Fill it yourself from the mixing-bowl', 85]));
def(351, to(281));
def(352, patron('Apollo'), note('Apollo\u2019s gift: when you take a hint that is not there, ignore the penalty.'), to(2));
def(353, fight([['the Amazon in the lionskin', 7, 13, hu]], {atSW1:291, surrender:355, retreat:275, zeus:180}));
def(354, ch('They insult your mother.', ['Attack them for the slur', 37], ['Leave the inn', 69]));
def(355, strip('bestWeapon'), to(102));

def(356, to(300));
def(357, nohint(0, 1, 142, 'questioning the gods'));
def(358, ch('Melos, the honey-isle.', ['Eat some grapes', 586], ['Search for honey', 276], ['Join the sailors to kill a cow', 59]));
def(359, iff('god:Apollo=D', [to(339)], [to(11)])); /* hint from 339 */
def(360, god('Apollo', 'F'), to(449));
def(361, wound(1, 'the serpent\u2019s blow'), flag('belly'), to(322));
def(362, to(13));
def(363, to(578));
def(364, sh(1, 'disobeying your father'), to(155));
def(365, fn('pry365'));
def(366, ch('Antiope surrenders and tells you of Lembra.', ['Kill her now', 454], ['Let her go', 529]));
def(367, die('Speared in the back in the Amazon camp.', 102));
def(368, item('documents for Minos'), sh(1, 'prying'), ch('Your father\u2019s seals!', ['Examine the other table', 614], ['Return straight to the ship', 575]));
def(369, fight([['the pack of rats', 3, 15]], {retreat:490, zeus:51, win:[iff('f:_hurt', [to(451)], [hon(4), to(213)])]}));
def(370, nohint(1, 1, 561, 'fearing your father\u2019s face'));
def(371, to(349));
def(372, ch('The two men look up, displeased.', ['Draw your sword and attack', 37], ['Try to persuade them', 542]));
def(373, flag('knowReason'), to(108));
def(374, strip('all'), sh(1), to(536));
def(375, to(527));
def(376, strip('weapons'), sh(1), to(150));
def(377, hon(-2), to(213));
def(378, ch('The ship has left: on foot from Crommyon.', ['The track over the hills to Pagae', 302], ['The coast road to Megara', 161]));
def(379, ch('The Furies torment a young man.', ['Drive them off', 231], ['Press on', 473]));
def(380, ch('Documents on two tables.', ['The opened scrolls', 106], ['The sealed parchments', 368]));
def(381, fn('dropArmor'), fn('serpentFight', {where:'water', atSW1:'498', zeus:'504'}));
def(382, to(459));
def(383, to(170));
def(384, to(336));
def(385, hon(6), to(283));
def(386, aid('Hera\u2019s aid', 'half', [373], [to(102)]));
def(387, iff('patron:Apollo', [to(596)], [god('Apollo', 'D'), to(492)]));
def(388, fight([['First bandit', 6, 11, {human:true, noKill:true}], ['Second bandit', 6, 11, {human:true, noKill:true}]], {win:[to(163)], surrender:422, zeus:536, note:'They fight on even when Seriously Wounded. The temple is too enclosed to retreat.'}));
def(389, to(546));
def(390, armor('Hephaestus\u2019 breastplate', 0, 4, 'breast'), armor('Hephaestus\u2019 shield', 0, 4, 'shield'), weapon('Hephaestus\u2019 sword', 4, 0), fn('divineArms'), god('Hephaestus', 'F'), to(495));
def(391, {t:'race', mode:'bet', win:'447', lose:'427', all:'618'});
def(392, ch('The road forks.', ['Left', 251], ['Right', 13]));
def(393, ch('The ship breaks on the rocks.', ['Stay with the wreckage', 53], ['Swim for the shore', 425]));
def(394, ch('A thunderstorm breaks over Athens.', ['Find shelter nearby', 94], ['Press on to find the palace', 186]));
def(395, to(608));

def(396, ch('The gods have freed you.', ['Make your way back to the city', 510], ['Stay to fight out the struggle', 597]));
def(397, iff('patron:Ares', [ch('Ask Ares for his aid?', ['Yes', 488], ['No', 136])], [iff('patron:Poseidon|patron:Athena', [to(136)], [to(160)])]));
def(398, god('Aphrodite', 'F'), god('Hera', 'D'), pat('Aphrodite', 133, 86));
def(399, ch('The Furies torment a man.', ['Give him succor and beat them off', 231], ['Do not offend them: on to the ship', 473]));
def(400, hon(2), to(277));
def(401, ch('The innkeeper begs for mercy.', ['Kill him anyway', 290], ['Spare him and spend the night', 564]));
def(402, nohint(0, 1, 459, 'resisting'));
def(403, sh(2, 'killing those who surrendered'), hon(6), to(347));
def(404, strip('all'), sh(3), god('Demeter', 'D'), to(138));
def(405, to(49));
def(406, item('mother\u2019s gem'), sh(1, 'losing the jewel'), to(3));
def(407, sh(1), to(230));
def(408, ch('The captain invites you in for a drink.', ['Accept', 243], ['Decline and walk on', 525]));
def(409, pat('Aphrodite', 278, 35));
def(410, ch('A gray wolf slinks toward you.', ['Take the left-hand fork after all', 499], ['Fight the wolf', 208]));
def(411, weapon('Aegeus\u2019 sword', 3, 0), armor('small shield', 0, 2, 'shield'), armor('Aegeus\u2019 breastplate', 0, 2, 'breast'), iff('f:knowReason', [to(548)], [iff('patron:Hera', [ch('Ask Hera for her aid?', ['Yes', 386], ['No: join the fray', 102])], [to(102)])]));
def(412, to(111));
def(413, god('Apollo', 'D'), to(92));
def(414, armor('Cyron\u2019s shield', -1, 3, 'shield'), to(86));
def(415, ch('Out of the inn.', ['Go to the palace to warn the king', 313], ['Leave Thebes as fast as you can', 134]));
def(416, to(248));
def(417, ch('The jewel is gone!', ['Knock again and offer twice the price', 285], ['Go back to the river for the jewel', 406], ['Sleep in the street', 23]));
def(418, ch('The wild man wants a gift.', ['Some food', 340, 'has:hunk of cheese|rulfood'], ['A piece of armor', 479, 'armor'], ['A weapon', 292, 'weapon'], ['Nothing', 253]));
def(419, nohint(1, 1, 399, ''));
def(420, armor('wolf pelt', 0, 2, 'pelt'), hon(1), to(277));
def(421, fn('trap421'));
def(422, ch('They will drown you in the fountain.', ['Try to escape', 114], ['Let yourself be thrown in', 537], ['Pray to your patron', 250]));
def(423, ch('A place in the red chariot to win.', ['Bet on the next race', 207], ['Just watch the races', 9]));
def(424, ch('The gale grows.', ['Sacrifice 2 more Honor to Poseidon', [hon(-2), to(619)], 'hon>=2'], ['Trust your own seamanship', 33]));
def(425, to(247));
def(426, ch('Ask the way to the palace.', ['Stop the nobleman', 514], ['Approach the old man', 104]));
def(427, to(169));
def(428, item('documents for Minos'), to(575));
def(429, ch('The plotters tell all.', ['Let them go', 518], ['Kill them now', 184]));
def(430, to(583));
def(431, strip('best'), to(320));
def(432, hon(1), to(279));
def(433, die('The plotters run you through.', 134));
def(434, to(137));
def(435, to(58));
def(436, sh(1), god('Demeter', 'D'), to(138));
def(437, ch('You are still soaking wet.', ['Dry off and return to the inn', 266], ['Go back to the river for the jewel', 406], ['Insist on a bed tonight', 564]));
def(438, hon(2), to(414));
def(439, ch('Honey cakes and milk appease the Furies.', ['Attack the sisters', 231], ['Offer them a sacrifice', 303]));
def(440, to(592));

def(441, ch('You are recovered.', ['Stay the night and leave in the morning', 476], ['Go at once to the Piraeus without farewell', 379]));
def(442, pat('Apollo', 299, 18));
def(443, end('dead', 'One last great rock smashes the ship.'));
def(444, sh(3), iff('patron:Hera', [flag('patronLost'), note('Hera will not aid you: you lose all the benefits of her patronage.')], [god('Hera', 'D')]), to(294));
def(445, to(8));
def(446, ch('Two burly men: leave now, or else.', ['Accept and leave at once', 6], ['Attack them', 333]));
def(447, to(169));
def(448, flag('serpent', {m:16, p:10}), ch('The monster: Might 16, Protection 10.', ['Attack it', 533], ['Wait, trusting it is Poseidon\u2019s creature', 371]));
def(449, ch('The grateful islanders offer a gift.', ['The onyx brooch', 593], ['The leather pouch with a twig', 95]));
def(450, die('The conspirators stab you.', 134));
def(451, iff('god:Asclepius=D', [to(98)], [to(377)]));
def(452, ch('An evil man holds Apollo\u2019s temple on Delos.', ['Agree to fight him', 465], ['Too weak from the voyage', 296]));
def(453, end('dead', 'The sea serpent takes you: Zeus\u2019 aid cannot reach you here.'));
def(454, sh(2), hon(4), to(218));
def(455, ch('A black horse with a golden mane.', ['Attack it', 541], ['Try to capture it', 67], ['Avoid it', 196]));
def(456, drop('piece of the bull\u2019s horn'), to(50));
def(457, strip('all'), to(459));
def(458, to(337));
def(459, to(185));
def(460, sh(3, 'your beating'), to(86));
def(461, nohint(1, 0, 441, 'befuddled fear'));
def(462, fn('brigands462'));
def(463, end('dead', 'Zeus will not save one who attacked the Furies.'));
def(464, hon(8), to(384));
def(465, fight([['the black-armored man', 7, 13, hu]], {atSW1:519, surrender:121, retreat:387, zeus:570, mMod:-2, note:'Seasick: your Might is 2 less in this fight.'}));
def(466, fn('leaveArms'), to(297));
def(467, to(10));
def(468, iff('hon>=2', [hon(-2), to(599)], [to(448)])); /* hint from 448 */
def(469, to(384));
def(470, ch('Thieves at a food stall.', ['Alert the trader', 287], ['Attack them yourself', 63], ['Join in and take some free food', 219]));
def(471, to(336));
def(472, to(134));
def(473, sh(2), to(167));
def(474, unflag('plague'), unflag('noAthena'), to(40));
def(475, ch('Which isle on the way to Thera?', ['Melos', 358], ['Delos', 452]));
def(476, iff('god:Hecate=D', [to(585)], [to(612)]));
def(477, end('dead', 'Stranded on a distant shore: your quest is over.'));
def(478, ch('Pilgrims with rich gifts for Apollo.', ['Force them to give you something', 260], ['Join them and buy something', 483], ['Press on regardless', 57]));
def(479, hon(1), to(583));
def(480, fn('pay480'), to(115));

def(481, drop('jeweled mirror'), flag('betGreen'), to(391));
def(482, to(170));
def(483, fn('lastCoins'), item('statuette of Apollo'), to(339));
def(484, fn('serpentFight', {where:'deck', atSW1:'582', retreat:'523', zeus:'29'}));
def(485, nohint(1, 0, 465, 'seeking aid before such a battle'));
def(486, nohint(0, 1, 297, 'thinking of stealing the god\u2019s jewels'));
def(487, iff('patron:Poseidon', [flag('poseidonSpite'), note('Poseidon will not aid you until you have sacrificed 6 Honor.')], [sh(4), god('Poseidon', 'D')]), to(323));
def(488, aid('Ares\u2019 aid', 'third', [307], [to(136)]));
def(489, iff('sh>=13', [to(214)], [to(502)]));
def(490, iff('patron:Athena', [to(156)], [sh(1), god('Athena', 'D'), to(51)]));
def(491, aid('Aphrodite\u2019s aid', 'half', [590], [to(54)]));
def(492, to(295));
def(493, sh(1), to(378));
def(494, fight([['the mob of mourners', 8, 11, hu]], {mob:{kills:5, to:'151'}, retreat:407, zeus:230, surrender:556, note:'They attack together, once a round; each hit kills one and their Might drops by 1.'}));
def(495, iff('f:poseidonSpite|god:Poseidon=D', [to(568)], [iff('patron:Poseidon|god:Poseidon=F', [to(342)], [to(125)])]));
def(496, nohint(1, 1, 476, 'distrusting a dream'));
def(497, to(411));
def(498, hon(7, 'your feat'), to(349));
def(499, sh(1), to(309));
def(500, iff('zeus', [fn('zeusSave', {to:'118'})], [die('Procrustes has made you fit his bed.')]));
def(501, item('ruby amulet'), note('The ruby amulet: in a fight with mortals, give up your first attack to pray, and add 2 to your Might or to your Protection for that fight.'), to(167));
def(502, iff('hon>=15', [to(62)], [to(312)]));
def(503, ch('A stream in Mycenae.', ['Drink some of the water', 193], ['Carry on through Mycenae', 12]));
def(504, to(349));
def(505, to(50));
def(506, fn('leaveArms'), to(17));
def(507, armor('Amazon shield', 0, 2, 'shield'), weapon('Amazon spear', 2, 0), hon(5, 'your victory'), to(320));
def(508, to(20));
def(509, pat('Hera', 46, 261));
def(510, to(283));
def(511, to(466));
def(512, fn('zeus512'), to(585));
def(513, to(474));
def(514, ch('The nobleman is a stranger too.', ['Left', 90], ['Right', 580]));
def(515, end('dead', 'Zeus strikes down one who forsakes his destiny.'));
def(516, armor('Amazon shield', 0, 2, 'shield'), weapon('Amazon spear', 2, 0), hon(5), sh(2, 'killing one who surrendered'), iff('patron:Hera', [], [god('Hera', 'D')]), to(320));
def(517, fight([['the Amazon in the lionskin', 7, 14, hu]], {first:'foe', atSW1:159, surrender:550, retreat:165, zeus:165, extra:[['go606', 'Explain that you come in peace']]}));
def(518, to(313));
def(519, hon(5, 'your victory'), to(254));
def(520, hon(-1, 'abandoning the man'), to(167));

def(521, fn('returnArms'), to(191));
def(522, sh(1), to(219));
def(523, sh(1), to(484));
def(524, to(363));
def(525, to(279));
def(526, hon(4), to(13));
def(527, hon(3), ch('Take her shield and spear?', ['Take them', [armor('Amazon shield', 0, 2, 'shield'), weapon('Amazon spear', 2, 0), to(102)]], ['Leave them', 102]));
def(528, ch('Two men lie in wait with long knives.', ['Challenge them to fight', 462], ['Attack them without warning', 221])); /* hint from 508 */
def(529, item('Antiope\u2019s jeweled brooch'), to(385));
def(530, weapon('captain\u2019s sword', 2, 0), sh(5), to(583));
def(531, to(116));
def(532, god('Hephaestus', 'D'), to(495));
def(533, ch('Your weapons are below decks.', ['Grab a harpoon (Might 3) and attack', [weapon('harpoon', 3, 0, {wield:true}), to(318)]], ['Dash below for your arms', 298]));
def(534, to(77));
def(535, roll('Throw the barbed spear: one die', 1, [[5, 6, [to(487)]], [1, 4, [sh(1), ch('You missed.', ['Give in and go back to the ship', 323], ['Try to wrestle the cow down', 565], ['Throw another spear', 535])]]]));
def(536, ch('An old crone begs to be carried across the ford.', ['Attack her', 444], ['Throw her in the river', 76], ['Cross without her', 509], ['Carry her across', 316]));
def(537, end('dead', 'Drowned in the defiled fountain: Zeus will not aid so unheroic a mortal.'));
def(538, to(134));
def(539, ch('A girl is to be sacrificed at Hera\u2019s temple.', ['Rush up and try to save her', 398], ['Walk away', 148]));
def(540, flag('draining'), to(48));
def(541, hon(-3), iff('patron:Poseidon', [sh(1)], [god('Poseidon', 'D')]), to(100));
def(542, to(70));
def(543, ch('The cliff is crumbling: save one.', ['The woman on the golden throne', 532], ['The lame blacksmith', 390], ['The mighty warrior', 143]));
def(544, fight([['Antiope\u2019s speaker, in the bearskin', 7, 14, hu]], {atSW1:273, surrender:431, retreat:320, zeus:320, extra:[['go242', 'Pray to your patron first']], extraFirst:true}));
def(545, sh(1), to(475));
def(546, to(96));
def(547, flag('serpent', {m:18, p:11}), ch('The monster: Might 18, Protection 11.', ['Attack it', 533], ['Keep quiet', 562], ['Call on the sea god', 34]));
def(548, iff('has:silver earring', [to(108)], [roll('Roll one die: Shame', 1, [[1, 6, [fn('shRoll'), to(102)]]])]));
def(549, fight([['Talos', 14, 18, {divine:true}]], {win:[to(617)], surrender:443, dieTo:'174', note:'He is unwounded again. No retreat.'}));
def(550, strip('armor'), to(8));
def(551, nohint(0, 1, 531, 'disbelieving the man'));
def(552, flag('threeLegs'), to(449));
def(553, to(508));
def(554, drop('statuette of Apollo'), iff('god:Apollo=D', [god('Apollo', 'N')]), to(181));
def(555, drop('hunk of cheese'), sh(1), to(100));
def(556, die('The mourners cut you down.', 230));
def(557, to(235));
def(558, to(337));
def(559, nohint(0, 0, 539, 'think carefully'));
def(560, sh(2, 'trying to join the conspirators'), to(134));

def(561, iff('god:Dionysus=F', [to(286)], [to(132)]));
def(562, ch('The serpent comes for the ship. You have no weapons.', ['Go below to fetch them', 298], ['Fight unarmed', 602]));
def(563, pat('Ares', 329, 445));
def(564, to(3));
def(565, fn('wrestle565'));
def(566, to(75));
def(567, nohint(1, 0, 547, 'seeking aid on the far seas'));
def(568, ch('Poseidon\u2019s wrath.', ['Sacrifice 6 Honor to appease him', [hon(-6), unflag('poseidonSpite'), to(424)], 'hon>=6'], ['Risk his wrath', 257]));
def(569, hon(-1), to(350));
def(570, fight([['the black-armored man', 7, 12, hu]], {atSW1:519, surrender:121, retreat:387, carry:true, mMod:-2}));
def(571, to(500));
def(572, fight([['the Amazon in the leopardskin', 8, 15, hu]], {atSW1:366, surrender:376, retreat:97, carry:true}));
def(573, ch('An Amazon in full battle-dress.', ['Explain your mission', 563], ['Attack her', 517], ['Retreat to the city', 165]));
def(574, nohint(1, 1, 554, 'lore ahead of its time'));
def(575, to(475));
def(576, wound(0), god('Hecate', 'D'), to(188));
def(577, flag('serpent', {m:20, p:12}), ch('The serpent: Might 20, Protection 12.', ['Attack it', 533], ['Do nothing', 562]));
def(578, ch('A woman in a boat on the rocks.', ['Jump in to save her', 31], ['Go ashore to meet her', 409]));
def(579, to(381));
def(580, ch('A bard sings of Herakles.', ['Stand and listen', 434], ['Walk on', 137]));
def(581, ch('Medea slips powder into your wine.', ['Drink', 132], ['Accept it, but spill it', 227], ['Insist she drink it herself', 482])); /* hint from 561 */
def(582, hon(7), to(349));
def(583, to(158));
def(584, hon(2), fn('zeusExtra'), to(146));
def(585, fight([['the hound of Hecate', 8, 17]], {win:[to(558)], retreat:147, zeus:512}));
def(586, ch('A cramp in your stomach.', ['Search for honey', 276], ['Return to the ship', 595], ['Help catch a cow', 59]));
def(587, to(235));
def(588, ch('The back door of the palace.', ['Knock', 7], ['Go straight in', 270]));
def(589, ch('Cenchraea: passage to Athens.', ['Take the sea route', 68], ['Go overland', 455]));
def(590, to(350));
def(591, nohint(0, 0, 500, 'too late'));
def(592, pat('Athena', 91, 325));
def(593, item('onyx brooch'), note('Whenever you can, you may sacrifice 10 Honor to Zeus, and he will hear you one extra time.'), to(492));
def(594, sh(2), ch('You sold the loaf.', ['Leave Megara at once', 86], ['Go back and steal more', 5]));
def(595, hon(2), to(323));
def(596, to(492));
def(597, to(283));
def(598, pat('Aphrodite', 557, 141)); /* hint from 578 */
def(599, to(349));
def(600, hon(5), to(216));

def(601, ch('The greybeard will not defend himself.', ['Leave him, with a threat', 430], ['Kill him before he can do harm', 530]));
def(602, weapon('sharp knife', 1, 0), ch('Face the serpent with the knife.', ['Dive in to attack', 361], ['Strike from the ship', 484]));
def(603, nohint(0, 1, 158, 'knowing Knossos before you get there'));
def(604, to(234));
def(605, iff('hon>=5', [ch('Sacrifice 2 Honor to your patron and 3 to Hecate?', ['Sacrifice them', [hon(-5), to(458)]], ['No', 585])], [to(585)])); /* hint from 585 */
def(606, to(517));
def(607, to(120));
def(608, ch('A wild old man runs at you.', ['Attack him', 601], ['Stay and try to understand him', 418]));
def(609, nohint(0, 1, 589, 'fearing crowds and the sea'));
def(610, drop('corn-ear brooch'), flag('betBlue'), to(391));
def(611, to(475));
def(612, to(337));
def(613, strip('weapons'), hon(-1), to(320));
def(614, sh(1), to(575));
def(615, hon(6), weapon('Crommyon spear', 3, 1), to(378));
def(616, fight([['the bear', 6, 13]], {win:[to(526)], retreat:210, zeus:362}));
def(617, hon(8), to(384));
def(618, to(474));
def(619, fn('storm619'), to(363));
def(620, nohint(0, 1, 216, 'bothering the gods'));

/* ---------- the book's own procedures ---------- */
const PG = {"1": 10, "2": 11, "3": 11, "4": 11, "5": 11, "6": 11, "7": 11, "8": 12, "9": 12, "10": 13, "11": 13, "12": 13, "13": 13, "14": 13, "15": 14, "16": 14, "17": 14, "18": 14, "19": 14, "20": 14, "21": 14, "22": 14, "23": 15, "24": 15, "25": 15, "26": 15, "27": 15, "28": 16, "29": 16, "30": 16, "31": 16, "32": 17, "33": 17, "34": 17, "35": 17, "36": 17, "37": 17, "38": 17, "39": 18, "40": 18, "41": 18, "42": 18, "43": 18, "44": 18, "45": 18, "46": 19, "47": 19, "48": 19, "49": 19, "50": 19, "51": 20, "52": 20, "53": 20, "54": 20, "55": 21, "56": 21, "57": 21, "58": 21, "59": 21, "60": 21, "61": 21, "62": 21, "63": 21, "64": 22, "65": 22, "66": 22, "67": 22, "68": 22, "69": 23, "70": 23, "71": 23, "72": 23, "73": 23, "74": 23, "75": 24, "76": 24, "77": 24, "78": 25, "79": 25, "80": 25, "81": 25, "82": 25, "83": 25, "84": 25, "85": 25, "86": 26, "87": 26, "88": 26, "89": 26, "90": 26, "91": 26, "92": 26, "93": 26, "94": 26, "95": 27, "96": 27, "97": 27, "98": 27, "99": 28, "100": 28, "101": 29, "102": 29, "103": 29, "104": 29, "105": 29, "106": 29, "107": 30, "108": 30, "109": 30, "110": 30, "111": 31, "112": 31, "113": 31, "114": 31, "115": 31, "116": 31, "117": 32, "118": 32, "119": 32, "120": 32, "121": 32, "122": 33, "123": 33, "124": 33, "125": 33, "126": 33, "127": 33, "128": 33, "129": 33, "130": 33, "131": 33, "132": 34, "133": 34, "134": 34, "135": 35, "136": 35, "137": 35, "138": 35, "139": 35, "140": 35, "141": 35, "142": 35, "143": 35, "144": 36, "145": 36, "146": 36, "147": 36, "148": 36, "149": 37, "150": 37, "151": 37, "152": 37, "153": 37, "154": 37, "155": 37, "156": 38, "157": 38, "158": 38, "159": 38, "160": 39, "161": 39, "162": 39, "163": 39, "164": 39, "165": 39, "166": 39, "167": 40, "168": 40, "169": 41, "170": 41, "171": 41, "172": 41, "173": 41, "174": 41, "175": 41, "176": 42, "177": 42, "178": 42, "179": 43, "180": 43, "181": 43, "182": 43, "183": 43, "184": 43, "185": 43, "186": 43, "187": 43, "188": 43, "189": 44, "190": 44, "191": 44, "192": 45, "193": 45, "194": 45, "195": 45, "196": 45, "197": 45, "198": 45, "199": 45, "200": 45, "201": 46, "202": 46, "203": 46, "204": 46, "205": 47, "206": 47, "207": 47, "208": 47, "209": 47, "210": 47, "211": 47, "212": 47, "213": 47, "214": 48, "215": 48, "216": 48, "217": 49, "218": 49, "219": 49, "220": 50, "221": 50, "222": 50, "223": 50, "224": 50, "225": 51, "226": 51, "227": 51, "228": 51, "229": 51, "230": 51, "231": 51, "232": 51, "233": 51, "234": 51, "235": 52, "236": 52, "237": 52, "238": 52, "239": 53, "240": 53, "241": 53, "242": 54, "243": 54, "244": 54, "245": 54, "246": 54, "247": 54, "248": 55, "249": 55, "250": 55, "251": 55, "252": 56, "253": 56, "254": 56, "255": 56, "256": 56, "257": 56, "258": 56, "259": 56, "260": 56, "261": 57, "262": 57, "263": 57, "264": 57, "265": 57, "266": 57, "267": 57, "268": 57, "269": 57, "270": 57, "271": 58, "272": 58, "273": 58, "274": 58, "275": 58, "276": 59, "277": 59, "278": 59, "279": 59, "280": 59, "281": 60, "282": 60, "283": 60, "284": 60, "285": 60, "286": 60, "287": 60, "288": 61, "289": 61, "290": 61, "291": 61, "292": 61, "293": 61, "294": 61, "295": 62, "296": 62, "297": 62, "298": 62, "299": 63, "300": 63, "301": 63, "302": 63, "303": 64, "304": 64, "305": 64, "306": 64, "307": 65, "308": 65, "309": 65, "310": 65, "311": 65, "312": 65, "313": 66, "314": 66, "315": 66, "316": 66, "317": 66, "318": 66, "319": 67, "320": 67, "321": 67, "322": 67, "323": 67, "324": 68, "325": 68, "326": 68, "327": 69, "328": 69, "329": 70, "330": 70, "331": 70, "332": 70, "333": 70, "334": 70, "335": 70, "336": 71, "337": 71, "338": 71, "339": 72, "340": 72, "341": 72, "342": 72, "343": 72, "344": 72, "345": 72, "346": 72, "347": 73, "348": 73, "349": 73, "350": 73, "351": 73, "352": 74, "353": 74, "354": 74, "355": 74, "356": 74, "357": 75, "358": 75, "359": 75, "360": 75, "361": 75, "362": 75, "363": 75, "364": 75, "365": 76, "366": 76, "367": 76, "368": 76, "369": 76, "370": 76, "371": 76, "372": 77, "373": 77, "374": 77, "375": 77, "376": 77, "377": 77, "378": 77, "379": 78, "380": 78, "381": 78, "382": 79, "383": 79, "384": 79, "385": 79, "386": 79, "387": 79, "388": 79, "389": 79, "390": 79, "391": 80, "392": 80, "393": 80, "394": 81, "395": 81, "396": 81, "397": 81, "398": 82, "399": 82, "400": 82, "401": 83, "402": 83, "403": 83, "404": 83, "405": 83, "406": 83, "407": 83, "408": 83, "409": 83, "410": 84, "411": 84, "412": 84, "413": 84, "414": 84, "415": 84, "416": 84, "417": 85, "418": 85, "419": 85, "420": 85, "421": 85, "422": 86, "423": 86, "424": 87, "425": 87, "426": 87, "427": 87, "428": 87, "429": 87, "430": 88, "431": 88, "432": 88, "433": 88, "434": 88, "435": 89, "436": 89, "437": 89, "438": 89, "439": 89, "440": 90, "441": 90, "442": 91, "443": 91, "444": 91, "445": 91, "446": 91, "447": 92, "448": 92, "449": 92, "450": 92, "451": 92, "452": 92, "453": 92, "454": 92, "455": 93, "456": 93, "457": 93, "458": 94, "459": 94, "460": 94, "461": 94, "462": 94, "463": 94, "464": 95, "465": 95, "466": 95, "467": 95, "468": 95, "469": 96, "470": 96, "471": 97, "472": 97, "473": 97, "474": 97, "475": 97, "476": 97, "477": 98, "478": 98, "479": 98, "480": 99, "481": 99, "482": 99, "483": 99, "484": 99, "485": 99, "486": 99, "487": 100, "488": 100, "489": 100, "490": 100, "491": 100, "492": 101, "493": 101, "494": 101, "495": 101, "496": 101, "497": 101, "498": 102, "499": 102, "500": 102, "501": 102, "502": 102, "503": 103, "504": 103, "505": 103, "506": 104, "507": 104, "508": 104, "509": 104, "510": 104, "511": 104, "512": 104, "513": 105, "514": 105, "515": 105, "516": 105, "517": 105, "518": 105, "519": 106, "520": 106, "521": 106, "522": 106, "523": 107, "524": 107, "525": 107, "526": 107, "527": 107, "528": 107, "529": 107, "530": 108, "531": 108, "532": 108, "533": 109, "534": 109, "535": 109, "536": 109, "537": 109, "538": 109, "539": 109, "540": 110, "541": 110, "542": 110, "543": 110, "544": 110, "545": 110, "546": 111, "547": 111, "548": 111, "549": 112, "550": 112, "551": 112, "552": 112, "553": 112, "554": 112, "555": 113, "556": 113, "557": 113, "558": 113, "559": 113, "560": 113, "561": 114, "562": 114, "563": 114, "564": 114, "565": 114, "566": 115, "567": 115, "568": 115, "569": 115, "570": 115, "571": 115, "572": 115, "573": 115, "574": 116, "575": 116, "576": 116, "577": 116, "578": 116, "579": 116, "580": 116, "581": 117, "582": 117, "583": 117, "584": 117, "585": 118, "586": 118, "587": 118, "588": 118, "589": 119, "590": 119, "591": 119, "592": 119, "593": 119, "594": 120, "595": 120, "596": 120, "597": 120, "598": 120, "599": 121, "600": 121, "601": 121, "602": 122, "603": 122, "604": 122, "605": 122, "606": 122, "607": 122, "608": 122, "609": 122, "610": 123, "611": 123, "612": 123, "613": 123, "614": 124, "615": 124, "616": 124, "617": 124, "618": 124, "619": 124, "620": 124, "start": 4};
const zeusTo = to => ({t:'die', x:'You are dying.', zeus:String(to)});
const FN = {
  /* a hint that is not there: Athena spares the Honor (not the Shame), Apollo spares all */
  nohint(c, st, H){ const F = H.F(c), p = H.patron(c); let h = H.num(st.h), s = H.num(st.s);
    if(F.hintFrom){ if(p === 'Apollo' && !F.patronLost){ if(h || s) H.say(c, 'Apollo\u2019s gift: you pay no penalty for this hint.'); h = 0; s = 0; }
      else if(p === 'Athena' && !F.noAthena && !F.patronLost){ if(h) H.say(c, 'Athena spares you the Honor penalty.'); h = 0; } }
    delete F.hintFrom; if(h) H.setHon(c, -h, st.why || 'a hint that was not there'); if(s) H.setSh(c, s, st.why || 'a hint that was not there');
    return [{t:'goto', to:String(st.back)}]; },
  hintPay(c, st, H){ return FN.nohint(c, Object.assign({}, st, {back:null}), H).slice(0, 0); },
  serpentFight(c, st, H){ const S = H.F(c).serpent || {m:20, p:12}, w = st.where === 'water';
    return [{t:'fight', foes:[{n:'the sea serpent', m:S.m, p:S.p}], atSW1:st.atSW1, retreat:st.retreat, zeus:st.zeus, carry:true, belly:w ? 6 : undefined, refs:[st.atSW1, st.retreat, st.zeus].filter(Boolean),
      note:w ? 'In the water you strike at its soft belly (Protection 6). No retreat.' : ''}]; },
  zeusSave(c, st, H){ return [zeusTo(st.to)]; },
  zeusExtra(c, st, H){ const F = H.F(c); F.zeusExtra = H.num(F.zeusExtra) + 1; H.say(c, 'Zeus will hear you one extra time.'); },
  zeus512(c, st, H){ c.wd = 0; c.hon = 1; H.say(c, 'You face the hound again, unwounded, with 1 Honor.'); },
  lastCoins(c, st, H){ H.F(c).coinsLow = true; },
  pay480(c, st, H){ H.F(c).coinsLow = true; },
  plagueSet(c, st, H){ H.F(c).plague = true; c.wd = Math.max(1, H.num(c.wd)); H.say(c, 'The plague: you stay Wounded until you reach Athens.'); },
  shRoll(c, st, H){ H.setSh(c, H.num(c.g.lastRoll), 'not knowing why the Amazons attack'); },
  divineArms(c, st, H){ for(const x of H.weap(c).concat(H.arm(c))) if(/Hephaestus/.test(x.n)) x.div = 6; H.say(c, 'Against divine or god-made foes (marked *), these arms count 6 each.'); },
  dropArmor(c, st, H){ if(H.arm(c).length){ c.arm = []; H.say(c, 'You throw off your armor.'); } },
  leaveArms(c, st, H){ const F = H.F(c); F.stash = {w:H.weap(c), a:H.arm(c), wield:c.wield}; c.weap = []; c.arm = []; H.say(c, 'You leave your weapons and armor at the door.'); },
  returnArms(c, st, H){ const F = H.F(c); if(F.stash){ c.weap = H.weap(c).concat(F.stash.w); c.arm = H.arm(c).concat(F.stash.a); c.wield = F.stash.wield; delete F.stash; H.say(c, 'You collect your weapons and armor.'); } },
  trap421(c, st, H){ H.setSh(c, 15, 'reading a paragraph you cannot have been sent to'); const back = H.F(c).hintFrom || c.g.prev; delete H.F(c).hintFrom; return back ? [{t:'goto', to:String(back)}] : []; },
  bull136(c, st, H){ const F = H.F(c), m = (F.bullMinus ? -1 : 0) + (F.bullPlus ? 2 : 0); delete F.bullMinus; delete F.bullPlus;
    return [{t:'fight', foes:[{n:'the Marathonian bull', m:10, p:18}], win:[{t:'goto', to:'282'}], retreat:'515', zeus:'335', mMod:m, refs:['282','515','335'],
      note:m ? `For this fight your Might is ${m > 0 ? 'raised by ' + m : 'lowered by ' + (-m)}.` : ''}]; },
  brigands462(c, st, H){ const F = H.F(c), first = F.brigandWd ? 1 : 0; delete F.brigandWd;
    return [{t:'fight', foes:[{n:'First bandit', m:6, p:10, human:true, wd:first}, {n:'Second bandit', m:6, p:10, human:true}], atSW:'600', surrender:'374', zeus:'536', retreat:'536', refs:['600','374','536']}]; },
  poseidonPray125(c, st, H){ const d = H.num(c.g.lastRoll);
    return [{t:'choose', q:`Spend ${d} Honor in prayer to Poseidon?`, o:[[`Pray: spend ${d} Honor`, [{t:'hon', n:-d, why:'a prayer to Poseidon'}, {t:'goto', to:'424'}], 'hon>=' + d], ['Face the sea without a prayer', [{t:'goto', to:'257'}]]]}]; },
  roll298(c, st, H){ const diff = Math.abs(H.num(c.hon) - H.num(c.sh));
    return [{t:'roll', q:`Roll two dice: ${diff} or more and the serpent finds you`, n:2, tbl:[[Math.max(2, diff), 99, [{t:'goto', to:'453'}]], [0, Math.max(1, diff - 1), [{t:'goto', to:'477'}]]].filter(r => r[0] <= r[1])}]; },
  pry365(c, st, H){ return [{t:'roll', q:'Pry the plug: one die (4, 5 or 6 succeeds; +1 for every 5 Honor you spend)', n:1, addSpend:'five', tbl:[[4, 99, [{t:'goto', to:'540'}]], [0, 3, [{t:'goto', to:'48'}]]]}]; },
  wrestle565(c, st, H){ const m = H.num(c.mN) + (H.F(c).ares && !H.F(c).aresOff ? 2 : 0);
    return [{t:'roll', q:`Wrestle the cow: two dice, less than your unarmed Might (${m}, +1 for each Honor you spend)`, n:2, addSpend:'neg', tbl:[[-99, m - 1, [{t:'goto', to:'487'}]], [m, 99, [{t:'sh', n:1}, {t:'choose', q:'The cow throws you off.', o:[['Give up and return to the ship', [{t:'goto', to:'323'}]], ['Try to spear a cow', [{t:'goto', to:'535'}]], ['Wrestle another cow', [{t:'goto', to:'565'}]]]}]]]}]; },
  /* lose possessions in the storm: keep one weapon, one piece of armor and one other item (33); or lose one of each (619) */
  storm33(c, st, H){ return FN.storm(c, 'keep', H); },
  storm619(c, st, H){ return FN.storm(c, 'lose', H); },
  storm(c, mode, H){ const safe = n => /documents for Minos|Antiope/i.test(n), W = H.weap(c), A_ = H.arm(c), I = H.inv(c).filter(n => !safe(n));
    const steps = [];
    const pickW = W.length > 1 || (mode === 'lose' && W.length > 1), pickA = A_.length > 1, pickI = mode === 'keep' ? I.length > 1 : I.length > 1;
    if(mode === 'keep'){
      if(W.length > 1) steps.push({t:'pick', q:'The storm: which weapon do you keep?', o:W.map(w => [w.n, [{t:'fn', f:'keepOnly', k:'w', n:w.n}]])});
      if(A_.length > 1) steps.push({t:'pick', q:'Which piece of armor do you keep?', o:A_.map(a => [a.n, [{t:'fn', f:'keepOnly', k:'a', n:a.n}]])});
      if(I.length > 1) steps.push({t:'pick', q:'Which one other possession do you keep?', o:I.map(n => [n, [{t:'fn', f:'keepOnly', k:'i', n}]])});
      else if(I.length <= 1) {}
    } else {
      if(W.length > 1) steps.push({t:'pick', q:'The storm: which weapon do you lose?', o:W.map(w => [w.n, [{t:'fn', f:'loseOne', k:'w', n:w.n}]])});
      if(A_.length > 1) steps.push({t:'pick', q:'Which piece of armor do you lose?', o:A_.map(a => [a.n, [{t:'fn', f:'loseOne', k:'a', n:a.n}]])});
      if(I.length > 1) steps.push({t:'pick', q:'Which other possession do you lose?', o:I.map(n => [n, [{t:'fn', f:'loseOne', k:'i', n}]])});
    }
    if(!steps.length) H.say(c, mode === 'keep' ? 'You have little to lose: you keep it all.' : 'You have only one of each: you keep them.');
    return steps; },
  keepOnly(c, st, H){ const safe = n => /documents for Minos|Antiope/i.test(n);
    if(st.k === 'w'){ c.weap = H.weap(c).filter(w => w.n === st.n); c.wield = st.n; }
    if(st.k === 'a'){ c.arm = H.arm(c).filter(a => a.n === st.n); }
    if(st.k === 'i'){ c.inv = H.inv(c).filter(n => safe(n) || n === st.n); }
    H.say(c, `You keep the ${st.n}.`); },
  loseOne(c, st, H){ if(st.k === 'w') c.weap = H.weap(c).filter(w => w.n !== st.n); if(st.k === 'a') c.arm = H.arm(c).filter(a => a.n !== st.n);
    if(st.k === 'i'){ const I = H.inv(c), j = I.indexOf(st.n); if(j >= 0) I.splice(j, 1); } H.say(c, `The ${st.n} is lost overboard.`); },
  /* fight extras */
  go365(c){ return [{t:'goto', to:'365'}]; },
  go242(c){ return [{t:'goto', to:'242'}]; },
  go606(c, st, H){ const f = c.g.fight; f.turn = 'foe'; f.last = 'You try to explain, and lose your strike: the Amazon attacks.'; H.say(c, f.last); H.visit(c, '606'); },
  /* the chariot races (391: you bet; 169: you drive the red chariot) */
  raceView(c, st, K){ const R = FN.raceState(c, st), names = ['Blue', 'Red', 'Yellow', 'Green'];
    const rows = names.map((n, i) => `<div class="crow"><span class="ck">${i + 1}. ${n}${i === R.me ? (st.mode === 'drive' ? ' (you)' : ' (your bet)') : ''}</span><span class="cv">${R.out[i] ? 'crashed' : R.pos[i] + ' of ' + R.need}</span></div>`).join('');
    const head = K.L(st.mode === 'drive' ? 'You drive the red chariot: two laps, 20 segments' : 'The race: 10 segments', 'Each die 1 to 4 moves that chariot on; a 6 moves them all; a 5 moves no one; double 6 is a crash. A double 1 to 4 moves that chariot two.');
    if(R.ask5) return `${head}<div class="gsum">${rows}</div><p class="gq">A 5 came up. Spend 1 Honor for Poseidon to move ${st.mode === 'drive' ? 'you' : 'your chariot'} one space?</p><div class="gopts"><button data-a="xrace" data-v="p5y"><span>Spend 1 Honor</span></button><button data-a="xrace" data-v="p5n"><span>No</span></button></div>`;
    if(R.crash) return `${head}<div class="gsum">${rows}</div>${K.diceBtn('xrace', 'A crash! Which chariot?', 1, 'crash', '1 to 4: that chariot crashes; 5: a near miss; 6: they all crash')}`;
    return `${head}<div class="gsum">${rows}</div>${K.diceBtn('xrace', 'Roll for the race', 2, 'roll')}`; },
  raceState(c, st){ const F = c.sf; if(!F.race || F.race.sec !== c.g.sec){ const me = st.mode === 'drive' ? 1 : F.betBlue ? 0 : F.betGreen ? 3 : 1;
      F.race = {sec:c.g.sec, pos:[0,0,0,0], out:[false,false,false,false], me, need:st.mode === 'drive' ? 20 : 10}; delete F.betBlue; delete F.betGreen; delete F.betRed; } return F.race; },
  raceAct(c, v, H){ const st = c.g.q[0]; if(!st || st.t !== 'race') return; const R = FN.raceState(c, st), F = H.F(c), pat = H.patron(c), gd = H.godOf(c, 'Poseidon');
    const poseidonPat = pat === 'Poseidon', favor = !poseidonPat && gd === 'F', disfavor = !poseidonPat && gd === 'D' && st.mode === 'drive';
    const adv = (i, n) => { if(!R.out[i]) R.pos[i] += n; };
    if(v === 'p5y' || v === 'p5n'){ if(!R.ask5) return; R.ask5 = false; if(v === 'p5y' && H.num(c.hon) >= 1){ H.setHon(c, -1, 'Poseidon\u2019s help in the race'); adv(R.me, 1); } return FN.raceCheck(c, st, R, H); }
    if(v === 'crash'){ if(!R.crash) return; const d = H.roll(1); H.rec('The crash', d, 6, 0, ''); R.crash = false;
      if(d[0] <= 4){ R.out[d[0] - 1] = true; H.say(c, `A crash: the ${['blue','red','yellow','green'][d[0]-1]} chariot is out.`); }
      else if(d[0] === 5) H.say(c, 'A near miss: no one crashes.'); else { R.out = [true,true,true,true]; H.say(c, 'Every chariot crashes!'); }
      return FN.raceCheck(c, st, R, H); }
    if(v !== 'roll' || R.crash || R.ask5) return;
    const d = H.roll(2); H.rec('The race', d, 6, 0, ''); H.say(c, `You roll ${d.join(' and ')}.`);
    if(d[0] === 6 && d[1] === 6){ R.crash = true; return; }
    if(d[0] === d[1] && d[0] <= 4){ adv(d[0] - 1, 2); }
    else for(const x of d){ if(x <= 4) adv(x - 1, 1); else if(x === 6){ for(let i = 0; i < 4; i++) if(!(disfavor && i === R.me)) adv(i, 1); } else if(x === 5){ if(poseidonPat) adv(R.me, 1); else if(favor) R.ask5 = (R.ask5 || 0) + 1; } }
    if(R.ask5 && H.num(c.hon) < 1) R.ask5 = false;
    if(R.ask5) { R.ask5 = true; return; }
    return FN.raceCheck(c, st, R, H); },
  raceCheck(c, st, R, H){ const live = [0,1,2,3].filter(i => !R.out[i]);
    const go = to => { delete c.sf.race; c.g.q.shift(); H.enter(c, String(to)); };
    if(!live.length) return go(st.all);
    if(st.mode === 'drive' && R.out[R.me]) return go(st.crash);
    if(live.length === 1 && st.mode !== 'drive'){ return go(live[0] === R.me ? st.win : st.lose); }
    const top = Math.max(...live.map(i => R.pos[i])); if(top < R.need) return;
    const lead = live.filter(i => R.pos[i] === top); if(lead.length > 1){ H.say(c, 'A tie at the line: the leaders race on.'); return; }
    return go(lead[0] === R.me ? st.win : st.lose); }
};
const RULINGS = [
  {k:'rStatue', q:'At 260 the pilgrims "readily give up a small effigy of the god", and then you "desist". Do you keep the effigy?', a:'You keep it (you may offer it to the priest at Delphi)', b:'You leave it with them'},
  {k:'rFood', q:'At 418 the wild man asks for a gift, and "some food" is offered. May you give food without having carried any?', a:'Only if you carry food (the farmer\u2019s cheese)', b:'Always: your rations will do'}
];
window.BOOKS['cr1'] = {id:'cr:1', sys:'cr', title:'Bloodfeud of Altheus', series:'The Cretan Chronicles', start:'1', kit:['mother\u2019s gem'], S, fn:FN, rulings:RULINGS,
  italic:["2", "21", "28", "41", "45", "54", "59", "61", "62", "64", "68", "73", "92", "108", "109", "110", "111", "152", "155", "158", "163", "170", "175", "182", "185", "197", "200", "204", "209", "219", "225", "236", "238", "273", "294", "297", "310", "312", "324", "325", "337", "339", "350", "361", "376", "379", "382", "392", "399", "400", "408", "416", "417", "419", "427", "441", "448", "465", "466", "476", "508", "514", "518", "531", "539", "547", "554", "561", "571", "578", "583", "585", "589", "600"], unreachable:['311', '421'],
  begin(c){ },
  test(c, t){ if(t === 'armor') return (c.arm || []).length > 0; if(t === 'rulfood') return ((c.sf.rul || {}).rFood || 'a') === 'b'; return undefined; },
  startLine:'You begin Bloodfeud of Altheus at paragraph 1.',
  pdfPage(sec, np){ const n = PG[String(sec)] || 4; return Math.min(np || 999, n); }};
})();
