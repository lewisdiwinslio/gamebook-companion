/* Luke Sharp, Fangs of Fury (Fighting Fantasy 39, Puffin, 1989). Sections 1 to 400.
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
const dz = (k, d, q) => ({t:'dice', d, k, q});
const W = n => fn('wall', {n:n || 1});
const CB = n => fn('cube', {n});
const CBk = (k, q) => [dz(k, '2d6', q), fn('cubeK', {k})];
const useC = (y, n) => fn('useC', {y:A(y), n:A(n)});
const G = (t, n) => fn('gem', {t, n});
const rl = (k, n, q, then, o) => fn('rl', Object.assign({k, n, q, then}, o || {}));
const K = (f, o) => fn(f, o);
const wand = 'has:Wand';
const blkCave = (id, sym, ...exits) => ch(`A cave of blocks marked with the ${sym} (10 Zamarra Weights each).`, [`Take a ${sym} block`, [fn('blk', {k:sym}), to(id)], ['blkRoom', 'blkNo:' + sym]], [`Take another ${sym} block`, [fn('blk', {k:sym}), to(id)], ['blkRoom', 'blkHas:' + sym]], ...exits);
def(1, ch('A blocked tunnel beneath the Citadel.', ['Take the smaller tunnel to the right', 260], ['Climb the pile of rubble', 118]));
def(2, to(398));
def(3, st(4, 'a rest outside the inn'), ch('A little girl spills her bag of rice.', ['Help her', 182], ['Sit back and relax', 60]));
def(4, to(132));
def(5, K('self5'));
def(6, K('elf6'));
def(7, gold(10), lk(1), to(335));
def(8, ch('A flame in the shape of a fist rises to the left.', ['Head towards it', 104], ['Approach the camp-fire', 276]));
def(9, ch('A trapdoor falls open in the floor.', ['Go down through the trapdoor', 281], ['Go back out of the door', 138]));
def(10, st(-1, 'a club over the head'), to(230));
def(11, ch('Three tiny Dragonmen playing with Multi-Coloured Gems.', ['Pick up the 10 Gems', 354], ['Leave them and carry on', 226]));
def(12, ch('A figure lies on the beach below the cliffs.', ['Climb down to investigate', 312], ['Walk further along the clifftop', 207]));
def(13, stDieS('the Giant\u2019s stones'), K('grem13'));
def(14, st(3, 'the sweet water'), to(352));
def(15, ch('The old man wants 3 Gold Coins for a boat to the island.', ['Accept', 240, 'afford:3'], ['Refuse and walk along the clifftop', 207]));
def(16, ch('A carved figure points with shield and dagger where the path forks.', ['Follow the left path', 217], ['Take the right-hand track', 74]));
def(17, luck([], [sk(-1, 'a stake in your thigh'), st(-4, 'a stake in your thigh')]), W(), ch('A dead monk sits holding a small box.', ['Open the box', 291], ['Leave it and go on through the tunnels', 192]));
def(18, to(273));
def(19, K('goldAll'), to(218));
def(20, st(2, 'a drink from the river'), ch('Skiff and Sprig offer a boat up-river for 1 Gold Coin.', ['Hire the boat', [gold(-1), to(208)], 'afford:1'], ['Carry on alone', 109]));
def(21, end('dead', 'Snuffserk stabs you and the Torch is taken.'));
def(22, fight(foe('Elite Knight', 8, 10), {win:154}));
def(23, st(-2, 'terror'), to(171));
def(24, lk(1, 'Captain Laski\u2019s advice'), ch('Mounted Orcs wait ahead.', ['Lose yourself among the Orcs', 280], ['Follow the group to the siege catapult', 70]));
def(25, K('loseAll'), iff('cube1', 372, 71));
def(26, ch('The mercenary leader asks 40 Gold Coins, or 3 Blue Gems, or 4 Yellow Gems.', ['Pay 40 Gold Coins', [gold(-40), to(59)], 'afford:40'], ['Pay 3 Blue Gems', [G('Blue', -3), to(59)], 'gemB3'], ['Pay 4 Yellow Gems', [G('Yellow', -4), to(59)], 'gemY4'], ['Refuse, or you cannot pay', 84]));
def(27, fight(foe('Goblin', 6, 6), {win:193}));
def(28, to(256));
def(29, luck([iff('cube1', ch('The Dragonman\u2019s fire engulfs you.', ['Use a Black Cube', [CB(-1), to(115)]], ['Take the burns (\u22124 Stamina)', [st(-4, 'the fire'), to(115)]]), [st(-4, 'the fire'), to(115)])], end('dead', 'You fall into a very deep pit.')));
def(30, K('fire30'));
def(31, ch('A thick creeper grows down into another chamber.', ['Climb down the creeper', 134], ['Continue along the cave', 13]));
def(32, K('ransom32'), W(2), to(131));
def(33, R6([[1, 2, G('Blue', 10)], [3, 4, G('Multi', 10)], [5, 6, gold(100)]], 'Roll one die: 1\u20132, 10 Blue Gems; 3\u20134, 10 Multi-Coloured Gems; 5\u20136, 100 Gold Coins'), to(292));
def(34, luck([sk(-2, 'the collapsing tunnel'), st(-6, 'the collapsing tunnel'), to(381)], end('dead', 'You are crushed in the tunnel.')));
def(35, stDieS('drops of slime'), to(97));
def(36, iff(has('Elf-wings'), 373, 304));
def(37, G('Blue', 1), to(294));
def(38, K('swim38'));
def(39, K('lvl39'));
def(40, ch('An empty chamber with three exits.', ['Exit 1', 342], ['Exit 2', 135], ['Exit 3', 349]));
def(41, W(), K('pay1'), ch('The boy knows a way out for 4 more Gold Coins.', ['Agree', 127, 'afford:4'], ['Just buy his silence and sneak away', 150]));
def(42, CB(1), luck([sk(-1, 'the falling block'), to(246)], end('dead', 'The stone block crushes you.')));
def(43, sk(-1, 'the Goblin\u2019s stab'), st(-4, 'the Goblin\u2019s stab'), to(203));
def(44, st(2, 'a rest in the cave'), fight(foe('Black Feeler Beast', 6, 6), {win:[W(), to(261)]}));
def(45, gold(-5), to(132));
def(46, W(), K('surge46'));
def(47, end('dead', 'The Flame suffocates you.'));
def(48, to(392));
def(49, W(), to(101));
def(50, ch('\u201cWhere is Djakk?\u201d asks the Giant.', ['Humour him and give a place for Djakk', 186], ['Tell him you don\u2019t know', 323]));
def(51, to(251));
def(52, fight([foe('First Dragonman', 8, 10), foe('Second Dragonman', 8, 10), foe('Third Dragonman', 9, 8)], {win:[W(), ch('You climb down the pillar.', ['Head for the flat-topped mountain', 194], ['Take the track to the right', 99])]}));
def(53, st(-2, 'tough going'), W(), ch('Smoke rises from deep in a canyon.', ['Climb down', 212], ['Keep climbing up', 264]));
def(54, st(-2, 'the sandy mire'), st(-2, 'a sting'), luck([], K('stings54')), G('Star', 1), to(199));
def(55, K('door55'));
def(56, st(-2, 'a wolf bite'), fight([foe('First Wolf', 7, 6), foe('Second Wolf', 7, 6)], {win:ch('No sound of pursuit.', ['Make for the sandy coast', 197], ['Take the track west', 267])}));
def(57, fight([foe('First Flame Serpent', 6, 7), foe('Second Flame Serpent', 7, 7), foe('Third Flame Serpent', 8, 6)], {win:387}));
def(58, ch('A horse stops with a dead Orc in its stirrup.', ['Take the horse', 181], ['Leave it', 194]));
def(59, ch('A watering trough by the road.', ['Take a drink', 14], ['Carry on', 352]));
def(60, st(2, 'a rest'), ch('People head off to the sound of trumpets.', ['Get up to investigate', 158], ['Stay where you are', 269]));
def(61, fight(foe('Jaxartes', 10, 12), {win:ch('The Wizard laughs, gets up and disappears. The tunnel forks.', ['Take the left branch', 229], ['Take the right branch', 393]), note:'You cannot kill the Wizard with a sword: if his Stamina reaches 0 he gets up and leaves.'}));
def(62, st(1, 'the cool stream'), W(), iff(has('Elf-wings'), 344, 196));
def(63, fight(foe('Giant', 9, 10), {win:[W(), ch('A forest beside a grassy plain.', ['The forest', 210], ['The plain', 282])]}));
def(64, luck(119, 239));
def(65, ch('The stepping stones divide.', ['Take the left path', 146], ['Take the right path', 178]));
def(66, end('dead', 'The Giant Octopod drags you into the deep.'));
def(67, fight(foe('Undergrowth', 4, 9), {win:ch('More quivering bushes ahead.', ['Try the left valley', 126], ['Try the central valley', 200])}));
def(68, W(), to(279));
def(69, ch('A Wizard\u2019s den with a Wand on the table.', ['Take the Wand and leave', [item('Wand'), to('69b')]], ['Leave it and go', '69b']));
def('69b', ch('Outside the den.', ['Enter the other door', 202], ['Go up the staircase', 351]));
def(70, st(-1, 'the heavy catapult'), ch('You trot off with the group.', ['Slink off and hide in a bush', 41], ['Continue with the group', 386]));
def(71, luck([sk(-1, 'the flames'), st(-4, 'the flames'), to(133)], end('dead', 'The flames are too much for you.')));
def(72, luck([], st(-2, 'an arrow in the shoulder')), K('race72'));
def(73, iff(wand, fight([foe('First Mage Warrior', 8, 10), foe('Second Mage Warrior', 9, 10)], {win:36}), fight([foe('First Mage Warrior', 8, 10), foe('Second Mage Warrior', 9, 10)], {skMod:-3, win:36, note:'Without a Wand: \u22123 Skill for this fight.'})));
def(74, ch('An inscription on a tall tree above a river valley.', ['Scramble down to the river', 270], ['Climb the tree', 322]));
def(75, ch('Two inns in the square of Teriyakit.', ['The Ferret\u2019s Claws', 169], ['The Gannet\u2019s Nest', 122]));
def(76, ch('A cave with an inscribed plaque and four exits.', ['Exit 1', 107], ['Exit 2', 241], ['Exit 3', 366], ['Exit 4', 395]));
def(77, ch('The driver and the hooded rider exchange a chest and a parchment.', ['Follow the rider', 371], ['Follow the cart', 136], ['Steer clear of both', 12]));
def(78, K('chain78'));
def(79, K('xen79'));
def(80, to(211));
def(81, K('match81'));
def(82, fight([foe('First Orc', 7, 6), foe('Second Orc', 7, 6)], {win:[gold(20), to(316)]}));
def(83, ch('\u201cDo you have the Torch?\u201d', ['Tell him the truth', 263], ['Refuse to speak', 391]));
def(84, fight([foe('First Fangtiger', 5, 9), foe('Second Fangtiger', 6, 8)], {win:iff('cube1', 348, 296)}));
def(85, K('race85'));
def(86, fight(foe('Giant Crab', 7, 6), {win:144}));
def(87, ch('Two doors at the end of the corridor.', ['The left door', 266], ['The right door', 152]));
def(88, st(-2, 'the smoke'), st(-1, 'an Orc\u2019s boot'), to(205));
def(89, useC([], [sk(-1, 'the Dragonman\u2019s fire'), st(-4, 'the Dragonman\u2019s fire')]), fight(foe('Dragonman', 9, 10), {win:259}));
def(90, W(), ch('The current carries you away from the north-west.', ['Paddle hard for the north-west', 188], ['Let the current take you', 346]));
def(91, to(400));
def(92, ch('Two inscribed tunnels.', ['The left tunnel', 142], ['The right tunnel', 360]));
def(93, ch('Two boats for the prisoners.', ['The left boat', 38], ['The right boat', 160]));
def(94, end('dead', 'A stake in the trench kills you.'));
def(95, sk(1, 'the sorcerer\u2019s food'), st(6, 'the sorcerer\u2019s food'), to(398));
def(96, iff('cube1', 350, 105));
def(97, st(4, 'a rest'), W(), to(267));
def(98, st(4, 'a rest'), flag('noTorch'), ch('The Torch is gone; Peg-Leg says he has it.', ['Attack and search him', 147], ['Follow him', 370]));
def(99, ch('A pass through a wall of rock.', ['Go through the pass', 116], ['Climb the rock', 368]));
def(100, G('Multi', 5), ch('The tunnel forks again.', ['Go left', 268], ['Go right', 157]));
def(101, ch('\u201cJust give me all your money and you\u2019re in.\u201d', ['Refuse to give them your gold', 148], ['Give them half your Gold Coins', 328, 'afford:1'], ['Give them all your gold', 19, 'afford:1']));
def(102, K('circ102'));
def(103, to(32));
def(104, fight([foe('First Gark', 7, 11), foe('Second Gark', 7, 11), foe('Third Gark', 7, 11)], {win:288}));
def(105, sk(-1, 'the flames'), st(-5, 'the flames'), W(), to(176));
def(106, lk(1, 'reaching the raft'), to(297));
def(107, blkCave(107, 'Triangle', ['Exit 1', 162], ['Exit 2', 76], ['Exit 3', 395], ['Exit 4', 262]));
def(108, ch('A Goblin orders soldiers into two lines.', ['The left line', 227], ['The right line', 394]));
def(109, st(3, 'a rest on the hillock'), ch('Smoke rises from a village to the left.', ['Carry on along the track', 365], ['Head into the village', 3]));
def(110, iff(wand, 340, 242));
def(111, W(), ch('An emaciated man calls you into a stone hut.', ['Go into the hut', 331], ['Carry on running through the forest', 177]));
def(112, ch('A patrol holds the Potamos bridge.', ['Run across the bridge', 221], ['Swim across the river', 46]));
def(113, luck(st(-2, 'one arrow'), K('arrows113')), ch('Mounted Orcs wait for an attack.', ['Lose yourself among them', 280], ['Follow the troop to the siege catapult', 70]));
def(114, ch('Rows of huge eggs, each with a Multi-Coloured Gem.', ['Carry on and pick up the Gems', 170], ['Return to the other tunnel', 362]));
def(115, W(), ch('Marsh Goblins row away with a chest.', ['Climb up the side of the cavern', 264], ['Take the second boat and follow', 234]));
def(116, K('bolts116'));
def(117, useC([], st(-4, 'the Dragonman\u2019s fire')), fight(foe('Dragonman', 9, 10), {win:98}));
def(118, ch('\u201cWho are you and what regiment are you marked for?\u201d', ['Admit you have no regiment', 289], ['Give him a name', 378]));
def(119, to(315));
def(120, st(-2, 'a blow to the head'), to(230));
def(121, W(), ch('A tinker sells lock-picks for 10 Gold Coins.', ['Buy one', 155, 'afford:10'], ['Shrug him off and walk on', 257]));
def(122, ch('A bald man offers a crystal ball for 1 Gold Coin.', ['Agree', 363], ['Refuse', 213]));
def(123, ch('\u201cGive us that horse.\u201d', ['Let the Orcs have your horse', 355], ['Refuse and prepare to fight', 184]));
def(124, fight([foe('First Great Orc', 5, 6), foe('Second Great Orc', 7, 6)], {win:333}));
def(125, ch('A river weaves away from the path.', ['Cross the river', 270], ['Stay on the path', 217]));
def(126, K('rocks126'));
def(127, gold(-4), ch('A tentacle appears over the side of the boat.', ['Chop at it', 302], ['Sit patiently', 90]));
def(128, ch('Are you sure you wish to be released now?', ['Yes, be released', 53], ['Change your mind and play', 6]));
def(129, st(-2, 'Snuffserk\u2019s dagger'), ch('Heavy feet march on the rocks ahead.', ['Dive into a hole to the left', 262], ['Get into a trench on the right', 325]));
def(130, fight(foe('Horned Devil', 5, 6), {skMod:-2, note:'Fighting in the water: \u22122 Skill for this fight.', win:ch('A gap in the stones, and the rope still hanging.', ['Go through the gap', 68], ['Climb the rope', 284])}));
def(131, ch('The Dwarf\u2019s Hammer, locked and silent.', ['Bang on the door', 214], ['Carry on quietly', 290]));
def(132, K('lines132'));
def(133, ch('A great cobbled road.', ['Follow the road', 376], ['Cross into the plain towards the mountains', 290]));
def(134, ch('The Giant climbs down after you.', ['Hack the creeper down', 327], ['Run off into the dark', 13]));
def(135, blkCave(135, 'Box', ['Exit 1', 395], ['Exit 2', 366], ['Exit 3', 342], ['Exit 4', 40], ['Exit 5', 233], ['Exit 6', 187]));
def(136, fight(foe('Cart Driver', 6, 9), {win:12}));
def(137, st(-1, 'marsh-flies'), W(), to(356));
def(138, fight([foe('First Orc', 6, 6), foe('Second Orc', 7, 7), foe('Third Orc', 6, 6), foe('Fourth Orc', 7, 6)], {win:281}));
def(139, fight(foe('Goblin Guard', 5, 5), {win:283}));
def(140, G('Star', 5), st(-2, 'a bite'), ch('Another fork.', ['Go left', 157], ['Go right', 248]));
def(141, to(398));
def(142, fight(foe('Beast of Fury', 8, 10), {win:274}));
def(143, ch('\u201cDo you wish one of three bottles, or the Black Cubes?\u201d', ['A bottle', 374], ['The Black Cubes', 209]));
def(144, ch('She draws a tent with Vulture\u2019s Wings.', ['Go down at once', 338], ['Stay and observe', 175]));
def(145, luck([G('Blue', 6), item('Elf-wings')], [G('Blue', 2), item('Elf-wings')]), to(294));
def(146, fight(foe('Marsh Fiend', 7, 10), {win:178}));
def(147, lk(-1, 'his dust'), to(370));
def(148, fight([foe('First Knucler', 5, 8), foe('Second Knucler', 6, 7)], {win:218}));
def(149, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 6, 6), foe('Third Goblin', 6, 6)], {win:26}));
def(150, ch('A dead monk sits with a black box on his knee.', ['Open the box', 249], ['Continue on your way', 12]));
def(151, W(), ch('A monk in the prison wagon beckons you.', ['Go to him', 308], ['Keep to yourself', 5]));
def(152, iff(wand + '|cube1', fight(foe('Jinxana', 8, 10), {win:330}), end('dead', 'Jinxana kills you with one blow.')));
def(153, fight(foe('Goblin Irregular', 6, 6), {win:[st(-2, 'a blow to the head'), to(286)]}));
def(154, ch('Your bodyguard will not leave you.', ['Try to out-ride her', 85], ['Turn round and attack', 255]));
def(155, gold(-10), item('Lock-pick'), note('End-on, the lock-pick looks like the number 18.'), to(257));
def(156, ch('The wolves attack. A spiral staircase is behind you.', ['Run up it', 351], ['Run down it', 380]));
def(157, ch('A deep chasm to leap.', ['Leap', K('leap157')], ['Take the tunnel on the left', 268]));
def(158, ch('An old man offers 20 Gold Coins to stop the Orcs.', ['Help him', 82], ['Stay away and leave the village', 316]));
def(159, fight([foe('First Marsh Goblin', 6, 6), foe('Second Marsh Goblin', 6, 6)], {skMod:-2, note:'Stuck in the marsh: \u22122 Skill for this fight.', win:ch('You get out of the mud.', ['Go back for the chest', 33], ['Find a way out of the marshes', 292])}));
def(160, ch('Two lines of soldiers on Karakum.', ['The left line', 227], ['The right line', 394]));
def(161, to(277));
def(162, ch('A key hangs on the wall by a thin cord, with an inscription.', ['Cut the key down', 183], ['Pull at it', 94], ['Exit 1', 201], ['Exit 2', 107], ['Exit 3', 342]));
def(163, lk(2, 'saving the girl'), to(64));
def(164, ch('A great forest ahead, and a road to the right.', ['The forest', 367], ['The road', 172]));
def(165, K('dbl165'));
def(166, iff('cube1', [CB(-1), note('The flames feel strangely cool.')], [stDieS('the flames'), sk(-1, 'the flames')]), ch('A wood to the left and a plain ahead.', ['Towards the woods', 210], ['Towards the plain', 282]));
def(167, fight(foe('Rogue Catcher', 6, 5), {win:398}));
def(168, K('fire168'));
def(169, st(4, 'a rest in the inn'), W(), ch('A blazing Fire Demon bursts in.', ['Stand and fight', 110], ['Run behind the bar', 242]));
def(170, end('dead', 'The King-Dragonman crushes you.'));
def(171, fight(foe('The Thing', 5, 9), {win:ch('\u201cMoney, food, or advice?\u201d', ['Money', 237], ['Food', 95], ['Advice', 141])}));
def(172, ch('A trap catches your ankle; two rogues want your valuables.', ['Let them have your Gold, Gems and Crystals', 253, 'valu'], ['Refuse', 78]));
def(173, ch('\u201cShut your eyes.\u201d The axe swishes over your head.', ['Move to parry', 369], ['Stand stock-still', 28]));
def(174, CB(6), sk(1, 'food and rest'), st(6, 'food and rest'), ch('A boy chained on a pillar is attacked by two Dragonmen.', ['Help him', 52], ['Carry on towards the mountain', 194]));
def(175, lk(1, 'hearing the twig'), fight([foe('First Rogue', 4, 6), foe('Second Rogue', 5, 7)], {win:338}));
def(176, ch('The path skirts a smooth mound.', ['Climb the mound', 232], ['Carry on along the path', 317]));
def(177, luck([], stDieS('an arrow in the arm')), ch('Arrows shower around you.', ['Climb a tree', 358], ['Head for the rocks', 56]));
def(178, ch('An empty monastery around a smoking cauldron.', ['Left, to the doors off the courtyard', 300], ['Up the stairs on the right', 193]));
def(179, ch('\u201cIt\u2019ll cost yer 5 Gold Coins.\u201d', ['Accept', 45, 'afford:5'], ['Refuse and leave the room', 108]));
def(180, sk(-1, 'a sword in your side'), st(-4, 'a sword in your side'), fight([foe('Goblin', 6, 6), foe('Orc', 7, 7)], {win:193}));
def(181, end('dead', 'The horse delivers you to Jaxartes\u2019 Mage Warriors.'));
def(182, ch('A trumpet sounds and people run west.', ['Follow them', 158], ['Stay to see that the girl is all right', 287]));
def(183, item('Key'), ch('Another key appears in its place.', ['Exit 1', 201], ['Exit 2', 107], ['Exit 3', 342]));
def(184, luck([], sk(-1, 'a hoof to the head')), to(243));
def(185, st(-1, 'marsh-flies'), to(356));
def(186, K('gold186'), ch('He is re-enacting some ritual.', ['Run towards the dark end of the cave', 31], ['Race towards the front', 272]));
def(187, ch('An empty cave with chalk marks.', ['Exit 1', 245], ['Exit 2', 135], ['Exit 3', 233]));
def(188, st(-2, 'the strong surf'), ch('\u201cRun! It\u2019s Ostragoth\u2019s Press-Gang!\u201d', ['A door to the left', 179], ['A door on the right', 10], ['Run back the way you came', 236]));
def(189, to(101));
def(190, luck(303, end('dead', 'The chariot runs you down.')));
def(191, K('restore1'), to(231));
def(192, to(118));
def(193, W(), ch('A long gallery of doors.', ['Walk along the left side', 319], ['Walk along the right side', 87]));
def(194, iff(has('Elf-wings'), [], st(-4, 'the arduous climb')), ch('Three holes in the flat mountain top.', ['Jump down into a hole', 339], ['Carry on over the mountain', 99]));
def(195, luck(212, [st(-2, 'a blow to the head'), to(244)]));
def(196, K('holds196'));
def(197, ch('A half-buried chest full of Gems.', ['Open it and grab a handful', 397], ['Leave it alone', 97]));
def(198, G('Star', 1), ch('\u201cKill, kill, kill!\u201d', ['Run', 30], ['Fight', 329]));
def(199, st(-2, 'digging'), ch('A sergeant shouts at you by a stuck catapult.', ['Run over to help', 70], ['Hide in the sand dunes', 278]));
def(200, ch('A bridge, with three figures at a camp-fire beyond.', ['Cross the bridge', 309], ['Cross the rushing stream', 8]));
def(201, blkCave(201, 'Mushroom', ['Exit 1', 241], ['Exit 2', 162], ['Exit 3', 342], ['Exit 4', 366]));
def(202, ch('A library; a ledger of Spy Expenses.', ['Flick through the ledger', 254], ['Rush out and up the stairs', 351]));
def(203, st(6, 'a rest in the woods'), ch('Something crashes through the undergrowth.', ['Look at her drawing more closely', 161], ['Do not', 277]));
def(204, to(399));
def(205, ch('The Orcs argue over the Gems.', ['Leap into the pool', 293], ['Try to get the Orcs to fight each other', 224]));
def(206, gold(5), st(2, 'a rest'), W(), ch('Two tracks.', ['Towards the river', 20], ['Towards a wider road', 365]));
def(207, ch('Commanders\u2019 tents below in the main siege camp.', ['Go down at once', 338], ['Stay and observe', 175]));
def(208, luck([], stDieS('wooden splinters')), ch('A Giant plucks you out of the water.', ['Stab at the Giant', 388], ['Go quietly', 50]));
def(209, CBk('c209', 'Roll two dice for the Black Cubes you seize'), to(9));
def(210, iff(wand, 48, 295));
def(211, useC([], [sk(-1, 'the sheet of flame'), st(-4, 'the sheet of flame')]), to(259));
def(212, ch('Adult Dragonmen are coming.', ['Run into the nearby cave', 115], ['Stay outside behind a rock', 29]));
def(213, fight([foe('First Rogue Catcher', 6, 6), foe('Second Rogue Catcher', 5, 8), foe('Third Rogue Catcher', 6, 7)], {win:398}));
def(214, lk(1, 'the Dwarf\u2019s help'), to(98));
def(215, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 5)], {win:[W(), to(283)]}));
def(216, st(-1, 'thorns'), ch('The path splits by a pile of bones.', ['Go towards the clearing', 307], ['Keep to the right-hand track', 74]));
def(217, st(2, 'a rest'), W(), ch('An old black bottle by a tree root.', ['Pull out the stopper', 198], ['Leave it and walk on', 341]));
def(218, ch('Peric of Innac is unseated near you; a Goblin raises an axe.', ['Help Peric', 153], ['Take his horse and break out', 72]));
def(219, CB(2), to(74));
def(220, ch('Snuffserk wants the Torch for Astragal\u2019s life.', ['Hand over the Torch', 21], ['Run away', 129]));
def(221, W(), K('orcs221'));
def(222, useC([], st(-4, 'the fireball')), to(277));
def(223, lk(1, 'the spy\u2019s help'), to(154));
def(224, K('call224'));
def(225, ch('\u201cI want someone to play with.\u201d', ['Volunteer', 301], ['Keep quiet like the rest', 23]));
def(226, K('blue226'), ch('Dragonmen feast in the cavern; a key hangs by a metal door.', ['Try to get the key', 390], ['Pass by along the tunnel', 157]));
def(227, K('arrows227'));
def(228, ch('Three paths into the volcano.', ['The left path', 383], ['The right path', 92], ['The centre path', 285]));
def(229, K('grok229'));
def(230, W(), ch('\u201cNow, form two lines.\u201d', ['The line on the left', 306], ['The line on the right', 106]));
def(231, ch('Two tunnels.', ['The left tunnel', 168], ['The right tunnel', 61]));
def(232, K('xen232'));
def(233, K('jump233'));
def(234, ch('The Marsh Goblins attack with daggers.', ['Run away', 159], ['Stand and fight', 320]));
def(235, useC([], st(-2, 'the burning parchment')), to(381));
def(236, K('run236'));
def(237, K('boy237'));
def(238, sk(-1, 'the lingering smell'), to(75));
def(239, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 6, 6), foe('Third Goblin', 6, 6)], {win:119}));
def(240, gold(-3), ch('A tentacle slithers over your knees.', ['Chop at it', 66], ['Wait patiently', 90]));
def(241, ch('A cave with an illegible plaque.', ['Exit 1', 201], ['Exit 2', 76]));
def(242, to(225));
def(243, ch('A cart creaks towards you in the mist.', ['Move quickly away', 12], ['Lie on the rock and watch', 77]));
def(244, W(), ch('\u201cWe are one short for the Game. Will you play?\u201d', ['Agree to play', 6], ['Refuse', 128]));
def(245, blkCave(245, 'Crescent Moon', ['Exit 1', 262], ['Exit 2', 395], ['Exit 3', 187]));
def(246, iff(wand, fight(foe('Mage Warrior', 8, 10), {win:39}), fight(foe('Mage Warrior', 8, 10), {skMod:-2, win:39, note:'Without a Wand: \u22122 Skill for this fight.'})));
def(247, CB(6), flag('xen'), to(164));
def(248, ch('Chirping from a small chamber.', ['Go into the chamber', 11], ['Carry on along the tunnel', 226]));
def(249, ch('A small Black Cube in the box.', ['Take it', [CB(1), to(12)]], ['Leave it', 12]));
def(250, to(101));
def(251, ch('Murmuring behind a door.', ['Investigate', 337], ['Go up the stairs', 193]));
def(252, to(151));
def(253, K('half253'), ch('A war-chariot hurtles past.', ['Stay on the road', 59], ['Slip away on a trail into the woods', 216]));
def(254, fight(foe('Double-headed Devil', 7, 10), {win:351}));
def(255, fight(foe('Bodyguard Knight', 8, 9), {win:206}));
def(256, flag('wcK'), flag('xen'), ch('\u201cThey know you are here.\u201d', ['Run off to the right', 177], ['Run off to the left', 111]));
def(257, ch('A small bridge, then a choice.', ['Continue on the fast road', 376], ['Go towards the plain', 290]));
def(258, iff('cube1', [CB(-1), st(-4, 'an Orc\u2019s stab'), to(326)], end('dead', 'You collapse in the ring of fire.')));
def(259, K('hoard259'), to(103));
def(260, st(-1, 'a bite'), ch('Two tunnels slope downwards.', ['The left-hand tunnel', 54], ['The right', 353]));
def(261, luck(385, 73));
def(262, ch('An empty cave with a drawing of a broken phial and a skull.', ['Exit 1', 107], ['Exit 2', 245]));
def(263, flag('wcK'), flag('xen'), ch('You follow the prisoners out.', ['Head for the infantry in a field', 189], ['Head for the Orc cavalry', 280]));
def(264, to(50));
def(265, lk(1, 'hiding in the sand'), to(97));
def(266, to(330));
def(267, ch('Two ships in the harbour.', ['The Gargu-Ran', 4], ['The one on the right', 120]));
def(268, fight(foe('Dragonman', 9, 10), {win:[G('Multi', 10), G('Yellow', 5), G('Blue', 2), ch('The tunnel forks.', ['Return to the village with the ransom', 32, 'ransom'], ['Go left', 114], ['Go right', 362])]}));
def(269, ch('Orcs nail a parchment to a tree.', ['Go to the tree', 347], ['Walk away into the village', 158]));
def(270, st(-2, 'a Flesh Fish'), K('fish270'));
def(271, ch('The Gargoyle drops you in a grassy field.', ['Head for the river', 20], ['Continue along the field', 109]));
def(272, ch('The Giant is chasing you.', ['Run through the fire', 166], ['Stand and fight', 63]));
def(273, to(91));
def(274, W(2), ch('A sheer drop.', ['Climb down', 364], ['Carry on along the tunnel', 246]));
def(275, to(317));
def(276, sk(-1, 'the Gark\u2019s poisoned stab'), st(-4, 'the Gark\u2019s poisoned stab'), to(25));
def(277, W(), ch('The cliffs opposite Karakum.', ['Down to the sandy cove', 15], ['Along the clifftop path', 207]));
def(278, fight(foe('Great Orc', 7, 6), {win:ch('He was burying something.', ['Get away at once', 333], ['Dig up the object', 124])}));
def(279, ch('Somebody coughs behind you.', ['Attack', 238], ['Turn around calmly', 334]));
def(280, st(-2, 'running behind the cavalry'), ch('A riderless horse stops by you.', ['Get on it and ride away', 7], ['Sneak away on foot', 150]));
def(281, to(131));
def(282, W(), to(3));
def(283, ch('\u201cStranger, I know your secret.\u201d', ['Follow him', 173], ['Ignore him', 80]));
def(284, st(-2, 'the climb'), luck(112, [st(-6, 'the fall'), to(68)]));
def(285, ch('The corridor splits.', ['Go left', 246], ['Go right', 379]));
def(286, ch('A female warrior frees you.', ['Help the warrior', 43], ['Engage the Goblin with the dagger', 382]));
def(287, ch('\u201cCome with me,\u201d says the old monk.', ['Follow', 102], ['Walk away to the disturbance', 158]));
def(288, to(119));
def(289, ch('Two rough types run towards you.', ['Draw your sword and fight', 318], ['Let yourself be taken', 49]));
def(290, lk(1, 'the Compass Stone'), W(), K('demons290'));
def(291, ch('The box holds 6 Black Cubes.', ['Take them', [CB(6), to(192)]], ['Leave them', 192]));
def(292, ch('A grassy plain and a great wood.', ['The plain', 282], ['The wood', 210]));
def(293, fight([foe('First Orc', 6, 5), foe('Second Orc', 6, 6)], {win:156}));
def(294, item('Elf Pancake'), ch('A grassy plain and a great wood.', ['Enter the wood', 210], ['Walk on to the plain', 282]));
def(295, useC([], stDieS('the fire')), to(392));
def(296, sk(-1, 'the flames'), st(-4, 'the flames'), to(121));
def(297, W(), fight(foe('Rogue Sailor', 4, 6), {win:ch('The raft beaches on a sandy coast.', ['The small settlement', 3], ['The giant rocks', 361])}));
def(298, fight(foe('Kragaar', 8, 10), {win:ch('The Serpents ring you with fire.', ['Run through the flames', 96], ['Wait for the flames to die down', 47])}));
def(299, K('fire299'));
def(300, ch('A knocking from a small cupboard.', ['Open the cupboard', 51], ['Go back into the courtyard', 251]));
def(301, to(171));
def(302, K('swim302'));
def(303, ch('The Dwarf heads for the centre of the camp.', ['Follow him', 26], ['Head off towards good cover', 149]));
def(304, fight([foe('First Dragonman', 7, 7), foe('Second Dragonman', 7, 8), foe('Third Dragonman', 8, 9)], {skMod:-1, note:'Scrambling down the mountain: \u22121 Skill for this fight.', win:220}));
def(305, ch('Two lines of guards on the island.', ['The left line', 227], ['The right line', 394]));
def(306, st(-2, 'shifting boxes'), K('hold306'));
def(307, gold(25), lk(1, 'the purses'), ch('The forest path forks.', ['Go right', 217], ['Go left', 125]));
def(308, ch('\u201cDo you have the Torch?\u201d', ['Say that you have it', 263], ['Say nothing and move away', 5]));
def(309, to(25));
def(310, fight([foe('First Flame Warrior', 7, 9), foe('Second Flame Warrior', 8, 10)], {win:387}));
def(311, to(231));
def(312, ch('The warrior woman runs off.', ['Follow her', 144], ['Look around for any other creature', 86]));
def(313, W(), ch('A Giant lifts you from the river.', ['Stab at the Giant', 388], ['Go quietly', 50]));
def(314, to(158));
def(315, ch('Two stone chairs beside the throne.', ['Sit on the left', 174], ['Sit on the right', 389]));
def(316, st(4, 'a rest'), ch('From a tall tree you spy out the land.', ['Into the forest', 367], ['Towards the flat plain', 137], ['Towards the well-made road', 172]));
def(317, ch('Three dry tributaries.', ['The left one', 126], ['The right one', 67], ['The centre one', 200]));
def(318, fight([foe('First Irregular', 6, 8), foe('Second Irregular', 7, 8)], {win:ch('Long-bow arrows shower down from the Citadel.', ['Dodge to the left', 113], ['Run straight on', 24])}));
def(319, fight(foe('Goblin', 6, 6), {win:87}));
def(320, fight([foe('First Marsh Goblin', 6, 6), foe('Second Marsh Goblin', 6, 6)], {win:ch('The chest is stuck in the mud.', ['Go to the chest', 33], ['Find a way out of the marsh', 292])}));
def(321, st(4, 'the doughy balls'), to(286));
def(322, ch('4 Black Cubes on a platform at the top of the tree.', ['Take them', [CB(4), to('322b')]], ['Leave them', '322b']));
def('322b', ch('A two-headed Serpent breathes fire.', ['Run away from it', 96], ['Stand and fight it', 298]));
def(323, ch('He strikes the ground with a club.', ['Run towards the entrance', 272], ['Run into the dark depths', 31]));
def(324, ch('The chariot gallops off.', ['The shallow stream on the left', 62], ['The path to the reedy plain', 137]));
def(325, K('stone325'));
def(326, fight([foe('First Orc', 6, 5), foe('Second Orc', 6, 5), foe('Third Orc', 7, 6), foe('Fourth Orc', 7, 6)], {win:36}));
def(327, end('dead', 'The Giant makes you play until the Bracelet stops glowing.'));
def(328, K('goldHalf'), fight(foe('Snout-Wolf', 4, 7), {win:218}));
def(329, st(-2, 'a fireball'), iff(wand, fight(foe('Schizoid Genie', 6, 10), {win:176}), 30));
def(330, K('xen330'));
def(331, st(-2, 'the exploding bean'), ch('The old man dies with the word \u201cWater\u201d.', ['Try to run for it', 88], ['Bide your time', 205]));
def(332, CBk('c332', 'Roll two dice for the Black Cubes you pull out'), sk(1, 'the jar'), to(231));
def(333, K('traps333'));
def(334, to(75));
def(335, luck(st(-1, 'a good landing'), R6([[1, 3, end('dead', 'You are transfixed on a stake.')], [4, 6, [sk(-1, 'the fall'), st(-4, 'the fall')]]], 'Roll one die: 1\u20133, you land on a stake')), to(243));
def(336, CB(6), to(246));
def(337, luck(27, 180));
def(338, W(), ch('Sniffer Orcs march towards you. Three tents.', ['The Skull with Horns', 22], ['The Clawed Hand', 384], ['The Vulture\u2019s Wings', 223]));
def(339, ch('Three dark holes.', ['Hole 1', 76], ['Hole 2', 245], ['Hole 3', 135]));
def(340, fight(foe('Fire Demon', 7, 8), {win:225}));
def(341, fight([foe('First Wild Boar', 5, 12), foe('Second Wild Boar', 4, 14)], {win:176}));
def(342, W(), to('342b'));
def('342b', blkCave('342b', 'Mushroom', ['Exit 1', 366], ['Exit 2', 201], ['Exit 3', 162], ['Exit 4', 40], ['Exit 5', 135]));
def(343, CB(6), to(158));
def(344, G('Star', 1), to(219));
def(345, fight(foe('Mounted Orc', 8, 9), {win:290}));
def(346, luck([], st(-4, 'the rocks')), to(197));
def(347, fight([foe('First Orc', 6, 5), foe('Second Orc', 6, 5), foe('Third Orc', 7, 6)], {win:164}));
def(348, CB(-1), st(2, 'a good rest'), to(121));
def(349, ch('A room full of phials.', ['Open a phial', 377], ['Exit 1', 233], ['Exit 2', 90], ['Exit 3', 55]));
def(350, CB(-1), to(176));
def(351, W(), to(271));
def(352, ch('A path branches off towards a reedy plain.', ['Take the path', 137], ['Stay on the road', 121]));
def(353, ch('A wall of sand ahead.', ['Dig yourself out', 199], ['Go back and take the left-hand tunnel', 54]));
def(354, G('Multi', 10), fight([foe('First Dragonman', 9, 10), foe('Second Dragonman', 8, 10)], {win:ch('You rush out of the cave.', ['Return to the village with the ransom', 32, 'ransom'], ['Continue', 226])}));
def(355, st(-3, 'the poisoned whip'), to(243));
def(356, ch('A citadel on a rocky outcrop, and a tower in the desert.', ['Towards the citadel', 65], ['Towards the tower', 117]));
def(357, K('lvl6'), to(332));
def(358, ch('You spy out the land from the treetop.', ['Make your way to the beach', 197], ['Head back to the small port', 267]));
def(359, fight(foe('Black Rider', 7, 5), {win:204}));
def(360, item('Wand'), ch('The tunnel ends at a newly dug hole.', ['Jump down into the lower tunnel', 246], ['Return and take the left-hand tunnel', 142]));
def(361, luck(195, [st(-4, 'the fall into the chasm'), to(81)]));
def(362, G('Star', 1), K('bats362'));
def(363, ch('One of the three in the corner follows you out.', ['Run and duck down the nearest alley', 2], ['Walk away casually', 167]));
def(364, K('dropWings'), st(-2, 'the climb down'), ch('Six dead monks, each with a Black Cube before him.', ['Take some of the cubes', 42], ['Carry on without touching anything', 336]));
def(365, ch('An old woman by a well has dropped her master\u2019s fiddle.', ['Help her and climb down', 130], ['Refuse and walk on', 112]));
def(366, blkCave(366, 'Circle', ['Exit 1', 76], ['Exit 2', 201], ['Exit 3', 342], ['Exit 4', 135]));
def(367, ch('A carved figure on a tree stump where the path forks.', ['Left', 16], ['Right', 216]));
def(368, K('climb368'));
def(369, st(-3, 'a pain deep in your chest'), to(28));
def(370, luck(204, 359));
def(371, to(12));
def(372, CB(-1), to(133));
def(373, lk(1, 'gliding away'), to(220));
def(374, sk(2, 'the bottle'), st(6, 'the bottle'), lk(2, 'the bottle'), to(9));
def(375, ch('A scrap of burning parchment wafts towards you.', ['Grab at it', 235], ['Let it pass and go on', 381]));
def(376, ch('Orcs ride back towards a crying girl.', ['Rush down to save her', 163], ['Stay out of sight', 345]));
def(377, end('dead', 'The Evil in the phial strangles you.'));
def(378, ch('\u201cNobody important, no ransom, kill him.\u201d', ['Say you meant to join the Bonecrushers', 250], ['\u201cAdmit\u201d you deserted from the Citadel', 151]));
def(379, luck(246, end('dead', 'A splinter of rock kills you.')));
def(380, fight([foe('First Wolf', 4, 6), foe('Second Wolf', 8, 8)], {win:ch('A torchlit corridor with two metal doors.', ['The left-hand door', 69], ['The one on the right', 202], ['Back up the stairway', 351])}));
def(381, K('lock381'));
def(382, fight(foe('Goblin Executioner', 5, 5), {win:203}));
def(383, ch('An inscription on the wall where the tunnel divides.', ['Go left', 274], ['Go right', 222]));
def(384, fight([foe('First Squire', 5, 6), foe('Second Squire', 5, 8)], {win:154}));
def(385, to(36));
def(386, ch('A prisoner calls out your name.', ['Whisper for him to shut up', 252], ['Hit him in the face', 93]));
def(387, K('gaps387'));
def(388, sk(-1, 'half drowning'), st(-2, 'half drowning'), to(50));
def(389, sk(1, 'food and rest'), st(6, 'food and rest'), to(194));
def(390, luck(211, 89));
def(391, sk(-2, 'the Inquisitor\u2019s visions'), st(-6, 'the Inquisitor\u2019s visions'), to(321));
def(392, W(), ch('Two taverns in the market square.', ['The Ferret\u2019s Claws', 169], ['The Gannet\u2019s Nest', 122]));
def(393, fight(foe('Jaxartes', 9, 12), {win:ch('He disappears, laughing. Another fork.', ['The left', 375], ['The right', 34]), note:'You cannot kill the Wizard with a sword: if his Stamina reaches 0 he gets up and leaves.'}));
def(394, ch('A Goblin is about to behead the escaped Dwarf.', ['Stay his hand', 139], ['Let him, to keep your cover', 215]));
def(395, W(), to('395b'));
def('395b', blkCave('395b', 'Cross', ['Exit 1', 107], ['Exit 2', 76], ['Exit 3', 135], ['Exit 4', 245]));
def(396, K('lvl7'), CBk('c396', 'Roll two dice for the Black Cubes you grab'), iff(wand, fight([foe('First Mage Warrior', 9, 10), foe('Second Mage Warrior', 8, 10), foe('Third Mage Warrior', 8, 11)], {win:231}), fight([foe('First Mage Warrior', 9, 10), foe('Second Mage Warrior', 8, 10), foe('Third Mage Warrior', 8, 11)], {skMod:-2, win:231, note:'Without a Wand: \u22122 Skill for this fight.'})));
def(397, K('gems397'), st(-2, 'the slime'), ch('The tubular creature surrounds you.', ['Hack your way through', 35], ['Bury yourself in the sand', 265]));
def(398, ch('A carved figure on a tree where the track forks; the hoofprints go right.', ['Left', 16], ['Right', 216]));
def(399, G('Brown', 2), K('rates399'), ch('Two caves in the Dragonlands.', ['The cave on the left', 100], ['The cave on the right', 140]));
def(400, end('win', 'You have rekindled the Flame and saved Zamarra.'));
const PG0 = 6, PGN = 138;
const PG = [0, 15, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 18, 19, 20, 20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 22, 23, 24, 24, 24, 24, 25, 25, 25, 25, 26, 26, 26, 26, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 31, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 41, 41, 41, 41, 42, 42, 42, 42, 43, 43, 43, 44, 44, 44, 44, 44, 45, 45, 45, 46, 46, 47, 47, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 50, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 54, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 63, 63, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 72, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 81, 81, 81, 82, 82, 83, 83, 83, 84, 84, 84, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 89, 89, 89, 90, 91, 91, 91, 91, 91, 91, 92, 92, 92, 93, 93, 94, 95, 95, 95, 95, 97, 97, 97, 97, 97, 98, 98, 98, 98, 99, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 104, 104, 105, 105, 105, 105, 106, 106, 106, 106, 107, 107, 108, 108, 108, 109, 109, 109, 110, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 117, 118, 118, 118, 118, 119, 119, 120, 120, 120, 120, 121, 121, 121, 121, 122, 122, 122, 122, 123, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 127, 127, 127, 127, 127, 128, 128, 128, 128, 128, 129, 129, 129, 130, 130, 130, 131, 131, 131, 132, 132, 132, 132, 133, 133, 134, 134, 134, 135, 135, 135, 136, 136, 137, 138];
const PE = [0, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 18, 19, 20, 20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 22, 23, 24, 24, 24, 24, 25, 25, 25, 25, 26, 26, 26, 26, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 31, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 41, 41, 41, 41, 42, 42, 42, 42, 43, 43, 43, 44, 44, 44, 44, 44, 45, 45, 45, 46, 46, 47, 47, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 50, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 54, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 63, 63, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 72, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 81, 81, 81, 82, 82, 83, 83, 83, 84, 84, 84, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 89, 89, 89, 90, 91, 91, 91, 91, 91, 91, 92, 92, 92, 93, 93, 94, 95, 95, 95, 95, 97, 97, 97, 97, 97, 98, 98, 98, 98, 99, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 104, 104, 105, 105, 105, 105, 106, 106, 106, 106, 107, 107, 108, 108, 108, 109, 109, 109, 110, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 117, 118, 118, 118, 118, 119, 119, 120, 120, 120, 120, 121, 121, 121, 121, 122, 122, 122, 122, 123, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 127, 127, 127, 127, 127, 128, 128, 128, 128, 128, 129, 129, 129, 130, 130, 130, 131, 131, 131, 132, 132, 132, 132, 133, 133, 134, 134, 134, 135, 135, 135, 136, 136, 137, 138, 138];
const RULINGS = [
  ['The Citadel Walls', 'The guide counts every wall the Bracelet tells you has fallen. When the fourteenth falls, the Bracelet kills you, wherever you are.'],
  ['Black Cubes', 'Where the book says a Black Cube protects you if you have one, the guide uses one for you. Where it offers a Black Cube or Stamina (29, 381), you choose.'],
  ['Gems and the ransom', 'Gems and Crystals are kept by type and valued at the trading-post rates (Brown 2, Green 5, Triangular Crystal 5, Star Crystal 9, Yellow 10, Blue 15, Multi-Coloured 20). The way back to Peg-Leg is offered once your Gold Coins and Gems together are worth 500. In the Dragonmen\u2019s Hoard (259) you take just what you need, added as Gold Coins.'],
  ['White Cubes', 'Once a monk has shown you the Die of the Seven Levels, the guide asks at each section with a picture whether you see a thread linking white cubes in it, and how many. Then you roll one die, kept to the number you can see. The cubes can be small and hidden in the drawing: look closely at the picture in your book.'],
  ['Numbers to speak or press (79, 232, 330, 381)', 'You type the number you work out. The right one takes you on; a wrong one has the result the book gives for failing: at 232 you leave the mound, at 330 you have six guesses, at 79 one, and at 381 each wrong lock costs a Black Cube or 4 Stamina.'],
  ['The stone blocks', 'You can carry six blocks (60 Zamarra Weights). At the metal door (55), if you have one of each of the six symbols, the guide adds their numbers for you. Otherwise the blocks you carry are left there and you must gather them again.'],
  ['The circles (102)', 'You start on circle A. A move up from A takes you to the first circle of the row above. You reach a Level when you step onto its number. On the last circle of the bottom row, a 4 or 5 does not move you.'],
  ['The Elven game (6)', 'You must make all four runs of twelve paces. A shortfall is taken from your Stamina and added to the next run; if you are still short after the fourth run, your team has failed (37).'],
  ['Matching dice', 'Where you throw two series of dice and look for matches (30, 81, 116, 196, 227, 333), a match is the same number in the same place in both series.'],
  ['The climb (368)', 'You throw two dice up to three times. If none is a double, you lose 2 Stamina and throw again, until you throw a double.'],
  ['Half your valuables (253, 328)', 'Half is rounded down: you give away half of your Gold Coins (and at 253 half of each kind of Gem), keeping the odd one.'],
  ['Jaxartes (61, 393)', 'You cannot kill the Wizard with your sword. When his Stamina reaches 0 he gets up and leaves, and you go on.']
];
const VAL = {Brown:2, Green:5, Tri:5, Star:9, Yellow:10, Blue:15, Multi:20};
const GN = {Brown:'Brown Gems', Green:'Green Gems', Tri:'Triangular Crystals', Star:'Star Crystals', Yellow:'Yellow Gems', Blue:'Blue Gems', Multi:'Multi-Coloured Gems'};
const SYM = {Triangle:15, 'Crescent Moon':75, Cross:39, Circle:27, Box:22, Mushroom:50};
const WCS = [13, 26, 52, 65, 78, 104, 117, 130, 143, 156, 169, 182, 195, 208, 221, 234, 247, 259, 286, 312, 325, 338, 363, 376, 389, 399];
const gems = c => (F0(c).gems = F0(c).gems || {});
const gemVal = c => Object.entries(gems(c)).reduce((a, [k, v]) => a + num(v) * (VAL[k] || 0), 0);
const cubes = c => num(F0(c).cubes);
const blocks = c => (F0(c).blocks = F0(c).blocks || []);
const rs = (k, n, q, then, o) => ({t:'fn', f:'rs', k, n, q, then, o:o || {}});
const fnx = {
  wall(c, s, h){ const F = F0(c); F.walls = num(F.walls) + num(s.n); h.say(c, `The Bracelet glows: ${F.walls} of the 14 Citadel Walls ${F.walls === 1 ? 'has' : 'have'} fallen.`);
    if(F.walls >= 14) return [end('dead', 'The fourteenth Citadel Wall falls, and the Bracelet kills you.')]; return []; },
  cube(c, s, h){ const F = F0(c), b = cubes(c); F.cubes = Math.max(0, b + num(s.n)); if(F.cubes !== b) h.say(c, `${s.n > 0 ? '+' + s.n + ' Black Cube' + (s.n > 1 ? 's' : '') : '\u22121 Black Cube'}: ${F.cubes} left.`); return []; },
  cubeK(c, s, h){ return [fn('cube', {n:num(F0(c)[s.k])})]; },
  useC(c, s, h){ if(cubes(c) >= 1){ F0(c).cubes = cubes(c) - 1; h.say(c, `A Black Cube absorbs the fire and crumbles (${cubes(c)} left).`); return s.y; } return s.n; },
  gem(c, s, h){ const g = gems(c); g[s.t] = Math.max(0, num(g[s.t]) + num(s.n)); h.say(c, `${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)} ${GN[s.t]} (worth ${gemVal(c)} Gold Coins in all).`); return []; },
  blk(c, s, h){ blocks(c).push(s.k); h.say(c, `You take a ${s.k} block: ${blocks(c).length} block${blocks(c).length > 1 ? 's' : ''}, ${blocks(c).length * 10} Zamarra Weights.`); return []; },
  rs(c, s, h){ const r = h.roll(num(s.n)); h.rec(s.q, r, 6, 0); F0(c)[s.k] = r; h.say(c, `${s.q}: ${r.join(', ')}.`); return [fn(s.then, s.o)]; },
  st1(c, s, h){ c.st = Math.max(1, num(c.st)); return []; },
  self5(c, s, h){ return [fight(foe('Yourself', num(c.sk), Math.max(1, num(c.st))), {win:83, lose:[fn('st1'), to(321)], note:'You fight yourself, with your own Skill and Stamina. If you lose, you tell all to the Inquisitor.'})]; },
  elf6(c, s, h){ const F = F0(c); F.e6i = 0; F.e6c = 0; return [fn('elf6a')]; },
  elf6a(c, s, h){ const F = F0(c); return [dz('e6', '3d6', `Run ${num(F.e6i) + 1} of 4: roll three dice (you need ${12 + num(F.e6c)})`), fn('elf6b')]; },
  elf6b(c, s, h){ const F = F0(c), need = 12 + num(F.e6c), r = num(F.e6), o = [];
    if(r >= need){ F.e6c = 0; h.say(c, `${r}: you make the twelve paces.`); } else { const sh = need - r; F.e6c = sh; o.push(st(-sh, 'the body blows')); }
    F.e6i = num(F.e6i) + 1;
    if(F.e6i < 4) o.push(fn('elf6a')); else o.push(fn('elf6c')); return o; },
  elf6c(c, s, h){ return num(F0(c).e6c) > 0 ? [to(37)] : [to(145)]; },
  grem13(c, s, h){ return [dz('g13a', '3d6', 'Roll three dice for the stabs aimed at you'), dz('g13b', '3d6', 'Roll three dice for the stabs you ward off'), fn('grem13b')]; },
  grem13b(c, s, h){ const F = F0(c), d = num(F.g13a) - num(F.g13b); return [d > 0 ? st(-2 * d, 'the Gremlins\u2019 daggers') : note('You ward off every stab.'), to(279)]; },
  goldAll(c, s, h){ c.gold = 0; h.say(c, 'You hand over all your Gold Coins.'); return []; },
  goldHalf(c, s, h){ const g = Math.floor(num(c.gold) / 2); c.gold = num(c.gold) - g; h.say(c, `You hand over ${g} Gold Coins.`); return []; },
  loseAll(c, s, h){ c.gold = 0; F0(c).gems = {}; h.say(c, 'All your Gold Coins and Gems are gone.'); return []; },
  half253(c, s, h){ const g = Math.floor(num(c.gold) / 2); c.gold = num(c.gold) - g; const G0 = gems(c); for(const k in G0) G0[k] = num(G0[k]) - Math.floor(num(G0[k]) / 2);
    h.say(c, `You throw them half your valuables: ${g} Gold Coins and half of each kind of Gem. Your Gems are now worth ${gemVal(c)}.`); return []; },
  pay1(c, s, h){ if(num(c.gold) >= 1){ c.gold = num(c.gold) - 1; h.say(c, 'You give the boy 1 Gold Coin.'); } return []; },
  fire30(c, s, h){ return [rs('f30a', 6, 'Throw six dice: your positions on the run', 'fire30b')]; },
  fire30b(c, s, h){ return [rs('f30b', 6, 'Throw six more: where the fireballs strike', 'fire30c')]; },
  fire30c(c, s, h){ const F = F0(c), n = F.f30a.filter((x, i) => x === F.f30b[i]).length; h.say(c, `${n} match${n === 1 ? '' : 'es'}.`);
    if(n >= 2) return [end('dead', 'Two fireballs strike you.')]; if(n === 1) return [sk(-1, 'a fireball'), st(-4, 'a fireball'), to(176)]; return [to(176)]; },
  ransom32(c, s, h){ const v = gemVal(c), t = num(c.gold) + v; c.gold = Math.max(0, t - 500); F0(c).gems = {}; delete F0(c).noTorch;
    h.say(c, `Your Gems fetch ${v} Gold Coins; you hand Peg-Leg 500 and keep ${c.gold}. The monkey hands back the Torch.`); return []; },
  swim38(c, s, h){ return [dz('s38', '2d6', 'Throw two dice for the strength needed to reach the other boat'), fn('swim38b')]; },
  swim38b(c, s, h){ const v = num(F0(c).s38); if(v > num(c.st)) return [note(`${v} is more than your Stamina.`), st(-3, 'the crashing waves'), fn('swim38')]; return [to(305)]; },
  lvl39(c, s, h){ const F = F0(c); if(!F.wcK){ h.say(c, 'You have no knowledge of White Cubes: you enter at Level 1.'); return [to(299)]; }
    const w = num(F.wc), L = [[2, 299, 1], [5, 57, 2], [9, 79, 3], [14, 165, 4], [20, 191, 5], [27, 357, 6], [9999, 396, 7]].find(x => w <= x[0]);
    h.say(c, `Your White Cubes add up to ${w}: Level ${L[2]}.`); return [to(L[1])]; },
  surge46(c, s, h){ return [dz('s46', '2d6', 'Throw two dice for the power of the surge'), fn('surge46b')]; },
  surge46b(c, s, h){ return num(F0(c).s46) > num(c.st) ? [st(-2, 'the surge'), to(313)] : [to(172)]; },
  stings54(c, s, h){ return [dz('s54', '1d6', 'Throw one die for the stings (2 Stamina each)'), fn('stings54b')]; },
  stings54b(c, s, h){ const n = num(F0(c).s54), o = [st(-2 * n, 'the stings')]; if(n === 6) o.push(sk(-1, 'the stings')); return o; },
  door55(c, s, h){ const b = blocks(c), all = Object.keys(SYM).every(k => b.includes(k));
    if(all){ const t = Object.values(SYM).reduce((a, x) => a + x, 0); F0(c).blocks = []; h.say(c, `You place the six blocks; their numbers add up to ${t}.`); return [to(t)]; }
    if(b.length) h.say(c, `You have only ${[...new Set(b)].length} of the six symbols. You leave your blocks here.`); F0(c).blocks = [];
    return [st(-4, 'the metal door'), W(), ch('One open exit.', ['Go back into the caves', 349])]; },
  race72(c, s, h){ return [dz('r72a', '2d6', 'Throw two dice for your horse\u2019s speed'), dz('r72b', '2d6', 'Throw two dice for the Orcs\u2019 speed'), fn('race72b')]; },
  race72b(c, s, h){ const F = F0(c); return num(F.r72b) > num(F.r72a) ? [to(123)] : [to(335)]; },
  chain78(c, s, h){ return [dz('c78a', '5d6', 'Throw five dice for the strength of the chains'), dz('c78b', '2d6', 'Throw two dice for the strength of the sword'), fn('chain78b')]; },
  chain78b(c, s, h){ const F = F0(c), sw = num(F.c78b) + num(c.st); h.say(c, `Chains ${num(F.c78a)} against blade and Stamina ${sw}.`); return num(F.c78a) > sw ? [to(190)] : [to(324)]; },
  xen79(c, s, h){ return [{t:'num', q:'Press the numbers of the name-that-cannot-be-uttered', min:1, max:400, k:'x79', btn:'Press them', simAns:311}, fn('xen79b')]; },
  xen79b(c, s, h){ if(num(F0(c).x79) === 311) return [to(311)]; return [note('That is not correct: you are hit on the head.'), st(-4, 'a blow on the head'), to(299)]; },
  match81(c, s, h){ return [rs('m81a', 4, 'Throw four dice: the footholds', 'match81b')]; },
  match81b(c, s, h){ return [rs('m81b', 4, 'Throw four dice to match them', 'match81c')]; },
  match81c(c, s, h){ const F = F0(c), miss = F.m81a.filter((x, i) => x !== F.m81b[i]).length; return [miss ? st(-miss, 'the struggle for footholds') : note('Every foothold matches.'), to(195)]; },
  race85(c, s, h){ return [dz('r85a', '2d6', 'Throw two dice for your speed'), dz('r85b', '2d6', 'Throw two dice for hers'), fn('race85b')]; },
  race85b(c, s, h){ const F = F0(c); return num(F.r85a) >= num(F.r85b) ? [to(206)] : [to(255)]; },
  circ102(c, s, h){ const F = F0(c); F.cx = 0; F.cy = 0; return [fn('circ102a')]; },
  circ102a(c, s, h){ return [dz('cr', '1d6', 'Throw the cube: 1\u20133 move up, 4\u20135 move right, 6 stay and lose 1 Stamina'), fn('circ102b')]; },
  circ102b(c, s, h){ const F = F0(c), r = num(F.cr);
    if(r === 6) return [st(-1, 'the cube'), fn('circ102a')];
    if(r <= 3){ F.cy = num(F.cy) + 1; if(num(F.cx) === 0) F.cx = 1; } else if(num(F.cx) < 9 || num(F.cy) > 0) F.cx = num(F.cx) + 1; else h.say(c, 'You are on the last circle of the row: you do not move.');
    if(num(F.cy) >= 1 && num(F.cx) + num(F.cy) >= 10){ const L = num(F.cy); h.say(c, `You reach Level ${L}.`); return [to(L <= 2 ? 314 : L <= 4 ? 343 : 247)]; }
    h.say(c, `You stand ${num(F.cy)} row${num(F.cy) === 1 ? '' : 's'} up, ${num(F.cx)} along.`); return [fn('circ102a')]; },
  arrows113(c, s, h){ return [dz('a113', '1d6', 'Throw one die for the arrows that hit you (3 Stamina each)'), fn('arrows113b')]; },
  arrows113b(c, s, h){ return [st(-3 * num(F0(c).a113), 'the arrows')]; },
  bolts116(c, s, h){ return [rs('b116a', 6, 'Throw six dice: the spray of bolts', 'bolts116b')]; },
  bolts116b(c, s, h){ return [rs('b116b', 6, 'Throw six more: your path through them', 'bolts116c')]; },
  bolts116c(c, s, h){ const F = F0(c), n = F.b116a.filter((x, i) => x === F.b116b[i]).length, o = [];
    if(n){ o.push(st(-2 * n, 'crossbow bolts')); if(2 * n >= 8) o.push(sk(-1, 'the bolts')); } else o.push(note('No bolt hits you.'));
    o.push(ch('Orcs charge out at you.', ['Run up the rock-hewn steps', 326], ['Stand and fight', 258])); return o; },
  rocks126(c, s, h){ return [dz('r126a', '1d6', 'Throw one die for the rocks that hit you'), dz('r126b', '1d6', 'Throw one die for their size'), fn('rocks126b')]; },
  rocks126b(c, s, h){ const F = F0(c); return [st(-(num(F.r126a) + num(F.r126b)), 'the rocks'), ch('A road, and a small path to a reedy plain.', ['The road', 121], ['The path to the reedy plain', 137])]; },
  lines132(c, s, h){ return [R6([[1, 3, to(306)], [4, 6, to(106)]], 'Throw one die: 1\u20133 the left line, 4\u20136 the right')]; },
  leap157(c, s, h){ return [dz('l157a', '3d6', 'Throw three dice for the distance'), dz('l157b', '1d6', 'Throw one die and add your Stamina for the jump'), fn('leap157b')]; },
  leap157b(c, s, h){ const F = F0(c), j = num(F.l157b) + num(c.st); h.say(c, `Distance ${num(F.l157a)}, your jump ${j}.`);
    if(j < num(F.l157a)) return [end('dead', 'You fall into the deep chasm.')];
    return [G('Tri', 5), G('Star', 5), ch('Across the chasm.', ['Return to the entrance with the ransom', 32, 'ransom'], ['Go left', 114], ['Go right', 362])]; },
  dbl165(c, s, h){ F0(c).d165 = 0; return [fn('dbl165a')]; },
  dbl165a(c, s, h){ return [rs('d165r', 2, 'Throw two dice until you throw a double', 'dbl165b')]; },
  dbl165b(c, s, h){ const F = F0(c); F.d165 = num(F.d165) + 1; const r = F.d165r;
    if(r[0] === r[1]){ h.say(c, `A double after ${F.d165} throw${F.d165 > 1 ? 's' : ''}.`); return [st(-F.d165, 'the rope across the chasm'), to(231)]; } return [fn('dbl165a')]; },
  fire168(c, s, h){ const u = Math.min(4, cubes(c)), miss = 4 - u; F0(c).cubes = cubes(c) - u; if(u) h.say(c, `${u} Black Cube${u > 1 ? 's' : ''} absorb${u > 1 ? '' : 's'} the fire (${cubes(c)} left).`);
    return [miss ? st(-3 * miss, 'the sheets of fire') : note('You cross all four sheets of fire safely.'), ch('The tunnel divides.', ['Left', 229], ['Right', 393])]; },
  gold186(c, s, h){ return [gold('4d6', 'Throw four dice for the Gold Coins you grab')]; },
  restore1(c, s, h){ return [ch('Restore which score to its Initial level?', ['Skill', [restore(['sk'])]], ['Luck', [restore(['lk'])]])]; },
  holds196(c, s, h){ return [rs('h196a', 6, 'Throw six dice: the usable holds', 'holds196b')]; },
  holds196b(c, s, h){ return [rs('h196b', 6, 'Throw six more: your line of descent', 'holds196c')]; },
  holds196c(c, s, h){ const F = F0(c), miss = F.h196a.filter((x, i) => x !== F.h196b[i]).length; return [miss ? st(-miss, 'chiselling footholds') : note('Every foothold is good.'), to(219)]; },
  orcs221(c, s, h){ return [dz('o221', '1d6', 'Throw one die for the Orcs that keep up with you'), fn('orcs221b')]; },
  orcs221b(c, s, h){ const n = Math.max(1, num(F0(c).o221)), ord = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'];
    return [fight(Array.from({length:n}, (x, i) => foe(n > 1 ? `${ord[i]} Bridge Guard Orc` : 'Bridge Guard Orc', 7, 6)), {win:172})]; },
  call224(c, s, h){ return [dz('c224', '2d6', 'Throw two dice for the pull of the magic call'), fn('call224b')]; },
  call224b(c, s, h){ return num(F0(c).c224) > num(c.st) ? [to(156)] : [to(267)]; },
  blue226(c, s, h){ return [dz('b226', '1d6', 'Throw one die for the Blue Gems you chop out (1 Stamina each)'), fn('blue226b')]; },
  blue226b(c, s, h){ const n = num(F0(c).b226); return [G('Blue', n), st(-n, 'hacking at the roof')]; },
  arrows227(c, s, h){ return [ch('Throw one or two dice for your place in the line?', ['One die', [dz('p227', '1d6', 'Throw one die for your place'), fn('arrows227b')]], ['Two dice', [dz('p227', '2d6', 'Throw two dice for your place'), fn('arrows227b')]])]; },
  arrows227b(c, s, h){ return [dz('a227a', '1d6', 'The first arrow: one die'), dz('a227b', '1d6', 'The second arrow: one die'), dz('a227c', '2d6', 'The third arrow: two dice'), dz('a227d', '2d6', 'The fourth arrow: two dice'), fn('arrows227c')]; },
  arrows227c(c, s, h){ const F = F0(c), p = num(F.p227); if(['a227a', 'a227b', 'a227c', 'a227d'].some(k => num(F[k]) === p)) return [end('dead', 'An arrow takes you through the chest.')]; h.say(c, 'No arrow strikes your place.'); return [to(394)]; },
  grok229(c, s, h){ F0(c).g229 = 0; const u = fn('inc', {k:'g229'}); return [luck([], u), luck([], u), luck([], u), fn('grok229b')]; },
  inc(c, s, h){ F0(c)[s.k] = num(F0(c)[s.k]) + 1; return []; },
  grok229b(c, s, h){ const n = num(F0(c).g229); if(n >= 3) return [end('dead', 'Grokkar\u2019s fireballs kill you.')];
    const o = []; if(n >= 1) o.push(st(-4, 'the fireballs')); if(n >= 2) o.push(sk(-2, 'the fireballs'));
    o.push(ch('Two tunnels.', ['The left', 375], ['The right', 34])); return o; },
  xen232(c, s, h){ return [ch('Speak the numbers of the name that cannot be uttered?', ['Speak them', [{t:'num', q:'The numbers below the name', min:1, max:400, k:'x232', btn:'Speak them', simAns:275}, fn('xen232b')]], ['You do not know it: leave the mound', 317])]; },
  xen232b(c, s, h){ if(num(F0(c).x232) === 275) return [to(275)]; return [note('That is not correct. You leave the mound.'), to(317)]; },
  jump233(c, s, h){ const j = num(c.st) - blocks(c).length; h.say(c, `Your jump: Stamina ${num(c.st)} less ${blocks(c).length} block${blocks(c).length === 1 ? '' : 's'} = ${j}, against 12 paces.`);
    if(j < 12) return [end('dead', 'You fall into the hole.')]; return [ch('Three exits.', ['Exit 1', 187], ['Exit 2', 135], ['Exit 3', 349])]; },
  run236(c, s, h){ return [dz('r236', '2d6', 'Throw two dice for the Press-Gang\u2019s speed'), fn('run236b')]; },
  run236b(c, s, h){ return num(F0(c).r236) > num(c.st) ? [to(230)] : [to(108)]; },
  boy237(c, s, h){ return [dz('b237a', '2d6', 'Throw two dice for the boy'), dz('b237b', '2d6', 'Throw two dice for yourself'), fn('boy237b')]; },
  boy237b(c, s, h){ const F = F0(c), a = num(F.b237a), b = num(F.b237b); if(a === b){ h.say(c, 'Equal: throw again.'); return [fn('boy237')]; }
    if(b > a){ h.say(c, 'You win: he hands you a purse of 60 Gold Coins.'); return [gold(60), to(398)]; } h.say(c, 'The boy wins: double or nothing, and it is nothing.'); return [to(398)]; },
  hoard259(c, s, h){ const t = num(c.gold) + gemVal(c); if(t < 500){ c.gold = num(c.gold) + (500 - t); h.say(c, `You take just what you need: ${500 - t} Gold Coins\u2019 worth.`); } else h.say(c, 'You already have enough for the ransom.'); return []; },
  fish270(c, s, h){ return [dz('f270a', '2d6', 'Throw two dice for the Flesh Fish that jump out'), dz('f270b', '2d6', 'Throw two dice for the ones you ward off'), fn('fish270b')]; },
  fish270b(c, s, h){ const F = F0(c), n = Math.max(0, num(F.f270a) - num(F.f270b)); return [n ? st(-2 * n, 'Flesh Fish bites') : note('You ward them all off.'), ch('Across the river.', ['Head for a rough clearing', 185], ['Follow a defined path', 176])]; },
  demons290(c, s, h){ const fs = [foe('First Fire Demon', 7, 9), foe('Second Fire Demon', 8, 8)], w = ch('A boy chained to a pillar of rock is attacked by two Dragonmen.', ['Help him', 52], ['Concentrate on your mission', 99]);
    if(hasI(c, 'Wand')) return [fight(fs, {win:w})];
    if(cubes(c) >= 1) return [CB(-1), fight(fs, {win:w})];
    return [fight(fs, {skMod:-2, win:w, note:'With neither Wand nor Black Cube: \u22122 Skill for this fight.'})]; },
  fire299(c, s, h){ const u = Math.min(6, cubes(c)), miss = 6 - u; F0(c).cubes = cubes(c) - u; if(u) h.say(c, `You place ${u} Black Cube${u > 1 ? 's' : ''} in the holes.`);
    return [miss ? st(-2 * miss, 'the flames') : note('The six cubes hold back the fire.'), to(310)]; },
  swim302(c, s, h){ return [dz('s302', '2d6', 'Throw two dice for the strength needed to swim clear'), fn('swim302b')]; },
  swim302b(c, s, h){ if(num(F0(c).s302) > num(c.st)) return [end('dead', 'The creature drags you under.')];
    return [st(-4, 'the swim'), ch('A figure lies half in the water in the cove below.', ['Go down to investigate', 312], ['Carry on along the cliff', 207])]; },
  hold306(c, s, h){ return [rs('h306', 2, 'Throw two dice: a double finds a way out', 'hold306b')]; },
  hold306b(c, s, h){ const r = F0(c).h306; if(r[0] === r[1]) return [lk(1, 'the floating wood'), to(297)]; return [st(-4, 'the flooding hold'), fn('hold306')]; },
  stone325(c, s, h){ F0(c).s325n = 0; return [fn('stone325a')]; },
  stone325a(c, s, h){ return [dz('s325', '2d6', 'Throw two dice for the weight of the Stone-Skin Warrior'), fn('stone325b')]; },
  stone325b(c, s, h){ const F = F0(c), w = num(F.s325);
    if(num(c.st) >= w){ h.say(c, 'You topple him and he smashes into pieces.'); return [ch('Three paths into the volcano.', ['The left', 383], ['The right', 92], ['The centre', 285])]; }
    F.s325n = num(F.s325n) + 1; if(F.s325n >= 2) return [end('dead', 'The Stone-Skin Warrior strikes you a deadly blow.')];
    return [st(-2, 'the Stone-Skin Warrior'), fn('stone325a')]; },
  xen330(c, s, h){ F0(c).x330n = 0; return [fn('xen330a')]; },
  xen330a(c, s, h){ return [{t:'num', q:`Speak the numbers of the name-that-cannot-be-uttered (guess ${num(F0(c).x330n) + 1} of 6)`, min:1, max:400, k:'x330', btn:'Speak them', simAns:143}, fn('xen330b')]; },
  xen330b(c, s, h){ const F = F0(c); if(num(F.x330) === 143) return [to(143)]; F.x330n = num(F.x330n) + 1;
    if(F.x330n >= 6) return [note('Your sixth guess is wrong: a trapdoor opens under your feet.'), st(-4, 'the chute'), to(281)];
    return [note('That is not correct.'), fn('xen330a')]; },
  traps333(c, s, h){ return [rs('t333a', 4, 'Throw four dice: the positions of the traps', 'traps333b')]; },
  traps333b(c, s, h){ return [rs('t333b', 4, 'Throw four more: your way across the sand', 'traps333c')]; },
  traps333c(c, s, h){ const F = F0(c); return F.t333a.some((x, i) => x === F.t333b[i]) ? [to(17)] : [to(41)]; },
  lvl6(c, s, h){ c.st = num(c.stI) + 2; h.say(c, `Stamina restored to your Initial score plus 2: ${c.st}.`); return []; },
  lvl7(c, s, h){ c.sk = Math.max(num(c.sk), num(c.skI)); c.st = Math.max(num(c.st), num(c.stI)); c.lk = num(c.lkI) + 1; h.say(c, `Skill and Stamina restored; Luck ${c.lk}.`); return []; },
  bats362(c, s, h){ return [dz('b362a', '3d6', 'Throw three dice for the fire Bats that attack'), dz('b362b', '1d6', 'Throw one die and add your Stamina for the ones you ward off'), fn('bats362b')]; },
  bats362b(c, s, h){ const F = F0(c), w = num(F.b362b) + num(c.st), d = num(F.b362a) - w; return [d > 0 ? st(-d, 'the fire Bats') : note('You ward off the Bats.'), to(259)]; },
  dropWings(c, s, h){ if(hasI(c, 'Elf-wings')){ c.inv = inv(c).filter(x => x !== 'Elf-wings'); h.say(c, 'Your Elf-wings have disintegrated.'); } return []; },
  climb368(c, s, h){ F0(c).c368 = 0; return [fn('climb368a')]; },
  climb368a(c, s, h){ return [rs('c368r', 2, `Throw two dice (throw ${num(F0(c).c368) + 1} of 3): you need a double`, 'climb368b')]; },
  climb368b(c, s, h){ const F = F0(c), r = F.c368r; if(r[0] === r[1]) return [ch('Half-way up, a cave.', ['Rest in the cave', 44], ['Press on', 261])];
    F.c368 = num(F.c368) + 1; if(F.c368 >= 3){ F.c368 = 0; return [st(-2, 'the difficult climb'), fn('climb368a')]; } return [fn('climb368a')]; },
  lock381(c, s, h){ const o = [];
    if(hasI(c, 'Lock-pick')) o.push(note('Your lock-pick, end-on, looked like the number 18.'));
    o.push({t:'num', q:'Which lock do you try (00 to 49)? Type its number', min:0, max:49, k:'l381', btn:'Try it', simAns:18}, fn('lock381b')); return o; },
  lock381b(c, s, h){ if(num(F0(c).l381) === 18) return [to(18)];
    const nx = [fn('lock381')], ask = cubes(c) >= 1 ? ch('The wrong lock. Jaxartes hurls a sheet of flame.', ['Use a Black Cube', [CB(-1), ...nx]], ['Take it (\u22124 Stamina)', [st(-4, 'the sheet of flame'), ...nx]]) : null;
    return ask ? [ask] : [note('The wrong lock. Jaxartes hurls a sheet of flame.'), st(-4, 'the sheet of flame'), ...nx]; },
  gaps387(c, s, h){ F0(c).g387 = 0; return [fn('gaps387a')]; },
  gaps387a(c, s, h){ return [dz('g387', '2d6', `Throw two dice for the distance of gap ${num(F0(c).g387) + 1} of 3`), fn('gaps387b')]; },
  gaps387b(c, s, h){ const F = F0(c); if(num(c.st) < num(F.g387)) return [end('dead', 'You fall into the fire.')];
    F.g387 = num(F.g387) + 1; const o = [st(-2, 'the leap')]; o.push(F.g387 >= 3 ? to(231) : fn('gaps387a')); return o; },
  gems397(c, s, h){ return [dz('g397a', '1d6', 'Throw one die for the number of Gems you grab'), dz('g397b', '1d6', 'Throw one die for their type: 1\u20132 Brown, 3\u20134 Yellow, 5\u20136 Blue'), fn('gems397b')]; },
  gems397b(c, s, h){ const F = F0(c), t = num(F.g397b) <= 2 ? 'Brown' : num(F.g397b) <= 4 ? 'Yellow' : 'Blue'; return [G(t, num(F.g397a))]; },
  rates399(c, s, h){ const t = num(c.gold) + gemVal(c); h.say(c, `The trading-post rates are set out in the picture. Your Gold Coins and Gems together are worth ${t}; the ransom is 500${t < 500 ? `, so you need ${500 - t} more` : ''}.`); return []; },
  wcAsk(c, s, h){ const F = F0(c); F.wcs = F.wcs || {}; F.wcs[s.id] = 1; const R = m => [fn('wcRoll', {m})];
    return [ch('Look closely at the picture for this section in your book. Do you see a thread linking white cubes?', ['No', []], ['Yes, six cubes', R(6)], ['Yes, five', R(5)], ['Yes, four', R(4)], ['Yes, three', R(3)], ['Yes, two', R(2)], ['Yes, one', R(1)])]; },
  wcRoll(c, s, h){ return [dz('wcr', '1d6', 'Spin the Die of the Seven Levels in your mind: roll one die'), fn('wcAdd', {m:s.m})]; },
  wcAdd(c, s, h){ const F = F0(c), v = Math.min(num(F.wcr), num(s.m)); F.wc = num(F.wc) + v; h.say(c, `${v} White Cube${v === 1 ? '' : 's'}${num(F.wcr) > v ? ' (kept to the cubes you can see)' : ''}: ${F.wc} in all.`); return []; }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor and a backpack with ten meals of Provisions, the Torch hidden in your armor, 10 Gold Coins and 4 Black Cubes. The Bracelet on your wrist will glow as each of the fourteen Citadel Walls falls.'), to(1));
const book0 = {id:'ff:39', sys:'ff', title:'Fangs of Fury', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{rs:(c, st) => [st.q, num(st.n), '']}, rulings:[], prov0:10, gold0:10, eatAny:4,
  kit:['Sword', 'Leather Armor', 'Backpack', 'Torch'],
  kitText:'A sword, leather armor and a backpack with ten meals of Provisions, one magic potion of your choice, 10 Gold Coins, 4 Black Cubes, and the Torch hidden in a secret panel of your armor.',
  startLine:'You must slip through the siege of Zamarra and rekindle the Flame at the Fangs of Fury before the fourteen Citadel Walls fall.',
  begin(c){ const F = F0(c); if(F.cubes == null) F.cubes = 4; F.walls = num(F.walls); F.gems = F.gems || {}; F.blocks = F.blocks || []; },
  onEnter(c, id){ const F = F0(c), n = parseInt(id, 10); if(F.wcK && String(n) === String(id) && WCS.includes(n) && !(F.wcs && F.wcs[n])) return [fn('wcAsk', {id:n})]; return []; },
  anyOpts(c){ if(c.g && c.g.fight) return []; const o = [];
    if(hasI(c, 'Elf Pancake') && num(c.st) < num(c.stI)) o.push(['Eat the Elf pancake (Stamina back to its Initial score)', [drop('Elf Pancake'), restore(['st'])]]);
    return o; },
  test(c, t){ const F = F0(c);
    if(t === 'cube1') return cubes(c) >= 1;
    if(t === 'blkRoom') return blocks(c).length < 6;
    if(t.startsWith('blkNo:')) return !blocks(c).includes(t.slice(6));
    if(t.startsWith('blkHas:')) return blocks(c).includes(t.slice(7));
    if(t === 'ransom') return num(c.gold) + gemVal(c) >= 500;
    if(t === 'gemB3') return num(gems(c).Blue) >= 3;
    if(t === 'gemY4') return num(gems(c).Yellow) >= 4;
    if(t === 'valu') return num(c.gold) > 0 || gemVal(c) > 0; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Citadel Walls fallen', `${num(F.walls)} of 14`], ['Black Cubes', String(cubes(c))]];
    const g = Object.keys(VAL).filter(k => num(gems(c)[k]) > 0).map(k => `${num(gems(c)[k])} ${GN[k]}`); if(g.length) r.push(['Gems', `${g.join(', ')} (worth ${gemVal(c)})`]);
    if(F.wcK) r.push(['White Cubes', String(num(F.wc))]);
    if(blocks(c).length) r.push(['Stone blocks', blocks(c).join(', ')]);
    return r; }
};
window.BOOKS.ff39 = book0;
})();
