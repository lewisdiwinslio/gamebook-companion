/* Steve Jackson's Sorcery! 2: Kharé, Cityport of Traps (Penguin, 1984). Sections 1 to 511.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js. Spell choices list the book's own three-letter codes, real and false alike. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const spl = row => { const a = row.trim().split(/\s+/), r = []; for(let i=0;i<a.length;i+=2) r.push([a[i], a[i+1]]); return r; };
const chs = (q, row, ...o) => Object.assign(ch(q, ...o), {sp: spl(row)});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const stD = (d, why, o) => Object.assign({t:'stD', d, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const skill = (y, n, q, mod) => ({t:'skill', y:A(y), n:A(n), q, mod});
const roll = (d, q, ...tbl) => ({t:'roll', d, q, tbl: tbl.map(([lo,hi,s]) => [lo,hi,A(s)])});
const dice = (d, k, q) => ({t:'dice', d, k, q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const eat = (n, n2, q) => ({t:'eat', n, n2: n2==null ? n : n2, q});
const ate = (n, n2) => ({t:'ate', n, n2});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const lose = (n, o) => Object.assign({t:'lose', n}, o||{});
const libra = {t:'libraUse'};
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const cost = n => ({t:'st', n:-n, spell:true, why:'the spell'});
const again = (n, x) => ({t:'again', to:String(n), x});
const pay = n => ({t:'pay', n});
/* sections 1 to 85 */
const KISS = (o) => ch('Where will you kiss next?', ...o);
def('start', note('Libra will answer you once in Kharé.'), iff('f:flanker', [call(79)]), to(1));
def(1, chs('The South Gate is locked.', 'BAM 337 BIG 496 HUF 408 DOP 381 HOT 474', ['Use the large key the Svinn chief gave you', 12, 'has:Large Key'], ['Knock loudly for the guards', 178]));
def(2, KISS([['The forehead', 314], ['The left eye', 163], ['The right cheek', 334], ['The left cheek', 88], ['The nose', 296], ['The lips', 231]]));
def(3, ch('Two artisans.', ['The artist\'s works', 18], ['The firemaster\'s fires', 96]));
def(4, DEAD);
def(5, flag('fleas'), note('Opening the pouch, a family of fleas has moved in on you.'), ch('The empty pouch.', ['Take it', [item('Pouch')]], ['Leave it', []]), to(160));
def(6, st(-2, 'a bad landing'), to(237));
def(7, ch('What will you carry into the crypt?', ['The black mask', [flag('crypt', 'mask'), to(249)], 'has:Black Facemask'], ['The bow and arrows', [flag('crypt', 'bow'), to(249)], 'has:Bow and Silver Arrows'], ['The magical chain', [flag('crypt', 'chain'), to(249)], 'has:Magical Chain'], ['None of these', 249]));
def(8, DEAD);
def(9, ch('Opposite the Chainmaker\'s hut, a pleasant smell.', ['Go and see', 171], ['Go on down the road', 294]));
def(10, ch('A dead end. Which way?', ['Straight on as far as you can', 298], ['Second right and on as far as you can', 174], ['First right and on as far as you can', 69]));
def(11, chs('The Living Corpse breaks into six pieces!', 'POP 441 WOK 450 WAL 373 SIX 435 RES 357', ['Fight the pieces', [fn('corpse')]]));
def(12, drop('Large Key'), note('You left the key in the lock outside.'), ch('A stone room with barred windows; an old man on a bench.', ['Go in and greet him', 169], ['Leave him and go on', 218]));
def(13, roll('1d6', 'Throw one die: where does the arrow strike?', [1,1,[note('It pierces your eye.'), DEAD]], [2,2,[st(-5, 'the arrow in your chest')]], [3,3,[st(-3, 'the arrow in your leg')]], [4,4,[st(-2, 'the arrow nicks your arm')]], [5,5,[st(-1, 'the arrow cuts your sword wrist'), sk(-2, 'your cut wrist')]], [6,6,[note('It misses.')]]), fight(foe('Vangorn the Murderer', 7, 8), {win:105}));
def(14, to(133));
def(15, lk(1), st(2, 'your night\'s sleep'), to(267));
def(16, to(127));
def(17, st(1), fn('dance17'), to(201));
def(18, ch('A magical paintbrush.', ['Go into the hut to see his painting', 176], ['Look at the firemaster\'s fires', 96]));
def(19, to(119));
def(20, item('Talisman'), flag('talisman'), note('While you wear it, an Unlucky Test of your Luck costs you no Luck point.'), to(264));
def(21, st(2, 'your rest'), fn('hungry'), iff('items', [lose(1, {q:'The old man stole an artefact: choose it'})], [iff('prov>=1', [{t:'prov', n:-1}, note('You had no artefacts: he took one meal of your Provisions.')], [])]), to(81));
def(22, chs('Which spell?', 'MUD 358 SIX 384 RAN 454 LAW 491 YOB 411', ['You know none of these: fight the Statue', 299]));
def(23, ch('Three Black Elves with a hookah.', ['Sit down and draw on the hookah', 150], ['Apologize and leave', 213], ['Try to learn something from them', 242], ['Draw your weapon and challenge them', 58]));
def(24, chs('Lose them in the side streets.', 'JIG 489 ROK 458 YOB 354 NIF 407 YAZ 510', ['First right, first left, first right', 232], ['First right, next right, first left', 41], ['First left, first right, next right', 184]));
def(25, fn('wheel'));
def(26, chs('Which spell?', 'RAP 483 ZIP 439 YAG 428 DUD 475 HUF 465', ['You know none of these: offer a bribe', 157, 'gold>=3'], ['You can neither bribe them nor cast a spell', [end('dead', 'The guards move you on: you cannot reach the North Gate, and your quest stops here.')]]));
def(27, ch('15 Gold Pieces and a bracelet of knuckle bones.', ['Take both', [gold(15), item('Bracelet of Bone'), to(37)]], ['Take the Gold Pieces only', [gold(15), to(37)]], ['Take the bracelet only', [item('Bracelet of Bone'), to(37)]], ['Leave them', 37]));
def(28, ch('A fork, a hut and a stallion.', ['Take the track up to the left', 300], ['Go on ahead', 233], ['Walk over to the horse', 183]));
def(29, item('Gold-Backed Mirror'), gold(2), ch('A parchment scroll in a language you do not understand.', ['Take it anyway', [item('Parchment Scroll')]], ['Leave it', []]), to(294));
def(30, libra, to(206));
def(31, to(109));
def(32, to(297));
def(33, ch('Anvar the Barbarian against Cagou the Ogre.', ['Bet on the fight', 190], ['Don\'t bet', 234]));
def(34, chs('He sets an ale before you.', 'HOP 361 FAR 387 TEL 498 SUS 414 RAN 355', ['Drink, and let him go on', 236]));
def(35, st(-4, 'the great foot'), again(326));
def(36, ch('The guard is grinning: a trick!', ['Expose him as a cheat', 126], ['Keep quiet and cooperate', 291]));
def(37, chs('The statue\'s head has turned towards you!', 'HOW 492 TEL 401 FIX 394 LAW 461 ROK 348', ['Run away', 55], ['Draw your weapon', 76]));
def(38, ch('Only silver harms a Deathwraith.', ['Use the bow and its silver-tipped arrows', 147, 'has:Bow and Silver Arrows'], ['Pray to Libra', [libra, to(87)], 'libra'], ['There is nothing more you can do', [DEAD]]));
def(39, fn('gambleOut'), ch('A door marked Portal Room.', ['Look into it', 112], ['Just leave', 197]));
def(40, ch('The crowd pushes you towards the dance.', ['Still refuse', 230], ['Don\'t risk angering them', 17]));
def(41, to(324));
def(42, ch('A dead end. Which way?', ['Straight ahead, second right, first left', 10], ['Straight ahead, first right, second left, first right', 77], ['Straight ahead, first left', 174]));
def(43, ch('A kitchen, and a tentacled cook. A box with a scroll and mirror under a table.', ['Try to talk to it', 145], ['Draw your weapon and attack', 243], ['Cast a spell', 257, 'wiz'], ['Leave and go on', 294]));
def(44, ch('The paintbrush squirms away.', ['Duel with it', [fight(foe('Paintbrush', 8, 5), {rounds:5, after:67, note:'It only dodges. Break it within five rounds or the painting is finished.', win:137, noHurt:true})]]));
def(45, fn('teeth', {n:6}), item('Giant\'s Tooth'), note('Six Dark Goblin teeth, and a Giant\'s tooth at the bottom.'), to(264));
def(46, ch('A junction.', ['Turn left', 131], ['Turn right', 60], ['Straight on', 139]));
def(47, chs('A shimmering circle of darkness before the crypt door.', 'ZIP 466 SUS 377 DOC 442 HOW 395 TEL 418', ['Walk up to the door', 288], ['Jump over the circle', 258]));
def(48, fn('line', {n:1}), note('A line of the North Gate spell: "I bid you, portals, open wide."'), {t:'restore', a:['lk']}, to(165));
def(49, ch('The stallion bolts back down the road.', ['Hold on and see where it takes you', 268], ['Test your Luck to stop it and get off', 220]));
def(50, to(143));
def(51, note('Remember: he is a compulsive liar.'), to(144));
def(52, KISS([['The right eye', 2], ['The left eye', 163], ['The right cheek', 334], ['The left cheek', 88], ['The nose', 296], ['The lips', 141]]));
def(53, ch('He wants your weapon before you come in.', ['Hand it over and go in', 229], ['Leave', 133]));
def(54, eat(2, 1), to(209));
def(55, fight(foe('Mantis Man', 6, 5), {preRoll:'mantis', note:'Before each round two dice are rolled for its arms: under its Skill and it has you.', win:117}));
def(56, fn('gambleIn'), ch('The Gambling Halls of Vlada.', ['The Wheel of Fortune', 25], ['The dice table', 188], ['Leave', 39]));
def(57, ch('A lonely man pulls you into his home.', ['Stay and talk', 186], ['Leave', 173]));
def(58, fight([foe('First Black Elf', 6, 5), foe('Second Black Elf', 7, 4), foe('Third Black Elf', 5, 5)], {mode:'seq', onHit:'weed', onWound:'weed', note:'Smoking Weed: each blow struck by anyone who smoked needs an even die to land; a 1 misses and costs the striker 2 Stamina.', win:251}));
def(59, gold(-2), flag('bribed178'), to(225));
def(60, to(165));
def(61, ch('A large stone house.', ['Walk up to the front door', 140], ['Creep round the back', 208], ['Walk on past it', 133]));
def(62, ch('A crossroads: huts to the left, a fair to the right.', ['Left', 32], ['Right', 322], ['Straight ahead', 57]));
def(63, ch('Your gold is safe. Scuffles break out.', ['Over to the dance', 261], ['To the ring', 33], ['Leave the festival', 263]));
def(64, flag('skDay', 1), sk(-1, 'a hurt arm, for the rest of today'), again(93));
def(65, to(270));
def(66, ch('The Chainmaker\'s hut, hung with chains.', ['Call out for the Chainmaker', 280], ['Look round while no one is about', 215]));
def(67, fn('me67'), chs('Your painted double comes at you.', 'DUD 356 SAP 385 ZEN 508 SUD 364 RAZ 339', ['Fight it', [fn('double67')]]));
def(68, ch('Somewhere to rest.', ['A dark alley behind the inn', 94], ['Stay awake all night', 159]));
def(69, st(-2, 'the climb'), lk(2), ch('Out of the sewers by a well.', ['Go on out of Kharé', 319], ['Go back to the building in a graveyard', 83]));
def(70, libra, flag('libra323'), to(323));
def(71, item('Bracelet of Bone'), to(160));
def(72, to(133));
def(73, chs('The Shrine of Courga and its golden idol.', 'MAG 431 DOC 485 WOK 374 SUS 503 TEL 477', ['Make sure no one is about', 168], ['Check for traps', 224], ['Look for something worth stealing', 205], ['Look at the idol', 122]));
def(74, iff('f:beggarAlive', [to(207)], [to(148)]));
def(75, flag('bald'), note('A Potion of Baldness: it will grow back in time.'), to(43));
def(76, fight(foe('Mantis Man', 6, 5), {preRoll:'mantis', note:'Before each round two dice are rolled for its arms: under its Skill and it has you.', win:117}));
def(77, chs('A Slime Eater rises from the sewage!', 'GOB 471 JIG 427 TEL 488 YAP 479 DOZ 393', ['Fight it', [fight(foe('Slime Eater', 7, 11), {win:196})]]));
def(78, KISS([['The forehead', 52], ['The left eye', 163], ['The right cheek', 334], ['The left cheek', 88], ['The nose', 296], ['The lips', 231]]));
def(79, note('Flanker is in Kharé. If you come to either of two references he gave you, turn to the one that goes with it.'), ret);
def(80, ch('They want 5 more Gold Pieces each.', ['Pay 15 more', [gold(-15), to(113)], 'gold>=15'], ['Trick them with magic', 26, 'wiz'], ['You cannot pay', 26, 'gold<15']));
def(81, ch('A junction on the outskirts.', ['Turn left', 23], ['Straight ahead', 138], ['Turn right', 292]));
def(82, chs('The ruffian heals his champion!', 'DOC 405 VIK 362 GAK 497 YOB 451 GOD 425', ['Call on Libra', [to(70)], 'libra'], ['Just fight', 323]));
def(83, ch('The crypt of Lord Shinva.', ['Enter the crypt', 47], ['Head out of the cityport', 127]));
def(84, ch('Another crossroads.', ['Turn left', 57], ['Straight on', 322]));
def(85, ch('Grab the silverfish\'s coin?', ['Test your Luck', [luck([st(-1, 'a bite'), gold(1), to(28)], [st(-1, 'a bite'), again(85)])]], ['Leave the pond', 28]));
/* sections 86 to 135 */
def(86, ch('A room is 4 Gold Pieces.', ['Pay for a room', [pay(4), to(282)], 'afford:4'], ['Spend the night on the streets', 68, '!afford:4']));
def(87, libra, to(209));
def(88, KISS([['The forehead', 314], ['The right eye', 2], ['The left eye', 163], ['The right cheek', 334], ['The nose', 296], ['The lips', 231]]));
def(89, ch('A Bronze Statue at the fork, with a pot of offerings.', ['The left fork out of the city', 104], ['The right fork to the Gambling Halls of Vlada', 56], ['Grab a handful of coins from the pot', 221]));
def(90, to(43));
def(91, ch('Ask them:', ['Where they have come from', 180], ['How to reach the center of the city', 289], ['Whether they have heard of Vik', 246]));
def(92, item('Exploding Darts'), flag('darts', 2), note('Two exploding darts: before a fight comes to grips, throw one with two dice under your Skill to hit for 2 Stamina.'), to(160));
def(93, ch('Which spot?', ['Its belt', 155], ['Its left knee', 182], ['Its right ankle', 212]));
def(94, to(312));
def(95, chs('The Bristle Beast springs at you.', 'YAZ 459 KIL 437 GUM 378 GAK 500 DIM 443', ['Fight it', [fn('fight95')]], ['Ask him to call it off, and offer your sword', 229]));
def(96, ch('The firemaster\'s special fires.', ['Go into his hut', 108], ['Look at the artist\'s paintings', 18]));
def(97, ch('Winged beasts!', ['Use your magic', 310, 'wiz'], ['Fight them', 118]));
def(98, ch('A Sprite and a Pixie fighting.', ['Try to break it up', 302], ['Help one of them', 321], ['Ignore it and go on', 153]));
def(99, ch('What are you fighting with?', ['A sword', 151, 'sword'], ['An axe', 125, 'w:Axe'], ['A bow and arrows', 147, 'has:Bow and Silver Arrows'], ['Any other weapon (the book gives no choice for this): treat it as a blade that cannot harm it', 151, ['!sword', '!w:Axe', '!has:Bow and Silver Arrows']]));
def(100, to(29));
def(101, flag('fourga'), note('The God of Pride is Fourga.'), to(109));
def(102, st(-2, 'a night without rest'), fn('hungry'), to(81));
def(103, chs('Fight them.', 'GAK 463 HOW 446 KIN 349 DUD 363 MUD 422', ['Attack with your weapon', 192]));
def(104, ch('A black, shiny circle in a mound in the road.', ['Investigate', 65], ['Ignore it and go on', 319]));
def(105, gold(8), ch('Jars of Poison and Essence of Bark.', ['Take both', [item('Poison', 'Essence of Bark'), to(46)]], ['Take the Poison', [item('Poison'), to(46)]], ['Take the Essence of Bark', [item('Essence of Bark'), to(46)]], ['Take neither', 46]));
def(106, to(268));
def(107, item('Enchanted Compass'), note('Whenever you choose, it will take you to the last person in Kharé who knows a line of the spell: turn to 319.'), to(264));
def(108, chs('A wooden chest in a fire that gives no heat.', 'ZIP 467 TEL 420 NIP 346 GOP 478 MAG 453', ['Leave the hut', 137], ['Step into the flames', 130]));
def(109, to(175));
def(110, fn('flanker', {at:110}), ch('The Wayfarer\'s Rest: 4 Gold Pieces a room, 4 more to eat.', ['Eat before you rest', 331, 'afford:8'], ['Just take a bed', 282, 'afford:4'], ['You cannot afford it', 68, '!afford:4']));
def(111, ch('Flanker\'s friend Lortag the Elder is a sage.', ['You already have a line of the spell: go back to the fair', [again(244)], 'n:lines>0'], ['Let Flanker take you to him', 140, 'n:lines<1']));
def(112, to(270));
def(113, to(271));
def(114, fn('flayer', {dmg:3}));
def(115, item('Green-Haired Wig'), fn('getWeapon'), to(133));
def(116, luck(290, 330));
def(117, item('Golden Locket (worth 8 Gold Pieces)', 'Sun Jewel'), lk(1), to(137));
def(118, fn('harpies'));
def(119, chs('The Chainmaker swings a chain.', 'RAZ 370 FIX 345 SAP 502 RAN 440 MUD 449', ['Fight him', [fight(foe('Svinn Chainmaker', 8, 7), {tieHurtAt:5, note:'When your Stamina is 5 or less, a tie counts as his hit.', win:195})]]));
def(120, ch('A junction.', ['Straight on', 60], ['Turn left', 139]));
def(121, to(103));
def(122, ch('A plaque tells how to speak to the god.', ['Try it', 252], ['Leave the temple', 109]));
def(123, to(270));
def(124, DEAD);
def(125, to(151));
def(126, st(-2, 'his elbow'), to(291));
def(127, ch('A voice in the well offers to tell your fortune for gold.', ['Toss a Gold Piece in', [gold(-1), to(217)], 'gold>=1'], ['Don\'t bother', 319]));
def(128, ch('It calms down.', ['Climb on its back', 49], ['Leave it and go on', 237]));
def(129, libra, to(105));
def(130, st(-5, 'burns'), to(137));
def(131, to(165));
def(132, ch('Young males with closed eyes.', ['Go on as normal and bid them good day', 286], ['Go on, ready to defend yourself', 121], ['Take a side street to avoid them', 24]));
def(133, ch('A tradesmen\'s area.', ['Stop and look', 3], ['Go on', 137]));
def(134, ch('Blimberry Juice and a vial of glue.', ['Take both', [item('Blimberry Juice', 'Vial of Glue')]], ['Take the Blimberry Juice', [item('Blimberry Juice')]], ['Take the glue', [item('Vial of Glue')]], ['Leave them', []]), ch('Keep searching?', ['Test your Luck and keep looking', [luck(235, 19)]], ['Leave the hut', 9]));
def(135, ch('A market is being set up.', ['Wait to see what is offered', 226], ['Go on up the street', 83], ['Go into the Gambling Halls of Vlada', 56]));
/* sections 136 to 185 */
def(136, ch('Take up the next challenge for 15 Gold Pieces?', ['Yes', 82], ['No: leave the festival', 263]));
def(137, to(191));
def(138, ch('A body face down in the gutter.', ['See if it needs help', 256], ['Ignore it and go on', 239]));
def(139, ch('A small chapel, with a meeting inside.', ['Investigate', 187], ['Go on', 165]));
def(140, ch('He will let you in, but not with your weapon.', ['Hand him your weapon', 229], ['Force your way in with it', 95]));
def(141, ch('The god will answer one question.', ['Who knows the spell to open the North Gate?', 31], ['What will fate have in store for you in the Baklands?', 266], ['What is the name of the god of pride?', 101], ['How may you best avoid the guards on the North Gate?', 193]));
def(142, DEAD);
def(143, fn('gaol'), ch('Kharé\'s gaol. Magic will not work here.', ['Use a key from your travels: turn to its number', [fn('useKey', {sub:0})], 'key'], ['Call on Libra', [libra, to(30)], 'libra'], ['There is no way out', [end('dead', 'You will spend the rest of your life in Kharé\'s gaol.')]]));
def(144, ch('A junction.', ['Straight on', 165], ['Turn right', 120]));
def(145, ch('It drops the ladle and spoon.', ['Show your weapon and demand the box', 273], ['Ask to buy food', 283]));
def(146, ch('Escape while it makes up its mind.', ['The road out of the city', 104], ['The right fork to the Gambling Halls', 56]));
def(147, fight(foe('Deathwraith', 9, 8), {onHit:'arrow147', note:'Only your silver-tipped arrows harm it. Each round you win, roll two dice against your Skill to see if the arrow hits: 2 Stamina. You have 10 arrows.', win:54}));
def(148, ch('The Shrine of Courga.', ['Enter the shrine', 73], ['Go on to the North Gate', 109]));
def(149, fn('store149'));
def(150, flag('smoked'), roll('1d6', 'Roll a die for the Smoking Weed',
  [1,1,[st(2), to(242)]], [2,2,[flag('_skNext', 1), note('+1 Skill in your next fight.'), to(242)]], [3,3,[note('You doze for twenty minutes.'), to(242)]],
  [4,4,[gold(-3), note('You give each Elf a Gold Piece.'), to(242)]], [5,5,[st(-1), flag('_skNext', -1), note('−1 Skill in your next fight.'), to(242)]], [6,6,[to(58)]]));
