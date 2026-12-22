/* Ian Livingstone, Caverns of the Snow Witch (Fighting Fantasy 9, Puffin, 1984). Sections 1 to 400.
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
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo','noLossTo','champLose']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {stick:'Carved Rune Stick', garlic:'Garlic', hammer:'War-hammer', spear:'Spear', dagger:'Dagger', fish:'Salted Fish', candle:'Candle', tinder:'Tinder-box', horn:'Ground Minotaur Horn', flute:'Silver Flute', shield:'Shield', egg:'Dragon Egg', sling:'Sling and Iron Balls', discSq:'Square Metal Disc', discCi:'Circular Metal Disc', discSt:'Star-shaped Metal Disc', cloak:'Mountain Elf\'s Cloak', key:'Iron Key', helmet:'Horned Helmet', boots:'Elfin Boots', amulet:'Amulet of Courage', arrows:'Three Silver Arrow Heads', armband:'Copper Armband', teeth:'Box of Teeth', lizard:'Jar of Pickled Lizards\' Tails', gold600:'Treasure'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
def('start', note('You start with a sword, leather armor, a backpack, 10 Provisions and one potion. You have been hired to hunt down the beast that attacked the outpost.'), to(1));
def(1, ch('A crevasse spanned by an ice bridge.', ['Cross by the ice bridge', 335], ['Walk around the crevasse', 310]));
def(2, ch('The Crystal Warrior bears down on you.', ['Call on the Genie', 14, 'f:genie'], ['You did not rescue the Genie', [end('dead', 'You have no defense against the Crystal Warrior\'s crushing blows.')], '!f:genie']));
def(3, to(104));
def(4, to(235));
def(5, fn('skRoll', {y:68, n:185}));
def(6, to(285));
def(7, iff('sk>10', [to(4)], [to(380)]));
def(8, ch('Only a stake through the heart can kill a Vampire.', ['Use your carved rune stick', 7, 'has:' + I.stick], ['You have no rune stick', 121, '!has:' + I.stick]));
def(9, luck([to(32)], [to(239)], 'Test your Luck: the second arrow'));
def(10, end('dead', 'You will be the Snow Witch\'s servant forever in the world of the undead.'));
def(11, st(-2, 'the hailstones'), to(207));
def(12, ch('The chest breaks open: three ornate rings and a cracked bottle.', ['Try on one of the rings', 65], ['Walk through to the next tunnel', 338]));
def(13, fight([foe('First Hill Troll', 9, 10), foe('Second Hill Troll', 9, 9)], {mode:'all', win:211, note:'Both attack you each round; choose which one you fight.'}));
def(14, ch('Invisible, you slip past the Crystal Warrior to a T-junction.', ['Go left', 150], ['Go right', 368]));
def(15, luck([to(3)], [to(358)], 'Test your Luck: the roof caves in'));
def(16, luck([to(120)], [to(153)], 'Test your Luck: the dagger at the knob'));
def(17, fight(foe('Mountain Elf', 6, 6), {downAt:2, win:305, note:'When the Mountain Elf\'s Stamina falls to 2, turn to 305.'}));
def(18, ch('A water-hole with a dead Ogre in it.', ['Drink the water', 301], ['Resist the temptation', 63]));
def(19, ch('"If you have something made of silver, we will be able to attract a Pegasus."', ['You have a silver object', 328, 'silver'], ['You have no silver', 206, '!silver']));
def(20, fight(foe('Cave-Man', 8, 8), {win:141, flee:{to:365, after:2, say:'You run along the tunnel after Redswift and Stubb.'}}));
def(21, lk(1, 'the magic ring'), flag('ringCold', 1), ch('What next?', ['Put on the silver ring', 159, '!f:ringSilver'], ['Put on the copper ring', 130, '!f:ringCopper'], ['Walk through to the next tunnel', 338]));
def(22, to(136));
def(23, ch('The Snow Witch\'s game of Discs.', ['You have small metal discs', 113, 'disc'], ['You have no discs', 40, '!disc']));
def(24, st(3, 'the warming potion'), fn('cureFrost'), to(56));
def(25, luck([to(163)], [to(109)], 'Test your Luck: the avalanche'));
def(26, luck([to(9)], [to(227)], 'Test your Luck: the Dark Elf\'s arrow'));
def(27, lk(-1, 'the herbalist fled with your gold'), to(205));
def(28, to(166));
def(29, to(106));
def(30, sk(-1, 'the Death Spell'), st(-1, 'the Death Spell'), ch('Which way to the Healer?', ['Follow the river east into the hills', 46], ['Cross the rope bridge and walk south along the hills', 385]));
def(31, luck([to(295)], [to(143)], 'Test your Luck: will they believe you?'));
def(32, to(278));
def(33, fn('luck33'));
def(34, iff('sk>10', [to(4)], [to(123)]));
def(35, end('dead', 'Your arm plunges the dagger into your own chest.'));
def(36, ch('The fur trapper\'s hut.', ['Warm up the cold stew', 118], ['Leave the hut and continue', 192]));
def(37, fight(foe('Night Stalker', 11, 8), {skMod:-2, win:306, note:'Fighting in the dark: −2 to your Attack Strength.'}));
def(38, ch('"Only the Healer can save us now."', ['You drank the Dark Elf\'s Potion of Health', 30, 'f:health'], ['You did not drink it', 367, '!f:health']));
def(39, luck([to(240)], [to(386)], 'Test your Luck: the second Goblin\'s dagger'));
def(40, to(244));
def(41, to(212));
def(42, fn('losePack'), lk(-2, 'losing your backpack'), luck([to(201)], [to(280)], 'Test your Luck: the current'));
def(43, item(I.dagger, I.dagger, I.fish, I.candle), gold(2, 'the Goblins'), ch('Which way?', ['Continue down the tunnel', 88], ['Go back to the fork and take the left branch', 29]));
def(44, end('dead', 'The energy bolt is too much for you.'));
def(45, ch('Three ornate rings and a cracked bottle.', ['Try on one of the rings', 65], ['Walk through to the next tunnel', 338]));
def(46, st(-1, 'the Death Spell'), ch('A thick vine runs down a hollow tree stump.', ['Pull the vine', 312], ['Climb down the vine', 394], ['Keep walking up the river valley', 119]));
def(47, to(337));
def(48, ch('The orb grows warm.', ['Keep hold of it', 275], ['Place it gently on the floor', 117], ['Throw it down the tunnel', 318]));
def(49, ch('The knob is beyond your reach.', ['Throw a dagger at it', 234, 'has:' + I.dagger], ['You have no dagger', 393, '!has:' + I.dagger]));
def(50, fight(foe('Wild Hill Man', 6, 5), {win:320, flee:{to:364, after:2, say:'You run back across the rocks.'}}));
def(51, sk(-1, 'the energy bolt'), st(-4, 'the energy bolt'), to(336));
def(52, drop(I.horn), to(297));
def(53, ch('Nobody replies.', ['Enter the cave', 246], ['Go back down into the gorge', 355]));
def(54, fn('skRoll', {y:91, n:78, q:'Walk the log: roll two dice against your Skill'}));
def(55, st(-2, 'the wild dagger'), luck([to(6)], [to(236)], 'Test your Luck: can your friends trap the dagger?'));
def(56, to(395));
def(57, lk(-2, 'the Dwarf\'s curse'), to(125));
def(58, to(278));
def(59, ch('The Crystal Warrior: edged weapons will not harm it.', ['Fight it with your war-hammer', [fight(foe('Crystal Warrior', 11, 13), {win:148})], 'has:' + I.hammer], ['You have no war-hammer', 2, '!has:' + I.hammer]));
def(60, fn('skRoll', {y:8, n:116, q:'Resist her gaze: roll two dice against your Skill'}));
def(61, ch('Stubb points to a glowing orb on the floor. "Leave it," says Redswift.', ['Pick up the orb', 48], ['Keep on walking', 166]));
def(62, fight(foe('Zombie', 6, 6), {win:200, flee:{to:150, after:2, say:'You run back to the junction and straight on.'}}));
def(63, st(-1, 'your thirst'), to(96));
def(64, end('dead', 'The avalanche buries you deep under the snow.'));
def(65, ch('Which ring will you put on?', ['The gold ring', 21, '!f:ringCold'], ['The silver ring', 159, '!f:ringSilver'], ['The copper ring', 130, '!f:ringCopper']));
def(66, luck([to(294)], [to(160)], 'Test your Luck: the Air Elemental\'s debris'));
def(67, to(25));
def(68, to(19));
def(69, to(348));
def(70, lk(-1, 'the Elf\'s torment'), to(241));
def(71, ch('"A jar of my special mixed herbs, a bargain at only 50 Gold Pieces."', ['Pay him 50 Gold Pieces', [{t:'pay', n:50}, to(149)], 'gold>=50'], ['Threaten him', 390]));
def(72, flag('genie', 1), note('The Genie will make you invisible once, if you call on him.'), ch('Which way?', ['The tunnel to your left', 266], ['The tunnel with the skull mouth', 288], ['The tunnel to your right', 49]));
def(73, lk(-1, 'the short straw'), st(-4, 'the Asp\'s fangs'), sk(-1, 'the Asp\'s poison'), to(20));
def(74, item(I.flute), fn('cave74', {done:'flute'}));
def(75, {t:'stD', d:'1d6', q:'Roll one die: the Mask of Life'}, to(258));
def(76, iff('!shield', [ch('Take the Centaur leader\'s shield? (+1 Skill)', ['Take it', [item(I.shield), sk(1, 'the shield', {over:0})]], ['Leave it'])]), ch('What now?', ['Try on the Centaur\'s helmet', 362], ['Set off for Stonebridge', 278]));
def(77, ch('Are you carrying a spear?', ['Yes', 391, 'has:' + I.spear], ['No', 378, '!has:' + I.spear]));
def(78, end('dead', 'You fall from the log into the deep pit.'));
def(79, st(-4, 'the acid'), to(383));
def(80, st(4, 'the Minstrel\'s song'), to(111));
def(81, to(363));
def(82, luck([to(201)], [to(280)], 'Test your Luck: the current'));
def(83, ch('A mindless Zombie at the door.', ['Attack him', 62], ['Run back to the junction and head straight on', 150]));
def(84, iff('st<=10', [to(44)], [to(51)]));
def(85, st(-1, 'the climb'), fn('ashRoll', {y:175, n:238}));
def(86, lk(-2, 'your predicament'), ch('The Goblins herd you down the tunnel.', ['Fight them with your bare hands', 39], ['Try to run away', 102]));
def(87, sk(-1, 'the black footprints'), st(-3, 'the black footprints'), to(207));
def(88, ch('A sword and a spear frozen in two pools.', ['Draw out the sword', 237], ['Pull out the spear', 250], ['Walk through into the tunnel opposite', 221]));
def(89, luck([to(331)], [to(103)], 'Test your Luck'));
def(90, to(104));
def(91, ch('"If you have a dragon\'s egg, I can make you a relaxing concoction."', ['Give him the dragon\'s egg', 359, 'has:' + I.egg], ['You have no dragon\'s egg', 271, '!has:' + I.egg]));
def(92, ch('A sleeping Barbarian.', ['You are wearing elfin boots', 128, 'f:boots'], ['You are wearing ordinary boots', 374, '!f:boots']));
def(93, fight(foe('Frost Giant', 10, 10), {win:182, flee:{to:338, after:2, say:'You run out of his lair into the next tunnel.'}}));
def(94, to(11));
def(95, ch('"You can have this stale cake if you wish."', ['Take the cake and leave', 290], ['Attack the Snow Witch\'s servants', 187]));
def(96, st(1, 'Morri\'s water-bottle'), to(110));
def(97, ch('A jade frog talisman on a golden chain.', ['Put the chain around your neck', 327], ['Leave it', [fn('cave74', {done:'book'})]]));
def(98, ch('What now?', ['Stand up and run on', 262], ['Smash the globe with your sword', 244]));
def(99, st(-2, 'the Illusionist\'s dagger'), to(279));
def(100, st(-1, 'the Death Spell'), luck([to(273)], [to(181)], 'Test your Luck: the Hill Trolls cut the bridge'));
def(101, flag('red', 1), item(I.discSq), ch('What now?', ['Look inside the grey pot', 344, '!f:grey'], ['Leave by the opposite door', 176]));
def(102, fn('goblinDaggers'));
def(103, ch('"Why are you not wearing your obedience collar?"', ['Say you are having it widened', 70], ['Attack the Elf', 382]));
def(104, ch('A boatman asleep on his raft.', ['Offer him 10 Gold Pieces', [{t:'pay', n:10}, to(315)], 'gold>=10'], ['Walk on', 131]));
def(105, to(252));
def(106, ch('A crude kitchen.', ['Enter the kitchen', 95], ['Creep past the entrance', 267]));
def(107, to(207));
def(108, fight(foe('Ice Demon', 9, 11), {postRound:'gas', win:184, note:'Each round, roll for its freezing gas: 1–3 costs you 1 Stamina.'}));
def(109, fn('skRoll', {y:81, n:371, q:'Run for the outcrop: roll two dice against your Skill'}));
def(110, luck([to(399)], [to(251)], 'Test your Luck: the night watch'));
def(111, ch('Ten worshippers kneel before an ice demon.', ['Pretend to be a worshipper and walk in boldly', 300], ['Creep cautiously into the cavern', 283]));
def(112, ch('The Frost Giant.', ['Use your sling', 373, 'has:' + I.sling], ['Fight him with your sword', 292]));
def(113, ch('Which disc will you conceal?', ['The square disc', 15, 'has:' + I.discSq], ['The circular disc', 152, 'has:' + I.discCi], ['The star disc', 392, 'has:' + I.discSt]));
def(114, to(4));
def(115, ch('An Elf carving arrow shafts.', ['Ask him where the Healer lives', 100], ['Attack him', 397]));
def(116, end('dead', 'You bare your neck to the Snow Witch: you will be her servant forever.'));
def(117, to(166));
def(118, st(3, 'the stew'), to(192));
def(119, ch('A footpath into the trees.', ['Walk up the footpath', 168], ['Go on up the valley', 205]));
def(120, lk(1, 'the grille rises'), to(59));
def(121, end('dead', 'You will be the Snow Witch\'s servant forever in the world of the undead.'));
def(122, sk(-1, 'the energy bolt'), st(-4, 'the energy bolt'), to(322));
def(123, fn('skRoll', {y:114, n:134, q:'Resist her gaze: roll two dice against your Skill'}));
def(124, iff('gold>=400', [to(381)], [to(82)]));
def(125, ch('The ugly robed man with the prism orders you back.', ['Say you have come to play your magic flute for the Snow Witch', 299, 'has:' + I.flute], ['Attack him with your sword', 156]));
def(126, sk(-2, 'the Brain Slayer'), st(-6, 'the Brain Slayer'), to(213));
def(127, st(-2, 'the dagger in your sword arm'), sk(-1, 'the dagger in your sword arm'), luck([to(232)], [to(361)], 'Test your Luck: the three images'));
def(128, to(319));
def(129, end('dead', 'The blow to your head is more than you can withstand.'));
def(130, lk(1, 'the magic ring'), flag('ringCopper', 1), flag('warrior', 1), ch('What next?', ['Put on the gold ring', 21, '!f:ringCold'], ['Put on the silver ring', 159, '!f:ringSilver'], ['Walk through to the next tunnel', 338]));
def(131, ch('A small boat tied to a tree.', ['Take the boat and row across', 26], ['Wait for its owner', 289]));
def(132, drop(I.dagger), ch('The dagger misses the knob.', ['Throw another dagger', 16, 'has:' + I.dagger], ['You have no other dagger', 393, '!has:' + I.dagger]));
def(133, ch('A hunched figure with a light comes towards you.', ['See who it is', 37], ['Run out of the cave', 355]));
def(134, end('dead', 'You will be the Snow Witch\'s servant forever in the world of the undead.'));
def(135, flag('deathSpell', 1), ch('Water drips from the stalactites.', ['You have a shield', 230, 'has:' + I.shield], ['You have no shield', 79, '!has:' + I.shield]));
def(136, to(106));
def(137, ch('A T-junction; cries for help to the left.', ['Turn left', 311], ['Turn right', 125]));
def(138, end('dead', 'The Snow Witch calls "Star!" and her energy bolt kills you.'));
def(139, to(297));
def(140, st(-4, 'the Goblins\' daggers'), sk(-1, 'the Goblins\' daggers'), to(29));
def(141, item(I.discSt), to(365));
def(142, st(-1, 'your ordeal in the river'), to(85));
def(143, fight(foe('Ice Demon', 9, 11), {postRound:'gas', win:184, note:'Each round, roll for its freezing gas: 1–3 costs you 1 Stamina.'}));
def(144, ch('"Have you just returned from a treasure hunt?"', ['Say that you have', 272], ['Say you were attacked by Dark Elves and carry only their helmets and broken weapons', 233]));
def(145, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 4)], {win:347}));
def(146, to(400));
def(147, lk(1, 'the spell against Air Elementals'), flag('airSpell', 1), note('You know the words "Gul Sang Abi Daar".'), ch('What next?', ['Look inside the red pot', 101, '!f:red'], ['Leave by the door opposite', 176]));
def(148, ch('A T-junction.', ['Go left', 150], ['Go right', 368]));
def(149, flag('herbs', 1), to(209));
def(150, ch('A white rat grows and changes shape.', ['Use your ground minotaur horn', 52, 'has:' + I.horn], ['You have no minotaur horn', 223, '!has:' + I.horn]));
def(151, st(-2, 'the water you breathe in'), ch('You are dragged under.', ['Keep your backpack on', 360], ['Take it off', 42]));
def(152, ch('The rules change: she now wins a draw. Which disc now?', ['The square disc', 270, 'has:' + I.discSq], ['The circular disc', 291, 'has:' + I.discCi], ['The star disc', 138, 'has:' + I.discSt]));
def(153, end('fail', 'You are trapped inside the mountain tunnels.'));
def(154, ch('The Banshee howls in front of you.', ['You drank the dragon\'s egg concoction', 5, 'f:egg'], ['You did not drink it', 185, '!f:egg']));
def(155, iff('f:broken', [ch('Take a sword from the Goblins? (+1 Skill)', ['Take one', [fn('newSword')]], ['Leave them'])]), to(166));
def(156, ch('Three images of him raise their daggers. Which will you strike?', ['The man to your left', 99], ['The man in the middle', 307], ['The man to your right', 232]));
def(157, to(378));
def(158, sk(1, 'the Potion of Health'), st(4, 'the Potion of Health'), lk(1, 'the Potion of Health'), flag('health', 1), to(173));
def(159, flag('ringSilver', 1), {t:'roll', d:'1d6', k:'r159', q:'Roll one die: Skill drained'}, fn('drain159'), ch('You crush the cursed ring.', ['Put on the gold ring', 21, '!f:ringCold'], ['Put on the copper ring', 130, '!f:ringCopper'], ['Walk through to the next tunnel', 338]));
def(160, sk(-1, 'the Elemental'), st(-4, 'the Elemental'), fn('breakEggs'), to(372));
def(161, st(-2, 'the Death Spell'), ch('The end of the gorge.', ['Walk east over the edge of the gorge', 302], ['Walk back down the gorge', 269]));
def(162, to(50));
def(163, to(363));
def(164, fn('newSword'), to(38));
def(165, lk(1, 'the key turns'), to(59));
def(166, to(259));
def(167, st(-4, 'the Rattlesnake'), to(252));
def(168, ch('An old man asleep in a hut full of herbs.', ['Enter the hut', 341], ['Go back down to the valley', 205]));
def(169, ch('A trapper\'s hut, and deep footprints up the mountain.', ['Enter the hut', 36], ['Follow the footprints', 190]));
def(170, ch('A dark cave entrance, and you have no lantern.', ['Shout in case the Healer lives there', 53], ['Just enter the cave', 246]));
def(171, fn('treasure171'));
def(172, luck([to(284)], [end('dead', 'You plunge to your death down the side of Firetop Mountain.')], 'Test your Luck: the rock comes away'));
def(173, st(4, 'the stew'), to(278));
def(174, to(169));
def(175, to(252));
def(176, ch('A dagger is stuck in the door.', ['Pull the dagger out', 55], ['Open the door', 285]));
def(177, to(137));
def(178, ch('You hit your head on a rock.', ['You are wearing a helmet', 324, 'f:helmet'], ['You are not', 129, '!f:helmet']));
def(179, ch('The Gnome runs for help.', ['Search the cupboards', 194], ['Leave at once, turning left', 198]));
def(180, ch('Four Centaurs block your way.', ['Offer to pay them to take you to Stonebridge', 329], ['Talk briefly and be on your way', 144]));
def(181, luck([to(142)], [to(277)], 'Test your Luck: the bridge collapses'));
def(182, ch('Three ornate rings and a cracked bottle.', ['Try on one of the rings', 65], ['Walk through to the next tunnel', 338]));
def(183, ch('A whirlwind comes down the tunnel.', ['Speak the words "Gul Sang Abi Daar"', 253, 'f:airSpell'], ['The words mean nothing to you', 66, '!f:airSpell']));
def(184, lk(1, 'the Ice Demon destroyed'), to(137));
def(185, fight(foe('Banshee', 12, 12), {preRoll:'fear185', win:19, note:'Before each Attack Round roll two dice against your Skill: if you fail, you lose that round.'}));
def(186, sk(-1, 'the energy bolt'), st(-4, 'the energy bolt'), to(98));
def(187, fight(foe('Neanderthal', 7, 8), {win:179}));
def(188, fight(foe('Goblin', 5, 4), {skMod:-3, win:366, note:'Bare-handed: −3 to your Attack Strength.'}));
def(189, fight(foe('Brain Slayer', 10, 10), {win:309}));
def(190, st(-1, 'the thin air'), to(77));
def(191, end('dead', 'You fall among the Flesh Grubs.'));
def(192, ch('Weapons under the bed.', ['Take a couple of them', 255], ['Leave without them', 263]));
def(193, to(336));
def(194, fn('cave74', {done:''}));
def(195, drop(I.spear), fight(foe('Yeti', 11, 12), {win:67}));
def(196, to(20));
def(197, {t:'stD', d:'1d6', q:'Roll one die: your fall'}, to(212));
def(198, ch('Ten worshippers before an ice effigy.', ['You are wearing a cloak', 384, 'f:cloak'], ['You are not', 260, '!f:cloak']));
def(199, to(13));
def(200, fn('store200'));
def(201, iff('has:' + I.shield, [drop(I.shield), sk(-1, 'letting the shield go')]), st(-2, 'exhaustion'), to(50));
def(202, to(337));
def(203, to(20));
def(204, flag('cloak', 1), item(I.cloak), to(136));
def(205, ch('A fire on the far bank, and stepping-stones.', ['Cross by the rocks', 268], ['Keep walking up the valley', 115]));
def(206, fight(foe('Hobgoblin', 6, 7), {win:172}));
def(207, item(I.discCi), to(259));
def(208, to(241));
def(209, st(-3, 'the wasted hour'), ch('The man was a sham.', ['Go back to the herbalist\'s hut', 27], ['Continue up the river valley', 205]));
def(210, ch('Only a stake through the heart can kill a Vampire.', ['Use your carved rune stick', 34, 'has:' + I.stick], ['You have no rune stick', 10, '!has:' + I.stick]));
def(211, luck([to(218)], [to(296)], 'Test your Luck: the three Hill Trolls'));
def(212, fight([foe('First Snow Wolf', 8, 7), foe('Second Snow Wolf', 7, 7)], {win:202}));
def(213, ch('Two clay pots and a door.', ['Open the door', 176], ['Look inside the red pot', 101, '!f:red'], ['Look inside the grey pot', 344, '!f:grey']));
def(214, to(323));
def(215, ch('A brass bowl of yellow liquid on an ice plinth.', ['Drink some', 24], ['Walk back out without drinking', 56]));
def(216, fn('skRoll', {y:282, n:375, q:'Aim your sling at the globe: two dice against your Skill'}));
def(217, ch('In your dream, a bird tries to fly out of a circle of flames. What is it?', ['A Phoenix', 146], ['A Griffin', 228]));
def(218, to(38));
def(219, fight(foe('Yeti', 10, 9), {win:67}));
def(220, fn('sneeze'));
def(221, ch('Music from a cave behind an animal skin.', ['Throw back the skin and enter', 303], ['Keep walking along the tunnel', 111]));
def(222, {t:'stD', d:'1d6', q:'Roll one die: the Flesh Grubs'}, to(242));
def(223, ch('The rat becomes an ancient White Dragon.', ['You are wearing the copper ring', 313, 'f:ringCopper'], ['Fight it', [fight(foe('White Dragon', 12, 14), {postRound:'breath', win:139, note:'Each round roll for its freezing breath: 1 or 2 costs 2 Stamina, unless you wear the gold ring.'})]]));
def(224, fn('skRoll', {y:147, n:396, q:'Read before it fades: two dice against your Skill'}));
def(225, sk(-3, 'frostbite'), fn('frost', {n:3}), st(-4, 'the blizzard'), to(174));
def(226, to(137));
def(227, st(-2, 'the arrow in your shoulder'), luck([to(32)], [to(239)], 'Test your Luck: another arrow'));
def(228, end('dead', 'You never wake: the Death Spell takes you.'));
def(229, st(-2, 'the blizzard'), ch('The blizzard drains your energy.', ['Walk on through it', 387], ['Dig a shelter in the snow', 281]));
def(230, to(339));
def(231, st(-1, 'the climb'), ch('A cave half-way up the gorge.', ['Climb up to the cave', 170], ['Keep walking up the gorge', 377]));
def(232, ch('He stands up, his wound healed.', ['Thrust your sword at him again', 261], ['Try to smash his prism', 72]));
def(233, to(278));
def(234, luck([to(120)], [to(132)], 'Test your Luck: the dagger at the knob'));
def(235, fight(foe('Sentinel', 9, 9), {win:171}));
def(236, sk(-1, 'the dagger in your side'), st(-4, 'the dagger in your side'), luck([to(6)], [to(35)], 'Test your Luck: can your friends trap the dagger?'));
def(237, fn('newSword', {n:'Sword of Speed'}), ch('What next?', ['Rummage through the Orc\'s backpack', 354], ['Walk through to the tunnel opposite', 221]));
def(238, fight(foe('Death Hawk', 4, 5), {rounds:2, after:105, win:105, note:'Survive two Attack Rounds.'}));
def(239, st(-2, 'the arrow in your thigh'), to(278));
def(240, fight(foe('Goblin', 5, 5), {skMod:-3, win:43, note:'Bare-handed: −3 to your Attack Strength.'}));
def(241, ch('The tunnel forks; feet run down the right branch.', ['Run down the left branch', 321], ['Face whoever is coming down the right', 145]));
def(242, to(119));
def(243, to(338));
def(244, end('dead', 'The globe\'s white light traps your blade and you never wake.'));
def(245, lk(1, 'both daggers miss'), to(29));
def(246, luck([to(133)], [to(178)], 'Test your Luck: you stumble in the dark'));
def(247, lk(1, 'the key in the loaf'), item(I.key), to(221));
def(248, luck([to(28)], [to(332)], 'Test your Luck: will the Goblins find you?'));
def(249, fn('spear249'));
def(250, sk(-1, 'the horrific images'), ch('What next?', ['Rummage through the Orc\'s backpack', 354], ['Walk through to the tunnel opposite', 221]));
def(251, fight(foe('Werewolf', 8, 10), {win:199}));
def(252, ch('A rope-ladder up to a tree-house.', ['Climb up to the tree-house', 398], ['Continue up the gorge', 92]));
def(253, item(I.shield), sk(1, 'the shield'), to(135));
def(254, ch('Two Goblins hold the rope down into the pit.', ['Climb up', 276], ['Pull hard on the rope', 314]));
def(255, item(I.hammer, I.spear), to(263));
def(256, fight(foe('Bird-man', 12, 8), {win:18}));
def(257, sk(-1, 'the avalanche'), to(363));
def(258, ch('"Do you have a candle?"', ['You have a candle and tinder-box', 54, ['has:' + I.candle, 'has:' + I.tinder]], ['You do not', 343, '!light']));
def(259, fn('lots259'));
def(260, to(370));
def(261, lk(-1, 'your shattered sword'), sk(-1, 'your shattered sword'), flag('broken', 1), to(72));
def(262, fight([foe('Dwarf Zombie', 8, 9), foe('Elf Zombie', 9, 9)], {mode:'all', win:23, note:'Both attack you each round; choose which one you fight.'}));
def(263, to(190));
def(264, flag('cloak', 1), item(I.cloak), to(136));
def(265, to(20));
def(266, to(323));
def(267, to(198));
def(268, fn('rocks268'));
def(269, to(75));
def(270, end('dead', 'The Snow Witch calls "Star!" and her energy bolt kills you.'));
def(271, to(154));
def(272, fight(foe('Centaur', 10, 10), {win:76}));
def(273, to(85));
def(274, ch('"Only the obedience collar makes me serve her."', ['Insist you wish to join the Snow Witch', 22], ['Tell him you intend to slay her', 264]));
def(275, st(3, 'the orb\'s warmth'), lk(1, 'the orb'), to(166));
def(276, ch('The Goblins herd you down the tunnel.', ['Fight them with your bare hands', 39], ['Try to run away', 102]));
def(277, end('dead', 'You are swept away down the white-water rapids.'));
def(278, ch('"Pay me 2 Gold Pieces and you won\'t regret it."', ['Pay the old man', [{t:'pay', n:2}, to(69)], 'gold>=2'], ['Ignore him and continue south', 348]));
def(279, luck([to(232)], [to(127)], 'Test your Luck: swipe across all the images'));
def(280, iff('has:' + I.shield, [drop(I.shield), sk(-1, 'losing the shield')]), st(-4, 'exhaustion'), to(50));
def(281, fn('igloo'), to(169));
def(282, luck([to(193)], [to(84)], 'Test your Luck: the bolt from the globe'));
def(283, to(370));
def(284, to(217));
def(285, fn('share285'), ch('A T-junction.', ['Go left', 298], ['Go right', 135]));
def(286, item(I.arrows), ch('An armband engraved "Strength is Power".', ['Wear the armband', 293], ['Pocket it and walk on up the gorge', [item(I.armband), to(319)]]));
def(287, iff('st<=10', [to(151)], [to(82)]));
def(288, ch('A Frost Giant lifts a chest onto a shelf.', ['Run through his lair to the tunnel opposite', 243], ['Attack him', 112]));
def(289, st(2, 'sleep'), ch('A glass phial of green liquid.', ['Drink it', 158], ['Pour it on the ground', 173]));
def(290, st(1, 'the stale cake'), to(198));
def(291, luck([to(3)], [to(358)], 'Test your Luck: the roof caves in'));
def(292, luck([to(93)], [to(357)], 'Test your Luck: the flying chest'));
def(293, sk(1, 'the charmed armband'), to(319));
def(294, st(-2, 'the Elemental'), to(372));
def(295, to(137));
def(296, fight([foe('First Hill Troll', 8, 9), foe('Second Hill Troll', 9, 9)], {mode:'all', win:164, note:'Both attack you each round; choose which one you fight.'}));
def(297, ch('The Snow Witch is a vampire!', ['You have garlic', 210, 'has:' + I.garlic], ['You have no garlic', 60, '!has:' + I.garlic]));
def(298, ch('An ornate shield on the end wall.', ['Take the shield', 183], ['Turn back past the last junction', 135]));
def(299, ch('He points down the left-hand tunnel.', ['Walk into the tunnel', 214], ['Attack him', 156]));
def(300, luck([to(295)], [to(370)], 'Test your Luck: walking boldly through'));
def(301, st(-4, 'the poisoned water'), to(96));
def(302, end('dead', 'The Death Spell runs its fatal course.'));
def(303, ch('A Minstrel playing his lute.', ['Attack him with your sword', 316], ['Ask him about his music', 80], ['Nod politely and leave', 111]));
def(304, iff('st<=10', [to(44)], [to(186)]));
def(305, ch('The wounded Mountain Elf calls for mercy.', ['Slay him', 351], ['Spare his life', 204]));
def(306, to(355));
def(307, st(-2, 'the Illusionist\'s dagger'), to(279));
def(308, sk(-1, 'frostbite'), fn('frost', {n:1}), st(-3, 'the blizzard'), to(174));
def(309, ch('Two clay pots and a door.', ['Open the door', 176], ['Look inside the red pot', 101, '!f:red'], ['Look inside the grey pot', 344, '!f:grey']));
def(310, fight(foe('Mammoth', 10, 11), {win:47}));
def(311, ch('A Dwarf trapped in a pit begs for your help.', ['Help him out', 376], ['Ignore him and walk back to the junction', 57]));
def(312, lk(1, 'the Grub is off your hand'), to(119));
def(313, fn('warrior313'));
def(314, luck([to(188)], [to(86)], 'Test your Luck: pulling the Goblins down'));
def(315, ch('Dust rises in the distance.', ['Wait and see who comes', 180], ['Lie down in the scrub to hide', 58]));
def(316, end('dead', 'The Minstrel fits an obedience collar round your neck.'));
def(317, st(3, 'the rose'), fn('cave74', {done:'rose'}));
def(318, {t:'stD', d:'2d6', q:'Roll two dice: the blast of the orb'}, to(248));
def(319, ch('A carved bird\'s head surrounded by flames, and steps to a cave.', ['Enter the cave', 75], ['Keep walking up the gorge', 161]));
def(320, st(4, 'the roast duck'), ch('What now?', ['Go back across the river over the rocks', 364], ['Follow the goat path up the hill', 231]));
def(321, {t:'stD', d:'1d6', q:'Roll one die: the fall into the ice pit'}, flag('sword_lost', 1), to(254));
def(322, ch('What now?', ['Use the sling again', 216, 'has:' + I.sling], ['Smash the globe with your sword', 244], ['Try to escape', 262]));
def(323, ch('An iron door.', ['Use your key', 165, 'has:' + I.key], ['You have no key', 393, '!has:' + I.key]));
def(324, ch('A hunched figure with a light comes towards you.', ['See who it is', 37], ['Run out of the cave', 355]));
def(325, to(241));
def(326, to(87));
def(327, item(I.amulet), sk(2, 'the Amulet of Courage', {init:1}), fn('cave74', {done:'book'}));
def(328, to(217));
def(329, to(272));
def(330, st(-2, 'the dagger in your shoulder'), to(29));
def(331, to(241));
def(332, fight(foe('Goblin', 6, 6), {skMod:-3, win:155, note:'Your burns: −3 to your Skill in this fight.'}));
def(333, fn('skRoll', {y:68, n:185, add:2, q:'Two dice + 2 against your Skill'}));
def(334, st(-1, 'wasted time'), to(205));
def(335, luck([to(41)], [to(389)], 'Test your Luck: the narrow ice bridge'));
def(336, to(262));
def(337, ch('A blizzard is starting.', ['Dig a shelter in the snow', 281], ['Press on', 229]));
def(338, to(59));
def(339, ch('The Spirit of the Snow Witch in her globe.', ['Smash the globe with your sword', 244], ['Fire an iron ball from your sling', 216, 'has:' + I.sling], ['Run through the cavern into the opposite tunnel', 304]));
def(340, fn('odd340'));
def(341, ch('He opens one eye.', ['Ask if he is the Healer', 71], ['Tell him you are lost', 334]));
def(342, item(I.candle, I.tinder), to(92));
def(343, fn('skRoll', {y:91, n:78, add:2, q:'Cross the log in the dark: two dice + 2 against your Skill'}));
def(344, flag('grey', 1), ch('An old scroll with an unbroken seal.', ['Break the seal and read it', 224], ['Look inside the red pot', 101, '!f:red'], ['Leave by the door opposite', 176]));
def(345, item(I.stick), fn('cave74', {done:'stick'}));
def(346, st(4, 'the herbalist\'s pills'), to(205));
def(347, item(I.dagger, I.dagger, I.fish, I.candle), gold(2, 'the Goblins'), to(106));
def(348, luck([to(256)], [to(369)], 'Test your Luck: the Bird-men'));
def(349, st(-1, 'your twisted ankle'), to(212));
def(350, to(252));
def(351, fight(foe('Mountain Elf', 6, 2), {win:325}));
def(352, to(292));
def(353, fn('lots353'));
def(354, ch('Sandals, a stuffed rat and a mouldy loaf.', ['Eat the loaf', 247], ['Leave through the tunnel opposite', 221]));
def(355, st(-1, 'the Death Spell'), to(377));
def(356, st(-4, 'the poisoned needle'), fn('cave74', {done:'book', book:1}));
def(357, st(-2, 'the flying chest'), fight(foe('Frost Giant', 10, 10), {skMod:-2, win:45, flee:{to:338, after:2, say:'You run out of his lair.'}, note:'Winded: −2 to your Attack Strength.'}));
def(358, st(-4, 'the falling ice'), to(90));
def(359, drop(I.egg), flag('egg', 1), to(154));
def(360, end('dead', 'The weight of the gold keeps you under.'));
def(361, lk(-1, 'your bad luck'), to(127));
def(362, sk(1, 'the horned helmet'), flag('helmet', 1), item(I.helmet), to(278));
def(363, ch('A long ice tunnel to a T-junction.', ['Turn left', 395], ['Turn right', 215]));
def(364, st(-1, 'the Death Spell'), to(115));
def(365, ch('The Brain Slayer holds Redswift and Stubb.', ['You wear an Amulet of Courage', 189, 'has:' + I.amulet], ['You do not', 126, '!has:' + I.amulet]));
def(366, item(I.fish, I.candle, I.dagger), gold(2, 'the Goblins'), unflag('sword_lost'), ch('Which way?', ['Continue down the tunnel', 88], ['Go back to the fork and take the left branch', 29]));
def(367, end('dead', 'The Snow Witch has had her revenge.'));
def(368, ch('A locked door; feet shuffle inside.', ['Knock on the door', 83], ['Return to the junction and head straight on', 150]));
def(369, st(-2, 'the Bird-man\'s claws'), fight(foe('Bird-man', 12, 8), {win:18}));
def(370, ch('"Why did you not stop to sing the praises of The Frozen One?"', ['Say you must play your magic flute for the Snow Witch', 31, 'has:' + I.flute], ['Fight them', 143], ['Run for the tunnel', 33]));
def(371, luck([to(257)], [to(64)], 'Test your Luck: swept down the mountain'));
def(372, item(I.shield), sk(1, 'the shield'), to(135));
def(373, fn('skRoll', {y:12, n:352, q:'Sling at the Frost Giant: two dice against your Skill'}));
def(374, fight(foe('Barbarian', 9, 8), {win:286}));
def(375, lk(-1, 'the iron ball misses'), iff('st<=10', [to(44)], [to(122)]));
def(376, item(I.sling), note('The Dwarf warns you: "Beware the White Rat."'), to(125));
def(377, luck([to(350)], [to(167)], 'Test your Luck: the Rattlesnake'));
def(378, fight(foe('Yeti', 11, 12), {win:67}));
def(379, lk(1, 'the elfin boots'), flag('boots', 1), item(I.boots), to(20));
def(380, end('dead', 'You will be the Snow Witch\'s servant forever in the world of the undead.'));
def(381, ch('The gold drags you under.', ['Take off your backpack', 42], ['Keep it on and struggle to breathe', 287]));
def(382, fight(foe('Mountain Elf', 6, 6), {win:208}));
def(383, lk(-1, 'demoralized'), to(339));
def(384, luck([to(295)], [to(370)], 'Test your Luck: in the Elf\'s cloak'));
def(385, st(-1, 'the Death Spell'), ch('A cave half-way up the gorge.', ['Climb up to the cave', 170], ['Keep walking up the gorge', 377]));
def(386, st(-2, 'the gash in your side'), fight(foe('Goblin', 5, 5), {skMod:-3, win:43, note:'Bare-handed: −3 to your Attack Strength.'}));
def(387, luck([to(308)], [to(225)], 'Test your Luck: frostbite'));
def(388, ch('White and black footprints painted down the tunnel.', ['Walk on the white footprints', 11], ['Walk on the black footprints', 87], ['Walk between them', 220]));
def(389, luck([to(349)], [to(197)], 'Test your Luck: you slip over the edge'));
def(390, ch('He hands you three green pills.', ['Swallow the pills', 346], ['Go back down to the valley', 205]));
def(391, iff('f:frostArm', [to(195)], [to(249)]));
def(392, end('dead', 'The Snow Witch calls "Circle!" and her energy bolt kills you.'));
def(393, end('fail', 'You are trapped inside the mountain tunnels.'));
def(394, iff('st<=6', [to(191)], [to(222)]));
def(395, ch('A Mountain Elf in a white cloak.', ['Nod and walk by nonchalantly', 89], ['Say you have come to join the Snow Witch\'s followers', 274], ['Attack him', 17]));
def(396, lk(-1, 'the fading writing'), ch('What now?', ['Look inside the red pot', 101, '!f:red'], ['Leave by the door opposite', 176]));
def(397, end('dead', 'The Elf\'s arrow pierces your heart.'));
def(398, fight(foe('Man-Orc', 8, 6), {win:342}));
def(399, to(13));
def(400, end('win', 'The Death Spell is broken and the Snow Witch\'s spirit is gone.'));
const PG0 = 12, PGN = 122;
const PG = [12, 14, 14, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 28, 28, 29, 29, 30, 30, 30, 30, 30, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 35, 35, 35, 35, 36, 36, 36, 37, 37, 38, 38, 38, 39, 40, 40, 40, 40, 41, 41, 41, 42, 43, 43, 43, 43, 44, 44, 44, 45, 45, 46, 46, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 50, 50, 50, 50, 50, 51, 51, 52, 52, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 56, 56, 56, 57, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 59, 59, 59, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 62, 62, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 68, 68, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 81, 82, 82, 82, 83, 83, 83, 83, 83, 84, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 95, 95, 95, 95, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 106, 106, 106, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 113, 113, 113, 113, 114, 114, 114, 114, 114, 114, 115, 115, 115, 116, 116, 116, 116, 116, 117, 117, 117, 117, 118, 118, 118];
const PE = [12, 14, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 28, 28, 29, 29, 30, 30, 30, 30, 30, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 35, 35, 35, 35, 36, 36, 36, 37, 37, 38, 38, 38, 39, 40, 40, 40, 40, 41, 41, 41, 42, 43, 43, 43, 43, 44, 44, 44, 45, 45, 46, 46, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 50, 50, 50, 50, 50, 51, 51, 52, 52, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 56, 56, 56, 57, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 59, 59, 59, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 62, 62, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 68, 68, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 81, 82, 82, 82, 83, 83, 83, 83, 83, 84, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 95, 95, 95, 95, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 106, 106, 106, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 113, 113, 113, 113, 114, 114, 114, 114, 114, 114, 115, 115, 115, 116, 116, 116, 116, 116, 117, 117, 117, 117, 118, 118, 118, 122];
const CAVE = {flute:[74, 'Blow the flute'], stick:[345, 'Read the runes on the stick'], rose:[317, 'Smell the rose'], book:[356, 'Read the book']};
const dsum = r => r.reduce((a, b) => a + b, 0);
const fnx = {
  /* two dice (plus any add) against your current Skill */
  skRoll(c, s, h){ const r = h.roll(2), t = dsum(r) + num(s.add), k = num(c.sk), ok = t <= k;
    h.rec(s.q || 'Roll two dice against your Skill', r, 6, num(s.add), ok ? 'not over your Skill' : 'over your Skill'); return [to(ok ? s.y : s.n)]; },
  ashRoll(c, s, h){ const r = h.roll(2), t = dsum(r); h.rec('Ash shoots: two dice against his Skill of 9', r, 6, 0, t <= 9 ? 'a hit' : 'a miss'); return [to(t <= 9 ? s.y : s.n)]; },
  /* frostbite: Skill lost to it is restored by the Snow Witch's warming potion (24) */
  frost(c, s, h){ const F = F0(c); F.frost = num(F.frost) + s.n; if(s.n >= 3) F.frostArm = 1; return []; },
  cureFrost(c, s, h){ const F = F0(c), n = num(F.frost); delete F.frost; delete F.frostArm; if(n){ h.chg(c, 'sk', n, {why:'your frostbite is cured'}); } return []; },
  losePack(c, s, h){ const keep = []; const lost = inv(c).filter(x => !/^(Leather Armor)$/.test(x)); c.inv = inv(c).filter(x => /^(Leather Armor)$/.test(x));
    h.say(c, `Gone with your backpack: ${lost.join(', ') || 'nothing'}, all your gold (${num(c.gold)}) and your Provisions (${num(c.prov)}).`); c.gold = 0; c.prov = 0; if(c.ffPot) c.ffPot = ''; return []; },
  /* the Gnome's cupboard: the flute, the rune stick, the rose and the book, each once */
  cave74(c, s, h){ const F = F0(c), D = F.cave = F.cave || {}; if(s.done) D[s.done] = 1;
    const o = Object.entries(CAVE).filter(([k]) => !D[k]).map(([k, [n, l]]) => [l, n]);
    if(s.book && !D.bookOpen) o.unshift(['Open the book', 97]);
    return [ch('What next?', ...o, ['Leave the cave and turn left into the tunnel', 198])]; },
  goblinDaggers(c, s, h){ const r = h.roll(1)[0]; h.rec('The Goblins throw their daggers', [r], 6, 0, r <= 2 ? '1 or 2' : r <= 4 ? '3 or 4' : '5 or 6'); return [to(r <= 2 ? 140 : r <= 4 ? 330 : 245)]; },
  /* the Ice Demon's freezing gas and the White Dragon's breath: one die after each Attack Round, tapped */
  gas(c, st, f, r, h){ if(f.foes[0].st <= 0) return;
    if(r == null) return {label:'Roll one die for the Ice Demon\'s freezing gas', n:1, hint:'1, 2 or 3: the gas hits you for 1 Stamina'};
    if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'the freezing gas'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The freezing gas misses.'); },
  breath(c, st, f, r, h){ if(f.foes[0].st <= 0 || (f.champs || []).some(x => x.st > 0)) return;
    if(h.F(c).ringCold){ if(r == null) h.say(c, 'Your gold ring guards you from the Dragon\'s freezing breath.'); return; }
    if(r == null) return {label:'Roll one die for the White Dragon\'s freezing breath', n:1, hint:'1 or 2: you lose 2 more Stamina'};
    if(r[0] <= 2){ h.chg(c, 'st', -2, {why:'the freezing breath'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The icy blast misses you.'); },
  /* the Banshee: before each Attack Round, two dice against your Skill or you lose that round */
  fear185(c, st, f, r, h){ if(r == null) return {label:'Roll two dice against your Skill: are you paralysed by fear?', n:2, hint:`Over your Skill of ${num(c.sk)}: you lose this Attack Round`};
    const t = r[0] + r[1]; f._fail = t > num(c.sk); h.say(c, f._fail ? `You roll ${t}: paralysed by fear, you lose this Attack Round.` : `You roll ${t}: you master your fear.`); },
  drain159(c, s, h){ const F = F0(c), a = num(F.r159); delete F.r159; return [sk(-a, 'the cursed ring'), {t:'stD', d:'2d6', q:'Roll two dice: Stamina drained by the ring'}]; },
  breakEggs(c, s, h){ let n = 0; while(inv(c).includes(I.egg)){ inv(c).splice(inv(c).indexOf(I.egg), 1); n++; } if(n) h.say(c, `Your dragon egg${n > 1 ? 's are' : ' is'} broken.`); return []; },
  newSword(c, s, h){ const F = F0(c); const add = !F.goodSword || F.broken; delete F.broken; F.goodSword = 1; return add ? [sk(1, s.n || 'the new sword')] : [sk(1, s.n || 'the new sword')]; },
  /* 171: up to 600 Gold Pieces; for each 50 you take, leave one item behind */
  treasure171(c, s, h){ const items = inv(c).filter(x => !/^(Leather Armor|Backpack)$/.test(x)), max = Math.min(12, items.length);
    const o = []; for(let k = 0; k <= max; k++) o.push([`Take ${k * 50} Gold Pieces${k ? ` (leave ${k} item${k > 1 ? 's' : ''} behind)` : ''}`, [fn('take171', {k})]]);
    return [ch('How much gold will you take?', ...o)]; },
  take171(c, s, h){ if(!s.k) return [fn('after171')]; return [ch(`Choose an item to leave behind (${s.k} to go):`, ...inv(c).filter(x => !/^(Leather Armor|Backpack)$/.test(x)).map(x => [x, [drop(x), gold(50, 'the Snow Witch\'s treasure'), fn('take171', {k:s.k - 1})]]))]; },
  after171(c, s, h){ return [ch('A junction in the escape tunnel.', ['Turn left', 61], ['Turn right', 388])]; },
  /* 200: take any three of the five finds */
  store200(c, s, h){ const F = F0(c), got = F.s200 = F.s200 || [];
    const all = [['Ground minotaur horn', I.horn], ['Garlic', I.garlic], ['A box full of teeth', I.teeth], ['A jar of pickled lizards\' tails', I.lizard], ['Four dragon eggs', [I.egg, I.egg, I.egg, I.egg]]].filter(([n]) => !got.includes(n));
    if(got.length >= 3 || F.s200done){ delete F.s200; delete F.s200done; return [to(150)]; }
    return [ch(`You may take three items${got.length ? ' (taken: ' + got.join(', ') + ')' : ''}:`, ...all.map(([n, it]) => [n, [item(...[].concat(it)), fn('pick200', {n}), fn('store200')]]), ['That is all', [fn('done200'), fn('store200')]])]; },
  pick200(c, s, h){ (F0(c).s200 = F0(c).s200 || []).push(s.n); return []; },
  done200(c, s, h){ F0(c).s200done = 1; return []; },
  sneeze(c, s, h){ const r = h.roll(1)[0]; h.rec('Stubb sneezes', [r], 6, 0, r <= 2 ? 'stumble left' : r <= 4 ? 'stumble right' : 'keep your balance'); return [to(r <= 2 ? 94 : r <= 4 ? 326 : 107)]; },
  lots259(c, s, h){ const r = h.roll(1)[0]; h.rec('Draw lots for the casket', [r], 6, 0, r <= 2 ? 'you' : r <= 4 ? 'Stubb' : 'Redswift'); return [to(r <= 2 ? 73 : r <= 4 ? 196 : 353)]; },
  lots353(c, s, h){ const r = h.roll(1)[0]; h.rec('Draw lots for the boots', [r], 6, 0, r <= 2 ? 'Stubb' : r <= 4 ? 'Redswift' : 'you'); return [to(r <= 2 ? 203 : r <= 4 ? 265 : 379)]; },
  rocks268(c, s, h){ const r = h.roll(1)[0]; h.rec('Leap from rock to rock', [r], 6, 0, r <= 3 ? 'you slip' : 'safely across'); return [to(r <= 3 ? 124 : 162)]; },
  spear249(c, s, h){ const r = h.roll(1)[0]; h.rec('Hurl the spear', [r], 6, 0, r === 1 ? 'it slips' : 'it strikes'); return [drop(I.spear), to(r === 1 ? 157 : 219)]; },
  igloo(c, s, h){ const n = Math.min(2, num(c.prov)); c.prov = num(c.prov) - n; h.say(c, n ? `You eat ${n} portion${n > 1 ? 's' : ''} of your Provisions (no Stamina gained).` : 'You have no Provisions to eat.'); return []; },
  share285(c, s, h){ if(num(c.prov) >= 3){ c.prov = num(c.prov) - 3; h.say(c, 'You share three portions of Provisions: one for you, one each for Redswift and Stubb.'); return []; } return []; },
  warrior313(c, s, h){ const r = h.roll(1)[0], W = [['Knight', 9, 10], ['Barbarian', 8, 8], ['Dwarf', 7, 6], ['Elf', 7, 5], ['Ninja', 6, 6], ['Axeman', 6, 7]][r - 1];
    h.rec('Which warrior does the copper ring summon?', [r], 6, 0, W[0]);
    return [fight(foe('White Dragon', 12, 14), {champs:[foe(W[0], W[1], W[2])], win:139, postRound:'breath', note:'Your summoned warrior fights first; if he falls, you fight on.'})]; },
  /* 340: the number you rolled testing your Luck at 33 */
  luck33(c, s, h){ const r = h.roll(2), t = dsum(r), ok = t <= num(c.lk); F0(c).luck33 = t; h.rec('Test your Luck: the whip and the dart', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); h.chg(c, 'lk', -1, {why:'testing your Luck'}); return [to(ok ? 226 : 340)]; },
  odd340(c, s, h){ const t = num(F0(c).luck33); if(t % 2) return [to(108)]; return [st(-3, 'the dart in your arm'), to(177)]; }
};
const fnDice = {
  luck33:(c) => ['Test your Luck: the whip and the dart', 2, `Luck ${num(c.lk)}`],
  skRoll:(c, s) => [s.q || 'Roll two dice against your Skill', 2, `Skill ${num(c.sk)}${s.add ? ` (the book adds ${s.add} to the roll)` : ''}`],
  ashRoll:() => ['Ash fires at the Death Hawk: roll two dice', 2, 'Ash\'s Skill is 9'],
  goblinDaggers:() => ['Roll one die for the Goblins\' daggers', 1, '1–2, 3–4 or 5–6'],
  sneeze:() => ['Stubb sneezes: roll one die', 1, ''],
  lots259:() => ['Draw lots: roll one die', 1, '1–2 you, 3–4 Stubb, 5–6 Redswift'],
  lots353:() => ['Draw lots for the boots: roll one die', 1, '1–2 Stubb, 3–4 Redswift, 5–6 you'],
  rocks268:() => ['Leap the rocks: roll one die', 1, '1–3 you slip'],
  spear249:() => ['Hurl the spear: roll one die', 1, 'A 1 misses'],
  warrior313:() => ['Rub the copper ring: roll one die', 1, 'Which warrior appears']
};
const book0 = {id:'ff:9', sys:'ff', title:'Caverns of the Snow Witch', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:[], eatAny:4, potDoses:1, kit:['Leather Armor', 'Backpack'],
  kitText:'You start with a sword, leather armor, a backpack and 10 Provisions (no lantern), and one potion of your choice.',
  test(c, t){
    if(t === 'silver') return [I.flute, I.arrows].some(x => inv(c).includes(x));
    if(t === 'disc') return [I.discSq, I.discCi, I.discSt].some(x => inv(c).includes(x));
    if(t === 'shield') return inv(c).includes(I.shield);
    if(t === 'light') return inv(c).includes(I.candle) && inv(c).includes(I.tinder); },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk' && st.preRoll === 'fear185' && f && f._fail) return -99;
    return v; },
  sectionLabel:id => String(id),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    if(num(F.frost)) r.push(['Frostbite', `−${F.frost} Skill${F.frostArm ? ', in your sword arm' : ''}`]);
    const k = []; if(F.genie) k.push('the Genie will make you invisible once'); if(F.airSpell) k.push('"Gul Sang Abi Daar" stops an Air Elemental'); if(F.ringCold) k.push('the gold ring guards you from cold'); if(F.ringCopper) k.push('the copper ring can summon a warrior once'); if(F.egg) k.push('you drank the dragon\'s egg concoction'); if(F.health) k.push('you drank the Potion of Health');
    if(k.length) r.push(['You know', k.join('; ')]);
    return r; }
};
window.BOOKS.ff9 = book0;
})();
