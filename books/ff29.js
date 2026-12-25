/* Graeme Davis, Midnight Rogue (Fighting Fantasy 29, Puffin, 1987). Sections 1 to 400.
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
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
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
const SKL = [['sk_pp','Pick Pocket'],['sk_pl','Pick Lock'],['sk_cl','Climb'],['sk_sn','Sneak'],['sk_hi','Hide'],['sk_sh','Spot Hidden'],['sk_ss','Secret Signs']];
const SKN = {pp:'Pick Pocket', pl:'Pick Lock', cl:'Climb', sn:'Sneak', hi:'Hide', sh:'Spot Hidden', ss:'Secret Signs'};
const hs = k => 'f:sk_' + k;   /* has Special Skill k */
const nhs = k => '!f:sk_' + k;
const ifSk = (k, y, n) => iff(hs(k), y, n);
const pack = (...n) => [item(...n), fn('packCheck')];
const roll2 = (y, n, q) => SK(y, n, q || 'Roll two dice: equal to your Skill or less');
const hasI = (c, n) => inv(c).includes(n);
def(1, ch('Where will you try first?', ['The Merchants\u2019 Guild', 129], ['Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)]], ['The Noose', 203]));
def(2, fight(foe('Piranha', 6, 6), {skMod:-1, win:8, note:'Fight the Piranha as one enemy; take 1 from your Attack Strength.'}));
def(3, ifSk('pl', 259, ch('The door is locked.', ['Try the door with the fish symbol', 163], ['Look for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out with what you know', 144])));
def(4, iff(has('Rope and Grapnel'), 15, 257));
def(5, luck(94, 220));
def(6, fight(foe('Shapechanger', 10, 10), {win:155}));
def(7, flag('house', '276'), note('When you go back to Brass\u2019s house, you start at 276.'), ch('Wait an hour before going back.', ['Visit the Merchants\u2019 Guild', 129, '!seen:129'], ['Simply wait, then go back to the house', 276]));
def(8, ch('The statue\u2019s arrow swivels.', ['Point it at the barrow', 294], ['Point it at the site of the house', 346], ['Point it at the standing stone by the barrow', 383]));
def(9, ch('Your next move.', ['Try to find a beggar', 26, '!seen:26'], ['Visit Madame Star', 117, '!seen:117'], ['Leave the Noose and go elsewhere', 387]));
def(10, st(-2, 'the plank'), fight(foe('Wood Golem', 8, 6), {winWounds:1, win:123, note:'As soon as you win a round, turn to 123.'}));
def(11, fn('shadow', {w:237}));
def(12, ch('The dead thief shambles at you.', ['Fight the Animated Corpse', 82], ['Run away', 192]));
def(13, to(79));
def(14, gold(10), ch('They know nothing of interest.', ['Ask Bald Morri what he knows about Brass', 195], ['Leave the Rat and Ferret and try elsewhere in the Noose', 203]));
def(15, drop('Rope and Grapnel'), note('The rope and grapnel are useless now.'), SK(257, 209));
def(16, ch('The Palace Guard has spotted you.', ['Keep on climbing', 146], ['Jump down and try to get away', 391]));
def(17, to(210));
def(18, end('dead', 'Cut down by the palace guards.'));
def(19, fight(foe('Ghoul', 8, 7), {loseWounds:4, lose:171, win:57, note:'If the Ghoul hits you four times, turn to 171.'}));
def(20, ifSk('pp', 208, 49));
def(21, ch('Something is odd about one of the chests.', ['Examine the desk', 90], ['Search for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(22, ch('A hut marked KEEP OUT.', ['Knock on the door', 307], ['Pick the lock', 141, 'pickOK']));
def(23, iff('magicW', 142, 111));
def(24, ifSk('pl', 324, 245));
def(25, to(84));
def(26, ch('Bargo the Wheeler.', ['Thank him and give him a gold piece', [pay(1), to(234)], 'gold>=1'], ['Go to the Rat and Ferret', 309], ['Visit Madame Star', 117], ['Leave the Noose and try elsewhere', 387]));
def(27, fn('darts', {w:191}));
def(28, fight([foe('First Thug', 7, 6), foe('Second Thug', 6, 6), foe('Third Thug', 5, 7)], {rounds:3, after:332, win:332, note:'Fight them one at a time for three rounds, then turn to 332.'}));
def(29, end('dead', 'The crystal sword falls on your neck.'));
def(30, ifSk('sh', 132, 206));
def(31, fight(foe('Skeleton Lord', 8, 6), {onRound:'slord', win:288, note:'Each time it wounds you, it adds 1 to its Attack Strength for the next round only.'}));
def(32, ch('The smaller house is locked.', ['Pick the lock', 211, hs('pl')], ['Try the house across the street (the coin symbol)', 384], ['Go to the Merchants\u2019 Guild', 129, '!seen:129']));
def(33, fight(foe('Shapechanger', 10, 10), {win:155}));
def(34, ch('A large golden-brown lizard lies in a corner.', ['Examine the lizard', 228], ['Leave and carry on up the passage', 252]));
def(35, fight(foe('Ghoul', 8, 7), {loseWounds:4, lose:171, win:57, note:'If the Ghoul hits you four times, turn to 171.'}));
def(36, end('dead', 'Overwhelmed by the guards.'));
def(37, fight(foe('Ogre', 8, 10), {win:342}));
def(38, SK(205, 310, 'Roll two dice: less than your Skill', 1));
def(39, to(302));
def(40, end('dead', 'The spores fill your lungs.'));
def(41, iff(has('Stone Axe'), fight(foe('Crystal Warrior', 10, 13), {win:[pack('Obsidian Disc'), to(316)]}), fight(foe('Crystal Warrior', 10, 13), {skMod:-2, win:[pack('Obsidian Disc'), to(316)], note:'Only your sword\u2019s pommel will do: take 2 from your Attack Strength.'})));
def(42, end('dead', 'You go back to the Guild and report your failure.'));
def(43, ch('The great stone slab.', ['Try to force it open', 348], ['Look for a hidden mechanism', 303, hs('sh')], ['Look for a way around the slab', 198]));
def(44, fn('allGold'), to(177));
def(45, ch('A white-clad figure crosses the balcony.', ['Try to hide', 215], ['Run out of the house', 110], ['Attack', 281]));
def(46, st(-2, 'the snake\u2019s coils'), fight(foe('Scitalis', 8, 10), {onRound:'coil', win:168, note:'Until you win a round you are trapped: a round you win frees you but does not wound it; each round you lose costs the usual 2 Stamina.'}));
def(47, ch('All is quiet in the servants\u2019 quarters.', ['Open the door', 255], ['Go up the stairs', 368], ['Examine the suit of armor beside the stairs', 62]));
def(48, lk(1, 'a fortunate escape'), ch('The Gargoyle is back on its perch.', ['Try the back door', 159], ['Climb to the roof', 4]));
def(49, end('dead', 'The Crystal Warrior\u2019s sword falls.'));
def(50, ch('A child sleeps; a floorboard creaks.', ['Go further into the room', 60], ['Leave the room', 201]));
def(51, end('dead', 'The spores fill your lungs.'));
def(52, ifSk('sh', 314, 212));
def(53, fight(foe('Wood Golem', 8, 4), {win:136, note:'Your magic weapon works as a normal one against the Golem.'}));
def(54, ch('The lever opens the door; you are back in the study.', ['Examine the desk', 90], ['Search for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(55, to(335));
def(56, fn('vsSt', {d:'4d6', q:'Roll four dice against your current Stamina', y:[st(-2, 'the poison'), sk(-1, 'the poison'), to(43)], n:[st(-4, 'the poison'), sk(-1, 'the poison'), to(43)]}));
def(57, gold(2), pack('Dagger'), to(246));
def(58, iff(hs('pl'), SK(139, 221), 221));
def(59, ifSk('sh', 126, 317));
def(60, flag('houseShut'), note('You cannot go back to Brass\u2019s house now.'), ch('You hurry back to the Market Square.', ['Go to the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(61, ch('Whatever is there, you have woken it.', ['Dash out and climb the drainpipe', 225, '!seen:225'], ['Dash out and climb to the roof another way', 4], ['Stand still and hope for the best', 119]));
def(62, ch('Something glints behind the armor.', ['Try to reach it', [ifSk('pp', 147, 109)]], ['Go up the stairs', 368], ['Try the door under the landing', 47]));
def(63, SK(190, 390));
def(64, ch('Her price is 2 gold pieces.', ['Pay her', [pay(2), to(289)], 'gold>=2'], ['Go to the Rat and Ferret', 309, '!seen:309'], ['Try to find a beggar', 26, '!seen:26'], ['Leave the Noose and try elsewhere', 387]));
def(65, end('dead', 'Turned to stone by the Basilisk\u2019s gaze.'));
def(66, ch('Bald Morri is no help.', ['Try to find a beggar', 26, '!seen:26'], ['Visit Madame Star', 117, '!seen:117'], ['Leave the Noose and try elsewhere', 387]));
def(67, ifSk('sh', 381, 27));
def(68, ch('A Poltergeist.', ['Back out of the room', 121], ['Try to make it to the other side', 339]));
def(69, iff(has('Map'), 362, 81));
def(70, ch('You hear nothing.', ['Go into the room', 50], ['Listen at the door on the left', 277], ['Listen at the second door on the right', 76]));
def(71, iff('gold>=5', [pay(5), to(227)], 112));
def(72, to(226));
def(73, ch('Do you have one of these?', ['A rope and grapnel', 125, has('Rope and Grapnel')], ['A black hooded cloak', 263, has('Black Hooded Cloak')], ['A length of heavy chain', 340, has('Heavy Chain')]));
def(74, ch('A drowsy guard.', ['Sneak past him', [iff('sneakOK', 326, 372)]], ['Bribe him', 345], ['Look for an unguarded entrance', 210]));
def(75, ch('Something moves among the trees.', ['Investigate', [iff('sneakOK', 358, 127)]], ['Head straight for the Merchants\u2019 Guild', 246]));
def(76, ch('Nothing of interest here.', ['Listen at the next door', 70], ['Listen at the door across the passage', 277], ['Try the door at the other end of the landing', 321], ['Leave the house and set out after the Eye', 144], ['Leave the house for the Merchants\u2019 Guild', 129, '!seen:129']));
def(77, ch('A statue in the overgrown garden.', ['Inspect the statue', 301], ['Go straight across to the site of the house', 287]));
def(78, fight(foe('Footpad', 8, 6), {onRound:'footpad', win:218, note:'If you roll a double 1 on your attack dice, Test your Luck: Lucky, fight on; Unlucky, turn to 166.'}));
def(79, ch('Left or right?', ['Left', 241], ['Right', 351]));
def(80, ch('The side-alley is deserted.', ['Open the door', 159], ['Climb the drainpipe', 225], ['Walk on round the building', 271]));
def(81, luck(178, 370));
def(82, fight(foe('Animated Corpse', 5, 6), {flee:{to:192, after:1, free:true}, win:23, note:'After winning a round you may run away (192).'}));
def(83, to(106));
def(84, ch('A door in the right-hand wall.', ['Listen at the door', 10], ['Try to open it', 140], ['Carry on down the passage', 374]));
def(85, iff(hs('hi'), SK(184, 311), 311));
def(86, ch('The Shapechanger bends the bars.', ['Stand and fight', 33], ['Leave before it frees itself', [SK(229, 367)]]));
def(87, SK(214, 380));
def(88, ifSk('pp', 197, ch('The mould must not be disturbed.', ['Burn the mould away with your torch', 160, has('Torch')], ['Cover your mouth and charge the door', 115])));
def(89, ch('A small silver whistle (not a backpack item).', ['Take it', [item('Silver Whistle'), to('89b')]], ['Leave it', '89b']));
def('89b', ifSk('ss', 54, 349));
def(90, gold(10), pack('Key marked L', 'Deed of Purchase', 'Letter from Brabantius'), flag('clue90'), note('An important clue: note paragraph 90.'), ch('What next?', ['Examine the iron door', 377], ['Search for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(91, SK(190, 107));
def(92, iff('f:lizard', 34, 200));
def(93, ifSk('sh', 153, 210));
def(94, lk(1, 'a lucky fall'), to(191));
def(95, to(368));
def(96, fight([foe('First Footpad', 7, 5), foe('Second Footpad', 6, 6), foe('Third Footpad', 5, 6)], {win:196, note:'They come at you one at a time.'}));
def(97, SK(188, 162, 'Roll two dice: less than or equal to your Skill'));
def(98, to(136));
def(99, ifSk('pl', 360, 316));
def(100, to(77));
def(101, fn('allGold'), to(131));
def(102, to(300));
def(103, ch('A letter to Captain Marlin about Silas Whitebait.', ['Leave for the house with the coin symbol', 384], ['Examine the door at the end of the hall', 318]));
def(104, iff([has('Key marked L'), has('Key marked R')], 55, iff(has('Key marked L'), 273, iff(has('Key marked R'), 124, ch('You have neither key.', ['Pick the safe\u2019s locks', 165, hs('pl')], ['Search the desk', 143, '!seen:143'], ['Go back to the landing', 325], ['Leave by the window', 306])))));
def(105, to(177));
def(106, fight(foe('Jib-Jib', 1, 2), {rounds:1, winWounds:1, win:398, after:388, note:'Kill it with your first round or it howls.'}));
def(107, end('dead', 'The spores fill your lungs.'));
def(108, luck(238, 375));
def(109, ch('A dog barks and people stir.', ['Run out of the house', 7], ['Stay and fight anyone who comes', 336], ['Hide and hope no one finds you', [iff('hideOK', 170, 254)]]));
def(110, ch('Back in the Market Square.', ['Go to the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(111, end('dead', 'The Possessor Spirit takes your soul.'));
def(112, ch('You cannot pay the bet.', ['Fight them', 28], ['Try to run away', 333], ['Offer them something else', 283]));
def(113, to(67));
def(114, flag('ogreDark'), to(328));
def(115, iff('clothOK', 63, 172));
def(116, ch('Everyone goes back to bed.', ['Try to reach the windows', 238, 'climbOK'], ['Try to open the front door', 276, hs('pl')], ['Go back to the Merchants\u2019 Guild', 129, '!seen:129'], ['Look for the Eye without further information', 144]));
def(117, ch('Madame Star will read your future for 2 gold pieces.', ['Pay her', [pay(2), to(289)], 'gold>=2'], ['Do not pay', 64]));
def(118, ifSk('sh', 182, 20));
def(119, ch('A beggar sleeping here.', ['Pretend to be a guard and order him out', 330], ['Tell him you are a friend', 291]));
def(120, fight(foe('Chest Creature', 5, 6), {win:89}));
def(121, fight(foe('Poltergeist', 6, 99), {rounds:1, noDmg:true, foeDmg:1, after:351, win:351, note:'One round only. Winning it does not wound the Poltergeist; losing it costs you 1 Stamina.'}));
def(122, to(177));
def(123, ch('What weapon are you using?', ['A magic weapon', 53, 'magicW'], ['A torch', 98, has('Torch')], ['Any other weapon', 183]));
def(124, ifSk('pl', 335, 202));
def(125, drop('Rope and Grapnel'), SK(232, 389));
def(126, ch('A slot in the ceiling above the door.', ['Keep on towards the door', 317], ['Leave the room by the passage', 152]));
def(127, SK(35, 313));
def(128, fn('grubs', {w:84}));
def(129, ch('Something moves among the trees in the square.', ['Investigate', 75], ['Ignore it and carry on to the Guild', 246]));
def(130, ch('The light destroys anything that passes into it.', ['Take the gem', 269], ['Try to block the light with something', 292], ['Give up and report your failure', [end('dead', 'You go back to the Guild and report your failure.')]]));
def(131, fight(foe('Guard', 6, 6), {rounds:3, after:299, win:337, note:'If the fight lasts more than three rounds, turn to 299.'}));
def(132, ifSk('ss', 100, 344));
def(133, iff('magicW', 158, 180));
def(134, ch('Brass\u2019s study.', ['Search the desk', 143], ['Search the rest of the room', 242], ['Leave through the window', 306]));
def(135, to(177));
def(136, ch('A pile of gold and gems.', ['Search through the treasure', 46], ['Ignore it and carry on up the passage', 374]));
def(137, end('dead', 'Turned into a newt by Nicodemus. You have failed your test.'));
def(138, ch('The snoring stops.', ['Back quietly out of the room', 315], ['Stay still', 193], ['Carry on into the room', 261]));
def(139, to(79));
def(140, st(-2, 'the plank'), fight(foe('Wood Golem', 8, 6), {winWounds:1, win:123, note:'As soon as you win a round, turn to 123.'}));
def(141, to(137));
def(142, fight(foe('Possessor Spirit', 10, 10), {onRound:'possessor', win:323, note:'Each round you lose costs 1 Luck as well as 2 Stamina.'}));
def(143, ch('A silver paper-knife worth 5 gold pieces.', ['Take it', [pack('Silver Paper-knife'), to('143b')]], ['Leave it', '143b']));
def('143b', ch('Nothing else of interest.', ['Search the rest of the room', 242, '!seen:242'], ['Leave via the window', 306], ['Investigate the doors at the other end of the landing', 325]));
def(144, ch('Where will you look for the Eye of the Basilisk?', ['Clock Street', 369], ['Singing Bridge', 22], ['Lord Azzur\u2019s Palace', 167], ['Barrow Hill', 284]));
def(145, st(-4, 'a jolt of electricity'), ifSk('sh', 182, 20));
def(146, luck(18, 329));
def(147, gold(1), ch('A gold piece.', ['Go up the stairs', 368], ['Investigate the door beneath the landing', 47]));
def(148, SK(8, 2));
def(149, luck(135, 347));
def(150, ch('The bones rise as Skeletons.', ['Stay in the alcove', 366], ['Advance to meet them', 233]));
def(151, SK(244, 96));
def(152, fight(foe('Poltergeist', 6, 99), {rounds:3, noDmg:true, foeDmg:1, after:351, win:351, note:'Three rounds. Winning a round does not wound the Poltergeist; losing one costs you 1 Stamina.'}));
def(153, ch('A trapped panel by the lock.', ['Try to disarm the trap', 173], ['Leave it and look for another way in', 210]));
def(154, fn('shadow', {rounds:3, noDmg:true, w:'154b'}));
def('154b', ifSk('sh', 381, 27));
def(155, iff('sneakOK', 25, 128));
def(156, flag('houseVisit'), iff('hideOK', 122, 293));
def(157, ifSk('pl', 324, '157b'));
def('157b', SK(324, [st(-1, 'a bruised shoulder'), to('157b')], 'Roll two dice to break down the door: your Skill or less'));
def(158, end('dead', 'You could not have a magic weapon yet: go back to 1 and start again, honestly.'));
def(159, ch('Heavy breathing in the dark room.', ['Creep out and climb the drainpipe', 225, '!seen:225'], ['Creep out and climb to the roof another way', 4], ['Stay where you are', [iff('hideOK', 179, 61)]]));
def(160, SK(91, 40));
def(161, ch('Go on into the magical darkness?', ['Go on', 352], ['Turn back', [end('dead', 'You have failed your test.')]]));
def(162, ch('The guardsmen close in.', ['Try to bribe them', 327, '!seen:327'], ['Try to escape through the door behind you', 149], ['Attack the patrol', 224]));
def(163, ifSk('pl', 187, ch('The door is locked.', ['Try the door with the coin symbol', 3], ['Look for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out with what you know', 144])));
def(164, ch('Your dagger cannot reach.', ['Put your hand in the gap', 56], ['Try something else', 43]));
def(165, st(-4, 'the snake\u2019s bite'), ch('What next?', ['Search the desk', 143, '!seen:143'], ['Leave via the window', 306], ['Investigate the doors at the other end of the landing', 325]));
def(166, drop('Shortsword'), flag('swordBroken'), note('Your sword is broken: take 3 from your Attack Strength until you find another weapon.'), fn('footpadResume'));
def(167, ch('The main gate is locked and guarded.', ['Through the main gate', 223], ['Over the wall', 16, 'climbOK']));
def(168, ch('Provisions for 2 meals and a scroll that looks like a map of a maze.', ['Take both', [prov(2), pack('Map'), to(374)]], ['Take the provisions only', [prov(2), to(374)]], ['Take the map only', [pack('Map'), to(374)]], ['Take nothing', 374]));
def(169, iff(has('Stone Axe'), fight(foe('Crystal Warrior', 10, 11), {win:99}), fight(foe('Crystal Warrior', 10, 13), {skMod:-2, win:99, note:'You need a blunt weapon: use your sword\u2019s pommel and take 2 from your Attack Strength.'})));
def(170, to(368));
def(171, end('dead', 'Paralysed by the Ghoul.'));
def(172, SK(190, 107));
def(173, SK(17, 356));
def(174, to(252));
def(175, end('dead', 'Carried off as a meal for the Gargoyle.'));
def(176, fight(foe('Dog', 7, 7), {rounds:3, after:194, win:[fight(foe('Servants', 7, 9), {rounds:1, after:194, win:194, note:'Fight the servants as one enemy for one round.'})], note:'Fight three rounds, then turn to 194. If you kill the dog sooner, fight the servants for one round.'}));
def(177, ch('Two houses: the coin symbol on the right, an oar on the left.', ['The house on the right', 384], ['The house on the left', 32]));
def(178, fight(foe('Crystal Warrior', 10, 13), {winWounds:1, win:169, note:'As soon as you win a round, turn to 169.'}));
def(179, ch('A dark shape in a chair.', ['Investigate the dark form', 298], ['Leave through the far door', 350]));
def(180, fight(foe('Gargoyle', 9, 10), {noDmg:true, winWounds:1, win:354, loseWounds:1, lose:243, note:'One exchange: if the Gargoyle wins you lose 2 Stamina (243); if you win, you escape through the skylight (354).'}));
def(181, ch('Back in the study.', ['Examine the desk', 90], ['Search for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(182, ch('The disc rests on a silver wire.', ['Cut the wire', 41], ['Lift the disc without setting off the trap', [ifSk('pp', 208, 49)]], ['Leave it and go to the door', 316]));
def(183, fight(foe('Wood Golem', 8, 4), {win:136}));
def(184, ch('Out of the torchlight, your shadow is gone.', ['Throw your weapon at the torch on the wall', [fn('throwW'), SK(5, 249)]], ['Disrupt the shadow with the torch you carry', 67]));
def(185, item('Key marked R'), ch('You have the key; Brass sleeps on.', ['Try the first door across the passage', 70], ['Try the second door across the passage', 76], ['Go to the door at the other end of the landing', 321], ['Leave for the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(186, ch('The monster is hot on your heels.', ['Stand and fight it', 334], ['Try to outrun it up the passage', 252]));
def(187, ch('Silas Whitebait\u2019s office.', ['Try the office with the coin symbol', 3], ['Search for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(188, to(177));
def(189, to(106));
def(190, to(69));
def(191, ifSk('ss', 39, 231));
def(192, st(-2, 'the blue light'), sk(-1, 'the blue light'), lk(-1, 'the blue light'), iff('magicW', 142, 111));
def(193, iff('hideOK', 396, 261));
def(194, end('dead', 'Captured: you wake in a cell.'));
def(195, ch('\u2018What\u2019s it worth?\u2019', ['Pay for information', [fn('bribe', {y:364, n:66})], 'gold>=1'], ['Play pin-finger instead', 278], ['Leave and try elsewhere in the Noose', 203]));
def(196, gold(5), fn('loot196'), to(386));
def(197, to(69));
def(198, to(150));
def(199, sk(-1, 'a cut finger'), st(-1, 'a cut finger'), iff('gold>=5', [pay(5), to(227)], 112));
def(200, luck(174, 65));
def(201, ch('You back out quietly.', ['Listen at the next door', 76], ['Listen at the door across the passage', 277], ['Try the door at the other end of the landing', 321], ['Leave the house and set out after the Eye', 144], ['Leave the house for the Merchants\u2019 Guild', 129, '!seen:129']));
def(202, st(-4, 'the snake\u2019s bite'), ch('What next?', ['Search the desk', 143, '!seen:143'], ['Leave via the window', 306], ['Investigate the doors at the other end of the landing', 325]));
def(203, ch('Where in the Noose?', ['Go to the Rat and Ferret', 309], ['Try to find a beggar', 26], ['Visit Madame Star', 117], ['Leave the Noose', 387]));
def(204, sk(-1, 'the hot ashes'), st(-1, 'the hot ashes'), to(301));
def(205, ifSk('ss', 93, 262));
def(206, to(77));
def(207, fight(foe('Giant Spider', 7, 8), {loseWounds:1, lose:285, win:353, note:'If you lose a round, turn to 285.'}));
def(208, pack('Obsidian Disc'), to(316));
def(209, st(-3, 'the fall'), to(386));
def(210, ch('The alley turns.', ['Go down the narrow alley to your left', 80], ['Carry on round the building', 271]));
def(211, ch('A black hooded cloak hangs by the door (not a backpack item).', ['Take the cloak', [item('Black Hooded Cloak'), to('211b')]], ['Leave it', '211b']));
def('211b', ch('A paper on a tray; a door at the end of the hall.', ['Examine the tray', 103], ['Head for the door', 318]));
def(212, end('dead', 'No hiding-place and no way out: you report your failure.'));
def(213, ch('Bodies hang wrapped in the web.', ['Investigate the bodies', 290], ['Carry on climbing', 341]));
def(214, to(400));
def(215, lk(1, 'not panicking'), to(325));
def(216, to(236));
def(217, ch('Morri wipes the symbol away.', ['Join in the game of pin-finger', 278], ['Leave the tavern and try elsewhere', 203]));
def(218, SK(244, 96));
def(219, fight(foe('Tangleweed', 7, 6), {win:248}));
def(220, fn('darts', {w:191}));
def(221, ifSk('pp', 13, 264));
def(222, ch('One foot is stuck fast in the web.', ['Cut it free', 359], ['Burn the web away with your torch', 274, has('Torch')]));
def(223, ch('The palace gate is heavily guarded.', ['Attack the guards', 36], ['Give up on the palace and look elsewhere', 144]));
def(224, fight([foe('First Guardsman', 8, 6), foe('Second Guardsman', 7, 5)], {mode:'all', escapeNoLoss:188, onRound:'trackLoss', win:105, note:'Both attack you at once. You may escape (188) after any round in which you lose no Stamina.'}));
def(225, fight(foe('Gargoyle', 9, 10), {skMod:-3, noDmg:true, winWounds:1, win:319, loseWounds:1, lose:[SK(365, 389)], note:'You cling to the drainpipe: take 3 from your Attack Strength. Win the first round: 319. Lose it: 2 Stamina, then roll against your Skill.'}));
def(226, ch('A Gargoyle bounds across the roof.', ['Stand and fight it', 395], ['Slip through the skylight', 354]));
def(227, ch('The men ignore you.', ['Ask Bald Morri about Brass', 195], ['Leave and try elsewhere', 203]));
def(228, luck(174, 65));
def(229, to(155));
def(230, fight(foe('Ghoul', 8, 5), {loseWounds:4, lose:171, win:57, note:'If the Ghoul hits you four times, turn to 171.'}));
def(231, to(302));
def(232, to(354));
def(233, fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 5, 4)], {mode:'all', win:31}));
def(234, lk(1, 'Bargo\u2019s good wishes'), ch('Bargo offers a rope and grapnel (a backpack item).', ['Take it', [pack('Rope and Grapnel'), to('234b')]], ['Leave it', '234b']));
def('234b', ch('Your next move.', ['Go to the Rat and Ferret', 309, '!seen:309'], ['Go to see Madame Star', 117, '!seen:117'], ['Leave the Noose and try elsewhere', 387]));
def(235, sk(-1, 'the spider\u2019s poison'), fn('spiderResume'));
def(236, ch('A magical darkness and a slithering sound.', ['Advance into the room', 352], ['Go back', 161]));
def(237, ifSk('sh', 381, 27));
def(238, ch('No way in through the windows.', ['Open the front door', 276, hs('pl')], ['Go to the Merchants\u2019 Guild', 129, '!seen:129'], ['Look for the Eye with what you know', 144]));
def(239, to(341));
def(240, iff(has('Silver Whistle'), 363, 280));
def(241, st(-1, 'a flying chair'), luck(355, 282));
def(242, ch('A bottle of fine brandy (3 drinks, each 2 Stamina) and a miniature painting worth 2 gold pieces.', ['Take both', [pack('Bottle of Brandy (3 drinks)', 'Miniature Painting'), to('242b')]], ['Take the brandy', [pack('Bottle of Brandy (3 drinks)'), to('242b')]], ['Take the painting', [pack('Miniature Painting'), to('242b')]], ['Take neither', '242b']));
def('242b', ch('A safe is hidden behind the portrait of Brass.', ['Search the desk', 143, '!seen:143'], ['Investigate the safe', 104], ['Try the other end of the landing', 325], ['Leave through the study window', 306]));
def(243, luck(354, 175));
def(244, to(386));
def(245, SK(186, [st(-1, 'a bruised shoulder'), fight(foe('Unseen Monster', 5, 5), {skMod:-2, win:[flag('lizard'), to('157b')], note:'Fighting in the dark: take 2 from your Attack Strength. Then keep trying to break the door down.'})]));
def(246, ch('A single armed guard at the great door.', ['Hide and watch the guard', 74], ['Try to bribe the guard', 345], ['Look for another way in', 210]));
def(247, to('323b'));
def(248, ch('A blackened patch of ash.', ['Search among the ashes', 204], ['Go and look at the statue', 301]));
def(249, ch('Your weapon glances off the bracket.', ['Fight your own shadow', 11], ['Run out of the cavern', 154]));
def(250, to(382));
def(251, fn('allGold'), lk(-1, 'a corrupt guard'), to(131));
def(252, ch('Your shadow climbs down off the wall to attack you.', ['Fight your own shadow', 11], ['Run before it can attack', 154], ['Douse the torch', 373], ['Avoid casting a shadow', 85], ['Disrupt your shadow', 113]));
def(253, ch('\u2018The safe needs two keys, and Brass keeps one with him, even in bed.\u2019', ['Join the game of pin-finger', 278], ['Leave the Rat and Ferret and try elsewhere', 203]));
def(254, fight(foe('Dog', 7, 7), {rounds:3, after:194, win:[fight(foe('Servants', 7, 9), {rounds:1, after:194, win:194, note:'Fight the servants as one enemy for one round.'})], note:'Fight three rounds, then turn to 194. If you kill the dog sooner, fight the servants for one round.'}));
def(255, iff('sneakOK', 95, 176));
def(256, ch('The Ogre begins to stir.', ['Attack', 37], ['Hide', 114, 'hideOK']));
def(257, sk(-1, 'broken glass'), st(-1, 'broken glass'), to(226));
def(258, ch('They demand that you pay.', ['Fight them', 28], ['Offer them something else', 283]));
def(259, ch('A large office with a desk and an iron door.', ['Search the desk', 90], ['Examine the iron door', 377]));
def(260, to(275));
def(261, flag('houseShut'), note('You cannot go back to Brass\u2019s house now.'), ch('You hurry back to the Market Square.', ['Go to the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(262, to(210));
def(263, drop('Black Hooded Cloak'), SK(232, 389));
def(264, st(-2, 'the scorpion\u2019s sting'), luck(305, 379));
def(265, ch('Bodies hang wrapped in the web.', ['Investigate the bodies', 290], ['Keep on climbing', 341]));
def(266, SK(131, [st(-2, 'the guard\u2019s first blow'), to(131)], 'Roll two dice: less than your Skill', 1));
def(267, st(-2, 'the fall into the pit'), iff('climbOK', 240, '267b'));
def('267b', SK(240, [st(-1, 'falling back'), to('267b')]));
def(268, ch('Your bribe has failed.', ['Make a break for it', 97], ['Try to escape through the door behind you', 149, '!seen:149'], ['Attack the patrol', 224]));
def(269, end('dead', 'The light destroys you.'));
def(270, to(210));
def(271, ch('Footpads on both sides.', ['Force your way through them', 151], ['Stand and fight', 78], ['Climb to safety', 72, hs('cl')]));
def(272, flag('houseShut'), note('You cannot go back to Brass\u2019s house now.'), ch('Back in the Market Square.', ['Go to the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(273, ifSk('pl', 335, 202));
def(274, luck(250, 394));
def(275, end('dead', 'There is no honest way here: go back to 1 and start again.'));
def(276, flag('house', '276'), ch('An impressive marble-floored hallway.', ['Go to the door beneath the landing', 47], ['Examine the suit of armor', 62], ['Go up the stairs', 368]));
def(277, iff('sneakOK', 396, 138));
def(278, ch('Pin-finger: win 10 gold pieces, or pay 5 if you fail.', ['Play', [SK(14, 376, 'Roll two dice: less than or equal to your Skill')]], ['Talk to Bald Morri instead', 195], ['Choose another option', 203]));
def(279, to(342));
def(280, fight(foe('Bats', 5, 12), {skMod:-2, win:43, note:'Fight them as one creature; take 2 from your Attack Strength.'}));
def(281, flag('houseShut'), note('You cannot go back to Brass\u2019s house now.'), ch('You hurry back to the Market Square.', ['Go to the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(282, st(-1, 'the chair'), to(68));
def(283, ch('They will take a magic potion or Provisions for five meals.', ['Give them your potion', [fn('givePotion'), to(203)], 'hasPotion'], ['Give them five meals', [prov(-5), to(203)], 'prov>=5'], ['Fight them', 28], ['Try to run away', 333]));
def(284, fn('clues'));
def(285, st(-2, 'the spider\u2019s fangs'), fn('vsSt', {d:'2d6', q:'Roll two dice against your current Stamina', y:235, n:312}));
def(286, to(240));
def(287, st(-3, 'the clutching grass'), ch('The grass winds round your legs.', ['Attack the grass', 219], ['Try to force your way free', 371]));
def(288, fn('slSword'), ch('An old bronze helmet (+1 Skill if worn; not a backpack item) and a polished stone axe.', ['Take both', [item('Bronze Helmet'), sk(1, 'the bronze helmet'), pack('Stone Axe'), to('288b')]], ['Take the helmet', [item('Bronze Helmet'), sk(1, 'the bronze helmet'), to('288b')]], ['Take the axe', [pack('Stone Axe'), to('288b')]], ['Take neither', '288b']));
def('288b', ifSk('ss', 102, 52));
def(289, flag('clueNoose', '289'), note('An important clue: note paragraph 289.'), ch('What next?', ['Go to the Rat and Ferret', 309, '!seen:309'], ['Look for a beggar', 26, '!seen:26'], ['Leave the Noose and look elsewhere', 387]));
def(290, iff(hs('sh'), SK(382, 222, 'Roll two dice, less 2 for Spot Hidden: your Skill or less', -2), SK(382, 222)));
def(291, lk(1, 'a fortunate meeting'), ch('The beggar offers you a set of lock-picks (not a backpack item).', ['Take them', [item('Lock-picks'), to(350)]], ['Leave them', 350]));
def(292, ch('What can block the light?', ['An obsidian disc', 87, has('Obsidian Disc')], ['A black cloak', 308, has('Black Hooded Cloak')], ['Something else', 397]));
def(293, ch('\u2018State your business.\u2019', ['Try to escape through the door behind you', 149], ['Try to bribe the patrol', 327], ['Make a break for it', 97], ['Attack the patrol', 224]));
def(294, ch('Nothing happens.', ['Point it at the site of the house', 346], ['Point it at the standing stone', 383]));
def(295, ifSk('sh', 21, 120));
def(296, end('dead', 'You fall in a welter of flame.'));
def(297, st(-3, 'a fall down the shaft'), to(236));
def(298, ch('A beggar asleep in the Guild.', ['Wake him', 385], ['Leave him and go by the far door', 350]));
def(299, end('dead', 'Taken by the City Guard.'));
def(300, iff('sneakOK', 279, 256));
def(301, ch('An inscription on the statue\u2019s base, across a small pond.', ['Wade across', 2], ['Jump across', 148]));
def(302, SK(12, 393));
def(303, ch('A hand-size gap beside the slab.', ['Feel for the catch with your hand', 56], ['Use a dagger', 164, has('Dagger')]));
def(304, st(-1, 'the spider\u2019s leg'), fight(foe('Giant Spider', 7, 8), {onRound:'firstFend', loseWounds:1, lose:285, win:353, note:'Winning the first round only fends it off. If you lose any round, turn to 285.'}));
def(305, to(79));
def(306, ch('You leave Brass\u2019s house behind.', ['Set out after the Eye of the Basilisk', 144], ['Go to the Merchants\u2019 Guild', 129, '!seen:129']));
def(307, ch('\u2018What do you want?\u2019', ['Run away', 144], ['Push him aside and look for the gem', 137]));
def(308, drop('Black Hooded Cloak'), ch('The cloak disintegrates.', ['Reach into the light and take the gem', 269], ['Throw something to knock the gem out', 130], ['Try to block the light', 292], ['Spend 2 Luck for a clue', [lk(-2, 'a clue'), to(338)], 'lk>=2']));
def(309, pay(1), ch('You order a mug of ale.', ['Ask Bald Morri about Brass', 195], ['Ask to join the game of pin-finger', 278]));
def(310, fight(foe('Guard', 6, 4), {rounds:3, after:299, win:337, note:'If the fight lasts more than three rounds, turn to 299.'}));
def(311, st(-2, 'your shadow'), ch('Your shadow attacks from behind.', ['Fight your own shadow', 11], ['Run away from it', 154]));
def(312, end('dead', 'Paralysed by the spider\u2019s venom.'));
def(313, st(-2, 'the Ghoul\u2019s blow'), fight(foe('Ghoul', 8, 7), {loseWounds:3, lose:171, win:57, note:'If the Ghoul hits you three more times, turn to 171.'}));
def(314, to(300));
def(315, ch('Let the sleepers settle.', ['Try the first door across the passage', 70], ['Try the second door across the passage', 76], ['Try the door at the other end of the landing', 321], ['Wait, then go back into the room', 277, ['seen:70', 'seen:76', 'seen:321']]));
def(316, ch('The Eye of the Basilisk, in a column of light.', ['Take the gem', 269], ['Throw something to knock it out of the light', 130], ['Try to block the light', 292]));
def(317, to('317b'));
def('317b', SK(152, [fight(foe('Poltergeist', 6, 99), {rounds:1, noDmg:true, foeDmg:1, after:'317b', win:'317b', note:'Winning the round only dodges its missile; losing costs 1 Stamina. Then try the portcullis again.'})], 'Roll two dice to lift the portcullis: your Skill or less'));
def(318, to(384));
def(319, ch('Your weapon bounces off its magical hide.', ['Use a magical weapon', 158], ['Try some other means', 73], ['Keep fending it off and hope for the best', 389]));
def(320, end('dead', 'The Eye of the Basilisk is beyond your reach.'));
def(321, ifSk('pl', 134, ch('The door is locked.', ['Investigate the doors off the landing', 45], ['Leave for the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144])));
def(322, to(144));
def(323, gold(5), ch('A throwing knife, a length of wire with a hook (a backpack item) and a cracked flask of potion.', ['Take the knife and the wire', [item('Throwing Knife'), pack('Wire and Hook'), to('323b')]], ['Take the knife', [item('Throwing Knife'), to('323b')]], ['Take the wire', [pack('Wire and Hook'), to('323b')]], ['Take neither', '323b']));
def('323b', ch('A Dwarf locked in an iron cage begs to be let out.', ['Drink the potion now', 247, '!seen:247'], ['Let the Dwarf out', 6], ['Make sure he is a thief first', 86], ['Ignore him and carry on', 155]));
def(324, ch('A small bottle of brightly glowing liquid.', ['Find out whether it will light the room', 92], ['Ignore it and carry on up the passage', 252]));
def(325, ch('Three doors off the landing.', ['The door on the left', 277], ['The first door on the right', 70], ['The second door on the right', 76]));
def(326, ch('The guard has not noticed you.', ['Knock him out', 38], ['Try to open the door', 266]));
def(327, fn('bribe', {y:44, n:268}));
def(328, iff('f:ogreDark', fight(foe('Ogre', 8, 12), {skMod:-2, win:342, note:'Take 2 from your Attack Strength because of the darkness.'}), fight(foe('Ogre', 8, 12), {win:342})));
def(329, end('dead', 'An arrow knocks you from the wall.'));
def(330, lk(-1, 'being hard-hearted'), to(350));
def(331, fight(foe('Unseen Monster', 5, 8), {skMod:-2, win:[flag('lizard'), to(157)], note:'Take 2 from your Attack Strength because of the darkness.'}));
def(332, ch('Thrown out of the Rat and Ferret.', ['Look for a beggar', 26, '!seen:26'], ['Visit Madame Star', 117, '!seen:117'], ['Leave the Noose and look elsewhere', 387]));
def(333, SK(9, 258, 'Roll two dice: less than or equal to your Skill'));
def(334, luck(174, 65));
def(335, gold(20), pack('Ledger', 'Wizard\u2019s Letter'), flag('clueHouse', '335'), note('An important clue: note paragraph 335.'), ch('What next?', ['Search the desk', 143, '!seen:143'], ['Leave via the window', 306], ['Investigate the doors at the other end of the landing', 325]));
def(336, fight(foe('Dog', 7, 7), {rounds:3, after:194, win:[fight(foe('Servants', 7, 9), {rounds:1, after:194, win:194, note:'Fight the servants as one enemy for one round.'})], note:'Fight three rounds, then turn to 194. If you kill the dog sooner, fight the servants for one round.'}));
def(337, to(210));
def(338, ifSk('pl', 145, SK(118, 29)));
def(339, fight(foe('Poltergeist', 6, 99), {rounds:3, noDmg:true, foeDmg:1, after:59, win:59, note:'Three rounds. Winning a round does not wound it; losing one costs 1 Stamina.'}));
def(340, drop('Heavy Chain'), SK(232, 389));
def(341, ifSk('sh', 88, 378));
def(342, ch('An iron key on a hook beside a brightly colored scorpion.', ['Try to take the key', [ifSk('pp', 13, 264)]], ['Leave it and try to pick the lock', 58]));
def(343, ifSk('sh', 286, 267));
def(344, to(77));
def(345, fn('bribe', {y:251, n:101}));
def(346, ch('Nothing happens.', ['Point it at the barrow', 294], ['Point it at the standing stone', 383]));
def(347, ch('The door is locked or bolted.', ['Make a break for it', 97], ['Attack the patrol', 224], ['Try to bribe the patrol', 327, '!seen:327']));
def(348, st(-1, 'a torn muscle'), to(43));
def(349, ifSk('sh', 181, [end('dead', 'Trapped until someone finds you. You have failed your test.')]));
def(350, ch('Two doors: a coin symbol on the left, a fish on the right.', ['Check the passage for traps', 357, hs('sh')], ['Open the door on the left', 189], ['Open the door on the right', 83]));
def(351, ch('A hole in the floor.', ['Go down the hole', [iff('climbOK', 216, 297)]], ['Go back and try the other end of the passage', 241]));
def(352, iff('sneakOK', 24, 331));
def(353, iff('climbOK', 265, 399));
def(354, ch('Two doors: a coin on the right, a fish on the left.', ['Open the door with the fish', 83], ['Open the door with the coin', 189], ['Check the passage for traps', 357, hs('sh')]));
def(355, to(68));
def(356, fn('darts', {w:210, down:true}));
def(357, ch('You avoid a hidden trap.', ['Try the left-hand door (coin symbol)', 3], ['Try the right-hand door (fish symbol)', 163]));
def(358, ch('A hunched form in the dark.', ['Hurry on across the square', 246], ['Attack the hunched figure', 230], ['Touch the hunched figure', 19]));
def(359, to(382));
def(360, st(-4, 'a jolt of electricity'), ifSk('sh', 182, 20));
def(361, SK(185, 261));
def(362, to(178));
def(363, to(43));
def(364, ifSk('ss', 253, 217));
def(365, ch('You hold on for dear life.', ['Keep fighting', 225], ['Try another approach', 73]));
def(366, lk(1, 'quick thinking'), fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 5, 4)], {win:31, note:'They come at you one at a time.'}));
def(367, st(-2, 'the Shapechanger\u2019s leap'), fight(foe('Shapechanger', 10, 10), {win:155}));
def(368, ch('The balcony and the landing.', ['Try the door on your left', 321], ['Investigate the doors on the landing', 45]));
def(369, fight([foe('First Dwarf', 7, 7), foe('Second Dwarf', 6, 7), foe('Third Dwarf', 6, 6)], {win:322, note:'Fight them one at a time.'}));
def(370, iff('lk>=1', luck(178, 370), [end('dead', 'Lost in the maze for ever.')]));
def(371, st(-3, 'the Tangleweed'), to(248));
def(372, ch('The guard snaps awake.', ['Attack him', 131], ['Try to bribe him', 345], ['Retreat', 270]));
def(373, fn('throwW'), SK(5, 249));
def(374, SK(207, 304));
def(375, st(-2, 'the falling drainpipe'), iff('hideOK', 116, 272));
def(376, luck(71, 199));
def(377, iff(hs('pl'), SK(295, '377b', 'Roll two dice and add 2: your Skill or less', 2), '377b'));
def('377b', ch('You cannot open the iron door.', ['Turn to the desk', 90, '!seen:90'], ['Search for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(378, luck(88, 42));
def(379, end('dead', 'The scorpion\u2019s venom takes you.'));
def(380, luck([st(-4, 'the searing light'), to(87)], [end('dead', 'You stumble into the searing light.')]));
def(381, lk(1, 'evading the trap'), to(191));
def(382, prov(2), to(341));
def(383, to(343));
def(384, ch('A locked front door and a drainpipe.', ['Open the front door', 276, hs('pl')], ['Climb the drainpipe', 108], ['Go back to the Merchants\u2019 Guild', 129, '!seen:129']));
def(385, ch('A frightened beggar.', ['Pretend to be a watchman and order him out', 330], ['Tell him you are a friend', 291]));
def(386, ch('Three ways in: the guarded front door, the back door and the drainpipe.', ['The back door', 159], ['The drainpipe', 225], ['Climb to the roof', 4, 'climbOK']));
def(387, ch('Where will you go?', ['To Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['To the Merchants\u2019 Guild', 129]));
def(388, ch('The Jib-Jib\u2019s howling fills the Guild; you flee.', ['Look for clues in Brass\u2019s house', [iff('f:house', [fn('toHouse')], 156)], 'houseOK'], ['Set out after the Eye of the Basilisk', 144]));
def(389, st(-3, 'the Gargoyle\u2019s claw'), iff('hideOK', 48, 175));
def(390, st(-1, 'a bruised shoulder'), SK(190, 51));
def(391, st(-1, 'a hard landing'), SK(144, 36));
def(392, ch('Barrow Hill: the barrow and the overgrown garden of the burnt house.', ['By the barrow', 30], ['By the house', 77]));
def(393, st(-2, 'the spirit\u2019s jolt'), sk(-1, 'the spirit\u2019s jolt'), lk(-1, 'the spirit\u2019s jolt'), ch('The dead thief rises.', ['Fight the Animated Corpse', 82], ['Run away', 192]));
def(394, ifSk('cl', 239, 296));
def(395, fight(foe('Gargoyle', 9, 10), {winWounds:1, win:133, note:'As soon as you win a round, turn to 133.'}));
def(396, gold(10), ch('Brass wears a key marked R on a silver chain.', ['Try to take the key', [ifSk('pp', 361, 261)]], ['Try the first door across the passage', 70], ['Try the second door across the passage', 76], ['Investigate the door at the other end of the landing', 321], ['Leave for the Merchants\u2019 Guild', 129, '!seen:129'], ['Set out after the Eye of the Basilisk', 144]));
def(397, {t:'lose', n:1, q:'Choose the object you hold in the light: it is destroyed'}, st(-4, 'the edge of the light'), ch('What now?', ['Reach into the light and take the gem', 269], ['Throw something to knock the gem out', 130], ['Try to block the light', 292], ['Spend 2 Luck for a clue', [lk(-2, 'a clue'), to(338)], 'lk>=2']));
def(398, ch('The Jib-Jib is silenced.', ['The door with the coin symbol', 3], ['The door with the fish symbol', 163]));
def(399, luck(213, 320));
def(400, end('win', 'You have passed your test and joined the Thieves\u2019 Guild of Port Blacksand.'));
const PG0 = 7, PGN = 124;
const PG = [0, 14, 14, 15, 15, 15, 15, 16, 16, 17, 17, 17, 17, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 21, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 26, 26, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 29, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 41, 41, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 44, 44, 44, 45, 45, 46, 46, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47, 48, 48, 49, 49, 49, 49, 49, 49, 49, 50, 50, 50, 50, 51, 51, 51, 52, 52, 52, 53, 53, 53, 54, 54, 55, 55, 55, 55, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 59, 59, 60, 60, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 72, 72, 72, 73, 74, 74, 74, 74, 74, 75, 75, 75, 76, 76, 76, 76, 77, 78, 78, 78, 78, 78, 78, 79, 79, 79, 80, 80, 80, 80, 81, 81, 82, 82, 83, 83, 83, 83, 83, 84, 84, 84, 85, 85, 85, 86, 86, 86, 86, 87, 88, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 95, 96, 96, 96, 97, 97, 97, 97, 97, 98, 98, 98, 98, 99, 99, 99, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 113, 114, 114, 115, 115, 115, 115, 115, 115, 116, 116, 116, 116, 116, 117, 117, 117, 118, 118, 118, 118, 118, 119, 119, 119, 119, 120];
const PE = [0, 14, 14, 15, 15, 15, 15, 16, 16, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 36, 37, 38, 38, 38, 39, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 46, 46, 46, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 49, 49, 49, 49, 49, 49, 49, 50, 50, 50, 50, 51, 51, 52, 52, 52, 52, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 57, 57, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 70, 70, 70, 71, 71, 71, 71, 72, 72, 73, 73, 74, 74, 74, 74, 74, 75, 75, 75, 76, 76, 76, 77, 77, 78, 78, 78, 78, 78, 78, 79, 79, 79, 80, 80, 80, 80, 81, 82, 82, 82, 83, 83, 83, 83, 84, 84, 84, 85, 85, 85, 85, 86, 86, 86, 87, 87, 88, 88, 88, 88, 89, 89, 89, 90, 90, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 97, 97, 98, 98, 98, 98, 99, 99, 100, 100, 101, 101, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 105, 105, 106, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 109, 109, 110, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 114, 114, 114, 115, 115, 115, 115, 115, 115, 116, 116, 116, 116, 117, 117, 117, 118, 118, 118, 118, 118, 118, 119, 119, 119, 120, 120];
const RULINGS = [
  ['Special Skills', 'You choose three of the seven at the start. A rope and grapnel lets you climb as if you had Climb, the footpads\u2019 rags let you move as if you had Sneak, the black hooded cloak lets you hide as if you had Hide, and the lock-picks give you Pick Lock, except where a paragraph says otherwise.'],
  ['Backpack', 'Your backpack holds six items; your Provisions count as one and your potion as another. Your sword, clothing, money, the hand-lamp, torch and tinder-box you start with, and anything the book says is not a backpack item do not count. When you pick up a seventh, the guide asks you to leave one behind.'],
  ['Brass\u2019s house', 'Where the book offers Brass\u2019s house \u201cif you haven\u2019t been there before\u201d, the guide offers it until you have been there, or when the book has told you to note an entry for going back (7, 276). After you have fled the house (60, 261, 272, 281) it is not offered again.'],
  ['The three clues (284)', 'The book asks you to put together the first figures of three noted paragraphs. The guide does this from the clues you have noted; without all three you have failed the test.'],
  ['The Giant Spider (235)', 'If you resume the fight after its bite, killing it takes you to 353, the only way on the book gives.']
];
const NOTPACK = ['Shortsword', 'Leather Jerkin and Leggings', 'Backpack', 'Hand-lamp', 'Torch', 'Tinder-box', 'Silver Whistle', 'Black Hooded Cloak', 'Lock-picks', 'Key marked R', 'Bronze Helmet', 'Throwing Knife', 'Skeleton Lord\u2019s Sword'];
const packItems = c => inv(c).filter(x => !NOTPACK.includes(x));
const packCount = c => packItems(c).length + (num(c.prov) > 0 ? 1 : 0) + (c.ffPot && num(c.ffDoses) > 0 ? 1 : 0);
const sneakOK = c => !!F0(c).sk_sn || hasI(c, 'Footpads\u2019 Rags');
const hideOK = c => !!F0(c).sk_hi || hasI(c, 'Black Hooded Cloak');
const climbOK = c => !!F0(c).sk_cl || hasI(c, 'Rope and Grapnel');
const pickOK = c => !!F0(c).sk_pl || hasI(c, 'Lock-picks');
const houseOK = c => { const F = F0(c); return !F.houseShut && (!F.houseVisit || !!F.house); };
const magicW = c => hasI(c, 'Skeleton Lord\u2019s Sword');
const shadowFoe = (c, s) => fight(foe('Your shadow', num(c.sk), num(c.st)), Object.assign({win:s.w}, s.rounds ? {rounds:s.rounds, after:s.w, noDmg:true, note:'Three rounds: you are running, so a round you win does not wound your shadow; a round it wins wounds you as normal.'} : {note:'Your shadow has your own Skill and Stamina.'}));
const fnx = {
  toHouse(c, s, h){ const F = F0(c); return [to(F.house || 156)]; },
  shadow(c, s, h){ return [shadowFoe(c, s)]; },
  darts(c, s, h){ return [{t:'dice', d:'1d6', k:'dart', q:'Roll one die: the darts that hit you'}, ch('Halve the damage with a Test of your Luck?', ['Test your Luck', [luck([fn('dart2', Object.assign({}, s, {half:1}))], [fn('dart2', s)])]], ['Take the full damage', [fn('dart2', s)]])]; },
  dart2(c, s, h){ const F = F0(c); let d = num(F.dart); if(s.half) d = s.down ? Math.floor(d / 2) : Math.ceil(d / 2); c.st = num(c.st) - d; h.say(c, `The darts cost you ${d} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'The darts finish you.')] : [to(s.w)]; },
  grubs(c, s, h){ return fnx.darts(c, s, h); },
  vsSt(c, s, h){ return [{t:'dice', d:s.d, k:'vs', q:s.q}, fn('vsSt2', s)]; },
  vsSt2(c, s, h){ return num(F0(c).vs) <= num(c.st) ? A(s.y) : A(s.n); },
  allGold(c, s, h){ if(num(c.gold)) h.say(c, `You lose your ${num(c.gold)} gold pieces.`); c.gold = 0; return []; },
  bribe(c, s, h){ return [{t:'num', k:'offer', q:`How many gold pieces will you offer? (You have ${num(c.gold)}.)`, min:1, max:Math.max(1, num(c.gold))}, fn('bribe2', s)]; },
  bribe2(c, s, h){ const F = F0(c), n = Math.max(0, Math.min(num(c.gold), num(F.offer))); c.gold = num(c.gold) - n; h.say(c, `You offer ${n} gold piece${n === 1 ? '' : 's'}.`); return [{t:'dice', d:'1d6', k:'br', q:`Roll one die: ${n} or less and the offer works`}, fn('bribe3', {yes:s.y, no:s.n, amt:n})]; },
  bribe3(c, s, h){ return num(F0(c).br) <= num(s.amt) ? [to(s.yes)] : [to(s.no)]; },
  loot196(c, s, h){ return [ch('The footpads\u2019 shortsword (a backpack item, and a weapon if yours was broken).', ['Take it', [pack('Spare Shortsword'), fn('rearm')]], ['Leave it', []]),
    ch('A chair-leg (a backpack item).', ['Take it', pack('Chair-leg')], ['Leave it', []]),
    ch('Two lengths of heavy chain (one backpack item).', ['Take them', pack('Heavy Chain')], ['Leave them', []]),
    ch('The rags the footpads tie round their feet (not a backpack item): you move as if you had Sneak.', ['Take them', [item('Footpads\u2019 Rags')]], ['Leave them', []])]; },
  rearm(c, s, h){ const F = F0(c); if(F.swordBroken){ delete F.swordBroken; h.say(c, 'You have a sword again.'); } return []; },
  throwW(c, s, h){ const o = [['Throw your sword', [drop('Shortsword'), flag('swordBroken')], has('Shortsword')], ['Throw your dagger', [drop('Dagger')], has('Dagger')], ['Throw your throwing knife', [drop('Throwing Knife')], has('Throwing Knife')], ['Throw the spare shortsword', [drop('Spare Shortsword')], has('Spare Shortsword')]];
    return [ch('Which weapon do you throw? Cross it off.', ...o)]; },
  footpadResume(c, s, h){ const n = num(F0(c)._foeSt) || 6; return [fight(foe('Footpad', 8, n), {onRound:'footpad', win:218, note:'You fight on with the Footpad\u2019s Stamina as it was.'})]; },
  spiderResume(c, s, h){ const n = num(F0(c)._foeSt) || 8; return [fight(foe('Giant Spider', 7, n), {win:353, note:'You carry on fighting the Giant Spider.'})]; },
  slSword(c, s, h){ return [ch('The Skeleton Lord\u2019s sword: magic, and when you wound a foe you add 1 to your Attack Strength for the next round.', ['Take it', [item('Skeleton Lord\u2019s Sword')]], ['Leave it', []])]; },
  givePotion(c, s, h){ c.ffDoses = 0; h.say(c, 'You hand over your potion.'); return []; },
  clues(c, s, h){ const F = F0(c); if(F.clueHouse && F.clue90 && F.clueNoose){ const n = String(F.clueHouse)[0] + '9' + String(F.clueNoose)[0]; h.say(c, `House ${F.clueHouse}, Guild 90, Noose ${F.clueNoose}: you turn to ${n}.`); return [to(n)]; }
    return [end('dead', 'You do not have all three clues: you have failed your test.')]; },
  packCheck(c, s, h){ const over = packCount(c) - 6; if(over <= 0) return []; return [{t:'lose', n:over, only:packItems(c), q:'Your backpack holds only six items: leave something behind'}]; },
  chooseSk(c, s, h){ const F = F0(c), n = SKL.filter(([k]) => F[k]).length; if(n >= 3) return [];
    return [ch(`Choose your Special Skills (${3 - n} more to choose).`, ...SKL.filter(([k]) => !F[k]).map(([k, lab]) => [lab, [flag(k), fn('chooseSk')]]))]; },
  /* fight hooks */
  slord(c, st, f, h){ const x = f.foes[0]; x.skNow = f.last && f.last.t === 'wound' ? num(x.sk) + 1 : null; },
  coil(c, st, f, h){ const F = F0(c); if(!F.coilFree && f.last && f.last.t === 'hit'){ f.foes[0].st += num(f.last.d); F.coilFree = 1; h.say(c, 'You break free of its coils, but have not wounded it.'); } },
  firstFend(c, st, f, h){ if(f.rnd === 1 && f.last && f.last.t === 'hit'){ f.foes[0].st += num(f.last.d); h.say(c, 'You only fend off its first attack.'); } },
  possessor(c, st, f, h){ if(f.last && f.last.t === 'wound'){ c.lk = Math.max(0, num(c.lk) - 1); h.say(c, 'It drains 1 Luck.'); } },
  footpad(c, st, f, h){ const y = f.yd || []; if(y.length === 2 && y[0] === 1 && y[1] === 1 && !F0(c).swordBroken){ h.say(c, 'A double 1: the Footpad\u2019s chain catches your sword.'); return [luck([fn('footpadResume')], [to(166)])]; } },
  trackLoss(c, st, f, h){ const F = F0(c); F.noLoss = !(f.last && f.last.t === 'wound'); F.noLossR = f.rnd; },
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have a shortsword, a leather jerkin and leggings, a backpack, a hand-lamp, a torch, a tinder-box, 5 gold pieces, Provisions for ten meals and your potion. Choose three Special Skills.'), gold(5), fn('chooseSk'), fn('packCheck'), to(1));
const book0 = {id:'ff:29', sys:'ff', title:'Midnight Rogue', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], eatAny:4, potDoses:1,
  kit:['Shortsword', 'Leather Jerkin and Leggings', 'Backpack', 'Hand-lamp', 'Torch', 'Tinder-box'], weapon:c => hasI(c, 'Skeleton Lord\u2019s Sword') ? 'The Skeleton Lord\u2019s sword' : hasI(c, 'Shortsword') ? 'Shortsword' : hasI(c, 'Spare Shortsword') ? 'Shortsword' : 'Broken sword',
  kitText:'A shortsword, leather jerkin and leggings, a backpack, a hand-lamp, a torch, a tinder-box, 5 gold pieces and Provisions for ten meals. Choose one potion, then three Special Skills when you set out.',
  startLine:'The Test of Apprentices: before dawn you must find and steal the Eye of the Basilisk from the merchant Brass.',
  use:{'Bottle of Brandy (3 drinks)':{fight:false, x:'You take a drink of the brandy', st:2, keep:'Bottle of Brandy (2 drinks)'}, 'Bottle of Brandy (2 drinks)':{fight:false, x:'You take a drink of the brandy', st:2, keep:'Bottle of Brandy (1 drink)'}, 'Bottle of Brandy (1 drink)':{fight:false, x:'You take the last drink of the brandy', st:2}},
  test(c, t){ if(t === 'sneakOK') return sneakOK(c); if(t === 'hideOK') return hideOK(c); if(t === 'climbOK') return climbOK(c); if(t === 'pickOK') return pickOK(c); if(t === 'houseOK') return houseOK(c); if(t === 'magicW') return magicW(c);
    if(t === 'clothOK') return hasI(c, 'Black Hooded Cloak') || hasI(c, 'Footpads\u2019 Rags'); if(t === 'hasPotion') return !!c.ffPot && num(c.ffDoses) > 0; },
  fightActs(c, st, f){ const F = F0(c); return st.escapeNoLoss && f.rnd > 0 && F.noLossR === f.rnd && F.noLoss ? [{label:`Escape (turn to ${st.escapeNoLoss}): you lost no Stamina this round`, noRoll:true, run:(c, f, r, H) => [to(st.escapeNoLoss)]}] : []; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(F.swordBroken && !['Spare Shortsword', 'Dagger', 'Skeleton Lord\u2019s Sword', 'Stone Axe'].some(n => hasI(c, n))) v -= 3;
      if(magicW(c) && f && f.last && f.last.t === 'hit' && num(f.wonRow) > 0) v += 1; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Special Skills', SKL.filter(([k]) => F[k]).map(([, l]) => l).join(', ') || 'none chosen yet']);
    r.push(['Backpack', `${packCount(c)} of 6 items`]);
    const cl = [F.clueHouse && 'house ' + F.clueHouse, F.clue90 && 'Guild 90', F.clueNoose && 'Noose ' + F.clueNoose].filter(Boolean); if(cl.length) r.push(['Clues noted', cl.join(', ')]);
    if(F.swordBroken) r.push(['Weapon', 'sword broken: \u22123 Attack Strength']);
    return r; }
};
window.BOOKS.ff29 = book0;
})();
