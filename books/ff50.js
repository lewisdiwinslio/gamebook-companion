/* Ian Livingstone, Return to Firetop Mountain (Fighting Fantasy 50, Puffin, 1992). Sections 1 to 400.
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
def(1, ch('Moose runs after two Trackers who overheard you.', ['Follow Moose', 341], ['Walk on along the path alone', 161]));
def(2, K('chaosW', {foe:foe('Undead Chaos Warrior', 10, 99), win:88}));
def(3, ch('An old bench under a sign: “Rest”.', ['Sit down on the bench', 211], ['Walk on', 162]));
def(4, K('useNum', {re:'Iron key', no:172, q:'A great iron door with a large keyhole.', btn:'Use the iron key', nolab:'You have no iron key: walk on'}));
def(5, SK(339, 252, 'A weighted net drops on you: roll two dice against your Skill'));
def(6, st(1, 'a meal of eyeballs'), to(304));
def(7, ch('One of the Sucker Worms has rolled on top of the box.', ['Wait for it to slide off the box', 307], ['Hack at it with your sword straight away', 396]));
def(8, end('dead', 'You shake the hand of a doppelganger and fade into a twilight world.'));
def(9, ch('The Metallix waits, unmoving, in the second pit.', ['Try to cut off its head', 195], ['Throw a rock at it to make it move', 279]));
def(10, to(102));
def(11, iff('n:crew<=5', 54, 312));
def(12, flag('evilGem'), ch('Two tunnels.', ['The left-hand tunnel', 124], ['The right-hand tunnel', 38]));
def(13, ch('A door with no window; moaning behind it.', ['Open the door', 118], ['Walk on', 387]));
def(14, K('useNum', {re:'tooth', drop:1, no:365, q:'A Fire Elemental of Chaos rises: throw down a golden dragon’s tooth.', btn:'Throw it down', nolab:'You have no tooth left'}));
def(15, to(265));
def(16, end('dead', 'The Gorgon’s acid burns through your throat.'));
def(17, to(238));
def(18, ch('A tiny book, Eye of the Dragon, in very small print.', ['Read it with your magnifying glass', 53, 'has:Magnifying glass'], ['Read Vampire Blood instead', 290]));
def(19, ch('A drawing daubed in white paint on a rock.', ['Take a closer look', 171], ['Press on towards Firetop Mountain', 64]));
def(20, item('Hawthorn staff'), ch('The staff is yours.', ['Take the lid off the basket', 107, '!f:basket'], ['Pursue the Death Lords', 219]));
def(21, roll('2d6', [[2, 7, 207], [8, 12, 343]], 'Roll two dice to see how stupid the Goblin is'));
def(22, fight(foe('Mutant Dog Beast', 8, 8), {win:282}));
def(23, ch('A cross-tunnel past the portcullis.', ['Left, to the end of the tunnel', 308], ['Right', 3]));
def(24, flag('box24'), gold(3), item('Rat’s skull', 'Horseshoe', 'Calling horn', 'Silver Piece', 'Silver Piece'), ch('Left out of the backpack: a page from a tiny book, a copper bracelet and a silver pendant.', ['Read the page from the book', 322], ['Put the copper bracelet on your wrist', 62], ['Hang the pendant round your neck', 105], ['Put the bracelet and the pendant in your backpack', 313], ['Look at the weapons', 206, '!f:weap'], ['Leave the room and walk on up the tunnel', 151]));
def(25, fight(foe('Gorgon', 10, 8), {skMod:-2, onWound:'gorgonBite', win:79}));
def(26, to(304));
def(27, note('Zagor challenges you to a duel with long knives and no armor.'), fight(foe('Zagor', 11, 18), {duel:1, win:400}));
def(28, st(-3, 'the Fire Sprite'), ch('The Fire Sprite grips your arm.', ['Attack it with your sword', 193], ['Smother it with your blanket', 98, 'has:Blanket']));
def(29, sk(-2, 'the withering stick'), ch('The hunchback threatens to strike again.', ['Attack the old man', 205], ['Try to reason with him again', 301]));
def(30, iff('has:Silver bell', 22, 228));
def(31, ch('The witch is a Gorgon.', ['Attack her with your sword, a hand over your eyes', 393], ['Search your backpack for something to use against her', 66]));
def(32, ch('A door in the right-hand wall.', ['Open the door', 144], ['Walk on', 97]));
def(33, flag('box33'), item('Small wooden ball', 'Wooden brick'), ch('The box held a small pouch.', ['Examine the clay pots', 386, '!f:pots'], ['Go to sleep here', 95], ['Find somewhere else to sleep', 180]));
def(34, SK(371, 130, 'Throw the dagger at the Goblin: roll two dice against your Skill'));
def(35, ch('The Death Head’s daggers turn black.', ['Smash the red pot', 41, '!f:red'], ['Walk over to the new door in the other room', 347]));
def(36, unflag('zoot'), item('Golden dragon tooth (186)'), lk(1, 'the golden tooth'), ch('Through the secret door, in a cross-tunnel.', ['Look at the portcullis to the left', 253], ['Go right', 3]));
def(37, ch('Three doors in the right-hand wall; the first is silent.', ['Open the first door', 389], ['Walk on to the second door', 56]));
def(38, ch('The Inquisitor sets you his test.', ['Obey the Inquisitor', 262], ['Attack him', 141]));
def(39, flag('know27'), to(97));
def(40, to(11));
def(41, flag('red'), ch('A round black stone lies in the debris.', ['Pick up the stone', 154], ['Smash the brown pot', 397, '!f:brown'], ['Go back and try the new door in the room of statues', 347]));
def(42, iff('has:Hammer', fight(foe('Diamond Sentinel', 11, 9), {win:63}), end('dead', 'Your sword cannot harm the Diamond Sentinel.')));
def(43, ch('The eyeball-eating contest; the Barbarian offers a side bet.', ['Bet with the Barbarian', 268], ['Don’t bet', 380]));
def(44, to(309));
def(45, luck(70, 191));
def(46, end('dead', 'You fall into the black void and wake on Zagor’s operating table.'));
def(47, SK(168, 261, 'Jump over the skulls: roll two dice against your Skill'));
def(48, ch('A door covered in strange charms; a woman’s voice behind it.', ['Open the door', 305], ['Turn back past the last junction', 4]));
def(49, to(72));
def(50, ch('The Inquisitor’s second puzzle: his age.', ['Work out his age and turn to that number', [K('pz', {a:90, q:'The Inquisitor’s age (turn to that number)'})]], ['You do not know the answer', 127]));
def(51, ch('A low candlelit room; a dark-bladed sword hangs by a narrow tunnel.', ['Take the sword', 355], ['Squeeze through the narrow tunnel', 68]));
def(52, ch('The Mindbender means to change your mind. Strike with:', ['A whip', 382, 'has:Whip'], ['Garlic', 224, 'has:Garlic'], ['Your sword', 174]));
def(53, flag('know186'), to(337));
def(54, K('razor', {y:101, n:325}));
def(55, K('useNum', {re:'tooth', drop:1, no:365, q:'The Air Elemental of Chaos: cast a golden dragon’s tooth on the floor.', btn:'Cast it down', nolab:'You have no tooth, or not the right one'}));
def(56, ch('The second door is unlocked and silent.', ['Enter the room', 226], ['Walk on to the third door', 273]));
def(57, ch('“What is the number of my house in Hobnail Street?”', ['You know the number: turn to it', [K('pz', {a:36, q:'The number of Zoot’s house (turn to that number)'})]], ['You do not know it', 176]));
def(58, gold(1), ch('A hollow glass ball full of swirling white smoke.', ['Smash the glass ball on the ground', 392], ['Leave the ball and go back into the tunnel', 373]));
def(59, SK(17, 276, 'The silver rat gnaws at your throat: roll two dice against your Skill'));
def(60, ch('A hunched creature carries a dragon’s skull with a sparkling tooth.', ['Attack the creature', 212], ['Close the door and walk on up the tunnel', 32]));
def(61, ch('A thin leather case under the serving hatch.', ['Open the case', 119], ['Leave it, go back and turn right at the last junction', 37]));
def(62, st(4, 'the healing band'), ch('The copper bracelet heals you.', ['Hang the pendant round your neck', 105], ['Look at the weapons', 206, '!f:weap'], ['Leave the room and walk on up the tunnel', 151]));
def(63, ch('The Sentinel lies shattered.', ['The left-hand tunnel', 124], ['The right-hand tunnel', 38]));
def(64, ch('An Ogre with a spear and a club runs after you.', ['Stand and fight', 395], ['Try to outrun the Ogre', 126]));
def(65, K('armRoll', {y:285, n:335}));
def(66, ch('Grab one item before the Gorgon is upon you.', ['Garlic', 15, 'has:Garlic'], ['A mirror', 231, 'has:Mirror'], ['A whistle', 334, 'has:Whistle'], ['You have none of these: attack with your sword', 393, 'none66']));
def(67, K('boxTake'), ch('The box held only a page from a tiny book.', ['Read the page', 230], ['Walk on up the tunnel', 97]));
def(68, ch('The floor ends in a black shaft; metal grates on stone behind you.', ['Crawl back along the tunnel', 114], ['Climb down the shaft', 383]));
def(69, ch('What will make the guard open the door?', ['Offer it 10 Gold Pieces', 214, 'afford:10'], ['Tell it you are the relief guard', 385], ['Offer it Darkblade Skullbiter’s sword', 202, 'has:Darkblade’s sword']));
def(70, item('Steel dagger', 'Slate marked “arrow”'), to(158));
def(71, ch('Another flying creature appears on the horizon.', ['Tell Zoot to land', 240], ['Order him to fly on towards Firetop Mountain', 131]));
def(72, note('Moose takes the other Tracker.'), fight(foe('Tracker', 7, 6), {win:306}));
def(73, iff('lk>=9', 167, 320));
def(74, end('dead', 'Three spears thump into your back.'));
def(75, to(169));
def(76, to(337));
def(77, luck(40, 258));
def(78, end('dead', 'The pendant turns into a stiletto and pierces your heart.'));
def(79, ch('The Gorgon lies dead.', ['Open the new door', 347], ['Look inside the chamber the Gorgon came from', [iff('rul:r79:b', 352, 209)]]));
def(80, ch('A small chamber with a message in yellow chalk.', ['Read the message', 323], ['Walk straight on along the tunnel', 372]));
def(81, flag('know315'), ch('The Fire Elemental of Light is numbered 315.', ['Take the dragon’s head', 73], ['Leave the room and turn left into the tunnel', 32]));
def(82, ch('A round, polished shield half buried in the dirt.', ['Take the shield', [item('Shield'), to(267)]], ['Leave it', 267]));
def(83, to(304));
def(84, luck(164, 327));
def(85, iff('has:Lantern', 288, 239));
def(86, ch('Dusk; a group of boulders off to the left.', ['Go over to the boulders', 263], ['Walk on in darkness', 357]));
def(87, ch('A skeleton on the rack wears a gold ring.', ['Take the ring', 5], ['Leave and carry on up the tunnel', 23]));
def(88, to(151));
def(89, ch('On the northern bank; the boat drifts away.', ['Rest for a while', 155], ['Set off west towards Kaad', 379]));
def(90, ch('“You may use my library before you go.”', ['Look at some of his books', 18], ['Walk through the cavern into the tunnel at the far end', 337]));
def(91, K('giveGS', {y:26, n:122, q:'Give the Troglodyte one item made of gold or silver'}));
def(92, iff('has:Leather gloves', 178, 377));
def(93, item('Ball of string'), to(121));
def(94, K('useNum', {re:'tooth', drop:1, no:365, q:'A Water Elemental of Chaos streams down the hall: cast another golden tooth.', btn:'Cast it down', nolab:'You do not have the right tooth'}));
def(95, luck(352, 370));
def(96, ch('The Gorgon has turned to stone.', ['Open the door in the far wall', 347], ['Look in the chambers the Gorgon came from', 209]));
def(97, ch('Another door in the right-hand wall; silence behind it.', ['Open the door', 222], ['Walk on', 373]));
def(98, to(221));
def(99, fight(foe('Barbarian', 10, 10), {win:135}));
def(100, luck(274, 299));
def(101, fight([foe('First Razorfish', 7, 8), foe('Second Razorfish', 7, 8)], {mode:'all', win:89}));
def(102, ch('A brutal wolf-headed beast guards an ornate door marked “Z”.', ['Try to bluff your way past the guard', 69], ['Attack it at once', 198]));
def(103, end('dead', 'The Pitmaster’s fingernails fly at you as red darts.'));
def(104, sk(-1, 'a twisted ankle'), st(-1, 'the drop'), iff('has:Lantern', 80, 278));
def(105, ch('The Chaos Warrior climbs back to its feet.', ['Fight it', 2], ['Run for the door and up the tunnel', 388]));
def(106, to(161));
def(107, flag('basket'), luck(275, 302));
def(108, ch('You decide against the sewer.', ['Sit on the oak chair', 269], ['Open the door in the far wall', 283]));
def(109, ch('A door in the left-hand wall; small wings flapping inside.', ['Open the door', 360], ['Walk on', 172]));
def(110, SK(185, 199, 'Throw the spear at the Ogre: roll two dice against your Skill'));
def(111, end('dead', 'The Lizard Men carry you off to Zagor’s surgeon.'));
def(112, K('crewAdd', {by:-1}), luck(40, 258));
def(113, ch('Activate the dragons’ teeth with the magic word.', ['Shout “Zabaron!”', 344], ['Shout “Cachondo!”', 55]));
def(114, st(-1, 'the fall'), ch('Trapped in the Goblin’s cell. Your escape plan uses:', ['The bucket', 21], ['A Gold Piece stamped with a “Z”', 84, 'n:zg>=1'], ['A silver key', 203, 'has:Silver key'], ['An iron key', 363, 'has:Iron key']));
def(115, ch('A slot marked “Silver Coins Only”.', ['Put 2 Silver Pieces in the slot', 264, 'sil2'], ['Try two other coins', 362]));
def(116, K('shop116'), to(309));
def(117, fight(foe('Mutant Beast Lord', 14, 14), {win:331}));
def(118, ch('A blindfolded man in red trousers chained to the wall. His name is:', ['Zoot Zimmer', 57], ['Fergus Finn', 287]));
def(119, flag('case119'), to(37));
def(120, ch('A cry for help from a wood to your right.', ['Investigate', 318], ['Keep on walking', 250]));
def(121, fight(foe('Cave Troll', 9, 9), {win:284}));
def(122, roll('1d6', [[1, 3, 234], [4, 6, 111]], 'Roll one die as the Lizard Man hurls his spear'));
def(123, K('payCoin'), ch('“Is that a “Z” I see embossed on this Gold Piece?”', ['Say it is a “Z”', 29], ['Say it is an “N”', 255]));
def(124, ch('The Pitmaster sets you his ordeal.', ['Obey the Pitmaster', 291], ['Attack him', 103]));
def(125, ch('Two stools, soup, a staff and a wicker basket.', ['Look at the staff', 20], ['Take the lid off the basket', 107, '!f:basket'], ['Leave and chase after the Death Lords', 219]));
def(126, roll('1d6', [[1, 4, 157], [5, 6, 319]], 'Roll one die as the Ogre hurls his spear'));
def(127, end('dead', 'The floor opens beneath you into the black void.'));
def(128, K('giveGS', {gold:1, y:[st(1, 'the eyeballs'), to(304)], n:[st(1, 'the eyeballs'), to(304)], q:'Give the Barbarian a golden object'}));
def(129, ch('A silver amulet of a small rat on a leather cord.', ['Put the silver rat round your neck', 59], ['Leave it and head back to the path, then south', 238]));
def(130, to(184));
def(131, K('harpy', {y:166}));
def(132, flag('back132'), item('Gold spoon'), to(13));
def(133, ch('The text on the page is too small to read.', ['Read it with your magnifying glass', 81, 'has:Magnifying glass'], ['Take the dragon’s head', 73], ['Leave the room and turn left into the tunnel', 32]));
def(134, item('Golden dragon tooth with a heart'), lk(1, 'the golden tooth'), ch('The canister held a golden tooth.', ['Rummage around in the dirt', 242, '!f:dirt'], ['Leave and walk on to the second door', 56]));
def(135, item('Golden dragon tooth (27)'), lk(1, 'the golden tooth'), st(1, 'the eyeballs'), to(304));
def(136, roll('2d6', [[2, 9, 112], [10, 12, 188]], 'Roll two dice as the Orc hurls his axe'));
def(137, fight([foe('First Lizard Man', 8, 8), foe('Second Lizard Man', 8, 7), foe('Third Lizard Man', 8, 6)], {win:304}));
def(138, luck(31, 265));
def(139, st(1, 'the mushroom'), to(373));
def(140, ch('A stoppered dark-blue bottle with something metal inside.', ['Break the bottle', 321], ['Put it back and go on down the tunnel past the junction', 281]));
def(141, end('dead', 'The floor opens and swallows you.'));
def(142, iff('has:Steel dagger', 34, 184));
def(143, fight(foe('Vampire Bat', 5, 4), {skMod:-2, win:350}));
def(144, ch('Three Sucker Worms in a pit; a brass box on the floor.', ['Jump down to get the box', 7], ['Close the door and carry on up the tunnel', 97]));
def(145, to(265));
def(146, ch('The woman invites you in.', ['Enter the room', 295], ['Slam the door and go back past the junction', 4]));
def(147, end('dead', 'The flying blades are too many.'));
def(148, st(-2, 'the lightning lock'), ch('The key does not fit.', ['Try the iron key', 259, 'has:Iron key'], ['Try the brass key', 75, 'has:Brass key']));
def(149, ch('A pear-shaped room; a Troglodyte asleep on a pile of rubble, a dagger and pouch by its head.', ['Tiptoe over to the next door', 330], ['Sneak up and take its dagger and pouch', 45]));
def(150, st(2, 'a long sleep'), to(238));
def(151, ch('A door in the left-hand wall; shuffling feet behind it.', ['Open the door', 60], ['Walk on', 32]));
def(152, ch('A solid door; clinking bones behind it.', ['Open the door', 210], ['Go back to the last junction and turn right', 37]));
def(153, drop('Onyx egg'), to(46));
def(154, item('Gorgon’s gallstone'), sk(-2, 'your fighting hand is locked'), ch('Your hand is locked round the gallstone.', ['Smash the brown pot', 397, '!f:brown'], ['Walk over to the new door in the other room', 347]));
def(155, st(1, 'a short nap'), luck(223, 336));
def(156, ch('“Zonk didn’t turn up. What do you want?”', ['Say you have brought a prize for the winner', 91], ['Say you were sent to referee the contest', 272]));
def(157, ch('The spear flies over your head.', ['Stop and throw it back at the Ogre', 110], ['Keep on running', 353]));
def(158, ch('“Two Gold Zagors to cross, in advance.”', ['Pay the ferryman two Gold Pieces stamped with a “Z”', [gold(-2), K('zgAdd', {by:-2}), to(399)], 'n:zg>=2'], ['Don’t pay', 260]));
def(159, K('doppel', {win:316, x:'The Doppelganger touches you and you fade into a twilight world.'}));
def(160, to(151));
def(161, ch('Dungheap Dan the mushroom man waits for applause.', ['Talk with Dan', 286], ['Ignore him and keep walking', 237]));
def(162, ch('A skeleton in a dusty room holds a fine-looking sword.', ['You need a sword: take it', 225, 'nosword'], ['Open the old box in the corner', 93], ['Leave through the door in the far wall', 121]));
def(163, ch('The Death Lords flee through an archway.', ['Chase after them', 219], ['Enter the side room the Goblins came from', 125]));
def(164, to(23));
def(165, ch('A tiny bone dragon’s head and a page from a tiny book.', ['Take the dragon’s head', 73], ['Read the page', 133], ['Leave everything and turn left into the tunnel', 32]));
def(166, unflag('zoot'), ch('A junction in the cave tunnel.', ['Turn left', 281], ['Turn right', 140]));
def(167, K('restore'), to(32));
def(168, to(314));
def(169, iff('has:Shield', 340, 189));
def(170, ch('Laughter behind a locked door in the right-hand wall.', ['Knock on the door', 187], ['Walk on', 304]));
def(171, flag('know92'), to(64));
def(172, end('dead', 'You fall through a trapdoor on to iron spikes.'));
def(173, st(-2, 'the biting skulls'), to(314));
def(174, ch('The Mindbender laughs at your sword.', ['Still strike him with your sword', 232], ['Use your whip', 382, 'has:Whip'], ['Use some garlic', 224, 'has:Garlic']));
def(175, K('crewLoss', {y:292, n:201}));
def(176, to(387));
def(177, to(208));
def(178, lk(1, 'the gloves saved you'), ch('A small iron canister leaking green smoke.', ['Throw it back through the hole in the wall', 235], ['Keep unscrewing the top', 134]));
def(179, st(1, 'the eyeballs'), item('Golden dragon tooth (27)'), lk(1, 'the golden tooth'), to(304));
def(180, luck(150, 366));
def(181, to(172));
def(182, ch('An old man in scarlet robes, with green eyes, greets you as Yaztromo.', ['Shake his hand', 8], ['Don’t shake his hand', 159]));
def(183, st(-1, 'the Metallix'), fight(foe('Metallix', 8, 12), {skMod:-2, note:'Only rocks and stones can harm it.', win:76}));
def(184, to(172));
def(185, st(1, 'the cheese'), item('Silver key', 'Spear'), to(86));
def(186, K('useNum', {re:'tooth', drop:1, no:365, q:'An Earth Elemental of Chaos rises: cast another golden tooth.', btn:'Cast it down', nolab:'You do not have the right tooth'}));
def(187, ch('“What’s the password?”', ['Zagor', 83], ['Arrow', 204], ['Chaos', 300]));
def(188, luck(40, 258));
def(189, K('arrows2', {y:236, n:358}));
def(190, iff('nosword', [ch('The Goblin’s sword lies here.', ['Take the Goblin’s sword', K('getSword', {n:'Goblin’s sword'})], ['Leave it'])]), item('Bronze medal'), to(23));
def(191, fight(foe('Troglodyte', 5, 4), {win:220}));
def(192, to(85));
def(193, st(-3, 'the Fire Sprite'), to(98));
def(194, fight(foe('Chaos Warrior', 10, 10), {win:356}));
def(195, fight(foe('Metallix', 8, 12), {skMod:-2, note:'Only rocks and stones can harm it.', win:76}));
def(196, st(-2, 'the dagger'), item('Steel dagger'), to(72));
def(197, unflag('breath'), st(4, 'the curse is lifted'), ch('Feeling fortified.', ['Leave the room and turn right into the tunnel', 13], ['Open the wooden crate', 375], ['Enter the back room', 132]));
def(198, fight(foe('Chaos Beast Man', 12, 13), {loseWounds:2, lose:117, win:331}));
def(199, fight(foe('Ogre', 8, 11), {win:248}));
def(200, item('Wooden dragon painted gold'), to(373));
def(201, end('dead', 'Three Orc arrows hit you in mid-air.'));
def(202, drop('Darkblade’s sword'), to(169));
def(203, drop('Silver key'), ch('The key snaps in the lock.', ['Use the bucket', 21], ['Use a Gold Piece stamped with a “Z”', 84, 'n:zg>=1']));
def(204, ch('A Troglodyte with two Lizard Men guards takes you for a contestant.', ['Tell him there has been a mistake', 156], ['Follow him in silence', 43]));
def(205, fight(foe('Hunchback', 6, 6), {foeDmg:0, onWound:'hunchW', winWounds:1, note:'Each round you lose costs you 2 Skill, not Stamina. Win one round and the fight is over.', win:391}));
def(206, flag('weap'), item('Whip'), ch('A leather whip is yours.', ['Leave the room and walk on up the tunnel', 151], ['Look at the contents of the box', 24, '!f:box24']));
def(207, end('dead', 'A poisoned dart; you wake tied to the rack.'));
def(208, end('dead', 'You wake strapped to Zagor’s marble slab.'));
def(209, ch('Two clay pots in a recess; the brown one rattles.', ['Smash open the red pot', 41, '!f:red'], ['Smash open the brown pot', 397, '!f:brown']));
def(210, ch('Five skeletons squabble over rat bones.', ['Enter the room', 296], ['Close the door and go back to the last junction and turn right', 37]));
def(211, st(2, 'the enchanted bench'), sk(1, 'the enchanted bench'), to(162));
def(212, fight(foe('Plague Bearer', 6, 4), {loseWounds:1, lose:end('dead', 'The Plague Bearer’s touch makes you one of them.'), win:241}));
def(213, st(2, 'the green tea'), to(71));
def(214, to(198));
def(215, ch('A gold ring stamped “30” and inscribed “Seeing Is Believing”.', ['Put the ring on your finger', 384], ['Leave it and climb the rope after the Goblin', 51], ['Leave it and go on up the tunnel', 23]));
def(216, gold(1), K('zgAdd', {by:1}), ch('The boat carries you to the cavern of giant crystals; two tunnels, “PITS” and “PUZZLES”.', ['Examine the giant crystals', 247], ['Enter the left-hand tunnel', 124], ['Enter the right-hand tunnel', 38]));
def(217, to(151));
def(218, sk(-2, 'cursed by the paper'), to(161));
def(219, ch('The floor opens round the four Death Lords; you are on the edge of a chasm.', ['Try to jump across the chasm', 46], ['Use a magic item to halt the earthquake', 354]));
def(220, item('Slate marked “arrow”', 'Steel dagger'), to(158));
def(221, ch('A junction in the cave tunnel.', ['Turn left', 281], ['Turn right', 140]));
def(222, ch('Two armored skeletons over a board game of gold and silver dragons.', ['Inspect the game more closely', 333], ['Close the door and walk on up the tunnel', 373]));
def(223, to(379));
def(224, end('dead', 'The Mindbender freezes your limbs: the surgeons take you.'));
def(225, K('getSword', {n:'Sword'}), ch('The skeleton’s sword is yours.', ['Open the old box', 93], ['Leave through the door in the far wall', 121]));
def(226, ch('An old armory; footprints in the dust lead to the far wall.', ['Walk over to the far wall yourself', 289], ['Close the door and walk on to the third door', 273]));
def(227, fight(foe('Orc', 6, 5), {win:[K('getSword', {n:'Orc’s sword'}), fight(foe('Dwarf', 6, 4), {win:243})]}));
def(228, end('dead', 'The Witch places a silver headband on you and your memory is gone.'));
def(229, item('Purple marble', 'Green marble', 'Transparent marble'), ch('The Hobgoblin wore a helmet.', ['Try the helmet on', 298], ['Return to the path and go on south', 238]));
def(230, iff('has:Magnifying glass', 39, 97));
def(231, luck(96, 256));
def(232, end('dead', 'The Mindbender freezes your limbs: the surgeons take you.'));
def(233, ch('The boy wants a wooden brick for his set.', ['Give him your wooden brick', [drop('Wooden brick'), to(116)], 'has:Wooden brick'], ['Don’t give it (or you have none)', 44]));
def(234, to(304));
def(235, ch('The green smoke clears.', ['Rummage around in the dirt', 242, '!f:dirt'], ['Leave the room and walk on to the second door', 56]));
def(236, end('dead', 'A Goblin arrow strikes you in the throat.'));
def(237, ch('The path splits.', ['Keep east towards Firetop Mountain', 19], ['Turn south towards Darkwood Forest and Yaztromo’s Tower', 120]));
def(238, flag('crew', 10), ch('Lorrie’s crew of nine sails you down the Red River; an Orc clings to an upturned boat.', ['Tell Lorrie to slow down and pick up the Orc', 398], ['Sail on', 136]));
def(239, fight([foe('First Mummy', 9, 12), foe('Second Mummy', 9, 12), foe('Third Mummy', 9, 12), foe('Fourth Mummy', 9, 12), foe('Fifth Mummy', 9, 12), foe('Sixth Mummy', 9, 12)], {win:10}));
def(240, to(166));
def(241, item('Plain gold tooth'), ch('A human skull with a candle on top; its top has been cut through.', ['Lift the top of the skull', 165], ['Leave and turn left into the tunnel', 32]));
def(242, flag('dirt'), gold(1), item('Whistle', 'Onyx egg'), ch('A chain is bolted to the wall.', ['Tug on the chain', 332, '!f:chain'], ['Leave and walk on to the second door', 56]));
def(243, iff('f:breath', 197, ch('The Orc and the Dwarf lie dead.', ['Leave the room and turn right into the tunnel', 13], ['Open the wooden crate', 375], ['Enter the back room', 132])));
def(244, flag('know94'), ch('Half a sentence: “…numbered 94 and destroys an Air Elemental of Chaos.”', ['Put the copper bracelet on your wrist', 62], ['Hang the pendant round your neck', 105], ['Put the bracelet and the pendant in your backpack', 313], ['Look at the weapons', 206, '!f:weap'], ['Leave the room and walk on up the tunnel', 151]));
def(245, to(271));
def(246, end('dead', 'The poisonous smoke is lethal.'));
def(247, ch('A treasure chest full of gems among the giant crystals.', ['Take a handful of diamonds', 342], ['Enter the left-hand tunnel', 124], ['Enter the right-hand tunnel', 38]));
def(248, st(1, 'the cheese'), item('Silver key', 'Spear'), to(86));
def(249, iff('has:Ring of Invisibility', 328, 85));
def(250, ch('Dusk is coming; Stonebridge is not far.', ['Find somewhere to sleep while it is still light', 329], ['Keep walking towards Stonebridge', 143]));
def(251, st(-1, 'the acid'), iff('has:Water bottle', 293, 16));
def(252, end('dead', 'The net pins you and a Goblin’s blade is at your throat.'));
def(253, item('Bronze dragon tooth (280)'), to(3));
def(254, iff('has:Silver dagger', fight(foe('Vampire', 10, 15), {note:'Your silver dagger can kill it. Once you win a round you may run out of the room.', flee:{to:172, label:'Run out of the room and up the tunnel'}, win:390}), fight(foe('Vampire', 10, 15), {noHit:1, winWounds:1, note:'Your sword cannot harm it. Win one round and you escape up the tunnel.', win:172})));
def(255, lk(2, 'the shaman’s blessing'), to(271));
def(256, to(393));
def(257, iff('has:Steel dagger', 217, 311));
def(258, to(11));
def(259, st(-2, 'the lightning lock'), ch('The key does not fit.', ['Try the bronze key', 148, 'has:Bronze key'], ['Try the brass key', 75, 'has:Brass key']));
def(260, fight(foe('Wererat', 8, 5), {win:216}));
def(261, stDieS('the biting skulls'), to(314));
def(262, ch('The Inquisitor’s first puzzle: the sword and dagger.', ['Work out the dagger’s worth and turn to that number', [K('pz', {a:50, q:'The dagger’s worth in Copper Pieces (turn to that number)'})]], ['You do not know the answer', 127]));
def(263, ch('Your back to a boulder on the plain; wood close by.', ['Make a fire', 28], ['Go to sleep', 359]));
def(264, item('Golden dragon tooth (94)'), lk(1, 'the golden tooth'), to(4));
def(265, end('dead', 'The Gorgon’s gaze turns you to stone.'));
def(266, ch('The poison drains away with your blood.', ['Look at the staff', 20], ['Leave and pursue the Death Lords', 219]));
def(267, ch('A rustle in the bushes to your left and a piercing howl.', ['Charge into the bushes', 72], ['Stand your ground', 374]));
def(268, ch('“I only bet gold against gold.”', ['Bet something made of gold', 326, 'goldobj'], ['You have no gold object: don’t bet', 380]));
def(269, end('dead', 'You fall victim to the Sap Chair.'));
def(270, to(4));
def(271, to(182));
def(272, roll('1d6', [[1, 3, 234], [4, 6, 111]], 'Roll one die as the Lizard Man hurls his spear'));
def(273, ch('A solid iron door; silence behind it.', ['Open the door', 87], ['Walk further up the tunnel', 23]));
def(274, to(149));
def(275, ch('The snake’s venom is spent on your armor.', ['Look at the staff', 20], ['Leave and pursue the Death Lords', 219]));
def(276, stDieS('Zagor’s poison'), to(238));
def(277, fight(foe('Death Head', 9, 9), {dhead:1, note:'Unless you have a silver dagger, each wound you give it costs it only 1 Stamina.', win:35}));
def(278, to(372));
def(279, ch('The rock hits the Metallix.', ['Carry on throwing rocks', 183], ['Attack it with your sword now', 195]));
def(280, to(365));
def(281, ch('Three padlocked doors; a junction.', ['Turn left', 37], ['Keep going straight on', 152]));
def(282, ch('The Dog Beast’s headband holds a sparkling jewel.', ['Wear the headband', 338], ['Search the chamber', 115]));
def(283, ch('Three warrior statues; the door slams shut and a wall rises on a huge snake.', ['Try to open the new door', 138], ['Try the door you came through', 381], ['Get ready to fight', 294]));
def(284, item('Copper Piece', 'Copper Piece', 'Copper Piece', 'Garlic', 'Paper marked “Leg”'), ch('A crude metal ear-ring shaped like an earwig.', ['Wear the ear-ring', 100], ['Walk up to the door ahead', 149]));
def(285, end('dead', 'A steel sphere lodges in your arm; you wake on Zagor’s operating table.'));
def(286, item('Mushroom'), to(237));
def(287, to(387));
def(288, drop('Lantern'), K('mummyFire', {win:102}));
def(289, ch('Broken weapons rise and hover round you.', ['Make a run for the door', 74], ['Fight the weapons', 147], ['Drop your own sword', 348]));
def(290, to(337));
def(291, fight(foe('Chaos Slime Beast', 12, 12), {postRound:'slime', note:'After each Attack Round roll one die: 4–6 and its drool costs you 1 more Stamina.', win:9}));
def(292, luck(40, 258));
def(293, K('boxTake'), ch('The box held only a page from a tiny book.', ['Read the page', 230], ['Walk on up the tunnel', 97]));
def(294, ch('Fight the Gorgon:', ['With your eyes open', 265], ['With your eyes closed', 31]));
def(295, to(228));
def(296, fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 6, 4), foe('Third Skeleton', 5, 5), foe('Fourth Skeleton', 5, 4), foe('Fifth Skeleton', 6, 4)], {win:61}));
def(297, to(365));
def(298, sk(-3, 'the Helmet of Confusion'), lk(-2, 'the Helmet of Confusion'), to(238));
def(299, end('dead', 'The Brainbiter gnaws into your head.'));
def(300, ch('Three Lizard Men barge out with spears.', ['Turn and run up the tunnel', 367], ['Stand and fight the Lizard Men', 137]));
def(301, lk(2, 'the shaman’s blessing'), to(271));
def(302, st(-2, 'the snake’s venom'), K('roll20', {y:266, n:378}));
def(303, iff('has:Lantern', 80, 278));
def(304, ch('A T-junction.', ['Go left', 109], ['Go right', 349]));
def(305, ch('A lavish chamber; a woman at a glass table.', ['You wear the gold ring “Seeing Is Believing”: turn to its number', [K('pz', {a:30, q:'The number on your ring (turn to that number)'})], 'f:ringSIB'], ['You are not wearing that ring', 146]));
def(306, gold(3), K('zgAdd', {by:3}), item('Steel dagger', 'Steel dagger'), ch('A folded, brown-stained paper falls from the Trackers’ boots.', ['Take the paper', 218], ['Leave it on the ground', 106]));
def(307, K('boxTake'), ch('The box held only a page from a tiny book.', ['Read the page', 230], ['Walk on up the tunnel', 97]));
def(308, item('Bronze dragon tooth (280)'), to(3));
def(309, flag('zoot'), ch('Zoot Zimmer offers you herbal tea.', ['Drink some tea', 213], ['Decline and set off at once', 361]));
def(310, end('dead', 'A crossbow bolt sinks into your neck.'));
def(311, end('dead', 'The undead warrior strangles you.'));
def(312, to(182));
def(313, item('Copper bracelet', 'Silver pendant'), iff('has:Garlic', 78, ch('The bracelet and pendant go in your backpack.', ['Look at the weapons', 206, '!f:weap'], ['Leave the room and walk on up the tunnel', 151])));
def(314, ch('A small room: a door opposite, a trapdoor and an ornate oak chair.', ['Open the door opposite', 283], ['Open the trapdoor', 368], ['Sit on the oak chair', 269]));
def(315, iff('has:Steel dagger', 14, 297));
def(316, gold(15), ch('Yaztromo tells you of the golden dragons’ teeth and sends you to Zoot Zimmer and Deep Sea’s store.', ['Talk to the boy outside the store', 233], ['Enter the store at once', 345]));
def(317, item('Breastplate'), sk(1, 'the breastplate'), lk(1, 'the breastplate'), to(170));
def(318, item('Ring of Invisibility'), to(250));
def(319, end('dead', 'The Ogre’s spear thuds into your back.'));
def(320, sk(-2, 'the lucky charm'), st(-4, 'the lucky charm'), to(32));
def(321, item('Brass egg'), to(281));
def(322, ch('The text on the page is too small to read.', ['Read it with your magnifying glass', 244, 'has:Magnifying glass'], ['Put the copper bracelet on your wrist', 62], ['Hang the pendant round your neck', 105], ['Put the bracelet and the pendant in your backpack', 313], ['Look at the weapons', 206, '!f:weap'], ['Leave the room and walk on up the tunnel', 151]));
def(323, flag('breath'), note('Demon’s breath: from now on you lose 1 Stamina at every new section until you eat some Orc fleas.'), to(372));
def(324, end('dead', 'The cage traps you and the Orc guards take you to the surgeons.'));
def(325, fight(foe('Razorfish', 7, 8), {win:89}));
def(326, K('eyeballs', {y:179, b:128, n:351}));
def(327, end('dead', 'A poisoned dart from the Goblin’s blowpipe.'));
def(328, luck(346, 192));
def(329, ch('A safe cellar under the burnt hut: two clay pots and a wooden box.', ['Go to sleep', 95], ['Examine the clay pots', 386, '!f:pots'], ['Examine the wooden box', 33, '!f:box33'], ['Find somewhere else to sleep', 180]));
def(330, to(158));
def(331, item('Iron key', 'Bronze key', 'Brass key'), ch('Three keys on the guard’s keyring. Try:', ['The iron key', 259], ['The bronze key', 148], ['The brass key', 75]));
def(332, flag('chain'), ch('A secret compartment behind the stone.', ['Put your arm into the compartment', 92], ['Rummage around in the dirt', 242, '!f:dirt'], ['Leave and walk on to the second door', 56]));
def(333, ch('The skeletons rise as you pick up a gold dragon.', ['Run out of the room with the dragon', 200], ['Stand and fight', 369]));
def(334, to(265));
def(335, note('Zagor summons an Air Elemental of Chaos. No weapon can harm it.'), iff('teeth', 113, 177));
def(336, st(-4, 'the snake’s bite'), to(379));
def(337, ch('A polished breastplate lies on a table.', ['Put the breastplate on', 317], ['Open the door in the opposite wall', 170]));
def(338, end('dead', 'The jewel’s sorcery wipes your memory away.'));
def(339, ch('A Goblin in the ceiling hole has failed to net you.', ['Climb the rope after the Goblin', 51], ['Take the skeleton’s gold ring', 215], ['Leave and press on up the tunnel', 23]));
def(340, fight([foe('First Goblin', 5, 4), foe('Second Goblin', 5, 5)], {win:163}));
def(341, ch('Something sparkles in the bushes.', ['Stop to find out what it is', 82], ['Run on', 267]));
def(342, iff('has:Leather gloves', 12, 42));
def(343, fight(foe('Goblin', 5, 5), {win:190}));
def(344, to(208));
def(345, to(309));
def(346, drop('Ring of Invisibility'), to(102));
def(347, ch('Through a barred window: an Orc and a hunchbacked Dwarf at a table; a wooden crate below it.', ['Open the door and attack the Orc', 227], ['Walk on down the tunnel', 13]));
def(348, K('loseSword'), lk(-1, 'feeling defenseless'), to(273));
def(349, ch('A door in the right-hand wall; chopping sounds behind it.', ['Open the door', 194], ['Walk on', 151]));
def(350, to(238));
def(351, ch('“What bet?” sneers the Barbarian.', ['Avoid trouble and leave the room', 6], ['Challenge the Barbarian to a fight', 99]));
def(352, to(238));
def(353, to(86));
def(354, ch('The island is crumbling: drop one item.', ['Drop an onyx egg down the chasm', 153, 'has:Onyx egg'], ['Drop a glass marble down the chasm', 394, 'marble'], ['Tap the floor with a skull staff', 65, 'has:Hawthorn staff'], ['You have none of these: jump across the chasm', 46, 'none354']));
def(355, K('getSword', {n:'Darkblade’s sword'}), to(68));
def(356, ch('The Chaos Warrior’s living quarters.', ['Look at the box', 24, '!f:box24'], ['Look at the weapons', 206, '!f:weap'], ['Leave the room and walk on up the tunnel', 151]));
def(357, to(359));
def(358, fight([foe('First Goblin', 5, 4), foe('Second Goblin', 5, 5)], {win:163}));
def(359, to(221));
def(360, iff('has:Garlic', 181, ch('A Vampire steps out of the shadows.', ['Fight the Vampire', 254], ['Close the door and walk on up the tunnel', 172])));
def(361, to(71));
def(362, SK(270, 324, 'An iron cage falls: roll two dice against your Skill'));
def(363, lk(-1, 'the key will not fit'), ch('You must think of another way to escape.', ['Use the bucket', 21], ['Use a Gold Piece stamped with a “Z”', 84, 'n:zg>=1']));
def(364, ch('You surface in the cavern of giant crystals; two tunnels, “PITS” and “PUZZLES”.', ['Examine the giant crystals', 247], ['Enter the left-hand tunnel', 124], ['Enter the right-hand tunnel', 38]));
def(365, to(208));
def(366, st(2, 'a long sleep'), fight(foe('Hobgoblin', 6, 7), {win:229}));
def(367, roll('1d6', [[1, 3, 234], [4, 6, 111]], 'Roll one die as the Lizard Man hurls his spear'));
def(368, K('rats', {win:108}));
def(369, fight([foe('First Skeleton Warrior', 8, 6), foe('Second Skeleton Warrior', 7, 6)], {mode:'all', win:58}));
def(370, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 4)], {win:129}));
def(371, ch('“How many gold coins are there in this room?” Count them in the illustration.', ['You know how many: turn to that number', [K('pz', {a:52, q:'The number of gold coins (turn to that number)'})]], ['You get it wrong or do not know', 232]));
def(372, ch('A room full of skulls that shuffle towards you.', ['Try to leap over the skulls', 47], ['Brave walking through them', 173]));
def(373, ch('A T-junction.', ['Go left', 4], ['Go right', 48]));
def(374, iff('has:Shield', 49, 196));
def(375, item('Silver bell'), ch('A small silver bell among rotten cabbage leaves.', ['Leave the room and turn right into the tunnel', 13], ['Enter the back room', 132, '!f:back132']));
def(376, flag('knowCach'), note('You fill your pockets with gold coins (the book gives no number) and learn the word “Cachondo”.'), to(249));
def(377, sk(-2, 'the acid jelly'), st(-3, 'the acid jelly'), iff('has:Healing balm', ch('Use your Healing Balm?', ['Use it', [drop('Healing balm'), sk(1, 'Healing Balm'), st(2, 'Healing Balm')]], ['Keep it'])), ch('You bandage your hand.', ['Rummage around in the dirt', 242, '!f:dirt'], ['Leave and walk on to the second door', 56]));
def(378, end('dead', 'The snake’s poison works too fast.'));
def(379, ch('“Give me a Gold Piece!” demands the old hunchback.', ['Give him a Gold Piece', 123, 'gold>=1'], ['You have none, or will not give one', 245]));
def(380, roll('1d6', [[1, 3, 234], [4, 6, 111]], 'Roll one die as the Lizard Man hurls his spear'));
def(381, luck(31, 265));
def(382, ch('You bind the Mindbender with your whip.', ['Search the room', 376], ['Walk through the door the Mindbender came from', 249]));
def(383, iff('has:Rope', 303, 104));
def(384, flag('ringSIB'), ch('A warm glow spreads through you.', ['Climb the rope after the Goblin', 51], ['Leave the room and go on up the tunnel', 23]));
def(385, to(198));
def(386, flag('pots'), item('Iron key (142)'), ch('You keep the iron key stamped “142”.', ['Examine the wooden box', 33, '!f:box33'], ['Go to sleep', 95], ['Find somewhere else to sleep', 180]));
def(387, end('dead', 'A poisoned dart from the secret door’s handle.'));
def(388, SK(160, 257, 'The Warrior grabs for your neck: roll two dice against your Skill'));
def(389, ch('A small room of bones and dirt; a chain bolted to the wall.', ['Rummage around in the dirt', 242, '!f:dirt'], ['Pull on the chain', 332, '!f:chain'], ['Walk on to the second door', 56]));
def(390, to(172));
def(391, to(301));
def(392, iff('has:Mushroom', [drop('Mushroom'), to(139)], 246));
def(393, K('snakes393', {y:25, n:145}));
def(394, to(46));
def(395, fight(foe('Ogre', 8, 10), {win:248}));
def(396, luck(67, 251));
def(397, flag('brown'), item('Silver ring (69)'), ch('A silver ring stamped “69” in a ball of straw.', ['Put the ring on a finger', 277], ['Smash the red pot', 41, '!f:red'], ['Leave it and go to the new door in the room of statues', 347]));
def(398, K('crewRoll'), luck(77, 175));
def(399, roll('1d6', [[1, 4, 310], [5, 6, 364]], 'Roll one die as the Lizard Men fire their crossbows'));
def(400, end('win', 'Zagor is defeated and Allansia is saved.'));
const PG0 = 12, PGN = 116;
const PG = [0, 12, 12, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 20, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 22, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 32, 32, 32, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 38, 38, 38, 38, 39, 39, 39, 39, 40, 41, 41, 41, 41, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 44, 45, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 57, 57, 57, 57, 58, 58, 58, 58, 58, 58, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 68, 68, 69, 70, 70, 70, 70, 71, 71, 71, 71, 71, 71, 72, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 80, 81, 81, 81, 81, 82, 82, 82, 83, 83, 84, 84, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 87, 87, 88, 88, 88, 89, 89, 89, 90, 90, 90, 90, 91, 92, 92, 92, 93, 93, 93, 93, 94, 95, 95, 95, 95, 96, 96, 96, 96, 96, 97, 98, 98, 98, 98, 98, 99, 99, 99, 99, 99, 99, 100, 100, 101, 101, 101, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 113];
const PE = [0, 12, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 38, 38, 38, 38, 38, 39, 39, 39, 40, 41, 41, 41, 41, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 44, 45, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 68, 68, 69, 70, 70, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 78, 79, 79, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 84, 84, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 87, 87, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 91, 92, 92, 92, 93, 93, 93, 93, 94, 95, 95, 95, 95, 96, 96, 96, 96, 96, 97, 98, 98, 98, 98, 98, 99, 99, 99, 99, 99, 99, 100, 100, 100, 101, 101, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 113];
const RULINGS = [
  ['No Provisions', 'This adventure starts with no Provisions and no potion, as the book says; you regain Stamina only where a section gives it.'],
  ['Golden dragons’ teeth', 'When the book has you cast a tooth and turn to its number, the guide offers each numbered tooth you carry and turns to its number. The tooth with the flaming heart has no number: the guide offers it only once you have read the number of the Fire Elemental of Light (81), and then turns there.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Inquisitor’s puzzles, Zoot’s house, the gold coins, your ring), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Keys and rings with numbers', 'The guide keeps the numbers stamped on your items (the iron key, the silver ring, the gold ring) and turns to them when the book says so.'],
  ['Gold Pieces stamped with a “Z”', 'The guide counts how many of your Gold Pieces carry Zagor’s “Z”, for the ferryman and the Goblin’s cell.'],
  ['Without a sword', 'If you lose your sword, the guide takes 2 off your Attack Strength until you find another, as 340, 343 and 358 say.'],
  ['Demon’s breath', 'After 323 the guide takes 1 Stamina at every new section until you eat the Orc fleas (197).'],
  ['The crew', 'The guide counts Lorrie’s crew (ten with you) and takes the arrows’ toll for you.'],
  ['The eyeball contest (326)', 'Each contestant rolls five dice in one tap. If you do not win but tie with the Barbarian, you have not eaten more than he has (128).'],
  ['The duel with Zagor', 'Zagor makes you take off your armor: if you wear the breastplate, its Skill point does not count in the duel.']
];
const GOLDRE = /\bgold|golden|silver\b/i;
const isGS = x => GOLDRE.test(x) && !/painted gold|Copper/i.test(x);
const isG = x => /\bgold|golden/i.test(x) && !/painted gold/i.test(x);
const numOf = x => { const m = String(x).match(/\((\d+)\)/); return m ? m[1] : null; };
const teethWithNum = c => inv(c).filter(x => /tooth/i.test(x) && numOf(x));
const skNow = c => num(c.sk) - (F0(c).noSword ? 2 : 0);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:s.a || 1}]; },
  useNum(c, s, h){ const re = new RegExp(s.re, 'i'), o = [];
    for(const x of inv(c)) if(re.test(x) && numOf(x)) o.push([`${s.btn}: ${x}`, [...(s.drop ? [drop(x)] : []), to(numOf(x))]]);
    if(/tooth/.test(s.re) && F0(c).know315 && hasI(c, 'Golden dragon tooth with a flaming heart')) o.push([`${s.btn}: the tooth with the flaming heart (Fire Elemental of Light, 315)`, [drop('Golden dragon tooth with a flaming heart'), to(315)]]);
    o.push([s.nolab, [to(s.no)]]);
    return [ch(s.q, ...o)]; },
  zgAdd(c, s, h){ const F = F0(c); F.zg = Math.max(0, num(F.zg) + num(s.by)); return []; },
  payCoin(c, s, h){ const F = F0(c); c.gold = Math.max(0, num(c.gold) - 1); if(num(F.zg) > num(c.gold)) F.zg = num(c.gold); h.say(c, `You give the old man a Gold Piece. Gold ${c.gold}.`); return []; },
  giveGS(c, s, h){ const o = []; const ok = s.gold ? isG : isGS;
    if(num(c.gold) > 0) o.push(['Give a Gold Piece', [fn('payCoin'), ...A(s.y)]]);
    for(const x of [...new Set(inv(c))]) if(ok(x)) o.push([`Give: ${x}`, [drop(x), ...A(s.y)]]);
    if(!o.length) return A(s.n);
    return [ch(s.q, ...o)]; },
  getSword(c, s, h){ const F = F0(c); if(F.noSword){ F.noSword = 0; h.say(c, 'You have a sword again: your Attack Strength is back to normal.'); } c.inv = c.inv || []; c.inv.push(s.n); return []; },
  loseSword(c, s, h){ const F = F0(c); const i = inv(c).findIndex(x => /sword/i.test(x)); if(i >= 0) c.inv.splice(i, 1); if(!inv(c).some(x => /sword/i.test(x))){ F.noSword = 1; h.say(c, 'Without a sword: −2 to your Attack Strength until you find another.'); } return []; },
  restore(c, s, h){ return [ch('The lucky charm rewards you: restore one score to its Initial value.', ['Restore your Skill', [{t:'restore', a:['sk']}]], ['Restore your Stamina', [{t:'restore', a:['st']}]])]; },
  crewAdd(c, s, h){ const F = F0(c); F.crew = Math.max(1, num(F.crew) + num(s.by)); h.say(c, `The crew, with you: ${F.crew}.`); return []; },
  crewRoll(c, s, h){ return [dz('cr', '1d6', 'Roll one die: the arrows strike down that many of the crew'), fn('crewRoll2', s)]; },
  crewRoll2(c, s, h){ const F = F0(c); F.crew = Math.max(1, num(F.crew) - num(F.cr)); h.say(c, `The crew, with you: ${F.crew}.`); return []; },
  crewLoss(c, s, h){ return [fn('crewRoll'), fn('crewLoss2', s)]; },
  crewLoss2(c, s, h){ return A(num(F0(c).crew) > 1 ? s.y : s.n); },
  razor(c, s, h){ return [dz('rz', '1d6', 'Roll one die for the number of Razorfish'), fn('razor2', s)]; },
  razor2(c, s, h){ const F = F0(c); h.say(c, `${num(F.rz)} Razorfish against a crew of ${num(F.crew)}.`); return A(num(F.rz) >= num(F.crew) ? s.y : s.n); },
  arrows2(c, s, h){ return [dz('a1', '1d6', 'Roll one die for the first arrow'), dz('a2', '1d6', 'Roll one die for the second arrow'), fn('arrows3', s)]; },
  arrows3(c, s, h){ const F = F0(c); return A(num(F.a1) <= 3 || num(F.a2) <= 3 ? s.y : s.n); },
  roll20(c, s, h){ const F = F0(c); F.r20 = 0; F.r20n = 0; return [fn('roll20b', s)]; },
  roll20b(c, s, h){ return [dz('r20d', '1d6', 'Roll one die towards 20'), fn('roll20c', s)]; },
  roll20c(c, s, h){ const F = F0(c); F.r20 = num(F.r20) + num(F.r20d); F.r20n = num(F.r20n) + 1; h.say(c, `Total ${F.r20} after ${F.r20n} roll${F.r20n > 1 ? 's' : ''}.`);
    if(F.r20 >= 20) return A(F.r20n <= 5 ? s.y : s.n); return [fn('roll20b', s)]; },
  snakes393(c, s, h){ return [dz('sn', '1d6', 'Roll one die: that many snakes bite your hand'), fn('snakes2', s)]; },
  snakes2(c, s, h){ const n = num(F0(c).sn); return [st(-n, 'the Gorgon’s snakes'), ...A(n <= 3 ? s.y : s.n)]; },
  armRoll(c, s, h){ const k = ['Shield', 'Helmet', 'Breastplate'].filter(x => hasI(c, x)).length; F0(c).armK = k; return [dz('ar', '1d6', `Roll one die, then add 1 for each piece of armor (you have ${k})`), fn('armRoll2', s)]; },
  armRoll2(c, s, h){ const F = F0(c), t = num(F.ar) + num(F.armK); h.say(c, `Total ${t}.`); return A(t <= 4 ? s.y : s.n); },
  mummyFire(c, s, h){ return [dz('mf', '1d6', 'Roll one die: that many Mummies catch fire'), fn('mummy2', s)]; },
  mummy2(c, s, h){ const n = Math.max(0, 6 - num(F0(c).mf)); h.say(c, n ? `${n} Mumm${n > 1 ? 'ies' : 'y'} left to fight.` : 'All six Mummies burn.');
    if(!n) return A(s.win); const fs = []; for(let i = 0; i < n; i++) fs.push(foe(`Mummy ${i + 1}`, 9, 12)); return [fight0(fs, {win:s.win})]; },
  rats(c, s, h){ return [dz('rt', '1d6', 'Roll one die: that many Giant Sewer Rats come up'), fn('rats2', s)]; },
  rats2(c, s, h){ const n = Math.max(1, num(F0(c).rt)), fs = []; for(let i = 0; i < n; i++) fs.push(foe(`Giant Sewer Rat ${i + 1}`, 5, 3)); return [fight0(fs, {win:s.win})]; },
  boxTake(c, s, h){ return [ch('The box is large: to take it you must leave two other items behind.', ['Take the box', [fn('dropOne', {q:'Leave behind the first item'}), fn('dropOne', {q:'Leave behind the second item'}), item('Box marked “Fire”')], 'items2'], ['Leave the box', []])]; },
  dropOne(c, s, h){ const o = [...new Set(inv(c))].map(x => [x, [drop(x)]]); if(!o.length) return []; return [ch(s.q, ...o)]; },
  shop116(c, s, h){ const F = F0(c); F.shopN = 0; c.gold = Math.max(0, num(c.gold) - 10); h.say(c, `You hand over 10 Gold Pieces. Gold ${c.gold}.`); return [fn('shopPick', s)]; },
  shopPick(c, s, h){ const F = F0(c); if(num(F.shopN) >= 5) return []; const L = [['Lantern'], ['Rope'], ['Hammer and Iron Spikes', 'Hammer', 'Iron spikes'], ['Garlic'], ['Mirror'], ['Axe'], ['Water Bottle', 'Water bottle'], ['Magnifying Glass', 'Magnifying glass'], ['Quill, Ink and Paper', 'Quill, ink and paper'], ['Silver Dagger', 'Silver dagger'], ['Leather Gloves', 'Leather gloves'], ['Healing Balm', 'Healing balm']];
    const o = L.filter(x => !(F.shopGot || []).includes(x[0])).map(x => [`Buy ${x[0]}`, [fn('shopGot', {k:x[0]}), item(...(x.length > 1 ? x.slice(1) : x)), fn('shopPick', s)]]);
    return [ch(`Choose item ${num(F.shopN) + 1} of 5 from Deep Sea’s slate`, ...o)]; },
  shopGot(c, s, h){ const F = F0(c); F.shopN = num(F.shopN) + 1; F.shopGot = (F.shopGot || []).concat([s.k]); return []; },
  eyeballs(c, s, h){ return [dz('eY', '5d6', 'Roll five dice for yourself'), dz('eB', '5d6', 'Five dice for the Barbarian'), dz('eC', '5d6', 'Five dice for the Caveman'), dz('eT', '5d6', 'Five dice for the Troglodyte'), fn('eye2', s)]; },
  eye2(c, s, h){ const F = F0(c), T = {You:num(F.eY), Barbarian:num(F.eB), Caveman:num(F.eC), Troglodyte:num(F.eT)};
    h.say(c, `You ${T.You}, Barbarian ${T.Barbarian}, Caveman ${T.Caveman}, Troglodyte ${T.Troglodyte}.`);
    const top = Math.max(...Object.values(T)), win = Object.keys(T).filter(k => T[k] === top);
    if(win.length > 1){ F.eTie = win; F.eTot = T; return [fn('eyeTie', s)]; }
    return fnx.eyeEnd(c, s, h, win[0], T); },
  eyeTie(c, s, h){ const F = F0(c), w = F.eTie; return [...w.map((k, i) => dz('et' + i, '1d6', `Tie-break: one die for ${k === 'You' ? 'yourself' : 'the ' + k}`)), fn('eyeTie2', s)]; },
  eyeTie2(c, s, h){ const F = F0(c), w = F.eTie, R = w.map((k, i) => num(F['et' + i])), top = Math.max(...R), ww = w.filter((k, i) => R[i] === top);
    if(ww.length > 1){ F.eTie = ww; return [fn('eyeTie', s)]; } return fnx.eyeEnd(c, s, h, ww[0], F.eTot); },
  eyeEnd(c, s, h, w, T){ h.say(c, w === 'You' ? 'You win the contest!' : `The ${w} wins the contest.`); if(w === 'You') return A(s.y); if(w === 'Barbarian' || T.Barbarian >= T.You) return A(s.b); return A(s.n); },
  harpy(c, s, h){ const F = F0(c); F.hpS = 6; F.egS = 11; if(hasI(c, 'Steel dagger')) return [ch('Throw your steel dagger at the Harpy first?', ['Throw the dagger', [drop('Steel dagger'), dz('hd', '1d6', 'Roll one die: 4–6 and the dagger hits the Harpy'), fn('harpyD', s)]], ['Don’t throw it', [fn('harpyR', s)]])]; return [fn('harpyR', s)]; },
  harpyD(c, s, h){ const F = F0(c); if(num(F.hd) >= 4){ F.hpS = num(F.hpS) - 2; h.say(c, `The dagger hits: Harpy Stamina ${F.hpS}.`); } else h.say(c, 'The dagger misses.'); return [fn('harpyR', s)]; },
  harpyR(c, s, h){ return [dz('hA', '2d6', 'Two dice for the Harpy (Skill 7)'), dz('eA', '2d6', 'Two dice for the giant eagle (Skill 6)'), fn('harpy2', s)]; },
  harpy2(c, s, h){ const F = F0(c), a = num(F.hA) + 7, b = num(F.eA) + 6;
    if(a > b){ F.egS = num(F.egS) - 2; h.say(c, `Harpy ${a}, eagle ${b}: the eagle is wounded, Stamina ${F.egS}.`); }
    else if(b > a){ F.hpS = num(F.hpS) - 2; h.say(c, `Eagle ${b}, Harpy ${a}: the Harpy is wounded, Stamina ${F.hpS}.`); }
    else h.say(c, `${a} each: no wound.`);
    if(num(F.hpS) <= 0) return A(s.y); if(num(F.egS) <= 0) return [end('dead', 'The Harpy wins and you fall from the giant eagle to your death.')]; return [fn('harpyR', s)]; },
  doppel(c, s, h){ return [dz('dA', '2d6', `Your Attack Strength: two dice + Skill ${skNow(c)}`), dz('dB', '2d6', 'The Doppelganger’s: two dice + Skill 9'), fn('doppel2', s)]; },
  doppel2(c, s, h){ const F = F0(c), a = num(F.dA) + skNow(c), b = num(F.dB) + 9; h.say(c, `${a} against ${b}.`);
    if(a === b) return [fn('doppel', s)]; F.dWin = a > b ? 1 : 0;
    return [dz('d1', '1d6', `${a > b ? 'You won the round' : 'It won the round'}: roll the first die (a double decides it)`), dz('d2', '1d6', 'Roll the second die'), fn('doppel3', s)]; },
  doppel3(c, s, h){ const F = F0(c); if(num(F.d1) !== num(F.d2)){ h.say(c, 'No double.'); return [fn('doppel', s)]; } return F.dWin ? A(s.win) : [end('dead', s.x)]; },
  gorgonBite(c, st, f, r, h){ if(!r) return {label:'The Gorgon’s snakes bite: roll one die', n:1}; h.chg(c, 'st', -r[0], {why:'snake bites'}); return num(c.st) <= 0 ? 'dead' : null; },
  hunchW(c, st, f, r, h){ const d = num(f.pend && f.pend.d); if(d) h.chg(c, 'st', d, {quiet:true}); h.chg(c, 'sk', -2, {why:'the withering stick'}); h.say(c, 'The withering stick costs you 2 Skill instead of Stamina.'); return null; },
  chaosHit(c, st, f, r, h){ if(!r) return {label:'You win the round: roll one die (5 or 6 pierces its heart)', n:1}; if(r[0] >= 5){ h.say(c, 'Your blow pierces its heart.'); return {end:A(st._win)}; } h.say(c, 'You miss its heart.'); return null; },
  slime(c, st, f, r, h){ if(!r) return {label:'Roll one die for the Slime Beast’s drool (4–6 hits you)', n:1}; if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'acid drool'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  chaosW(c, s, h){ return [fight0(s.foe, {noHit:1, onHit:'chaosHit', _win:s.win, note:'Its Stamina does not fall: each round you win, roll one die and 5 or 6 pierces its heart.'})]; }
};
const book0 = {id:'ff:50', sys:'ff', title:'Return to Firetop Mountain', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[{k:'r79', q:'Section 79 sends you to 352 to look in the chamber the Gorgon came from, but 352 is the Goblins’ cellar outside the mountain; section 96 sends you to 209, the Gorgon’s side chamber, for the same choice.', why:'The printed number at 79 looks like a misprint.', a:'Go to 209, the side chamber, as 96 does', b:'Follow the printed 352'}], prov0:0, gold0:0, potion:false,
  kit:['Sword', 'Backpack', 'Lantern'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A fine sword, clothes for travelling, a backpack and a lantern. No Provisions and no Gold.',
  startLine:'Anvil: Moose has sent you south to find the wizard Yaztromo.',
  begin(c){ const F = F0(c); F.zg = 0; F.crew = 0; },
  test(c, t){ const F = F0(c);
    if(t === 'nosword') return !!F.noSword;
    if(t === 'sil2') return inv(c).filter(x => x === 'Silver Piece').length >= 2;
    if(t === 'goldobj') return num(c.gold) > 0 || inv(c).some(isG);
    if(t === 'teeth') return inv(c).some(x => /Golden dragon tooth|Plain gold tooth/.test(x));
    if(t === 'marble') return inv(c).some(x => /marble/i.test(x));
    if(t === 'none354') return !hasI(c, 'Onyx egg') && !inv(c).some(x => /marble/i.test(x)) && !hasI(c, 'Hawthorn staff');
    if(t === 'none66') return !hasI(c, 'Garlic') && !hasI(c, 'Mirror') && !hasI(c, 'Whistle');
    if(t === 'items2') return inv(c).length >= 2; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk' && F.noSword) return v - 2;
    if(kind === 'sk' && st.duel && hasI(c, 'Breastplate')) return v - 1;
    if(kind === 'dmg' && st.noHit) return 0;
    if(kind === 'dmg' && st.dhead && !hasI(c, 'Silver dagger')) return 1;
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; if(num(F.zg)) r.push(['“Z” Gold Pieces', String(F.zg)]); if(num(F.crew) > 0) r.push(['Crew (with you)', String(F.crew)]); if(F.breath) r.push(['Demon’s breath', '−1 Stamina each section']); if(F.noSword) r.push(['Sword', 'none (−2 Attack Strength)']); return r; }
};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = []; for(const k of ['y', 'n', 'win', 'b', 'no', 'a']){ const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); } if(o.length) x.to2 = o; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
for(const k of Object.keys(S)) if(k !== 'start' && k !== '197') S[k].s.unshift({t:'if', c:'f:breath', y:[st(-1, 'demon’s breath')], n:[]});
window.BOOKS.ff50 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
