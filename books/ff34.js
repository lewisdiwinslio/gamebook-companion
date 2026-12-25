/* Keith Martin, Stealer of Souls (Fighting Fantasy 34, Puffin, 1988). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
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
const TK = () => fn('tick');
def(1, ch('A huge black bird plummets towards you.', ['Flee', 55], ['Stay and fight the menace', 127]));
def(2, to(188));
def(3, fight(foe('Guard', 9, 7), {win:282}));
def(4, fight(foe('Troll', 8, 9), {win:226}));
def(5, to(296));
def(6, fight([foe('First Rat Man', 5, 5), foe('Second Rat Man', 5, 6)], {skMod:-2, win:57, note:'One at a time. The stench takes 2 from your Skill for this fight only.'}));
def(7, ch('A rock-strewn chamber with straw and twigs in the far corner.', ['Enter the chamber', 354], ['Go back south and west', 314]));
def(8, lk(1, 'the gem dust'), to(287));
def(9, fn('heal', {n:2}), ch('Morning.', ['Return to the trail and set off north-west', 339], ['Open the trapdoor and investigate below', 157]));
def(10, ch('A large grey lizard with a ruff of skin-folds.', ['Attack the lizard', 360], ['Stay where you are and say hello', 86], ['Run away back south', 54]));
def(11, to(321));
def(12, luck(399, 164));
def(13, ch('Parazan leaves you a golden flask.', ['Open the flask and sip its contents now', 165], ['Keep the flask for later', [item('Golden Flask'), to(387)]]));
def(14, to(135));
def(15, ch('Two ways on.', ['Take the light, airy passage', 319], ['Open the iron gates and walk down the frosty passage', 331]));
def(16, to(188));
def(17, ch('A T-junction in a torch-lit passage.', ['Take the eastern passage', 228], ['Take the western passage', 97]));
def(18, iff(has('Bunch of Keys'), 211, 227));
def(19, drop('Ebony Key'), to(243));
def(20, gold(3), prov(2), ch('A pewter ale tankard lies on the floor.', ['Take the tankard', [item('Pewter Tankard'), to('20b')]], ['Leave it', '20b']));
def('20b', to(280));
def(21, st(-4, 'running from the Natives'), to(181));
def(22, st(-2, 'rowing hard'), to(102));
def(23, to(152));
def(24, lk(-1, 'the keening skulls'), ch('You must open one of the other doors.', ['The one in the north wall', 377], ['The one in the west wall', 205]));
def(25, flag('orcFirst'), to(185));
def(26, iff([has('Grappling Iron'), has('Rope')], 162, 42));
def(27, R6([[1, 1, 370], [2, 6, 344]], 'Roll one die'));
def(28, ch('A misshapen torturer grins and gestures you in.', ['Attack him', 92], ['Go in and talk with him', 220]));
def(29, fn('heal', {n:4}), lk(1, 'the staff of snakes'), ch('Two passageways at the end of the chamber.', ['The azure passage', 272], ['The ochre passage', 77]));
def(30, flag('noGlobe'), st(-6, 'Mordraneth\u2019s Fire Globe'), to(351));
def(31, st(-2, 'the Skeletal Illusion'), to(397));
def(32, st(-3, 'the heat'), to(362));
def(33, to(97));
def(34, iff(has('Ebony Key'), 386, 171));
def(35, ch('A dead end to the north.', ['Retrace your steps to the main north passage', 284], ['Investigate the dead end', 365]));
def(36, end('dead', 'Your mind becomes part of Mordraneth\u2019s pitiless magic.'));
def(37, st(-6, 'the spell of magical cold'), to(367));
def(38, ch('The trail splits.', ['Head north towards the hills', 238], ['Continue west along the mud track', 349]));
def(39, item('Luck Powder (3 bags)'), flag('powder', 3), fn('heal', {n:2}), to(103));
def(40, {t:'dice', d:'2d6+3', k:'bend', q:'Roll two dice and add 3: equal to or less than your Skill bends the bars'}, fn('vsSk', {k:'bend', y:326, n:312}));
def(41, ch('\u2018Fancy a little gamble then?\u2019', ['Gamble on a dice game with your Treasure', 291, 'gold>=1'], ['You have no Treasure, or are unwilling to gamble', 180]));
def(42, to(218));
def(43, fight(foe('Guard', 6, 8), {win:357}));
def(44, item('Bunch of Keys'), fn('feed44'), to(140));
def(45, iff(has('Crowbar'), 141, 396));
def(46, fn('mord46'));
def(47, st(-1, 'the flames (the Ring of Fire Resistance helps)'), to(351));
def(48, ch('What will you use against the rats?', ['A white gem', 317, has('White Gem')], ['A block of incense', 64, has('Block of Incense')], ['A silver feather', 232, has('Silver Feather')], ['An ivory statuette', 93, has('Ivory Statuette')], ['None of these: flee down the sewer', 80, ['!has:White Gem', '!has:Block of Incense', '!has:Silver Feather', '!has:Ivory Statuette']]));
def(49, ch('The chest resists your crowbar.', ['Try again to open it', 316], ['Give up and open the door at the south end of the passage', 124]));
def(50, iff(has('Block of Incense'), 234, 305));
def(51, ch('Beyond the illusory wall.', ['The passageway going south', 42], ['The narrow passageway north to the daylight-filled chamber', 385]));
def(52, ch('An etched stone face opens its eyes.', ['A door in the east wall', 313], ['A door in the south wall', 121]));
def(53, to(339));
def(54, st(-2, 'running'), to(349));
def(55, flag('fled'), st(-2, 'the bird\u2019s talons'), to(127));
def(56, ch('\u2018An evil shrine to the south-west.\u2019', ['Ask him about the scroll', 302, has('Scroll')], ['Take your leave and head off southwards', 250]));
def(57, ch('The Rat Men\u2019s room.', ['Make a thorough search of the room', 259], ['Get out now and head back southwards', 303]));
def(58, fn('eat'), R6([[1, 2, 265], [3, 6, 375]], 'Roll one die to push open the trapdoor'));
def(59, iff('f:orc98', fight(foe('Second Orc', 5, 6), {win:264}), fight([foe('First Orc', 5, 4), foe('Second Orc', 5, 6)], {win:264, note:'One at a time, in the doorway.'})));
def(60, st(-2, 'his dagger'), to(3));
def(61, note('Alsander has taught you his spells: you may cast each one only once.'), to(281));
def(62, to(247));
def(63, iff('f:wearBronze', 126, 190));
def(64, st(-1, 'the rats\u2019 bites'), to(251));
def(65, ch('Scattered piles of debris.', ['Search the debris', 343], ['Leave and set off west along the passageway', 97]));
def(66, {t:'stD', d:'1d6+1', why:'the icy darts'}, to(321));
def(67, ch('He wants an offering.', ['Offer the silver feather', 83, has('Silver Feather')], ['Offer some other item', 235]));
def(68, to(287));
def(69, to(367));
def(70, to(240));
def(71, prov(-1), ch('The herbalist would like to help.', ['Ask him the way to the Iron Crypts', 56], ['Ask him about the scroll', 302, has('Scroll')], ['Take your leave and retrace your steps towards the south', 250]));
def(72, to(160));
def(73, ch('The Orcs\u2019 room.', ['Open the north door', 346], ['Open the east door', 4], ['Search the room', 137]));
def(74, ch('None of the Troll\u2019s keys will fit the door.', ['Try using the phial of White Oil', 138, has('Phial of White Oil')], ['Give up and try the west door', 358], ['Give up and go south', 283]));
def(75, to(43));
def(76, iff('f:torturerBurn', fight(foe('Half-Ogre Torturer', 8, 8), {win:273, note:'Alsander\u2019s fire has already cost him 6 Stamina.'}), fight(foe('Half-Ogre Torturer', 8, 14), {win:273})));
def(77, ch('The walls are moving in to crush you!', ['Cast a spell', 372], ['Use an item from your backpack', 45], ['Run as fast as you can and hope', 396]));
def(78, st(-4, 'Mordraneth\u2019s ball of lightning'), flag('spellRuined'), ch('The steps.', ['The left-hand set of steps to the balcony', 332], ['The right-hand set of steps up', 63]));
def(79, to(46));
def(80, st(-1, 'the rat-pack'), to(251));
def(81, iff(has('Crowbar'), 49, 233));
def(82, lk(-1, 'the evil emanation'), to(123));
def(83, drop('Silver Feather'), flag('birdman'), to(292));
def(84, fight(foe('Stone Golem', 8, 11), {onHit:'golem', win:287, note:'Each time you hit it, roll one die: on 1 or 2 your blow does no damage.'}));
def(85, iff('prov>=1', ch('You must eat another meal or lose all but 1 Stamina.', ['Eat a meal', [prov(-1), to('85b')]], ['Do not', [fn('st1'), to('85b')]]), [fn('st1'), to('85b')]));
def('85b', end('dead', 'Absorbed into the stone wall by the Stone Shapeshifter.'));
def(86, ch('The lizard wants you to kill the Giant Stormbirds.', ['Say you\u2019ve already killed one Stormbird', 378, 'f:stormbird'], ['Agree to help the lizard', 256], ['Refuse to help', 119]));
def(87, fn('melee', {foes:[['First Hobgoblin', 5, 6], ['Second Hobgoblin', 6, 7]], front:2, w:135}));
def(88, prov(-2), to(53));
def(89, {t:'gold', n:'1d6', q:'Roll one die: the Gold Pieces you win'}, to(254));
def(90, ch('The rusty lock and hinges.', ['Try smashing down the door', 210], ['Try an Ebony Key', 275, has('Ebony Key')], ['Try the bunch of keys', 74, has('Bunch of Keys')], ['Try the phial of White Oil', 138, has('Phial of White Oil')], ['Give up and try the west door', 358], ['Give up and head south down the passage', 283]));
def(91, ch('Chain-mail and a crowbar.', ['Take both', [item('Chain-mail', 'Crowbar'), fn('chainmail'), to(245)]], ['Take the chain-mail', [item('Chain-mail'), fn('chainmail'), to(245)]], ['Take the crowbar', [item('Crowbar'), to(245)]], ['Take neither', 245]));
def(92, fight(foe('Half-Ogre Torturer', 8, 14), {win:44}));
def(93, to(152));
def(94, fn('globeDuel', {y:222, n:174}));
def(95, flag('medalDead'), ch('Two passageways.', ['The blue passageway', 261], ['The violet passageway', 150]));
def(96, gold(8), prov(6), to(229));
def(97, ch('A door with an ornate bronze plaque, and a side-passage.', ['Open the southern door', 124], ['Investigate the east door marked DANGER! KEEP OUT!', 172]));
def(98, flag('orc98'), to(59));
def(99, ch('A 15-foot length of rope in a crate.', ['Take the rope', [item('Rope'), to('99b')]], ['Leave it', '99b']));
def('99b', ch('Beyond the north door.', ['Continue north', 284], ['Investigate the door at the end of the side-passage east', 304]));
def(100, fight(foe('Skeleton Man', 8, 6), {win:241}));
def(101, lk(1, 'the shaman\u2019s advice'), ch('In the morning.', ['Ask Alkandi about the Message Scroll', [fn('scrollNum')], has('Message Scroll')], ['Take your leave and head north to the crossroads', 181]));
def(102, ch('A giant in green, his hair a tangle of kelp.', ['Attack him', 240], ['Greet him in return', 328], ['Run away to the west', 257]));
def(103, ch('A crossroads: a skull on a pole to the north, bloodied feathers to the south.', ['Go north', 327], ['Go west', 181], ['Go south', 128]));
def(104, ch('A Goblin stands idly by the railinged gates.', ['Keep still and do nothing', 88], ['Make some slight noise while staying out of sight', 348]));
def(105, ch('What will you take out?', ['A pewter ale tankard', 276, has('Pewter Tankard')], ['A pair of bone dice', 41, has('Bone Dice')], ['Both items', 276, [has('Pewter Tankard'), has('Bone Dice')]]));
def(106, ch('The passageway branches.', ['Go east', 253], ['Go north', 155]));
def(107, ch('A sleeping man in chain-mail.', ['Leave him and open the southern door', 245], ['Kill him', 290], ['Wake him and try to talk with him', 43]));
def(108, iff(has('Bunch of Keys'), 289, 369));
def(109, end('dead', 'The snakes\u2019 venom.'));
def(110, flag('mordHurt'), to(46));
def(111, to(150));
def(112, fight(foe('Spectre', 7, 7), {onWound:'spectre', win:189, note:'Each time the Spectre hits you, lose 1 Skill permanently.'}));
def(113, ch('A door you might knock down.', ['Try battering down the door', 294], ['Return to the main passage and open the door at the end', 124]));
def(114, to(393));
def(115, to(203));
def(116, to(356));
def(117, gold(5), luck(237, 279));
def(118, item('Message Scroll'), flag('scroll350'), note('The date on the scroll: 350.'), prov(3), to(257));
def(119, lk(-1, 'the lizard\u2019s curse'), to(54));
def(120, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 6)], {win:300, note:'One at a time, in the doorway.'}));
def(121, ch('Guttural talk and raucous laughter beyond the door.', ['Head back north', 376], ['Open the door, sword in hand, to fight', 25], ['Open the door without your sword readied, to talk', 209]));
def(122, ch('A high cavern with fungi.', ['Continue on westwards', 51], ['Try eating one or two of the fungi', 345]));
def(123, ch('A small room with a decanter of wine, cheeses and a fruit pie.', ['Eat a meal from the table and take the cheese', [fn('heal', {n:2}), prov(1), to(50)]], ['Do not eat', 50]));
def(124, ch('A chamber of blue torches and a fountain.', ['Drink some water from the fountain', 306], ['Toss a Gold Piece into the fountain and make a wish', 177, 'gold>=1'], ['Open the west door', 373], ['Cross to the east door and look round it', 28]));
def(125, ch('A shimmering figure offers a blessing.', ['Let the figure touch you', 398], ['Run to the yellow-green passage', 307], ['Run to the azure passage', 272], ['Run to the ochre passage', 77]));
def(126, st(-1, 'the flames (the Ring of Fire Resistance helps)'), to(46));
def(127, fight(foe('Giant Stormbird', 8, 12), {win:[flag('stormbird'), to(167)]}));
def(128, st(-2, 'hacking through the undergrowth'), ch('Two dark-skinned men with spears.', ['Attack them', 310], ['Try to greet them in some way', 168], ['Offer them a Gold Piece', 224, 'gold>=1']));
def(129, to(268));
def(130, gold(4), ch('A bunch of keys on the table.', ['Take the keys', [item('Bunch of Keys'), to(260)]], ['Leave them', 260]));
def(131, ch('Two slumped bodies in a dank cell.', ['Try to open the door and help them', 18], ['Turn back and go south', 227]));
def(132, to(17));
def(133, to(188));
def(134, sk(1, 'the blessing'), lk(1, 'the blessing'), ch('Two exits.', ['The airy, light exit-passage', 319], ['The dark-brown, earthy way out', 247]));
def(135, ch('A man tied to a chair in the cottage.', ['Look more closely round the room', 215], ['Go in and untie the man', 183], ['Ignore him and head back south', 250]));
def(136, ch('A faintly carved wall-carving.', ['Look closely at the wall-carving', 216], ['Follow the passage north', 184], ['Take the passage east', 72], ['Retrace your steps back south', 129]));
def(137, gold(6), fn('regain137'), ch('The Orcs\u2019 room.', ['Go back to the north', 346], ['Open the east door', 4]));
def(138, drop('Phial of White Oil'), item('Block of Incense', 'Block of Incense', 'Block of Incense'), ch('Three blocks of incense.', ['Try opening the western door', 358], ['Press on southwards', 283]));
def(139, to(245));
def(140, to(325));
def(141, to(296));
def(142, flag('mordHurt'), to(46));
def(143, item('Jar of Ointment'), to(249));
def(144, st(-2, 'lack of sleep'), to(101));
def(145, ch('A slim body encrusted with stalagmites.', ['Chip away the deposit', 266], ['Do not bother, press onwards', 156]));
def(146, ch('\u2018Hey! Don\u2019t leave me here!\u2019', ['Go on through the door and up the stairs', 58], ['Check carefully where you heard the voice', 334]));
def(147, to(333));
def(148, ch('An Orc thanks you and takes a leather pouch.', ['Leave this room and head west along the passage', 97], ['Attack the single Orc remaining', 380], ['Talk to the Orc', 33]));
def(149, ch('Darkness and fear close in.', ['Cast a Dispel Illusion spell', [fn('useSp', {s:'illusion'}), to(391)], 'f:sp_illusion'], ['Cast a Dispel Fear spell', [fn('useSp', {s:'fear'}), to(200)], 'f:sp_fear'], ['Flee into the darkness', 382]));
def(150, fn('fear', {n:1, st:2}), ch('A mammoth Spider of exceptional illusion.', ['Use a Dispel Illusion spell', [fn('useSp', {s:'illusion'}), to(371)], 'f:sp_illusion'], ['Fight the monster with your sword', 175]));
def(151, st(-3, 'strangulation'), to(46));
def(152, ch('The passageway forks.', ['The yellow-green one', 307], ['The one filled with rainbow-coloured light', 125]));
def(153, ch('A bronze ring and a platinum amulet.', ['Take both', [item('Bronze Ring', 'Platinum Amulet'), flag('wearBronze'), to(124)]], ['Take the Bronze Ring', [item('Bronze Ring'), flag('wearBronze'), to(124)]], ['Take the Platinum Amulet', [item('Platinum Amulet'), to(124)]], ['Take neither', 124]));
def(154, ch('The passageway divides.', ['Investigate the chamber at the end of the tunnel north', 385], ['Continue westwards', 274]));
def(155, to(385));
def(156, ch('A T-junction.', ['Head east', 285], ['Head west', 356]));
def(157, iff('prov>=1', ch('A long descent.', ['Eat a meal', [prov(-1), to('157b')]], ['Lose 2 Stamina instead', [st(-2, 'hunger'), to('157b')]]), [st(-2, 'hunger'), to('157b')]));
def('157b', luck(388, 85));
def(158, luck(239, 338));
def(159, st(-2, 'the centipede'), to(337));
def(160, ch('Something lumbers about in a lit chamber.', ['Enter the chamber', 225], ['Turn back and set off towards the west', 255]));
def(161, to(185));
def(162, ch('A headband of black cotton embroidered with a spider.', ['Take and wear the Spider Headband', [item('Spider Headband'), to(42)]], ['Leave it', 42]));
def(163, item('Chain-mail'), fn('chainmail'), to(245));
def(164, sk(-1, 'the scything blade'), st(-6, 'the scything blade'), ch('You come round.', ['Try again to open the chest', 246], ['Go back and open the door at the southern end', 124]));
def(165, to(387));
def(166, st(-6, 'the Fire Globe'), to(110));
def(167, iff('f:fled', 347, 223));
def(168, to(208));
def(169, fight(foe('Skeletal Warrior', 10, 10), {win:236}));
def(170, flag('medalDead'), st(-1, 'the shock'), flag('lessShock'), to(203));
def(171, to(114));
def(172, iff(has('Ebony Key'), 201, 113));
def(173, end('dead', 'The snakes\u2019 venom.'));
def(174, iff('f:wearBronze', 297, 30));
def(175, iff(has('Spider Headband'), 198, 394));
def(176, to(188));
def(177, ch('The liquid is acid.', ['Open the west door', 373], ['Look round the east door', 28]));
def(178, ch('A small black wooden box with brass clasps.', ['Open the box', 374], ['Go back to the southern passage and open the door at the end', 227], ['Look for the secret door the man mentioned', 98]));
def(179, to(283));
def(180, R6([[1, 3, 185], [4, 6, 254]], 'Roll one die: 1 to 3 and the Orcs get nasty'));
def(181, fn('eat'), ch('A small building of grey rock to the west.', ['Make for the building', 379], ['Continue on the trail', 53]));
def(182, ch('Fish stew for two meals.', ['Eat both meals', [fn('heal', {n:8}), to('182b')]], ['Eat one meal', [fn('heal', {n:4}), to('182b')]], ['Eat nothing', '182b']));
def('182b', ch('After you have eaten and rested.', ['Return westwards to the trail', 257], ['Search the cave', 301]));
def(183, st(-4, 'the tripwire weight'), to(71));
def(184, ch('A door with a foetid smell beyond.', ['Open the door and see what lies beyond', 6], ['Retrace your steps back south', 303]));
def(185, fn('melee', {foes:[['First Orc', 4, 5], ['Second Orc', 4, 4], ['Third Orc', 4, 5]], front:2, w:73, first:'orcFirst'}));
def(186, to(292));
def(187, ch('An adversary who used magic.', ['Search the bodies', 353], ['Try the east door in the Orc\u2019s room', 123], ['Look through the south door the Dark Priest entered by', 82]));
def(188, fn('spells188'));
def(189, ch('Three passageways from the hall of tombs.', ['The green passage', 395], ['The rainbow-coloured passage', 125], ['The yellow-green passage', 307]));
def(190, st(-6, 'the Fire Globe'), to(46));
def(191, ch('Two Hobgoblins fight each other behind the cottage.', ['Leave them to it and retrace your steps south', 250], ['Move in and attack them', 87], ['Stay where you are and try to keep out of sight', 311]));
def(192, lk(1, 'the good omen'), ch('The next morning.', ['Head east to the trail and set off north-west', 339], ['Open the trapdoor and see what is below', 157]));
def(193, to(285));
def(194, ch('Choking smoke in the corridor.', ['Search the room', 130], ['Open the eastern door', 260]));
def(195, st(-2, 'the spear trap'), to(283));
def(196, ch('\u2018Oh, right, Urzak sent you.\u2019', ['Attack the young man', 3], ['Open the west door of the dining room and leave', 17], ['Say you don\u2019t know the way, and ask for directions', 320]));
def(197, iff(has('Bronze Ring'), 263, 32));
def(198, to(269));
def(199, st(-4, 'the ball of lightning'), ch('You are running very fast.', ['The left-hand set of steps up to the balcony', 384], ['The right-hand set', 142]));
def(200, ch('Faint patches of coloured light.', ['The brown passage', 362], ['The grey passage', 112]));
def(201, ch('Pitch-darkness beyond.', ['Enter the room', 392], ['Return to the main passage and open the door at the end', 124]));
def(202, {t:'dice', d:'2d6+1', k:'rush', q:'Roll two dice and add 1: equal to or less than your Skill'}, fn('vsSk', {k:'rush', y:11, n:66}));
def(203, ch('A passageway.', ['Travel west', 314], ['East and then north', 7]));
def(204, drop('Golden Flask'), item('Potion of Healing (2 doses)'), flag('heal', 2), R6([[1, 2, 100], [3, 6, 156]], 'Roll one die'));
def(205, ch('A T-junction.', ['South', 268], ['North', 136]));
def(206, {t:'dice', d:'2d6', k:'climb', q:'Roll two dice: equal to or less than your Skill to reach the nest'}, fn('climb206'));
def(207, fight(foe('Skull Crab', 6, 6), {skMod:-2, win:70, note:'Fighting in a rowing-boat: 2 less Skill for this fight.'}));
def(208, fn('heal', {n:3}), ch('\u2018Perhaps some trade between us would bond our friendship.\u2019', ['Trade some Treasure', 329, 'gold>=1'], ['You have no Treasure or are unwilling to trade', 258]));
def(209, ch('\u2018Wozzis? Wanna drink?\u2019', ['Attack them', 185], ['Sit down at their table for a drink', 359]));
def(210, to(283));
def(211, ch('One prisoner is dead, the other very sick.', ['Try offering him food and water', 242], ['Leave him and head south', 227]));
def(212, ch('He twirls his dagger, distrustful.', ['Attack him', 3], ['Say the people upstairs sent you', 196], ['Say you\u2019re a tradesman', 60]));
def(213, to(188));
def(214, to(150));
def(215, to(71));
def(216, lk(-1, 'the fear of the carving'), ch('The carving fills you with fear.', ['Take the north passage', 184], ['Take the east passage', 72], ['Take the south passage', 129]));
def(217, fn('lose217'), ch('The Orcs celebrate.', ['Stay with them as they drink', 254], ['Slip out through the door in the east wall', 4]));
def(218, ch('Two doors, one on each side.', ['Open the east door', 90], ['Open the west door', 358], ['Ignore the doors and carry on south', 283]));
def(219, R6([[1, 3, 107], [4, 6, 75]], 'Roll one die'));
def(220, ch('Mehrabian jingles a bunch of keys.', ['Attack the half-Ogre', 92], ['Wait for him to come back with his prisoner', 383]));
def(221, ch('The snakes vanish.', ['The azure passage', 272], ['The ochre passage', 77]));
def(222, flag('mordHurt6'), to(351));
def(223, fn('heal', {n:99}), to(143));
def(224, gold(-1), flag('gaveGold'), fn('heal', {n:2}), to(208));
def(225, fight(foe('Ogre', 8, 10), {win:20}));
def(226, ch('The Troll\u2019s room.', ['Head back west', 194], ['Search the room', 130], ['Open the east door', 260]));
def(227, to(59));
def(228, ch('Angry cries and clashing metal beyond a scarred door.', ['Push the door open and investigate the fight', 262], ['Turn back and head west along the passage', 97]));
def(229, ch('A shimmering grey chamber in the Empire of Illusions.', ['The red passage', 197], ['The yellow passage', 362], ['The black passage', 149]));
def(230, fight(foe('Skeletal Illusion', 7, 12), {win:381}));
def(231, st(-1, 'the spell (the Ring of Fire Resistance helps)'), to(110));
def(232, st(-1, 'the rats\u2019 bites'), to(251));
def(233, to(124));
def(234, item('Incense Burner'), note('While you carry the burner, you may burn a block of incense at any time outside a fight to regain 3 Stamina.'), to(305));
def(235, to(322));
def(236, to(52));
def(237, iff(has('Silver Medallion'), 192, 9));
def(238, ch('A small cave in the hills.', ['Settle down to sleep immediately', 337], ['Check under the rocks on the floor first', 159]));
def(239, ch('The Sprite begs for its life.', ['Break the little pest\u2019s neck', 278], ['Spare his life', 39]));
def(240, fight(foe('Sea Giant', 10, 17), {win:ch('The Sea Giant is dead.', ['Go west along the trail', 257], ['Go north, the way the giant came from', 182])}));
def(241, to(156));
def(242, prov(-1), ch('A loosened brick in the wall.', ['Investigate the loose brick', 178], ['Go back and investigate the door at the end of the southern passage', 227], ['Go back and look for the secret door the man mentioned', 98]));
def(243, luck(146, 271));
def(244, fn('globeDuel', {y:199, n:78}));
def(245, ch('A table laid with food.', ['Sit down and eat some food', 324], ['Open the east door', 248], ['Open the west door', 17]));
def(246, iff(has('Ebony Key'), 355, 81));
def(247, ch('A yellow skeletal figure glides at you.', ['Fight the Skeletal Illusion', 397], ['Run for the blue passage', 361], ['Run for the violet passage', 31]));
def(248, ch('A young red-haired man twirls a dagger.', ['Attack the young man', 3], ['Say the people upstairs sent you', 196], ['Say you\u2019re a tradesman', 60]));
def(249, ch('A giant Skull Crab snaps at your oar.', ['Fight the creature', 207], ['Throw some food at it', 270, 'prov>=1'], ['Try to row to shore quickly and get away', 22]));
def(250, ch('Back at the crossroads.', ['Turn west along the unmarked trail', 181], ['Go south past the bloodied feathers', 128]));
def(251, st(-2, 'the rats\u2019 bites'), to(152));
def(252, luck(151, 308));
def(253, to(354));
def(254, ch('The Orcs fall into a drunken stupor.', ['Search the room', 137], ['Open the north door', 346], ['Open the east door', 4]));
def(255, ch('A T-junction with an indistinct wall-carving.', ['Stop and look carefully at the carving', 216], ['Take the north passage', 184], ['Take the south passage', 129]));
def(256, to(206));
def(257, prov(-2), to(38));
def(258, iff('f:gaveGold', [item('Ebony Key'), to(101)], 144));
def(259, st(-2, 'the foul atmosphere'), gold(2), item('Grappling Iron', 'Snake Glove'), lk(1, 'the Snake Glove'), to(303));
def(260, ch('The door won\u2019t open.', ['Use the Ebony Key', 19, has('Ebony Key')], ['You don\u2019t have it, or would rather not use it', 243]));
def(261, ch('A vast Blue Dragon lifts its head.', ['Attack the Dragon with your sword', 214], ['Cast a Dispel Illusion spell', [fn('useSp', {s:'illusion'}), to(111)], 'f:sp_illusion'], ['Run back down the passage', 341]));
def(262, ch('Two Orcs fight each other.', ['Leave them to it and head west along the passage', 97], ['Help one Orc against the other', 148], ['Fight both Orcs', 363]));
def(263, flag('wearBronze'), to(362));
def(264, gold(1), ch('A lice-ridden chamber.', ['Open the easterly door', 315], ['Open the door to the south', 333]));
def(265, fight(foe('Orc', 5, 5), {win:99}));
def(266, fn('eatOrLose'), ch('A slender flask of white metal.', ['Investigate the flask', 204], ['Leave it unopened', 156]));
def(267, ch('A storeroom with a pile of human-sized skulls.', ['Search through the pile of skulls', 24], ['Return to the goblin room and open the north door there', 377], ['Return to the goblin room and open the west door there', 205]));
def(268, to(366));
def(269, ch('Mordraneth on his balcony, preparing a spell.', ['Cast a Speed spell', [fn('useSp', {s:'speed'}), to(244)], 'f:sp_speed'], ['Cast a Fire Globe spell', [fn('useSp', {s:'globe'}), to(94)], 'f:sp_globe'], ['Race up the left-hand set of stone steps', 332], ['Race up the right-hand set of stone steps', 63]));
def(270, prov(-1), to(102));
def(271, end('dead', 'The acid smoke leaves only a pile of gleaming white bones.'));
def(272, to(296));
def(273, fn('feed44'), to(140));
def(274, to(218));
def(275, ch('The Ebony Key doesn\u2019t fit.', ['Try the bunch of keys', 74, has('Bunch of Keys')], ['Try the phial of white oil', 138, has('Phial of White Oil')], ['Give up and try the west door', 358], ['Give up and go to the south', 283]));
def(276, to(185));
def(277, ch('Iron bars bar the entrance to the crypt.', ['Try to bend them by sheer strength', 40], ['Wait, keeping out of sight', 104]));
def(278, sk(-1, 'the silver shards'), st(-2, 'the silver shards'), to(103));
def(279, st(-3, 'the nightmare'), ch('Early morning.', ['Get back to the trail leading north-west', 339], ['Open the trapdoor and explore below', 157]));
def(280, fight(foe('Cave Snake', 6, 7), {skMod:-2, win:330, note:'Waist-deep in water and holding your lantern: 2 less Skill for this fight.'}));
def(281, fight([foe('First Dark Elf', 8, 6), foe('Second Dark Elf', 7, 5)], {win:96, note:'One at a time, in the doorway.'}));
def(282, ch('The guard is dead.', ['Search the room the guard was occupying', 132], ['Leave through the west door of the dining room', 17]));
def(283, ch('Footprints in the dark lead to a door with a small iron grille.', ['Investigate this door', 131], ['Continue south', 227]));
def(284, ch('A T-junction in the dark passages.', ['Go westwards', 154], ['Go eastwards', 7]));
def(285, ch('The dread stench of death.', ['Retrace your steps west', 356], ['Enter the chamber', 335]));
def(286, to(84));
def(287, ch('An east-west passageway.', ['The western passage turning south', 218], ['Head west', 106]));
def(288, gold(3), item('Rose Pearl', 'Silver Medallion'), note('The rose pearl is worth 12 Gold Pieces.'), to(349));
def(289, flag('torturerBurn'), to(76));
def(290, lk(-1, 'a cowardly act'), ch('The guard is dead.', ['Search the room', 91], ['Leave and take the southern door in the next room', 245]));
def(291, fn('gamble'));
def(292, ch('The Birdman has flown away.', ['Travel south and west, back the way you came', 314], ['Go westwards along the other passage from the roost', 122]));
def(293, item('Silver Ring'), to(114));
def(294, st(-2, 'battering the door'), ch('Inky blackness beyond.', ['Enter this dark, forbidding room', 392], ['Return to the main passage and open the door at the end', 124]));
def(295, to(188));
def(296, fn('fear', {n:1, st:2}), fight(foe('Death Skull', 9, 10), {win:15, note:'Fear: 1 less Skill for this fight (unless you dispel it).'}));
def(297, flag('noGlobe'), st(-1, 'the Fire Globe (the Ring of Fire Resistance helps)'), to(351));
def(298, ch('Your spell was useless; the walls close in fast!', ['Use an item from your backpack', 45], ['Run flat out and pray', 396]));
def(299, sk(-1, 'the cursed bracelet'), st(-2, 'the cursed bracelet'), to(123));
def(300, ch('A pair of bone dice.', ['Take the bone dice', [item('Bone Dice'), to('300b')]], ['Leave them', '300b']));
def('300b', ch('Three other doors.', ['The north door', 377], ['The west door', 205], ['The south door', 267]));
def(301, gold(5), prov(4), to(257));
def(302, lk(1, 'the herbalist\u2019s advice'), gold(2), to(250));
def(303, ch('The junction by the wall-carving.', ['The passage leading east', 72], ['The passage leading south', 129]));
def(304, ch('A sealed jar of sweet fruit preserve.', ['Take it', [prov(1), to('304b')]], ['Leave it', '304b']));
def('304b', ch('The small food store.', ['Go back westwards and take the northern passage', 284], ['Open a door in the north wall', 35]));
def(305, fn('heal', {n:2}), ch('A landing lit by a flambeau.', ['Stay still and listen for noise', 27], ['Open the east door', 219], ['Open the southern door', 245]));
def(306, st(-2, 'the acid'), ch('The acid fountain.', ['Open the west door', 373], ['Look round the half-open east door', 28]));
def(307, ch('A chamber full of hissing snakes.', ['Cast a Dispel Illusion spell', [fn('useSp', {s:'illusion'}), to(221)], 'f:sp_illusion'], ['Hold out a hand wearing a glove', 29, has('Snake Glove')], ['Run across the room to the ochre passage', 173], ['Run across the room to the azure passage', 109]));
def(308, end('dead', 'Driven into madness by Mordraneth\u2019s bolus.'));
def(309, fn('strip309'), to(62));
def(310, fn('melee', {foes:[['First Native', 6, 7], ['Second Native', 7, 6]], front:2, w:21, poison:true}));
def(311, luck(14, 87));
def(312, st(-2, 'the strain'), to(104));
def(313, st(-3, 'the electrical shock'), fn('fear', {n:1, st:0}), to(121));
def(314, to(218));
def(315, R6([[1, 1, 147], [2, 6, 333]], 'Roll one die'));
def(316, st(-3, 'ripping off the lid'), fn('eatOrLose'), to(153));
def(317, st(-1, 'the rats\u2019 bites'), to(251));
def(318, st(-6, 'the Fire Globe'), to(351));
def(319, st(-2, 'the wrench to your arm'), luck(62, 309));
def(320, to(17));
def(321, fight(foe('Dark Priest', 9, 12), {win:187}));
def(322, to(292));
def(323, ch('\u2018Give me a gem!\u2019', ['Give it a gem', 8, has('White Gem')], ['Prepare yourself to fight the statue', 84]));
def(324, fn('heal', {n:3}), ch('A young red-haired man strolls out with a dagger.', ['Attack him', 3], ['Ignore him and continue eating', 212], ['Ignore him and leave through the west door', 17], ['Say the people upstairs sent you', 196], ['Say you\u2019re a tradesman', 60]));
def(325, to(188));
def(326, to(120));
def(327, iff(has('Jar of Ointment'), [drop('Jar of Ointment'), to(191)], [st(-3, 'insect bites'), to(191)]));
def(328, ch('\u2018Would you care for food and shelter?\u2019', ['Accept his offer', 118], ['Decline and set off west along the trail', 257]));
def(329, fn('shop'));
def(330, ch('An unusual stalagmite formation.', ['Stop and examine it more closely', 145], ['Press on south', 156]));
def(331, ch('A charnel-house of unburied skeletons.', ['Take the light, airy way out', 319], ['Take the dark-brown, earthy exit-passage', 247], ['Stay and say a prayer for the souls of the dead', 134]));
def(332, iff('f:wearBronze', 47, 318));
def(333, ch('A plain darkwood door on the west side.', ['Open the door to the west', 34], ['Press on eastwards', 364]));
def(334, item('Magical Sword'), st(-2, 'the corrosive smoke'), note('The Magical Sword adds 1 to your Skill in combat (even above Initial), and after each fight in which you were wounded it restores 1 Stamina.'), to(58));
def(335, ch('A skeletal figure with an ice-blue two-handed sword.', ['Flee to the west', 116], ['Move in to attack it', 169]));
def(336, to(188));
def(337, fn('eatOrLose'), to(10));
def(338, fn('sprite338'), to(103));
def(339, to(120));
def(340, st(-2, 'the statue\u2019s blow'), SK(68, 286, 'Roll two dice: equal to or less than your Skill'));
def(341, end('dead', 'Mordraneth\u2019s lightning bolt.'));
def(342, ch('A brown passage, growing blacker one way and green the other.', ['The blacker way', 149], ['The green way', 395]));
def(343, gold(2), st(-2, 'Horace the rat'), to(97));
def(344, ch('You hear nothing.', ['Open the eastern door', 219], ['Open the southern door', 245]));
def(345, st(-4, 'the strange fungi'), to(51));
def(346, to(4));
def(347, to(249));
def(348, fight([foe('First Goblin', 5, 6), foe('Second Goblin', 6, 5)], {win:326, note:'One at a time, in the side-tunnel.'}));
def(349, iff('gold>=1', 158, iff(has('Rose Pearl'), 158, 103)));
def(350, to(181));
def(351, iff(has('Silver Ring'), 79, 252));
def(352, to(152));
def(353, gold(1), ch('The Dark Priest wears a gold bracelet.', ['Take the Dark Priest\u2019s bracelet', 299], ['Look through the south door in the Orc\u2019s room', 82], ['Try the door to the east in the Orc\u2019s room', 123]));
def(354, ch('A Birdman eyes you from his perch.', ['Attack him', 186], ['Talk with him', 322], ['Offer him a gift of some kind', 67]));
def(355, drop('Ebony Key'), to(153));
def(356, ch('A faint singing from a vaulted chamber.', ['Enter the chamber', 36], ['Retrace your steps back east', 193]));
def(357, item('Crowbar'), luck(163, 139));
def(358, luck(179, 195));
def(359, iff('has:Pewter Tankard|has:Bone Dice', 105, 161));
def(360, lk(-1, 'the curse'), to(54));
def(361, st(-2, 'the Skeletal Illusion'), to(397));
def(362, fight(foe('Eagle-Illusion', 7, 8), {skMod:-2, win:342, note:'Floating in mid-air: 2 less Skill for this fight.'}));
def(363, fight([foe('First Orc', 5, 3), foe('Second Orc', 5, 4)], {mode:'all', win:65, note:'Both together.'}));
def(364, ch('A door marked with a black and amber cross.', ['Open the door', 393], ['Go back west and investigate the other door', 34]));
def(365, iff([has('Silver Medallion'), '!f:medalDead'], 170, 389));
def(366, ch('\u2018Give me a gem.\u2019', ['Attack the statue', 84], ['Give the statue a gem', 8, has('White Gem')], ['Do nothing for the moment', 323], ['Try to run past the statue to the stairs', 340]));
def(367, fight(foe('Dark Priest', 9, 13), {win:117}));
def(368, fight(foe('Giant Stormbird', 7, 12), {win:288}));
def(369, to(76));
def(370, ch('Snoring behind the door to the east.', ['Open it', 107], ['Open the south door instead', 245]));
def(371, flag('spider4'), to(175));
def(372, fn('spellCount'));
def(373, to(28));
def(374, item('Potion of Healing (1 dose)'), flag('heal1', 1), to(98));
def(375, to(99));
def(376, ch('Choking smoke from the stone face.', ['Rush in with your sword in hand', 25], ['Enter without your weapon readied', 209]));
def(377, ch('A T-junction.', ['Go west', 255], ['Go east', 160]));
def(378, to(256));
def(379, ch('A man chained beside an altar begs your help.', ['Attack him', 69], ['Approach and help him', 390], ['Stay where you are and look around you', 37]));
def(380, fight(foe('Orc', 5, 3), {win:65}));
def(381, ch('Two passageways.', ['The blue passageway', 261], ['The violet one', 150]));
def(382, fn('fear', {n:1, st:2}), to(112));
def(383, ch('Mehrabian drags out an old man in chains.', ['Attack the half-Ogre', 76], ['Help the old man', 108]));
def(384, iff('f:wearBronze', 231, 166));
def(385, fight(foe('Razorbeak Bird', 8, 7), {win:26}));
def(386, ch('A sealed chest on a central plinth.', ['Enter this room and open the chest', 293], ['Leave it and head back east', 114]));
def(387, ch('A swarm of plague rats bursts from the sewer.', ['Cast a Speed spell', [fn('useSp', {s:'speed'}), to(23)], 'f:sp_speed'], ['Cast a Dispel Illusion spell', [fn('useSp', {s:'illusion'}), to(352)], 'f:sp_illusion'], ['Fight the rats', 80], ['Search your backpack for something to use against the rats', 48], ['Run towards the light as fast as you can', 251]));
def(388, to(277));
def(389, fight(foe('Beetle-Illusion', 5, 6), {onWound:'beetle', win:115, note:'Each time it bites you, roll one die: on 1 to 3 its acid costs you 1 more Stamina.'}));
def(390, st(-6, 'the sphere of blackness'), to(367));
def(391, to(382));
def(392, fight(foe('Diadrone', 8, 12), {win:12}));
def(393, fight(foe('Orc', 5, 6), {win:202, note:'If you win, turn immediately to 202 without any further action.'}));
def(394, iff('f:spider4', fight(foe('Spider-Illusion', 8, 8), {win:269, note:'Your spell has already cost it 4 Stamina.'}), fight(foe('Spider-Illusion', 8, 12), {win:269})));
def(395, to(13));
def(396, end('dead', 'Crushed by the illusion of enclosed spaces.'));
def(397, iff([has('Silver Medallion'), '!f:medalDead'], 95, 230));
def(398, sk(1, 'the blessing'), fn('heal', {n:4}), fn('lkOver'), ch('Three passages.', ['The yellow-green passage', 307], ['The azure passage', 272], ['The ochre passage', 77]));
def(399, to(246));
def(400, end('win', 'Mordraneth falls; the souls are freed, and the way to the open air and Captain Garaeth lies before you.'));
const PG0 = 11, PGN = 114;
const PG = [0,  13,  14,  14,  14,  14,  15,  15,  15,  15,  16,  16,  17,  17,  17,  17,  18,  18,  18,  18,  18,  19,  19,  19,  19,  20,  20,  20,  21,  21,  21,  21,  21,  21,  22,  22,  22,  22,  22,  22,  22,  23,  23,  23,  23,  23,  23,  24,  24,  24,  24,  24,  25,  25,  26,  26,  26,  26,  27,  27,  27,  28,  28,  28,  29,  29,  29,  29,  29,  29,  30,  30,  30,  30,  30,  31,  31,  31,  32,  32,  32,  32,  32,  32,  33,  33,  33,  33,  34,  34,  34,  34,  34,  35,  35,  36,  36,  36,  37,  37,  37,  37,  38,  38,  39,  39,  39,  39,  40,  40,  40,  40,  41,  42,  42,  42,  42,  42,  43,  43,  43,  44,  44,  44,  44,  45,  45,  45,  46,  46,  47,  47,  47,  47,  47,  48,  48,  48,  48,  49,  49,  49,  50,  50,  50,  50,  50,  51,  51,  51,  52,  52,  52,  52,  53,  53,  53,  53,  53,  54,  54,  54,  54,  54,  55,  55,  55,  55,  55,  56,  56,  57,  57,  57,  57,  57,  57,  57,  57,  58,  58,  58,  58,  59,  59,  59,  60,  60,  60,  60,  60,  61,  61,  62,  62,  62,  62,  62,  63,  63,  63,  63,  63,  64,  64,  64,  64,  64,  65,  65,  66,  66,  66,  66,  66,  66,  67,  67,  68,  68,  68,  68,  68,  69,  69,  69,  69,  70,  70,  70,  70,  70,  71,  71,  71,  71,  71,  71,  71,  72,  72,  73,  73,  73,  74,  74,  74,  74,  75,  75,  76,  76,  76,  76,  76,  76,  77,  77,  77,  77,  77,  78,  78,  79,  79,  79,  79,  80,  80,  80,  81,  81,  81,  81,  82,  82,  83,  83,  83,  83,  83,  84,  84,  84,  84,  85,  85,  85,  85,  86,  86,  87,  87,  87,  87,  87,  88,  88,  89,  89,  89,  89,  89,  90,  90,  90,  90,  91,  91,  91,  92,  92,  92,  92,  92,  93,  93,  93,  93,  93,  94,  94,  94,  94,  94,  94,  95,  95,  96,  96,  96,  97,  97,  97,  98,  98,  98,  98,  98,  99,  99,  99,  99,  100,  100,  101,  101,  101,  101,  101,  102,  102,  102,  102,  103,  103,  103,  103,  104,  104,  104,  104,  104,  104,  104,  105,  105,  106,  106,  106,  106,  106,  106,  107,  107,  107,  107,  107,  107,  108,  108,  109,  109,  109,  109,  109,  110,  110,  110,  110,  110,  110,  111,  111,  112,  112,  112,  112,  112,  112,  113];
const PE = [0,  13,  14,  14,  14,  14,  15,  15,  15,  16,  16,  16,  17,  17,  17,  17,  18,  18,  18,  18,  19,  19,  19,  19,  20,  20,  20,  20,  21,  21,  21,  21,  21,  22,  22,  22,  22,  22,  22,  22,  23,  23,  23,  23,  23,  23,  24,  24,  24,  24,  24,  25,  25,  26,  26,  26,  26,  27,  27,  27,  28,  28,  28,  29,  29,  29,  29,  29,  29,  29,  30,  30,  30,  30,  31,  31,  31,  32,  32,  32,  32,  32,  32,  33,  33,  33,  33,  33,  34,  34,  34,  34,  35,  35,  36,  36,  36,  36,  37,  37,  37,  38,  38,  39,  39,  39,  39,  39,  40,  40,  40,  41,  41,  42,  42,  42,  42,  42,  43,  43,  43,  44,  44,  44,  45,  45,  45,  46,  46,  47,  47,  47,  47,  47,  48,  48,  48,  48,  48,  49,  49,  49,  50,  50,  50,  50,  51,  51,  51,  52,  52,  52,  52,  53,  53,  53,  53,  53,  53,  54,  54,  54,  54,  55,  55,  55,  55,  55,  56,  56,  57,  57,  57,  57,  57,  57,  57,  57,  58,  58,  58,  58,  59,  59,  59,  60,  60,  60,  60,  60,  61,  61,  62,  62,  62,  62,  62,  62,  63,  63,  63,  63,  63,  64,  64,  64,  64,  65,  65,  66,  66,  66,  66,  66,  66,  67,  67,  67,  68,  68,  68,  68,  69,  69,  69,  69,  70,  70,  70,  70,  70,  71,  71,  71,  71,  71,  71,  71,  72,  72,  73,  73,  73,  73,  74,  74,  74,  75,  75,  76,  76,  76,  76,  76,  76,  76,  77,  77,  77,  77,  78,  78,  79,  79,  79,  79,  80,  80,  80,  81,  81,  81,  81,  82,  82,  83,  83,  83,  83,  83,  84,  84,  84,  84,  85,  85,  85,  85,  86,  86,  86,  87,  87,  87,  87,  88,  88,  89,  89,  89,  89,  89,  90,  90,  90,  90,  91,  91,  91,  92,  92,  92,  92,  92,  93,  93,  93,  93,  93,  94,  94,  94,  94,  94,  94,  95,  95,  96,  96,  96,  97,  97,  97,  98,  98,  98,  98,  98,  98,  99,  99,  99,  100,  100,  100,  101,  101,  101,  101,  101,  102,  102,  102,  103,  103,  103,  103,  104,  104,  104,  104,  104,  104,  104,  105,  105,  105,  106,  106,  106,  106,  106,  106,  107,  107,  107,  107,  107,  108,  108,  108,  109,  109,  109,  109,  109,  110,  110,  110,  110,  110,  111,  111,  112,  112,  112,  112,  112,  112,  113,  114];
const RULINGS = [
  ['Spells (188)', 'You learn three of Alsander\u2019s seven spells, each usable once. Healing, Luck and Restore Skill can be cast at any choice outside a fight; Fire Globe and Speed are offered in the first round of a fight; Dispel Fear is offered whenever you are afraid, and in a fight it costs you a free hit. Where the book names a spell in a choice, the guide offers it only if you still have it. With the Platinum Amulet you may cast Dispel Illusion twice.'],
  ['Fear', 'Where the book says fear lowers your Skill for a fight, the guide carries the penalty into your next fight and clears it afterwards, unless you dispel it.'],
  ['Counting letters (372)', 'You choose a spell you still have; the guide counts its letters and turns to that paragraph if a spell is described there (only Speed, at 5), and to 298 otherwise.'],
  ['Fighting several at once (87, 185, 310)', 'The book has every combatant roll and only the highest Attack Strength land a blow. The guide resolves these fights with its usual rule for several opponents (you strike the one you choose; any other with a higher Attack Strength hits you), two at a time where the book says so.'],
  ['The Magical Sword (334)', 'It adds 1 to your Skill in fights, even above Initial; after a fight in which you were wounded it restores 1 Stamina.'],
  ['Chain-mail (91, 163)', 'It adds 1 to your Skill and Initial Skill, unless your Initial Skill was already 11 or 12; the guide adds it once.'],
  ['Items used at any time', 'The Potions of Healing, the Luck Powder, and the blocks of incense with their burner are offered at every choice outside a fight while you carry them.'],
  ['The bronze ring', 'Taking the Bronze Ring at 153 counts as wearing it, since the book only ever asks whether you wear it.'],
  ['Your silver medallion', 'Once its power is spent (95, 170), the guide no longer counts it at 365 and 397.'],
  ['Shopping with Alkandi (329)', 'The rose pearl buys up to 8 Gold Pieces\u2019 worth of goods; the guide spends it before your gold.']
];
const SPN = {fear:['Dispel Fear', 11], illusion:['Dispel Illusion', 15], globe:['Fire Globe', 9], healing:['Healing', 7], luck:['Luck', 4], restore:['Restore Skill', 12], speed:['Speed', 5]};
const fnx = {
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  st1(c, s, h){ if(num(c.st) > 1){ c.st = 1; h.say(c, 'You are left with 1 Stamina.'); } return []; },
  eat(c, s, h){ if(num(c.prov) <= 0){ c.st = num(c.st) - 2; h.say(c, 'You have no Provisions: \u22122 Stamina.'); return num(c.st) <= 0 ? [end('dead', 'Hunger and exhaustion.')] : []; } c.prov = num(c.prov) - 1; h.say(c, `You eat a meal (${c.prov} left).`); return [fn('heal', {n:4})]; },
  eatOrLose(c, s, h){ if(num(c.prov) <= 0) return [st(-2, 'hunger')]; return [ch('You must eat a meal or lose 2 Stamina.', ['Eat a meal', [prov(-1), fn('heal', {n:4})]], ['Lose 2 Stamina', [st(-2, 'hunger')]])]; },
  feed44(c, s, h){ const o = []; if(num(c.prov) > 0) o.push(['Give him a meal of Provisions', [prov(-1)]]); if(hasI(c, 'Potion of Healing (2 doses)')) o.push(['Give him a dose of the Potion of Healing', [fn('potion', {give:true})]]); if(hasI(c, 'Potion of Healing (1 dose)')) o.push(['Give him the Potion of Healing', [drop('Potion of Healing (1 dose)')]]); return o.length ? [ch('He must have food or a healing potion.', ...o)] : [note('You have nothing to give him.')]; },
  potion(c, s, h){ const F = F0(c); if(hasI(c, 'Potion of Healing (2 doses)')){ c.inv = inv(c).filter(x => x !== 'Potion of Healing (2 doses)').concat(['Potion of Healing (1 dose)']); } else c.inv = inv(c).filter(x => x !== 'Potion of Healing (1 dose)'); return s.give ? [] : [fn('heal', {n:4})]; },
  chainmail(c, s, h){ const F = F0(c); if(F.chain) return []; F.chain = 1; if(num(c.skI) <= 10){ c.skI = num(c.skI) + 1; c.sk = num(c.sk) + 1; h.say(c, 'The chain-mail: +1 Skill.'); } return []; },
  lkOver(c, s, h){ c.lk = num(c.lk) + 1; if(c.lk > num(c.lkI)) c.lkI = c.lk; h.say(c, `+1 Luck: ${c.lk}.`); return []; },
  vsSk(c, s, h){ return num(F0(c)[s.k]) <= num(c.sk) ? [to(s.y)] : [to(s.n)]; },
  climb206(c, s, h){ if(num(F0(c).climb) <= num(c.sk)) return [to(368)]; c.st = num(c.st) - 2; h.say(c, 'You fall back: \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'You fall from the rock face.')]; return [ch('You fell.', ['Try to climb again', [to(206)]], ['Abandon the climb and return south', 119])]; },
  fear(c, s, h){ const F = F0(c); const apply = [fn('fear2', s)]; return F.sp_fear ? [ch('Fear grips you.', ['Cast Dispel Fear', [fn('useSp', {s:'fear'})]], ['Do not', apply])] : apply; },
  fear2(c, s, h){ const F = F0(c); F.fearN = num(s.n); if(num(s.st)){ c.st = num(c.st) - num(s.st); h.say(c, `Fear: \u2212${s.st} Stamina, and \u2212${s.n} Skill in your next fight.`); if(num(c.st) <= 0) return [end('dead', 'Fear stops your heart.')]; } else h.say(c, `Fear: \u2212${s.n} Skill in your next fight.`); return []; },
  useSp(c, s, h){ const F = F0(c); if(s.s === 'illusion' && hasI(c, 'Platinum Amulet') && !F.ill2){ F.ill2 = 1; h.say(c, 'The Platinum Amulet: you may cast Dispel Illusion once more.'); return []; } F['sp_' + s.s] = 0; if(s.s === 'fear') F.fearN = 0; h.say(c, `You cast ${SPN[s.s][0]}.`); return []; },
  spells188(c, s, h){ const F = F0(c), n = Object.keys(SPN).filter(k => F['sp_' + k]).length; if(n >= 3) return [to(61)];
    const R = {fear:2, illusion:295, globe:16, healing:336, luck:176, restore:133, speed:213};
    return [ch(`Choose a spell to learn (${n} of 3 chosen), or read about one first.`, ...Object.keys(SPN).filter(k => !F['sp_' + k]).map(k => [`Learn ${SPN[k][0]}`, [flag('sp_' + k, 1), fn('spells188')]]), ...Object.keys(SPN).filter(k => !F['sp_' + k] && !F['rd_' + k]).map(k => [`Read about ${SPN[k][0]}`, [flag('rd_' + k, 1), to(R[k])]]))]; },
  spellCount(c, s, h){ const F = F0(c), o = Object.keys(SPN).filter(k => F['sp_' + k]).map(k => [`${SPN[k][0]} (${SPN[k][1]} letters)`, [fn('useSp', {s:k}), to(k === 'speed' ? 5 : 298)]]); return o.length ? [ch('Choose the spell you\u2019re going to cast.', ...o)] : [note('You have no spell left to cast.'), to(298)]; },
  globeDuel(c, s, h){ return [{t:'dice', d:'2d6', k:'gA', q:'Roll two dice for yourself (plus your Skill)'}, {t:'dice', d:'2d6', k:'gB', q:'Roll two dice for Mordraneth (plus his Skill of 10)'}, fn('globe2', s)]; },
  globe2(c, s, h){ const F = F0(c), a = num(F.gA) + num(c.sk), b = num(F.gB) + 10; h.say(c, `You ${a}, Mordraneth ${b}.`); if(a === b) return [fn('globeDuel', s)]; return a > b ? [to(s.y)] : [to(s.n)]; },
  mord46(c, s, h){ const F = F0(c), d = (F.mordHurt ? 2 : 0) + (F.mordHurt6 ? 6 : 0); return [fight(foe('Mordraneth', 10, 17 - d), {win:400, note:d ? `He has already taken ${d} damage.` : ''})]; },
  melee(c, s, h){ const F = F0(c), foes = s.foes.map((x, i) => foe(x[0], x[1], x[2] - (i === 0 && s.first && F[s.first] ? 2 : 0))); if(s.first) F[s.first] = 0; return [fight(foes, {mode:'all', front:s.front || 2, win:s.w, onWound:s.poison ? 'poison' : undefined, note:s.poison ? 'Two at a time. Each time a spear hits you, roll one die: on 4 to 6 its poison costs 1 more Stamina.' : 'Two at a time.'})]; },
  gamble(c, s, h){ return [{t:'dice', d:'2d6', k:'gm', q:'Roll two dice: equal to or less than your Skill and you win'}, fn('vsSk', {k:'gm', y:89, n:217})]; },
  lose217(c, s, h){ return [{t:'dice', d:'1d6', k:'lz', q:'Roll one die: the Gold Pieces you lose'}, fn('lose2')]; },
  lose2(c, s, h){ const F = F0(c), n = num(F.lz), g = num(c.gold); c.gold = Math.max(0, g - n); F.lost217 = Math.min(n, g); h.say(c, `You lose ${Math.min(n, g)} Gold Pieces.`); if(n > g && hasI(c, 'Bone Dice')){ c.inv = inv(c).filter(x => x !== 'Bone Dice'); F.lostDice = 1; h.say(c, 'The Orcs take your bone dice as well.'); } return []; },
  regain137(c, s, h){ const F = F0(c); if(F.lost217){ c.gold = num(c.gold) + num(F.lost217); h.say(c, `You take back the ${F.lost217} Gold Pieces you lost.`); F.lost217 = 0; } if(F.lostDice){ c.inv = inv(c).concat(['Bone Dice']); F.lostDice = 0; } return []; },
  scrollNum(c, s, h){ return [{t:'num', k:'sc', q:'Turn to the paragraph with the number written on the scroll', min:1, max:400, goto:true, simAns:350}]; },
  sprite338(c, s, h){ const g = num(c.gold); if(g > 0 && g <= 5){ c.gold = 0; h.say(c, 'The Sprite has stolen all your gold.'); } else if(g === 0 && hasI(c, 'Rose Pearl')){ c.inv = inv(c).filter(x => x !== 'Rose Pearl'); h.say(c, 'The Sprite has stolen your rose pearl.'); } else if(g > 5) h.say(c, 'The Sprite has generously left you your gold.'); return []; },
  strip309(c, s, h){ const keep = ['Sword', 'Magical Sword', 'Leather Armor', 'Bronze Ring', 'Silver Ring', 'Spider Headband']; c.inv = inv(c).filter(x => keep.includes(x)); c.gold = 0; c.prov = 0; h.say(c, 'You throw away everything else.'); return []; },
  shop(c, s, h){ const F = F0(c); const W = [['Silver Feather', 2], ['Ebony Key', 4], ['Ivory Statuette', 3], ['Rope', 2], ['White Gem', 3], ['Phial of White Oil', 2]];
    const cr = () => num(c.gold) + (hasI(c, 'Rose Pearl') || F.pearlCr != null ? (F.pearlCr != null ? num(F.pearlCr) : 8) : 0);
    const o = W.filter(w => !hasI(c, w[0]) && cr() >= w[1]).map(w => [`${w[0]} (${w[1]} Gold Pieces)`, [fn('buy', {n:w[0], p:w[1]}), fn('shop')]]);
    if(!F.boughtProv && num(c.gold) >= 1) o.push(['Provisions for two meals (1 Gold Piece)', [fn('buy', {n:'prov', p:1}), fn('shop')]]);
    o.push(['Finish shopping', [fn('shopEnd')]]); return [ch(`Alkandi\u2019s wares: you can spend ${cr()} Gold Pieces\u2019 worth.`, ...o)]; },
  buy(c, s, h){ const F = F0(c); let p = num(s.p); F.bought = 1; if(s.n === 'prov'){ c.gold = num(c.gold) - 1; c.prov = num(c.prov) + 2; F.boughtProv = 1; return []; }
    if(hasI(c, 'Rose Pearl') || F.pearlCr != null){ if(F.pearlCr == null){ F.pearlCr = 8; c.inv = inv(c).filter(x => x !== 'Rose Pearl'); } const u = Math.min(p, num(F.pearlCr)); F.pearlCr = num(F.pearlCr) - u; p -= u; }
    c.gold = num(c.gold) - p; c.inv = inv(c).concat([s.n]); h.say(c, `You buy the ${s.n}.`); return []; },
  shopEnd(c, s, h){ return F0(c).bought ? [to(101)] : [to(144)]; },
  /* fight hooks */
  spectre(c, st, f, r, h){ c.sk = Math.max(1, num(c.sk) - 1); h.say(c, 'The Spectre\u2019s touch: \u22121 Skill.'); },
  beetle(c, st, f, r, h){ if(!r) return {label:'The Beetle\u2019s acid: roll one die, 1 to 3 and you lose 1 more Stamina', n:1}; if(r === 'skip') return; if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'acid'}); if(num(c.st) <= 0) return 'dead'; } },
  poison(c, st, f, r, h){ if(!r) return {label:'The spear\u2019s poison: roll one die, 4 to 6 and you lose 1 more Stamina', n:1}; if(r === 'skip') return; if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'poison'}); if(num(c.st) <= 0) return 'dead'; } },
  golem(c, st, f, r, h){ if(!r) return {label:'Your blow on the Stone Golem: roll one die, 1 or 2 and it does no damage', n:1}; if(r === 'skip') return; if(r[0] <= 2){ const x = f.foes.find(z => z.id === (f.pend && f.pend.to)) || f.foes[0]; x.st += num(f.pend && f.pend.d) || 2; h.say(c, 'Your blow is ineffective.'); } }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor, a shield, a lantern and a backpack with Provisions for ten meals. There is no potion.'), to(1));