def(151, fight(foe('Deathwraith', 9, 8), {winWounds:1, win:189}));
def(152, ch('One more coin for health?', ['Throw in another coin', [gold(-1), to(295)], 'gold>=1'], ['Go on your way', 319]));
def(153, chs('A statue with a gold locket round its neck.', 'MAG 482 FAR 413 GOB 359 FOF 429 SUS 472', ['Take a closer look at the statue', 8], ['Enter the hut behind it', 27], ['Ignore it and go on', 137]));
def(154, iff('f:g181', [{t:'pay', n:3, upTo:true}, unflag('g181')], []), drop('Blimberry Juice', 'Vial of Glue'), to(9));
def(155, iff('st>=10', [fn('setSt', {n:5}), note('Throw all your gold into the pot!'), {t:'goldAll'}, to(146)], [end('dead', 'The blow knocks you senseless and the Statue finishes you off.')]));
def(156, to(301));
def(157, ch('How much will you offer?', ['1 Gold Piece each', [gold(-3), to(80)], 'gold>=3'], ['3 Gold Pieces each', [gold(-9), to(287)], 'gold>=9'], ['5 Gold Pieces each', [gold(-15), to(113)], 'gold>=15'], ['You cannot give each of them a Gold Piece: cast a spell', 26, 'gold<3']));
def(158, to(89));
def(159, st(-2, 'a night awake'), fn('wake'), to(267));
def(160, ch('A fork near the center of Kharé.', ['Turn left', 202], ['Go on towards the port', 165]));
def(161, ch('He is angry at being disturbed.', ['Leave', 9], ['Attack him and search his room', 119]));
def(162, fn('market162'), to(83));
def(163, KISS([['The forehead', 314], ['The right eye', 2], ['The right cheek', 334], ['The left cheek', 88], ['The nose', 296], ['The lips', 231]]));
def(164, ch('A white figure advances from the dark!', ['Draw your weapon', 99], ['Run back up the stairs and out', 16]));
def(165, to(110));
def(166, ch('A bigger backpack.', ['Take it in place of yours', [item('Large Backpack'), flag('bigPack'), to(264)]], ['Keep your own', 264]));
def(167, item('Lucky Talisman'), flag('luckyCharm'), note('Take 1 from your dice whenever you Test your Luck (not twice over with another such charm).'), to(160));
def(168, ch('No hiding-places.', ['Look for ornaments worth stealing', 205], ['Approach the altar', 122]));
def(169, to(254));
def(170, ch('Where now?', ['Follow the road ahead', 153], ['Join the crowd watching the street fight', 185]));
def(171, ch('The door is open.', ['Ask permission to enter', 90], ['Shove it open to surprise them', 75]));
def(172, skill(53, 194, 'Is your story convincing? Roll against your Skill'));
def(173, ch('He insists you drink with him.', ['Accept the ale', 34], ['Fight your way out if you must', 223]));
def(174, ch('A dead end. Which way?', ['First left, first right, first right, first left, first right', 298], ['First right', 42], ['Third left, first right', 77]));
def(175, ch('Three guards before the North Gate.', ['Offer them a bribe', 157], ['Cast a spell', 26]));
def(176, ch('The brush is painting you!', ['Wait for it to finish, perhaps to buy it', 67], ['Stop the brush', 44], ['Leave the hut', 137]));
def(177, {t:'goldAll'}, ch('The pickpocket has your money.', ['Over to the dance', 261], ['See if the champion has challengers', 33], ['Leave the festival', 263]));
def(178, ch('The guard goes to check with his officer.', ['Wait', 225], ['Offer him 2 Gold Pieces to let you in', 59, 'gold>=2']));
def(179, end('dead', 'You are taken as a galley slave: your quest is over.'));
def(180, to(329));
def(181, ch('3 Gold Pieces in a small box.', ['Take them', [gold(3), flag('g181', 1)]], ['Leave them', []]), ch('Keep searching?', ['Test your Luck and keep looking', [luck(134, 19)]], ['Leave the room', 9]));
def(182, gold(18), lk(2), ch('The Statue topples.', ['The left fork out of the city', 104], ['The right fork to the Gambling Halls', 56]));
def(183, ch('The horse is nervous.', ['Talk to it', 128], ['Climb on its back', 49], ['Leave it and go on', 237]));
def(184, to(103));
def(185, roll('1d6', 'Roll a die: has the fight finished?', [1,1,98],[3,3,98],[5,5,98],[2,2,153],[4,4,153],[6,6,153]));
/* sections 186 to 235 */
def(186, ch('Would you like some ale?', ['Have a drink with him', 34], ['Leave', 173]));
def(187, ch('The test of Slangg, God of Malice.', ['Take up the challenge', 156], ['Leave the chapel', 165]));
def(188, fn('predict'));
def(189, fight(foe('Deathwraith', 9, 8), {noDmg:true, onHit:'wraith189', note:'Your blows pass through it. When you next win a round you may Test your Luck: Lucky, and you have time to make another plan.'}));
def(190, fn('bet190'), to(234));
def(191, ch('Several roads meet.', ['Straight ahead', 297], ['Turn right', 84]));
def(192, st(-2, 'a beam of red fire'), to(143));
def(193, note('Distract the North Gate guards with a spell, or offer them 3 Gold Pieces each.'), to(109));
def(194, to(95));
def(195, gold(10), item('Cloth Skullcap', 'Magical Chain'), flag('chain', 'ready'), lk(1), to(203));
def(196, ch('Leave fast: Slime Eaters feed in groups.', ['First left and then straight', 298], ['First right, first left, second left, first right', 174], ['First left, first right, second left', 42]));
def(197, ch('A street market is setting up.', ['Browse the stalls', 226], ['Follow the road out of Kharé', 83]));
def(198, ch('A monument, and creatures with closed eyes.', ['Take a closer look at the monument', 204], ['Go round to the other side of the square', 50]));
def(199, iff('f:buy_wax', [unflag('buy_wax'), flag('wax', 99), note('Enough beeswax for the rest of your quest.')]), iff('has:Chainmail Gauntlet|has:Leather Gauntlet', [to(210)], [to(272)]));
def(200, item('Beeswax'), flag('wax', 99), to(264));
def(201, ch('You leave the dance.', ['Over to the ring', 33], ['Leave the festival', 263]));
def(202, ch('A junction.', ['Straight on', 131], ['Down the street to the right', 139]));
def(203, note('The Magical Chain: when a foe is down to 3 Stamina or less you may throw it and finish the fight unharmed. Then it stays locked until you find its catch (two Lucky tests).'), to(9));
def(204, ch('A shimmering pool in the monument.', ['Bend down for a closer look', 123], ['Ask one of the onlookers what it is', 116], ['Back off and leave the square', 275]));
def(205, to(122));
def(206, {t:'restore', a:['lk']}, fn('gaolOut'), to(135));
def(207, fn('line', {n:3, part:true}), note('A line of the spell, half remembered: "By Courga\'s grace, and ... pride", one of the gods\' pride. The left eye leads the way.'), item('Serpent Ring'), flag('serpentRing'), note('To learn the ring\'s real power, turn to 130 in the next book.'), to(148));
def(208, ch('A study lined with books.', ['Go back to the front door', 140], ['Sneak in through the back door', 172]));
def(209, fn('line', {n:2}), note('A line of the spell: "One lock made out of Golem\'s hide." And a couplet: for the sleeping of the sleepless ram, seek out the one they call The Sham.'), lk(2), to(16));
def(210, ch('Which gauntlets did you buy?', ['Chainmail', 228, 'has:Chainmail Gauntlet'], ['Leather', 238, 'has:Leather Gauntlet']));
def(211, DEAD);
def(212, luck(64, [to(4)]));
def(213, chs('A silver fish speaks to you from the pond.', 'HOW 456 MUD 351 LAW 375 MAG 470 DUD 338', ['Bend closer to hear it', 320], ['Snatch the Gold Piece', 85], ['Go on your way', 28]));
def(214, to(511));
def(215, ch('Search the room?', ['Test your Luck and search', [luck(181, 19)]], ['Call out for the Chainmaker', 280], ['Leave the hut', 9]));
def(216, note('Remember: he is a compulsive liar.'), to(144));
def(217, ch('Two wishes for one more coin.', ['Throw in another', [gold(-1), to(152)], 'gold>=1'], ['Go on', 319]));
def(218, to(254));
def(219, item('Rosy-red Apple'), flag('rotApple'), to(160));
def(220, luck(106, 6));
def(221, gold(18), ch('The Statue comes to life!', ['Cast a spell', 22, 'wiz'], ['Face it with your weapon', 299]));
def(222, gold(5), note('One mug of ale here refreshes, two make you merry, three put you out for the night.'), again(110));
def(223, chs('Vangorn the Murderer aims an arrow at you.', 'LAW 493 DOP 366 WAL 383 SUD 509 GUM 455', ['Draw your weapon and attack', 13]));
def(224, ch('A portal in the carpet: you will avoid it.', ['Look for things worth stealing', 205], ['Search for signs of life', 168], ['Step up to the altar', 122]));
def(225, iff('f:bribed178', [to(36)], [to(291)]));
def(226, fn('market226'));
def(227, ch('A guillotine over your neck, and a rope in your hand.', ['Pull the rope', 211], ['Let go of it', 15]));
def(228, drop('Chainmail Gauntlet'), flag('_skNext', -1), note('The gauntlet\'s curse: 1 off your Attack Strength in your next fight, then you throw it away.'), iff('f:buy_dust', [to(247)], [to(259)]));
def(229, flag('wpnLeft'), note('He leaves your weapon by the door.'), to(336));
def(230, st(-2, 'a knee in the thigh'), to(201));
def(231, DEAD);
def(232, to(103));
def(233, ch('The Dwarves\' quarter.', ['The general store', 149], ['Go on', 153], ['See the scuffle in the street', 98]));
def(234, fn('bout234'));
def(235, chs('A chain net drops on you!', 'PEP 494 HOW 481 YOB 388 WAL 353 RIS 415', ['Wait to see what happens', 154]));
/* sections 236 to 290 */
def(236, chs('Poisoned! You are minutes from death.', 'MAG 430 DOC 376 FOF 484 PEP 406 VIK 340', ['Call on Libra', [libra, to(129)], 'libra'], ['There is nothing you can do', [DEAD]]));
def(237, ch('Which way?', ['The left fork', 300], ['Straight ahead', 233]));
def(238, drop('Leather Gauntlet'), item('Gauntlet of Weaponry'), flag('gauntlet'), note('In a fight, while your Stamina is under 5, you may roll one of your Attack Strength dice again.'), iff('f:buy_dust', [to(247)], [to(259)]));
def(239, ch('Pigs, and creatures round a fire.', ['Climb the fence and go over to them', 307], ['Ignore them and go on', 62]));
def(240, ch('Honest Hanna\'s Cabinet of Fortune: 2 Gold Pieces a try.', ['Pay and try your luck', [gold(-2), to(318)], 'gold>=2'], ['Leave', 160]));
def(241, DEAD);
def(242, to(213));
def(243, fn('fight243'));
def(244, fn('flanker', {at:244}), ch('A festival.', ['Watch the dancers', 261], ['Watch the dancing bear', 269], ['Try your luck against the champion', 33], ['Leave the festival', 263]));
def(245, st(-1, 'a burnt stomach'), flag('noEat'), note('You cannot eat anything else today.'), to(62));
def(246, to(329));
def(247, drop('Vial of Dust'), ch('The vial holds grains of sand.', ['Keep it', [item('Sand')]], ['Throw it away', []]), to(259));
def(248, flag('noLibra'), note('You have renounced Libra: she will never help you again.'), lk(-2), to(165));
def(249, ch('A stone staircase leads down.', ['Follow it down', 164], ['You have had enough of this place', 16]));
def(250, st(-3, 'the filth'), ch('Find a way out.', ['Ahead, first right, first right again', 298], ['Ahead, first left, left again', 42], ['Ahead, first left, then straight on', 174]));
def(251, gold(5), ch('A noise outside.', ['Investigate', 213], ['Ignore it and keep searching', 305]));
def(252, KISS([['Its forehead', 314], ['Its right eye', 2], ['Its left eye', 284], ['Its right cheek', 334], ['Its left cheek', 88], ['Its nose', 296], ['Its lips', 231]]));
def(253, st(2, 'more ale'), fn('ale'), ch('He offers another drink.', ['Offer to buy him one', 306], ['Say you must get some sleep', 86]));
def(254, chs('A stone hut with barred windows, and an old one-armed sorcerer.', 'ZAP 371 POP 504 FIX 486 DOP 432 FIL 344', ['Wait for the guards', 260]));
def(255, item('Oatmeal Cake'), flag('cake', 2), note('When you must Test your Luck, you may eat half the cake instead and be Lucky without rolling or losing Luck. It will do this twice.'), fn('getWeapon'), to(133));
def(256, fight(foe('Living Corpse', 6, 6), {winWounds:1, win:11}));
def(257, chs('Which spell?', 'DIM 417 BAM 347 BAG 398 DUD 445 WOK 342', ['You know none of these: attack with your weapon', 243]));
def(258, luck(317, 288));
def(259, ch('The Potion of Mystery.', ['Swallow it', 281, 'has:Potion of Mystery'], ['You did not buy it: go on', 170, '!has:Potion of Mystery']));
def(260, ch('Night falls.', ['Eat from your Provisions', 308, 'prov>0'], ['Don\'t, or you cannot', 333]));
def(261, st(1), ch('A dancer pulls you into the circle.', ['Join in', 17], ['Pull away', 40]));
def(262, fn('steal262'));
def(263, ch('CABINET OF FORTUNE: TRY YOUR LUCK.', ['See what is going on', 240], ['Go on', 160]));
def(264, fn('gnome'));
def(265, st(-4, 'a powerful blow'), again(326));
def(266, ch('The god says you know too little of the spell.', ['Start the adventure again', [end('dead', 'You decide to begin your time in Kharé again.')]], ['Head for the North Gate anyway', 109]));
def(267, fn('hungry'), to(325));
def(268, ch('You slide off the horse.', ['A hut on the left', 66], ['A hut on the right', 171], ['Go on past them', 294]));
def(269, luck(63, 177, 'Do you still have your gold? Test your Luck'));
def(270, ch('A torrent of sewage is coming at your face!', ['Duck', 250], ['You cannot bear to duck', 327]));
def(271, fn('gate271'));
def(272, iff('f:buy_dust', [to(247)], [to(259)]));
def(273, skill(313, 303, 'Roll two dice: your Skill or less and it gives way'));
def(274, fn('line', {n:4}), note('A line of the spell: "So tumblers two sealed deep inside."'), item('Green-Haired Wig'), {t:'restore', a:['lk']}, fn('getWeapon'), to(133));
def(275, to(135));
def(276, gold(5), ch('The Gnomes offer you one thing.', ['A medicinal potion', [item('Medicinal Potion'), to(239)]], ['A bag of three small round pebbles', [item('Pebbles'), to(239)]], ['A vial of sand', [item('Sand'), to(239)]]));
def(277, ch('Their eyes are balls of red flame.', ['Get ready to attack them', 103], ['Leave them and go on', 89]));
def(278, st(-3, 'a kick'), again(326));
def(279, ch('A mouldy goat\'s cheese.', ['Keep it (1 Stamina less while you carry it)', [item('Mouldy Goat\'s Cheese'), st(-1, 'the smell'), to(160)]], ['Throw it away', 160]));
def(280, ch('The Svinn Chainmaker.', ['Ask the price of an interesting chain', 332], ['Ask about the North Gate spell', 161]));
def(281, to(294));
def(282, eat(2, 1), to(227));
def(283, ch('A meal will cost 5 Gold Pieces.', ['Buy it', [pay(5), ate(2, 1), to(100)], 'afford:5'], ['Leave', 294], ['Attack it with your weapon', 243], ['Cast a spell', 257, 'wiz']));
def(284, KISS([['The forehead', 314], ['The right eye', 78], ['The right cheek', 334], ['The left cheek', 88], ['The nose', 296], ['The lips', 231]]));
def(285, gold(-1), flag('beggarAlive'), ch('Harpies attack the blind beggar!', ['Help the old man', 97], ['Run off down the road', 148]));
def(286, fn('spill286'));
def(287, to(271));
def(288, to(270));
def(289, ch('You are going the wrong way.', ['Turn back and take the other road', 233], ['Keep going this way', 329]));
def(290, chs('They want a fight.', 'GAK 367 VIK 462 KIN 382 HOT 434 TEL 495', ['Fight them with your weapon', 309]));
/* sections 291 to 336 */
def(291, to(254));
def(292, ch('The old man went into a dirty hut on the left.', ['Follow him', 66], ['Try the hut opposite, where something smells good', 171], ['Go on past the huts', 294]));
def(293, lk(1), ch('A large stone house.', ['Go up to the front door', 140], ['Creep round the back', 208], ['Go on down the road', 133]));
def(294, ch('A junction, and the sound of a crowd.', ['Go on', 244], ['Turn left', 328]));
def(295, ch('Another coin, and your hurts will cease.', ['Throw it down', [gold(-1), to(315)], 'gold>=1'], ['Go on your way', 319]));
def(296, KISS([['The forehead', 314], ['The right eye', 2], ['The left eye', 163], ['The right cheek', 334], ['The left cheek', 88], ['The lips', 231]]));
def(297, note('Slangg is a compulsive liar: everything he says is untrue.'), ch('Ask him for advice.', ['How to reach the nearest inn quickly', 216], ['Who holds the lines of the North Gate spell', 51]));
def(298, ch('A dead end.', ['Turn round and take the first right', 77], ['Turn round, first left, then second left', 42], ['Turn round, first left, then straight on', 174]));
def(299, st(-1, 'the shock of bronze'), st(-2, 'its swinging hand'), fight(foe('Bronze Statue', 10, 15), {winWounds:1, win:326}));
def(300, ch('Orclings want a Gold Piece.', ['Toss them one', [gold(-1), to(91)], 'gold>=1'], ['Ignore them and press on', 329]));
def(301, ch('How many Gold Pieces did Bigfoot have in all?', ['Call out your answer: turn to that number', [{t:'num', q:'Your answer', min:1, max:511, k:'_n301', goto:true, btn:'Turn to it'}]], ['You cannot answer', 248]));
def(302, chs('Break up the fight.', 'NIF 391 WIK 379 FIX 447 DOZ 410 GOD 400', ['Step in and separate them', 311]));
def(303, ch('It comes at you.', ['Fight it with your weapon', 243], ['Cast a spell', 257, 'wiz']));
def(304, iff('has:Bamboo Flute', [], [item('Bamboo Flute')]), to(264));
def(305, ch('A mask of black wood under the mattress.', ['Take it', [item('Black Facemask'), to(213)]], ['Leave it', 213]));
def(306, iff('gold>=2', [gold(-2), to(312)], [to(86)]));
def(307, eat(2, 1), ch('Poachers roasting a pig.', ['Befriend them and share their feast', 245], ['Go back to the road', 62]));
def(308, fn('share308'), to(333));
def(309, end('dead', 'Blinded by the Red-Eyes, you cannot go on with your mission.'));
def(310, chs('Which spell?', 'DIM 473 PEP 480 MAG 433 GOB 365 WOK 389', ['You know none of these: use your weapon', 118]));
def(311, fight([foe('Sprite', 5, 6), foe('Pixie', 5, 5)], {mode:'all', downAt:2, note:'They both attack at once. Each drops out when down to 2 Stamina.', win:153}));
def(312, st(-2, 'the blow to your head'), chs('In the hold of a slave galley.', 'RAP 501 VIK 402 ZAP 464 ZEN 343 DUD 438', ['Wait to see what happens', 179]));
def(313, to(29));
def(314, KISS([['The right eye', 2], ['The left eye', 163], ['The right cheek', 334], ['The left cheek', 88], ['The nose', 296], ['The lips', 231]]));
def(315, ch('One more coin, for help with any task.', ['Throw it down', [gold(-1), to(152)], 'gold>=1'], ['Go on your way', 319]));
def(316, ch('A large stone house.', ['Walk up to the front door', 140], ['Creep round the back', 208], ['Go straight on', 133]));
def(317, chs('Into the crypt.', 'SUS 390 DOC 499 FOF 476 BIG 452 FAK 424', ['Shove the door aside and rush in', 249], ['Pull something useful from your pack', 7]));
def(318, ch('What does the Mite bring you?', ['Roll one die', [roll('1d6', 'Roll a die for your prize', [1,1,279],[2,2,5],[3,3,167],[4,4,92],[5,5,71],[6,6,219])]], ['Test your Luck to choose your prize', [luck([ch('Choose a number.', ['1', 279], ['2', 5], ['3', 167], ['4', 92], ['5', 71], ['6', 219])], [roll('1d6', 'Unlucky: roll a die for your prize', [1,1,279],[2,2,5],[3,3,167],[4,4,92],[5,5,71],[6,6,219])])]]));
def(319, eat(2, 1), ch('A blind beggar asks for alms.', ['Give him a Gold Piece', 285, 'gold>=1'], ['Press on towards the gate', 148]));
def(320, ch('The fish says something like "Bwrthhrs".', ['Go on your way', 28], ['Try to pick up the coin', 85]));
def(321, ch('Choose your side.', ['The Sprite', [fn('side321', {side:'sprite'})]], ['The Pixie', [fn('side321', {side:'pixie'})]]));
def(322, to(244));
def(323, fn('champ323'));
def(324, ch('A Gnome invites you to barter.', ['See what he has to offer', 264, 'items'], ['You cannot or will not barter', 158]));
def(325, ch('Over the Harbour Bridge: a fork.', ['Turn left', 132], ['Turn right', 198]));
def(326, ch('Only its weak spot can harm it. Where will you try?', ['The right leg', 265], ['The left ankle', 278], ['The right thigh', 35], ['Somewhere else', 93]));
def(327, st(-3, 'the filth'), ch('Find a way out.', ['Ahead, first left, first right, first right, first left', 10], ['Ahead, second right, first right and on', 298], ['Ahead, first right, first left, first right', 77]));
def(328, ch('A junction.', ['On towards the dwellings', 32], ['Turn right', 57]));
def(329, luck(316, 262, 'Small hands are in your pack: Test your Luck'));
def(330, to(270));
def(331, pay(4), ate(2, 1), st(1, 'the ale'), fn('ale'), ch('He offers more ale.', ['Accept and go on talking', 253], ['Get some sleep', 86]));
def(332, fn('chain332'));
def(333, ch('Can you trust the old man?', ['Sleep on the floor', 21], ['Stay awake, watching your pack', 102]));
def(334, KISS([['The forehead', 314], ['The right eye', 2], ['The left eye', 163], ['The left cheek', 88], ['The nose', 296], ['The lips', 231]]));
def(335, lk(1), to(153));
def(336, ch('Which rune comes next in the sequence?', ['The rune marked 115', 115], ['The rune marked 255', 255], ['The rune marked 274', 274], ['The rune marked 72', 72]));
/* sections 337 to 400 */
const DOUBLE = o => fn('double67', o||{});
def(337, cost(5), again(1));
def(338, cost(2), ch('The fish does not react to your illusion.', ['Snatch the real Gold Piece', 85], ['Leave the pond', 28]));
def(339, cost(1), iff('has:Beeswax', [fn('wax'), DOUBLE({dmgMul:2, noSpell:true})], [st(-2, 'your double\'s first blow'), DOUBLE({noSpell:true})]));
def(340, ch('There is no such spell.', ['You cast it as a spell', [again(236)]], ['You were not casting a spell: you called on Vik', 399, 'f:vik']));
def(341, ch('The Goblin signals that the hut is safe.', ['Enter the hut', 27], ['Leave', 137]));
def(342, cost(1), iff('gold>=1', [flag('_wok', 1)]), to(243));
def(343, cost(1), to(179));
def(344, cost(5), again(254));
def(345, cost(1), st(-2, 'his chain'), fight(foe('Svinn Chainmaker', 8, 7), {tieHurtAt:5, note:'When your Stamina is 5 or less, a tie counts as his hit.', win:195}));
def(346, cost(1), again(108));
def(347, cost(5), again(43));
def(348, cost(1), to(8));
def(349, cost(1), iff('has:Gold-Backed Mirror', [fn('regain286'), to(89)], [to(192)]));
def(350, ch('The Gnome has no use for a Goblin.', ['Command it to attack', 403], ['Send it away and barter', [fn('gnome')]]));
def(351, cost(1), iff('has:Sand', [drop('Sand'), gold(1), to(28)], [again(213)]));
def(352, fn('vikLines'));
def(353, cost(4), to(154));
def(354, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), to(41)], [to(192)]));
def(355, cost(5), to(236));
def(356, cost(2), DOUBLE({noSpell:true}));
def(357, cost(1), st(-3, 'the body parts'), again(11));
def(358, cost(1), iff('has:Sand', [drop('Sand'), ch('The Statue sinks into quicksand.', ['The left fork out of the cityport', 104], ['The road to the Gambling Halls of Vlada', 56])], [to(299)]));
def(359, iff('has:Goblin Teeth', [cost(1), fn('useTeeth', {n:1}), ch('Your Goblin awaits orders.', ['Send it to look at the statue', 423], ['Send it to look in the hut', 341])], [st(-1), again(153)]));
def(360, cost(2), ch('No magic is being used here.', ['Deal with the Gnome', [fn('gnome')]], ['Leave', 158]));
def(361, cost(5), again(34));
def(362, ch('There is no such spell.', ['You cast it as a spell: fight your battle', 323], ['You were not casting a spell: you called on Vik', 436, 'f:vik']));
def(363, cost(2), to(192));
def(364, cost(5), DOUBLE({noSpell:true}));
def(365, iff('has:Goblin Teeth', [fn('gobHarpies')], [st(-1), to(118)]));
def(366, cost(2), to(13));
def(367, cost(1), iff('has:Black Facemask', [to(135)], [to(192)]));
def(368, to(61));
def(369, cost(1), iff('has:Bamboo Flute', [drop('Bamboo Flute'), note('Someone grabs your flute and breaks it.'), to(263)], [again(234)]));
def(370, cost(1), iff('has:Beeswax', [fn('wax'), fight(foe('Svinn Chainmaker', 8, 7), {dmgMul:2, tieHurtAt:5, note:'Your blade is razor-sharp: double damage. When your Stamina is 5 or less, a tie counts as his hit.', win:195})], [st(-2, 'his chain'), fight(foe('Svinn Chainmaker', 8, 7), {tieHurtAt:5, note:'When your Stamina is 5 or less, a tie counts as his hit.', win:195})]));
def(371, cost(4), to(81));
def(372, to(263));
def(373, cost(4), again(11));
def(374, cost(1), iff('gold>=1', [gold(-1), flag('wokShrine', 1), note('Your coin-shield will help you in any battle in this shrine.')]), to(468));
def(375, cost(4), ch('You control a snail.', ['Grab the Gold Piece', 85], ['Leave the pond', 28]));
def(376, cost(1), iff('has:Medicinal Potion|has:Blimberry Juice', [fn('dropOne', {of:['Medicinal Potion','Blimberry Juice']}), {t:'restore', a:['st']}, to(223)], [DEAD]));
def(377, cost(2), ch('You may enter the crypt in safety.', ['Enter', 249], ['Take something out of your pack first', 7]));
def(378, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), to(14)], [st(-2, 'a bite on the ankle'), fight(foe('Bristle Beast', 5, 7), {win:14})]));
def(379, cost(5), again(98));
def(380, ch('Vik tells you where to find a keeper of a line.', ['Follow his directions', 61], ['Go on the way you were heading', 263]));
def(381, cost(2), ch('An old man sits in a stone room by the gate.', ['Go in and greet him', 169], ['Leave and go on', 218]));
def(382, cost(1), iff('has:Gold-Backed Mirror', [to(135)], [to(192)]));
def(383, cost(4), to(46));
def(384, cost(2), st(-1, 'the Statue\'s hand'), to(299));
def(385, cost(2), DOUBLE({foeSkMod:-3, noSpell:true}));
def(386, iff('has:Goblin Teeth', [cost(1), fn('useTeeth', {n:1}), ch('Your Goblin awaits orders.', ['Tell it to attack the Gnome', 403], ['Offer it in barter', 350])], [st(-1), fn('gnome')]));
def(387, cost(1), to(236));
def(388, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), to(9)], [to(154)]));
def(389, cost(1), iff('gold>=1', [flag('_wok', 1), to(118)], [again(310)]));
def(390, cost(2), ch('You are safe from traps for a while.', ['Enter the crypt', 249], ['Take something from your pack first', 7]));
def(391, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), to(153));
def(392, to(487));
def(393, cost(2), fight(foe('Slime Eater', 7, 11), {phase:{rounds:4, sk:4}, win:196}));
def(394, cost(1), to(55));
def(395, cost(2), ch('You sense the dangers.', ['Leave the crypt', 16], ['Enter it', 249], ['Take something from your pack first', 7]));
def(396, cost(5), to(61));
def(397, to(135));
def(398, cost(5), again(43));
def(399, gold(5), item('Black Facemask'), note('Vangorn\'s advice: the Bronze Statue has a single weakness.'), lk(2), to(46));
def(400, cost(1), again(98));
/* sections 401 to 460 */
def(401, cost(1), iff('has:Cloth Skullcap', [to(137)], [to(55)]));
def(402, ch('There is no such spell.', ['You cast it as a spell', [again(312)]], ['You were not casting a spell: you called on Vik', 392, 'f:vik']));
def(403, to(158));
def(404, cost(1), to(61));
def(405, cost(1), iff('has:Medicinal Potion|has:Blimberry Juice', [fn('dropOne', {of:['Medicinal Potion','Blimberry Juice']}), {t:'restore', a:['st']}]), to(323));
def(406, cost(1), DEAD);
def(407, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), to(41));
def(408, cost(1), again(1));
def(409, note('Vik: press on ahead and take your first left; then the first or second right, he is not sure which.'), to(263));
def(410, cost(2), to(153));
def(411, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), fight(foe('Bronze Statue', 10, 15), {champs:[foe('Giant', 8, 9)], champLose:[note('Your Giant is beaten: finish the fight yourself.'), fight(foe('Bronze Statue', 10, 15), {winWounds:1, win:326})], win:[ch('Your Giant has won.', ['Out of Kharé', 104], ['Into the Gambling Halls', 56])]})], [st(-1, 'the Statue knocks you over'), to(299)]));
def(412, DEAD);
def(413, cost(1), ch('Nothing happens.', ['Take a closer look at the statue', 8], ['Enter the hut', 27]));
def(414, cost(2), to(46));
def(415, cost(5), to(154));
def(416, cost(1), iff('has:Sun Jewel', [flag('sun234'), note('For the first three rounds, each wound your fighter takes costs only 1.')]), again(234));
def(417, cost(2), to(29));
def(418, cost(1), iff('has:Cloth Skullcap', [note('No telepathic messages: there are no living creatures near by.')], [note('Without a skullcap the spell does not work.')]), ch('What now?', ['Walk up to the door', 288], ['Jump over the circle', 258]));
def(419, cost(1), iff('has:Medicinal Potion|has:Blimberry Juice', [fn('dropOne', {of:['Medicinal Potion','Blimberry Juice']}), {t:'restore', a:['st']}]), fn('gnome'));
def(420, cost(1), iff('has:Cloth Skullcap', [ch('He expects you to step into the fire.', ['Step into the flames', 130], ['Leave', 137])], [again(108)]));
def(421, DEAD);
def(422, cost(1), iff('has:Sand', [drop('Sand'), fn('lose286'), to(89)], [to(192)]));
def(423, ch('Your Goblin lies dead before the Statue!', ['Take a closer look at the Statue', 8], ['Look inside the hut', 27], ['Leave quickly', 137]));
def(424, cost(5), again(317));
def(425, cost(1), to(323));
def(426, iff('has:Goblin Teeth', [{t:'num', q:'How many Goblin teeth do you throw down? Each costs 1 Stamina.', min:1, max:99, k:'_ng', btn:'Cast GOB'}, fn('spendTeeth'), to(368)], [st(-1), to(61)]));
def(427, cost(1), iff('has:Bamboo Flute', [to(196)], [st(-2, 'the Slime Eater'), fight(foe('Slime Eater', 7, 11), {win:196})]));
def(428, cost(5), again(26));
def(429, cost(4), ch('Nothing happens; the hut is empty.', ['Enter the hut', 27], ['Approach the Statue for the locket', 8], ['Leave', 137]));
def(430, cost(2), DEAD);
def(431, cost(2), flag('magShrine'), to(468));
def(432, cost(2), to(81));
def(433, cost(2), to(118));
def(434, cost(4), to(270));
def(435, cost(2), flag('six11'), again(11));
def(436, lk(2), flag('vikRing'), again(82));
def(437, cost(5), again(95));
def(438, cost(2), to(487));
def(439, cost(1), again(26));
def(440, cost(5), fight(foe('Svinn Chainmaker', 8, 7), {tieHurtAt:5, note:'When your Stamina is 5 or less, a tie counts as his hit.', win:195}));
def(441, cost(1), iff('has:Pebbles', [fn('pebbles11')], [st(-2, 'the body parts')]), again(11));
def(442, cost(1), iff('has:Medicinal Potion|has:Blimberry Juice', [fn('dropOne', {of:['Medicinal Potion','Blimberry Juice']}), {t:'restore', a:['st']}]), ch('Now the circle.', ['Walk up to the door', 288], ['Jump over the circle', 258]));
def(443, cost(2), st(-1, 'the Bristle Beast knocks you over'), flag('dim95'), again(95));
def(444, ch('His ale is drugged.', ['Drink it anyway', 236], ['Make an excuse and leave', 173]));
def(445, cost(2), to(243));
def(446, cost(4), to(192));
def(447, cost(1), again(98));
def(448, cost(1), iff('has:Cloth Skullcap', [fn('regain262')]), to(61));
def(449, cost(1), iff('has:Sand', [drop('Sand'), to(195)], [st(-2, 'his chain'), fight(foe('Svinn Chainmaker', 8, 7), {tieHurtAt:5, note:'When your Stamina is 5 or less, a tie counts as his hit.', win:195})]));
def(450, cost(1), iff('gold>=1', [gold(-1), flag('wok11')], [st(-2, 'the body parts')]), again(11));
def(451, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), flag('giant323')]), to(323));
def(452, cost(2), ch('Now you are too big for the doorway.', ['Leave the place', 16], ['Wait for the spell to wear off, then enter', 249]));
def(453, cost(2), gold(10), item('Gold-Backed Mirror'), to(137));
def(454, cost(5), to(299));
def(455, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), to(46)], [to(13)]));
def(456, cost(2), ch('There is no real danger here.', ['Put your head down to the fish', 320], ['Snatch the Gold Piece', 85], ['Leave the pond', 28]));
def(457, cost(1), fn('gnome'));
def(458, cost(1), to(192));
def(459, cost(1), st(-3, 'the Bristle Beast bites your leg'), fight(foe('Bristle Beast', 5, 7), {win:14}));
def(460, cost(5), again(234));
/* sections 461 to 511 */
def(461, cost(4), to(117));
def(462, ch('There is no such spell.', ['You cast it as a spell', [again(290)]], ['You were not casting a spell: you called on Vik', 397, 'f:vik']));
def(463, cost(1), iff('has:Black Facemask', [fn('regain286'), to(89)], [to(192)]));
def(464, cost(4), to(487));
def(465, cost(1), again(26));
def(466, cost(1), again(47));
def(467, cost(1), again(108));
def(468, ch('In the Shrine of Courga.', ['Look for treasures worth stealing', 205], ['Investigate the idol', 122], ['Have a quick look round for traps', 224], ['Make sure no one is about', 168]));
def(469, cost(1), iff('has:Bracelet of Bone', [flag('kid234'), note('Your fighter\'s opponent loses 2 Stamina to a quick attack.')]), again(234));
def(470, cost(2), again(213));
def(471, iff('has:Goblin Teeth', [{t:'num', q:'How many Goblin teeth do you throw down? Each costs 1 Stamina.', min:1, max:99, k:'_ng', btn:'Cast GOB'}, fn('spendTeeth'), to(505)], [st(-1), fight(foe('Slime Eater', 7, 11), {win:196})]));
def(472, cost(2), ch('The hut seems harmless; the statue sets an alarm ringing.', ['Enter the hut', 27], ['Investigate the statue', 8], ['Leave', 137]));
def(473, cost(2), ch('The spell flies among the Harpies.', ['Test your Luck to hit one', [luck([fn('harpyHit'), to(118)], [to(118)])]], ['Don\'t', 118]));
def(474, cost(4), ch('Inside the gate, a stone room with an old man on a bench.', ['Go in and greet him', 169], ['Leave and go on', 218]));
def(475, cost(2), lose(1, {q:'Choose what you turn into false treasure', money:true, prov1:true}), to(271));
def(476, cost(4), flag('fof476'), ch('A force-field protects you for your next choice.', ['Rush into the room', 249], ['Reach into your backpack', 7]));
def(477, cost(1), to(468));
def(478, cost(5), to(137));
def(479, cost(1), fight(foe('Slime Eater', 7, 11), {win:196}));
def(480, cost(1), st(-2, 'a Harpy\'s talons'), to(118));
def(481, cost(2), to(154));
def(482, cost(2), again(153));
def(483, cost(1), iff('has:Green-Haired Wig', [to(271)], [again(26)]));
def(484, cost(4), ch('The poison is not magic.', ['Call on Libra', [libra, to(129)], 'libra'], ['Your journey ends here', [DEAD]]));
def(485, cost(1), iff('has:Medicinal Potion|has:Blimberry Juice', [fn('dropOne', {of:['Medicinal Potion','Blimberry Juice']}), {t:'restore', a:['st']}]), to(468));
def(486, cost(1), again(254));
def(487, fn('hungry'), ch('Over the Harbour Bridge, the road forks.', ['The right fork', 198], ['The left fork', 132]));
def(488, cost(1), fight(foe('Slime Eater', 7, 11), {win:196}));
def(489, cost(1), iff('has:Bamboo Flute', [to(89)], [again(24)]));
def(490, cost(2), lose(1, {q:'Choose the thing you turn into false treasure', money:true, prov1:true}), flag('gnomeDud'), fn('gnome'));
def(491, cost(4), to(299));
def(492, cost(2), ch('Your inner voice says run.', ['Run', 55], ['Draw your weapon', 76]));
def(493, cost(4), to(13));
def(494, cost(1), again(235));
def(495, cost(1), iff('has:Cloth Skullcap', [to(192)], [to(330)]));
def(496, cost(2), to(178));
def(497, cost(2), to(323));
def(498, cost(1), iff('has:Cloth Skullcap', [to(444)], [to(236)]));
def(499, cost(1), iff('has:Medicinal Potion|has:Blimberry Juice', [fn('dropOne', {of:['Medicinal Potion','Blimberry Juice']}), {t:'restore', a:['st']}]), ch('Into the crypt.', ['Enter', 249], ['Take something from your pack first', 7]));
def(500, cost(1), iff('has:Black Facemask', [to(14)], [st(-2, 'a bite on the ankle'), again(95)]));
def(501, cost(1), to(179));
def(502, cost(2), fight(foe('Svinn Chainmaker', 5, 7), {tieHurtAt:5, note:'His will to win is gone: Skill 5. When your Stamina is 5 or less, a tie counts as his hit.', win:195}));
def(503, cost(2), to(468));
def(504, cost(1), iff('has:Pebbles', [drop('Pebbles'), to(81)], [again(254)]));
def(505, fight(foe('Slime Eater', 7, 11), {win:196}));
def(506, cost(2), fn('regain262'), to(61));
def(507, cost(4), fn('dum234'));
def(508, cost(1), st(-2, 'your double\'s first blow'), DOUBLE({noSpell:true}));
def(509, cost(5), to(13));
def(510, cost(1), to(192));
def(511, end('win', 'The North Gate opens on the Baklands. Your journey is half over.'));
/* ---------- the book's own rules ---------- */
const PG = [14,14,15,15,15,15,15,15,15,15,15,16,17,17,17,17,17,17,18,18,18,18,18,19,19,19,20,20,20,20,20,20,20,20,21,22,22,22,22,22,22,22,22,22,23,23,24,24,24,24,24,24,24,24,24,25,25,25,26,26,26,26,26,26,26,26,27,27,27,27,28,28,28,28,28,28,28,28,28,30,30,30,30,31,31,31,31,31,31,31,31,31,33,33,33,33,33,33,34,34,34,34,35,35,35,35,35,35,35,35,36,36,37,37,37,37,37,38,38,38,38,38,39,39,39,39,40,40,40,40,40,40,41,41,41,42,42,42,42,42,42,42,42,43,43,43,43,44,44,44,44,44,45,45,45,46,46,46,46,46,46,46,47,47,47,48,48,48,48,48,48,48,48,48,48,49,49,50,50,50,50,50,50,50,50,50,51,51,52,52,52,52,52,52,53,53,53,53,53,54,54,54,54,54,54,54,54,55,55,55,56,56,56,56,56,57,57,57,57,57,57,57,58,58,58,58,58,59,59,59,60,60,60,60,60,61,61,61,61,61,62,62,62,62,63,63,63,63,63,64,64,64,64,64,65,66,66,66,66,66,66,66,67,67,67,67,67,67,68,68,69,69,69,69,69,69,70,70,70,70,70,70,70,70,71,71,71,72,72,72,72,72,72,72,72,73,73,73,73,73,74,74,75,75,75,75,75,75,75,75,75,76,76,76,77,77,77,77,77,78,78,78,78,78,79,79,79,80,80,80,80,80,80,80,80,80,81,82,82,82,82,82,82,83,83,83,83,83,83,83,83,83,84,84,84,84,84,84,85,85,85,85,85,85,85,86,86,86,86,87,87,87,87,87,87,87,87,87,88,88,88,88,88,88,88,88,89,89,89,89,89,89,89,90,90,90,90,90,90,90,90,90,91,91,91,91,91,91,91,91,91,92,92,92,93,93,93,93,93,93,93,93,94,94,94,94,94,94,94,94,95,95,95,95,95,95,95,95,95,96,96,96,96,96,96,96,96,97,97,97,97,97,97,97,98,98,98,98,98,98,98,98,98,98,99,99,99,99,99,100,100,100,100,100,100,100,101,101,101,101,101,101,101,101,101,102,102,102,102,102,102,102,102,102,103,103,103,103,103,103,103,103,103,103,104,104,104,104,105,105,105,105];
const F0 = c => (c.sf = c.sf || {});
const WINS = {20:5, 24:10, 29:5, 34:20, 44:5, 48:5, 51:20, 60:5, 65:10, 73:20, 77:5, 87:5, 91:20, 94:10, 100:5};
const keysOf = c => (c.inv||[]).filter(x => /key/i.test(x) && /\((\d+)\)/.test(x));
const nGob = c => (c.inv||[]).includes('Goblin Teeth') ? (+F0(c).nGob || 0) : 0;
function setGob(c, h, n){ F0(c).nGob = Math.max(0, n); const has = h.has(c, 'Goblin Teeth'); if(n > 0 && !has) c.inv.push('Goblin Teeth'); if(n <= 0 && has) h.dropItem(c, 'Goblin Teeth'); }
const lines = c => ['gl1','gl2','gl3','gl4'].filter(k => F0(c)[k]).length;
const PARTS = [['Head',3],['Torso',2],['Left Arm',3],['Right Arm',3],['Left Leg',2],['Right Leg',2]];
const GNOME = [['Bamboo Flute',304],['Bag of Goblin Teeth',45],['Lucky Talisman',20],['Enchanted Compass',107],['Large Backpack',166],['Beeswax',200]];
const owned = (c, h) => (c.inv||[]).filter(x => x!=='Goblin Teeth' || nGob(c) > 0);
const fnx = {
  noop:() => [],
  hungry(c, st, h){ const F = h.F(c); if(F.skDay){ c.sk = +c.sk + (+F.skDay); delete F.skDay; h.say(c, 'Your arm has recovered.'); } delete F.noEat; if(!F.ate){ h.say(c, 'You did not eat yesterday.'); h.chg(c, 'st', -3, {why:'hunger'}); } if(F.plague) h.chg(c, 'st', -3, {why:'the plague'}); F.ate = false; if(+c.st <= 0){ h.finish(c, 'dead', 'Hunger finishes you.'); return 'stop'; } return []; },
  wake(c, st, h){ const F = h.F(c); if(F.skDay){ c.sk = +c.sk + (+F.skDay); delete F.skDay; } delete F.noEat; if(F.plague) h.chg(c, 'st', -3, {why:'the plague'}); F.ate = false; if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } return []; },
  useKey(c, st){ const ks = keysOf(c); return [ch('Which key?', ...ks.map(k => { const n = +k.match(/\((\d+)\)/)[1]; return [k + ': turn to ' + (n - (st.sub||0)), [to(n - (st.sub||0))]]; }), ['None of them', [{t:'again', to:c.g.sec}]])]; },
  teeth(c, st, h){ setGob(c, h, nGob(c) + st.n); h.say(c, 'You have ' + nGob(c) + ' Goblin teeth.'); return []; },
  useTeeth(c, st, h){ setGob(c, h, nGob(c) - st.n); return []; },
  spendTeeth(c, st, h){ const F = h.F(c), n = Math.max(1, Math.min(nGob(c), +F._ng || 1)); delete F._ng; setGob(c, h, nGob(c) - n); h.chg(c, 'st', -n, {spell:true, why:'one Stamina for each Goblin'}); if(+c.st <= 0){ h.finish(c, 'dead', 'Casting the spell drains the last of your Stamina.'); return 'stop'; } F._gobN = n; return []; },
  wax(c, st, h){ const F = h.F(c); if(+F.wax >= 99) return []; F.wax = (F.wax==null ? 2 : +F.wax) - 1; if(F.wax <= 0){ h.dropItem(c, 'Beeswax'); delete F.wax; } else h.say(c, 'Half your beeswax is left.'); return []; },
  dropOne(c, st, h){ const x = st.of.find(k => h.has(c, k)); if(x) h.dropItem(c, x); return []; },
  setSt(c, st, h){ const b = +c.st; c.st = st.n; h.say(c, 'Stamina ' + b + ' → ' + c.st + '.'); return []; },
  getWeapon(c, st, h){ delete h.F(c).wpnLeft; return []; },
  gaol(c, st, h){ h.say(c, 'Your backpack and weapon are taken from you.'); return []; },
  gaolOut(c, st, h){ h.say(c, 'You take back your backpack and weapon.'); return []; },
  ale(c, st, h){ const F = h.F(c); F.ale = (+F.ale||0) + 1; return []; },
  line(c, st, h){ const F = h.F(c); F['gl' + st.n] = st.part ? 'part' : true; F.lines = lines(c); h.say(c, 'You know ' + F.lines + ' line' + (F.lines===1?'':'s') + ' of the North Gate spell.'); return []; },
  flanker(c, st, h){ const F = h.F(c); if(!F.flanker || F['fl' + st.at]) return []; return [ch('Do you remember Flanker\'s words about this place?', ['Turn to the reference that goes with it', [flag('fl' + st.at), {t:'num', q:'The reference Flanker gave you', min:1, max:511, k:'_nfl', goto:true, btn:'Turn to it'}]], ['No', []])]; },
  gambleIn(c, st, h){ const F = h.F(c); if(F.gold56==null) F.gold56 = +c.gold; return []; },
  gambleOut(c, st, h){ const F = h.F(c); if(F.gold56!=null && +c.gold > +F.gold56) h.chg(c, 'lk', 2, {why:'you leave richer than you came'}); delete F.gold56; return []; },
  wheel(c, st, h){ return [ch('The Wheel of Fortune: 1 Gold Piece a spin.', ['Pay 1 Gold Piece and spin', [gold(-1), fn('spin')], 'gold>=1'], ['Leave the Halls', [to(39)]])]; },
  spin(c, st, h){ const p = 13 + h.rnd(93), w = WINS[p]; h.rec('The Wheel of Fortune: you open the book at random', [], 6, 0, w ? 'win ' + w : 'no win'); if(w){ h.say(c, 'You open the book at a page that says WIN ' + w + ' GOLD PIECES!'); c.gold = +c.gold + w; return [note('You must leave the Halls.'), to(39)]; } h.say(c, 'No winning message on that page.'); return [fn('wheel')]; },
  me67(c, st, h){ h.F(c)._me67 = {sk:+c.sk, st:+c.st}; return []; },
  double67(c, st, h){ const m = h.F(c)._me67 || {sk:+c.sk, st:+c.st}; return [fight(foe('Your painted double', m.sk, m.st), {dmgMul:st.dmgMul, foeSkMod:st.foeSkMod, win:137})]; },
  dance17(c, st, h){ const F = h.F(c); F._d17 = 0; return [ch('Can you last the dance?', ['Roll two dice', [fn('dance17r')]])]; },
  dance17r(c, st, h){ const F = h.F(c), n = (c.inv||[]).length + 3, r = h.roll(2), t = r[0]+r[1]; h.rec('Do you last the dance?', r, 6, 0); if(t > n){ h.say(c, t + ' beats your ' + n + ' things: you last to the end of the tune.'); delete F._d17; return []; }
    F._d17 = (+F._d17||0) + 1; h.chg(c, 'st', -1, {why:'the dance'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } if(F._d17 >= 5){ h.say(c, 'Five times: you collapse and are pulled out of the dance.'); delete F._d17; return []; } return [ch('The dance goes on.', ['Roll two dice again', [fn('dance17r')]])]; },
  corpse(c, st, h){ if(!c.g._cp) c.g._cp = {out:[0,0,0,0,0,0], wok:!!h.F(c).wok11, six:!!h.F(c).six11}; return [ch('The pieces of the Living Corpse surround you.', ['Roll for this Attack Round', [fn('corpseR')]])]; },
  corpseR(c, st, h){ const C = c.g._cp, yr = h.roll(2), you = yr[0]+yr[1]+(+c.sk), aim = h.d6() - 1, hits = [];
    h.rec('The Living Corpse: your Attack Strength', yr, 6, +c.sk, 'aimed at the ' + PARTS[aim][0]);
    PARTS.forEach((p, i) => { if(C.out[i]) return; const fr = h.roll(2), fa = fr[0]+fr[1]+p[1] - (C.wok ? 2 : 0); if(fa > you){ if(i===0 && C.six){ const d = h.d6(); if(d <= 5){ hits.push('the Head strikes one of your images'); return; } } hits.push('the ' + p[0] + ' (' + fa + ')'); } });
    const tgtFa = (() => { if(C.out[aim]) return null; const fr = h.roll(2); return fr[0]+fr[1]+PARTS[aim][1] - (C.wok ? 2 : 0); })();
    let msg = 'You aim at the ' + PARTS[aim][0] + ': ';
    if(tgtFa===null) msg += 'it is already out of action, a wasted blow.'; else if(you > tgtFa){ C.out[aim] = 1; msg += 'you put it out of action.'; } else msg += 'it avoids you.';
    const n = hits.filter(x => !/images/.test(x)).length; h.say(c, msg + (hits.length ? ' Hit by ' + hits.join(', ') + '.' : ''));
    if(n){ h.chg(c, 'st', -2*n, {why:n + ' hit' + (n>1?'s':'')}); if(+c.st <= 0){ delete c.g._cp; h.finish(c, 'dead', 'The pieces of the Living Corpse finish you.'); return 'stop'; } }
    if(C.out.every(Boolean)){ delete c.g._cp; delete h.F(c).wok11; delete h.F(c).six11; return [to(276)]; } return [ch('The Living Corpse fights on.', ['Roll for the next Attack Round', [fn('corpseR')]])]; },
  pebbles11(c, st, h){ const F = h.F(c); if(F.nPeb==null) F.nPeb = 3; return [{t:'num', q:'How many pebbles will you charge and throw? You have ' + F.nPeb + '.', min:0, max:F.nPeb, k:'_np', btn:'Throw them'}, fn('peb11')]; },
  peb11(c, st, h){ const F = h.F(c), n = Math.min(+F.nPeb||0, +F._np||0); delete F._np; F.nPeb = (+F.nPeb||0) - n; if(F.nPeb <= 0){ h.dropItem(c, 'Pebbles'); delete F.nPeb; } if(!c.g._cp) c.g._cp = {out:[0,0,0,0,0,0], wok:!!F.wok11, six:!!F.six11}; c.g._pb = n; return n ? [fn('pebAim')] : []; },
  pebAim(c, st, h){ if(!(c.g._pb > 0)) return []; const C = c.g._cp; return [ch('Which part will you throw a pebble at? (' + c.g._pb + ' left)', ...PARTS.map((p, i) => C.out[i] ? null : [p[0], [fn('pebThrow', {i})]]).filter(Boolean))]; },
  pebThrow(c, st, h){ const r = h.roll(2), t = r[0]+r[1], ok = t <= +c.sk; c.g._pb--; h.rec('Exploding pebble at the ' + PARTS[st.i][0], r, 6, 0, ok ? 'hit' : 'miss'); if(ok){ c.g._cp.out[st.i] = 1; h.say(c, 'The pebble blows the ' + PARTS[st.i][0] + ' out of the fight.'); } else h.say(c, 'The pebble misses.'); return [fn('pebAim')]; },
  mantis(c, st, f, r, h){ if(!r) return {label:'Two dice for the Mantis Man\'s arms: under its Skill of 6 and it has you', n:2}; const t = r[0]+r[1]; if(t < 6){ h.say(c, t + ': its arms catch you.'); return 'dead'; } h.say(c, t + ': its arms miss.'); return null; },
  weed(c, st, f, r, h){ const p = f.pend, F = h.F(c);
    if(!r){ if(p.who==='foe' && !F.smoked) return null; return {label: p.who==='foe' ? 'You smoked the weed: roll a die, an even number and your blow lands' : 'The Elf smoked the weed: roll a die, an even number and its blow lands', n:1}; }
    const v = r[0]; if(v % 2 === 0){ h.say(c, v + ': the blow lands.'); return null; }
    if(p.who==='foe'){ const x = f.foes.find(y => y.id===p.to); if(x) x.st += p.d; h.say(c, v + ': your blow misses.'); if(v===1){ h.chg(c, 'st', -2, {why:'you stumble on your own weapon'}); if(+c.st <= 0) return 'dead'; } }
    else { c.st = +c.st + p.d; h.say(c, v + ': its blow misses you.'); if(v===1){ const x = f.foes.find(y => y.id===p.from); if(x){ x.st -= 2; h.say(c, x.n + ' stumbles on its own weapon: −2.'); } } }
    return null; },
  arrow147(c, st, f, r, h){ const F = h.F(c); if(F._arrows==null) F._arrows = 10; if(!r) return {label:'Roll two dice against your Skill: does the arrow hit? (' + F._arrows + ' arrows left)', n:2};
    F._arrows--; const t = r[0]+r[1], x = f.foes.find(y => y.id===f.pend.to); if(t <= +c.sk){ h.say(c, t + ': the silver arrow strikes home.'); } else { if(x) x.st += f.pend.d; h.say(c, t + ': the arrow misses.'); }
    if(F._arrows <= 0 && x && x.st > 0){ h.say(c, 'Your arrows are gone.'); return 'dead'; } if(x && x.st <= 0) delete F._arrows; return null; },
  wraith189(c, st, f, r, h){ if(!r) return {label:'You fend it off: Test your Luck', n:2}; const t = r[0]+r[1] + (F0(c).luckyCharm ? -1 : 0), ok = t <= +c.lk; if(!(F0(c).talisman && !ok)) c.lk = Math.max(0, +c.lk - 1); h.say(c, 'Test your Luck: ' + t + '. ' + (ok ? 'Lucky: you have time to think.' : 'Unlucky: the fight goes on.')); return ok ? {end:[to(38)]} : null; },
  fight95(c, st, h){ const F = h.F(c), d = F.dim95; delete F.dim95; return [fight(foe('Bristle Beast', d ? 4 : 5, 7), {win:14, note: d ? 'It is confused: 1 off its Skill.' : undefined})]; },
  fight243(c, st, h){ const F = h.F(c), w = F._wok; return [fight(foe('Flayer', 6, 7), {foeSkMod: w ? -2 : 0, note: w ? 'Your coin-shield: 2 off its Attack Strength.' : undefined, loseWounds:1, lose:[to(114)], win:[fn('wokGone'), to(29)]})]; },
  flayer(c, st, h){ const F = h.F(c), w = F._wok, s = +F._foeSt || 7; return [fight(foe('Flayer', 6, s), {foeSkMod: w ? -2 : 0, foeDmg:3, note:'Its stinging tentacles: each wound it gives you costs 3.', win:[fn('wokGone'), to(29)]})]; },
  wokGone(c, st, h){ const F = h.F(c); if(F._wok){ delete F._wok; c.gold = Math.max(0, +c.gold - 1); h.say(c, 'The shield vanishes, and your Gold Piece with it.'); } return []; },
  harpies(c, st, h){ const F = h.F(c), foes = [foe('First Harpie', 7, 6), foe('Second Harpie', 6, 6)]; if(F._harpyOut){ foes.splice(F._harpyOut - 1, 1); delete F._harpyOut; }
    const allies = [foe('Blind Beggar', 2, 8)]; for(let i=0;i<(+F._gobN||0) && F._hgob;i++) allies.push(foe('Goblin ' + (i+1), 5, 5)); delete F._hgob; delete F._gobN; const w = F._wok;
    return [fight(foes, {mode:'all', allies, foeSkMod: w ? -2 : 0, note:'The blind beggar fights beside you' + (allies.length > 1 ? ', with your Goblins' : '') + '. Each of them takes on a Harpie if one is free.' + (w ? ' Your coin-shield: 2 off their Attack Strength.' : ''), win:[fn('beggar118'), fn('wokGone'), to(74)]})]; },
  beggar118(c, st, h){ const F = h.F(c), a = F._allySts || []; if(a[0] > 0) F.beggarAlive = true; else delete F.beggarAlive; return []; },
  gobHarpies(c, st, h){ return [{t:'num', q:'How many Goblin teeth will you throw down? Each costs 1 Stamina.', min:1, max:nGob(c), k:'_ng', btn:'Cast GOB'}, fn('spendTeeth'), flag('_hgob'), to(118)]; },
  harpyHit(c, st, h){ const v = h.d6(), k = v <= 3 ? 1 : 2; h.rec('Toss a coin (a die: 1 to 3 the first)', [v], 6, 0); h.F(c)._harpyOut = k; h.say(c, 'A coin toss: the ' + (k===1 ? 'first' : 'second') + ' Harpie is too confused to fight.'); return []; },
  store149(c, st, h){ const F = h.F(c), o = [];
    o.push(['A chainmail gauntlet (5 Gold Pieces)', [pay(5), item('Chainmail Gauntlet'), flag('buy_gauntlet'), flag('buy149'), fn('store149')], 'afford:5']);
    o.push(['A leather gauntlet (5 Gold Pieces)', [pay(5), item('Leather Gauntlet'), flag('buy_gauntlet'), flag('buy149'), fn('store149')], 'afford:5']);
    if(!F.buy_mystery) o.push(['The Potion of Mystery (2 Gold Pieces)', [pay(2), item('Potion of Mystery'), flag('buy_mystery'), flag('buy149'), fn('store149')], 'afford:2']);
    o.push(['A meal of Provisions (3 Gold Pieces)', [pay(3), {t:'prov', n:1}, flag('buy149'), fn('store149')], 'afford:3']);
    if(!F.buy_wax) o.push(['A honeycomb of beeswax (2 Gold Pieces)', [pay(2), item('Beeswax'), flag('buy_wax'), flag('buy149'), fn('store149')], 'afford:2']);
    if(!F.buy_dust) o.push(['A small vial of dust (3 Gold Pieces)', [pay(3), item('Vial of Dust'), flag('buy_dust'), flag('buy149'), fn('store149')], 'afford:3']);
    o.push(['That is all', [iff('f:buy149', [to(199)], [to(170)])]]);
    return [ch('The general store.', ...o)]; },
  market226(c, st, h){ const F = h.F(c), o = [];
    o.push(['A meal of Provisions (3 Gold Pieces)', [pay(3), {t:'prov', n:1}, fn('market226')], 'afford:3']);
    if(!F.buy_bow) o.push(['A bow and a quiver of silver-tipped arrows (5 Gold Pieces)', [pay(5), item('Bow and Silver Arrows'), flag('buy_bow'), fn('market226')], 'afford:5']);
    if(!F.buy_bsword) o.push(['A double-edged broadsword (4 Gold Pieces)', [pay(4), flag('buy_bsword'), fn('market226')], 'afford:4']);
    if(!F.buy_tinder) o.push(['A tinderbox (2 Gold Pieces)', [pay(2), item('Tinderbox'), flag('buy_tinder'), fn('market226')], 'afford:2']);
    if(!F.buy_anti) o.push(['A bottle of snake-bite antidote (3 Gold Pieces)', [pay(3), item('Snake-bite Antidote'), flag('buy_anti'), fn('market226')], 'afford:3']);
    o.push(['That is all', [to(162)]]);
    return [ch('The market.', ...o)]; },
  market162(c, st, h){ const F = h.F(c); if(!F.buy_bsword) return []; delete F.buy_bsword; const W = {n:'Double-edged Broadsword', atk:-1, dmg:3, sword:true, edge:true};
    return [ch('The broadsword: 1 off your Attack Strength, but its wounds cost 3.', ['Fight with it, and carry your sword as a spare', [{t:'wpn', w:W, keep:true}]], ['Carry it as a spare', [{t:'wpnAdd', w:W}]])]; },
  predict(c, st, h){ const F = h.F(c), n = +F._p188 || 0; if(n >= 5){ delete F._p188; h.say(c, 'Five plays: you must not lose sight of your mission.'); return [to(39)]; }
    return [ch('Prediction: 1 Gold Piece a throw, 10 if your number comes up. (' + (5 - n) + ' plays left)', ['Pay and choose your number', [gold(-1), {t:'num', q:'Your number, 1 to 6', min:1, max:6, k:'_pn', btn:'Bet on it'}, fn('predictLuck')], 'gold>=1'], ['Leave the table', [unflag('_p188'), to(39)]])]; },
  predictLuck(c, st, h){ return [ch('Test your Luck first?', ['Test your Luck: if Lucky, name a second number that is rolled again', [luck([{t:'num', q:'A second number: if it comes up, the die is thrown again', min:1, max:6, k:'_pn2', btn:'Name it'}, fn('predictThrow')], [fn('predictThrow')])]], ['Just throw', [fn('predictThrow')]])]; },
  predictThrow(c, st, h){ return [ch('The gambling die.', ['Throw it', [fn('predictRoll')]])]; },
  predictRoll(c, st, h){ const F = h.F(c); let v = st.again ? null : h.d6(); if(v!=null && F._pn2 && v === +F._pn2 && v !== +F._pn){ h.rec('Prediction', [v], 6, 0); h.say(c, 'The die shows ' + v + ', your second number: it is thrown again.'); delete F._pn2; return [ch('Throw again.', ['Throw the die again', [fn('predictRoll', {again:1})]])]; } if(v==null) v = h.d6(); h.rec('Prediction', [v], 6, 0); F._p188 = (+F._p188||0) + 1;
    const won = v === +F._pn; delete F._pn2; if(won){ c.gold = +c.gold + 10; h.say(c, 'The die shows ' + v + ': your number! You win 10 Gold Pieces.'); } else h.say(c, 'The die shows ' + v + '. You lose.'); return [fn('predict')]; },
  bet190(c, st, h){ return [ch('Place a bet?', ['On the Barbarian, at 3 to 1', [{t:'num', q:'Gold Pieces on the Barbarian', min:1, max:Math.max(1, +c.gold), k:'_bet', btn:'Bet'}, fn('betSet', {on:'barb'})], 'gold>=1'], ['On the Ogre, at 1 to 3', [{t:'num', q:'Gold Pieces on the Ogre (each 3 wins 1)', min:1, max:Math.max(1, +c.gold), k:'_bet', btn:'Bet'}, fn('betSet', {on:'ogre'})], 'gold>=1'], ['No bet after all', []])]; },
  betSet(c, st, h){ const F = h.F(c), n = Math.min(+c.gold, +F._bet || 0); delete F._bet; c.gold = +c.gold - n; F.bet234 = {on:st.on, n}; h.say(c, 'You bet ' + n + ' on the ' + (st.on==='barb' ? 'Barbarian' : 'Ogre') + '.'); return []; },
  bout234(c, st, h){ const F = h.F(c), b = F.bet234, fav = b ? b.on : 'barb', B = foe('Anvar the Barbarian', 7, 8), O = foe('Cagou the Ogre', 9, 12), mine = fav==='barb' ? B : O, them = fav==='barb' ? O : B;
    const M = F._mid && F._mid.bout234; if(F.kid234){ if(M) M.foes[0] -= 2; else them.st -= 2; delete F.kid234; } const dum = F.dum234; delete F.dum234;
    const o = {champs:[mine], key:'bout234', noLuck:true, champLose:[fn('boutEnd', {w:fav==='barb' ? 'ogre' : 'barb'})], win:[fn('boutEnd', {w:fav})], note:'You watch. ' + (b ? 'Your money is on ' + mine.n + '.' : 'You have no bet: the app rolls for ' + mine.n + '.'), midSp:[['KID',469],['JIG',369],['SUN',416],['DUM',507],['YAG',460]], midIf:'f:bet234'};
    if(F.sun234){ o.onWound = 'sun234'; } if(dum){ const mineIs = fav, hit = w => dum==='both' || dum===w; o.oneDie = {rounds:6, champ:hit(mineIs), foe:hit(mineIs==='barb' ? 'ogre' : 'barb')}; o.note += ' DUM: the clumsy fighter rolls one die for 6 rounds.'; }
    return [fight(them, o)]; },
  sun234(c, st, f, r, h){ if(f.rnd - (+f.odFrom||0) > 3 && !(+f.odFrom===0 && f.rnd <= 3) || f.pend.who==='you') return null; const x = f.champs.find(y => y.id===f.pend.who); if(x){ x.st += 1; h.say(c, 'You shine the Sun Jewel in its eyes: only 1 lost.'); } return null; },
  dum234(c, st, h){ return [ch('Which fighter will you aim DUM at?', ['The Barbarian', [fn('dumAim', {at:'barb'})]], ['The Ogre', [fn('dumAim', {at:'ogre'})]])]; },
  dumAim(c, st, h){ const v = h.d6(); h.rec('Your aim with DUM', [v], 6, 0); const F = h.F(c), other = st.at==='barb' ? 'ogre' : 'barb'; F.dum234 = v <= 3 ? st.at : v <= 5 ? other : 'both'; h.say(c, v <= 3 ? 'Your aim is true.' : v <= 5 ? 'The spell hits the wrong fighter!' : 'The spell catches them both!'); return [{t:'again', to:'234'}]; },
  boutEnd(c, st, h){ const F = h.F(c), b = F.bet234; F.champ234 = st.w; delete F.bet234; h.say(c, (st.w==='barb' ? 'The Barbarian' : 'The Ogre') + ' wins the bout.'); if(b){ if(b.on===st.w){ const won = b.on==='barb' ? b.n*3 : Math.floor(b.n/3); c.gold = +c.gold + won + b.n; h.say(c, 'You collect ' + (won + b.n) + ' Gold Pieces.'); } else h.say(c, 'You lose your bet.'); } return [to(136)]; },
  champ323(c, st, h){ const F = h.F(c), w = F.champ234 || 'ogre', C = w==='barb' ? foe('Anvar the Barbarian', 7, 8) : foe('Cagou the Ogre', 9, 12);
    const win = [gold(15), note('The prize: 15 Gold Pieces.')].concat(F.vikRing ? [ch('Vik is waiting.', ['Talk to Vik', [unflag('vikRing'), to(352)]], ['Leave the festival', [to(263)]])] : [to(263)]);
    if(F.giant323){ delete F.giant323; return [fight(C, {champs:[foe('Your Giant', 8, 9)], champLose:[note('Your Giant has lost.'), to(263)], win})]; }
    if(F.libra323){ delete F.libra323; return [fight(C, {winWounds:1, note:'With Libra beside you, your first blow kills.', win})]; }
    return [fight(C, {win})]; },
  chain332(c, st, h){ const p = +c.sk >= 8 ? 5 : 2, F = h.F(c), q = p - (F._c332 ? 1 : 0); return [ch('He wants ' + q + ' Gold Pieces for the chain.', ['Pay', [unflag('_c332'), pay(q), item('Magical Chain'), flag('chain', 'ready'), to(203)], 'afford:' + q], F._c332!=null ? null : ['Look humble: Test your Luck to bargain him down 1', [luck([flag('_c332', 1), fn('chain332')], [flag('_c332', 0), fn('chain332')])]], ['Leave', [unflag('_c332'), to(9)]], ['Attack him and steal it later', [unflag('_c332'), to(119)]])]; },
  share308(c, st, h){ if(+c.prov >= 2){ c.prov = +c.prov - 2; h.say(c, 'You share your Provisions with the old man.'); h.F(c).ate = true; h.chg(c, 'st', 2, {why:'the meal'}); } else if(+c.prov === 1){ c.prov = 0; h.say(c, 'You share your last meal with the old man.'); h.F(c).ate = true; h.chg(c, 'st', 1, {why:'half a meal'}); } return []; },
  spill286(c, st, h){ const F = h.F(c); if(+c.gold <= 0){ h.chg(c, 'st', -2, {why:'a bruised knee'}); return [to(89)]; } F._g286 = +c.gold; return [ch('Grab back your gold.', ['Roll one die', [fn('grab286')]])]; },
  grab286(c, st, h){ const F = h.F(c), v = h.d6(); h.rec('Grab your gold', [v], 6, 0); F._got286 = Math.min(F._g286, v); h.say(c, 'You grab ' + F._got286 + ' Gold Pieces.'); return [ch('Test your Luck to grab more?', ['Test your Luck', [luck([ch('Lucky: grab again.', ['Roll one die', [fn('grab286b')]])], [fn('grab286c')])]], ['No', [fn('grab286c')]])]; },
  grab286b(c, st, h){ const F = h.F(c), v = h.d6(); h.rec('Grab again', [v], 6, 0); F._got286 = Math.min(F._g286, F._got286 + v); h.say(c, 'You grab more: ' + F._got286 + ' in all.'); return [fn('grab286c')]; },
  grab286c(c, st, h){ const F = h.F(c); F._stolen286 = F._g286 - F._got286; c.gold = F._got286; delete F._g286; delete F._got286; h.say(c, 'They pocket ' + F._stolen286 + '. You have ' + c.gold + '.'); return [ch('They have your gold.', ['Challenge them to give it back', [to(277)]], ['Leave them and go on', [to(89)]])]; },
  regain286(c, st, h){ const F = h.F(c); if(F._stolen286){ c.gold = +c.gold + F._stolen286; h.say(c, 'You get back the ' + F._stolen286 + ' Gold Pieces they stole.'); delete F._stolen286; } return []; },
  lose286(c, st, h){ delete h.F(c)._stolen286; return []; },
  steal262(c, st, h){ const F = h.F(c), S = c.g._st262 = {gold:0, prov:0, items:[]};
    if(F._luck12){ delete F._luck12; S.gold = +c.gold; S.prov = +c.prov; S.items = (c.inv||[]).slice(); c.gold = 0; c.prov = 0; c.inv = []; h.say(c, 'Double six: they take your whole backpack, and you find it empty.'); return [fn('after262')]; }
    return [roll('1d6', 'Roll a die: what do they steal?', [1,3,[fn('st262', {k:'gold'})]], [4,5,[fn('st262', {k:'prov'})]], [6,6,[fn('st262', {k:'item'})]])]; },
  st262(c, st, h){ const S = c.g._st262; if(st.k==='gold'){ S.gold = Math.min(3, +c.gold); c.gold = +c.gold - S.gold; h.say(c, 'They take ' + S.gold + ' Gold Pieces.'); }
    if(st.k==='prov'){ S.prov = +c.prov; c.prov = 0; h.say(c, 'They take all your Provisions.'); }
    if(st.k==='item'){ if(!(c.inv||[]).length) return [fn('after262')]; return [ch('They take the largest thing in your pack: which is it?', ...c.inv.map(x => [x, [fn('st262i', {x})]]))]; }
    return [fn('after262')]; },
  st262i(c, st, h){ c.g._st262.items.push(st.x); h.dropItem(c, st.x); return [fn('after262')]; },
  after262(c, st, h){ const S = c.g._st262 || {}; const lost = S.gold || S.prov || (S.items||[]).length; if(!lost) return [to(61)]; return [chs('You have lost something of value.', 'TEL 448 RAN 396 KID 404 SIX 506 GOB 426', ['Go on', [to(61)]])]; },
  regain262(c, st, h){ const S = c.g._st262; if(!S) return []; c.gold = +c.gold + (S.gold||0); c.prov = +c.prov + (S.prov||0); for(const x of (S.items||[]).slice(0, 6)) c.inv.push(x); h.say(c, 'You get back what they stole.'); delete c.g._st262; return []; },
  side321(c, st, h){ const A = st.side==='sprite' ? foe('Sprite', 5, 6) : foe('Pixie', 5, 5), O = st.side==='sprite' ? foe('Pixie', 5, 5) : foe('Sprite', 5, 6); c.g._f321 = {side:st.side, ally:A, opp:O, dwarf:null, rnd:0}; return [ch('The fight begins.', ['Roll for this Attack Round', [fn('r321')]])]; },
  r321(c, st, h){ const S = c.g._f321, A = S.ally, O = S.opp, D = S.dwarf; S.rnd++; const yr = h.roll(2), you = yr[0]+yr[1]+(+c.sk), ar = h.roll(2), aa = ar[0]+ar[1]+A.sk, or = h.roll(2), oa = or[0]+or[1]+O.sk, out = [];
    h.rec('Round ' + S.rnd + ': your Attack Strength', yr, 6, +c.sk);
    if(D && D.st > 0){ const dr = h.roll(2), da = dr[0]+dr[1]+6; if(you > da){ D.st -= 2; out.push('you wound the Dwarf (' + you + ' to ' + da + '), Stamina ' + Math.max(0,D.st)); } else if(da > you){ h.chg(c, 'st', -2, {quiet:true}); out.push('the Dwarf wounds you (' + da + ' to ' + you + '), Stamina ' + c.st); }
      if(A.st > 0){ if(aa > oa){ O.st -= 2; out.push(A.n + ' wounds the ' + O.n); } else if(oa > aa){ A.st -= 2; out.push('the ' + O.n + ' wounds ' + A.n); } } }
    else { const main = A.st > 0 && aa > you ? 'ally' : 'you', ma = main==='you' ? you : aa, oth = main==='you' ? (A.st > 0 ? aa : -1) : you;
      if(ma > oa){ O.st -= 2; out.push((main==='you' ? 'you wound' : A.n + ' wounds') + ' the ' + O.n + ' (' + ma + ' to ' + oa + ')'); } else if(oa > ma){ if(main==='you'){ h.chg(c, 'st', -2, {quiet:true}); out.push('the ' + O.n + ' wounds you, Stamina ' + c.st); } else { A.st -= 2; out.push('the ' + O.n + ' wounds ' + A.n); } }
      if(oth > oa){ O.st -= 2; out.push('and an extra wound to the ' + O.n); } }
    h.say(c, 'Round ' + S.rnd + ': ' + out.join('; ') + '. ' + O.n + ' Stamina ' + Math.max(0, O.st) + '.');
    if(+c.st <= 0){ delete c.g._f321; h.finish(c, 'dead'); return 'stop'; }
    if(O.st <= 0){ const to2 = S.side==='sprite' ? 293 : 335; delete c.g._f321; return [to(to2)]; }
    if(S.rnd === 2 && !S.dwarf){ S.dwarf = foe('Dwarf', 6, 6); h.say(c, 'A Dwarf joins the fight against you! Kill him before you can help your ally again.'); }
    return [ch('The fight goes on.', ['Roll for the next Attack Round', [fn('r321')]])]; },
  vikLines(c, st, h){ const n = lines(c); return [to(n === 0 ? 380 : n === 1 ? 409 : 372)]; },
  gnome(c, st, h){ const G = c.g._gn = c.g._gn || {got:[], list:null};
    if(G.got.length >= 2 || (G.list && G.done)){ delete c.g._gn; return [to(158)]; }
    const S = [['DOC',419],['MAG',360],['GOB',386],['DUD',490],['ZEN',457]];
    if(h.F(c).gnomeDud){ return [ch('Your false treasure buys two of his things.', ...GNOME.filter(([n]) => !G.got.includes(n)).map(([n, s]) => [n, [fn('gnGet', {n, s})]]))]; }
    if(!G.list){ const own = owned(c, h); if(own.length < 4) return [chs('You need four things to offer him.', S.map(x => x.join(' ')).join(' '), ['Leave', [fn('gnEnd')]])];
      return [chs('Choose your offer for number 2.', S.map(x => x.join(' ')).join(' '), ...own.map(x => [x, [fn('gnList', {x})]]), ['Leave', [fn('gnEnd')]])]; }
    if(G.list.length < 4){ const own = owned(c, h).filter(x => !G.list.includes(x)); return [ch('Choose your offer for number ' + (G.list.length + 2) + '.', ...own.map(x => [x, [fn('gnList', {x})]]))]; }
    return [ch(G.got.length ? 'Choose a second article, or stop.' : 'Choose an article.', ...GNOME.filter(([n]) => !G.got.includes(n)).map(([n, s]) => [n, [fn('gnPick', {n, s})]]), G.got.length ? ['That is enough', [fn('gnEnd')]] : null)]; },
  gnList(c, st, h){ const G = c.g._gn; G.list = G.list || []; G.list.push(st.x); return [fn('gnome')]; },
  gnEnd(c, st, h){ delete c.g._gn; delete h.F(c).gnomeDud; return [to(158)]; },
  gnPick(c, st, h){ const G = c.g._gn; G.cur = {n:st.n, s:st.s}; return [ch('What will the Gnome take?', ['Roll one die', [fn('gnRoll')]])]; },
  gnRoll(c, st, h){ const G = c.g._gn, v = h.d6(); h.rec('What will the Gnome take for ' + G.cur.n + '?', [v], 6, 0); G.given = G.given || [];
    if(v === 1){ const un = owned(c, h).filter(x => !G.list.includes(x)); h.say(c, '1: he wants none of your offers, but anything else on your list.'); if(!un.length) return [note('You have nothing else he will take.'), fn('gnome')]; return [ch('He will take anything not on your list: choose it.', ...un.map(x => [x, [fn('gnPay', {x})]]))]; }
    if(v === 6){ h.say(c, '6: he wants two things for his one.'); return [ch('Which two things?', ['Roll for them', [fn('gnTwo')]])]; }
    const x = G.list[v - 2]; if(G.given.includes(x)){ h.say(c, v + ': you have already given him the ' + x + ': he throws this one in free!'); return [fn('gnGet', {n:G.cur.n, s:G.cur.s})]; }
    h.say(c, v + ': he takes the ' + x + '.'); return [fn('gnPay', {x})]; },
  gnTwo(c, st, h){ const G = c.g._gn; let a, b; do { a = h.d6(); } while(a===1 || a===6); do { b = h.d6(); } while(b===1 || b===6); h.rec('Two more rolls (1s and 6s rolled again)', [a, b], 6, 0); const xs = [...new Set([G.list[a-2], G.list[b-2]])]; h.say(c, 'He takes ' + xs.join(' and ') + '.'); for(const x of xs){ if(!G.given.includes(x)){ G.given.push(x); h.dropItem(c, x === 'Goblin Teeth' ? 'Goblin Teeth' : x); } } return [fn('gnGet', {n:G.cur.n, s:G.cur.s})]; },
  gnPay(c, st, h){ const G = c.g._gn; G.given.push(st.x); if(st.x==='Goblin Teeth') setGob(c, h, 0); else h.dropItem(c, st.x); return [fn('gnGet', {n:G.cur.n, s:G.cur.s})]; },
  gnGet(c, st, h){ const G = c.g._gn; G.got.push(st.n); if(G.got.length >= 2){ G.done = true; } return [to(st.s)]; },
  gate271(c, st, h){ const F = h.F(c), full = F.gl1 && F.gl2 && F.gl4 && F.gl3 && F.fourga;
    const o = []; if(full) o.push(['Recite the four lines in your chosen order', [fn('gateOrder')]]);
    o.push(['Recite the spell from memory: turn to the number hidden in it', [{t:'num', q:'The three-digit number hidden in the spell', min:100, max:511, k:'_ngate', goto:true, btn:'Turn to it'}]]);
    o.push(['You do not know the spell', [end('dead', 'Without the spell you cannot pass the North Gate. Start Kharé again, and follow every clue.')]]);
    return [ch('The North Gate is wizard-locked.', ...o)]; },
  gateOrder(c, st, h){ const done = c.g._go = c.g._go || []; const L = [['The priest\'s line', 0], ['The line from the crypt', 1], ['The blind beggar\'s line, with Fourga\'s name', 4], ['Lortag\'s line', 2]].map(([l, n], i) => [l, n, i]).filter(x => !done.includes(x[2]));
    if(!L.length){ const num = done.map(i => [0,1,4,2][i]).filter(Boolean).join(''); delete c.g._go; h.say(c, 'The numbers in your spell make ' + num + '.'); return [to(num)]; }
    return [ch('Which line comes ' + ['first','second','third','fourth'][done.length] + '?', ...L.map(([l, n, i]) => [l, [fn('gateLine', {i})]]))]; },
  gateLine(c, st, h){ c.g._go.push(st.i); return [fn('gateOrder')]; }
};
const fnDice = {
  harpyHit: () => ['Toss a coin (a die: 1 to 3 the first Harpie, 4 to 6 the second)', 1, ''],
  dance17r:c => ['Throw two dice: more than your ' + ((c.inv||[]).length + 3) + ' things and you last the dance', 2, ''],
  corpseR:c => ['Fight the Living Corpse: your two dice, and one die for the part you aim at', 3, (x => (6 - x.out.filter(Boolean).length) + ' parts still fighting')(c.g._cp || {out:[]})],
  pebThrow:(c, st) => ['Throw the pebble at the ' + PARTS[st.i][0] + ': two dice, your Skill or less hits', 2, 'Skill ' + c.sk],
  spin:() => ['Flick through the book and open it at random', 1, 'A WIN message beside the dice on that page and you win'],
  predictRoll:() => ['Throw the gambling die', 1, ''],
  grab286:() => ['Throw one die: the Gold Pieces you grab back', 1, ''],
  grab286b:() => ['Throw one die again', 1, ''],
  dumAim:() => ['Roll one die for your aim: 1 to 3 true, 4 or 5 the wrong fighter, 6 both', 1, ''],
  gnRoll:() => ['Roll one die: what will he take?', 1, '1: something not on your list. 2 to 5: that offer. 6: two things.'],
  gnTwo:() => ['Roll twice more for the two things he wants', 2, '1s and 6s are rolled again'],
  r321:c => ['Fight a round: your two dice; the app rolls the others\'', 2, '']
};
window.BOOKS.sor2 = {id:'sor:2', sys:'sor', title:'Kharé: Cityport of Traps', series:'Sorcery!', start:'start', prev:'sor1', next:'sor3', S, fn:fnx, fnDice, curses:['fleas'],
  magicItems:['Blimberry Juice','Medicinal Potion','Nose Plugs','Bamboo Flute','Goblin Teeth',"Giant's Tooth",'Pebbles','Sand','Vial of Glue','Cloth Skullcap','Beeswax','Gold-Backed Mirror','Sun Jewel','Black Facemask','Green-Haired Wig','Bracelet of Bone'],
  startLine:'You come down from the Shamutanti Hills towards Kharé.',
  begin(c){ const F = F0(c); delete F.gold56; },
  test(c, t){ if(t==='key') return keysOf(c).length > 0; },
  anyOpts(c){ return (c.inv||[]).includes('Enchanted Compass') && c.g && !c.g.fight ? [['Follow the Enchanted Compass (turn to 319)', [to(319)]]] : []; },
  use:{'Mouldy Goat\'s Cheese':{x:'You throw away the goat\'s cheese', st:1, fight:false}},
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s, np) => s==='start' ? 14 : PG[parseInt(s, 10)] || 14,
  statusLines(c){ const F = F0(c), r = []; const n = lines(c); if(n) r.push(['Gate spell', n + ' of 4 lines' + (F.gl3==='part' && !F.fourga ? ' (one only half remembered)' : '')]); if(nGob(c)) r.push(['Goblin teeth', String(nGob(c))]);
    if(F.chain) r.push(['Magical Chain', F.chain==='ready' ? 'ready' : 'locked: find its catch']); if(F.darts) r.push(['Darts', String(F.darts)]); if(F.cake) r.push(['Oatmeal cake', F.cake + ' half' + (F.cake>1?'ves':'')]); if(F.noLibra) r.push(['Libra', 'renounced']);
    r.push(['Today', F.noEat ? 'you cannot eat any more today' : F.ate ? 'you have eaten' : 'you have not eaten yet']); return r; }
};
})();
