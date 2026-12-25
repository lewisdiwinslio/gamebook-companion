/* Luke Sharp, Chasms of Malice (Fighting Fantasy 30, Puffin, 1988). Sections 1 to 400.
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
const hasI = (c, n) => inv(c).includes(n);
const tab = why => fn('tab', {why});          /* mark one call on Tabasha */
const cy = (fail, q) => fn('cypher', {fail, q});   /* speak a Secret Cypher: the number is the section to turn to */
const ab = n => 'has:' + n;
const KH_GRIFF = 12, GHOUL128 = 8;
def(1, ch('Three exits from the cavern.', ['The one on the left', 50], ['The narrow crack in the middle', 253], ['The wider crack on the right', 302]));
def(2, ch('Two metal doors.', ['Through the north-west door', 277], ['Go north-east', 359]));
def(3, ch('Aspra and the group leap out.', ['Leap on to the other Dark Elf', 86], ['Leap on to the cart', 192], ['Leap among the Orcs', 332]));
def(4, sk(-1, 'a narcotic arrow'), st(-4, 'a narcotic arrow'), to(280));
def(5, ch('A last stand against a horde of Orcs.', ['Help them', 96], ['Keep under cover', 380]));
def(6, sk(-1, 'the slug'), to(149));
def(7, fight(foe('Evil Spirit', 8, 10), {win:215}));
def(8, to(77));
def(9, luck(st(-1, 'a bat\u2019s bite'), st(-4, 'the bats\u2019 bites'), 'Test your Luck against the bats'), to(92));
def(10, fight(foe('Griphawk', 9, 10), {win:74}));
def(11, tab('blinding the woman'), to(203));
def(12, end('dead', 'Stuck fast in the roots.'));
def(13, to(206));
def(14, to(288));
def(15, luck(289, [end('dead', 'The dagger plunges into your skull.')]));
def(16, ch('Three exits.', ['South-east', 205], ['North-west', 89], ['North-east', 355]));
def(17, end('dead', 'Too weak to go on.'));
def(18, ch('A wall with watchtowers; a rope hangs from the battlements.', ['Climb the rope', 362], ['Walk to the Dagger sector', 154]));
def(19, fn('rockfall', {y:[lk(1, 'the falling rock'), to(337)]}));
def(20, cy([end('dead', 'The little beasts smother you.')], 'If you recognize the Secret Cypher'));
def(21, ch('A cave of crumbling leather boots.', ['Through the small door halfway up the wall', 39], ['South-east', 200], ['West', 222], ['East', 188], ['South-west', 107]));
def(22, ch('A chasm with no end in sight.', ['Leap across', 363], ['Go back', 216]));
def(23, fight(foe('Troll', 8, 10), {win:236}));
def(24, fn('match', {n:2, dmg:3, q:'the trap', w:'24b'}));
def('24b', ch('The path divides.', ['The door east', 118], ['The exit north', 339]));
def(25, fn('vsSt', {d:'2d6', q:'Roll two dice: the speed of your pursuer', y:298, n:76}));
def(26, ch('A metal collar is offered.', ['Wear the collar', 389], ['Refuse', 295]));
def(27, ch('Three Witches by a fire; doors marked.', ['North-east', 307], ['North-west', 188], ['South-west', 246]));
def(28, fn('match', {n:4, death:'A rocky spike falls on you in the Teeth of Stoma.', q:'the rocky spikes', w:338}));
def(29, fn('leap', {w:101}));
def(30, ch('On the wall in the mist.', ['Leap off the wall', 364], ['Prepare for combat', 244]));
def(31, lk(2, 'the correct Cypher'), item('Feelbrethren Ring'), note('Under Abilities: in any one fight you may lose no Stamina at all.'), to(369));
def(32, fight(foe('Khuddam Churka', 10, 12), {win:ch('You rush outside.', ['Left', 167], ['Right', 268], ['Straight ahead', 312])}));
def(33, ch('Two doors: the left open, the right shut and marked with a Cypher.', ['Speak a Cypher for the closed door', [cy([to(70)], 'The Cypher for the closed door')]], ['Go through the open door', 70]));
def(34, ch('Riders follow your trail; a tall volcano ahead.', ['Run up the steps', 56], ['Skirt around the base', 116]));
def(35, st(-2, 'a fragment of glass'), ch('\u2018Try again!\u2019', ['Strike the figure in the centre', 62, '!seen:62'], ['Strike the figure on the right', 386, '!seen:386']));
def(36, fight([foe('First Troll', 8, 10), foe('Second Troll', 8, 10), foe('Third Troll', 7, 8)], {win:370, note:'Fight each in turn.'}));
def(37, st(1, 'the worm'), to(247));
def(38, st(-2, 'the blow that does not penetrate'), iff('khAll', 385, 309));
def(39, sk(-1, 'the blinding light'), to(2));
def(40, end('dead', 'Your worst nightmares grow until death.'));
def(41, to(22));
def(42, st(-1, 'the fanged mice'), R6([[1, 3, [st(-1, 'the mice')]], [4, 5, [st(-3, 'the mice')]], [6, 6, [sk(-1, 'the mice')]]], 'Roll one die for the fanged mice'), ch('A corridor of an old fortress.', ['Go left', 179], ['Go right', 198]));
def(43, st(-4, 'a club'), sk(-1, 'a club'), to(123));
def(44, luck([st(-1, 'catching the ledge'), ch('The ledge leads left and right.', ['Left', 321], ['Right', 250])], [end('dead', 'You slide to the bottom and break every bone.')]));
def(45, R6([[1, 3, [stDieS('the sparks')]], [4, 6, []]], 'Roll one die for the sparks'), ch('Four doors.', ['South-west', 89], ['West', 168], ['East', 222], ['South-east', 355]));
def(46, to(38));
def(47, st(4, 'a good rest'), flag('ab_sense'), item('Dark Helm'), flag('sp_dark'), note('You have the ability of Sensefight (good fighting in any blind combat) and the Spell of Darksight.'), to(322));
def(48, to(400));
def(49, to(352));
def(50, ch('A larger tunnel with deep ruts.', ['Turn left', 211], ['Go right', 135]));
def(51, luck(ch('Three exits.', ['North', 40], ['West', 224], ['East', 292]), [end('dead', 'A poisoned arrow.')]));
def(52, to(178));
def(53, ch('Riders head towards the cart.', ['Leap off the cart', 9], ['Stay', 95]));
def(54, ch('You are safe.', ['Left', 108], ['Right', 166], ['Forward', 396]));
def(55, fight([foe('First Knight', 8, 8), foe('Second Knight', 7, 8)], {win:388, note:'Fight each in turn.'}));
def(56, fn('bat56'), fn('match', {n:1, dmg:2, q:'the spray of lava', w:356}));
def(57, ch('A shower of long black arrows.', ['Run forward', 109], ['Run left', 234], ['Run right', 335]));
def(58, lk(1, 'reaching the Crags'), ch('Tabasha brings you a large red fish.', ['Eat it raw', [st(4, 'the fish'), to('58b')]], ['Cook it', [fn('fuel', {n:-1}), st(6, 'the cooked fish'), to('58b')], 'n:fuel>=1']));
def('58b', ch('A well-made road with deep ruts.', ['Follow the road', 304], ['Head off to the left', 259], ['Go to the right', 136]));
def(59, fight([foe('First Orc', 6, 5), foe('Second Orc', 7, 6)], {win:96, note:'Fight each in turn.'}));
def(60, ch('An Earthshaker blocks the tunnel.', ['Fight it', 395], ['Run', 191]));
def(61, lk(2, 'the Heartflame'), sk(1, 'the Heartflame'), flag('tempered'), note('Your Sword has been tempered by the Heartflame. Remember what you saw: the Dark Shadow clutched at its left knee.'), to(100));
def(62, st(-2, 'slivers of glass'), ch('\u2018Try again.\u2019', ['Strike to the left', 35, '!seen:35'], ['Strike to the right', 386, '!seen:386']));
def(63, to(313));
def(64, to(138));
def(65, st(4, 'the cooked fish'), ch('Aspra prepares for a raid.', ['Stay at the camp', 265], ['Go with her', 3]));
def(66, ch('Swords and daggers hang by twine.', ['Go west', [fn('match', {n:3, death:'A falling sword kills you.', q:'the falling swords', w:40})]], ['Go north', [fn('match', {n:5, death:'A falling sword kills you.', q:'the falling swords', w:297})]]));
def(67, fn('parry'), fight(foe('Gryphon', 8, 10), {win:ch('Two ways on.', ['The gently sloping ledge on the left', 220], ['The steeper route right', 117])}));
def(68, ch('Two doors west.', ['The left-hand door', 219], ['The right', 120]));
def(69, luck(347, 197));
def(70, fn('vsSt', {d:'2d6', q:'Roll two dice: the strength needed to reach your Sword', y:103, n:[end('dead', 'Dragged down into the icy deep.')]}));
def(71, ch('Two holes ahead.', ['Left', 177], ['Right', 327]));
def(72, flag('ab_sense'), note('You have learned Sensefight and the secrets of the Feelbrethren Cyphers (399).'), callTo(399), ch('The path divides.', ['Up', 393], ['Down', 33]));
def(73, ch('Xokusai Orcs give chase.', ['Run up the stairs on the left', 182], ['Go straight ahead', 240]));
def(74, ch('A figure in a black cloak falls at the inn\u2019s door.', ['Help', 157], ['Keep a low profile', 353]));
def(75, luck([st(-1, 'the spikes'), to(143)], [end('dead', 'Impaled on the spikes.')]));
def(76, iff('f:ab_sense', fight(foe('Shimmera', 9, 10), {win:298}), fight(foe('Shimmera', 9, 10), {skMod:-2, win:298, note:'Without Sensefight, take 2 from your Skill for this fight.'})));
def(77, sk(1, 'new-found determination'), to(252));
def(78, fn('oneStrike', {foe:'Gargoyle', w:[flag('g78'), to('78b')], l:[st(-2, 'the Gargoyle'), to('78b')]}));
def('78b', luck(110, iff('f:g78', fight(foe('Gargoyle', 9, 8), {win:110}), fight(foe('Gargoyle', 9, 10), {win:110}))));
def(79, ch('\u2018Seek the Three Stone Wraiths.\u2019', ['Turn left', 144], ['Go right', 252]));
def(80, end('dead', 'The Orcs overwhelm you.'));
def(81, to(63));
def(82, st(-3, 'a dart'), to(304));
def(83, end('dead', 'A Gargoyle sinks its claws into you.'));
def(84, ch('A blind Gaddon woman sniffs at you.', ['Confide in her', 225], ['Leave at once', 43]));
def(85, to(206));
def(86, sk(-1, 'a short-sword'), st(-4, 'a short-sword'), fight(foe('Dark Elf', 8, 6), {onRound:'cart', win:124, note:'You fight unarmed. If either of you throws a double 1 for Attack Strength, that one falls off the cart and is crushed.'}));
def(87, fn('vsSt', {d:'2d6', q:'Roll two dice: the distance to the next door', y:257, n:[end('dead', 'Transfixed on the spears below.')]}));
def(88, fn('match', {n:3, dmg:2, q:'the spear', w:159}));
def(89, luck(ch('Three doors.', ['North-west', 168], ['North-east', 45], ['South-east', 16]), [end('dead', 'Killed by a falling icicle.')]));
def(90, luck(364, [end('dead', 'Your legs broken, a Troll finds you.')]));
def(91, ch('A ring on a dead Trog\u2019s finger.', ['Take the ring and put it on', 153], ['Leave it and carry on', 22]));
def(92, ch('Which bearing?', ['Bearing A', 320], ['Bearing B', 243], ['Bearing C', 134], ['Bearing D', 18]));
def(93, end('dead', 'The living rope drags you away.'));
def(94, fight(foe('Black Rider', 9, 12), {win:263}));
def(95, lk(2, 'the slow-witted Trogs'), to(320));
def(96, luck([], [{t:'dice', d:'1d6', k:'bolts', q:'Roll one die: the bolts that hit you'}, fn('bolts')]), to(190));
def(97, fn('vsSt', {d:'2d6', q:'Roll two dice against your Stamina', y:[st(-1, 'the necromancy'), to(375)], n:[end('dead', 'Struck down by the Goblins\u2019 wands.')]}));
def(98, ch('\u2018Come out of there!\u2019', ['Come out', 49], ['Run for it', 175]));
def(99, ch('Shapes on the cave wall.', ['Speak a Cypher', [cy([to(317)], 'The Secret Cypher')]], ['Take the other tunnel', 317]));
def(100, ch('A well, a rope and a purse with a silver coin.', ['Throw the coin into the well', 7], ['Leave the purse and climb down the rope', 215]));
def(101, ch('Dwarfs catch blind fish in the stream.', ['Have a go', 184], ['Let them get on with it', 65]));
def(102, ch('Two groups to break the Great Siege.', ['The diversion', 308], ['The main thrust', 158]));
def(103, ch('Black seams of coal.', ['Hack some out', [fn('fuel', {n:2}), st(-1, 'hacking out coal'), to(230)]], ['Leave it', 230]));
def(104, to(112));
def(105, fight(foe('Scavenger Orc', 6, 8), {win:281}));
def(106, ch('Something rushes up the stairs at you.', ['The exit south', 132], ['The exit west', 180]));
def(107, fn('vsSt', {d:'2d6', q:'Roll two dice: the strength of the attraction to stay', y:ch('You resist. Four exits.', ['South-west', 264], ['South-east', 334], ['North-west', 222], ['North-east', 21]), n:[end('dead', 'You stay in the cave and never complete your task.')]}));
def(108, st(-2, 'running'), ch('A small hole to hide in.', ['Go to ground', 141], ['Carry on running', 80]));
def(109, lk(1, 'reaching the shelter'), to(47));
def(110, ch('Two exits.', ['North', 132], ['West', 20]));
def(111, luck([], [st(-2, 'an Orc arrow')]), to(154));
def(112, ch('A figure aims a crossbow at your heart.', ['Drop your Sword in the lava', 365], ['Risk rushing across', 202]));
def(113, fight([foe('First Wolfhag', 6, 8), foe('Second Wolfhag', 7, 10), foe('Third Wolfhag', 6, 8)], {win:66, note:'Fight each in turn.'}));
def(114, flag('sp_pit'), note('You learn the Spell: The Casting of Creatures to the Bottomless Pit.'), to(397));
def(115, end('dead', 'Clawed hands pull you down into the mire.'));
def(116, luck(56, [end('dead', 'Wounded, collared and in Orghuz\u2019s power.')]));
def(117, R6([[1, 3, [stDieS('the falling rocks'), to(220)]], [4, 6, [end('dead', 'Crushed by the falling boulders.')]]], 'Roll one die for the shower of rocks'));
def(118, end('dead', 'Caught in a shower of lava.'));
def(119, fight(foe('Dark Elf', 8, 6), {onRound:'bridge', win:249, note:'If either of you throws a double 1 for Attack Strength, that one falls off the bridge.'}));
def(120, end('dead', 'Forced into the moat of poisonous slime.'));
def(121, end('dead', 'You fall into a mine shaft.'));
def(122, fn('silence', {y:36, n:370}));
def(123, ch('The Sword vibrates and moves towards you.', ['Attempt an escape now', 4], ['Wait and prepare yourself', 280]));
def(124, prov(2), ch('Two ways into the Lands of Malice.', ['The Crying Spring', 283], ['Downdrop Cavern', 357]));
def(125, fn('vsSt', {d:'3d6', q:'Roll three dice: the weight of the stone block', y:207, n:[st(-3, 'the stone block'), to(207)]}));
def(126, ch('You rush out of the hut.', ['Left', 167], ['Right', 268], ['Straight ahead', 312]));
def(127, fight(foe('Khuddam Griffkek', 10, KH_GRIFF), {ring:true, win:[fn('kh', {n:'Griffkek'}), to(298)]}));
def(128, tab('Tabasha fights off the Ghoul'), fight(foe('Long-fanged Ghoul', 8, GHOUL128), {win:179}));
def(129, st(-4, 'stabbed in the back'), to(203));
def(130, iff('f:ab_sense', fight(foe('Dark Axeman', 7, 8), {downAt:4, lowSt:4, lowTo:63, win:63}), fight(foe('Dark Axeman', 7, 8), {skMod:-2, downAt:4, lowSt:4, lowTo:63, win:63, note:'Without Sensefight, take 2 from your Skill for this fight.'})));
def(131, fight(foe('Stone Warrior', 8, 8), {win:375}));
def(132, end('dead', 'The jeweled shield explodes.'));
def(133, fight(foe('Woodman', 6, 8), {win:81}));
def(134, ch('You are in the Axe sector of the wall.', ['Climb the wall here', 315], ['The Dagger sector', 154], ['The Sword sector', 18], ['The Arrow sector', 111]));
def(135, ch('A hinged metal collar.', ['Try it on', 221], ['Inspect it further', 193]));
def(136, ch('A Goblin waves a wand.', ['Attack', 226], ['Jump left', 384], ['Jump to the right', 121]));
def(137, ch('\u2018Give me that Sword!\u2019', ['Hand it over', 26], ['Attack', 183]));
def(138, ch('The ledge divides.', ['Sloping down to the left', 287], ['Going down to the right', 346]));
def(139, fight([foe('First Xokusai Orc', 7, 8), foe('Second Xokusai Orc', 8, 6)], {win:[fn('vsSt', {d:'2d6', q:'Roll two dice: the distance across the moat', y:301, n:[end('dead', 'Dragged down by flesh-eating fish.')]})], note:'Fight each in turn.'}));
def(140, to(38));
def(141, luck([prov(-99), to(296)], [end('dead', 'Not enough air in your lungs.')]));
def(142, fight([foe('First Orc', 6, 5), foe('Second Orc', 7, 6)], {skMod:-2, win:379, note:'Unarmed: take 2 from your Skill for this fight. Fight each in turn.'}));
def(143, ch('Four exits.', ['North', 239], ['South', 91], ['East', 391], ['West', 273]));
def(144, ch('The tunnel divides, each marked with symbols.', ['Left', 317], ['Right', 201], ['The small dark cave', 99]));
def(145, ch('Freezing water.', ['Use 1 Fuel to warm up', [fn('fuel', {n:-1}), to(253)], 'n:fuel>=1'], ['Go on without', [st(-4, 'the freezing water'), to(253)]]));
def(146, fn('oneStrike', {foe:'Orc', w:'146b'}));
def('146b', ch('Three ledges.', ['Down to the left', 361], ['Down to the right', 44], ['Drop to the wider ledge below', 217]));
def(147, sk(-1, 'a dagger in the back'), st(-2, 'a dagger in the back'), fn('fuel', {set:0}), prov(-99), to(369));
def(148, to(206));
def(149, fn('balls', {w:100}));
def(150, ch('Four tunnels.', ['First', 33], ['Second', 393], ['Third', 77], ['Fourth', 230]));
def(151, st(1, 'the white crab'), ch('A large bell covered in symbols.', ['Ring the bell', 350], ['Go into the tunnel', 249]));
def(152, ch('A figure approaches.', ['Run into a doorway on the left', 274], ['Carry on', 366]));
def(153, fn('vsSt', {d:'2d6', q:'Roll two dice: the strength needed to tug the ring off', y:22, n:[end('dead', 'The ring takes your mind.')]}));
def(154, fight(foe('Stone Guardian', 7, 10), {win:90}));
def(155, ch('Two new doors at the Iron Cave.', ['The left one', 199], ['The one on the right', 214]));
def(156, fn('vsSt', {d:'3d6', q:'Roll three dice: the distance to jump', y:ch('Across the break.', ['The gentle sloping ledge to the right', 379], ['Drop to the wider ledge below', 291]), n:[end('dead', 'You fall to your death.')]}));
def(157, fight(foe('Drunken Troll', 6, 6), {win:381}));
def(158, fight([foe('First Orc', 5, 4), foe('Second Orc', 6, 6), foe('Third Orc', 7, 6), foe('Fourth Orc', 4, 5)], {win:178, note:'Fight four in turn.'}));
def(159, ch('An Orc kitchen.', ['Go into the kitchen', 324], ['Crawl through the window', 143]));
def(160, end('dead', 'The real traitor plunges a dagger into your back.'));
def(161, luck([], [st(-2, 'an arrow')]), to(369));
def(162, end('dead', 'Collared before Orghuz\u2019s lieutenants.'));
def(163, ch('A tall warrior with a closed helm.', ['Attack', 305], ['Wait to see who the warrior is', 285]));
def(164, tab('Tabasha charms the Pirate'), ch('The river splits in two.', ['Pull the left lever', 261], ['Pull the right lever', 345]));
def(165, end('dead', 'The collar binds you to Orghuz.'));
def(166, to(206));
def(167, luck(ch('You run back the way you came.', ['Go straight on', 268], ['Go left', 312]), [end('dead', 'A crossbow bolt in the throat.')]));
def(168, st(-2, 'the Spectres'), ch('Two exits.', ['South-east', 89], ['East', 45]));
def(169, st(-1, 'hunger'), to(247));
def(170, end('dead', 'The blaze destroys everything in the room.'));
def(171, end('dead', 'Swallowed by the Hydra in the Volcano.'));
def(172, luck([], [st(-2, 'a crossbow bolt')]), to(159));
def(173, lk(2, 'the voice in the dark'), to(2));
def(174, iff('f:ab_sense', fight(foe('Dark Monster', 8, 10), {win:378}), fight(foe('Dark Monster', 8, 10), {skMod:-2, win:378, note:'Without Sensefight, take 2 from your Skill for this fight.'})));
def(175, st(-2, 'an arrow in the thigh'), to(352));
def(176, fight(foe('Mine Goblin', 6, 6), {win:ch('The track divides.', ['Right', 82], ['Forward', 25])}));
def(177, to(171));
def(178, ch('A hole above the tunnel.', ['Go into the hole', 331], ['Back to the small tunnel', 232]));
def(179, ch('A crowd of Ghouls scrambles towards you.', ['Use the Spell for Casting into the Bottomless Pit', [fn('spellNum')], 'f:sp_pit'], ['Run for the next corridor', [luck(luck(207, [end('dead', 'The Ghouls catch you.')], 'Test your Luck a second time'), [end('dead', 'The Ghouls catch you.')])]]));
def(180, ch('A powdery figure that begins to resemble a Khuddam.', ['The door south', 314], ['The door west', 325]));
def(181, drop('Gauntlets'), ch('A Cypher on the ring\u2019s inner panel.', ['Speak a Cypher', [cy([note('Nothing happens; you put the ring away.'), item('Ring'), to(369)], 'The Cypher on the ring')]], ['You do not know it', [item('Ring'), to(369)]]));
def(182, fight(foe('Khuddam Barkek', 10, 12), {win:[fn('kh', {n:'Barkek'}), to(64)]}));
def(183, fight([foe('First Marsh Goblin', 6, 7), foe('Second Marsh Goblin', 6, 6)], {win:298, note:'Fight each in turn.'}));
def(184, luck([sk(-1, 'a little finger bitten off')], [sk(-2, 'a thumb bitten off'), st(-2, 'a thumb bitten off')]), to(65));
def(185, sk(-1, 'a revolting taste'), to(354));
def(186, ch('Choose your position in the line.', ['Throw one die', [{t:'dice', d:'1d6', k:'pos', q:'Roll one die: your position in the line'}, fn('moat')]], ['Throw two dice', [{t:'dice', d:'2d6', k:'pos', q:'Roll two dice: your position in the line'}, fn('moat')]]));
def(187, luck([], [st(-2, 'the clutching hands')]), to(302));
def(188, ch('A sticky cave.', ['The stairway up to a trapdoor', 39], ['West', 21], ['South-west', 200], ['South-east', 27], ['East', 307]));
def(189, st(-2, 'a blood-sucking creature'), to(92));
def(190, fn('match', {n:1, death:'The Crystal\u2019s strike fatally wounds you.', q:'the Crystal\u2019s strike', w:'190b'}));
def('190b', ch('\u2018Khuddam! I will hold him off \u2026 RUN!\u2019', ['Run', 377], ['Help fight a Khuddam in the dark', 208]));
def(191, ch('Tabasha brings purple slugs.', ['Eat the other', 6], ['Refuse the offer', 272]));
def(192, luck(124, [end('dead', 'The Elf\u2019s two-headed axe kills you.')]));
def(193, fight([foe('First Orc', 6, 5), foe('Second Orc', 7, 6)], {win:249, note:'One at a time from your niche.'}));
def(194, ch('A cold stone statue holding a sword.', ['South-west', 359], ['North-west', 334], ['North-east', 246]));
def(195, fn('oneStrike', {foe:'Orc', w:[fn('oneStrike', {foe:'Second Orc', w:ch('Three ropes hang down the precipice.', ['The rope on the left', 231], ['The rope on the right', 58], ['The rope in the middle', 93])})]}));
def(196, ch('Three figures of Orghuz in the mirrors.', ['Strike the left-hand figure', 35], ['Strike the figure on the right', 386], ['Strike the figure in the centre', 62]));
def(197, end('dead', 'A rocky spike in your back.'));
def(198, ch('A metal door marked with a Cypher.', ['Open it', 15], ['Carry on along the corridor', 289]));
def(199, to(294));
def(200, ch('A metal trapdoor and four exits.', ['Through the trapdoor', 61], ['North-west', 21], ['North-east', 188], ['South-east', 246], ['South-west', 334]));
def(201, fight(foe('Tailspiker', 7, 10), {win:5}));
def(202, st(-3, 'a mild poison'), prov(-99), fn('loseRings'), to(64));
def(203, flag('sp_life'), note('The Spell of Life: once only, if your Stamina is reduced to zero in a fight, you carry on as though you had won, with Stamina 4, and lose 1 Skill.'), to(310));
def(204, st(-2, 'the collapsing ledge'), to(217));
def(205, lk(2, 'counting the Crystals'), ch('Three exits.', ['South-east', 277], ['North-west', 16], ['North-east', 264]));
def(206, end('dead', 'Thrown into the deadly moat.'));
def(207, ch('Two Trogs drop a heavy chest and hide.', ['Open the chest', 333], ['Help the Trogs', 150], ['Go into the tunnel with the chest', 275]));
def(208, st(-2, 'a stabbing pain'), to(377));
def(209, ch('\u2018We will catch the blood heir.\u2019', ['Stay where you are', 127], ['Run past the hut entrance', 269]));
def(210, end('dead', 'A Khuddam and her cronies overwhelm you.'));
def(211, ch('Tabasha brings a fat, furry worm.', ['Eat it', 37], ['Do without it', 169]));
def(212, to(326));
def(213, ch('A small tarnished Gaddon ring, for your gauntlets.', ['Accept the trade', 181, has('Gauntlets')], ['Refuse', 358]));
def(214, end('dead', 'An iron slab crushes you.'));
def(215, st(-1, 'the climb down'), ch('Two holes in the shaft.', ['The hole on the left', 174], ['The one on the right', 373]));
def(216, luck([], [st(-4, 'a Hell Hound\u2019s bite')]), to(393));
def(217, fight(foe('Gryphon', 8, 10), {win:[fn('oneStrike', {foe:'Orc', w:ch('Three ledges.', ['The left', 340], ['The right', 156], ['The middle path', 242])})]}));
def(218, ch('Two more holes.', ['The hole on the left', 343], ['The one on the right', 71]));
def(219, fight(foe('Tailspiker', 7, 10), {win:78}));
def(220, st(-1, 'a stab in the foot'), ch('You hang from the ledge.', ['Haul yourself back up', 142], ['Drop down to the lower ledge', 293]));
def(221, luck(193, 123));
def(222, st(-1, 'unbearable screams'), ch('Four exits.', ['South-west', 355], ['West', 45], ['South-east', 107], ['East', 21]));
def(223, fight(foe('Kutrigur', 8, 10), {win:151}));
def(224, fight([foe('Chef Orc', 6, 6), foe('Apprentice Chef Orc', 5, 4)], {win:ch('One Orc lies on the floor.', ['Go over to the Orc who slipped', 19], ['Leave by the exit to the north', 337]), note:'Fight the two in turn.'}));
def(225, st(2, 'real food'), to(69));
def(226, tab('Tabasha grabs the Goblin\u2019s wand'), fight(foe('Goblin', 5, 6), {win:259}));
def(227, to(39));
def(228, to(102));
def(229, fight([foe('First Snapspine Troll', 7, 10), foe('Second Snapspine Troll', 7, 8)], {win:[lk(1, 'surviving the Trolls'), to(22)], note:'Fight each in turn.'}));
def(230, luck(60, 241));
def(231, st(-5, 'a bad landing'), lk(3, 'surviving the fall'), to(304));
def(232, ch('A stone door with a Cypher.', ['Speak a Cypher', [cy([to(331)], 'The Secret Cypher')]], ['Go back up into the hole', 331]));
def(233, ch('A roll of parchment in the cart.', ['Look at it', 270], ['Leave it', 53]));
def(234, sk(-2, 'a poisoned arrow'), st(-4, 'a poisoned arrow'), to(47));
def(235, ch('Doors east and south.', ['East', 162], ['South', 344]));
def(236, ch('Three stepping-stones ahead.', ['The left stone', 206], ['The right', 319], ['The centre', 85]));
def(237, luck(ch('A hollow wooden shaft with spiral cuts.', ['Climb up', 133], ['Squeeze into another hole', 306]), [end('dead', 'Tabasha loses the fight and the creature attacks you.')]));
def(238, ch('Spot the traitor among the five knights, from the left.', ['The first', 160], ['The second', 341], ['The third', 48], ['The fourth', 367], ['The fifth', 349]));
def(239, ch('Orcs torment a Dwarf with a red-hot poker.', ['Help the Dwarf', 328], ['Continue along the corridor', 22]));
def(240, st(-4, 'an arrow in the thigh'), to(64));
def(241, st(-2, 'a boulder'), fn('vsSt', {d:'3d6', q:'Roll three dice: the weight of the rock', y:60, n:[end('dead', 'Trapped under the rock.')]}));
def(242, fn('match', {n:2, dmg:2, q:'the arrow', w:'242b'}));
def('242b', fight(foe('Long-tooth Bear', 6, 8), {win:156}));
def(243, ch('A high wall with watchtowers.', ['Climb the wall here', 315], ['Walk along it', 134]));
def(244, fight(foe('Khuddam Kahhrac', 10, 12), {win:[fn('kh', {n:'Kahhrac'}), to(364)]}));
def(245, to(203));
def(246, ch('Mounds of Dwarf armor.', ['North-west', 200], ['South-west', 194], ['North-east', 27]));
def(247, ch('A wounded Dwarf holding a metal collar.', ['Help the Dwarf', 105], ['Hide and see what happens', 303]));
def(248, ch('Two exits.', ['A large tunnel leading up', 203], ['A narrower tunnel on the level', 393]));
def(249, iff('prov>=1', [prov(-1), st(4, 'a meal'), ch('Cook the food?', ['Cook it (1 Fuel)', [fn('fuel', {n:-1}), st(2, 'cooking the meal')], 'n:fuel>=1'], ['Eat it as it is', []])], [st(-2, 'hunger')]), to(10));
def(250, fn('oneStrike', {foe:'Xokusai Orc', n:6, w:291}));
def(251, ch('\u2018Who are you?\u2019', ['Confide in her', 225], ['Leave the room at once', 43]));
def(252, ch('Three stone figures by three doors.', ['The first', 212], ['The second', 326], ['The third', 173]));
def(253, prov(2), fn('fuel', {n:2}), ch('A Dark Elf across a narrow stone bridge.', ['Attempt to cross the chasm', 119], ['Await your pursuer', 398]));
def(254, fn('feelers'));
def(255, ch('\u2018Put away your Sword.\u2019', ['Do as asked', 63], ['Prepare to fight', 130]));
def(256, fight(foe('Mounted Troll', 8, 10), {win:ch('The Gaddon force has regrouped into two.', ['The group on the left', 374], ['The group on the right', 52])}));
def(257, fight(foe('Slime Belly', 7, 8), {win:376}));
def(258, ch('Two exits; a pattern on the west door.', ['The door north', 51], ['The door west', 170]));
def(259, ch('Pierskat the Trader offers his goods.', ['Agree', 213], ['Refuse', 147]));
def(260, ch('A suit of Orc-like leather armor.', ['Don the armor and go out', 186], ['Make a run for it', 161]));
def(261, luck(163, [end('dead', 'Smashed on the Devil\u2019s Teeth rocks.')]));
def(262, ch('Orcs of the Mailed Fist and a blind Gaddon servant.', ['Go to the other room', 84], ['Stay', 284]));
def(263, to(25));
def(264, ch('A cave of illusion; four exits.', ['North-west', 355], ['South-west', 205], ['South-east', 382], ['North-east', 107]));
def(265, stDieS('the vampire bat'), to(124));
def(266, to(38));
def(267, fight([foe('First Orc', 6, 6), foe('Second Orc', 6, 5), foe('Orc Captain', 7, 8)], {onRound:'arrow267', win:375, note:'Fight each in turn. Whoever throws a double 1 for Attack Strength is hit by a stray poisoned arrow.'}));
def(268, luck([], [st(-2, 'the spear')]), ch('A Guard Troll.', ['Fight', 23], ['Run outside', 312]));
def(269, {t:'dice', d:'2d6', k:'d1', q:'Roll two dice: a double 1 and you break an ankle'}, fn('dbl1', {n:[end('dead', 'You break an ankle and are caught.')]}), ch('A tall volcano ahead.', ['Go up the steps', 56], ['Skirt around the base', 116]));
def(270, flag('breach'), note('The breach in the outer wall is in the Dagger section.'), to(53));
def(271, ch('Two shapes fly towards you.', ['Hide behind a large rock', 115], ['Stay where you are', 137]));
def(272, to(149));
def(273, ch('A cry for help behind a bolted door.', ['Go in', 387], ['Carry on along the corridor', 22]));
def(274, fn('shaft'));
def(275, end('dead', 'A poisoned Trog arrow.'));
def(276, luck([st(-2, 'the red-hot hilt'), fight(foe('Hirkhana', 9, 10), {win:203})], [end('dead', 'Shot dead before you hit the ground.')]));
def(277, ch('Three metal doors and a wooden one.', ['The wooden door', 39], ['North-west', 205], ['North-east', 382], ['South-east', 2]));
def(278, flag('everwood'), note('The Everlasting Wood: whenever you can cook your food, you may use it again and again.'), lk(2, 'the old man\u2019s gift'), to(112));
def(279, fight(foe('Fang Spider', 6, 10), {win:[lk(2, 'freeing the Gaddon'), to(199)]}));
def(280, flag('chant'), note('The Trolls\u2019 chant: \u201cBlock on the right, one across left, one diagonal left.\u201d'), to(371));
def(281, to(383));
def(282, ch('Metal collars are handed round.', ['Slip the collar on', 165], ['Run out of the hut', 139]));
def(283, ch('A gate with a skeleton hanging from a spike.', ['Start to the left', 75], ['To the right', 323]));
def(284, ch('A black-cloaked figure turns to face you.', ['Run', 43], ['Fight', 299]));
def(285, fight([foe('First Orc', 7, 8), foe('Second Orc', 6, 5)], {win:360, note:'Fight each in turn.'}));
def(286, end('dead', 'Fanged creatures surround you in the ditch.'));
def(287, ch('The ledge divides again.', ['The steep track to the left', 361], ['The gently sloping ledge right', 146]));
def(288, ch('A door marked with a Cypher.', ['Open the door', 125], ['Carry on along the corridor', 207]));
def(289, ch('A chest in a large hall.', ['Open it', 114], ['Carry on to the next room', 397]));
def(290, fn('swamp'));
def(291, fight(foe('Gryphon', 8, 10), {win:ch('Two ledges.', ['The ledge to the left', 311], ['The one to the right', 195])}));
def(292, ch('Three hags turn into wolves.', ['The door heading north', 66], ['The door heading south', 113]));
def(293, lk(1, 'landing on the Orc'), to(379));
def(294, flag('ab_cypher'), note('The old man explains the Secret Cyphers (399) and the symbols for Left, Right, Danger, Safe, Up and Down.'), callTo(399), st(2, 'the old man\u2019s food'), ch('Seek the Caves of Minosaddurr.', ['Head to the left', 144], ['To the right', 252]));
def(295, ch('Hideous black slime to eat.', ['Eat it', 185], ['Throw it out of the window', 354]));
def(296, st(-4, 'poisoned leeches'), sk(-1, 'poisoned leeches'), ch('You are about to lose consciousness.', ['Call on Tabasha to help', [tab('Tabasha helps against the leeches'), to(336)]], ['Lie down and rest', 17]));
def(297, to(106));
def(298, ch('A dark figure with long dagger-like nails rushes at you.', ['Strike at it', 34], ['Run out of the way', 316]));
def(299, fight(foe('Khuddam Geshrak', 10, 12), {win:[fn('kh', {n:'Geshrak'}), to(251)]}));
def(300, fight(foe('Gruff', 6, 12), {win:269}));
def(301, fn('oneStrike', {foe:'Orc guard', n:4, w:ch('You cut the bridge ropes.', ['Head for the nearby caves', 189], ['Carry on along the track', 372])}));
def(302, ch('A rushing river; a narrow path to the left.', ['Go with the flow', 223], ['Go upstream', 145]));
def(303, ch('The Orcs kill the Dwarf and take the collar.', ['Take the same tunnel', 383], ['Go back the other way', 135]));
def(304, ch('A cart approaches.', ['Run inside the stone hut', 260], ['Leap into the ditch', 286]));
def(305, st(-2, 'the warrior\u2019s prod'), to(285));
def(306, to(12));
def(307, ch('\u2018Whisper the total number of Crystals in the Caves of Minosaddurr.\u2019', ['Whisper a number', [fn('numGo', {q:'The total number of Crystals'})]], ['South-west', 27], ['West', 188]));
def(308, luck([], [st(-2, 'an arrow')]), to(256));
def(309, fn('orghuz'));
def(310, ch('A stone sentry-post with slits in the rock.', ['Rush past quickly', 73], ['Crawl under the slits', 351]));
def(311, end('dead', 'You slip on the icy slime.'));
def(312, iff('f:noSword', fight(foe('Khuddam Friankara', 12, 16), {win:[fn('kh', {n:'Friankara'}), unflag('noSword'), note('You find your Sword in an empty weaponry.'), to(236)], note:'Without your Sword she has Skill 12 and Stamina 16.'}), fight(foe('Khuddam Friankara', 10, 12), {win:[fn('kh', {n:'Friankara'}), to(236)]})));
def(313, ch('\u2018Which do you choose?\u2019', ['A bag of gold', 104], ['A sliver of Everlasting Wood', 278]));
def(314, ch('A heap of steaming sludge by a trapdoor.', ['The door east', 132], ['Pass the sludge', [fight(foe('Sludge', 8, 12), {win:235})]]));
def(315, fn('climb315'));
def(316, end('dead', 'Caught on a Spiked Flesh-Eating Kakti.'));
def(317, ch('Tabasha has caught a blind fish.', ['Eat it now', [st(4, 'the fish'), ch('Cook it?', ['Cook it (1 Fuel)', [fn('fuel', {n:-1}), st(2, 'cooking the fish')], 'n:fuel>=1'], ['Eat it raw', []])]], ['Keep it for later', [prov(1)]]), ch('Two places to hide.', ['The niche to the left', 98], ['The hole to the right', 290]));
def(318, luck([], [st(-2, 'a spear')]), ch('A river of murky water.', ['Jump over it', 94], ['Wade into it', 263]));
def(319, ch('You are safe.', ['Left', 13], ['Forward', 148], ['Diagonally left', 54]));
def(320, fight(foe('Mist Wraith', 8, 8), {win:ch('Steps leading up.', ['Go up the steps', 210], ['Head off to the right', 243])}));
def(321, end('dead', 'Trapped at a dead end.'));
def(322, callTo(399), ch('Menzik tests you on a Cypher.', ['Whisper a Cypher', [cy([to(228)], 'The Cypher Menzik shows you')]], ['You do not know it', 228]));
def(323, ch('A Cypher in the dust.', ['Whisper a Cypher', [cy([to(357)], 'The Secret Cypher')]], ['Take the tunnel for Downdrop Cavern', 357]));
def(324, iff('prov>=1', [prov(-1), st(4, 'a meal')], [st(-2, 'hunger')]), fight([foe('First Goblin', 6, 6), foe('Second Goblin', 5, 6)], {win:143, note:'Fight each in turn.'}));
def(325, fn('vsSt', {d:'2d6', lt:true, q:'Roll two dice: less than your Stamina to reach the door', y:68, n:[end('dead', 'You choke on the black fumes.')]}));
def(326, fight(foe('Shadrac', 10, 12), {win:173}));
def(327, ch('Two small figures carry a block of stone.', ['Head for them', 233], ['Avoid them', 301]));
def(328, fn('six328', {w:41}));
def(329, iff('n:fuel>2', [end('dead', 'Wedged tight by your Fuel, you are collared by Goblins.')], [lk(3, 'pulling free'), to(29)]));
def(330, to(38));
def(331, iff('f:ab_sense', fight(foe('Khuddam Gurskut', 10, 8), {win:[fn('kh', {n:'Gurskut'}), to(99)]}), fight(foe('Khuddam Gurskut', 10, 8), {skMod:-2, win:[fn('kh', {n:'Gurskut'}), to(99)], note:'Without Sensefight, take 2 from your Skill for this fight.'})));
def(332, fight(foe('Stone Warrior', 7, 8), {win:393}));
def(333, luck(150, [end('dead', 'A spring-loaded dagger in your forehead.')]));
def(334, ch('A cave full of swords.', ['North-west', 107], ['North-east', 200], ['South-east', 194], ['South-west', 382]));
def(335, sk(-1, 'a poisoned arrow'), to(47));
def(336, to(79));
def(337, ch('A room of sleeping Trolls, Orcs, Dark Elves and Goblins.', ['North', 122], ['West', 83], ['East', 40]));
def(338, ch('Told to go to the kitchens.', ['Follow the others', 282], ['Slip off into a dark alleyway', 152]));
def(339, ch('Two exits.', ['North', 196], ['West', 162]));
def(340, fn('oneStrike', {foe:'Orc', n:3, w:ch('Choose another route.', ['Go right', 156], ['Take the centre path', 242])}));
def(341, to(160));
def(342, to(38));
def(343, to(171));
def(344, ch('The path divides.', ['The door north', 162], ['The door east', 24]));
def(345, fn('match', {n:3, death:'Crashed on the Devil\u2019s Teeth.', q:'the rocks', w:[lk(1, 'surviving the rapids'), to(261)]}));
def(346, ch('Three routes.', ['The ledge to the left', 361], ['A drop to a lower ledge', 220], ['A slope to the right', 67]));
def(347, ch('A cry for help from a crack on the left.', ['Go through the crack to help', 279], ['Ignore the screams', 155]));
def(348, fn('match', {n:3, dmg:2, q:'the arrows', w:'348b'}));
def('348b', iff('f:mHit', 87, [lk(1, 'not being wounded'), to(87)]));
def(349, to(160));
def(350, ch('Spellbound by a Pirate Slaver.', ['Will Tabasha to help you get free', 164], ['Wait and see', 123]));
def(351, to(64));
def(352, ch('Aspra asks you to take up a defensive position.', ['The door', 267], ['The first trapdoor', 131], ['The second trapdoor', 97]));
def(353, to(381));
def(354, ch('A knight with a crossed-daggers motif inspects the troops.', ['Slip away in the dark', 388], ['Go back to the barracks with the others', 55]));
def(355, fn('vsSt', {d:'2d6', q:'Roll two dice: the distance to leap the pool', y:ch('Across the pool.', ['North-east', 222], ['South-east', 264], ['South-west', 16], ['North-west', 45]), n:[end('dead', 'You fall into the Deep Red Pool of Elkiem.')]}));
def(356, ch('Two large holes.', ['The one on the left', 171], ['The one on the right', 218]));
def(357, ch('A cart packed with smelly skins heads for the gate.', ['Hide among the skins', 88], ['Slip through in the darkness', 172]));
def(358, to(369));
def(359, ch('A trapdoor and three directions.', ['The trapdoor', 227], ['North-east', 194], ['North-west', 382], ['South-west', 2]));
def(360, to(57));
def(361, ch('Another ledge sloping to the right.', ['Take this route', 156], ['Drop down to another ledge below', 204]));
def(362, st(-1, 'the hard climb'), fn('dbl3', {w:fight([foe('First Xokusai', 7, 8), foe('Second Xokusai', 6, 8), foe('Third Xokusai', 8, 8)], {win:90, note:'Fight each in turn.'})}));
def(363, {t:'dice', d:'3d6', k:'dist', q:'Roll three dice: the distance to jump'}, {t:'dice', d:'1d6', k:'plus', q:'Roll one die: add it to your Stamina'}, fn('jump363'));
def(364, lk(2, 'landing safely'), flag('noTab'), note('You may not call on Tabasha beyond this point.'), ch('A Cypher in the grime by the metal door.', ['Speak a Cypher', [cy([fn('climb364')], 'The Secret Cypher')]], ['Climb the grubby chute', [fn('climb364')]]));
def(365, flag('noSword'), ch('The Sword lies by the bank.', ['Grab the Sword', [unflag('noSword'), to(276)]], ['Do nothing', 394], ['Get Tabasha to help', [unflag('noSword'), to(11)], 'tabOK']));
def(366, fight(foe('Orc Commander', 7, 8), {win:274}));
def(367, to(160));
def(368, to(38));
def(369, ch('The path divides in the marsh.', ['Go to the left', 271], ['The path on the right', 318]));
def(370, iff('f:ab_sense', fight(foe('Silent Warrior', 9, 10), {win:'370b'}), fight(foe('Silent Warrior', 9, 10), {skMod:-2, win:'370b', note:'Without Sensefight, take 2 from your Skill for this fight.'})));
def('370b', ch('Two doors.', ['The door on the left', 40], ['The door on the right', 297]));
def(371, ch('A woman of dark looks asks who you are.', ['Tell her', 32], ['Keep silent', 126]));
def(372, fight(foe('Gryphon', 8, 10), {onRound:'gryphonFire', win:189, note:'If the Gryphon throws a double 1 for its Attack Strength, its fiery breath kills you.'}));
def(373, ch('Two red dots approach with a buzzing.', ['Attack', 248], ['Leap back to the other shaft', 174]));
def(374, luck(52, [end('dead', 'Killed by a crazed Troll\u2019s battle-axe.')]));
def(375, ch('The group splits in two.', ['Follow Aspra up the steep path', 29], ['Go with the group slipping through a crack', 329]));
def(376, iff('prov>=1', ch('Eat some Provisions now?', ['Eat a meal', [prov(-1), st(4, 'a meal')]], ['Not now', []]), []), ch('You feel very sleepy.', ['Rest', 128], ['Carry on along the corridor', 179]));
def(377, to(72));
def(378, iff('prov>=1', ch('Have a meal now?', ['Eat a meal', [prov(-1), st(4, 'a meal')]], ['Rest without eating', [st(1, 'rest')]]), [st(1, 'rest')]), ch('Two Dwarfs break free; one raises his hand for help.', ['Help the Dwarf', 129], ['Stay hidden', 245]));
def(379, fn('oneStrike', {foe:'Orc', n:2, w:ch('Two ways down.', ['Drop to a lower ledge', 195], ['Take a slope on the right', 254])}));
def(380, fight([foe('First Goblin', 6, 6), foe('Second Goblin', 6, 7), foe('Third Goblin', 5, 6)], {flee:{to:[st(-4, 'escaping'), to(96)], after:0, free:true}, win:59, note:'Fight each in turn. You may escape at any time (4 Stamina) to the Feelbrethren warriors.'}));
def(381, ch('A Goblin enters a door with a roaring fire.', ['Go through the door in front of you', 84], ['The room on your right', 262]));
def(382, ch('Four exits marked with runes.', ['South-west', 277], ['South-east', 359], ['North-east', 334], ['North-west', 264]));
def(383, ch('The tunnel splits.', ['The left-hand tunnel with a dragon\u2019s head', 74], ['The tunnel on the right', 187]));
def(384, ch('The Gaddon have sensed you.', ['Help them', 176], ['Ignore them and crawl away', 259]));
def(385, ch('Where do you strike?', ['Left shoulder and upper arm', 38], ['Right shoulder and upper arm', 140], ['Left elbow and lower arm', 46], ['Right elbow and lower arm', 330], ['Left thigh and upper leg', 266], ['Right thigh and upper leg', 342], ['Left knee and lower leg', 392], ['Right knee and lower leg', 368]));
def(386, to(309));
def(387, end('dead', 'Bolted in with the chained Elf.'));
def(388, ch('A narrow alleyway.', ['Left', 300], ['Right', 209]));
def(389, end('dead', 'The collar holds you for the Khuddam.'));
def(390, to(139));
def(391, ch('Footprints lead up the stairs; a low wail.', ['Go up the stairs', 229], ['Carry on along the corridor', 22]));
def(392, to(238));
def(393, ch('Three areas to crawl through the roots.', ['Head upwards', 237], ['Downwards', 255], ['To the left', 12]));
def(394, fn('match', {n:1, death:'Her crossbow bolt finds you.', q:'the crossbow bolt', w:276}));
def(395, fn('earth395', {w:149}));
def(396, to(206));
def(397, ch('A large decaying creature covered in arrows.', ['Head towards it', 87], ['Give it a wide berth', 348]));
def(398, to(123));
def(399, note('Secret Cyphers: three rows of three. The circles have the values 4, 2, 1 in the top row, 32, 16, 8 in the middle row and 256, 128, 64 in the bottom row; a dot is a blank. Add the values of the circles to give the Cypher.'), ret);
def(400, end('win', 'Orghuz is no more, and the Shield again protects Gorak. You are hailed as Tancred\u2019s heir.'));
const PG0 = 7, PGN = 123;
const PG = [0, 14, 14, 14, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 20, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 25, 25, 25, 25, 25, 26, 26, 26, 27, 27, 27, 27, 28, 28, 29, 29, 29, 30, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 36, 36, 36, 37, 37, 38, 38, 38, 38, 39, 39, 39, 39, 40, 40, 40, 40, 41, 41, 43, 43, 43, 43, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 47, 47, 47, 47, 47, 48, 48, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 65, 65, 65, 66, 66, 66, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 70, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 74, 74, 74, 75, 75, 75, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 81, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 85, 85, 85, 86, 86, 87, 87, 87, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 91, 91, 91, 91, 91, 92, 92, 92, 92, 92, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 96, 97, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 106, 106, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 109, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 112, 113, 113, 114, 114, 114, 114, 114, 114, 115, 115, 115, 115, 115, 115, 116, 116, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 118, 118, 119, 119, 120, 120, 120, 120, 120, 121, 121];
const PE = [0, 14, 14, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 21, 21, 21, 21, 21, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 25, 26, 26, 26, 27, 27, 27, 28, 28, 29, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 34, 34, 34, 34, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 39, 40, 40, 40, 41, 41, 42, 43, 43, 43, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 57, 57, 57, 57, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 70, 70, 70, 71, 71, 71, 72, 72, 72, 72, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 81, 82, 82, 82, 82, 82, 83, 83, 83, 84, 84, 84, 85, 85, 86, 86, 87, 87, 87, 87, 88, 88, 88, 89, 89, 89, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 92, 92, 92, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 106, 107, 107, 107, 107, 108, 108, 108, 109, 109, 109, 109, 109, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 113, 113, 114, 114, 114, 114, 114, 114, 115, 115, 115, 115, 115, 115, 116, 116, 116, 117, 117, 117, 117, 117, 118, 118, 118, 118, 118, 118, 119, 119, 119, 120, 120, 120, 120, 121, 121, 121];
const RULINGS = [
  ['Tabasha the Bazouk', 'You may call on her nine times in all, never in a fight. Before you set off you choose whether her once-only restore is for your Skill or your Luck (Luck also adds 1 to Initial Luck). Where a section marks a use, the guide marks it; at any choice you may also call on her to bring you a meal of Provisions or to make her restore. You cannot call on her after 364. If a section needs her when all nine are used, your quest ends as the book says.'],
  ['Secret Cyphers', 'Where the book asks you to speak a Cypher, type the number; the guide turns to that section, as the book does. Section 399 explains the counting system, and the guide shows it whenever the book sends you there.'],
  ['One-Strike Combat', 'Two dice each, with no Skill added: the higher throw knocks the other off; equal throws are thrown again. Where the book does not say otherwise, losing ends your quest.'],
  ['Fuel', 'Collected Fuel is counted on your sheet. The Everlasting Wood (278) lets you cook whenever the book offers it without using Fuel.'],
  ['The Feelbrethren Ring (31)', 'Once, in any one fight you choose, you lose no Stamina at all.'],
  ['The Spell of Life (203)', 'Once only, if your Stamina reaches zero in a fight, you carry on as though you had won, with Stamina 4, and lose 1 Skill.'],
  ['Figures cut off in the scan', 'The scan cuts off two figures at the page edge: Khuddam Griffkek\u2019s Stamina (127), where only a 1 shows, is taken as 12 like the other Khuddam; the Long-fanged Ghoul\u2019s Stamina (128) is taken as 8.']
];
const KH = ['Geshrak', 'Gurskut', 'Friankara', 'Barkek', 'Griffkek', 'Churka', 'Kahhrac'];
const khLeft = c => KH.filter(n => !F0(c)['kh_' + n]).length;
const tabLeft = c => 9 - num(F0(c).tabN);
const tabOK = c => !F0(c).noTab && tabLeft(c) > 0;
const d6 = () => 1 + Math.floor(Math.random() * 6);
const dice = q => ({t:'dice', d:'1d6', k:q.k, q:q.q});
const fnx = {
  tab(c, s, h){ const F = F0(c); if(!tabOK(c)) return [end('dead', 'You have used up all nine calls on Tabasha: your mission is over.')]; F.tabN = num(F.tabN) + 1; h.say(c, `Tabasha the Bazouk (${s.why}): ${tabLeft(c)} calls left.`); return []; },
  tabMeal(c, s, h){ const F = F0(c); F.tabN = num(F.tabN) + 1; c.prov = num(c.prov) + 1; h.say(c, `Tabasha brings you a meal of Provisions: ${tabLeft(c)} calls left.`); return []; },
  tabRestore(c, s, h){ const F = F0(c); F.tabN = num(F.tabN) + 1; F.tabRest = 1;
    if(F.tabWhich === 'luck'){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `Tabasha restores your Luck to ${c.lk} (Initial Luck +1).`); } else { c.sk = c.skI; h.say(c, `Tabasha restores your Skill to ${c.sk}.`); } return []; },
  cypher(c, s, h){ return [ch(`${s.q || 'A Secret Cypher'}: do you know it?`, ['Speak the Cypher', [{t:'num', k:'cyN', q:'Type the Cypher number to speak it', min:1, max:400, goto:true}]], ['You do not know it', A(s.fail)])]; },
  numGo(c, s, h){ return [{t:'num', k:'nGo', q:s.q || 'Type the number', min:1, max:400, goto:true}]; },
  spellNum(c, s, h){ return [{t:'num', k:'spN', q:'Add up all the numbers in the spell and turn to that section', min:1, max:400, goto:true}]; },
  vsSt(c, s, h){ return [{t:'dice', d:s.d, k:'vs', q:s.q}, fn('vsSt2', s)]; },
  vsSt2(c, s, h){ const v = num(F0(c).vs), ok = s.lt ? v < num(c.st) : v <= num(c.st); return ok ? A(s.y) : A(s.n); },
  match(c, s, h){ const F = F0(c); F.mI = 0; F.mHit = 0; return [fn('match1', s)]; },
  match1(c, s, h){ const F = F0(c); if(num(F.mI) >= num(s.n)) return A(s.w);
    return [{t:'dice', d:'1d6', k:'mA', q:`Throw ${num(F.mI) + 1} of ${s.n}: one die for your position`}, {t:'dice', d:'1d6', k:'mB', q:`One die for ${s.q}`}, fn('match2', s)]; },
  match2(c, s, h){ const F = F0(c); F.mI = num(F.mI) + 1;
    if(num(F.mA) === num(F.mB)){ if(s.death) return [end('dead', s.death)]; F.mHit = 1; c.st = num(c.st) - num(s.dmg || 2); h.say(c, `The numbers match: ${s.q} hits you, \u2212${s.dmg || 2} Stamina.`); if(num(c.st) <= 0) return [end('dead', `Killed by ${s.q}.`)]; }
    else h.say(c, 'No match.');
    return [fn('match1', s)]; },
  rockfall(c, s, h){ return [{t:'dice', d:'1d6', k:'mA', q:'One die for your position'}, {t:'dice', d:'1d6', k:'mB', q:'One die for where the rock lands'}, fn('rock2', s)]; },
  rock2(c, s, h){ const F = F0(c); return num(F.mA) === num(F.mB) ? [end('dead', 'Crushed by the falling rock.')] : A(s.y); },
  leap(c, s, h){ return [{t:'dice', d:'2d6', k:'dist', q:'Roll two dice: the distance between the stones'}, {t:'dice', d:'1d6', k:'lp', q:'Roll one die and add your Stamina: your series of leaps'}, fn('leap2', s)]; },
  leap2(c, s, h){ const F = F0(c); return num(F.lp) + num(c.st) >= num(F.dist) ? [to(s.w)] : [end('dead', 'You fall into the lava.')]; },
  jump363(c, s, h){ const F = F0(c); return num(F.plus) + num(c.st) >= num(F.dist) ? [to(203)] : [end('dead', 'You fall to your death into the chasm.')]; },
  bat56(c, s, h){ return [{t:'dice', d:'2d6', k:'bat', q:'Roll two dice: a double and the vampire bat bites you'}, fn('bat2')]; },
  bat2(c, s, h){ const F = F0(c); return [fn('batRoll')]; },
  batRoll(c, s, h){ return []; },
  bolts(c, s, h){ const n = num(F0(c).bolts); c.st = num(c.st) - n; h.say(c, `${n} bolts hit you: \u2212${n} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'The crossbow bolts finish you.')] : []; },
  fuel(c, s, h){ const F = F0(c); if(s.set != null){ F.fuel = num(s.set); h.say(c, 'Your Fuel is gone.'); return []; } if(num(s.n) < 0 && F.everwood){ h.say(c, 'You cook on the Everlasting Wood.'); return []; } F.fuel = Math.max(0, num(F.fuel) + num(s.n)); h.say(c, `Fuel ${num(s.n) >= 0 ? '+' : ''}${s.n}: ${F.fuel}.`); return []; },
  parry(c, s, h){ return [{t:'dice', d:'2d6', k:'th', q:'Roll two dice: the thrusts the Orcs attempt'}, {t:'dice', d:'2d6', k:'pa', q:'Roll two dice: the thrusts you parry'}, fn('parry2')]; },
  parry2(c, s, h){ const F = F0(c), n = Math.max(0, num(F.th) - num(F.pa)); if(n){ c.st = num(c.st) - n; h.say(c, `${n} thrusts get through: \u2212${n} Stamina.`); } else h.say(c, 'You parry every thrust.'); return num(c.st) <= 0 ? [end('dead', 'The Orcs\u2019 thrusts finish you.')] : []; },
  kh(c, s, h){ const F = F0(c); F['kh_' + s.n] = 1; h.say(c, `Khuddam ${s.n} is crossed off: ${khLeft(c)} left.`); return []; },
  oneStrike(c, s, h){ const F = F0(c); F.osI = 0; return [fn('os1', s)]; },
  os1(c, s, h){ const F = F0(c), n = num(s.n || 1); if(num(F.osI) >= n) return A(s.w);
    const who = n > 1 ? `${s.foe} ${num(F.osI) + 1} of ${n}` : s.foe;
    return [{t:'dice', d:'2d6', k:'osA', q:`One-Strike Combat with the ${who}: two dice for your opponent`}, {t:'dice', d:'2d6', k:'osB', q:'Two dice for yourself'}, fn('os2', s)]; },
  os2(c, s, h){ const F = F0(c), a = num(F.osA), b = num(F.osB);
    if(a === b){ h.say(c, 'Equal throws: throw again.'); return [fn('os1', s)]; }
    if(b > a){ F.osI = num(F.osI) + 1; h.say(c, `Your blow knocks the ${s.foe} off (${b} against ${a}).`); return [fn('os1', s)]; }
    if(s.l){ F.osI = 99; return A(s.l); }
    return [end('dead', `The ${s.foe}\u2019s blow knocks you off (${a} against ${b}).`)]; },
  silence(c, s, h){ return [{t:'dice', d:'1d6', k:'sl', q:'Roll one die: the level of silence needed'}, {t:'dice', d:'1d6', k:'nz', q:'Roll one die: the noise you make'}, fn('sil2', s)]; },
  sil2(c, s, h){ const F = F0(c); return num(F.nz) >= num(F.sl) ? [to(s.y)] : [to(s.n)]; },
  moat(c, s, h){ const p = num(F0(c).pos); return [3, 6, 9, 12].includes(p) ? [end('dead', 'Pushed into the moat by the commander.')] : [to(28)]; },
  balls(c, s, h){ return [{t:'dice', d:'1d6', k:'b1', q:'The first ball: one die for where it lands'}, {t:'dice', d:'2d6', k:'b2', q:'The second ball: two dice'}, {t:'dice', d:'3d6', k:'b3', q:'The third ball: three dice'}, {t:'dice', d:'4d6', k:'b4', q:'The fourth ball: four dice'}, fn('balls2', s)]; },
  balls2(c, s, h){ const F = F0(c), safe = new Set([0, 25].concat([F.b1, F.b2, F.b3, F.b4].map(num)));
    /* climb 24 steps leaping at most six at a time, landing only on sprung steps; each unsafe step you must touch costs 2 */
    let pos = 0, cost = 0;
    while(pos < 25){ let nx = -1; for(let k = Math.min(25, pos + 6); k > pos; k--) if(safe.has(k)){ nx = k; break; } if(nx < 0){ nx = pos + 6; cost += 2; } pos = nx; }
    if(cost){ c.st = num(c.st) - cost; h.say(c, `You have to spring ${cost / 2} trap${cost > 2 ? 's' : ''}: \u2212${cost} Stamina.`); } else h.say(c, 'You reach the top without touching an unsafe step.');
    return num(c.st) <= 0 ? [end('dead', 'The traps on the stairs finish you.')] : [to(s.w)]; },
  feelers(c, s, h){ return [{t:'dice', d:'2d6', k:'fa', q:'Roll two dice: the feelers that appear'}, {t:'dice', d:'2d6', k:'fb', q:'Roll two dice: the feelers you chop off'}, fn('feel2')]; },
  feel2(c, s, h){ const F = F0(c); return num(F.fb) >= num(F.fa) ? [st(-2, 'warding off the feelers'), to(195)] : [end('dead', 'Pulled into the Beast\u2019s gaping mouth.')]; },
  shaft(c, s, h){ return [{t:'dice', d:'2d6', k:'sd', q:'Roll two dice: the distance up the shaft'}, {t:'dice', d:'2d6', k:'sa', q:'Roll two dice: your attempt'}, fn('shaft2')]; },
  shaft2(c, s, h){ const F = F0(c); if(num(F.sa) >= num(F.sd)) return [to(390)]; c.st = num(c.st) - 1; h.say(c, 'You fall back: \u22121 Stamina.');
    if(num(c.st) <= 0) return [end('dead', 'The shaft defeats you.')]; return [ch('You failed to make it up the shaft.', ['Try again', [fn('shaft')]], ['Rush out of the room', 139])]; },
  dbl1(c, s, h){ const F = F0(c); return num(F.d1) === 2 ? A(s.n) : []; },
  swamp(c, s, h){ return [{t:'dice', d:'2d6', k:'sw', q:'Roll two dice: a double chops off the creature\u2019s arm'}, fn('swamp2')]; },
  swamp2(c, s, h){ const F = F0(c), r = F._dice && F._dice.sw; return [fn('swamp3')]; },
  swamp3(c, s, h){ return []; },
  orghuz(c, s, h){ const n = khLeft(c); if(n <= 0) return [to(385)];
    return [fight(foe('Orghuz', 10, 12), {onRound:'life_none', win:[fn('orghuz2')], note:`Khuddam left alive: ${n}. Each win marks one off.`})]; },
  orghuz2(c, s, h){ const F = F0(c), k = KH.find(n => !F['kh_' + n]); if(k){ F['kh_' + k] = 1; h.say(c, `You mark off Khuddam ${k}: ${khLeft(c)} left.`); }
    if(F.tempered || khLeft(c) === 0) return [to(385)]; return [fn('orghuz')]; },
  climb315(c, s, h){ return [{t:'num', k:'c15', q:'Throw a die twelve times: type how many throws were 4 or under', min:0, max:12}].concat([fn('climb315b')]); },
  climb315b(c, s, h){ return [end('dead', '')]; },
  climb364(c, s, h){ return []; },
  dbl3(c, s, h){ return []; },
  six328(c, s, h){ return []; },
  earth395(c, s, h){ return []; },
  loseRings(c, s, h){ const lost = inv(c).filter(x => /ring/i.test(x)); c.inv = inv(c).filter(x => !/ring/i.test(x)); c.gold = 0; if(lost.length) h.say(c, `She takes ${lost.join(', ')}.`); return []; },
  pickTab(c, s, h){ return [ch('Before you set off: which Initial score will Tabasha restore when you call on her?', ['Skill', [flag('tabWhich', 'skill')]], ['Luck (and +1 to Initial Luck)', [flag('tabWhich', 'luck')]])]; },
  /* fight hooks */
  cart(c, st, f, h){ const y = f.yd || [], fd = f.fd && f.fd[f.foes[0].id] || []; if(y.length === 2 && y[0] === 1 && y[1] === 1){ c.st = 0; h.say(c, 'A double 1: you fall off the cart and are crushed.'); return; } if(fd.length === 2 && fd[0] === 1 && fd[1] === 1){ f.foes[0].st = 0; h.say(c, 'A double 1: the Dark Elf falls off the cart and is crushed.'); } },
  bridge(c, st, f, h){ const y = f.yd || [], fd = f.fd && f.fd[f.foes[0].id] || []; if(y.length === 2 && y[0] === 1 && y[1] === 1){ c.st = 0; h.say(c, 'A double 1: you fall off the bridge.'); return; } if(fd.length === 2 && fd[0] === 1 && fd[1] === 1){ f.foes[0].st = 0; h.say(c, 'A double 1: the Dark Elf falls off the bridge.'); } },
  arrow267(c, st, f, h){ const y = f.yd || [], x = f.foes.find(z => z.st > 0), fd = x && f.fd && f.fd[x.id] || []; if(y.length === 2 && y[0] === 1 && y[1] === 1){ c.st = 0; h.say(c, 'A double 1: a stray poisoned arrow hits you.'); return; } if(x && fd.length === 2 && fd[0] === 1 && fd[1] === 1){ x.st = 0; h.say(c, `A double 1: a stray poisoned arrow hits the ${x.n}.`); } },
  gryphonFire(c, st, f, h){ const fd = f.fd && f.fd[f.foes[0].id] || []; if(fd.length === 2 && fd[0] === 1 && fd[1] === 1){ c.st = 0; h.say(c, 'A double 1: the Gryphon\u2019s fiery breath burns you.'); } },
};
fnx.climb315 = (c, s, h) => [{t:'dice', d:'1d6', k:'t1', q:'Throw 1 of 12: 4 or under is a good throw'}, fn('cl12', {i:1, ok:0, need:8, w:30, fail:[end('dead', 'Spotted by an archer in the watchtower and shot.')]})];
fnx.climb364 = (c, s, h) => [{t:'dice', d:'1d6', k:'t1', q:'Throw 1 of 12: 1 to 4 is a good throw'}, fn('cl12', {i:1, ok:0, need:8, w:224, fail:[end('dead', 'You fall into the deadly slime.')]})];
fnx.cl12 = (c, s, h) => { const F = F0(c), ok = num(s.ok) + (num(F.t1) <= 4 ? 1 : 0), i = num(s.i);
  if(i >= 12){ h.say(c, `${ok} good throws out of 12.`); return ok >= num(s.need) ? A(s.w) : A(s.fail); }
  return [{t:'dice', d:'1d6', k:'t1', q:`Throw ${i + 1} of 12 (${ok} good so far, ${s.need} needed)`}, fn('cl12', Object.assign({}, s, {i:i + 1, ok}))]; };
fnx.bat56 = (c, s, h) => [{t:'dice', d:'2d6', k:'bat', q:'Roll two dice for the vampire bat: a double and it bites you'}, fn('bat2')];
fnx.bat2 = (c, s, h) => { const F = F0(c), r = (c.g && c.g.lastDice) || null; return [fn('batChk')]; };
fnx.batChk = (c, s, h) => [];
fnx.dbl3 = (c, s, h) => { const F = F0(c); F.d3 = 0; return [fn('dbl3a', s)]; };
fnx.dbl3a = (c, s, h) => { const F = F0(c); if(num(F.d3) >= 3) return A(s.w); return [{t:'dice', d:'1d6', k:'dA', q:`Arrow ${num(F.d3) + 1} of 3: the first die`}, {t:'dice', d:'1d6', k:'dB', q:'The second die: a double and the arrow hits'}, fn('dbl3b', s)]; };
fnx.dbl3b = (c, s, h) => { const F = F0(c); F.d3 = num(F.d3) + 1; if(num(F.dA) === num(F.dB)){ c.st = num(c.st) - 2; h.say(c, 'A double: the arrow hits, \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'Shot from the watchtower.')]; } else h.say(c, 'The arrow misses.'); return [fn('dbl3a', s)]; };
fnx.bat56 = (c, s, h) => [{t:'dice', d:'1d6', k:'bA', q:'The vampire bat: the first die'}, {t:'dice', d:'1d6', k:'bB', q:'The second die: a double and it bites you'}, fn('batB')];
fnx.batB = (c, s, h) => { const F = F0(c); if(num(F.bA) === num(F.bB)) return [stDieS('the vampire bat\u2019s bite')]; h.say(c, 'No double: the bat misses.'); return []; };
fnx.swamp = (c, s, h) => [{t:'dice', d:'1d6', k:'sA', q:'Stab at the creature: the first die'}, {t:'dice', d:'1d6', k:'sB', q:'The second die: a double chops off its arm'}, fn('swampB')];
fnx.swampB = (c, s, h) => { const F = F0(c); if(num(F.sA) === num(F.sB)) return [lk(1, 'escaping the swamp'), to(201)]; c.st = num(c.st) - 2; h.say(c, 'No double: \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'Dragged under the swampy pool.')]; return [fn('swamp')]; };
fnx.six328 = (c, s, h) => { F0(c).o328 = 0; return [fn('six2', s)]; };
fnx.six2 = (c, s, h) => [{t:'dice', d:'1d6', k:'oA', q:`The Orc that strikes (${num(F0(c).o328)} of 2 struck so far)`}, {t:'dice', d:'1d6', k:'oB', q:'Where you parry: a match and you wound that Orc'}, fn('six3', s)];
fnx.six3 = (c, s, h) => { const F = F0(c); if(num(F.oA) === num(F.oB)){ F.o328 = num(F.o328) + 1; h.say(c, 'You parry and wound one of the Orcs.'); if(num(F.o328) >= 2){ h.say(c, 'The others all run away.'); return [to(s.w)]; } } else { c.st = num(c.st) - 1; h.say(c, 'You are hit: \u22121 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'The six Orcs cut you down.')]; } return [fn('six2', s)]; };
fnx.earth395 = (c, s, h) => [{t:'dice', d:'1d6', k:'e1', q:'The Earthshakers\u2019 positions: first die'}, {t:'dice', d:'1d6', k:'e2', q:'Second die'}, {t:'dice', d:'1d6', k:'e3', q:'Third die'}, {t:'dice', d:'1d6', k:'r1', q:'Your run past them: first die'}, {t:'dice', d:'1d6', k:'r2', q:'Second die'}, {t:'dice', d:'1d6', k:'r3', q:'Third die'}, fn('earth2', s)];
fnx.earth2 = (c, s, h) => { const F = F0(c); const hit = [1, 2, 3].some(i => num(F['e' + i]) === num(F['r' + i])); return hit ? [end('dead', 'An Earthshaker touches you.')] : [to(s.w)]; };
delete fnx.climb315b; delete fnx.batRoll; delete fnx.swamp2; delete fnx.swamp3; delete fnx.bat2; delete fnx.batChk;
const LIFE = (c, st, f, h) => { const F = F0(c); if(num(c.st) <= 0 && F.sp_life && !F.lifeUsed){ F.lifeUsed = 1; c.st = 4; c.sk = Math.max(1, num(c.sk) - 1); f.foes.forEach(x => { x.st = 0; }); h.say(c, 'The Spell of Life: you carry on as though you had won, Stamina 4, and lose 1 Skill.'); } };
/* every fight in the book gets the Spell of Life check after its own round hook */
const HOOKS = {life_none:(c, st, f, h) => { LIFE(c, st, f, h); }};
(function wrap(x){ if(Array.isArray(x)) return x.forEach(wrap); if(!x || typeof x !== 'object') return; if(x.t === 'fight'){ const base = x.onRound; const name = 'life_' + (base || 'none'); if(!HOOKS[name]) HOOKS[name] = (c, st, f, h) => { if(base){ const r = fnx[base](c, st, f, h); if(Array.isArray(r)) return r; } LIFE(c, st, f, h); }; x.onRound = name; } for(const k in x) if(k !== 't') wrap(x[k]); })(Object.values(S).map(v => v.s));
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have the Shining Sword, leather armor and a simple cloak, a backpack, Provisions for five meals and Tabasha the Bazouk. Astragal has no potions for you.'), fn('pickTab'), to(1));
const book0 = {id:'ff:30', sys:'ff', title:'Chasms of Malice', series:'Fighting Fantasy', start:'start', S, fn:Object.assign(fnx, HOOKS), fnDice:{}, rulings:[], eatAny:4, potion:false, prov0:5,
  kit:['Leather Armor', 'Cloak', 'Backpack'], weapon:c => F0(c).noSword ? 'No Sword' : 'The Shining Sword',
  kitText:'The Shining Sword, leather armor, a simple cloak, a backpack and Provisions for five meals. No potion: you have Tabasha the Bazouk instead.',
  startLine:'Tancred\u2019s heir must cross the Chasms of Malice to recover the Shield and destroy Orghuz and his Seven Khuddam.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c), o = []; if(!tabOK(c)) return o;
    o.push([`Call on Tabasha for a meal of Provisions (${tabLeft(c)} calls left)`, [fn('tabMeal')]]);
    if(!F.tabRest && F.tabWhich) o.push([`Call on Tabasha to restore your Initial ${F.tabWhich === 'luck' ? 'Luck (+1 Initial Luck)' : 'Skill'} (once only)`, [fn('tabRestore')]]);
    return o; },
  test(c, t){ const F = F0(c); if(t === 'khAll') return khLeft(c) === 0; if(t === 'tabOK') return tabOK(c); },
  fightActs(c, st, f){ const F = F0(c); return hasI(c, 'Feelbrethren Ring') && !F.ringUsed && !f._ring ? [{label:'Use the Feelbrethren Ring: you lose no Stamina in this fight', noRoll:true, run:(c, f, r, H) => { F0(c).ringUsed = 1; f._ring = 1; H.say(c, 'The ring hides you: you lose no Stamina in this fight.'); }}] : []; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foeDmg' && f && f._ring) return 0;
    if(kind === 'sk' && F.noSword) return v - 2;
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Tabasha', F.noTab ? 'cannot be called beyond 364' : `${tabLeft(c)} of 9 calls left${F.tabWhich ? `; restores ${F.tabWhich === 'luck' ? 'Luck' : 'Skill'}${F.tabRest ? ' (used)' : ''}` : ''}`]);
    r.push(['Khuddam left', KH.filter(n => !F['kh_' + n]).join(', ') || 'none']);
    r.push(['Fuel', F.everwood ? 'the Everlasting Wood' : String(num(F.fuel))]);
    const ab = [F.ab_sense && 'Sensefight', F.tempered && 'Sword tempered in the Heartflame', F.sp_dark && 'Spell of Darksight', F.sp_pit && 'Casting to the Bottomless Pit', F.sp_life && !F.lifeUsed && 'Spell of Life', hasI(c, 'Feelbrethren Ring') && !F.ringUsed && 'Feelbrethren Ring'].filter(Boolean);
    if(ab.length) r.push(['Abilities', ab.join(', ')]);
    return r; }
};
window.BOOKS.ff30 = book0;
})();