const book0 = {id:'ff:34', sys:'ff', title:'Stealer of Souls', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], eatAny:4, potion:false, prov0:10,
  kit:['Sword', 'Leather Armor', 'Shield', 'Lantern', 'Backpack'], weapon:c => hasI(c, 'Magical Sword') ? 'Magical Sword' : 'Sword',
  kitText:'A sword, leather armor, a shield, a lantern and a backpack with Provisions for ten meals. No potion.',
  startLine:'The mage Vanestin sends you to the Isle of Despair to rescue the wizard Alsander from the Iron Crypts of Mordraneth.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c), o = [];
    if(F.sp_healing) o.push(['Cast the Healing spell', [fn('useSp', {s:'healing'}), fn('heal', {n:Math.floor(num(c.stI) / 2)})]]);
    if(F.sp_luck) o.push(['Cast the Luck spell', [fn('useSp', {s:'luck'}), restore(['lk'])]]);
    if(F.sp_restore) o.push(['Cast the Restore Skill spell', [fn('useSp', {s:'restore'}), {t:'sk', n:3, why:'the Restore Skill spell'}]]);
    if(F.sp_fear && num(F.fearN)) o.push(['Cast Dispel Fear', [fn('useSp', {s:'fear'})]]);
    if(hasI(c, 'Potion of Healing (2 doses)') || hasI(c, 'Potion of Healing (1 dose)')) o.push(['Drink a dose of the Potion of Healing (+4 Stamina)', [fn('potion')]]);
    if(num(F.powder) > 0) o.push([`Shake a bag of Luck Powder on your hands (${F.powder} left)`, [fn('powder')]]);
    if(hasI(c, 'Incense Burner') && hasI(c, 'Block of Incense')) o.push(['Burn a block of incense (+3 Stamina)', [drop('Block of Incense'), fn('heal', {n:3})]]);
    return o; },
  test(c, t){},
  fightActs(c, st, f){ const F = F0(c), a = [];
    if(f.rnd === 0 && F.sp_globe && !F.noGlobe) a.push({label:'Cast Fire Globe: 6 damage to your opponent', noRoll:true, run:(c, f, r, H) => { F0(c).sp_globe = 0; const x = f.foes.find(z => z.st > 0); if(x){ x.st -= 6; H.say(c, `The Fire Globe hits ${x.n}: \u22126 Stamina.`); } }});
    if(f.rnd === 0 && F.sp_speed && !f._speed) a.push({label:'Cast Speed: your opponents fight at 2 less Skill', noRoll:true, run:(c, f, r, H) => { F0(c).sp_speed = 0; f._speed = 1; H.say(c, 'Speed: you are hard to hit.'); }});
    if(F.sp_fear && num(F.fearN)) a.push({label:'Cast Dispel Fear (your opponent gets a free hit)', noRoll:true, run:(c, f, r, H) => { F0(c).sp_fear = 0; F0(c).fearN = 0; H.chg(c, 'st', -2, {why:'the free hit'}); H.say(c, 'Your fear is dispelled, but you take a free hit.'); if(num(c.st) <= 0) return 'dead'; }});
    return a; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v; if(hasI(c, 'Magical Sword')) k += 1; k -= num(F.fearN); return k; }
    if(kind === 'foe' && f && f._speed) return v - 2;
    return v; },
  fightWon(c, st, H){ const F = F0(c), f = c.g.fight; F.fearN = 0; if(hasI(c, 'Magical Sword') && f && f.lost > 0 && num(c.st) < num(c.stI)){ c.st = num(c.st) + 1; H.say(c, 'The Magical Sword heals you: +1 Stamina.'); } },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const sp = Object.keys(SPN).filter(k => F['sp_' + k]).map(k => SPN[k][0]);
    if(sp.length) r.push(['Spells', sp.join(', ')]);
    if(num(F.fearN)) r.push(['Fear', `\u2212${F.fearN} Skill in your next fight`]);
    if(F.pearlCr != null && num(F.pearlCr)) r.push(['Rose pearl credit', String(F.pearlCr)]);
    return r; }
};
fnx.powder = (c, s, h) => { const F = F0(c); F.powder = num(F.powder) - 1; if(F.powder <= 0) c.inv = inv(c).filter(x => x !== 'Luck Powder (3 bags)'); if(num(c.lk) < num(c.lkI)){ c.lk = num(c.lk) + 1; h.say(c, '+1 Luck.'); } return []; };
window.BOOKS.ff34 = book0;
})();
