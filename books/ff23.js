/* Robin Waterfield, Masks of Mayhem (Fighting Fantasy 23, Puffin, 1986). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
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
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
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
def(1, note('Truehand\u2019s advice: seek Hever, lord of Fallow Dale, and win his horn.'), to(53));
def(2, prov(-2), to(68));
def(3, fn('stDie', {why:'the fall down the shaft'}), ch('An old mine tunnel.', ['Go west', 394], ['Go east', 144]));
def(4, iff('f:vashti', to(258), to(136)));
def(5, fn('noProv'), ch('Transported to the eastern side of the lake, in mist.', ['Stay until the mist clears', 27], ['Press on regardless', 138]));
def(6, to(101));
def(7, ch('Bowled over by the fleeing animals.', ['Carry on south towards the fire', 288], ['Go north with the animals', 47]));
def(8, to(111));
def(9, ch('Inside the hollow trunk.', ['Stay exactly where you are', 211], ['Climb up the inside of the tree', 73]));
def(10, lk(1, 'surviving the bush-fire'), ch('Along the edge of the canyon.', ['Head east', 98], ['Head west', 70]));
def(11, lk(-2, 'Morgana\u2019s curse'), ch('You break the spear.', ['Carry on north through the village', 56], ['Leave the village and travel north-east', 323]));
def(12, st(-2, 'the Kraken\u2019s tentacles'), to(85));
def(13, prov(-2), ch('A bush-fire races towards you.', ['Stay where you are', 148], ['Race north away from the fire', 47], ['Find its western limit', 332], ['Find its eastern limit', 62], ['Move towards the fire', 221]));
def(14, fight(foe('Pygmy Orc', 7, 10), {onRound:'orc5', win:268, note:'Win within five Attack Rounds, or another Orc joins in.'}));
def(15, fn('ateQ', {why:'your underground journey'}), ch('The tunnel forks.', ['Take the left branch', 399], ['Take the right branch', 276]));
def(16, ch('A large cavern, not lit by torches.', ['Enter the cavern', 59], ['Turn back and take the side-passage', 306]));
def(17, end('dead', 'The bush-fire reaches you.'));
def(18, st(-2, 'an awkward landing'), to(313));
def(19, iff('has:Horn of Hever', to(335), to(72)));
def(20, ch('A tiny trail across Pikestaff Plain, south-west to north-east.', ['Ignore it and carry on north', 140], ['Wait by it', 202]));
def(21, ch('Night falls in Affen Forest.', ['Camp by the lakeside', 316], ['Carry on through the dusk', 242]));
def(22, fn('riddle', {k:'vashti', q:'Vashti asks how to leave her domain: enter the page number where your clue was found', ok:208, bad:329}));
def(23, ch('The old woman laughs hysterically.', ['Slap her face', 164], ['Leave her', 336]));
def(24, ch('The road.', ['Continue along the road', 312], ['Cross the ploughed field', 396]));
def(25, ch('A wounded hill-tribe warrior blocks the stream.', ['Give her your Potion of Healing', [drop('Potion of Healing'), to(338)], 'has:Potion of Healing'], ['Do nothing more', 300]));
def(26, st(2, 'a long sleep'), iff('has:Crystal Mirror', to(58), to(149)));
def(27, st(-2, 'the chill mist'), to(362));
def(28, ch('The chief Elf asks why you are here.', ['Tell them of your quest', 218], ['Make up some other reason', 5], ['Try to look in the mirror', 87]));
def(29, luck(unflag('tied'), [], 'Lucky: he unties you'), to(173));
def(30, note('The statuette is Cholumbara, a minor farming goddess of Khul.'), to(112));
def(31, ch('Back on the trail.', ['Turn left', 263], ['Turn right', 156]));
def(32, ch('The tunnel forks like a serpent\u2019s tongue.', ['Go left', 19], ['Go right', 224]));
def(33, SK(64, 6, 'Roll two dice: less than your Skill', 1));
def(34, prov(-1), to(68));
def(35, fn('stDie', {plus:2, why:'the fall'}), to(204));
def(36, ch('Wooden rungs down the shaft.', ['Leave the area', 343], ['Trust the ladder', 289], ['Tie your rope to a beam and let yourself down', 225, 'has:Rope']));
def(37, iff('has:Wildcat\u2019s Pelt', to(344), iff('has:Antifreeze Potion', to(344), to(227))));
def(38, ch('The waterfall ahead.', ['Lasso one of the rocks', 302, 'has:Rope'], ['Wedge the log against two rocks', 217]));
def(39, flag('badFlask'), note('Your flask is rotted: Provisions restore only 3 Stamina until you find another.'), to(76));
def(40, fight(foe('The Traitor', 8, 10), {win:400}));
def(41, fight(foe('Spit Viper', 4, 4), {skMod:-5, win:[sk(-1, 'the acid'), ch('The ant-trail.', ['Stay waiting by the ant-trail', 277], ['Carry on north', 140])], note:'Reduce your Skill by 5 for this fight: the acid blinds you.'}));
def(42, ch('Hever offers to have your things taken to your room.', ['Accept', 71], ['Decline', 389]));
def(43, fight(foe('Alligator', 7, 10), {skMod:-1, win:393, note:'Reduce your Skill by 1 in the water.'}));
def(44, note('Her riddle: \u201cI am not earth, but I can support; not water, but I can yield; not air, but I can belch; not fire, but I can explode.\u201d'), ch('Seek the Juja.', ['Walk on north', 336], ['Walk on north-east', 323], ['Ask what happened to the village', 249]));
def(45, unflag('tied'), to(382));
def(46, fight(foe('Ice Dragon', 10, 6), {win:[drop('Cloak of Temporary Invisibility'), ch('The Dragon is dead.', ['Search its cave', 204], ['Push on for Krill Garnash', 298])], note:'You wound it twice unseen (4 Stamina already off); then fight on.'}));
def(47, ch('An impassable canyon.', ['Tie your rope to a boulder and let yourself down', 90, 'has:Rope'], ['Run along the cliff to the west', 278], ['Run along it to the east', 134], ['Race back towards the fire', 359]));
def(48, to(358));
def(49, ch('A side-passage on your left.', ['Take the side-passage', 306], ['Carry on', 16]));
def(50, flag('tied'), flag('tribe', 1), to(29));
def(51, luck(33, 6));
def(52, st(-4, 'burns'), to(114));
def(53, ch('Lake Nekros.', ['Build a raft and cross the lake', 109], ['Go round its eastern edge, through rolling hills', 245], ['Go round its western edge, through Affen Forest', 21]));
def(54, luck(124, 18));
def(55, fight(foe('Shadow Monster', 7, 6), {dmg:1, win:[ch('Which way now?', ['North-east', 323], ['North', 336])], note:'You can cause it only 1 Stamina of injury each round you win.'}));
def(56, ch('An old woman threading bones in front of a ruined farmhouse.', ['Approach her', 23], ['Go round the farmhouse under cover', 336]));
def(57, ch('The shafts end; foul air ahead.', ['Plod on through the darkness', 352], ['Go back east past the main shaft', 388]));
def(58, drop('Crystal Mirror'), to(209));
def(59, iff('f:galrin', to(100), end('dead', 'The eleven Golems mangle you.')));
def(60, sk(-1, 'the creature\u2019s paw'), st(-2, 'the creature\u2019s paw'), to('142b'));
def(61, ch('The tunnel ends; you turn back.', ['Keep to the right-hand wall', 309], ['Keep to the left-hand wall', 141]));
def(62, to(332));
def(63, end('dead', 'The bridge snaps.'));
def(64, fn('foeDie'), fight(foe('Nandibear', 9, 11), {foeDie:true, win:222, note:'Roll one die and take that many Stamina off it before the fight.'}));
def(65, end('dead', 'Impaled by the spiked door.'));
def(66, drop('Statuette'), lk(1, 'the farmer\u2019s joy'), to(78));
def(67, flag('badFlask'), note('Your flask is rotted: Provisions restore only 3 Stamina until you find another.'), to(226));
def(68, iff('f:antTrail', to(291), to(350)));
def(69, to(382));
def(70, iff('has:Cloak of Temporary Invisibility', ch('A Giant Bloodhawk attacks.', ['Use the Cloak', 103], ['Fight it', 327]), to(327)));
def(71, st(4, 'the feast'), drop('Royal Helmet'), ch('Your helmet is stolen; a rope hangs from the window.', ['Go down the rope alone after the thieves', 166], ['Wait for Hever', 137]));
def(72, ch('A side-passage opens to your right.', ['Take it', 369], ['Carry straight on', 170]));
def(73, ch('At the top of the hollow tree.', ['Keep quiet and let them pass', 211], ['Drop on the last Elf', 286]));
def(74, end('dead', 'The skeleton\u2019s deadly beam.'));
def(75, lk(1, 'the plan works'), iff('has:Boots of Agility', to(372), to(188)));
def(76, luck(135, 280));
def(77, st(-2, 'the Wildcat\u2019s leap'), fight(foe('Wildcat', 6, 8), {noHorn:true, onRound:'cat4', win:13, note:'Win within four rounds and the pelt is worth keeping.'}));
def(78, ch('Hever is dining.', ['Join him straight away', 42], ['Ask to be shown to your room first', 120]));
def(79, ch('The bank grows boggy.', ['Head left through the forest', 274], ['Continue along the bank', 97]));
def(80, fn('alchemist'));
def(81, iff('f:vashti', to(258), to(347)));
def(82, prov(-99), st(-3, 'weakness'), to(178));
def(83, lk(-2, 'cowardice'), to(384));
def(84, ch('The village has been wiped out.', ['Poke around the houses', 315], ['Walk on', 56]));
def(85, flag('galrin'), lk(2, 'freeing the spectral army'), note('Galrin\u2019s host will help you once; the book says when you may call on him.'), to(108));
def(86, lk(1, 'crossing the chasm'), fn('ateQ', {why:'your underground journey'}), to(388));
def(87, iff('f:tied', to(192), to(150)));
def(88, note('Your helmet bears the sigil of the ruler: the one Morgana lacks.'), to(37));
def(89, to(254));
def(90, end('dead', 'Marooned on the ledge.'));
def(91, luck(255, 41));
def(92, item('Iron Sceptre'), to(231));
def(93, fight(foe('Hellfire Spirit', 9, 12), {dmg:3, win:132, note:'Hever fights with you: each round you win costs it 3 Stamina.'}));
def(94, R6([[1, 3, 244], [4, 6, 174]], 'The spear: roll one die'));
def(95, ch('Behind a tree-trunk; six Elves surround your old hiding-place.', ['Make a run for it', 297], ['Keep creeping away', 158]));
def(96, luck(339, 35));
def(97, st(-2, 'the clinging mire'), ch('The bog ends.', ['Rest for the night', 316], ['Carry on along the bank', 234]));
def(98, iff('has:Cloak of Temporary Invisibility', ch('A Hill Giant attacks.', ['Use the Cloak', [drop('Cloak of Temporary Invisibility'), to(180)]], ['Fight him', '98b']), to('98b')));
def('98b', fight(foe('Hill Giant', 9, 11), {win:[gold(3), ch('A badly dented plain helmet in his pack.', ['Try it on', 311], ['Leave it and go on', 180])]}));
def(99, ch('Food and drink for 2 Gold Pieces.', ['Buy it', [pay(2), st(2, 'food and drink'), to(24)], 'gold>=2'], ['Leave the village', 24]));
def(100, flag('galrinUsed'), to(295));
def(101, fight(foe('Nandibear', 9, 11), {skMod:-1, win:222, note:'Reduce your Skill by 1 in the dark.'}));
def(102, end('dead', 'Your own fire is driven back on you.'));
def(103, drop('Cloak of Temporary Invisibility'), to(327));
def(104, iff('st<=11', to(197), to(15)));
def(105, ch('No sign of the nest.', ['Carry on along the trail', 304], ['Turn north again', 140]));
def(106, gold(10), item('Garnet Ring'), ch('Two paths north in the morning.', ['The north-west path', 115], ['The north-east path', 398]));
def(107, ch('A hut: a table with bowl and spoon.', ['Leave before the occupant appears', 231], ['Look around', 279]));
def(108, ch('Mist.', ['Stay until it clears', 27], ['Press on regardless', 138]));
def(109, end('dead', 'Tentacles pull you under the lake.'));
def(110, drop('Choker'), lk(-1, 'the strangling choker'), ch('Which way?', ['North', 336], ['North-east', 323]));
def(111, drop('Royal Helmet'), ch('Locked in your room; your helmet is gone; a rope hangs from the window.', ['Go down the rope after the thieves', 166], ['Call for help', 377], ['Await developments', 342]));
def(112, ch('The things from the Doragars\u2019 lair.', ['The Snattacat\u2019s tusk', 301, 'has:Snattacat\u2019s Tusk'], ['The leather pouch', 331, 'has:Leather Pouch'], ['The statuette', 30, 'has:Statuette'], ['None of these', 121]));
def(113, fight(foe('Bloodsucking Spider', 6, 14), {flee:{to:273}, win:126}));
def(114, to(10));
def(115, fn('ateQ', {why:'your time in the forest'}), ch('Two paths.', ['The north-west path into the trees', 263], ['The north-easterly path', 82]));
def(116, end('dead', 'Dashed on the rocks below the waterfall.'));
def(117, ch('The river at the foot of the canyon.', ['Wade or swim across', 235], ['Paddle across on a log', 368]));
def(118, st(-3, 'frantic scrabbling'), to(399));
def(119, end('dead', 'The door opens on your destruction.'));
def(120, fight(foe('Pygmy Orc', 7, 8), {rounds:2, after:[ch('More soldiers come running; the Orc darts away.', ['Follow the Orc', 8], ['Wait for the reinforcements', 111])]}));
def(121, iff('prov>=1', [prov(-1), st(4, 'rest and a meal')], st(2, 'rest and fresh water')), lk(2, 'surviving the mine'), to(343));
def(122, ch('A skeleton on a throne of weeds at the bottom of the pool.', ['Dive down to investigate', 261], ['Swim to the northern shore', 393]));
def(123, iff('has:Snow-shoes', to(198), iff('has:Boots of Agility', to(198), to(363))));
def(124, to(313));
def(125, ch('Marsh Vile by night.', ['Turn north-east at last', 374], ['Explore Marsh Vile', 345]));
def(126, ch('Two oak trees crown a hill.', ['Climb the hill to the trees', 387], ['Carry on', 37]));
def(127, SK(228, 203, 'Roll less than your Skill', 1));
def(128, ch('Two hill tribesmen in snow-shoes.', ['Use the Cloak of Invisibility', 390, 'has:Cloak of Temporary Invisibility'], ['Approach them peacefully', 383], ['Attack', 282]));
def(129, fight([foe('First Pygmy Orc', 6, 10), foe('Second Pygmy Orc', 5, 8)], {mode:'all', kept:'orc', win:268, note:'Pick one to fight; the other strikes at you each round. The first Orc keeps any wounds you gave it.'}));
def(130, luck(297, 358));
def(131, iff('st<=10', to(153), to(354)));
def(132, fn('provFull'), item('Water-flask'), unflag('badFlask'), to(20));
def(133, ch('On a rock in the river.', ['Use your Boots of Agility', 372, 'has:Boots of Agility'], ['Use your rope', 188, 'has:Rope'], ['Use the slippery rocks as stepping-stones', 159], ['Push the log from rock to rock', 324]));
def(134, end('dead', 'The fire reaches you.'));
def(135, ch('A Kraken slides out of the lake.', ['Run', 183], ['Fight', 307]));
def(136, end('dead', 'An unseen enemy stabs you in the back.'));
def(137, flag('comp', 5), to(166));
def(138, ch('An animal trail runs left and right.', ['Turn left', 156], ['Turn right', 263], ['Continue through the trackless hills', 189]));
def(139, end('dead', 'The trail crumbles into the chasm.'));
def(140, ch('No end to the grass by nightfall.', ['Bed down for the night', 2], ['Press on', 34]));
def(141, luck(86, 163));
def(142, iff('has:Cloak of Temporary Invisibility', ch('An Ice Hulk stares at you.', ['Use the Cloak to avoid it', [drop('Cloak of Temporary Invisibility'), to(267)]], ['Fight it', '142b']), to('142b')));
def('142b', fight(foe('Ice Hulk', 6, 12), {noHorn:true, kept:'hulk', onRound:'hulk', win:267, note:'The first time you win a round, the book sends you to 392.'}));
def(143, ch('The distant figure.', ['Call out again', 360], ['Give up and carry on', 341]));
def(144, item('Copper Nugget'), ch('A stench from a side-passage on your right.', ['Take it', 325], ['Continue along the main tunnel', 370]));
def(145, fight(foe('Chimera', 7, 6), {foeDmg:3, onRound:'chimera', win:[ch('The bridge is burning through.', ['Continue across', 63], ['Retreat towards the cliff', 272])], note:'Its breath: 3 Stamina each round it wins, and 1 even in rounds it loses.'}));
def(146, end('dead', 'Your captors spear you.'));
def(147, st(-1, 'running into the wall'), to(101));
def(148, SK(206, 134, 'Roll two dice: your Skill or less'));
def(149, ch('Hever\u2019s test: the Sabre-toothed Tiger of Affen Forest.', ['Accept the test', 240], ['Refuse', 83]));
def(150, fight(foe('Wood Elf Chief', 7, 10), {win:[item('Crystal Mirror'), ch('The mirror is yours.', ['Look in it straight away', 209], ['Keep it for later', 351])]}));
def(151, ch('A Water Snake coils round your legs.', ['Poke at it with your sword', 127], ['Struggle on through', 104]));
def(152, iff('has:Sorrel', [drop('Sorrel'), st(4, 'the healer\u2019s lotion')], note('Without sorrel the healer cannot help you.')), to(24));
def(153, end('dead', 'The poisoned rocks.'));
def(154, ch('Ask the Elves one question.', ['About Galrin', 248], ['What they have seen in the mirror', 169], ['For free passage through the forest', 69]));
def(155, ch('They ask why you trespass.', ['Say you have come to kill Morgana', 314], ['Say you are a hunter', 194]));
def(156, fight(foe('Wight', 9, 12), {win:[item('Wight\u2019s Sword'), {t:'sk', n:1, over:true, why:'the Wight\u2019s ancient sword'}, ch('The Wight\u2019s sword is yours.', ['Stay until the mist clears', 362], ['Continue on your way', 3])]}));
def(157, SK(12, 216, 'Roll two dice: your Skill or less'));
def(158, ch('Two places to hide.', ['The hollow trunk of a blasted tree', 9], ['A dip covered in ivy and bracken', 48]));
def(159, fn('rocks', {n:3, die:1, helm:2, ok:293, why:'the three stepping-stones'}));
def(160, luck(219, 349));
def(161, item('Orb'), note('Mud cleaned from the orb shows a line about the number of the ruler\u2019s wave: twenty-one.'), ch('At the top of the cliff.', ['Head north for a while', 357], ['Head north-east', 374]));
def(162, fn('loseHelmet'), luck(259, 139));
def(163, end('dead', 'You step into thin air.'));
def(164, ch('\u201cGive me something precious.\u201d', ['Offer her something', 326], ['Leave her and go on', 336]));
def(165, ch('Solid ground to right and left.', ['Turn left', 381], ['Turn right', 263], ['Keep jumping straight ahead', 193]));
def(166, iff('n:comp>=1', to(14), to(356)));
def(167, note('\u201cYou will come to three doors: take the wooden one.\u201d'), to(374));
def(168, R6([[1, 2, 52], [3, 4, 17], [5, 6, 114]], 'Is there time for your fire-break? Roll one die'));
def(169, lk(1, 'the vision in the mirror'), note('In the mirror you stand between two oaks, an object raised in each hand; one of them is long.'), to(382));
def(170, end('dead', 'Iron grilles and seven serpents.'));
def(171, fight([foe('First Spriggan', 6, 8), foe('Second Spriggan', 7, 8)], {win:106, note:'Defeat the first two and the other four run away.'}));
def(172, fn('hoard', {got:[]}));
def(173, iff('n:tribe>=2', to(176), iff('n:tribe>=1', to(210), to(287))));
def(174, end('dead', 'The spear catches you between the shoulder-blades.'));
def(175, to(343));
def(176, luck(378, 360));
def(177, st(2, 'Hever\u2019s food'), to(384));
def(178, ch('Fallow Dale: Hever\u2019s castle a few kilometers away.', ['Go through the village', 305], ['Cross the large ploughed field', 396]));
def(179, lk(-2, 'Morgana\u2019s curse'), flag('cursed'), to(77));
def(180, ch('A place to cross the gorge.', ['Cross the rope bridge', 247], ['Go down the trail', 117]));
def(181, ch('The ruined mine buildings.', ['Investigate the main shaft', 36], ['The outhouse with the collapsed roof', 212], ['The hut that looks intact', 107]));
def(182, st(-1, 'its claws graze you'), to('142b'));
def(183, fn('loseProvDie'), st(-1, 'lack of sleep'), to(108));
def(184, ch('Ask the bard to sing.', ['The old story of Pyke and the Firefox', 296], ['A new song about your visit', 232]));
def(185, end('dead', 'The alchemist blasts you into oblivion.'));
def(186, sk(-1, 'a sprained ankle'), luck(337, 310));
def(187, end('dead', 'A Slime Sucker devours you.'));
def(188, fn('rocks', {n:4, die:0, helm:1, ok:293, why:'the four rocks, with your rope'}));
def(189, luck(31, 340));
def(190, drop('Cloak of Temporary Invisibility'), to(272));
def(191, end('dead', 'Trampled in the rush, the fire takes you.'));
def(192, end('dead', 'The mirror sucks you in.'));
def(193, ch('The mounds become fewer.', ['Go left', 229], ['Go half left', 264], ['Go straight on', 187]));
def(194, flag('tied'), flag('tribe', 2), to(173));
def(195, R6([[1, 4, 391], [5, 6, 95]], 'Creep away from the Elves: roll one die'));
def(196, to(223));
def(197, end('dead', 'The Water Snake drowns you.'));
def(198, fight(foe('Chion', 7, 13), {win:267, note:'No time to take anything from your pack.'}));
def(199, st(-1, 'exhaustion'), to(259));
def(200, to(178));
def(201, to(293));
def(202, ch('Treasure Ants pass both ways.', ['Head south-west along the trail', [flag('antTrail'), to(105)]], ['Wait in case one carries something valuable', 91], ['Ignore them and press on north', 140]));
def(203, st(-2, 'your own sword'), to(104));
def(204, to(256));
def(205, drop('Copper Nugget'), to(396));
def(206, ch('Make a fire-break.', ['Start a fire to the south, between you and the bush-fire', 102], ['Start a fire to the north', 168]));
def(207, fn('brands'));
def(208, fn('riddle', {k:'seeds', q:'Multiply the number of seeds by the number of dragons on their container, and enter the result', ok:88, bad:329}));
def(209, end('dead', 'The mirror sucks you in.'));
def(210, luck(275, 360));
def(211, to(115));
def(212, fight(foe('Vermin', 5, 6), {win:[st(-1, 'a rat bite'), ch('Out of the cellar.', ['Investigate the main shaft', 36], ['The more solid hut', 107], ['Leave the site', 343])]}));
def(213, item('Copper Nugget'), ch('A foul smell from a side-passage on your right.', ['Take it', 325], ['Continue along the main tunnel', 370]));
def(214, ch('Away from the village.', ['Continue north-east', 323], ['Turn back on to a northerly route', 336]));
def(215, st(4, 'the Juja\u2019s meal'), note('The Juja\u2019s book, page 208: the land of no time, oak for in and apple for out.'), lk(2, 'vital information'), ch('Anything else?', ['Ask him to restore one of your faculties', 308], ['Ask how to get into Morgana\u2019s lair', 167]));
def(216, end('dead', 'The Kraken draws you in.'));
def(217, luck(133, 116));
def(218, iff('f:tied', to(319), to(154)));
def(219, fn('ateQ', {why:'your underground journey'}), ch('The tunnel forks.', ['Take the left branch', 399], ['Take the right branch', 276]));
def(220, fight([foe('First Pygmy Orc', 6, 10), foe('Second Pygmy Orc', 5, 8)], {win:[fn('getHelmet'), ch('Your helmet is back.', ['Begin the trek back to Fallow Dale', 321], ['Forget the horn and carry on north', 20])]}));
def(221, luck(7, 191));
def(222, iff('f:doragar', to(112), to(121)));
def(223, ch('\u201cSeek the Juja.\u201d', ['Continue north', 336], ['Continue north-east', 323]));
def(224, ch('A strong unnatural wind blows out your torch.', ['Continue down this branch', 49], ['Go back and take the other branch', 19]));
def(225, ch('The beam snaps: no way back up.', ['Go west', 237], ['Go east', 213]));
def(226, luck(257, 280));
def(227, flag('cold'), note('From now on, in the cold, Provisions restore only 3 Stamina.'), to(128));
def(228, to(15));
def(229, end('dead', 'Marsh gas overcomes you.'));
def(230, ch('A cold supper by the lake.', ['Refill your flask from the lake', 39], ['Sleep straight away', 76]));
def(231, ch('The ruined mine.', ['Investigate the main shaft', 36], ['The collapsed hut', 212], ['Leave the area', 343]));
def(232, lk(1, 'the bard\u2019s song'), note('The song is of a sceptre and an orb wielded by a true ruler.'), to(26));
def(233, st(-3, 'the freezing snow'), unflag('tied'), flag('tribe', 0), to(250));
def(234, st(-2, 'lack of sleep'), ch('A creek flows into the lake.', ['Cross it', 274], ['Follow it upstream', 294]));
def(235, iff('sk>=8', iff('st>=12', [st(-2, 'the long swim'), to(38)], end('dead', 'You drown.')), end('dead', 'You drown.')));
def(236, ch('Canches the alchemist.', ['See what he has (you have money)', [flag('alch', 236), to(80)], 'gold>=1'], ['Pass the time of day and continue', 397], ['Attack the alchemist', 185]));
def(237, item('Copper Nugget'), ch('A side-passage opens on your left.', ['Take it', 283], ['Continue along the main tunnel', 364]));
def(238, note('\u201cYou will find three doors: take the wooden one.\u201d'), ch('You bury her.', ['Go north', 125], ['Go north-east', 374]));
def(239, luck(160, 260));
def(240, fn('tiger'));
def(241, fight(foe('Ice Dragon', 10, 14), {win:[ch('The Dragon is dead.', ['Search its cave', 204], ['Push straight on for Krill Garnash', 298])]}));
def(242, ch('Through the forest.', ['Keep close to the lake', 79], ['Go west into the depths of the forest', 171]));
def(243, ch('A ruined village.', ['Walk through it', 386], ['Bypass it', 285]));
def(244, drop('Cloak of Temporary Invisibility'), unflag('tied'), flag('tribe', 0), to(173));
def(245, ch('Sorrel grows in the hills.', ['Pick some sorrel', [item('Sorrel'), to('245b')]], ['Leave it', '245b']));
def('245b', ch('The sun sinks.', ['Camp here by the lakeside', 230], ['Carry on through the dusk', 303]));
def(246, st(-2, 'exertion'), flag('tribe', 0), unflag('tied'), to(250));
def(247, iff('has:Cloak of Temporary Invisibility', ch('A Chimera blocks the bridge.', ['Use the Cloak', 190], ['Fight it', 145]), to(145)));
def(248, flag('galrinUsed'), unflag('galrin'), gold(30), item('Crystal Mirror'), fn('bonus', {item:'Magic Bow and Arrows', why:'the magic bow'}), ch('Galrin\u2019s host razes the village.', ['Look in the mirror', 209], ['Stow it and continue', 115]));
def(249, ch('\u201cShe took my husband \u2026\u201d', ['Head north', 336], ['Head north-east', 323]));
def(250, ch('Two passes into Krill Garnash.', ['The western pass', 284], ['The eastern pass', 142]));
def(251, ch('Wood Elves close in.', ['Stand up and greet them', 334], ['Try to back away', 195]));
def(252, end('dead', 'Six Pygmy Orcs surround you.'));
def(253, st(-2, 'burns'), to(10));
def(254, fight([foe('First Blackheart', 6, 10), foe('Second Blackheart', 7, 10)], {mode:'all', win:[ch('Both Blackhearts are dead.', ['Use their camp for the night', 269], ['Leave quickly', 367])]}));
def(255, fight(foe('Spit Viper', 4, 4), {skMod:-2, win:[ch('The ant-trail.', ['Stay waiting by the ant-trail', 277], ['Carry on north', 140])], note:'Reduce your Skill by 2 for this fight.'}));
def(256, ch('Three doors.', ['The wooden door in the middle', 32], ['The stone door', 119], ['The iron door', 290]));
def(257, ch('A Kraken reaches for you; a brand drives one tentacle back.', ['Run', 361], ['Face the Kraken', 322]));
def(258, fn('riddle', {k:'traitor', q:'If your suspicions point to one person, work out the paragraph and enter it', ok:40, bad:347}));
def(259, st(-2, 'cuts and bruises'), to(117));
def(260, end('dead', 'A Water Snake finishes you.'));
def(261, ch('The skeleton holds an orb and wears a crown.', ['Take the orb', 320], ['Take the crown', 74], ['Return to the surface and swim to the northern shore', 393]));
def(262, end('dead', 'Impaled in a hunter\u2019s trap.'));
def(263, end('dead', 'Lost in the mist for ever.'));
def(264, ch('Mist and mounds.', ['Go right', 229], ['Go left', 381], ['Go straight on', 215]));
def(265, R6([[1, 4, 17], [5, 6, 253]], 'Your late fire-break: roll one die'));
def(266, st(-2, 'cleaning the pig-sties'), lk(-1, 'the ignominy'), to(78));
def(267, iff('has:Cloak of Temporary Invisibility', ch('An Ice Dragon swoops down.', ['Use the Cloak', 46], ['Fight it', 241]), to(241)));
def(268, fn('getHelmet'), flag('comp', 3), to(321));
def(269, item('Rope'), to(108));
def(270, unflag('tied'), to(154));
def(271, unflag('tied'), flag('tribe', 0), to(173));
def(272, luck(199, 162));
def(273, end('dead', 'The spider\u2019s poisonous fangs.'));
def(274, fn('stDie', {why:'the spirits of the waters'}), to(171));
def(275, iff('f:tied', to(317), to(246)));
def(276, ch('A recent cave-in; fresh air beyond.', ['Clear it with your hands', 118], ['Use a pick-axe head', 292, 'has:Pick-axe Head'], ['Go back to the fork and take the other branch', 399]));
def(277, lk(-1, 'a pointless wait'), to(140));
def(278, to(134));
def(279, ch('A crazed hermit grovels before your helmet.', ['Leave before the owners of the voices come', 231], ['Question him further', 92]));
def(280, end('dead', 'The Kraken\u2019s tentacles.'));
def(281, fight(foe('Hellfire Spirit', 9, 12), {win:132}));
def(282, fight([foe('First Tribesman', 8, 10), foe('Second Tribesman', 7, 12)], {mode:'all', snow:true, onRound:'snow', win:[ch('Take a pair of snow-shoes?', ['Take them', [item('Snow-shoes'), to(173)]], ['Leave them', 173])], note:'Each one you beat in a round sits out the next round.'}));
def(283, ch('An old pick-axe head.', ['Take it', [item('Pick-axe Head'), to('283b')]], ['Leave it', '283b']));
def('283b', ch('Back in the main tunnel.', ['Continue west', 364], ['Return past the main shaft and go east', 388]));
def(284, ch('The western pass is narrow and choked with snow.', ['Retrace your steps and try the eastern pass', 142], ['Stay in the western pass', 123]));
def(285, ch('Keep clear of the village.', ['Head due east for a while', 55], ['Skirt it to the north-east', 214]));
def(286, ch('Surrounded and marched away.', ['Make a break for it', 130], ['Let yourself be taken', 358]));
def(287, ch('The distant figure.', ['Call out to it', 143], ['Carry on through the snow', 341]));
def(288, end('dead', 'The wall of flame.'));
def(289, ch('The rungs end above the bottom.', ['Climb back out', 175], ['Let yourself go', 54]));
def(290, R6([[1, 4, 65], [5, 6, 366]], 'The spiked door: roll one die'));
def(291, ch('The direct route now lies north-east.', ['Head north-east', 55], ['Continue north', 243]));
def(292, end('dead', 'The roof crashes down on you.'));
def(293, ch('An Alligator swims for you.', ['Tread water and meet it', 43], ['Dive at its underbelly', 380]));
def(294, to(398));
def(295, fight(foe('Morgana', 11, 6), {dmg:1, win:iff('f:cursed', to(4), to(81)), note:'You inflict only 1 Stamina each time you wound her (or 2 with a successful Luck test). The Cloak is no use against her.'}));
def(296, to(26));
def(297, to(115));
def(298, iff('has:Pick-axe Head', to(395), to(96)));
def(299, pay(2), to(78));
def(300, ch('The warrior dies.', ['Continue north', 125], ['Turn north-east', 374]));
def(301, item('Seeds'), note('The tusk is engraved with eleven tiny dragons; inside are eight seeds.'), to(112));
def(302, SK(75, 116, 'Roll two dice: your Skill or less'));
def(303, ch('A camp-fire in the dell below.', ['Go down for a closer look', 89], ['Skirt it and continue', 186]));
def(304, ch('Dig for the ants\u2019 treasure: 1 Stamina for every 2 Gold Pieces.', ['Take nothing', 140], ['2 Gold Pieces', [gold(2), st(-1, 'ant bites'), to(140)]], ['4 Gold Pieces', [gold(4), st(-2, 'ant bites'), to(140)]], ['6 Gold Pieces', [gold(6), st(-3, 'ant bites'), to(140)]], ['8 Gold Pieces', [gold(8), st(-4, 'ant bites'), to(140)]], ['10 Gold Pieces', [gold(10), st(-5, 'ant bites'), to(140)]]));
def(305, ch('The village street.', ['Go into the inn', 99], ['Ask the blacksmith the way to the healer', 152]));
def(306, to(170));
def(307, ch('The Kraken\u2019s head rises behind its tentacles.', ['Move in close for a killing blow', 157], ['Slash at the tentacles', 330]));
def(308, ch('Which will he restore to its Initial level?', ['Luck', [restore(['lk']), to(374)]], ['Stamina', [restore(['st']), to(374)]], ['Skill', [restore(['sk']), to(374)]]));
def(309, fight(foe('Doragar', 9, 10), {win:[flag('doragar'), to(172)]}));
def(310, to(89));
def(311, st(-1, 'concussion'), to(180));
def(312, fn('fists'));
def(313, ch('The tunnel runs both ways.', ['Go west', 237], ['Go east', 213]));
def(314, luck(271, 50));
def(315, ch('A black-shafted spear with Morgana\u2019s flag.', ['Pluck the spear out', 11], ['Leave it and go north through the village', 56], ['Leave it and go north-east', 323]));
def(316, ch('A merry blaze.', ['Refill your flask from the lake', 67], ['Settle down to sleep', 226]));
def(317, end('dead', 'Snow Wolves find your corpse.'));
def(318, fight([foe('First Tribesman', 8, 10), foe('Second Tribesman', 7, 12)], {win:[drop('Cloak of Temporary Invisibility'), ch('Take a pair of snow-shoes?', ['Take them', [item('Snow-shoes'), to(173)]], ['Leave them', 173])], note:'Invisible, you fight them one at a time.'}));
def(319, iff('has:Garnet Ring', to(270), to(45)));
def(320, iff('has:Royal Helmet', to(161), to(74)));
def(321, ch('Hever offers his bard\u2019s tales.', ['Accept', 184], ['Go to bed', 26]));
def(322, ch('The Kraken fears the fire.', ['Fight the tentacles with your sword alone', 379], ['Snatch burning branches to fight with', 207]));
def(323, ch('Canches the alchemist.', ['See what he has (you have money)', [flag('alch', 323), to(80)], 'gold>=1'], ['Pass the time of day and continue north-east', 375], ['Attack him to steal his goods', 185]));
def(324, end('dead', 'Swept over the falls.'));
def(325, fight(foe('Bats', 5, 12), {skMod:-1, win:[fn('loseOne'), to(370)], note:'Reduce your Skill by 1 for this fight.'}));
def(326, ch('What will you give her?', ['3 Gold Pieces', [pay(3), to(223)], 'gold>=3'], ['A jewelled neck-band', 110, 'has:Choker'], ['A garnet ring', 44, 'has:Garnet Ring'], ['Cholumbara', 196, 'has:Statuette']));
def(327, fight(foe('Giant Bloodhawk', 7, 12), {noHorn:true, win:201}));
def(328, end('dead', 'A Blackheart\u2019s arrow down the shaft.'));
def(329, end('dead', 'Stuck in Vashti\u2019s domain for centuries.'));
def(330, fight([1, 2, 3, 4, 5].map(i => foe(['First', 'Second', 'Third', 'Fourth', 'Fifth'][i - 1] + ' Tentacle', 6, 6)), {mode:'all', twoAtTime:true, flee:{to:183}, win:85, note:'Two tentacles attack at a time: you can wound only the first. Escaping costs 2 Stamina.'}));
def(331, end('dead', 'The Flame Asp\u2019s poison.'));
def(332, ch('The fire\u2019s end is too far away.', ['Run north away from the fire', 47], ['Run south towards the fire', 221]));
def(333, lk(2, 'killing the Tiger'), item('Tiger\u2019s Claws'), st(3, 'the celebrations'), item('Horn of Hever'), note('Sound the Horn to reduce any opponent\u2019s Skill by 1, unless the book says otherwise.'), to(384));
def(334, ch('The Wood Elves lead you away.', ['Make a break for it', 130], ['Let yourself be taken', 28]));
def(335, fight(foe('Hands', 7, 8), {win:72}));
def(336, ch('Canches the alchemist.', ['See what he has (you have money)', [flag('alch', 336), to(80)], 'gold>=1'], ['Pass the time of day and continue north', 13], ['Attack him to steal his goods', 185]));
def(337, st(-2, 'lack of sleep'), to(108));
def(338, ch('One question before she dies.', ['About the Juja', 353], ['How to get into Morgana\u2019s lair', 238]));
def(339, st(-2, 'the slide down the glacier'), to(204));
def(340, st(-2, 'the noxious water'), prov('all'), drop('Sorrel'), ch('Back on the trail.', ['Turn left', 263], ['Turn right', 156]));
def(341, ch('Two passes into Krill Garnash.', ['The western pass', 284], ['The eastern pass', 142]));
def(342, flag('comp', 5), to(166));
def(343, iff('prov>=3', to(200), to(376)));
def(344, to(128));
def(345, ch('Pools and mounds.', ['Turn back and head north-east', 374], ['Jump left', 187], ['Jump right', 229], ['Jump straight on', 165]));
def(346, flag('galrin'), lk(2, 'freeing the spectral army'), note('Galrin\u2019s host will help you once; the book says when you may call on him.'), to(385));
def(347, end('dead', 'An unseen enemy stabs you in the back.'));
def(348, fight(foe('Sabre-toothed Tiger', 11, 12), {kept:'tiger', foeDmg:4, flee:{to:177, free:true}, win:333, note:'Your spear is broken: you fight on with your sword, and its claws now cost 4 Stamina.'}));
def(349, end('dead', 'A Water Snake drowns you.'));
def(350, ch('Toward Krill Garnash.', ['Head north, the most direct route', 236], ['Head slightly north-west', 55]));
def(351, to(115));
def(352, luck(373, 163));
def(353, note('\u201cDo not wander, do not stray; always take the middle way.\u201d'), ch('You bury her.', ['Go north', 125], ['Go north-east', 374]));
def(354, ch('No way through.', ['Try the stone door', 119], ['Try the wooden door', 32]));
def(355, ch('A side-passage on your left.', ['Take it', 283], ['Continue along the main tunnel', 364]));
def(356, iff('has:Magic Bow and Arrows', to(220), to(252)));
def(357, ch('A stream reduced to a trickle.', ['Follow it upstream', 25], ['Continue north', 125]));
def(358, flag('tied'), to(28));
def(359, SK(365, 134, 'Roll two dice: your Skill or less'));
def(360, end('dead', 'The avalanche.'));
def(361, fn('loseProvDie'), st(-1, 'lack of sleep'), ch('Dawn mist from the lake.', ['Slump down against a tree to rest', 398], ['Press on', 171]));
def(362, ch('The ruins of a mine below.', ['Have a look around', 181], ['Skirt the area', 343]));
def(363, end('dead', 'The Chion swallows you.'));
def(364, ch('A narrow fissure under the skeletons.', ['Investigate', 328], ['Carry on', 57]));
def(365, ch('Make a fire-break with little time.', ['Start a fire to the south', 102], ['Start a fire to the north', 265]));
def(366, ch('You leap back from the door.', ['Go through into the dark tunnel', 131], ['Try the stone door', 119], ['Try the wooden door', 32]));
def(367, to(183));
def(368, to(38));
def(369, to(16));
def(370, ch('A pool of stagnant water.', ['Jump over the pool', 239], ['Wade through it', 151]));
def(371, fn('hounds'), fight(foe('Sabre-toothed Tiger', 11, 12), {hounds:true, onRound:'tiger4', flee:{to:177, free:true}, win:333, note:'Not dead after four rounds: the book sends you to 348.'}));
def(372, to(293));
def(373, ch('The tunnel narrows.', ['Keep to the right-hand wall', 61], ['Keep to the left-hand wall', 309]));
def(374, prov(-1), ch('A copse in the foothills.', ['Walk through the copse', 113], ['Walk around it', 126]));
def(375, fight([foe('First Mordida', 5, 8), foe('Second Mordida', 7, 10)], {onRound:'rabid', win:[fn('rabid2'), to(13)], note:'They take turns to attack: the guide fights them one after the other. If the rabid first Mordida wins a round, cutting out the poison costs 2 Stamina after the fight.'}));
def(376, st(-6, 'two days with no food or water'), to(178));
def(377, st(-4, 'the guards knock you out'), to(342));
def(378, R6([[1, 3, 146], [4, 6, 233]], 'The avalanche: roll one die'));
def(379, fight([1, 2, 3, 4, 5].map(i => foe(['First', 'Second', 'Third', 'Fourth', 'Fifth'][i - 1] + ' Tentacle', 6, 6)), {flee:{to:361}, win:346, note:'One at a time, your back to a tree. Escaping costs 2 Stamina.'}));
def(380, fight(foe('Alligator', 7, 8), {skMod:-1, noHorn:true, win:roll('2d6', [[2, 3, 122], [4, 10, 393], [11, 12, 122]], 'Roll two dice: 4 to 10 reaches the shore'), note:'Reduce your Skill by 1: the water hampers you.'}));
def(381, end('dead', 'Struck by the marsh lightning.'));
def(382, ch('Mist-shrouded hills east of the lake.', ['Stay until the mist clears', 27], ['Press on regardless', 138]));
def(383, flag('tied'), flag('tribe', 2), iff('has:Tiger\u2019s Claws', to(155), to(194)));
def(384, ch('Kevin Truehand dies at your feet.', ['Discuss it with Hever', 93], ['Stay thinking it over yourself', 281]));
def(385, ch('North and slightly west through the dark forest; dawn mist.', ['Slump against a tree to rest', 398], ['Press on', 171]));
def(386, fight([foe('First Skeleton', 5, 8), foe('Second Skeleton', 5, 7)], {mode:'all', win:[ch('A bejeweled choker on one Skeleton.', ['Take it', [item('Choker'), to('386b')]], ['Leave it', '386b'])]}));
def('386b', ch('Through the village.', ['Continue north through the village', 84], ['Weave north-west to get away', 214]));
def(387, fn('riddle', {k:'oaks', q:'Add together the numbers of the items involved and enter the total', ok:22, bad:37}));
def(388, ch('A foul smell from a side-passage on your right.', ['Take it', 325], ['Continue along the main tunnel', 370]));
def(389, st(4, 'the feast'), ch('The wine makes your limbs heavy.', ['Ask to be shown to your room', 26], ['Go with Hever to hear the bard', 184]));
def(390, ch('Invisible, but your footprints show.', ['Try to run away', 94], ['Fight them with the advantage', 318]));
def(391, to(358));
def(392, luck(182, 60));
def(393, ch('Atop the northern cliff.', ['Head north for a while', 357], ['Head north-east', 374]));
def(394, item('Copper Nugget'), ch('The main shaft: no way up.', ['Continue west', 355], ['Turn east', 388]));
def(395, to(256));
def(396, ch('The farmer and his Ridgebacks.', ['Offer 2 Gold Pieces', 299, 'gold>=2'], ['Offer Cholumbara', 66, 'has:Statuette'], ['Offer a copper nugget', 205, 'has:Copper Nugget'], ['You have none of these', 266]));
def(397, ch('A wind-hollowed arch of rock.', ['Spend the night in the arch', 179], ['Spend it elsewhere', 77]));
def(398, fn('ateQ', {n:2, why:'the night'}), ch('An arrow thuds into a tree by your head.', ['Remain motionless', 334], ['Duck into the undergrowth', 251]));
def(399, ch('A large creature shuffles somewhere ahead.', ['Press on stealthily', 51], ['Sprint for the open air', 147]));
def(400, end('win', 'Victory: the Masks of Mayhem will not be released.'));
const PG0 = 12, PGN = 105;
const PG = [0, 13, 13, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 16, 16, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 34, 35, 35, 36, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 41, 41, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 43, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 46, 47, 47, 48, 48, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 59, 59, 60, 60, 60, 61, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 66, 67, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 73, 73, 74, 74, 74, 75, 75, 75, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 78, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 79, 80, 80, 80, 81, 81, 81, 81, 81, 81, 82, 82, 82, 82, 82, 83, 83, 83, 84, 84, 84, 84, 84, 85, 85, 85, 85, 85, 85, 86, 86, 87, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 89, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 93, 93, 94, 94, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 98, 98, 98, 99, 99, 100, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 105];
const PE = [0, 13, 13, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 34, 35, 35, 35, 36, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 48, 48, 48, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 59, 59, 60, 60, 60, 60, 61, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 66, 66, 66, 66, 67, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 72, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 78, 78, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 80, 80, 81, 81, 81, 81, 81, 82, 82, 82, 82, 82, 83, 83, 83, 84, 84, 84, 84, 84, 84, 85, 85, 85, 85, 85, 86, 86, 87, 87, 87, 87, 87, 88, 88, 88, 88, 89, 89, 89, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105];
const hasI = (c, n) => inv(c).includes(n);
const HELM = 'Royal Helmet';
let CUR = null;
const RULINGS = [
  ['Eating in the cold', 'From 39 or 67 (a rotted flask) or 227 (the cold), each meal of Provisions restores 3 Stamina instead of 4. A new flask at 132 ends the rotted-flask penalty; the cold does not end.'],
  ['The Horn of Hever', 'Once you hold the Horn, the guide sounds it in every fight: your opponent\u2019s Skill is 1 lower, except where the book says it has no power (the Ice Hulk, the Giant Bloodhawk, the Alligator).'],
  ['Magic weapons', 'The rules allow only one Skill bonus from a magic weapon at a time: the Wight\u2019s sword and the magical bow do not add up.'],
  ['The Tiger hunt (240)', 'Eight turns, each a roll for your hounds and then a roll for the Tiger. \u201cCloser\u201d means fewer king\u2019s moves from the Tiger; your hounds stay put if a move would take them off the map. The pit at C9 counts where a move ends.'],
  ['The Mordidas (375)', 'They take turns to attack you. The guide fights them one after the other, which gives each the same chance to wound you.'],
  ['Tentacles at 330', 'Two tentacles attack at once: pick the first remaining one as your target; the guide lets only the first two hurt you.']
];
const GRID = {cols:'ABCDEFGH', rows:12};
const sq = (x, y) => GRID.cols[x] + (y + 1);
const cheb = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
const SHOP = [['Potion of Luck', 3], ['Potion of Healing', 5], ['Cloak of Temporary Invisibility', 10], ['Antifreeze Potion', 5], ['Boots of Agility', 6]];
const fnx = {
  riddle(c, s, h){ return [{t:'num', q:s.q, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok, bad:s.bad})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [note('That paragraph would not make sense: the book sends you to ' + s.bad + '.'), to(s.bad)]; },
  stDie(c, s, h){ return [stDieS(s.why, s.plus)]; },
  noProv(c, s, h){ return num(c.prov) ? [prov(-num(c.prov))] : []; },
  tied(c, s, h){ return [flag('tied')]; },
  foeDie(c, s, h){ return [{t:'dice', d:'1d6', k:'fd', q:'Roll one die: the Nandibear starts that many Stamina down'}]; },
  alchemist(c, s, h){ const F = F0(c), back = F.alch || 236; const o = SHOP.filter(([n, p]) => num(c.gold) >= p && !(n === 'Cloak of Temporary Invisibility' && hasI(c, n)) && !(n === 'Boots of Agility' && hasI(c, n)))
      .map(([n, p]) => [`Buy the ${n} (${p} Gold Pieces)`, [pay(p), item(n), fn('alchemist')]]);
    return [ch(`Canches\u2019 wares. You have ${num(c.gold)} Gold Pieces.`, ...o, ['That is all: go back to ' + back, [to(back)]])]; },
  ateQ(c, s, h){ return [ch(`Have you stopped to eat Provisions during ${s.why}?`, ['Yes', []], ['No', [st(-(s.n || 2), 'going without food')]])]; },
  bonus(c, s, h){ const F = F0(c); if(F.wb){ h.say(c, 'Only one magic weapon bonus counts at a time.'); return [item(s.item)]; } F.wb = 1; return [item(s.item), {t:'sk', n:1, over:true, why:s.why}]; },
  brands(c, s, h){ const N = ['First', 'Second', 'Third', 'Fourth', 'Fifth']; let next = [to(346)];
    for(let i = 4; i >= 0; i--) next = [{t:'dice', d:'1d6', k:'br', q:`Reach for a flaming brand before the ${N[i].toLowerCase()} tentacle: roll one die`}, fn('brand2'), fight(foe(N[i] + ' Tentacle', 6, 6), {brand:true, flee:{to:361}, win:next, note:'With a burning brand (5 or 6) you inflict 3 Stamina each round you win.'})];
    return next; },
  brand2(c, s, h){ const F = F0(c), r = num(F.br); F.brand = r >= 5; if(r <= 2) return [st(-1, 'burning yourself on the brand')]; h.say(c, r <= 4 ? 'The brand sputters out.' : 'A securely flaming brand.'); return []; },
  fists(c, s, h){ F0(c).fh = 0; return [{t:'dice', d:'1d6', k:'fs', q:'Fisticuffs: roll one die (1\u20132 they hit you, 5\u20136 you land a blow)'}, fn('fists2')]; },
  fists2(c, s, h){ const F = F0(c), r = num(F.fs); const out = [];
    if(r <= 2) out.push(st(-1, 'a villager\u2019s fist')); else if(r >= 5){ F.fh = num(F.fh) + 1; h.say(c, `You land a blow (${F.fh} of 3).`); } else h.say(c, 'You dodge their blows, they block yours.');
    if(num(F.fh) >= 3) return out.concat([note('The villagers run away.'), to(78)]);
    return out.concat([{t:'dice', d:'1d6', k:'fs', q:`Fisticuffs: roll again (${num(F.fh)} of 3 blows landed)`}, fn('fists2')]); },
  getHelmet(c, s, h){ return hasI(c, HELM) ? [] : [item(HELM)]; },
  loseHelmet(c, s, h){ return hasI(c, HELM) ? [drop(HELM), note('Your helmet is lost.')] : []; },
  hoard(c, s, h){ const got = s.got || [], all = [['A plain brass ear-ring', [item('Brass Ear-ring')]], ['A Snattacat\u2019s engraved tusk', [item('Snattacat\u2019s Tusk')]], ['A leather pouch, tied shut', [item('Leather Pouch')]], ['5 Gold Pieces', [gold(5)]], ['A stone statuette of a goddess', [item('Statuette')]], ['An empty water-flask', [item('Water-flask'), unflag('badFlask')]]];
    if(got.length >= 3) return [note('You have taken three things.'), to(141)];
    const o = all.filter(([n]) => !got.includes(n)).map(([n, st]) => [n, st.concat([fn('hoard', {got:got.concat([n])})])]);
    return [ch(`Grab three things (${got.length} taken).`, ...o, ['Take nothing more and go east', [to(141)]])]; },
  hounds(c, s, h){ return [{t:'dice', d:'1d6', k:'hd', q:'Your hounds injure the Tiger: roll one die for its Stamina loss (5 or 6 also costs it 1 Skill)'}]; },
  loseOne(c, s, h){ const o = inv(c).filter(x => x !== HELM).map(x => [x, [drop(x)]]); if(num(c.prov)) o.unshift(['One meal of Provisions', [prov(-1)]]); return o.length ? [ch('In the fall you lost one thing from your pack: cross it off.', ...o)] : []; },
  loseProvDie(c, s, h){ return [{t:'dice', d:'1d6', k:'pd', q:'Roll one die: that many meals of Provisions are lost'}, fn('loseProv2')]; },
  loseProv2(c, s, h){ const n = Math.min(num(c.prov), num(F0(c).pd)); return n ? [prov(-n)] : [note('You had no Provisions to lose.')]; },
  rabid2(c, s, h){ const F = F0(c); if(!F.rabid) return []; delete F.rabid; return [st(-2, 'cutting out the rabid Mordida\u2019s poison')]; },
  rocks(c, s, h){ const out = []; for(let i = 0; i < s.n; i++) out.push({t:'dice', d:'1d6', k:'rk', q:`Rock ${i + 1} of ${s.n}: roll one die`}, fn('rock2', {die:s.die, helm:s.helm})); return out.concat([to(s.ok)]); },
  rock2(c, s, h){ const r = num(F0(c).rk); if(s.die && r === s.die) return [end('dead', 'You fall in and are swept over the falls.')]; if(r === s.helm) return [note(s.die ? 'You slip but cling on.' : 'You fall in; your rope holds and you haul yourself back.'), fn('loseHelmet')]; return []; },
  tiger(c, s, h){ const F = F0(c); F.hx = [4, 11]; F.tx = [4, 3]; F.tt = 0; return [note('You and your hounds enter the forest at E12; the Tiger lies in its lair at E4.'), fn('tigerH')]; },
  tigerH(c, s, h){ const F = F0(c); F.tt = num(F.tt) + 1; if(F.tt > 8) return [note('Eight turns gone: the Tiger has escaped.'), to(177)];
    return [{t:'dice', d:'1d6', k:'hr', q:`Turn ${F.tt} of 8: roll for your hounds (at ${sq(...F.hx)}; the Tiger is at ${sq(...F.tx)})`}, fn('tigerH2')]; },
  tigerH2(c, s, h){ const F = F0(c), r = num(F.hr), [x, y] = F.hx; const ok = (a, b) => a >= 0 && a < 8 && b >= 0 && b < 12;
    const mv = (dx, dy) => { const nx = x + dx, ny = y + dy; if(ok(nx, ny)) F.hx = [nx, ny]; else h.say(c, 'The hounds stay at the edge of the map.'); return [fn('tigerAfterH')]; };
    if(r === 2) return mv(1, 0); if(r === 3) return mv(0, -2); if(r === 5) return mv(-1, 0); if(r === 6){ h.say(c, 'The hounds lose the scent.'); return [fn('tigerAfterH')]; }
    const steps = r === 1 ? 1 : 2; let opts = [[x, y]];
    for(let k = 0; k < steps; k++){ const nx = []; for(const p of opts) for(let dx = -1; dx <= 1; dx++) for(let dy = -1; dy <= 1; dy++){ const q = [p[0] + dx, p[1] + dy]; if((dx || dy) && ok(...q) && cheb(q, F.tx) < cheb(p, F.tx) && !nx.some(z => z[0] === q[0] && z[1] === q[1])) nx.push(q); } opts = nx.length ? nx : opts; }
    if(opts.length === 1){ F.hx = opts[0]; return [fn('tigerAfterH')]; }
    return [ch(`Your hounds move ${steps === 1 ? 'one square' : 'two squares'} closer: where to?`, ...opts.map(p => [sq(...p) + (p[0] === 2 && p[1] === 8 ? ' (the pit at C9)' : ''), [fn('tigerSet', {p})]]))]; },
  tigerSet(c, s, h){ F0(c).hx = s.p; return [fn('tigerAfterH')]; },
  tigerAfterH(c, s, h){ const F = F0(c); h.say(c, `Your hounds are at ${sq(...F.hx)}.`); if(F.hx[0] === 2 && F.hx[1] === 8) return [to(262)]; if(cheb(F.hx, F.tx) <= 1) return [note('Your hounds have cornered the Tiger.'), to(371)];
    return [{t:'dice', d:'1d6', k:'tr', q:'Now roll for the Tiger'}, fn('tigerT')]; },
  tigerT(c, s, h){ const F = F0(c), r = num(F.tr), [x, y] = F.tx; const d = {1:[0, 1], 2:[0, -1], 3:[-1, 0], 4:[1, 0], 5:[0, 0], 6:[0, -1]}[r]; const nx = x + d[0], ny = y + d[1];
    if(nx < 0 || nx > 7 || ny < 0 || ny > 11) return [note('The Tiger moves off the map: it has escaped.'), to(177)];
    F.tx = [nx, ny]; h.say(c, r === 5 ? 'The Tiger stops to investigate a tree.' : `The Tiger moves to ${sq(nx, ny)}.`);
    if(cheb(F.hx, F.tx) <= 1) return [note('The Tiger has come within reach of your hounds.'), to(371)]; return [fn('tigerH')]; },
  provFull(c, s, h){ const n = 10 - num(c.prov); return n > 0 ? [prov(n)] : []; },
  /* fight hooks */
  orc5(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && f.rnd >= 5){ F0(c).k_orc = x.st; return [to(129)]; } },
  hulk(c, st, f, h){ const F = F0(c), x = f.foes[0]; if(!F.hulk && x.st > 0 && f.last && f.last.t === 'hit'){ F.hulk = 1; F.k_hulk = x.st; return [to(392)]; } },
  chimera(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && f.last && f.last.t === 'hit'){ h.chg(c, 'st', -1, {why:'the Chimera\u2019s fiery breath'}); if(num(c.st) <= 0) return [end('dead', 'The Chimera\u2019s breath.')]; } },
  cat4(c, st, f, h){ if(f.foes[0].st <= 0 && f.rnd <= 4 && !hasI(c, 'Wildcat\u2019s Pelt')){ c.inv = inv(c).concat(['Wildcat\u2019s Pelt']); h.say(c, 'You killed it quickly: its pelt is worth keeping.'); } },
  tiger4(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && f.rnd >= 4){ F0(c).k_tiger = x.st; return [to(348)]; } },
  rabid(c, st, f, h){ if(f.last && f.last.t === 'wound' && f.last.id === f.foes[0].id) F0(c).rabid = 1; },
  snow(c, st, f, h){ f.foes.forEach(x => { x._skip = x.st < x._pst && x.st > 0; x._pst = x.st; }); }
};
const fnDice = {};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor, your royal helmet and Provisions for ten meals; choose a potion.'), to(1));
const book0 = {id:'ff:23', sys:'ff', title:'Masks of Mayhem', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:[],
  get eatAny(){ const F = CUR ? F0(CUR) : {}; return F.badFlask || F.cold ? 3 : 4; },
  prov0:10, kit:[HELM],
  kitText:'Sword, leather armor, a backpack with Provisions for ten meals, and your royal helmet. Choose one potion: Skill, Strength or Fortune.',
  startLine:'You are the ruler of Arion, sent to slay the sorceress Morgana.',
  use:{'Potion of Healing':{st:6, fight:false, x:'You drink the Potion of Healing'}, 'Potion of Luck':{fight:false, x:'You drink the Potion of Luck', fn:(c) => { c.lk = Math.max(num(c.lk), num(c.lkI)); }}},
  onEnter(c, id){ CUR = c; return []; },
  fightStart(c, st, f, h){ const F = F0(c); CUR = c;
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; }
    if(st.snow) f.foes.forEach(x => { x._pst = x.st; x._skip = false; });
    if(st.foeDie && F.fd){ f.foes[0].st -= num(F.fd); delete F.fd; }
    if(st.hounds && F.hd){ f.foes[0].st -= num(F.hd); if(num(F.hd) >= 5) f.foes[0].sk -= 1; delete F.hd; } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foe' && hasI(c, 'Horn of Hever') && !st.noHorn) v -= 1;
    if(kind === 'foeDmg' && st.snow && x && x._skip) v = 0;
    if(kind === 'foeDmg' && st.twoAtTime && f && x){ const live = f.foes.filter(y => y.st > 0); if(live.indexOf(x) >= 2) v = 0; }
    if(kind === 'dmg' && st.brand && F.brand) v = 3;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; CUR = c;
    r.push(['Helmet', hasI(c, HELM) ? 'worn' : 'lost']);
    if(F.tied) r.push(['Hands', 'tied']);
    if(num(F.tribe)) r.push(['Tribesmen with you', String(F.tribe)]);
    if(num(F.comp)) r.push(['Companions', String(F.comp)]);
    if(F.galrin && !F.galrinUsed) r.push(['Galrin', 'may be called once']);
    if(hasI(c, 'Horn of Hever')) r.push(['Horn of Hever', 'opponents \u22121 Skill']);
    if(F.cold || F.badFlask) r.push(['Meals', 'restore 3 Stamina']);
    return r; }
};
window.BOOKS.ff23 = book0;
})();
