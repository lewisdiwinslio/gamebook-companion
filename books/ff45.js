/* Peter Darvill-Evans, Spectral Stalkers (Fighting Fantasy 45, Puffin, 1991). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why, o) => Object.assign({t:'lk', n, why}, o||{}), sk = (n, why, o) => Object.assign({t:'sk', n, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fn = (f, o) => Object.assign({t:'fn'}, o||{}, {f});
const K = (f, o) => fn(f, o);
const luck = (y, n, q) => fn('lkT', {y:A(y), n:A(n), q});
const SK = (y, n, q, mod) => fn('skT', {y:A(y), n:A(n), q, mod:mod||0});
const SK2 = (y, n, q, add) => fn('skLt', {y:A(y), n:A(n), q, add:add||0});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fight = (foes, o) => fight0(foes, o);
const end = (k, x) => ({t:'end', k, x});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const prov = n => ({t:'prov', n});
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const cnt = (c, n) => inv(c).filter(x => x === n).length;
const dz = (k, d, q) => ({t:'dice', d, k, q});
def(1, ch('The dying creature’s bundle.', ['Put it in your backpack and go on', 207], ['Unwrap it and look', 316]));
def(2, K('trail', {n:1}), ch('The Aleph is grey and cloudy.', ['Walk towards the water', 92], ['Walk towards the plains', 116]));
def(3, K('trail', {n:1}), st(-2, 'subdued and kicked'), to(301));
def(4, {t:'eat', n:4, q:'You may eat a meal before the climb'}, iff('has:Ophidian armour', 321, 254));
def(5, ch('Night falls by the inn.', ['Go into the inn', 222], ['Use the Aleph', 283]));
def(6, ch('The Dragon librarian.', ['Show her the sphere', 395], ['Ask about Globus and the Spectral Stalkers', 93], ['Attack her', 340]));
def(7, to(291));
def(8, fight(foe('Barogkaz', 9, 13, {hum:1}), {rounds:3, after:[K('harp8')], win:[K('harp8')], note:'After three rounds the citadel guards subdue him'}));
def(9, fight(foe('Necromon', 7, 6, {hum:1}), {postRound:'gaze9', rounds:2, after:[st(-2, 'the cleaver gashes your shoulder'), to(366)], win:[st(-2, 'the cleaver gashes your shoulder'), to(366)], note:'After each round roll two dice: more than your Skill and his gaze holds you. After two rounds you can back out of the door'}));
def(10, gold(10), item('Ring with a blue gem'), note('The blue gem: swallow it at any time, once, to restore up to 6 Stamina.'), to(124));
def(11, ch('The Ranganathans want to take you to pieces.', ['Fight them off', 328], ['Look for a way out', 74]));
def(12, {t:'eat', n:4, q:'You may eat a meal on the ledge'}, ch('Two paths up from the ledge.', ['The right-hand path, towards the towers', 130], ['The left-hand path', 146]));
def(13, K('golem13'));
def(14, to(333));
def(15, ch('Three doorways; the marked one ahead.', ['Straight on, towards the daylight', 305], ['To your right', 367], ['To your left', 206]));
def(16, end('fail', 'The Tyrant takes the Aleph, and you are the new Tyrant of this barren world.'));
def(17, to(336));
def(18, K('trail', {n:1}), st(4, 'Grondel’s meal'), item('Ring of Light'), to(377));
def(19, K('r4lt', {y:194, n:84}));
def(20, ch('Four doorways; you face the marked one.', ['Through the door you are facing', 257], ['The door behind you', 329], ['The door to your right', 335], ['The door to your left', 78]));
def(21, ch('Syzuk’s soldiers climb on to the dais.', ['Fight them', 139], ['Wait for them to capture you', 85], ['Escape back into the mouth of the stone skull', 348]));
def(22, K('climb22'));
def(23, ch('Semeion’s last advice.', ['Ask Semeion for a weapon', 182, '!armed'], ['Lose yourself in the Aleph', 234]));
def(24, ch('The Baron’s daughter in the cage.', ['Wait for the Conjuror', 137], ['Use the Aleph', 63]));
def(25, ch('Globus demands the Aleph.', ['Hand the Aleph to Globus', 338], ['Keep it', 172]));
def(26, ch('The chamber of the glowing boulder; you face the marked door.', ['The door you are facing', 224], ['The door behind you', 101], ['The door to your left', 367], ['The door to your right', 187]));
def(27, to(185));
def(28, lk(1, 'driving off the Black Shadow'), to(318));
def(29, K('trail', {n:1}), ch('The Ziggurat World.', ['Wait to see who is coming', 370], ['Walk towards the cliffs', 190]));
def(30, R6([[1, 1, [to(145)]], [2, 2, [to(135)]], [3, 3, [to(145)]], [4, 4, [to(135)]], [5, 5, [to(145)]], [6, 6, [to(135)]]], 'Roll one die: even or odd'));
def(31, ch('The slab shakes; jump!', ['Leap back to the bank', 279], ['Leap forwards into the doorway', 311]));
def(32, end('fail', 'Caught between two black warriors, you lose the game.'));
def(33, prov(1), note('The honeycake: a meal that restores up to 4 Stamina.'), ch('Friend or enemy of Globus?', ['His friend', 266], ['His enemy', 304]));
def(34, K('cold34'), to(262));
def(35, to(4));
def(36, ch('The Feliti’s procession.', ['Greet them', 251], ['Jump down and run out of the garden', 323]));
def(37, lk(1, 'no one sees you'), to(190));
def(38, iff('has:Glowcandle|has:Ring of Light', 87, 241));
def(39, K('dash39'), to(258));
def(40, ch('A sword in the cellar.', ['Take the sword', [K('newWpn', {n:'Sword'})], '!armed'], ['Leave it', []]), ch('The circular inn sign.', ['Take the inn sign', [item('Inn sign')]], ['Leave it', []]), to(283));
def(41, ch('Friend or enemy of Globus?', ['His friend', 88], ['His enemy', 304]));
def(42, R6([[1, 2, [to(156)]], [3, 4, [to(354)]], [5, 6, [to(234)]]], 'Roll one die'));
def(43, to(53));
def(44, to(316));
def(45, ch('You face the triangle under a circle.', ['The door in front of you', 122], ['The door behind you', 224], ['The door to your right', 187], ['The door to your left', 247]));
def(46, lk(1, 'no Black Shadows left'), to(214));
def(47, gold(5), K('trail', {n:1}), to(63));
def(48, sk(-1, 'the itching spores'), to(148));
def(49, flag('ballDead'), to(375));
def(50, K('trail', {n:1}), to(190));
def(51, ch('A man draws his sword at the inn door.', ['Prepare to fight him', 278], ['Raise your open hands in peace', 319]));
def(52, st(4, 'the Feliti’s food'), ch('The Jewel of Sleep.', ['Take it and use the Aleph', [item('Jewel of Sleep'), to(365)]], ['Wait in the garden', 334]));
def(53, st(-3, 'the Serpent’s venom'), item('Rope'), ch('At the cave mouth.', ['Explore the right-hand tunnel', 152], ['Climb down with the rope and make for the cliffs', 4]));
def(54, {t:'stD', d:'3d6', why:'the Spectral Stalkers’ onslaught'}, to(392));
def(55, K('trail', {n:1}), R6([[1, 1, [to(126)]], [2, 2, [to(105)]], [3, 3, [to(126)]], [4, 4, [to(105)]], [5, 5, [to(126)]], [6, 6, [to(105)]]], 'Roll one die: even or odd'));
def(56, drop('Clown puppet'), to(296));
def(57, ch('The Minstrel’s bloody revenge.', ['Decline and walk away', 342], ['Go with him to the citadel', 213]));
def(58, st(-3, 'embalming fluid'), to(189));
def(59, to(185));
def(60, to(12));
def(61, ch('Where will the Aleph take you?', ['To someone who can explain the objects you have collected', 354], ['To the end of your quest', 234]));
def(62, to(336));
def(63, R6([[1, 1, [to(126)]], [2, 2, [to(115)]], [3, 3, [to(126)]], [4, 4, [to(115)]], [5, 5, [to(126)]], [6, 6, [to(115)]]], 'Roll one die: even or odd'));
def(64, lk(1, 'the Black Shadow falls'), to(318));
def(65, ch('Semeion knows the Aleph.', ['Ask about the objects you have collected', 235], ['Ask about Globus', 308]));
def(66, ch('Mayrek’s Clay Golem comes for you.', ['Use the vial of Siccator', 204, 'has:Siccator'], ['Stand and fight', 131], ['Run away', 13]));
def(67, to(189));
def(68, K('fel68'));
def(69, ch('Four doorways; you face the marked one.', ['The doorway you are facing', 317], ['The doorway behind you', 15], ['The doorway to your right', 285], ['The doorway to your left', 367]));
def(70, ch('A Black Shadow scuttles down at you.', ['Strike with the silver dagger', 28, 'has:Silver dagger'], ['Use your sword', 106]));
def(71, drop('Siccator'), to(245));
def(72, to(163));
def(73, to(366));
def(74, st(-4, 'the Ranganathans’ fingers'), ch('Back at the crossroads.', ['Take one corridor', 164], ['Take another', 243], ['Take the third', 373]));
def(75, SK2(349, 242, 'Roll two dice and add 2: less than your Skill and you jump clear', 2));
def(76, SK2(161, 387, 'Roll two dice: less than your Skill and you grab a harness'));
def(77, ch('The bank of acid-spraying glass flowers.', ['Go back to the path and the Silica Serpent', 162], ['Cut through the flowers with your sword', 390], ['Use your Umbrella', 208, 'has:Umbrella'], ['Go through in your Ophidian armour', 62, 'has:Ophidian armour']));
def(78, ch('The chamber of the cold camp fire; you face the marked door.', ['The door facing you', 285], ['The door behind you', 122], ['The door to your right', 257], ['The door to your left', 247]));
def(79, to(195));
def(80, iff('f:horned', 381, [flag('horned'), to(46)]));
def(81, ch('Which white pawn moves?', ['The warrior on G6 moves to G5', 398], ['The warrior on E6 moves forward to D6', 303], ['You move', 326]));
def(82, end('fail', 'The Spectral Stalkers seize you, and Globus has the Aleph.'));
def(83, ch('The bronze plate of the Hunt of the Gods.', ['Buy it for 3 Gold Pieces', [gold(-3), item('Bronze plate')], 'afford:3'], ['Leave it', []]), to(30));
def(84, end('dead', 'You drown in the cold sea.'));
def(85, to(215));
def(86, luck(299, 399));
def(87, {t:'eat', n:4, q:'You may eat a meal'}, ch('The little clown in his glass sphere.', ['Take him with you', [item('Clown puppet')]], ['Leave him', []]), to(61));
def(88, to(388));
def(89, to(40));
def(90, end('dead', 'The poisonous smog overcomes you.'));
def(91, R6([[1, 1, [to(156)]], [2, 2, [to(145)]], [3, 3, [to(156)]], [4, 4, [to(145)]], [5, 5, [to(156)]], [6, 6, [to(145)]]], 'Roll one die: even or odd'));
def(92, ch('The sea and the cliff path.', ['Take the path up the cliff', 12], ['Go down to the shore and the vast bubbles', 230]));
def(93, ch('The Directory of Wizards.', ['Follow the Dragon’s pointing finger', 373], ['Explore the corridors another way', 275]));
def(94, to(306));
def(95, {t:'stD', d:'1d6', why:'the fall into the pit'}, ch('Back at the carved design.', ['Press the right eye', 290], ['Press the left eye', 216], ['Go back along the tunnel', 122]));
def(96, ch('The Grappler comes for you.', ['Use Extinguisher', 280, 'has:Extinguisher'], ['Fight', 389]));
def(97, ch('The innkeeper’s sword.', ['Take it', [K('newWpn', {n:'Sword'})], '!armed'], ['Leave it', []]), K('trail', {n:1}), K('trT', {y:5, n:307}));
def(98, end('dead', 'The twentieth step fries you.'));
def(99, K('leech99'));
def(100, lk(1, 'Mayrek’s box', {init:1}), gold(5), to(211));
def(101, ch('Three doorways; you face the marked one.', ['The portal in front of you', 367], ['The one behind you', 317], ['The one to your right', 26]));
def(102, to(140));
def(103, ch('Wayland’s bottle.', ['Drink from it', 356], ['Decline', 175]));
def(104, fight(foe('Vaskind', 7, 9, {hum:1}), {rounds:2, after:[K('trail', {n:1}), K('trT', {y:60, n:300})], win:[K('trail', {n:1}), K('trT', {y:60, n:300})]}));
def(105, ch('Felice beckons you backstage.', ['Go backstage with her', 310], ['Jump from the stage into the crowd', 177]));
def(106, K('r4sl', {y:64, n:394}));
def(107, {t:'stD', d:'1d6', why:'Metron’s sparks'}, K('trail', {n:1}), to(42));
def(108, ch('Necromon wants a little of your life-force.', ['Agree', 249], ['Insist that you must leave', 9]));
def(109, end('dead', 'The whole pack of Feliti fall upon you.'));
def(110, luck(238, 287));
def(111, lk(1, 'the Oracle’s charm'), ch('The Oracle has gone.', ['Leave by the cave’s exit', 83], ['Use the Aleph', 30]));
def(112, lk(1, 'they mean to take you alive'), to(291));
def(113, st(4, 'bread and meat'), luck(79, 312, 'Test your Luck: heads down for water'));
def(114, to(133));
def(115, ch('The guards come to chain you with Grondel.', ['Produce the rune-inscribed wheel-hub', 331, 'has:Wheel-hub'], ['Fight', 3], ['Surrender', 301]));
def(116, ch('A stray animal runs at you.', ['Advance to intercept it', 276], ['Take the cliff-face path', 12]));
def(117, K('snake117'));
def(118, to(392));
def(119, fight(foe('Barogkaz', 9, 13, {hum:1}), {rounds:5, after:193, win:193, note:'If you are still alive after five rounds, the fight ends'}));
def(120, to(291));
def(121, st(-2, 'the fall into the fire-pit'), R6([[1, 1, [to(36)]], [2, 2, [to(51)]], [3, 3, [to(36)]], [4, 4, [to(51)]], [5, 5, [to(36)]], [6, 6, [to(51)]]], 'Roll one die: even or odd'));
def(122, ch('The fountain of the bull-headed man.', ['Drink from the basin', 277], ['Do not drink', 20]));
def(123, to(336));
def(124, R6([[1, 1, [to(105)]], [2, 2, [to(180)]], [3, 3, [to(105)]], [4, 4, [to(180)]], [5, 5, [to(105)]], [6, 6, [to(180)]]], 'Roll one die: even or odd'));
def(125, ch('The wounded Mercurial.', ['Carry him to the shelter of the woods', 37], ['Leave him and make for the cliffs', 190]));
def(126, ch('The silent hunt.', ['Stand in the hunters’ path', 76], ['Stand well clear', 358]));
def(127, ch('Lost Property, the robot.', ['Trade with the robot', 225], ['Go through the EXIT doorway', 185]));
def(128, st(6, 'the liquid food'), to(189));
def(129, st(-4, 'the Spectral Stalker’s talons'), K('trail', {n:1}), to(44));
def(130, ch('The crags and the towers.', ['Investigate the nearby tower', 353], ['Make for the distant cliff', 214]));
def(131, K('golem131'));
def(132, lk(1, 'Semeion’s gift'), item('Talisman'), note('The Talisman: while you have it, your Trail score counts 2 points lower.'), to(308));
def(133, st(-2, 'dashed against the rocks'), to(53));
def(134, to(365));
def(135, ch('The Minstrel and the boar-faces.', ['Remain hidden', 233], ['Come to the Minstrel’s aid', 265]));
def(136, to(31));
def(137, ch('The Conjuror is a Vampire.', ['Leap from the careering wagon', 289], ['Attack him with the silver dagger', 231, 'has:Silver dagger'], ['Defend yourself as best you can', 382]));
def(138, ch('Forced out into the icy water.', ['Use the Siccator', 357, 'has:Siccator'], ['Swim for it', 19]));
def(139, fight(foe('Skeletal Warrior', 9, 4, {hum:1}), {win:[K('trail', {n:1}), ch('More are coming; you cannot fight them all.', ['Surrender', 85], ['Run into the mouth of the stone skull', 348])]}));
def(140, ch('The fungus-covered door.', ['Peel it off with your bare hands', 347], ['Hack at it with your sword', 48, 'armed'], ['Burn it with the Heatsword', 181, 'has:Heatsword']));
def(141, drop('Siccator'), st(-2, 'the Golem’s blow'), ch('The Golem is still wet.', ['Run', 13], ['Fight', 131]));
def(142, to(190));
def(143, K('r3lt', {y:212, n:372}));
def(144, K('rot144'), to(245));
def(145, ch('Metron the Mapmaker calls you out.', ['Step out of the chamber', 253], ['Stay inside it', 42]));
def(146, ch('A Silica Serpent snagged in the gully.', ['Approach it', 184], ['Hide and wait', 229]));
def(147, st(-1, 'the bucket'), ch('Wayland laughs at you.', ['Attack him', 59], ['Answer his question', 103]));
def(148, ch('Two closed doors.', ['The door with light beyond it', 324], ['The door to darkness', 202]));
def(149, to(15));
def(150, fight(foe('First Wood Elf', 8, 6, {hum:1}), {win:[fight(foe('Second Wood Elf', 7, 7, {hum:1}), {win:[K('trail', {n:1}), to(125)]})]}));
def(151, R6([[1, 1, [to(105)]], [2, 2, [to(115)]], [3, 3, [to(126)]], [4, 4, [to(135)]], [5, 5, [to(145)]], [6, 6, [to(234)]]], 'Roll one die'));
def(152, K('armour152'), ch('The Ophidian pipes.', ['Take the pipes', [item('Pipes')]], ['Leave them', []]), lk(1, 'down the escarpment safely'), to(4));
def(153, {t:'stD', d:'1d6+3', why:'the Spider’s venom'}, K('run153'));
def(154, to(272));
def(155, ch('The glowing bronze hub of the wheel.', ['Keep it', [item('Wheel-hub')]], ['Leave it', []]), R6([[1, 1, [to(36)]], [2, 2, [to(51)]], [3, 3, [to(36)]], [4, 4, [to(51)]], [5, 5, [to(36)]], [6, 6, [to(51)]]], 'Roll one die: even or odd'));
def(156, ch('The grim fortress in the gorge.', ['Go through the castle doorway', 391], ['Use the Aleph', 61]));
def(157, to(91));
def(158, K('gem158'), to(258));
def(159, {t:'eat', n:4, q:'You may eat a meal of your own'}, to(195));
def(160, luck(374, 210));
def(161, item('Hunting-Horn'), ch('The god’s Hunting-Horn.', ['Sound it', 209], ['Stow it in your backpack', 358]));
def(162, iff('has:Pipes', 288, 343));
def(163, fight0(foe('Logic Dog', 10, 99), {noDmg:true, rounds:3, after:[K('trail', {n:1}), to(282)], note:'You cannot hit the Logic Dog: after three rounds its master calls it off'}));
def(164, ch('The Lost Property sign.', ['Walk down the stairs', 127], ['Continue along the corridor', 373]));
def(165, st(-2, 'the Lithogen’s digestive fluid'), to(341));
def(166, end('dead', 'The poisoned water rots your flesh.'));
def(167, ch('Fangs in the dark.', ['Go on into the cave', 293], ['Turn back to the door', 244]));
def(168, ch('The face-shaped maze carved in the wall.', ['Press the right eye', 290], ['Press the left eye', 216], ['Do nothing and wait', 95]));
def(169, K('trail', {n:1}), ch('The Spectral Stalker fades.', ['Return to the walled garden', 334], ['Make for the fortress', 379], ['Use the Aleph', 365]));
def(170, ch('The Mantir wants payment for his Colepod.', ['Pay him', 270], ['Accept the duel', 223]));
def(171, to(81));
def(172, ch('Globus summons the Spectral Stalkers.', ['Break into the Prism with your weapon', 82], ['Throw the Aleph at the Prism', 268], ['Pass the Aleph to him through the Prism', 396]));
def(173, drop('Hunting-Horn'), to(375));
def(174, st(-2, 'thrown from the Colepod'), to(41));
def(175, ch('Wayland knows the Aleph.', ['Leave the Library in Limbo', 27], ['Tell him how you came by it', 267]));
def(176, K('trail', {n:1}), K('trT', {y:17, n:300}));
def(177, K('trail', {n:1}), ch('The Conjuror’s wagon pulls away.', ['Jump on to the back of the wagon', 24], ['Use the Aleph', 63]));
def(178, K('down4'), K('trail', {n:1}), K('trT', {y:7, n:300}));
def(179, to(308));
def(180, ch('A Glowcandle for a Gold Piece.', ['Buy one', [gold(-1), item('Glowcandle')], 'afford:1'], ['Do not buy', []]), ch('The villagers’ lost potter.', ['Go to the village and offer help', 66], ['Set off across the dunes the other way', 117]));
def(181, K('r4le', {y:274, n:90}));
def(182, ch('Semeion’s old sword.', ['Take it', [K('newWpn', {n:'Sword'})], '!armed'], ['Leave it', []]), to(234));
def(183, ch('The Hunting-Horn in the grass.', ['Keep it', [item('Hunting-Horn')]], ['Leave it', []]), ch('The horn.', ['Sound it', 209, 'has:Hunting-Horn'], ['Go on', 358]));
def(184, SK2(94, 240, 'Roll two dice: less than your Skill and you dodge the venom'));
def(185, ch('The door from Nowhere to Somewhere.', ['Think of your home, Khul', 51], ['Imagine the Ziggurat World', 234], ['Think of the Aleph and let it choose', 21]));
def(186, ch('The glowing skeleton bars the tunnel.', ['Turn back', 257], ['Advance towards it', 385]));
def(187, ch('The chamber with the downward arrow; you face the marked door.', ['The door before you', 224], ['The door behind you, down the stairs', 297], ['The door to your right', 329], ['The door to your left', 26]));
def(188, lk(-1, 'something precious lost'), to(211));
def(189, ch('The antechamber of the Vitreous Citadel.', ['The dark doorway', 118], ['The room with the huge cube', 302]));
def(190, ch('The view from the treetop.', ['Walk towards the water', 92], ['Walk towards the plains', 116], ['Use the Aleph', 2]));
def(191, fight(foe('Syzuk', 8, 10, {hum:1}), {win:155}));
def(192, ch('The base of the tower.', ['Go out with the freed prisoners', 333], ['Go alone through the trapdoor', 140]));
def(193, to(91));
def(194, to(12));
def(195, ch('Luminous eyes in the dark room.', ['Throw yourself at the intruder', 271], ['Keep still and watch', 344]));
def(196, end('dead', 'You fall into a Shadowlings’ hatchery.'));
def(197, to(282));
def(198, ch('The talking door asks for four gold coins.', ['Put 4 Gold Pieces in the slot and go in', [gold(-4), to(147)], 'afford:4'], ['Push the door open at once', 286], ['Look for a way out of the Library', 27]));
def(199, to(291));
def(200, ch('A voice from the cocoon.', ['Try to free whoever is inside', 339], ['Leave this room', 45]));
def(201, item('Extinguisher'), ch('Heavy footsteps approach.', ['Wait for whatever is coming', 96], ['Throw some switches and leap on to the platform', 151]));
def(202, iff('has:Glowcandle|has:Colepod Lantern|has:Ring of Light', 351, 167));
def(203, K('setSt', {n:1}), to(380));
def(204, SK2(337, 141, 'Roll two dice: less than your Skill and the Siccator lands on the Golem'));
def(205, K('setSt', {n:2}), to(392));
def(206, st(-1, 'exhaustion'), SK2(69, 153, 'Roll two dice: less than your Skill and you break free of the web'));
def(207, ch('A dark figure forms in the air.', ['Stand and watch it arrive', 129], ['Run for a hiding-place in the forest', 44]));
def(208, K('umbrella208'), drop('Umbrella'), to(336));
def(209, K('trail', {n:1}), ch('The crone in the circle of fires.', ['Attack her', 273], ['Question her', 314]));
def(210, K('dropWeapon'), to(41));
def(211, R6([[1, 1, [to(248)]], [2, 2, [to(105)]], [3, 3, [to(248)]], [4, 4, [to(105)]], [5, 5, [to(248)]], [6, 6, [to(105)]]], 'Roll one die: even or odd'));
def(212, to(386));
def(213, ch('The Minstrel’s harp holds the court.', ['Go on watching his tricks', 119], ['Try to stop him', 8]));
def(214, st(-1, 'the Lithogen’s spray'), ch('Stuck on the Lithogen’s tongue.', ['Throw the spherical map into its throat', 281, 'has:Spherical map'], ['Cut through its tongue', 341]));
def(215, ch('Syzuk begs for help.', ['Give him the Corrective fluid', 384, 'has:Corrective fluid'], ['Help him without the Fluid', 191], ['Finish him and bundle him out of the chariot', 155]));
def(216, ch('The Logic Dog’s riddle.', ['Say it will attack you', 320], ['Say it will let you pass', 72]));
def(217, ch('What do you think of as the Aleph takes you?', ['Someone who can explain your objects', 354], ['More objects on your travels', 156], ['The end of your quest', 234]));
def(218, ch('Two tunnels from the cave.', ['The left tunnel', 43], ['The right tunnel', 152]));
def(219, st(-4, 'dragged by the Feliti'), ch('Night has fallen.', ['Back to the garden', 334], ['Towards the fortress', 379], ['Use the Aleph', 365]));
def(220, to(308));
def(221, end('dead', 'The twentieth step fries you.'));
def(222, ch('Supper is waiting.', ['Eat it', 113], ['Leave it', 159]));
def(223, K('duel223'));
def(224, K('flint224'), ch('Which doorway did you run for?', ['The one you were facing', 26], ['The one behind you', 329], ['The one to your right', 247], ['The one to your left', 187]));
def(225, K('robot225'), to(185));
def(226, to(31));
def(227, K('trail', {n:2}), to(23));
def(228, to(124));
def(229, ch('The Ophidians lead the Serpent away.', ['Follow them', 369], ['Wait, then go on to the cliff', 4]));
def(230, K('sea'), ch('The Vaskind advance.', ['Surrender', 261], ['Defend yourself', 104]));
def(231, fight(foe('Vampire', 9, 13, {hum:1}), {win:[lk(1, 'nothing broken'), item('Calling-card'), to(63)]}));
def(232, ch('The doorway wants you to plead.', ['Plead for your life', 362], ['Stay silent', 31]));
def(233, ch('The Minstrel is dead.', ['Look more closely', 363], ['Use the Aleph', 91]));
def(234, K('trT', {y:29, n:300}));
def(235, K('items235'));
def(236, fight(foe('Were-cat', 8, 10, {hum:1}), {rounds:4, after:47, win:47, note:'After four rounds the crowd storms the stage'}));
def(237, to(386));
def(238, to(125));
def(239, K('trail', {n:1}), K('trT', {y:89, n:307}));
def(240, {t:'stD', d:'1d6', why:'the Serpent’s acid'}, to(306));
def(241, K('trail', {n:1}), ch('The toys come alive.', ['Climb out of the window', 322], ['Make a stand', 350]));
def(242, {t:'stD', d:'1d6', why:'the Colepod’s horn'}, to(41));
def(243, ch('The Office of the Artefacts Specialist.', ['Push the door open and walk in', 147], ['Knock and wait', 198], ['Look for a way out of the Library', 27]));
def(244, {t:'stD', d:'1d6', why:'the Shadowlings, one point a minute'}, to(324));
def(245, ch('Grondel begs for proof of other worlds.', ['Show him and the priest the Aleph', 18], ['Hurry into the shadows to use it', 377]));
def(246, ch('A Silica Serpent comes for the net.', ['Watch and wait', 142], ['Attack it while the Elves are away', 287]));
def(247, ch('The chamber of The End; you face the marked door.', ['The one in front of you', 329], ['The one to your right', 224], ['The one to your left', 78]));
def(248, ch('The Transporter Bay.', ['Flick switches and jump on the platform', 151], ['Hide', 352], ['Wait', 96]));
def(249, st(-2, 'the faintness'), K('r4le', {y:73, n:284}));
def(250, to(380));
def(251, ch('The Feliti prepare the Jewel of Sleep.', ['Use the Aleph and go', 365], ['Wait until the spell is cast', 52]));
def(252, to(12));
def(253, ch('Metron wants to measure something.', ['Offer him Cerod the Harp', 346, 'has:Harp'], ['Offer the clay ball that rattles', 49, ['has:Clay ball', '!f:ballDead']], ['Offer the god’s Hunting-Horn', 173, 'has:Hunting-Horn'], ['Let him see nothing', 375]));
def(254, K('climb254'));
def(255, to(263));
def(256, to(33));
def(257, K('beams257'), ch('Which doorway do you run for?', ['The marked one you were facing', 78], ['The one behind you', 122], ['The one to your left', 186], ['The one to your right', 285]));
def(258, st(-2, 'the twelfth step'), ch('Which is the next step to avoid?', ['The seventeenth', 98], ['The nineteenth', 221], ['The twentieth', 315]));
def(259, ch('The entry on Globus.', ['Look for a way out of the Library', 27], ['Look for someone who can tell you more about the Aleph', 243]));
def(260, to(65));
def(261, ch('Friend or foe of Globus?', ['His friend', 138], ['His enemy', 345]));
def(262, ch('The child’s bedroom at the top of the tower.', ['Stay in this room', 38], ['Use the Aleph', 61]));
def(263, ch('Mayrek’s reward.', ['The porcelain box with 5 Gold Pieces', 100], ['The plain ball of glazed clay', 368]));
def(264, luck(123, 343));
def(265, ch('The Minstrel asks you to come with him.', ['Run away into the forest', 157], ['Walk away along the road', 342], ['Go with him', 57]));
def(266, to(12));
def(267, to(185));
def(268, end('fail', 'The Aleph bounces off the Prism, and the Spectral Stalkers seize you.'));
def(269, gold(-2), item('Spherical map'), item('Pencil and paper'), ch('Metron is busy.', ['Return to the small chamber', 42], ['Use the Aleph', 217]));
def(270, K('pay270'));
def(271, lk(1, 'just in time'), ch('The Goblin’s silver dagger.', ['Keep it', [item('Silver dagger')]], ['Leave it', []]), to(40));
def(272, {t:'eat', n:4, q:'You may eat a meal'}, ch('The door in the tower.', ['Go on up the stairs', 70], ['Try the door', 199]));
def(273, lk(-1, 'the witch’s curse'), to(30));
def(274, to(148));
def(275, ch('A crossroads of four corridors.', ['The first corridor', 164], ['The second', 243], ['The third', 298], ['The fourth', 373]));
def(276, ch('A Colepod charges at you.', ['Thrust your sword into it', 160, 'armed'], ['Grapple it with your bare hands', 364], ['Jump out of its path', 75]));
def(277, {t:'restore', a:['st']}, to(20));
def(278, fight(foe('Innkeeper', 6, 5, {hum:1}), {win:97}));
def(279, end('dead', 'You topple into the moat and sink.'));
def(280, lk(1, 'Extinguisher works'), to(55));
def(281, drop('Spherical map'), K('r2le', {y:154, n:165}));
def(282, ch('Semeion invites you up.', ['Climb the staircase below his balcony', 260], ['Use the Aleph', 234]));
def(283, R6([[1, 1, [to(171)]], [2, 2, [to(180)]], [3, 3, [to(171)]], [4, 4, [to(180)]], [5, 5, [to(171)]], [6, 6, [to(180)]]], 'Roll one die: even or odd'));
def(284, end('dead', 'You die on Necromon’s table.'));
def(285, {t:'eat', n:4, q:'You may eat a meal under the tree'}, ch('The courtyard of the tree; you face the marked door.', ['The one in front of you', 153], ['The one behind you', 257], ['The one to your right', 317], ['The one to your left', 78]));
def(286, st(-2, 'the brass knocker'), ch('The door asks for four gold coins.', ['Pay 4 Gold Pieces and push again', [gold(-4), to(147)], 'afford:4'], ['Look for a way out of the Library', 27]));
def(287, K('ser', {id:'s287', sk:7, st:11, max:4, after:50, luckTo:110, name:'Silica Serpent'}));
def(288, to(336));
def(289, K('jump289'), lk(1, 'nothing broken'), item('Calling-card'), to(63));
def(290, ch('The floor shudders.', ['Stay and try the other button', 95], ['Go back along the tunnel', 122]));
def(291, iff('has:Clown puppet', 56, 205));
def(292, st(4, 'the brown drink'), to(215));
def(293, {t:'stD', d:'1d6', why:'the Shadowlings, one point a minute'}, ch('Two tunnels.', ['The one leading down', 196], ['The one leading up', 258]));
def(294, ch('The Wood Elves stare at you.', ['Produce the rune-inscribed wheel-hub', 313, 'has:Wheel-hub'], ['Greet them', 150]));
def(295, to(228));
def(296, ch('The freed captives want to escape.', ['Lead them down the outside staircase', 14], ['Go through the trapdoor', 192]));
def(297, end('dead', 'The stairs are an illusion over a crevasse.'));
def(298, ch('CLASSIFICATION DEPARTMENT: NO ADMITTANCE.', ['Go in', 11], ['Back to the crossroads: the first corridor', 164], ['The second', 373], ['The third', 243]));
def(299, to(53));
def(300, iff(['has:Clay ball', '!f:ballDead'], 325, 54));
def(301, ch('Shackled under the poisoned spout.', ['Share the Siccator with Grondel', 71, 'has:Siccator'], ['Put up your Umbrella', 144, 'has:Umbrella'], ['Leave Grondel and use the Aleph', 377], ['Wait in your chains', 166]));
def(302, ch('The figure in the block of ice.', ['Melt the ice with the Glowcandle', 376, 'has:Glowcandle'], ['Melt the ice with the Heatsword', 376, 'has:Heatsword'], ['Leave and take the dark doorway', 118]));
def(303, luck(228, 32));
def(304, to(388));
def(305, note('The boulder bears a map of Semeion’s maze (printed inside the book’s front cover).'), prov(1), note('A meal in a package on the boulder: eat it when you choose.'), ch('You wake at dawn.', ['Try Semeion’s maze again', 149], ['Use the Aleph', 234]));
def(306, ch('Only one Ophidian guards you.', ['Fight him and escape', 327], ['Remain a prisoner', 133]));
def(307, {t:'stD', d:'3d6', why:'the Spectral Stalkers’ onslaught'}, to(392));
def(308, ch('Semeion’s Telopticon.', ['Try the Telopticon', 332], ['Leave', 23]));
def(309, flag('horned'), prov(1), note('The honeycake: a meal that restores up to 4 Stamina.'), K('newWpn', {n:'Heatsword', dmg:3}), to(12));
def(310, ch('Felice pushes you to the back room.', ['Let yourself be shoved in', 24], ['Stand your ground and fight her', 236], ['Run back across the stage into the crowd', 361]));
def(311, to(189));
def(312, end('dead', 'Drugged, you are sold to the man-eating Goblins.'));
def(313, to(125));
def(314, ch('The Oracle wants two Gold Pieces.', ['Pay her', [gold(-2), to(111)], 'afford:2'], ['Do not pay', 273]));
def(315, ch('The cellar of storage jars.', ['Climb the stairs and go through the door', 189], ['Look in the jars', 355]));
def(316, ch('The endless Library.', ['Set off to search it', 275], ['Ring the bell', 6]));
def(317, ch('The vaulted chamber; you face the marked door.', ['The doorway before you', 101], ['The doorway behind you', 285], ['The left doorway', 153]));
def(318, to(296));
def(319, ch('The innkeeper of the Ghostly Visitors.', ['Fight him after all', 278], ['Accept his room', 222]));
def(320, ch('The Logic Dog will attack.', ['Argue with its reasoning', 197], ['Defend yourself', 163]));
def(321, ch('The Crystal Garden.', ['Take a path and face a Silica Serpent', 162], ['Force a way through the glass flowers', 77]));
def(322, end('dead', 'You fall into the gorge from the Nursery Tower.'));
def(323, ch('The Feliti surround you.', ['Fight', 68], ['Surrender', 219]));
def(324, ch('Necromon asks for your help.', ['Hear his proposal', 108], ['Decline and go on your way', 383]));
def(325, drop('Clay ball'), to(392));
def(326, ch('Your two possible moves.', ['To your left, F3', 295], ['Forward, to E4', 10]));
def(327, K('trail', {n:1}), fight(foe('Ophidian', 7, 7, {hum:1}), {rounds:3, after:359, win:35, note:'After three rounds the other Ophidians come'}));
def(328, fight(foe('First Ranganathan', 5, 6, {hum:1}), {win:[fight(foe('Second Ranganathan', 5, 5, {hum:1}), {win:[fight(foe('Third Ranganathan', 7, 7, {hum:1}), {win:[ch('A jar of Corrective Fluid.', ['Take it', [item('Corrective fluid')]], ['Leave it', []]), ch('Back to the crossroads.', ['One corridor', 164], ['Another', 243], ['The third', 373])]})]})]}));
def(329, ch('The moaning bundle.', ['Investigate', 200], ['Choose your exit', 45]));
def(330, K('r6lt', {y:212, n:372}));
def(331, ch('Grondel begs for proof of other worlds.', ['Show him and the priest the Aleph', 18], ['Hurry into the shadows to use it', 377]));
def(332, ch('Semeion can try to see inside Globus’s Citadel.', ['Whatever the cost', 99], ['Look at the Spectral Stalkers instead', 380], ['Go on with your travels', 23]));
def(333, to(146));
def(334, ch('Go to the Tyrant’s castle and kill him.', ['Go to the castle', 379], ['Use the Aleph', 365]));
def(335, ch('A dead end; the floor moves.', ['Search the walls', 168], ['Go back along the tunnel', 122]));
def(336, ch('The moat of the Vitreous Citadel.', ['Cross the stone bridge', 232], ['Wade across the moat', 378]));
def(337, drop('Siccator'), to(263));
def(338, end('fail', 'Globus has the Aleph. You have failed in your quest.'));
def(339, K('karanth339'));
def(340, K('dropWeapon'), to(275));
def(341, st(-2, 'slammed against the ravine'), {t:'stD', d:'1d6', why:'cutting yourself free'}, K('trail', {n:1}), K('trT', {y:272, n:300}));
def(342, K('r4lt', {y:157, n:393}));
def(343, K('ser', {id:'s343', sk:7, st:11, max:4, after:176, luckTo:264, name:'Silica Serpent'}));
def(344, K('gob344'));
def(345, lk(1, 'the Vaskind’s help'), prov(2), to(12));
def(346, K('harpLost'), to(375));
def(347, st(4, 'the fungus is good to eat'), to(148));
def(348, luck(292, 121));
def(349, to(41));
def(350, {t:'eat', n:2, q:'You may eat a meal: in your anxious state it restores only 2 Stamina'}, ch('The little clown in his glass sphere.', ['Keep him', [item('Clown puppet')]], ['Leave him', []]), to(61));
def(351, to(258));
def(352, K('r2le', {y:201, n:[ch('The cupboard will not open.', ['Wait in the room', 96], ['Adjust switches and step on to the platform', 151])]}));
def(353, ch('Black Shadows swoop on you.', ['Sound the Hunting-Horn', 80, 'has:Hunting-Horn'], ['Use the Aleph', 112], ['Stand and fight', 178]));
def(354, ch('The portal in the cliff.', ['Enter the dark doorway', 149], ['Explore the foot of the cliff', 397], ['Use the Aleph', 234]));
def(355, ch('Two sorts of jar.', ['Drink from a jar with a plain figure', 128], ['Drink from a jar with a figure in a square', 58], ['Drink from neither', 189]));
def(356, ch('Wayland’s bottle of Siccator.', ['Keep it', [item('Siccator')]], ['Give it back', []]), to(175));
def(357, drop('Siccator'), to(12));
def(358, to(30));
def(359, K('trT', {y:114, n:300}));
def(360, to(308));
def(361, K('jump289b'), to(177));
def(362, ch('How many crowns has the doorway?', ['One', 136], ['Two', 67], ['Three', 226]));
def(363, ch('The Minstrel’s enchanted sword.', ['Take it', [K('newWpn', {n:'Enchanted sword', atk:1})]], ['Leave it', []]), lk(-2, 'Cerod’s curse'), to(91));
def(364, K('climb364'));
def(365, R6([[1, 1, [to(180)]], [2, 2, [to(51)]], [3, 3, [to(180)]], [4, 4, [to(51)]], [5, 5, [to(180)]], [6, 6, [to(51)]]], 'Roll one die: even or odd'));
def(366, ch('The patchwork monster wants trinkets.', ['Offer the Ring of Light', [drop('Ring of Light'), to(158)], 'has:Ring of Light'], ['Offer Drawenna’s blue-gemmed ring', [drop('Ring with a blue gem'), to(158)], 'has:Ring with a blue gem'], ['Offer the Jewel of Sleep', [drop('Jewel of Sleep'), to(158)], 'has:Jewel of Sleep'], ['Offer the Talisman', [drop('Talisman'), to(158)], 'has:Talisman'], ['Dash past it', 39]));
def(367, st(-1, 'exhaustion'), K('bats367'), ch('Which doorway do you take?', ['The marked one you are facing', 26], ['The one behind you', 206], ['The one to your right', 101], ['The one to your left', 15]));
def(368, ch('Mayrek’s clay ball rattles.', ['Crack it open', 188], ['Keep it safe in your backpack', [item('Clay ball'), to(211)]]));
def(369, ch('The Ophidians climb the escarpment.', ['Follow them up', 22], ['Stay on the ground and go on to the cliffs', 4]));
def(370, ch('The Wood Elves and their net.', ['Make yourself known', 294], ['Stay hidden and watch', 246]));
def(371, end('fail', 'You end your days in a cage on the survey ship.'));
def(372, end('dead', 'The beam of light crushes you.'));
def(373, ch('The book called Wizards.', ['Heave it out and open it', 259], ['Look for a way out of the Library', 27]));
def(374, ch('The Colepod’s lantern.', ['Keep it', [item('Colepod Lantern')]], ['Leave it', []]), to(170));
def(375, ch('Metron offers a spherical map of Titan for 2 Gold Pieces.', ['Buy it', 269, 'afford:2'], ['Attack him', 107]));
def(376, flag('baratcha'), to(118));
def(377, R6([[1, 1, [to(126)]], [2, 2, [to(145)]], [3, 3, [to(126)]], [4, 4, [to(145)]], [5, 5, [to(126)]], [6, 6, [to(145)]]], 'Roll one die: even or odd'));
def(378, end('dead', 'The moat is acid.'));
def(379, K('r3le', {y:134, n:16, sk:1}));
def(380, ch('The Spectral Stalkers in the Telopticon.', ['Investigate them', 227], ['Start on your travels again', 23]));
def(381, to(178));
def(382, end('dead', 'The Vampire mesmerizes you.'));
def(383, to(366));
def(384, drop('Corrective fluid'), R6([[1, 1, [to(36)]], [2, 2, [to(51)]], [3, 3, [to(36)]], [4, 4, [to(51)]], [5, 5, [to(36)]], [6, 6, [to(51)]]], 'Roll one die: even or odd'));
def(385, end('dead', 'You fall into a chasm.'));
def(386, ch('Globus asks for the Aleph.', ['Give it to him', 338], ['Refuse', 25]));
def(387, {t:'stD', d:'1d6', why:'the war-beasts’ hooves'}, luck(183, 358));
def(388, ch('Black Shadows drop from the sky.', ['Run from them', 252], ['Stand and fight', 120], ['Blow the Hunting-Horn', 309, 'has:Hunting-Horn']));
def(389, K('grappler389'));
def(390, K('flowers390'), to(336));
def(391, ch('The ghostly couple.', ['Flee into the castle', 262], ['Attack them', 34]));
def(392, iff('f:baratcha', 237, [iff('has:Talisman', 143, 330)]));
def(393, end('dead', 'The Minstrel’s harp draws you to his sword.'));
def(394, end('dead', 'You fall from the tower.'));
def(395, ch('Take it to the Artefacts Specialist.', ['Follow the Dragon’s finger', 243], ['Explore another way', 275]));
def(396, to(400));
def(397, {t:'eat', n:4, q:'You may eat a meal by the boulder'}, note('The boulder bears a map of the Seven Courtyards of Semeion (printed inside the book’s front cover). You may study it now, but once inside the maze you may consult it only if you took Metron’s pencil and paper.'), ch('The diagram of the maze.', ['Go through the portal', 149], ['Use the Aleph', 234]));
def(398, end('fail', 'Burud wins the game.'));
def(399, end('dead', 'You let go of the rock.'));
def(400, end('win', 'The Spectral Stalkers are free, Globus is dead, and the Ziggurat World rejoices.'));
const PG0 = 11, PGN = 147;
const PG = [0, 11, 11, 12, 12, 12, 13, 13, 13, 14, 14, 15, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 23, 23, 24, 24, 25, 25, 25, 26, 26, 26, 27, 27, 27, 27, 28, 28, 28, 29, 29, 30, 30, 30, 31, 31, 31, 32, 32, 32, 147, 147, 147, 147, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 38, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 41, 41, 41, 42, 43, 43, 43, 43, 43, 44, 44, 44, 45, 46, 46, 46, 46, 46, 46, 47, 47, 47, 48, 48, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 52, 53, 53, 53, 54, 54, 55, 55, 56, 56, 57, 57, 57, 57, 58, 58, 58, 58, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 63, 64, 64, 64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 67, 67, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 72, 72, 72, 72, 73, 73, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 81, 81, 82, 82, 83, 83, 83, 84, 84, 84, 84, 85, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 89, 89, 89, 89, 89, 90, 90, 90, 90, 91, 91, 92, 92, 92, 92, 93, 93, 93, 94, 94, 94, 95, 95, 96, 96, 97, 97, 98, 98, 98, 99, 99, 99, 99, 100, 100, 100, 101, 101, 101, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 105, 105, 106, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 110, 110, 111, 111, 112, 112, 112, 113, 113, 113, 113, 114, 114, 114, 115, 115, 115, 116, 116, 117, 117, 118, 118, 118, 118, 118, 118, 119, 119, 120, 120, 120, 121, 121, 122, 122, 122, 123, 123, 123, 124, 124, 124, 125, 125, 125, 125, 126, 126, 127, 127, 127, 127, 128, 128, 128, 129, 129, 129, 130, 130, 130, 131, 131, 132, 132, 133, 133, 133, 133, 133, 133, 134, 135, 135, 135, 136, 136, 136, 137, 137, 137, 138, 138, 139, 139, 139, 140, 140, 140, 140, 140, 141, 142, 142, 143, 143];
const PE = [0, 11, 12, 12, 12, 13, 13, 13, 14, 14, 15, 16, 16, 16, 17, 17, 17, 17, 18, 18, 19, 19, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 23, 23, 24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 29, 29, 30, 30, 30, 31, 31, 31, 32, 32, 32, 147, 147, 147, 147, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 41, 41, 41, 42, 42, 43, 43, 43, 43, 44, 44, 44, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 48, 48, 49, 49, 49, 50, 50, 50, 51, 51, 51, 52, 52, 53, 53, 53, 54, 54, 54, 55, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 60, 60, 60, 60, 61, 61, 62, 62, 62, 63, 63, 64, 64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 67, 67, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 72, 72, 72, 72, 73, 73, 74, 74, 74, 74, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 81, 82, 82, 83, 83, 83, 84, 84, 84, 84, 85, 85, 85, 86, 86, 86, 86, 87, 87, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 91, 91, 92, 92, 92, 92, 93, 93, 93, 94, 94, 94, 94, 95, 95, 96, 96, 97, 98, 98, 98, 99, 99, 99, 99, 100, 100, 100, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 110, 110, 111, 112, 112, 112, 113, 113, 113, 113, 113, 114, 114, 115, 115, 115, 116, 116, 117, 117, 117, 118, 118, 118, 118, 118, 119, 119, 119, 120, 120, 121, 121, 122, 122, 122, 123, 123, 123, 124, 124, 124, 125, 125, 125, 125, 126, 126, 126, 127, 127, 127, 128, 128, 128, 128, 129, 129, 129, 130, 130, 131, 131, 132, 132, 133, 133, 133, 133, 133, 133, 134, 135, 135, 135, 135, 136, 136, 136, 137, 137, 138, 138, 139, 139, 139, 139, 140, 140, 140, 140, 141, 142, 142, 143, 143, 143];
const RULINGS = [
  ['Test your Trail', 'Roll three dice: equal to or more than your Trail score and you are not found. With the Talisman your Trail score counts 2 points lower.'],
  ['Fighting without a weapon', 'The book takes 2 points off your Skill whenever you have lost your weapon (34, 210, 340); the guide does the same until you find another.'],
  ['Cerod the Harp', 'While you carry the harp your Skill is 1 point lower, and the Skill of every humanoid foe you fight is halved (rounding up).'],
  ['The Silica Serpents', 'After each round the guide rolls once more for you and for the Serpent: if the Serpent’s total is higher, its acid costs you 2 Stamina. Choosing to Test your Luck uses up that round.'],
  ['The Sandsnake', 'The Sandsnake’s coils cost you 2 Skill for the rest of the fight the first time it wins a round; its fangs are a second roll each round and cost 4 Stamina.'],
  ['The Mantir duel', 'The Mantir’s tail is a second attacker you can only parry. The duel ends when either of you has lost 4 Stamina.'],
  ['The Grappler', 'Its blows take 2 Skill each instead of Stamina; your Skill comes back when the fight is over.'],
  ['The honeycake', 'The guide counts each honeycake as a meal of Provisions: eat it when you choose, for up to 4 Stamina.'],
  ['Rolling to beat a score', 'Where the book has you roll dice against your Skill or Stamina, the guide keeps the book’s own words: less than, or less than or equal to.']
];
const sum = a => a.reduce((x, y) => x + y, 0);
const ROUND = ['Inn sign', 'Bronze plate', 'Clay ball', 'Clown puppet', 'Wheel-hub', 'Calling-card', 'Spherical map'];
const trailOf = c => Math.max(0, num(F0(c).trail) - (hasI(c, 'Talisman') ? 2 : 0));
const VS = {st:c => num(c.st), sk:c => num(c.sk), 'sk+st':c => num(c.sk) + num(c.st), 'sk+lk':c => num(c.sk) + num(c.lk)};
const cmp = (d, vs, op, y, n, q) => fn('cmp', {d, vs, op, y:A(y), n:A(n), q});
const fnx = {
  /* the Trail */
  trail(c, s, h){ const F = F0(c); F.trail = num(F.trail) + num(s.n); h.say(c, `Trail +${s.n}: ${F.trail}${hasI(c, 'Talisman') ? ` (counts ${trailOf(c)} with the Talisman)` : ''}.`); return []; },
  trT(c, s, h){ return [dz('tr', '3d6', `Test your Trail: three dice, ${trailOf(c)} or more and you are not found`), fn('trT2', s)]; },
  trT2(c, s, h){ const t = num(F0(c).tr), ok = t >= trailOf(c); h.say(c, `${t} against your Trail of ${trailOf(c)}: ${ok ? 'you are not found' : 'you are found'}.`); return A(ok ? s.y : s.n); },
  /* rolls against your scores, as the book words them */
  cmp(c, s, h){ return [dz('cm', s.d, s.q || `Roll ${s.d}`), fn('cmp2', s)]; },
  cmp2(c, s, h){ const t = num(F0(c).cm), v = VS[s.vs](c), ok = s.op === '<' ? t < v : t <= v; h.say(c, `${t} against ${v}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  r4lt(c, s, h){ return [cmp('4d6', 'st', '<', s.y, s.n, 'Roll four dice: less than your Stamina')]; },
  r4le(c, s, h){ return [cmp('4d6', 'st', '<=', s.y, s.n, 'Roll four dice: equal to or less than your Stamina')]; },
  r3lt(c, s, h){ return [cmp('3d6', 'st', '<', s.y, s.n, 'Roll three dice: less than your Stamina')]; },
  r6lt(c, s, h){ return [cmp('6d6', 'st', '<', s.y, s.n, 'Roll six dice: less than your Stamina')]; },
  r3le(c, s, h){ return [cmp('3d6', 'sk', '<=', s.y, s.n, 'Roll three dice: equal to or less than your Skill')]; },
  r2le(c, s, h){ return [cmp('2d6', 'sk', '<=', s.y, s.n, 'Roll two dice: equal to or less than your Skill')]; },
  r4sl(c, s, h){ return [cmp('4d6', 'sk+lk', '<', s.y, s.n, 'Roll four dice: less than your Skill and Luck together')]; },
  climb22(c, s, h){ return [cmp('6d6', 'sk+st', '<=', 218, 86, 'Roll six dice: equal to or less than your Skill and Stamina together')]; },
  climb254(c, s, h){ return [cmp('7d6', 'sk+st', '<=', 321, 102, 'Roll seven dice: equal to or less than your Skill and Stamina together')]; },
  climb364(c, s, h){ return [cmp('7d6', 'sk+st', '<=', 256, 174, 'Roll seven dice: equal to or less than your Skill and Stamina together')]; },
  skLt(c, s, h){ return [dz('sl', '2d6', s.q || 'Roll two dice: less than your Skill'), fn('skLt2', s)]; },
  skLt2(c, s, h){ const t = num(F0(c).sl) + num(s.add), ok = t < num(c.sk); h.say(c, `${t}${num(s.add) ? ` (with ${s.add})` : ''} against your Skill of ${num(c.sk)}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  /* Tests of Luck and Skill */
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  /* losing the difference over your Skill */
  over(c, s, h){ return [dz('ov', s.d, s.q), fn('over2', s)]; },
  over2(c, s, h){ const t = num(F0(c).ov) + num(s.add), v = s.vs === 'sk' ? num(c.sk) : num(c.sk) + num(F0(c).ovB), d = t - v; if(d > 0){ c.st = num(c.st) - d; h.say(c, `${t} against ${v}: you lose ${d} Stamina. Stamina ${c.st}.`); } else h.say(c, `${t} against ${v}: unhurt.`); return []; },
  flint224(c, s, h){ return [fn('over', {d:'2d6', vs:'sk', q:'Roll two dice: anything over your Skill is lost from your Stamina'})]; },
  umbrella208(c, s, h){ return [fn('over', {d:'2d6', vs:'sk', q:'Roll two dice: anything over your Skill is lost from your Stamina'})]; },
  bats367(c, s, h){ return [fn('over', {d:'3d6', vs:'sk', q:'Roll three dice: anything over your Skill is lost from your Stamina'})]; },
  flowers390(c, s, h){ return [fn('over', {d:'3d6', vs:'sk', q:'Roll three dice: anything over your Skill is lost from your Stamina'})]; },
  dash39(c, s, h){ return [dz('dA', '1d6', 'Roll one die and add your Skill'), dz('dB', '3d6', 'Roll three dice for the monster'), fn('dash39b')]; },
  dash39b(c, s, h){ const F = F0(c), you = num(F.dA) + num(c.sk), it = num(F.dB), d = it - you; if(d > 0){ c.st = num(c.st) - d; h.say(c, `${it} against ${you}: you lose ${d} Stamina. Stamina ${c.st}.`); } else h.say(c, `${it} against ${you}: you reach the door unhurt.`); return []; },
  /* the Golem’s mallet */
  golem13(c, s, h){ return [dz('gN', '1d6', 'Roll one die: how many blows you must dodge'), fn('dodge', {k:'gN', add:0, slow:1, then:[263]})]; },
  golem131(c, s, h){ return [dz('gN', '1d6+3', 'Roll one die and add 3: how many blows you must dodge'), fn('dodge', {k:'gN', add:0, slow:0, then:[K('trail', {n:1}), K('trT', {y:255, n:307})]})]; },
  dodge(c, s, h){ const n = num(F0(c)[s.k]), o = []; for(let i = 1; i <= n; i++) o.push(dz('gD', '2d6', `Dodge ${i} of ${n}: roll two dice${s.slow && i > 1 ? `, less ${i - 1}` : ''}; more than your Skill and you are struck`), fn('dodge2', {i, n, slow:s.slow}));
    return o.concat(A(s.then)); },
  dodge2(c, s, h){ const t = num(F0(c).gD) - (s.slow ? num(s.i) - 1 : 0); if(t > num(c.sk)){ c.st = num(c.st) - 2; h.say(c, `${t}: struck, −2 Stamina. Stamina ${c.st}.`); } else h.say(c, `${t}: you dodge.`); return []; },
  /* fixed rolls against Stamina */
  beams257(c, s, h){ return [dz('bm', '3d6', 'Roll three dice: less than your Stamina and you can rise and run'), fn('beams2')]; },
  beams2(c, s, h){ const t = num(F0(c).bm); if(t >= num(c.st)) return [end('dead', 'The reflected sunlight roasts you.')]; c.st = num(c.st) - 5; h.say(c, `${t}: you rise and run, −5 Stamina. Stamina ${c.st}.`); return []; },
  karanth339(c, s, h){ return [dz('kr', '4d6', 'Roll four dice: less than your Stamina and you hold your breath long enough'), fn('karanth2')]; },
  karanth2(c, s, h){ const t = num(F0(c).kr); if(t >= num(c.st)) return [end('dead', 'You breathe in the Karanth’s mucus.')]; h.say(c, `${t}: you burst free.`); return [to(45)]; },
  leech99(c, s, h){ return [dz('lc', '1d6', 'Roll one die: the Stamina the Energy Leech drains'), fn('leech2')]; },
  leech2(c, s, h){ const F = F0(c), d = num(F.lc); F.leech = num(F.leech) + d; if(num(c.st) - d <= 0){ c.st = 1; h.say(c, `The Leech drains ${d}: nothing is left.`); return [to(203)]; } c.st = num(c.st) - d; h.say(c, `The Leech drains ${d} Stamina (only sea water brings it back). Stamina ${c.st}.`); return [to(250)]; },
  sea(c, s, h){ const F = F0(c); if(!num(F.leech)) return []; return [ch('Sea water at last.', [`Drink it: restore the ${F.leech} Stamina the Leech took`, [fn('sea2')]], ['Do not drink', []])]; },
  sea2(c, s, h){ const F = F0(c); c.st = Math.min(num(c.stI), num(c.st) + num(F.leech)); h.say(c, `The sea water restores you. Stamina ${c.st}.`); F.leech = 0; return []; },
  rot144(c, s, h){ return [dz('rt', '1d6', 'Roll one die: your flesh rots that much, from your Stamina and your Initial Stamina'), fn('rot2')]; },
  rot2(c, s, h){ const d = num(F0(c).rt); c.st = num(c.st) - d; c.stI = num(c.stI) - d; h.say(c, `−${d} Stamina and Initial Stamina: ${c.st}/${c.stI}.`); return []; },
  jump289(c, s, h){ return [dz('jh', '1d6', 'Roll one die: you lose half of it, rounding up'), fn('half')]; },
  jump289b(c, s, h){ return [dz('jh', '1d6', 'Roll one die: the Were-cat’s claws take half of it, rounding up'), fn('half')]; },
  half(c, s, h){ const d = Math.ceil(num(F0(c).jh) / 2); c.st = num(c.st) - d; h.say(c, `−${d} Stamina. Stamina ${c.st}.`); return []; },
  setSt(c, s, h){ c.st = num(s.n); h.say(c, `Your Stamina is ${c.st}.`); return []; },
  down4(c, s, h){ if(num(c.st) > 4){ c.st = 4; h.say(c, 'The Black Shadows wear you down to 4 Stamina.'); } return []; },
  /* weapons and gear */
  newWpn(c, s, h){ c.sorW = {n:s.n, dmg:s.dmg, atk:s.atk}; h.say(c, `You now fight with: ${s.n}.`); return []; },
  dropWeapon(c, s, h){ if(c.sorW) h.say(c, `Your ${c.sorW.n} is gone.`); c.sorW = null; return []; },
  cold34(c, s, h){ if(c.sorW){ h.say(c, `Your ${c.sorW.n} grows too cold to hold, and you drop it.`); c.sorW = null; return []; } c.st = num(c.st) - 3; h.say(c, `Frostbite: −3 Stamina. Stamina ${c.st}.`); return []; },
  harp8(c, s, h){ return [ch('Cerod the Harp.', ['Keep the harp', [item('Harp'), sk(-1, 'carrying the harp'), to(91)]], ['Leave it in the hollow', [to(91)]])]; },
  harpLost(c, s, h){ if(hasI(c, 'Harp')){ h.dropItem(c, 'Harp'); c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Without the harp your Skill is ${c.sk}.`); } return []; },
  armour152(c, s, h){ return [ch('A suit of Ophidian armour.', ['Wear it (−1 Skill)', [fn('harpLost'), item('Ophidian armour'), sk(-1, 'the stiff armour')]], ['Leave it', []])]; },
  robot225(c, s, h){ const o = [];
    if(!c.sorW && num(c.prov) > 0) o.push(['A sword for a meal of Provisions', [prov(-1), K('newWpn', {n:'Sword'}), fn('robot225')]]);
    if(!hasI(c, 'Magnifying glass') && num(c.prov) > 0) o.push(['The Magnifying Glass for a meal of Provisions', [prov(-1), item('Magnifying glass'), fn('robot225')]]);
    if(!hasI(c, 'Umbrella') && num(c.prov) > 0) o.push(['The Umbrella for a meal of Provisions', [prov(-1), item('Umbrella'), fn('robot225')]]);
    o.push(['That is all', []]); return [ch(`Lost Property trades for food. Provisions ${num(c.prov)}.`, ...o)]; },
  pay270(c, s, h){ const o = [['Pay 8 Gold Pieces', [gold(-8), to(388)], 'afford:8']];
    for(const n of ['Ring of Light', 'Jewel of Sleep', 'Talisman', 'Silver dagger']) if(hasI(c, n)) o.push([`Give him the ${n}`, [drop(n), to(388)]]);
    o.push(['Fight the duel', [to(223)]]); return [ch('The Mantir wants compensation.', ...o)]; },
  items235(c, s, h){ const have = ROUND.filter(n => hasI(c, n)), k = have.length, map = have.includes('Spherical map');
    h.say(c, `Semeion finds ${k} of the seven round signs${k ? ': ' + have.join(', ') : ''}.`);
    if(k === 7) return [to(132)]; if(k === 6 && !map) return [to(179)]; if(k === 6) return [to(220)]; return [to(360)]; },
  /* fights with their own rules */
  gaze9(c, st, f, r, h){ if(!r) return {label:'Roll two dice: more than your Skill and Necromon’s gaze holds you', n:2}; const t = r[0] + r[1];
    if(t > num(c.sk)){ h.say(c, `${t}: his eyes hold yours.`); return {end:[to(249)]}; } h.say(c, `${t}: you evade his gaze.`); },
  fel68(c, s, h){ const F = F0(c); F.felS = [3, 5, 5]; return [fn('felP', {r:1})]; },
  felP(c, s, h){ return [dz('fp', '1d6', `Round ${s.r} of 4: roll one die for the Feliti that attacks (1–2 the first, 3–4 the second, 5–6 the third)`), fn('felF', s)]; },
  felF(c, s, h){ const F = F0(c), i = Math.min(2, Math.floor((num(F.fp) - 1) / 2)), N = ['First Feliti', 'Second Feliti', 'Third Feliti'], SKs = [5, 4, 6];
    return [fight0(foe(N[i], SKs[i], F.felS[i]), {rounds:1, win:[to(109)], after:[fn('felA', {r:s.r, i})]})]; },
  felA(c, s, h){ const F = F0(c); F.felS[s.i] = (F._foeSts || [F.felS[s.i]])[0]; if(num(s.r) >= 4) return [to(169)]; return [fn('felP', {r:num(s.r) + 1})]; },
  ser(c, s, h){ const F = F0(c), id = s.id; if(F[id] == null){ F[id] = s.st; F[id + 'r'] = 0; }
    if(num(F[id + 'r']) >= num(s.max)){ delete F[id]; return A(s.after); }
    const r = num(F[id + 'r']) + 1;
    return [ch(`${s.name}: round ${r} of ${s.max}.`, ['Fight the round', [fight0(foe(s.name, s.sk, F[id]), {rounds:1, postRound:'acid', win:[fn('serW', s)], after:[fn('serA', s)]})]],
      ['Test your Luck in this round instead', [fn('serL', s)]])]; },
  serA(c, s, h){ const F = F0(c); F[s.id] = (F._foeSts || [F[s.id]])[0]; F[s.id + 'r'] = num(F[s.id + 'r']) + 1; return [fn('ser', s)]; },
  serL(c, s, h){ const F = F0(c); F[s.id + 'r'] = num(F[s.id + 'r']) + 1; return [to(s.luckTo)]; },
  serW(c, s, h){ delete F0(c)[s.id]; return [to(s.id === 's287' ? 238 : 123)]; },
  acid(c, st, f, r, h){ if(!r) return {label:'The acid jet: two dice for you, two for the Serpent', n:4}; const you = r[0] + r[1] + num(c.sk), it = r[2] + r[3] + 7;
    if(it > you){ c.st = num(c.st) - 2; h.say(c, `Acid ${it} to your ${you}: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `Acid ${it} to your ${you}: you dodge the jet.`); },
  snake117(c, s, h){ F0(c).coil = 0; return [fight0(foe('Sandsnake', 6, 10, {coil:1}), {postRound:'fangs', foeDmg:0, win:[fn('snakeW')], note:'Its coils cost you 2 Skill the first time it wins a round; its fangs are a second roll and cost 4 Stamina'})]; },
  fangs(c, st, f, r, h){ if(!r) return {label:'The fangs: two dice for you, two for the Sandsnake', n:4}; const you = r[0] + r[1] + num(c.sk) - (F0(c).coil ? 2 : 0), it = r[2] + r[3] + 6;
    if(it > you){ c.st = num(c.st) - 4; h.say(c, `Fangs ${it} to your ${you}: −4 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `Fangs ${it} to your ${you}: they miss.`); },
  snakeW(c, s, h){ F0(c).coil = 0; const n = cnt(c, 'Glowcandle'); for(let i = 0; i < n; i++) h.dropItem(c, 'Glowcandle'); if(n) h.say(c, 'Your Glowcandles were broken in the struggle.'); return [to(211)]; },
  duel223(c, s, h){ F0(c).duel0 = num(c.st); return [fight0([foe('Mantir', 8, 10, {duel:1}), foe('Mantir’s tail', 8, 999, {parry:1})], {mode:'all', onRound:'duelR', note:'You can only parry his tail. The duel ends when either of you has lost 4 Stamina'})]; },
  duelR(c, st, f, h){ const m = f.foes[0], lostYou = num(F0(c).duel0) - num(c.st);
    if(m.st <= 6){ h.say(c, 'You knock the Mantir down.'); return [to(388)]; } if(lostYou >= 4){ h.say(c, 'The Mantir knocks you down.'); return [to(388)]; } },
  gob344(c, s, h){ return [fight0(foe('First Goblin', 5, 4, {hum:1}), {skMod:-1, rounds:3, after:239, win:[fn('gobB')]})]; },
  gobB(c, s, h){ const left = 3 - num(F0(c)._fRounds); if(left <= 0) return [to(239)]; return [fight0(foe('Second Goblin', 6, 5, {hum:1}), {skMod:-1, rounds:left, after:239, win:239})]; },
  grappler389(c, s, h){ F0(c).grap = 0; return [fight0(foe('Grappler', 10, 999, {grap:1}), {onHit:'grapHit', onRound:'grapR', note:'Its blows take 2 Skill instead of Stamina; each time you hit it, roll a die: 5 or 6 takes 3 from its Skill'})]; },
  grapHit(c, st, f, r, h){ if(!r) return {label:'You hit the Grappler: roll one die, 5 or 6 strikes a vital circuit', n:1}; const x = f.foes[0];
    if(r[0] >= 5){ x.sk = num(x.sk) - 3; h.say(c, `${r[0]}: a vital circuit! Its Skill is ${Math.max(0, x.sk)}.`); if(x.sk <= 0) return {end:[fn('grapEnd'), to(55)]}; } else h.say(c, `${r[0]}: no circuit.`); },
  grapR(c, st, f, h){ if(num(c.sk) <= 0) return [fn('grapEnd'), to(371)]; },
  grapEnd(c, s, h){ const F = F0(c); c.sk = Math.min(num(c.skI), num(c.sk) + num(F.grap)); F.grap = 0; h.say(c, `The tentacles let go. Skill ${c.sk}.`); return []; },
  run153(c, s, h){ return [dz('rn', '1d6', 'Roll one die for the exit you stagger through (5 or 6: roll again)'), fn('run153b')]; },
  run153b(c, s, h){ const r = num(F0(c).rn); const T = {1:15, 2:367, 3:317, 4:285}; if(T[r]) return [to(T[r])]; h.say(c, `${r}: roll again.`); return [fn('run153')]; },
  gem158(c, s, h){ return []; },
  todo305(c, s, h){ return [to(15)]; },
  todo324(c, s, h){ return [to(108)]; }
};
const book0 = {id:'ff:45', sys:'ff', title:'Spectral Stalkers', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:2, gold0:8, potion:false, kit:['Sword', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, a backpack with Provisions for two meals, and 8 Gold Pieces. Your Trail score starts at 0.',
  startLine:'A storm is coming to the Midsummer Fair, and something is about to fall out of the sky.',
  noWeapon:c => -2,
  begin(c){ },
  fightStart(c, st, f, h){ if(hasI(c, 'Harp') && !st._harp){ st._harp = 1; for(const x of f.foes) if(x.hum){ x.sk = Math.ceil(num(x.sk) / 2); h.say(c, `Cerod the Harp sings: ${x.n}’s Skill is halved to ${x.sk}.`); } } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'dmg' && x && x.parry) return 0;
    if(kind === 'foeDmg' && x && x.grap){ c.sk = num(c.sk) - 2; F.grap = num(F.grap) + 2; H.say(c, `A tentacle wraps round you: Skill ${c.sk}.`); return 0; }
    if(kind === 'foeDmg' && x && x.coil){ if(!F.coil){ F.coil = 1; H.say(c, 'The Sandsnake coils about you: −2 Skill for the rest of the fight.'); } return 0; }
    if(kind === 'foeDmg' && x && x.duel){ return v; }
    if(kind === 'sk' && F.coil) return v - 2;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(hasI(c, 'Ring with a blue gem') && num(c.st) < num(c.stI)) o.push(['Swallow the blue gem (up to 6 Stamina)', [drop('Ring with a blue gem'), fn('gem')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Trail', String(num(F.trail)) + (hasI(c, 'Talisman') ? ` (counts ${trailOf(c)})` : '')]]; if(num(F.leech)) r.push(['Drained by the Leech', String(F.leech)]); return r; }
};
fnx.gem = (c, s, h) => { c.st = Math.min(num(c.stI), num(c.st) + 6); h.say(c, `The blue gem restores you. Stamina ${c.st}.`); return []; };
const H = {say:(c, t) => { c.g.log.unshift(t); }};
window.BOOKS.ff45 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
