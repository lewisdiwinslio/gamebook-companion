/* J. Butterfield, D. Honigmann and P. Parker, Return of the Wanderer (The Cretan Chronicles 3, 1985). Paragraphs 1 to 600.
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
  for(const k of ['win']) if(f[k]!=null) f[k] = A(f[k]); for(const k of ['retreat','surrender','atSW','atSW1','zeus','youSW']){ if(f[k] === false) delete f[k]; else if(f[k]!=null) f[k] = String(f[k]); } return f; };
const aid = (q, cost, y, n, o) => Object.assign({t:'aid', q, y:A(y), n:A(n)}, typeof cost === 'string' ? {dice:cost} : {cost}, o||{});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = (x, zeus) => ({t:'die', x, zeus:zeus != null ? String(zeus) : undefined});
const nohint = (h, s, back, why) => fn('nohint', {h, s, back:String(back), why});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const hu = {human:true};
const endu = (n, why) => fn('endu', {n, why}), intel = (n, why) => fn('intel', {n, why});
const stash = () => fn('stashAll'), mBon = (n, k) => fn('mBon', {n, k});
const dir = (q, ...o) => ch(q || 'Which way?', ...o);
const lab = {};
def(1, to(148));
def(2, die('The Symplegades snap shut their jaws.', 241));
def(3, to(52));
def(4, ch('You are shown to your bedchamber.', ['Sleep at once', 402], ['Explore the palace', 65]));
def(5, to(84));
def(6, roll('The obols in the pouch (one die, add one)', 1, [[1, 6, [fn('obolRoll')]]]), sh(1, 'your theft'), to(311));
def(7, to(189));
def(8, fn('honRestore'), fn('beastWon'), iff('beasts3', to(346), ch('Two beasts are left to face.', ['The water', 149, '!f:beast2'], ['The fire', 107, '!f:beast1'])));
def(9, ch('You are swept under again and again.', ['Invoke your patron\u2019s aid', 286], ['Do not', 123]));
def(10, to(37));
def(11, end('dead', 'Another Fire-ant crushes you in its mandibles.'));
def(12, ch('Vizhazid offers you passage.', ['Travel back to Troezen with Vizhazid', 443], ['Wait for another ship', 35]));
def(13, fn('loseStake'));
def(14, roll('Your winnings (two dice)', 2, [
  [2, 2, [hon(1, 'your good company')]],
  [3, 5, [fn('prize', {n:'copper ring'})]],
  [6, 6, [fn('prize', {n:'small piece of jade'})]],
  [7, 7, [fn('prize', {n:'small sapphire'})]],
  [8, 8, [fn('prize', {n:'amber comb'})]],
  [9, 11, [fn('prize', {n:'carved ivory toad'})]],
  [12, 12, [fn('prize', {n:'sword', w:[2, 1]})]]]), to(401));
def(15, ch('A great voice cries out in pain from a cave on the crag above.', ['Investigate: make the climb', 301], ['Turn back', 520]));
def(16, to(167));
def(17, ch('The Achaians want to play the Golden Fleece with you.', ['Dice with the Achaians', 401, 'gold>=1'], ['Refuse: you would keep your money, or have none', 404]));
def(18, to(262));
def(19, ch('A farmer on a small cart comes up behind you on the road to Troezen.', ['Ask him for a lift', 335], ['Wait for him to pass', 414]));
def(20, fight([['First man (spear)', 6, 12, hu], ['Second man (spear)', 6, 12, hu]], {surrender:69, zeus:214, atSW:541, note:'Both are Might 4, Protection 10, with spears (Might 2, Protection 2). You may not retreat.'}));
def(21, iff('carried', to(353), ch('You have not played At the Court of King Minos: choose a patron to aid you home.', ['Aphrodite, goddess of love', 76], ['Apollo, god of prophecy', 158], ['Ares, god of war', 229], ['Athena, goddess of wisdom', 268], ['Hera, queen of the gods', 413], ['Poseidon, god of the sea', 508])));
def(22, item('rope', 'beeswax'), note('The only things aboard: fish, some rope and a small pot of beeswax.'), to(168));
def(23, pat('Aphrodite', to(118), to(162)));
def(24, nohint(1, 0, 4, 'asking about Paris'));
def(25, fn('scourgeStart'), iff('f:strokes3', fight([['The scourge', 1, 99]], {first:'foe', foeOnly:true, rounds:[3, '66'], youSW:220, keepMe:['220'], noZeus:true, note:'You are stripped of your arms and armor and in effect strike yourself: the scourge is Might 1 against your own Protection. You may spend Honor on your Protection. Three strokes, by Ares\u2019 favor.'}), fight([['The scourge', 1, 99]], {first:'foe', foeOnly:true, rounds:[4, '66'], youSW:220, keepMe:['220'], noZeus:true, note:'You are stripped of your arms and armor and in effect strike yourself four times: the scourge is Might 1 against your own Protection. You may spend Honor on your Protection.'})));
def(26, to(187));
def(27, ch('Chiron the Centaur begs for help.', ['Help the Centaur', 188], ['Take the spear, since you are unarmed', 166], ['Simply leave', 80]));
def(28, iff('patron:Poseidon|god:Poseidon=F', to(109), to(169)));
def(29, to(352));
def(30, armor('breastplate', 0, 2), weapon('sword', 2, -1), hon(4, 'your victory'), to(10));
def(31, to(164));
def(32, to(242));
def(33, end('dead', 'Zeus will not save one who has died defiling the temple of another of the divine ones.'));
def(34, end('dead', 'Your heart bursts, swollen by the anger of Ares.'));
def(35, to(500));
def(36, roll('The penalty for a needless hint (one die)', 1, [[1, 3, [nohint(1, 0, 167, 'pride or despair')]], [4, 6, [nohint(0, 1, 167, 'pride or despair')]]]));
def(37, ch('You long to see Agnostes.', ['Walk around, hoping to find the palace', 67], ['Ask a passer-by', 372]));
def(38, to(538));
def(39, to(424));
def(40, god('Hephaestus', 'D'), fight([['Fire-ant', 8, 10]], {hits:[4, '83'], each:true, retreat:11, zeus:126, note:'Eight bronze Fire-ants (Might 8, Protection 10) fight one at a time, with no advantage from their numbers; each that is hit stops, and the next takes over. Hit four and you are through.'}));
def(41, fight([['Circe (stave)', 6, 22, hu]], {surrender:92, atSW1:223, dieTo:102, note:'Circe is Might 5, Protection 22 (her sorcery), with a stave (Might 1). You may not retreat: the clearing is too small.'}));
def(42, sh(1, 'denying your patron deity'), to(184));
def(43, ch('Black-robed men with cudgels stand at the end of the quay; you are too weak to run.', ['Fight them', 285], ['Wait to see what they want', 380]));
def(44, fn('beastStart', {n:3}), fight([['Corn creature', 4, 9]], {noWeapon:true, noArmor:true, dieTo:68, win:[to(8)], note:'Beast number 3. You are unarmed and without armor. You may not retreat or surrender.'}));
def(45, to(440));
def(46, ch('Ares orders you to purge yourself.', ['Make for land to reprovision', 131], ['Strike out for the temple of Ares at Olbia', 182], ['Make for Circe\u2019s island, further up the Italian coast', 51]));
def(47, fight([['Trojan guard (spear, shield)', 6, 17, hu]], {surrender:71, zeus:225, retreat:324, atSW1:421, note:'He is Might 5, Protection 12, with a spear (Might 2) and a full-length shield (Might \u22121, Protection 5).'}));
def(48, ch('Twenty or more close in from both sides.', ['Pray to your patron', 343], ['Do not', 164]));
def(49, fn('loseStake'));
def(50, to(195));
def(51, pat('Hera', to(54), iff('god:Hera=D', to(185), to(165))));
def(52, to(101));
def(53, to(143));
def(54, item('moly root'), to(461));
def(55, ch('The bearded men beg for their lives.', ['Slaughter these enemies of the gods', 521], ['Respect the traditions of your ancestors', 30]));
def(56, to(236));
def(57, wound(1, 'your opponent strikes while you are held back'), fight([['Nubian champion (spear)', 6, 12, hu]], {carry:true, weaponOnly:{n:'spear', m:2, p:0}, noArmor:true, keepMe:['331'], noStrip:true, surrender:331, atSW1:133, zeus:566, note:'You must go on with the fight.'}));
def(58, to(252));
def(59, ch('Markos bets his gold ring against your jade: which hands hold them?', ['Both under the left hand', 233], ['Both under the right hand', 427], ['The ring in the right, the jade in the left', 584], ['The jade in the right, the ring in the left', 377]));
def(60, hon(-1, 'your humiliation among the oranges'), to(3));
def(61, to(215));
def(62, nohint(1, 0, 42, 'seeking the mysteries of Demeter'));
def(63, to(380));
def(64, to(140));
def(65, ch('There are parchments on a table.', ['Investigate them', 142], ['Return to your room to sleep', 402]));
def(66, fn('scourgeEnd'), to(344));
def(67, sh(1, 'losing your way'), to(372));
def(68, fn('beastLost'), fn('heal'), god('Demeter', 'D'), to(3));
def(69, sh(2, 'surrendering'), to(110));
def(70, nohint(1, 1, 195, 'shipwreck as a way to travel'));
def(71, sh(1, 'being defeated in the land of the Trojans'), to(160));
def(72, aid('Pray to your patron for aid? It costs 1\u20136 Honor (roll a die).', '1d6', 221, 2));
def(73, iff('patron:Poseidon|god:Poseidon=F', to(385), to(9)));
def(74, to(348));
def(75, ch('The birdman drops a silver knife.', ['Try to reach the knife', 300], ['Try to trip him over', 139]));
def(76, fn('sheet', {patron:'Aphrodite', hon:18, sh:8, weap:[['sword', 3, 0]], arm:[['shield', 0, 2]], inv:['Queen Antiope\u2019s amulet'], gods:{Hera:'D', Athena:'F', Hecate:'D'}}), to(217));
def(77, ch('Barren heathland stretches away; a clump of trees lies far off to your right.', ['Move on along the path', 416], ['Head off towards the trees', 553]));
def(78, ch('The king has you left alone in a bare hut.', ['Try to escape', 536], ['Await further developments', 339]));
def(79, ch('The cart hurtles down the steep road.', ['Help the farmer regain control', 524], ['Push him out while he is distracted', 430], ['Jump out', 216]));
def(80, sh(2, 'abandoning the wounded Centaur'), to(189));
def(81, ch('The guard motions for you to follow him.', ['Go with him', 160], ['Refuse', 362]));
def(82, to(106));
def(83, hon(6, 'your victory over the Fire-ants'), to(10));
def(84, ch('You reach the harbor.', ['Try to steal a fisherman\u2019s raft', 22], ['Seek passage on a merchant ship to the mainland', 540]));
def(85, iff('has:lionskin', to(277), to(531)));
def(86, sh(1, 'futile and unheroic persistence'), to(207));
def(87, nohint(1, 0, 372, 'showing your fear of dogs'));
def(88, pat('Aphrodite', to(118), to(162)));
def(89, to(380));

def(90, end('dead', 'Zeus will not interfere in the rites of the love goddess: you die unavenged.'));
def(91, to(440));
def(92, end('dead', 'Circe forces her deadly draught down your throat.'));
def(93, to(144));
def(94, flag('torch94'), ch('The sailor drops his torch and falls to his knees; you take the torch.', ['Spare him, now he has surrendered', 426], ['Kill him', 509]));
def(95, to(476));
def(96, fight([['First villager (sword)', 7, 12, hu], ['Second villager (sword)', 7, 12, hu]], {carry:true, surrender:299, surrRaw:true, zeus:578, win:[to(458)], note:'They will not surrender: fight on until both are dead.'}));
def(97, nohint(0, 1, 77, 'standing undecided in the baking sun'));
def(98, fight([['Old man', 6, 12, hu]], {carry:true, retreat:453, zeus:557, atSW1:474, keepMe:['474'], note:'He will not accept your surrender, and has found new strength: Might 6, Protection 12.'}));
def(99, ch('A man in a bird-mask comes in; his legs end in talons.', ['Attack him', 75], ['Pretend to be unconscious', 295]));
def(100, die('You tumble down the mountainside.', 7));
def(101, to(2));
def(102, end('dead', 'Circe turns you into one of her swine.'));
def(103, ch('Agnostes is dead. You must seek the advice of the divine ones.', ['Look for the Sibylline oracle near Troy', 407], ['Go to the temple of Athena by the gates', 28]));
def(104, to(4));
def(105, fn('loseAll'), ch('You have lost all your arms, armor and possessions.', ['Wait here and hope to signal a passing ship', 340], ['Make your way up the mountain to look for help', 15]));
def(106, {t:'fleece'});
def(107, fn('beastStart', {n:1}), fight([['Flame-man', 6, 13]], {noWeapon:true, noArmor:true, dieTo:68, win:[to(209)], note:'Beast number 1. You may neither retreat nor surrender.'}));
def(108, fight([['First old man (spear, breastplate)', 5, 12, hu], ['Second old man (spear, breastplate)', 5, 12, hu]], {atSW:482, surrender:373, retreat:18, zeus:33, note:'Both are Might 3, Protection 10, with spears (Might 2) and breastplates (Protection 2).'}));
def(109, to(169));
def(110, ch('The chief gestures to you with a clenched fist.', ['Make a clenched-fist gesture', 363], ['A sunburst gesture, fingers spread', 145], ['A flat-palm gesture', 556]));
def(111, iff('f:lashed', to(88), to(23)));
def(112, armor('rusty helmet', 0, 1, 'helmet'), to(37));
def(113, ch('The king hands you the ornate spear; an enormous warrior steps into the ring.', ['Fight', 171], ['Decline: hand the spear back to the king', 468]));
def(114, nohint(0, 1, 94, 'being distracted from your higher purpose'));
def(115, fight([['First warrior (spear)', 6, 11, hu], ['Second warrior (spear)', 6, 11, hu], ['Third warrior (spear)', 6, 11, hu], ['Fourth warrior (spear)', 6, 11, hu]], {carry:true, surrender:424, zeus:269, win:[to(386)], note:'The Nubians will not surrender: fight on.'}));
def(116, item('knife'), sh(1, 'your murderous act'), to(598));
def(117, to(252));
def(118, to(46));
def(119, ch('A large crate blocks your path in the dark hold.', ['Go round to the left', 526], ['Go round to the right', 398]));
def(120, fn('dropPlaques'), item('golden ear of corn', 'dove'), god('Demeter', 'F'), hon(3, 'saving the folk of Scione from starvation'), to(3));
def(121, iff('has:dove', to(375), to(2)));
def(122, sh(2, 'your humiliation'), to(3));
def(123, end('dead', 'Zeus will not save those who offend against his brother Poseidon.'));
def(124, to(4));
def(125, end('dead', 'The last stroke of the scourge ends your life and your guilt.'));
def(126, end('dead', 'Zeus has no business in the sacred places of other gods.'));
def(127, ch('Circe will keep your crew; you get purged, if you drink her potion.', ['Agree, and return with her to the house', 140], ['Attack her', 41]));
def(128, iff('god:Poseidon=D', to(342), to(132)));
def(129, die('The priest\u2019s dagger takes your life.', 90));
def(130, to(186));
def(131, ch('A group of natives stands on the beach.', ['Approach them, trying to be friendly', 31], ['Run away in the opposite direction', 48]));
def(132, ch('The man offers you one of the fruits.', ['Accept and eat it', 53], ['Refuse', 143]));
def(133, ch('The champion lies before you.', ['Kill him', 273], ['Spare him', 593]));
def(134, iff('f:sw134', to(309), to(577)));
def(135, fn('dropWeapon', {n:'billhook'}), to(175));
def(136, to(193));
def(137, ch('The friendly captain will take you across the Nile.', ['Wait for a boat travelling the length of the river', 589], ['Cross', 446]));
def(138, ch('The king hands you the ornate spear; one of the biggest warriors steps into the ring.', ['Fight', 171], ['Decline: hand the spear back to the king', 468]));
def(139, fn('loseAll'), item('knife'), ch('Cyron the merchant is dead.', ['Escape as quickly as you can', 505], ['Look about outside', 456]));
def(140, end('dead', 'You are turned into one of Circe\u2019s swine.'));

def(141, ch('The Phthians are angry; Markos offers to play you himself, by Phoenician rules.', ['Accept', 106], ['Refuse', 502]));
def(142, sh(1, 'prying into Agnostes\u2019 letters'), god('Eris', 'D'), to(245));
def(143, to(202));
def(144, sh(1, 'Chiron\u2019s death'), ch('Chiron is dead.', ['Leave with Chiron\u2019s spear (Might 2)', [weapon('Chiron\u2019s spear', 2, 0), to(520)]], ['Leave unarmed', 189]));
def(145, weapon('jade knife', 1, 0), hon(1), to(214));
def(146, sh(2, 'your cowardice'), to(214));
def(147, iff('has:moly root', to(423), to(127)));
def(148, end('dead', 'The Furies drive you over the cliff: not even Zeus will save those who destroy themselves.'));
def(149, fn('beastStart', {n:2}), fight([['Water-man', 5, 11]], {noWeapon:true, noArmor:true, dieTo:68, win:[to(558)], note:'Beast number 2. You may neither retreat nor surrender.'}));
def(150, sh(1), to(186));
def(151, fn('dropArmor', {n:'rusty helmet'}), to(160));
def(152, to(330));
def(153, ch('The Nubians are at the falls.', ['Stay on board and meet the Nubians', 490], ['Jump over the side into the water below the fall', 595]));
def(154, end('dead', 'Your life ends, as neatly as a candle pinched out.'));
def(155, end('dead', 'You never revive under the sun: Zeus will not save those who bring death upon themselves.'));
def(156, fight([['Mutineer (torch)', 6, 10, hu]], {carry:true, surrender:249, surrRaw:true, atSW1:94, note:'Zeus heals you; the fight goes on.'}));
def(157, ch('A little building has an ear of corn on its door.', ['Push through and try to get in', 560], ['Stay, and risk being carried on', 322]));
def(158, fn('sheet', {patron:'Apollo', hon:20, sh:7, weap:[['axe', 5, 3]], arm:[['breastplate', 0, 2]], gods:{Hera:'D', Furies:'D', Athena:'F'}, nohint:true}), to(354));
def(159, ch('The talons are cast in iron and strapped on.', ['Escape now', 505], ['Explore outside', 522]));
def(160, to(124));
def(161, fn('loseStake'));
def(162, end('dead', 'The Sirens\u2019 talons tear into your limbs.'));
def(163, to(73));
def(164, end('dead', 'The natives roast you over their fire.'));
def(165, item('moly root'), to(461));
def(166, weapon('Chiron\u2019s spear', 2, 0), god('Asclepius', 'D'), fn('curse166'), to(189));
def(167, ch('A rotting harbor.', ['Ask one of these folk for aid', 43], ['Look for a more prosperous part of the harbor', 89]));
def(168, to(303));
def(169, iff('shEven', to(130), to(16)));
def(170, ch('The bush has flowers of several kinds.', ['Pick those with two petals', 144], ['Four petals', 205], ['Six petals', 93]));
def(171, fight([['Nubian champion (spear)', 6, 12, hu]], {keepMe:['331', '57'], noStrip:true, retreat:57, surrender:331, atSW1:133, zeus:566, weaponOnly:{n:'spear', m:2, p:0}, noArmor:true, note:'He is Might 4, Protection 12. You both have spears (Might 2) and no armor.'}));
def(172, to(519));
def(173, to(544));
def(174, to(239));
def(175, ch('Far off, a high waterspout.', ['Swim towards it', 410], ['Swim away', 255]));
def(176, sh(1, 'having no obol for Charon'), to(395));
def(177, end('dead', 'The vultures get you after all.'));
def(178, fight([['First man (dagger)', 4, 10, hu], ['Second man (dagger)', 4, 10, hu]], {retreat:511, surrender:308, atSW:415, zeus:173, note:'Each is Might 3, Protection 10, with a dagger (Might 1).'}));
def(179, to(551));
def(180, sh(1, 'breaking your host\u2019s furniture'), to(124));
def(181, to(362));
def(182, to(290));
def(183, to(405));
def(184, ch('You must complete the rite of corn, water and flame.', ['The corn first', 44], ['The water', 149], ['The fire', 107]));
def(185, aid('Spend 1\u20136 Honor (roll a die) for Hera\u2019s help, since you have angered her?', '1d6', 165, 461));

def(186, to(306));
def(187, ch('A guard bars the door with his spear.', ['Say your name is Altheus', 81], ['Mention Agnostes\u2019 name', 460], ['Offer him something to let you in', 305], ['Charge past him', 47]));
def(188, ch('Chiron needs the flowers of a bush higher up.', ['Follow the Centaur\u2019s instructions', 170], ['Leave now', 80]));
def(189, ch('A small pouch lies discarded by the path.', ['Investigate', 6], ['Leave well alone', 311]));
def(190, to(591));
def(191, to(327));
def(192, iff('zeus', to(497), to(291)));
def(193, ch('A city official sits down beside you: \u201cA stranger?\u201d', ['Tell him of your encounter with the birdmen', 495], ['Do not', 545]));
def(194, nohint(0, 1, 174, 'doubting a plain gold ring'));
def(195, ch('You must find materials for a new craft.', ['Go inland', 39], ['Search the shore', 533]));
def(196, iff('gold>=1', [fn('obol', {n:-1}), fn('shUndo', {n:1, why:'you have an obol for Charon after all'}), to(270)], [hon(-1, 'having no obol for Charon'), to(395)]));
def(197, ch('An opening leads off the tunnel to the left.', ['Continue straight', 535], ['Turn left', 567]));
def(198, to(279));
def(199, ch('The cart races down the hill without a driver.', ['Stay with the cart and try to regain control', 494], ['Jump out now', 356], ['Try to cut the cart free from the horse', 445]));
def(200, fn('dropPlaques'), hon(-3, 'the failed rite'), fn('demeterDown'), to(3));
def(201, fn('loseWeapons'), to(550));
def(202, ch('Markos offers you a lotus fruit.', ['Accept it', 266], ['Refuse it', 183]));
def(203, sh(1, 'fleeing the brigands'), to(10));
def(204, iff('gameWon', to(400), to(45)));
def(205, item('white flower'), note('The white flower: chew its petals at the start of a combat, giving up your first strike, and it takes three hits to move you from Seriously Wounded to Dead. Once only.'), to(189));
def(206, to(132));
def(207, fn('loseArms'), sh(1, 'leaving your arms on the beach'), to(344));
def(208, to(440));
def(209, fn('honRestore'), fn('beastWon'), iff('beasts3', to(346), ch('Two beasts are left to face.', ['The corn', 44, '!f:beast3'], ['The water', 149, '!f:beast2'])));
def(210, to(579));
def(211, ch('A sleek leopard ploughs through the grass towards you.', ['Sit motionless', 512], ['Run', 390], ['Prepare to fight it', 472]));
def(212, end('dead', 'The birdmen catch you in their net.'));
def(213, fight([['First man (knife)', 5, 11, hu], ['Second man (knife)', 5, 11, hu], ['Third man (knife)', 5, 11, hu]], {retreat:568, surrender:555, zeus:391, atSW:462, note:'Each is Might 4, Protection 11, with a knife (Might 1).'}));
def(214, to(50));
def(215, fn('intelHon'), to(449));
def(216, item('knife'), to(259));
def(217, item('vial of perfume'), to(252));
def(218, iff('rul:rOther=a', hon(1, 'your victory')), ch('The bearded matelot surrenders.', ['Spare him', 366], ['Kill him', 509]));
def(219, to(537));
def(220, iff('f:strokes3', fight([['The scourge', 1, 99]], {carry:true, first:'foe', foeOnly:true, rounds:[3, '66'], zeus:382, dieNoZeus:125, note:'Ares fills you with fury: you still roll two dice, though Seriously Wounded. Three strokes in all, as a client of Ares.'}),
  fight([['The scourge', 1, 99]], {carry:true, first:'foe', foeOnly:true, rounds:[4, '66'], zeus:382, dieNoZeus:125, note:'Ares fills you with fury: you still roll two dice, though Seriously Wounded. Four strokes in all.'})));
def(221, sh(1, 'failing to witness so great a feat'), to(112));
def(222, sh(1, 'your disgusting demeanor'), to(345));
def(223, to(41));
def(224, ch('Three men in blackened tunics hold you: pour their bucket on the fire?', ['Do as they say', 40], ['Refuse', 381]));
def(225, to(160));
def(226, ch('The horsemen turn downstream along the great river.', ['Stay with them', 95], ['Try to go by boat', 137]));
def(227, ch('An orange hits you, flung from a pile nearby.', ['Ignore the affront', 122], ['Throw the orange back', 281], ['Charge at the pile to catch the culprit', 60]));
def(228, to(389));

def(229, fn('sheet', {patron:'Ares', hon:25, sh:14, weap:[['axe', 5, -3]], arm:[['shield', -1, 3]], inv:['corn-ear brooch'], gods:{Hera:'D', Poseidon:'F', Dionysus:'F', Apollo:'F'}}), to(532));
def(230, to(351));
def(231, end('dead', 'The red-hot knife drives you over a precipice.'));
def(232, fight([['Crocodile', 4, 13]], {weaponOnly:{n:'knife', m:1, p:0}, noArmor:true, zeus:574, win:[to(527)], note:'You are in the water with the knife (Might 1).'}));
def(233, item('gold ring'), roll('Look at the gold ring (one die)', 1, [[1, 1, [to(569)]], [2, 3, [to(174)]], [4, 6, [to(475)]]]));
def(234, fight([['Mountain lion', 6, 13]], {first:'foe', zeus:590, win:[to(298)]}));
def(235, sh(2, 'forcing the gods to remind you of your destiny'), to(530));
def(236, ch('Night is falling in Thebes of Egypt.', ['Announce yourself at the pharaoh\u2019s palace, as rightful king of Athens', 374], ['Seek sanctuary at the temple of Ammon', 464], ['Search for a tavern', 552]));
def(237, ch('The men advance on you.', ['Wait', 299], ['Run away', 316]));
def(238, to(228));
def(239, iff('sh<25', to(388), to(418)));
def(240, ch('Markos invites you to join them.', ['Accept', 246], ['Refuse, and look for better company', 459]));
def(241, end('dead', 'Zeus has no time to piece together your shattered body.'));
def(242, to(480));
def(243, fn('lossRoll'));
def(244, hon(-1, 'praying to your patron'), to(10));
def(245, to(435));
def(246, to(12));
def(247, hon(1), to(3));
def(248, to(279));
def(249, end('dead', 'The mutineer kicks you senseless and throws you into the sea.'));
def(250, to(254));
def(251, fight([['Black panther', 5, 13]], {carry:true, keepMe:true, first:'foe', zeus:557, hits:[1, '450'], note:'Your wounds remain unhealed, and it has first strike.'}));
def(252, to(361));
def(253, end('dead', 'Charon\u2019s pole: the punishment for those who do not pay the ferryman.'));
def(254, to(422));
def(255, to(538));
def(256, ch('A bearded old man lies among the seals.', ['Talk to him', 453], ['Seize him', 542], ['Attack him', 510]));
def(257, iff('patron:Aphrodite|god:Aphrodite=F', to(349), iff('god:Aphrodite=D', to(371), to(549))));
def(258, to(279));
def(259, to(545));
def(260, nohint(1, 1, 240, 'doubting the god of cheats'));
def(261, hon(5, 'defeating the monster'), to(302));
def(262, to(184));
def(263, flag('lashed'), to(480));
def(264, nohint(0, 1, 244, 'presumption'));
def(265, fight([['Fire-ant', 8, 10]], {hits:[4, '83'], each:true, retreat:11, zeus:126, note:'Eight bronze Fire-ants (Might 8, Protection 10) fight one at a time, with no advantage from their numbers; each that is hit stops, and the next takes over. Hit four and you are through.'}));
def(266, end('dead', 'You are lost to the lotus: Shame 0, Honor 0, and none of it matters any more.'));
def(267, hon(-1, 'begging an obol'), to(17));
def(268, fn('sheet', {patron:'Athena', hon:25, sh:10, weap:[['sword', 3, 0]], arm:[['breastplate', 0, 2]], inv:['corn-ear brooch'], gods:{Asclepius:'F', Demeter:'F', Hera:'F', Furies:'D'}}), to(58));
def(269, to(424));
def(270, to(437));
def(271, iff('patron:Athena|god:Athena=F', to(588), to(329)));
def(272, nohint(0, 1, 361, 'fearing a summer squall'));

def(273, sh(2, 'killing an opponent after he had surrendered'), to(152));
def(274, ch('Four horsemen ride past at dawn.', ['Call out to them', 504], ['Wait for another boat', 411]));
def(275, to(19));
def(276, to(190));
def(277, hon(2, 'inspiring fear in Cerberus'), dir(null, ['Left', 419], ['Right', 447], ['Straight on', 561]));
def(278, sh(2, 'causing such distress to your brother'), to(455));
def(279, to(513));
def(280, ch('Circe tells you to leave her island.', ['Demand that your friends be turned back into men', 86], ['Leave on your raft at once', 207]));
def(281, to(3));
def(282, end('dead', 'Poseidon hurls the jagged mast at your breast.'));
def(283, hon(3, 'doing a divine duty against defilers'), fight([['First man (shortsword, breastplate)', 7, 10, hu], ['Second man (shortsword, breastplate)', 7, 10, hu], ['Third man (shortsword, breastplate)', 7, 10, hu]], {carry:true, weaponOnly:{n:'burning stick', m:3, p:0}, retreat:203, atSW:55, note:'Zeus has given you life again; the fight goes on.'}));
def(284, ch('You slip!', ['Spend 1 Honor and catch yourself', [hon(-1, 'catching yourself'), to(27)], 'hon>=1'], ['Fall', 100]));
def(285, hon(1, 'an idea worthy of a hero'), to(380));
def(286, aid('Spend 1\u20136 Honor (roll a die) for your patron\u2019s aid?', '1d6', 332, 123));
def(287, to(20));
def(288, to(56));
def(289, end('dead', 'The birdmen\u2019s leader snaps your neck.'));
def(290, ch('Hiatokon hands you a scourge: \u201cBeat yourself.\u201d', ['Refuse', 34], ['Take the scourge and do as he says', 341]));
def(291, end('dead', 'A thunderbolt from Olympus: the gods have found you wanting.'));
def(292, hon(7, 'defeating the hound of Tartarus'), dir(null, ['Straight on', 561], ['Right', 447], ['Left', 419]));
def(293, to(190));
def(294, ch('A bush bears red berries and white.', ['Eat the red berries', 559], ['The white berries', 379], ['Some of both', 439]));
def(295, ch('About twenty men in bird-masks; your bonds are cut.', ['Try to escape now', 528], ['Bide your time', 436]));
def(296, to(548));
def(297, hon(7, 'holding Proteus through his transformations'), to(572));
def(298, to(546));
def(299, fn('loseArms'), sh(2, 'this humiliating experience'), to(316));
def(300, end('dead', 'The birdman tears your head from your shoulders: Zeus cannot save you here.'));
def(301, roll('The climb (one die)', 1, [[1, 3, [to(284)]], [4, 6, [to(27)]]]));
def(302, to(275));
def(303, ch('You seem to hear maidens singing sweetly.', ['Investigate', 242], ['Tell your companions to row on', 32]));
def(304, fn('loseStake'));
def(305, ch('What do you offer the guard?', ['A carved ivory toad', 364, 'has:carved ivory toad'], ['A green horsehair plume', 383, 'has:green horsehair plume'], ['A shortsword', 181, 'shortsword'], ['A helmet', 151, 'helmet'], ['Nothing (you have none of these, or will not offer them)', 580]));
def(306, pat('Hera', to(463), to(29)));
def(307, ch('The king grows angry.', ['Fall at his feet in supplication', 138], ['Try sign language', 78]));
def(308, die('Both men drive their daggers into your chest.', 173));
def(309, to(190));
def(310, fight([['Snake', 3, 14]], {first:'foe', keepMe:true, zeus:557, hits:[1, '251'], note:'Proteus has become a snake. It strikes first, with two dice, since it is Healthy. Your wounds from the lion remain unhealed.'}));
def(311, ch('The surly boatman wants an obol for the ferry to Phthia.', ['Pay the obol', [fn('obol', {n:-1}), to(17)], 'gold>=1'], ['Wait for another boat', 267]));
def(312, weapon('billhook', 3, -1, {wield:true}), roll('How many of the twelve Athenians are with you (two dice; +1 for every 5 Honor you spend first)', 2, [[0, 6, [to(135)]], [7, 10, [to(515)]], [11, 99, [to(406)]]], {addSpend:'five', k:'mutRoll'}));
def(313, end('dead', 'The lion sinks its teeth into your neck: Zeus will not help those who forsake their homeland.'));
def(314, to(525));
def(315, nohint(1, 0, 295, 'lying motionless too long'));
def(316, to(235));
def(317, sh(2, 'ignoring the commands of Zeus'), to(232));
def(318, item('lionskin'), to(546));
def(319, to(530));
def(320, to(103));
def(321, ch('Two warriors seize you by the arms.', ['Struggle free', 287], ['Go along with them', 110]));

def(322, to(262));
def(323, iff(['has:beeswax', 'has:rope'], to(263), to(303)));
def(324, hon(-1, 'spat on by a Trojan guard'), to(160));
def(325, ch('The River Styx: a ferry of stitched leather works from bank to bank.', ['Make your way to the ferry', 176], ['Wander on this bank for a while', 575]));
def(326, flag('strokes3'), to(25));
def(327, to(226));
def(328, ch('A shade pounds two pebbles while a gaunt man whips him.', ['Approach them', 431], ['Observe from afar', 543]));
def(329, to(256));
def(330, fight([['Bush warrior (short spear)', 7, 11, hu]], {weaponOnly:{n:'long-shafted spear', m:2, p:0}, swFlag:'sw134', zeus:309, win:[to(134)], note:'He is Might 6, Protection 11, with a short spear (Might 1). You have a long-shafted spear (Might 2). You cannot retreat or surrender.'}));
def(331, fight([['Mountain lion', 6, 12]], {keepMe:true, zeus:477, win:[to(565)], note:'You fight the lion with your wounds from the first combat unhealed.'}));
def(332, ch('You hear shouts in your own language.', ['Go to investigate', 240], ['Lie where you are and rest', 500]));
def(333, to(106));
def(334, to(408));
def(335, ch('The farmer lashes your face with his whip and drives on.', ['Run after him and attack him', 529], ['Continue on your way', 414]));
def(336, die('The white berries poison you.', 557));
def(337, to(278));
def(338, end('dead', 'A birdman sentry breaks your neck.'));
def(339, to(465));
def(340, sh(1, 'throwing a stone at a tree'), to(15));
def(341, pat('Ares', to(326), to(25)));
def(342, aid('Spend 1\u20136 Honor (roll a die) to make Poseidon Neutral towards you again?', '1d6', [god('Poseidon', 'N'), to(206)], 132, {noCost:0, noLabel:'Do not'}));
def(343, to(164));
def(344, to(128));
def(345, to(405));
def(346, ch('Drop two of the three plaques, and keep one.', ['Drop the water and corn', 200], ['Drop the water and flame', 120], ['Drop the flame and corn', 466]));
def(347, hon(-1, 'falling off the pony'), to(226));
def(348, to(119));
def(349, ch('The leader offers you a goblet of ruby-colored wine.', ['Drink with him', 487], ['Decline', 319]));
def(350, sh(1, 'leaving the boat to be burned'), to(256));
def(351, pat('Poseidon', to(254), to(586)));
def(352, item('rope', 'beeswax'), to(168));
def(353, fn('carryIn'), iff('god:Poseidon=D', roll('Is Poseidon still angry? (one die)', 1, [[1, 2, []], [3, 5, [god('Poseidon', 'N')]], [6, 6, [god('Poseidon', 'F')]]])),
  pat('Aphrodite', to(217), pat('Apollo', to(354), pat('Ares', to(532), pat('Athena', to(58), pat('Hera', to(486), to(117)))))));
def(354, to(252));
def(355, to(547));
def(356, item('broken knife'), to(259));
def(357, to(455));
def(358, flag('ate'), to(85));
def(359, nohint(0, 1, 339, 'delving into such mysteries'));
def(360, aid('Spend 1\u20136 Honor (roll a die) and swim to shore?', '1d6', 320, 282, {noCost:0, noLabel:'Face the wrath of Poseidon'}));
def(361, ch('The sailors seize you: they would sacrifice you to the gods.', ['Submit', 175], ['Fight', 312]));
def(362, fight([['Trojan guard (spear, shield)', 6, 16, hu]], {surrender:71, zeus:225, retreat:324, atSW1:421, note:'He is Might 5, Protection 12, with a spear (Might 2) and a full-length shield (Might \u22121, Protection 4).'}));
def(363, end('dead', 'Sacrilege: a rain of spears.'));
def(364, drop('carved ivory toad'), fn('obol', {n:1}), to(104));
def(365, to(384));
def(366, end('dead', 'The mutineer sinks the billhook into your head: Zeus will not save the wilfully naive.'));
def(367, to(576));

def(368, fight([['Chief mutineer (billhook)', 7, 10, hu]], {weaponOnly:{n:'torch', m:2, p:0}, surrender:249, zeus:425, atSW1:218, note:'He is Might 4, Protection 11, with the billhook (Might 3, Protection \u22121). All you have is a torch (Might 2, Protection 0).'}));
def(369, item('small piece of jade'), to(506));
def(370, nohint(0, 1, 350, 'cursing the gods'));
def(371, to(299));
def(372, ch('Whom do you ask the way?', ['A woman carrying an urn of flour on her head', 26], ['A guard with a spear and a full-length shield', 187]));
def(373, sh(2, 'surrendering to the old men'), fight([['First old man (spear, breastplate)', 5, 12, hu], ['Second old man (spear, breastplate)', 5, 12, hu]], {carry:true, atSW:482, retreat:18, zeus:33, note:'They will show no mercy: the combat goes on.'}));
def(374, iff('hon>50', to(334), to(392)));
def(375, drop('dove'), to(112));
def(376, ch('Two dark-skinned warriors with spears come towards you.', ['Shout for help', 444], ['Hide, in case they are hostile', 177]));
def(377, drop('small piece of jade'), to(239));
def(378, end('dead', 'The farmer\u2019s fist sends you off the cart to your death.'));
def(379, die('The white berries poison you.', 557));
def(380, to(201));
def(381, fight([['First man (shortsword, breastplate)', 7, 10, hu], ['Second man (shortsword, breastplate)', 7, 10, hu], ['Third man (shortsword, breastplate)', 7, 10, hu]], {weaponOnly:{n:'burning stick', m:3, p:0}, retreat:203, zeus:283, atSW:55, note:'Each is Might 5, Protection 9, with a shortsword (Might 2, Protection \u22121) and a breastplate (Protection 2). You fight with a burning stick from the hearth (Might 3). You may not surrender.'}));
def(382, to(125));
def(383, fight([['Trojan guard (spear, shield)', 6, 17, hu]], {first:'foe', surrender:71, zeus:225, retreat:324, atSW1:421, note:'He is Might 5, Protection 12, with a spear (Might 2) and a full-length shield (Might \u22121, Protection 5). He strikes first.'}));
def(384, iff('god:Hephaestus=D', to(265), to(224)));
def(385, to(105));
def(386, hon(10, 'killing the men'), weapon('spear', 2, 0), to(39));
def(387, nohint(0, 2, 316, 'fearing to talk to the villagers'));
def(388, to(302));
def(389, to(38));
def(390, die('The leopard brings you down.', 293));
def(391, to(588));
def(392, to(464));
def(393, item('leopardskin'), to(507));
def(394, to(289));
def(395, ch('Markos offers an obol for your sword, and a pomegranate.', ['Agree', 493, 'sword'], ['Try to find some other way across the Styx', 582]));
def(396, nohint(1, 0, 376, 'being aware of your plight'));
def(397, hon(-1, 'retreating'), sh(1, 'retreating'), fn('heal'), to(316));
def(398, fight([['Mutineer (torch)', 6, 10, hu]], {noWeapon:true, noArmor:true, youWd:1, surrender:249, zeus:156, atSW1:94, note:'The mutineer burst out of the crate with a torch (Might 2); he is Might 4, Protection 10. You are unarmed and already Wounded.'}));
def(399, ch('The Illyrian hands you a goblet of wine.', ['Accept', 487], ['Decline', 319]));
def(400, ch('Markos offers to play you himself, by Phoenician rules.', ['Accept', 106], ['Refuse', 502]));
def(401, {t:'golden'});
def(402, hon(1, 'a sweet night\u2019s sleep'), to(245));
def(403, nohint(0, 1, 383, 'offering an Achaian plume to a Trojan'));
def(404, sh(1, 'refusing the Achaians'), to(440));
def(405, ch('Two painted tribesmen menace you with crude spears.', ['Run away', 146], ['Try to negotiate', 321], ['Attack them', 20]));
def(406, to(228));
def(407, to(28));
def(408, item('jewelled bracelet', 'small piece of jade'), to(506));
def(409, to(61));
def(410, end('dead', 'The whale snaps you in two.'));
def(411, sh(1), to(210));
def(412, sh(1, 'losing your way'), to(464));
def(413, fn('sheet', {patron:'Hera', hon:22, sh:11, weap:[['sword', 3, 0]], arm:[['breastplate', 0, 2]], inv:['Queen Antiope\u2019s jewelled brooch'], gods:{Asclepius:'D', Poseidon:'D', Athena:'F', Dionysus:'F', Hephaestus:'D'}, zeusExtra:1}), to(486));
def(414, to(99));

def(415, hon(3), ch('The men drop their daggers and run.', ['Take the daggers', [weapon('dagger', 1, 0), weapon('dagger', 1, 0), to(544)]], ['Leave them', 544]));
def(416, ch('A deserted village of straw huts; fishermen haul their boat up the beach.', ['Talk to them', 314], ['Hide in one of the huts', 563]));
def(417, to(279));
def(418, fight([['Scylla', 7, 14]], {zeus:479, atSW1:261}));
def(419, dir(null, ['Left', 447], ['Right', 328], ['Straight on', 561]));
def(420, to(440));
def(421, weapon('spear', 2, 0), hon(2, 'sparing the guard'), to(4));
def(422, weapon('sword', 2, 0), armor('breastplate', 0, 2), to(514));
def(423, ch('Circe offers you a second, stronger draught.', ['Accept, and drink again', 64], ['Refuse, fearing the root has lost its power', 280]));
def(424, fn('loseArms'), to(307));
def(425, fight([['Chief mutineer (billhook)', 7, 10, hu]], {weaponOnly:{n:'torch', m:2, p:0}, carry:true, surrender:249, atSW1:218, surrRaw:true, note:'Zeus revives you and heals your wounds: you go on fighting Healthy.'}));
def(426, end('dead', 'The mutineer burns you to death with the torch.'));
def(427, drop('small piece of jade'), to(239));
def(428, to(193));
def(429, nohint(1, 1, 61, 'doubting the color of the sails'));
def(430, sh(2, 'pushing the farmer out'), to(199));
def(431, to(296));
def(432, to(600));
def(433, to(325));
def(434, nohint(1, 0, 99, 'failing to see your assailants'));
def(435, {t:'boat'});
def(436, end('dead', 'The chief birdman sinks his teeth into your neck.'));
def(437, item('pomegranate'), to(358));
def(438, end('dead', 'You ate in the underworld, and may never leave.'));
def(439, die('The berries are poison.', 557));
def(440, fn('loseObols'), item('green horsehair plume'), to(365));
def(441, nohint(0, 4, 469, 'your treatment of Agnostes'));
def(442, sh(1, 'your thoughtlessness'), to(176));
def(443, ch('The small harbor of Scione.', ['Stay at the quayside', 227], ['Investigate the town', 157]));
def(444, to(190));
def(445, die('The cart rolls over on you.', 356));
def(446, to(579));
def(447, ch('Sisyphus\u2019 boulder slips away again.', ['Help him: the boulder weighs nothing to you', 597], ['Press on over the crest of the hill', 328]));
def(448, hon(1, 'your divine audience'), to(428));
def(449, to(163));
def(450, fight([['Wild boar', 4, 10]], {first:'foe', keepMe:true, zeus:557, hits:[1, '297'], note:'Proteus has become a wild boar. Your wounds are unhealed, and it strikes first with two dice.'}));
def(451, nohint(0, 0, 431, ''));
def(452, sh(1, 'slinking about like a jackal'), ch('Three fishermen rush at you with small knives.', ['Attack them', 213], ['Try to flee', 568]));
def(453, ch('The old man flies off as an eagle; the seals flounder towards the sea.', ['Attack a seal for food', 596], ['Let them escape', 336]));
def(454, {t:'cartfight'});
def(455, to(59));
def(456, to(289));
def(457, drop('pomegranate'), to(85));
def(458, hon(6, 'defeating your opponents'), to(530));

def(459, hon(-1, 'a night up a tree'), to(12));
def(460, to(4));
def(461, to(469));
def(462, hon(4, 'defeating the fishermen'), to(350));
def(463, to(352));
def(464, to(232));
def(465, ch('The king offers you life as one of his warriors, or as one of his servants.', ['Fight for the Nubians', 330], ['Become a servant', 276], ['Refuse, and threaten to cast another spell', 516]));
def(466, fn('dropPlaques'), hon(-3, 'the failed rite'), fn('demeterDown'), to(3));
def(467, ch('Ariadne must spend eternity returning from a bath.', ['Leave', 518], ['Stay', 198]));
def(468, fight([['Mountain lion', 6, 12]], {noWeapon:true, noArmor:true, zeus:477, win:[to(565)], note:'You must fight the lion with your bare hands.'}));
def(469, ch('Circe offers you a steaming drink: \u201cDrink this, and you will be purged of your guilt.\u201d', ['Refuse', 441], ['Accept', 140]));
def(470, ch('Two stocky men with swords run towards you.', ['Try to talk to them', 237], ['Prepare to fight them', 583], ['Run off before they reach you', 387]));
def(471, fn('leaveKit'), ch('This is not the way to the underworld.', ['Climb down the stairs again', 234], ['Forsake your expedition and explore this place', 355]));
def(472, fight([['Leopard', 5, 10, {wd:1}]], {oneDie:true, retreat:390, zeus:293, win:[to(376)], note:'The heat has taken its toll: you may roll only one die. You have already Wounded the leopard.'}));
def(473, to(153));
def(474, fight([['Lion', 6, 12]], {first:'foe', keepMe:true, zeus:557, hits:[1, '310'], note:'The old man has become a lion. Your wounds are unhealed; it is the lion\u2019s attack.'}));
def(475, fn('ring'), to(239));
def(476, ch('Two men threaten you with short daggers.', ['Make a dash for it', 511], ['Fight these thieves', 178]));
def(477, to(190));
def(478, to(351));
def(479, to(302));
def(480, fn('sirenStart'));
def(481, nohint(2, 0, 469, 'fearing a little rest'));
def(482, weapon('spear', 2, 0), armor('breastplate', 0, 2), hon(4, 'your victory'), to(184));
def(483, ch('A bush bears white berries and red.', ['Eat the red berries', 559], ['The white ones', 379], ['A mixture of both', 439]));
def(484, iff('sh>=1', to(154), to(587)));
def(485, sh(1, 'losing the boat-race'), to(320));
def(486, to(252));
def(487, item('lionskin'), to(530));
def(488, nohint(1, 0, 468, 'backing away from the Nubian champion'));
def(489, ch('Five thin pigs: your crew.', ['Attack Circe', 41], ['Demand that she restore your crew', 127]));
def(490, end('dead', 'Sold into slavery: the Nubian king cuts your hamstrings, and you will never escape again.'));
def(491, fight([['Mountain lion', 6, 13]], {zeus:590, win:[to(298)]}));
def(492, to(507));
def(493, fn('swordForObol'), sh(1, 'the torment of the shade'), to(437));
def(494, die('The cart drags you over the edge.', 356));
def(495, item('holy book'), to(179));
def(496, end('dead', 'The birdmen\u2019s arrow.'));
def(497, fn('zeusCleanse'), to(519));
def(498, to(254));
def(499, ch('The men will not surrender, and more are coming from the village.', ['Retreat', 397], ['Fight on', 96]));
def(500, end('dead', 'Zeus will not save those who spurn safety.'));
def(501, hon(3, 'surviving the Sirens'), to(46));

def(502, sh(2, 'refusing to play'), to(440));
def(503, to(395));
def(504, to(236));
def(505, ch('A moonlit wood.', ['The path to the left', 496], ['The path to the right', 428], ['Plunge into the thick of the woods', 212], ['Go back into the buildings: the granary', 456]));
def(506, to(478));
def(507, ch('A path leads up the cliffs into the heart of the island.', ['Stay by your boat', 367], ['Explore', 77]));
def(508, fn('sheet', {patron:'Poseidon', hon:24, sh:14, weap:[['sword', 3, 0]], arm:[['helmet', 0, 2]], inv:['Queen Antiope\u2019s jewelled brooch'], gods:{Hera:'D', Athena:'D'}}), to(117));
def(509, sh(2, 'killing the mutineer who had surrendered'), to(228));
def(510, sh(1, 'attacking the old man'), fight([['Old man', 2, 9, hu]], {retreat:453, surrender:98, surrRaw:true, zeus:557, atSW1:474, keepMe:['98', '474']}));
def(511, to(544));
def(512, fight([['Leopard', 5, 10]], {first:'foe', oneDie:true, retreat:390, zeus:293, win:[to(376)], note:'The heat has taken its toll: you may roll only one die. It attacks first.'}));
def(513, iff('f:ate', to(438), to(337)));
def(514, to(197));
def(515, fn('mutineers'));
def(516, to(113));
def(517, item('broken knife'), to(259));
def(518, sh(2, 'leaving Ariadne'), to(279));
def(519, to(231));
def(520, sh(1, 'a deed unworthy of a true hero'), to(189));
def(521, sh(2, 'slaying opponents who had surrendered'), weapon('sword of Hephaestus', 3, 0), ch('You may take a breastplate.', ['Take it', [armor('breastplate', 0, 2), hon(4, 'your victory'), to(10)]], ['Leave it', [hon(4, 'your victory'), to(10)]]));
def(522, ch('The leader rips your mask away: \u201cThe enemy within.\u201d', ['Try to escape before they can react', 394], ['Seize a hostage', 116]));
def(523, iff('gold>=1', [fn('obol', {n:-1}), fn('shUndo', {n:1, why:'you have an obol for Charon after all'}), to(270)], [hon(-1, 'having no obol for Charon'), to(395)]));
def(524, end('dead', 'The farmer shoves you under the wheels.'));
def(525, to(350));
def(526, fight([['Mutineer (torch)', 6, 10, hu]], {surrender:249, surrRaw:true, zeus:156, atSW1:94, note:'He is Might 4, Protection 10, with the torch (Might 2).'}));
def(527, hon(5, 'defeating the crocodile'), to(369));
def(528, ch('You take the birdmen by surprise.', ['Escape at once', 394], ['Take a hostage', 338]));
def(529, to(454));
def(530, fn('stepsLost'), to(433));
def(531, fight([['Cerberus', 4, 10]], {attacks:3, noZeus:true, win:[to(292)], note:'You strike; then each of his three heads strikes. The heads get no bonus for numbers, and Honor spent on your Protection counts against one head only. Three wounds kill him. There is nowhere to retreat, and Zeus cannot save you here.'}));
def(532, to(252));
def(533, fight([['First warrior (spear)', 6, 11, hu], ['Second warrior (spear)', 6, 11, hu], ['Third warrior (spear)', 6, 11, hu], ['Fourth warrior (spear)', 6, 11, hu]], {surrender:424, zeus:269, atSW:115, keepMe:['115'], note:'Each is Might 5, Protection 11, with a spear (Might 1). You cannot retreat.'}));
def(534, hon(1, 'praying'), to(197));
def(535, to(325));
def(536, ch('Vultures circle over to the left.', ['Head that way, hoping for water', 155], ['Avoid them', 211]));
def(537, to(99));
def(538, sh(8, 'your father\u2019s death'), to(215));
def(539, fn('dropKnives'), to(484));
def(540, end('dead', 'Struck on the head again: this time you wake in Hades.'));
def(541, fn('loseWeapons'), hon(4, 'your victory in the fight'), to(110));
def(542, fight([['Lion', 6, 12]], {first:'foe', zeus:557, hits:[1, '310'], keepMe:['310'], note:'The old man has become a lion and leaps at you; you cannot retreat.'}));
def(543, sh(1, 'your ignorance'), to(296));
def(544, to(56));
def(545, item('holy book'), to(179));
def(546, fn('stepsBack'), to(433));
def(547, ch('Boys play by a stream; a shepherd sits in a meadow; a village lies among the trees.', ['Approach the shepherd', 235], ['Head towards the children', 470], ['Make for the village', 399]));
def(548, ch('The corridor of mist branches seven ways.', ['The corrupt court officials', 417], ['The lechers and gluttons', 258], ['The rulers', 248], ['Natural disasters', 573], ['Visit Ariadne', 467]));
def(549, ch('The men do not mean well.', ['Wait', 299], ['Run', 316]));
def(550, pat('Aphrodite', to(5), to(129)));

def(551, ch('The blizzard: you collapse into a snowdrift.', ['Lie there as the snow covers you', [end('dead', 'You collapse into a snowdrift, and the snow covers you in a white shroud.')]]));
def(552, hon(-1, 'sleeping in the street'), ch('The priest says Ammon commands you to journey with him to the Oasis Ammonium.', ['Agree', 232], ['Decline', 317]));
def(553, ch('Smoke rises from the beach you have just left.', ['Go back to the beach', 350], ['Continue into the island', 271]));
def(554, to(197));
def(555, sh(1, 'being stripped and thrown into the sea'), fn('loseArms'), to(314));
def(556, sh(1, 'your lack of observance'), to(214));
def(557, to(254));
def(558, fn('honRestore'), fn('beastWon'), iff('beasts3', to(346), ch('Two beasts are left to face.', ['The corn', 44, '!f:beast3'], ['The fire', 107, '!f:beast1'])));
def(559, to(230));
def(560, ch('Arissia asks: \u201cAre you a worshipper of the earth-mother?\u201d', ['Reply that you are', 42], ['Deny any connection with the corn-cult', 108]));
def(561, ch('You hurry past Tantalus.', ['Go by him to the left', 447], ['To the right', 328]));
def(562, sh(3, 'wrecking the boat'), iff('god:Poseidon=D', to(360), to(320)));
def(563, ch('You are hungry.', ['Try to take some food unnoticed', 452], ['Ask someone for food', 594]));
def(564, nohint(0, 1, 544, 'not looking after your appearance'));
def(565, hon(4, 'killing the lion'), to(330));
def(566, to(190));
def(567, ch('The branch-tunnel ends in steep stone steps leading up out of sight.', ['Return to the slippery sloping tunnel', 433], ['Climb the steps', 471]));
def(568, to(350));
def(569, drop('gold ring'), fn('cursedRing'), to(239));
def(570, to(84));
def(571, to(172));
def(572, ch('Proteus will answer your questions.', ['How you may return home', 294], ['How you may purge your blood-guilt', 483], ['How you may find food on this barren island', 599]));
def(573, to(279));
def(574, to(369));
def(575, ch('Dipthis the cynic, from Crete, has no coin.', ['Ask Dipthis what fate has befallen him', 503], ['Press on towards the ferry', 442]));
def(576, to(256));
def(577, fn('natBoost'), to(313));
def(578, to(299));
def(579, item('small piece of jade'), ch('The captain offers you a lionskin or a leopardskin.', ['The lionskin', [item('lionskin'), to(492)]], ['The leopardskin', 393]));
def(580, ch('The soldier signals you to follow him.', ['Go with him', 160], ['Decline', 362]));
def(581, hon(5, 'winning the boat-race'), to(320));
def(582, ch('There is no easy way across.', ['Swim', 253], ['Agree to Markos\u2019 deal now (lose 1 Honor)', [hon(-1, 'going back to Markos'), to(493)], 'sword']));
def(583, fight([['First villager (sword)', 7, 12, hu], ['Second villager (sword)', 7, 12, hu]], {atSW:499, keepMe:['499'], surrender:299, surrRaw:true, retreat:397, zeus:578, note:'They are Might 6, Protection 12, with swords (Might 1).'}));
def(584, drop('small piece of jade'), to(239));
def(585, item('lionskin'), to(330));
def(586, end('dead', 'Poseidon always punishes those who fail to appease him before risking the open sea.'));
def(587, to(432));
def(588, to(572));
def(589, ch('A captain offers you a lift, going up-river first.', ['Go with him', 473], ['Wait for a boat going downstream', 274]));
def(590, to(530));
def(591, to(191));
def(592, nohint(1, 0, 572, 'asking the gods what to ask'));
def(593, sh(1, 'sparing the champion'), hon(4, 'defeating him'), to(152));
def(594, ch('The fishermen edge towards you with knives.', ['Attack them', 213], ['Leave', 525]));
def(595, aid('Pray to your patron? It costs 4 Honor; otherwise you drown, unless Zeus saves you.', 4, 288, [die('You are drowned below the falls.', 288)], {noCost:0, noLabel:'Do not pray to your patron'}));
def(596, end('dead', 'Poseidon\u2019s trident: Zeus will not save those who offend against his brother.'));
def(597, end('dead', 'Sisyphus never returns: the boulder is yours for ever.'));
def(598, end('dead', 'The thieves club you and leave you to die.'));
def(599, to(230));
def(600, end('win', 'You have come home. And half a thousand miles away in the east, your daughter waits her time, and sharpens her sickle.'));


/* ---------- the book's own procedures ---------- */
const PG = {"1": 13, "2": 14, "3": 14, "4": 14, "5": 14, "6": 14, "7": 14, "8": 15, "9": 15, "10": 15, "11": 15, "12": 15, "13": 15, "14": 16, "15": 16, "16": 17, "17": 17, "18": 17, "19": 18, "20": 18, "21": 19, "22": 19, "23": 19, "24": 19, "25": 19, "26": 19, "27": 20, "28": 21, "29": 21, "30": 21, "31": 21, "32": 21, "33": 22, "34": 22, "35": 22, "36": 22, "37": 22, "38": 23, "39": 23, "40": 23, "41": 23, "42": 24, "43": 24, "44": 24, "45": 24, "46": 25, "47": 25, "48": 26, "49": 26, "50": 26, "51": 26, "52": 26, "53": 26, "54": 27, "55": 27, "56": 27, "57": 28, "58": 28, "59": 28, "60": 28, "61": 29, "62": 29, "63": 30, "64": 30, "65": 30, "66": 30, "67": 30, "68": 31, "69": 31, "70": 31, "71": 31, "72": 31, "73": 32, "74": 32, "75": 32, "76": 33, "77": 33, "78": 33, "79": 33, "80": 34, "81": 34, "82": 34, "83": 34, "84": 34, "85": 35, "86": 35, "87": 35, "88": 35, "89": 35, "90": 36, "91": 36, "92": 36, "93": 36, "94": 36, "95": 36, "96": 36, "97": 36, "98": 37, "99": 37, "100": 37, "101": 37, "102": 37, "103": 38, "104": 38, "105": 38, "106": 39, "107": 39, "108": 39, "109": 39, "110": 39, "111": 40, "112": 40, "113": 40, "114": 40, "115": 40, "116": 41, "117": 41, "118": 42, "119": 42, "120": 43, "121": 43, "122": 43, "123": 43, "124": 43, "125": 43, "126": 43, "127": 44, "128": 44, "129": 44, "130": 44, "131": 44, "132": 45, "133": 45, "134": 45, "135": 45, "136": 46, "137": 46, "138": 46, "139": 46, "140": 47, "141": 47, "142": 47, "143": 47, "144": 48, "145": 48, "146": 48, "147": 48, "148": 49, "149": 50, "150": 50, "151": 50, "152": 50, "153": 50, "154": 51, "155": 51, "156": 51, "157": 52, "158": 52, "159": 52, "160": 53, "161": 53, "162": 53, "163": 53, "164": 53, "165": 54, "166": 54, "167": 54, "168": 54, "169": 54, "170": 54, "171": 55, "172": 55, "173": 55, "174": 56, "175": 56, "176": 56, "177": 56, "178": 56, "179": 57, "180": 57, "181": 57, "182": 57, "183": 57, "184": 57, "185": 57, "186": 58, "187": 58, "188": 59, "189": 59, "190": 59, "191": 59, "192": 59, "193": 59, "194": 60, "195": 60, "196": 60, "197": 60, "198": 60, "199": 61, "200": 61, "201": 62, "202": 62, "203": 62, "204": 62, "205": 62, "206": 62, "207": 62, "208": 63, "209": 63, "210": 63, "211": 63, "212": 63, "213": 63, "214": 64, "215": 65, "216": 65, "217": 65, "218": 65, "219": 66, "220": 66, "221": 66, "222": 66, "223": 66, "224": 66, "225": 66, "226": 67, "227": 67, "228": 68, "229": 68, "230": 68, "231": 68, "232": 69, "233": 69, "234": 69, "235": 70, "236": 70, "237": 70, "238": 70, "239": 71, "240": 71, "241": 72, "242": 72, "243": 72, "244": 72, "245": 72, "246": 73, "247": 73, "248": 73, "249": 73, "250": 74, "251": 74, "252": 74, "253": 74, "254": 74, "255": 75, "256": 75, "257": 76, "258": 76, "259": 76, "260": 76, "261": 76, "262": 76, "263": 76, "264": 76, "265": 77, "266": 78, "267": 78, "268": 78, "269": 78, "270": 78, "271": 79, "272": 79, "273": 79, "274": 79, "275": 79, "276": 79, "277": 80, "278": 80, "279": 80, "280": 80, "281": 80, "282": 81, "283": 81, "284": 82, "285": 82, "286": 82, "287": 82, "288": 82, "289": 82, "290": 83, "291": 83, "292": 84, "293": 84, "294": 84, "295": 85, "296": 85, "297": 85, "298": 85, "299": 85, "300": 86, "301": 86, "302": 87, "303": 87, "304": 87, "305": 87, "306": 88, "307": 88, "308": 88, "309": 88, "310": 88, "311": 89, "312": 89, "313": 90, "314": 90, "315": 90, "316": 90, "317": 90, "318": 90, "319": 90, "320": 91, "321": 91, "322": 91, "323": 91, "324": 91, "325": 92, "326": 93, "327": 93, "328": 93, "329": 93, "330": 94, "331": 94, "332": 94, "333": 94, "334": 95, "335": 95, "336": 96, "337": 96, "338": 96, "339": 97, "340": 97, "341": 97, "342": 97, "343": 97, "344": 98, "345": 98, "346": 99, "347": 99, "348": 99, "349": 99, "350": 99, "351": 99, "352": 100, "353": 100, "354": 100, "355": 100, "356": 101, "357": 101, "358": 101, "359": 101, "360": 101, "361": 102, "362": 102, "363": 102, "364": 103, "365": 103, "366": 103, "367": 103, "368": 103, "369": 104, "370": 104, "371": 104, "372": 104, "373": 104, "374": 104, "375": 105, "376": 106, "377": 106, "378": 106, "379": 106, "380": 106, "381": 106, "382": 106, "383": 107, "384": 107, "385": 107, "386": 107, "387": 107, "388": 107, "389": 108, "390": 108, "391": 109, "392": 109, "393": 109, "394": 109, "395": 109, "396": 109, "397": 109, "398": 110, "399": 110, "400": 110, "401": 110, "402": 110, "403": 111, "404": 111, "405": 111, "406": 111, "407": 112, "408": 112, "409": 113, "410": 113, "411": 113, "412": 113, "413": 114, "414": 114, "415": 114, "416": 114, "417": 115, "418": 115, "419": 115, "420": 115, "421": 115, "422": 116, "423": 116, "424": 117, "425": 117, "426": 117, "427": 117, "428": 117, "429": 118, "430": 118, "431": 118, "432": 118, "433": 118, "434": 118, "435": 119, "436": 120, "437": 120, "438": 120, "439": 120, "440": 120, "441": 121, "442": 121, "443": 121, "444": 121, "445": 121, "446": 121, "447": 122, "448": 122, "449": 123, "450": 123, "451": 123, "452": 123, "453": 123, "454": 123, "455": 124, "456": 124, "457": 124, "458": 124, "459": 125, "460": 125, "461": 125, "462": 126, "463": 126, "464": 126, "465": 126, "466": 127, "467": 127, "468": 127, "469": 127, "470": 128, "471": 128, "472": 128, "473": 129, "474": 129, "475": 130, "476": 130, "477": 130, "478": 130, "479": 130, "480": 131, "481": 131, "482": 131, "483": 131, "484": 131, "485": 132, "486": 132, "487": 132, "488": 132, "489": 133, "490": 133, "491": 133, "492": 134, "493": 134, "494": 134, "495": 134, "496": 135, "497": 135, "498": 135, "499": 135, "500": 135, "501": 135, "502": 135, "503": 136, "504": 136, "505": 136, "506": 137, "507": 137, "508": 138, "509": 138, "510": 138, "511": 138, "512": 138, "513": 139, "514": 140, "515": 140, "516": 140, "517": 140, "518": 141, "519": 141, "520": 141, "521": 141, "522": 142, "523": 142, "524": 142, "525": 142, "526": 143, "527": 143, "528": 143, "529": 143, "530": 143, "531": 143, "532": 143, "533": 144, "534": 144, "535": 144, "536": 144, "537": 144, "538": 145, "539": 145, "540": 146, "541": 146, "542": 146, "543": 146, "544": 146, "545": 146, "546": 146, "547": 147, "548": 147, "549": 147, "550": 148, "551": 148, "552": 149, "553": 149, "554": 149, "555": 149, "556": 149, "557": 149, "558": 150, "559": 150, "560": 150, "561": 150, "562": 151, "563": 151, "564": 152, "565": 152, "566": 152, "567": 152, "568": 153, "569": 153, "570": 153, "571": 153, "572": 154, "573": 154, "574": 155, "575": 155, "576": 155, "577": 155, "578": 155, "579": 156, "580": 156, "581": 156, "582": 156, "583": 156, "584": 156, "585": 157, "586": 157, "587": 157, "588": 158, "589": 158, "590": 158, "591": 159, "592": 160, "593": 160, "594": 160, "595": 160, "596": 161, "597": 161, "598": 161, "599": 161, "600": 162, "start": 13};
const rul = (c, k) => ((c.sf.rul || {})[k] || 'a');
const isSword = w => /sword/i.test(w.n), isKnife = s => /knife|dagger/i.test(s);
const best = L => L.slice().sort((a, b) => (b.m + b.p) - (a.m + a.p))[0];
const PLAQUES = ['flame tile', 'water plaque', 'corn plaque'];
const BEAST = {1:'flame tile', 2:'water plaque', 3:'corn plaque'};
/* the boat-race board (435): columns 0 to 7 from west to east, rows 0 to 10 from north to south */
const BOARD = {w:8, h:11, start:[3, 9],
  rocks:['3,4','4,4','5,4','3,5','4,5','5,5','3,6','4,6','5,6','4,3','5,3','3,7','2,2'], reef:['1,4'],
  track:[[3,9],[4,8],[5,7],[6,6],[6,5],[6,4],[6,3],[5,2],[4,1],[3,1],[2,1],[1,1],[1,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[3,9]]};
const DIRS = ['N','NE','E','SE','S','SW','W','NW'], DV = [[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
const WIND_NAME = ['north','north-east','east','south-east','south','south-west','west','north-west'];
const ang = (x, y) => Math.atan2(-(y - 5), x - 4);
const FN = {
  /* a hint that is not there: Athena spares the Honor (not the Shame), Apollo spares all */
  nohint(c, st, H){ const F = H.F(c), p = H.patron(c); let h = H.num(st.h), s = H.num(st.s);
    if(F.hintFrom){ if(F.noHintPen){ if(h || s) H.say(c, 'You pay no penalty for hints.'); h = 0; s = 0; }
      else if(p === 'Apollo' && !F.patronLost){ if(h || s) H.say(c, 'As a client of Apollo you pay no penalty for this hint.'); h = 0; s = 0; }
      else if(p === 'Athena' && !F.noAthena && !F.patronLost){ if(h) H.say(c, 'As a client of Athena you pay no Honor for this hint.'); h = 0; } }
    delete F.hintFrom; if(h) H.setHon(c, -h, st.why || 'a hint that was not there'); if(s) H.setSh(c, s, st.why || 'a hint that was not there');
    return st.back == null ? [] : [{t:'goto', to:String(st.back)}]; },
  /* obols */
  obol(c, st, H){ const b = H.num(c.gold); c.gold = Math.max(0, b + H.num(st.n)); H.say(c, `Obols ${b} \u2192 ${c.gold}.`); },
  obolRoll(c, st, H){ FN.obol(c, {n:H.num(c.g.lastRoll) + 1}, H); },
  loseObols(c, st, H){ if(H.num(c.gold)) H.say(c, 'Markos takes back the pouch: all your obols are gone.'); c.gold = 0; },
  shUndo(c, st, H){ H.setSh(c, -H.num(st.n), st.why); },
  /* a new Altheus: the Chronicle Sheet the book gives for each patron (Might 5, Protection 11 after the Minotaur) */
  sheet(c, st, H){ const F = H.F(c); c.mN = 5; c.pN = 11; c.hon = st.hon; c.sh = st.sh; c.wd = 0; c.intel = 0; c.gold = 0;
    c.weap = st.weap.map(([n, m, p]) => ({n, m, p})); c.arm = st.arm.map(([n, m, p]) => ({n, m, p, k:n})); c.inv = (st.inv || []).slice(); c.wield = '';
    c.gods = Object.assign({}, st.gods); c.patron = st.patron; if(st.patron === 'Ares') F.ares = true; if(st.patron === 'Athena') F.athena = true;
    if(st.zeusExtra) F.zeusExtra = H.num(F.zeusExtra) + st.zeusExtra;
    H.say(c, `Your Chronicle Sheet: Might 5, Protection 11, Honor ${st.hon}, Shame ${st.sh}; ${st.patron} is your patron.`); },
  /* 353: an Altheus carried on from the last book */
  carryIn(c, st, H){ c.mN = 5; c.pN = 11; c.gold = H.num(c.gold); H.say(c, 'For the Minotaur\u2019s defeat your natural Might is now 5 and your natural Protection 11.'); },
  intelHon(c, st, H){ const n = H.num(c.intel); if(n > 0){ H.setHon(c, 2 * n, `${n} point${n > 1 ? 's' : ''} of Intelligence from Crete`); c.intel = 0; } },
  heal(c, st, H){ c.wd = H.F(c).woundFloor ? 1 : 0; },
  natBoost(c, st, H){ c.mN = H.num(c.mN) + 1; c.pN = H.num(c.pN) + 1; H.say(c, `The Nubians teach you their fighting skills: natural Might ${c.mN}, Protection ${c.pN}.`); },
  /* arms and possessions taken */
  loseAll(c, st, H){ if(H.weap(c).length || H.arm(c).length || H.inv(c).length || H.num(c.gold)) H.say(c, 'You have lost all your arms, armor and possessions.'); c.weap = []; c.arm = []; c.inv = []; c.gold = 0; c.wield = ''; },
  loseArms(c, st, H){ if(H.weap(c).length || H.arm(c).length) H.say(c, 'Your weapons and armor are taken from you.'); c.weap = []; c.arm = []; c.wield = ''; },
  loseWeapons(c, st, H){ if(H.weap(c).length) H.say(c, 'Your weapons are taken from you.'); c.weap = []; c.wield = ''; },
  dropArmor(c, st, H){ const A = H.arm(c), x = A.find(a => /helmet/i.test(a.n) || a.k === 'helmet'); if(x){ A.splice(A.indexOf(x), 1); H.say(c, `You hand over the ${x.n}.`); } },
  dropWeapon(c, st, H){ const W = H.weap(c), x = W.find(w => w.n === st.n); if(x){ W.splice(W.indexOf(x), 1); if(c.wield === x.n) c.wield = ''; H.say(c, `The ${x.n} is taken from you.`); } },
  swordForObol(c, st, H){ const W = H.weap(c), x = best(W.filter(isSword)); if(x){ W.splice(W.indexOf(x), 1); if(c.wield === x.n) c.wield = ''; H.say(c, `You give Markos your ${x.n}.`); } },
  dropKnives(c, st, H){ const W = H.weap(c); for(const w of W.filter(w => isKnife(w.n))){ W.splice(W.indexOf(w), 1); H.say(c, `You cast away the ${w.n}.`); }
    for(const n of H.inv(c).filter(isKnife)){ H.inv(c).splice(H.inv(c).indexOf(n), 1); H.say(c, `You cast away the ${n}.`); } },
  /* 471, 546, 530: armor and other weapons left on the endless steps */
  leaveKit(c, st, H){ const F = H.F(c), W = H.weap(c), keep = best(W.filter(isSword)) || best(W);
    F.steps = {arm:H.arm(c).slice(), weap:W.filter(w => w !== keep)}; c.arm = []; c.weap = keep ? [keep] : []; c.wield = keep ? keep.n : '';
    if(F.steps.arm.length || F.steps.weap.length) H.say(c, `You leave ${[...F.steps.arm, ...F.steps.weap].map(x => 'the ' + x.n).join(', ')} on the steps${keep ? `, carrying only the ${keep.n}` : ''}.`); },
  stepsBack(c, st, H){ const F = H.F(c); if(F.steps){ c.arm = H.arm(c).concat(F.steps.arm); c.weap = H.weap(c).concat(F.steps.weap); if(F.steps.arm.length || F.steps.weap.length) H.say(c, 'You collect what you left on the steps.'); delete F.steps; } },
  stepsLost(c, st, H){ const F = H.F(c); if(F.steps){ if(F.steps.arm.length || F.steps.weap.length) H.say(c, 'What you left on the steps is gone.'); delete F.steps; } },
  /* 25 and 66: the scourge at Olbia */
  scourgeStart(c, st, H){ const F = H.F(c); F.scourge = {w:H.weap(c).slice(), a:H.arm(c).slice()}; c.weap = []; c.arm = []; c.wield = ''; H.say(c, 'You are stripped of all your weapons and armor.'); },
  scourgeEnd(c, st, H){ const F = H.F(c); if(F.scourge){ if(rul(c, 'rScourge') === 'a'){ c.weap = H.weap(c).concat(F.scourge.w); c.arm = H.arm(c).concat(F.scourge.a); if(F.scourge.w.length || F.scourge.a.length) H.say(c, 'The priests give you back your arms and armor.'); } delete F.scourge; } },
  /* 166: Asclepius' curse */
  curse166(c, st, H){ const F = H.F(c); F.woundFloor = true; c.wd = Math.max(1, H.num(c.wd)); H.say(c, 'Asclepius\u2019 curse: you are Wounded, and stay so, until you pay 4 Honor to lift it.'); },
  liftCurse(c, H){ const F = H.F(c); if(!F.woundFloor || H.num(c.hon) < 4) return; H.setHon(c, -4, 'lifting Asclepius\u2019 curse'); delete F.woundFloor; c.wd = 0; H.say(c, 'The curse is lifted: you are Healthy.'); },
  demeterDown(c, st, H){ const v = H.godOf(c, 'Demeter'); if(v === 'F'){ c.gods.Demeter = 'N'; H.say(c, 'Demeter: Neutral to you.'); } else if(v === 'N'){ (c.gods = c.gods || {}).Demeter = 'D'; H.say(c, 'Demeter: you are in Disfavor.'); } else H.setSh(c, 1, 'Demeter\u2019s anger'); },
  /* the three beasts of Scione (44, 107, 149) */
  beastStart(c, st, H){ const F = H.F(c); F.beastN = st.n; F['beast' + st.n] = true; F.honMark = H.num(c.hon); H.say(c, `Beast number ${st.n}. Your Honor now: ${c.hon}.`); },
  beastWon(c, st, H){ const F = H.F(c); F.beastsWon = H.num(F.beastsWon) + 1; const p = BEAST[F.beastN]; if(p){ H.inv(c).push(p); H.say(c, `You hold the ${p}.`); } },
  honRestore(c, st, H){ const F = H.F(c); if(F.honMark != null){ c.hon = F.honMark; F.honLock = c.hon === 0 && F.honLock; H.say(c, `Your Honor is restored to ${c.hon}.`); delete F.honMark; } },
  beastLost(c, st, H){ const F = H.F(c); FN.honRestore(c, st, H); H.setSh(c, H.num(F.beastN), F.beastN ? `failing against beast number ${F.beastN}` : `failing against the beast`); },
  dropPlaques(c, st, H){ c.inv = H.inv(c).filter(x => !PLAQUES.includes(x)); },
  /* the dice games: the Golden Fleece (401) and Markos' Phoenician rules (106) */
  gameItems(c, H){ return (H.F(c).gameItems || []).filter(n => n === 'Achaian sword' ? H.weap(c).some(w => w.n === n) : H.has(c, n)); },
  prize(c, st, H){ const F = H.F(c), n = st.w ? 'Achaian sword' : st.n;
    if(st.w ? H.weap(c).some(w => w.n === n) : H.has(c, n)){ H.say(c, `You have the ${st.w ? 'sword' : n} already: you win nothing.`); return; }
    if(st.w){ H.weap(c).push({n, m:st.w[0], p:st.w[1]}); H.say(c, `You win a sword (Might ${st.w[0]}, Protection ${st.w[1]}).`); } else { H.inv(c).push(n); H.say(c, `You win: ${n}.`); }
    F.gameItems = (F.gameItems || []).concat([n]); },
  lossRoll(c, st, H){ return [{t:'roll', q:'Your losses (two dice)', n:2, tbl:[[2, 4, [{t:'sh', n:1, why:'trying to cheat'}, {t:'goto', to:'401'}]],
    [5, 5, [{t:'fn', f:'lose243', n:'copper ring'}]], [6, 6, [{t:'fn', f:'lose243', n:'small piece of jade'}]], [7, 7, [{t:'fn', f:'lose243', n:'small sapphire'}]],
    [8, 8, [{t:'fn', f:'lose243', n:'amber comb'}]], [9, 9, [{t:'fn', f:'lose243', n:'carved ivory toad'}]], [10, 12, [{t:'hon', n:-1, why:'uncompanionable remarks'}, {t:'goto', to:'401'}]]]}]; },
  lose243(c, st, H){ if(H.has(c, st.n)){ H.inv(c).splice(H.inv(c).findIndex(x => x === st.n), 1); H.say(c, `You lose the ${st.n}.`); return [{t:'goto', to:'401'}]; }
    H.say(c, `You have no ${st.n}: roll again.`); return FN.lossRoll(c, st, H); },
  loseStake(c, st, H){ const L = FN.gameItems(c, H);
    if(L.length) return [{t:'pick', q:'Lose one item you won in the first game', o:L.map(n => [n, [{t:'fn', f:'loseItem', n}, {t:'goto', to:'106'}]])}];
    if(H.num(c.gold) > 0){ FN.obol(c, {n:-1}, H); return [{t:'goto', to:'106'}]; }
    H.say(c, 'You have no items and no obols left.'); return [{t:'goto', to:'91'}]; },
  loseItem(c, st, H){ if(st.n === 'Achaian sword'){ FN.dropWeapon(c, {n:st.n}, H); } else { const i = H.inv(c).indexOf(st.n); if(i >= 0){ H.inv(c).splice(i, 1); H.say(c, `You lose the ${st.n}.`); } } },
  /* 475 and 569: the gold ring */
  ring(c, st, H){ H.F(c).ringZeus = 1; H.say(c, 'The ring of Hephaestus: one extra prayer to Zeus, passed on by the fire god (on a 6 he refuses).'); },
  cursedRing(c, st, H){ const F = H.F(c); F.mBonus = H.num(F.mBonus) - 1; F.pBonus = H.num(F.pBonus) - 1; H.say(c, 'The cursed ring: your Might and Protection are 1 less for the rest of this book.'); },
  zeusCleanse(c, st, H){ if(!H.useZeus(c)) return [{t:'goto', to:'291'}]; c.sh = 0; c.hon = 1; H.F(c).honLock = false; H.say(c, 'Zeus hears you: Shame 0, Honor 1.'); },
  /* 480: the Sirens */
  sirenStart(c, st, H){ H.F(c).sir = {n:0, k:0}; return FN.sirenRoll(c, st, H); },
  sirenRoll(c, st, H){ const S = H.F(c).sir, add = H.F(c).lashed ? 4 : 0;
    return [{t:'roll', q:`Past the Sirens: roll ${S.n + 1} of 6 (two dice${add ? ', +4 for being lashed to the mast' : ''}, +1 for each Honor you spend; 9 or less and you move a step closer; ${S.k} of 3 steps so far)`, n:2, add, addSpend:true,
      tbl:[[-99, 9, [{t:'fn', f:'sirenStep', k:1}]], [10, 999, [{t:'fn', f:'sirenStep', k:0}]]]}]; },
  sirenStep(c, st, H){ const S = H.F(c).sir; S.n++; S.k += st.k; if(st.k) H.say(c, `You move a step closer to the Sirens (${S.k} of 3).`);
    if(S.k >= 3) return [{t:'goto', to:'111'}]; if(S.n >= 6) return [{t:'goto', to:'501'}]; return FN.sirenRoll(c, st, H); },
  /* 515: the mutineers below deck */
  mutineers(c, st, H){ const n = 10 - H.num(H.F(c).mutRoll); if(n <= 0){ H.say(c, 'No mutineer is left to fight you.'); return [{t:'goto', to:'348'}]; }
    return [{t:'fight', foes:Array.from({length:n}, (_, i) => ({n:`Mutineer ${i + 1} (knife)`, m:5, p:10, human:true})), zeus:'74', atSW:'348', surrender:'249', surrRaw:true,
      note:`You must fight ${n} mutineer${n > 1 ? 's' : ''}${H.F(c).mutRoll != null ? ` (10 less your roll of ${H.F(c).mutRoll})` : ''}: each Might 4, Protection 10, with a knife (Might 1). You may not retreat.`}]; },
  /* 454: the fight on the cart */
  cartStart(c, st, H){ H.F(c).cart = {rnd:1, turn:'you'}; },
  /* the boat-race (435) */
  boatStart(c, st, H){ H.F(c).boat = {me:BOARD.start.slice(), oar:0, wind:1, turn:0, wa:0, head:null, honor:false, phase:'head', last:'The oared boat moves first each turn.'}; },
  bookAct(c, v, H){
    if(v === 'curse') return FN.liftCurse(c, H);
    if(v.startsWith('fleece:')) return FN.fleeceAct(c, v.slice(7), H);
    if(v.startsWith('golden:')) return FN.goldenAct(c, v.slice(7), H);
    if(v.startsWith('cart:')) return FN.cartAct(c, v.slice(5), H);
    if(v.startsWith('boat:')) return FN.boatAct(c, v.slice(5), H); },
  fleeceAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'fleece') return;
    if(v === 'roll' && !F.fl){ const d = H.roll(2); H.rec('You and Markos', d, 6, 0, 'choose one of the two'); F.fl = d; H.say(c, `You roll ${d[0]}; Markos rolls ${d[1]}.`); return; }
    if(!F.fl) return; const [a, b] = F.fl;
    const dbl = rul(c, 'rDouble') === 'a' ? (a === b && (a === 1 || a === 6)) : ((a === 1 || a === 6) && (b === 1 || b === 6));
    let to;
    if(v === 'end' && dbl) to = '208';
    else if(/^pick[01]$/.test(v) && !dbl) to = {1:'161', 2:'13', 3:'49', 4:'304', 5:'333', 6:'82'}[F.fl[+v.slice(4)]];
    if(!to) return; delete F.fl; c.g.q.shift(); H.enter(c, to); },
  goldenAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'golden') return; const g = H.num(c.gold);
    if(v === 'retire' && g === 0){ c.g.q.shift(); return H.enter(c, '204'); }
    if(v === 'quit' && g > 0){ c.g.q.shift(); return H.enter(c, '141'); }
    if(v !== 'roll' || g < 1) return;
    const d = H.roll(2), x = d[0] - d[1]; H.rec('The Golden Fleece: you, then your opponent', d, 6, 0, 'yours less his');
    let msg = `You roll ${d[0]}, he rolls ${d[1]}: ${x >= 0 ? '+' : ''}${x}. `;
    if(x >= 3 || x <= -3){ if(rul(c, 'rStake') === 'b'){ c.gold = g - 1; msg += 'Your stake is lost. '; } H.say(c, msg); F.golden = null; c.g.q.shift(); return H.enter(c, x >= 3 ? '14' : '243'); }
    if(x === 2){ c.gold = g + 1; msg += 'You win back your stake and one obol more.'; } else if(x === 1) msg += 'You win back your stake.'; else { c.gold = g - 1; msg += 'You lose your stake.'; }
    F.golden = msg; H.say(c, msg + ` Obols: ${c.gold}.`); },
  cartAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'cartfight') return; const K = F.cart = F.cart || {rnd:1, turn:'you'};
    if(v !== 'roll') return; const d = H.roll(2), t = H.sum(d), me = K.turn === 'you';
    H.rec(me ? 'Your blow' : 'The farmer\u2019s blow', d, 6, 0, '11\u201312 knocks out, 9\u201310 knocks off, 2 the striker falls');
    const go = (to, why) => { H.say(c, why); delete F.cart; c.g.q.shift(); H.enter(c, to); };
    if(t >= 11) return me ? go('199', `You roll ${t}: the farmer is knocked out.`) : go('378', `He rolls ${t}: you are knocked out.`);
    if(t >= 9) return me ? go('199', `You roll ${t}: the farmer falls off the cart.`) : go('517', `He rolls ${t}: you fall off the cart.`);
    if(t === 2) return me ? go('517', 'You roll 2: you fall off the cart yourself.') : go('199', 'He rolls 2: the farmer falls off the cart himself.');
    K.last = `${me ? 'You roll' : 'The farmer rolls'} ${t}: nothing.`; H.say(c, K.last);
    if(me){ K.turn = 'him'; return; } K.turn = 'you'; K.rnd++; if(K.rnd > 5) return go('79', 'Five rounds, and both of you are still on the cart.'); },
  boatFree(x, y){ return x >= 0 && y >= 0 && x < BOARD.w && y < BOARD.h; },
  boatAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'boat') return; const B = F.boat; if(!B) return;
    const oarAt = () => BOARD.track[B.oar];
    const finish = (to, why) => { H.say(c, why); delete F.boat; c.g.q.shift(); H.enter(c, to); };
    if(B.phase === 'head'){
      if(v.startsWith('h:')){ B.head = +v.slice(2); return; }
      if(v === 'honor'){ B.honor = !B.honor && H.num(c.hon) > 0; return; }
      if(v !== 'roll' || B.head == null) return;
      /* a) the oared boat advances, unless you are on the square it would move to */
      const nx = BOARD.track[B.oar + 1]; if(!(nx[0] === B.me[0] && nx[1] === B.me[1])) B.oar++;
      if(B.oar >= BOARD.track.length - 1) return finish('485', 'The oared boat is home first.');
      /* b) the wind */
      if(B.honor) H.setHon(c, -1, 'one more on the wind die');
      const d = H.roll(1), r = d[0] + (B.honor ? 1 : 0); H.rec('The wind', d, 6, B.honor ? 1 : 0, '1 current west, 2 backs, 6 veers'); B.honor = false; B.turn++;
      if(r === 1){ B.last = 'Little wind: the current takes you one square west.'; return FN.boatMove(c, B, 6, 1, H, finish); }
      if(r === 2){ B.wind = (B.wind + 7) % 8; B.last = `The wind backs to the ${WIND_NAME[B.wind]}.`; } else if(r >= 6){ B.wind = (B.wind + 1) % 8; B.last = `The wind veers to the ${WIND_NAME[B.wind]}.`; } else B.last = `The wind holds from the ${WIND_NAME[B.wind]}.`;
      const off = Math.min((B.head - B.wind + 8) % 8, (B.wind - B.head + 8) % 8);
      if(off === 0){ B.last += ' You are heading into the wind and cannot move.'; H.say(c, B.last); B.head = null; return; }
      if(off === 1) return FN.boatMove(c, B, B.head, 1, H, finish);
      B.phase = 'dist'; H.say(c, B.last); return; }
    if(B.phase === 'dist' && /^d[12]$/.test(v)){ B.phase = 'head'; return FN.boatMove(c, B, B.head, +v.slice(1), H, finish); } },
  boatMove(c, B, dir, n, H, finish){ const [dx, dy] = DV[dir], oar = BOARD.track[B.oar]; let moved = 0;
    for(let i = 0; i < n; i++){ const x = B.me[0] + dx, y = B.me[1] + dy, k = x + ',' + y;
      if(!FN.boatFree(x, y)){ B.last += ' The edge of the course stops you.'; break; }
      if(oar[0] === x && oar[1] === y){ B.last += ' The oared boat is in the way.'; break; }
      if(BOARD.rocks.includes(k) || BOARD.reef.includes(k)){ B.me = [x, y]; return finish('562', B.last + ` You sail ${DIRS[dir]} on to the ${BOARD.reef.includes(k) ? 'reef' : 'rocks'}.`); }
      let a = ang(x, y) - ang(B.me[0], B.me[1]); if(a > Math.PI) a -= 2 * Math.PI; if(a < -Math.PI) a += 2 * Math.PI; B.wa += a;
      B.me = [x, y]; moved++;
      if(x === BOARD.start[0] && y === BOARD.start[1] && B.wa > 1.6 * Math.PI) return finish('581', B.last + ' You cross the line first.'); }
    if(moved) B.last += ` You move ${moved} square${moved > 1 ? 's' : ''} ${DIRS[dir]}.`; H.say(c, B.last); B.head = null; }
};
const VIEWS = {
  fleece(c, st, K){ const F = c.sf, d = F.fl;
    if(!d) return `${K.L('Phoenician rules', 'Roll one die for you and one for Markos, then choose one of the two rolls: 1 to 161, 2 to 13, 3 to 49, 4 to 304, 5 to 333, 6 to 82. When both are ones or sixes, the game ends (208).')}${K.diceBtn('xbook', 'Roll for you and Markos', 2, 'fleece:roll')}`;
    const dbl = rul(c, 'rDouble') === 'a' ? (d[0] === d[1] && (d[0] === 1 || d[0] === 6)) : ((d[0] === 1 || d[0] === 6) && (d[1] === 1 || d[1] === 6));
    const T = {1:'161', 2:'13', 3:'49', 4:'304', 5:'333', 6:'82'};
    return `${K.L(`You rolled ${d[0]}; Markos rolled ${d[1]}.`, dbl ? 'Ones or sixes: the game is over.' : 'Choose one of the two rolls.')}<div class="gopts">${dbl ? '<button data-a="xbook" data-v="fleece:end"><span>Turn to 208</span></button>' : `<button data-a="xbook" data-v="fleece:pick0"><span>Take your ${d[0]} (turn to ${T[d[0]]})</span></button><button data-a="xbook" data-v="fleece:pick1"><span>Take Markos\u2019 ${d[1]} (turn to ${T[d[1]]})</span></button>`}</div>`; },
  golden(c, st, K){ const g = K.num(c.gold), F = c.sf;
    const head = `<div class="gsum"><div class="crow"><span class="ck">Your obols</span><span class="cv">${g}</span></div></div>${F.golden ? `<p class="hint">${K.esc(F.golden)}</p>` : ''}`;
    if(g === 0) return `${K.L('The Golden Fleece', 'You have no obols left: you must retire.')}${head}<div class="gopts"><button data-a="xbook" data-v="golden:retire"><span>Retire (turn to 204)</span></button></div>`;
    return `${K.L('The Golden Fleece', 'Stake one obol, roll one die for you and one for your opponent, and take his from yours: +3 or more to 14; +2 your stake back and one more; +1 your stake back; 0 to \u22122 you lose the stake; \u22123 or less to 243.')}${head}${K.diceBtn('xbook', 'Stake one obol and roll', 2, 'golden:roll')}<div class="gopts"><button data-a="xbook" data-v="golden:quit"><span>Give in while you still have obols (turn to 141)</span></button></div>`; },
  cartfight(c, st, K){ const C = c.sf.cart || {rnd:1, turn:'you'};
    return `${K.L(`The fight on the cart: round ${Math.min(5, C.rnd)} of 5`, 'Each of you in turn rolls two dice: 11 or 12 knocks the other out, 9 or 10 knocks him off the cart, and 2 means the one who rolled falls off himself.')}${C.last ? `<p class="hint">${K.esc(C.last)}</p>` : ''}${K.diceBtn('xbook', C.turn === 'you' ? 'Your blow' : 'The farmer\u2019s blow', 2, 'cart:roll')}`; },
  boat(c, st, K){ const B = c.sf.boat; if(!B) return '';
    const S = 34, W = BOARD.w * S, Hh = BOARD.h * S, cell = (x, y, cls) => `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" class="${cls}"/>`;
    let svg = `<svg viewBox="-2 -2 ${W + 4} ${Hh + 4}" width="${W + 4}" height="${Hh + 4}" role="img" aria-label="The boat-race course" style="max-width:100%;height:auto">`;
    for(let y = 0; y < BOARD.h; y++) for(let x = 0; x < BOARD.w; x++) svg += `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" fill="none" stroke="currentColor" stroke-opacity=".35"/>`;
    for(const k of BOARD.rocks){ const [x, y] = k.split(',').map(Number); svg += `<rect x="${x * S + 2}" y="${y * S + 2}" width="${S - 4}" height="${S - 4}" rx="6" fill="currentColor" fill-opacity=".75"/>`; }
    for(const k of BOARD.reef){ const [x, y] = k.split(',').map(Number); svg += `<rect x="${x * S + 3}" y="${y * S + 6}" width="${S - 6}" height="${S - 12}" rx="8" fill="none" stroke="currentColor" stroke-dasharray="2 2"/><text x="${x * S + S / 2}" y="${y * S + S / 2 + 3}" font-size="8" text-anchor="middle" fill="currentColor">reef</text>`; }
    svg += `<rect x="${BOARD.start[0] * S}" y="${BOARD.start[1] * S}" width="${S}" height="${S}" fill="currentColor" fill-opacity=".2"/><text x="${BOARD.start[0] * S + S / 2}" y="${(BOARD.start[1] + 1) * S + 12}" font-size="10" text-anchor="middle" fill="currentColor">Start</text>`;
    svg += `<polyline points="${BOARD.track.map(([x, y]) => `${x * S + S / 2},${y * S + S / 2}`).join(' ')}" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>`;
    const [ox, oy] = BOARD.track[B.oar]; svg += `<circle cx="${ox * S + S / 2}" cy="${oy * S + S / 2}" r="9" fill="none" stroke="currentColor" stroke-width="3"/><text x="${ox * S + S / 2}" y="${oy * S + S / 2 + 3}" font-size="8" text-anchor="middle" fill="currentColor">oars</text>`;
    svg += `<path d="M${B.me[0] * S + 8},${B.me[1] * S + S - 8} L${B.me[0] * S + S - 8},${B.me[1] * S + S - 8} L${B.me[0] * S + S / 2},${B.me[1] * S + 6} Z" fill="currentColor"/>`;
    svg += '</svg>';
    const info = `<p class="hint">Wind from the ${WIND_NAME[B.wind]}. You may not sail straight into it; at 45\u00b0 to it you move one square; any other way you may move two. Leave the black rocks on your left (round them anticlockwise) and be first back to the start; the oared boat follows the dotted track. ${K.esc(B.last || '')}</p>`;
    if(B.phase === 'dist') return `${K.L('How far do you sail?')}${info}${svg}<div class="gopts"><button data-a="xbook" data-v="boat:d2"><span>Two squares ${DIRS[B.head]}</span></button><button data-a="xbook" data-v="boat:d1"><span>One square ${DIRS[B.head]}</span></button></div>`;
    const heads = DIRS.map((d, i) => `<button class="chip${B.head === i ? ' on' : ''}" data-a="xbook" data-v="boat:h:${i}" aria-pressed="${B.head === i}">${d}</button>`).join('');
    return `${K.L(`The boat-race: turn ${B.turn + 1}`, 'Declare your heading, then roll for the wind.')}${info}${svg}<div class="chips">${heads}</div>${K.num(c.hon) > 0 ? `<div class="chips"><button class="chip${B.honor ? ' on' : ''}" data-a="xbook" data-v="boat:honor" aria-pressed="${!!B.honor}">Spend 1 Honor: add one to the die</button></div>` : ''}${B.head != null ? K.diceBtn('xbook', `Head ${DIRS[B.head]} and roll for the wind`, 1, 'boat:roll', '1 current west, 2 backs, 3\u20135 holds, 6 veers') : ''}`; }
};
const RULINGS = [
  {k:'rDouble', q:'Phoenician rules (106): \u201cwhen both rolls are ones or sixes, go to 208\u201d. When does the game end?', a:'When the two dice show the same, both ones or both sixes', b:'When each die shows a one or a six, in any mix', why:'The words fit both: a double one or double six, or any pair of ones and sixes.'},
  {k:'rStake', q:'The Golden Fleece (401): on +3 or more you turn to 14, on \u22123 or less to 243. What becomes of the obol you staked?', a:'It comes back to you', b:'It is lost', why:'The table gives the stake for the other results but says nothing of it for these two.'},
  {k:'rOther', q:'At 218 the book says \u201cHave 1 other point\u201d after the mutineer falls to his knees. What point is that?', a:'1 Honor point, for the victory', b:'No point at all', why:'A misprint: the word that names the point is missing.'},
  {k:'rScourge', q:'At Olbia (25) you are stripped of your arms and armor to scourge yourself. Do you have them again when you leave (66)?', a:'Yes: the priests give them back', b:'No: they stay at Olbia', why:'The book takes them away and never says whether they are returned.'}
];
window.BOOKS['cr3'] = {id:'cr:3', sys:'cr', title:'Return of the Wanderer', series:'The Cretan Chronicles', start:'1', kit:[], S, fn:FN, views:VIEWS, rulings:RULINGS,
  italic:["1", "4", "16", "42", "43", "50", "52", "67", "77", "94", "101", "116", "127", "130", "139", "160", "172", "174", "176", "199", "202", "218", "224", "227", "230", "237", "240", "244", "252", "295", "298", "303", "327", "337", "339", "348", "350", "376", "383", "389", "392", "400", "409", "414", "428", "431", "437", "461", "468", "469", "471", "478", "503", "514", "516", "519", "534", "544", "550", "551", "565", "568", "572"], unreachable:[],
  /* where the book's own procedures can lead (for the test tools) */
  edges:{'106':['161','13','49','304','333','82','208'], '401':['14','243','204','141'], '13':['106','91'], '49':['106','91'], '161':['106','91'], '304':['106','91'], '243':['401'], '480':['111','501'], '515':['348','74','249'], '454':['199','378','517','79'], '435':['485','581','562'], '497':['291']},
  begin(c){ c.gold = 0; c.intel = c.intel || 0; },
  test(c, t){ const F = c.sf || {};
    if(t === 'shEven') return (+c.sh || 0) % 2 === 0;
    if(t === 'beasts3') return (+F.beastsWon || 0) >= 3;
    if(t === 'gameWon') return (F.gameItems || []).length > 0;
    if(t === 'sword') return (c.weap || []).some(isSword);
    if(t === 'shortsword') return (c.weap || []).some(w => /shortsword/i.test(w.n));
    if(t === 'helmet') return (c.arm || []).some(a => /helmet/i.test(a.n) || a.k === 'helmet');
    return undefined; },
  onEnter(c, id, H){ const F = H.F(c); const s = String(id);
    if(s === '435' && !F.boat) FN.boatStart(c, {}, H);
    if(s === '454') FN.cartStart(c, {}, H);
    if(s === '401') F.golden = null; },
  sheetRows(c){ const F = c.sf, R = [['Obols', String(+c.gold || 0)]];
    if(+c.intel) R.push(['Intelligence', String(+c.intel)]);
    if(F.woundFloor) R.push(['Asclepius\u2019 curse', 'Wounded until you pay 4 Honor']);
    if(F.steps && (F.steps.arm.length || F.steps.weap.length)) R.push(['Left on the steps', [...F.steps.arm, ...F.steps.weap].map(x => x.n).join(', ')]);
    if(F.mBonus || F.pBonus) R.push(['The cursed ring', 'Might and Protection 1 less']);
    return R; },
  extraBtn(c){ if(!c.sf.woundFloor || (+c.hon || 0) < 4) return ''; return `<div class="gopts"><button data-a="xbook" data-v="curse"><span>Pay 4 Honor to lift Asclepius\u2019 curse</span></button></div>`; },
  startLine:'You begin Return of the Wanderer at paragraph 1.',
  pdfPage(sec, np){ const n = PG[String(sec)] || 6; return Math.min(np || 999, n); }};
})();
