/* Stephen Hand, Legend of the Shadow Warriors (Fighting Fantasy 44, Puffin, 1991). Sections 1 to 400.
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
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
/* the Spear of Doom may be used instead of any fight: it defeats the foe and costs one point of its Life-force */
const fight = (foes, o) => { const f = fight0(foes, o); if(o && o.noSpear) return f;
  const sph = iff('has:Murder Sphere', [ch('The Murder Sphere', ['Throw the Murder Sphere as the fight begins', [fn('sphA', {fx:f})]], ['Keep it for another fight', [f]])], [f]);
  return iff('n:spear>=1', [ch('The Spear of Doom', ['Use the Spear of Doom: it defeats your foe', [fn('spearUse')].concat(f.win || [])], ['Fight in the normal way', [sph]])], [sph]); };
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
def(1, ch('Bartolph the gambler offers you a game.', ['Accept his challenge', 86], ['Leave the tavern', 30]));
def(2, SK(24, 131, 'Test your Skill: the leap across'));
def(3, ch('The veterans think the Orc is a Femphreyan monk.', ['Buy a tankard of ale (1 Gold Piece)', [gold(-1), st(2, 'the ale')], 'afford:1'], ['Not now', []]), ch('The Man-Orc throws his ale in your face.', ['Attack the Orc', 132], ['Prove to the others he is an Orc', 310]));
def(4, iff(['has:Lantern', 'has:Skin of oil'], [drop('Skin of oil'), st(-6, 'sealing the cruel-wounds with the hot lantern'), to(40)], [end('dead', 'The cruel-blade wounds deepen until they kill you.')]));
def(5, ch('A Haggwort bars the road to Hustings.', ['Attack it', 36], ['Sneak round it over the moors', 108], ['Put on a Chameleon Cloak', 260, 'has:Chameleon Cloak']));
def(6, ch('The woman is turned into a frog.', ['Listen to the old beggar', 219], ['Listen to the man in black', 137]));
def(7, drop('Vial of Metal Rot'), ch('You are out of the cage and the jail.', ['Leave by the South Gate', 272], ['Leave by the nearer East Gate', 60]));
def(8, K('sw8'));
def(9, st(3, 'a night\u2019s rest'), ch('Mandrakes from the Circus of Dreams come for you at the bridge.', ['Run along the road to Shattuck', 91], ['Dive off the bridge into the river', 104]));
def(10, ch('An Orb of Mind-snaring.', ['Take it', [item('Orb of Mind-snaring')]], ['Leave it', []]), ch('Where now?', ['Study the sarcophagus', 193, '!seen:193'], ['Hegmar\u2019s desk', 147, '!seen:147'], ['Leave', 216]));
def(11, ch('Jack-in-the-Green offers you a task.', ['Show your Green Leaf Brooch', 398, 'has:Green Leaf Brooch'], ['Accept his task', 382, '!has:Green Leaf Brooch'], ['Refuse', 398, '!has:Green Leaf Brooch']));
def(12, ch('A fork in the road beyond the bridge.', ['Take the left fork', 393], ['Take the right fork', 334]));
def(13, K('bet13'));
def(14, ch('The Crombane are on your heels.', ['Throw down the Calthrops and make for the copse', [drop('Calthrops'), to(63)], 'has:Calthrops'], ['Throw down the Calthrops and run back to the road', [drop('Calthrops'), to(160)], 'has:Calthrops'], ['Fight', 290]));
def(15, ch('A secret panel opens.', ['Through the secret door', 278], ['The south door', 68], ['The north door', 374], ['The west door', 56]));
def(16, K('read16'), ret);
def(17, K('mand17'));
def(18, st(-1, 'the manhole cover'), lk(1, 'a successful escape'), to(225));
def(19, ch('A man rises out of the bog.', ['Walk over to the figure', 390], ['Stay on the road', 5]));
def(20, K('guards20'));
def(21, st(-4, 'the Gorgon\u2019s glimpse'), to(80));
def(22, ch('Roggmondo\u2019s tattoo shop.', ['Enter Roggmondo\u2019s', 33], ['Carry on up the street', 118]));
def(23, luck(226, 53));
def(24, to(102));
def(25, iff('has:Green Leaf Brooch|khorn', 397, 12));
def(26, fight(foe('Jailer', 8, 7), {win:[ch('Leave the city before the alarm is raised.', ['By the South Gate', 272], ['By the nearer East Gate', 60])]}));
def(27, ch('A beggar asks for a Gold Piece.', ['Give him a Gold Piece', [gold(-1), to(101)], 'afford:1'], ['Refuse', 159]));
def(28, K('swRoll', {back:72}));
def(29, fight(foe('Guignol', 7, 12), {win:[K('stam4', {y:62, n:385})]}));
def(30, ch('The market of Royal Lendle.', ['The eastern side: hardware and weapons', 82], ['The western side: stranger wares', 66]));
def(31, end('dead', 'The Burgomeister of Gornt makes you one of them.'));
def(32, SK(278, 297, 'Test your Skill: leap the trip-wire'));
def(33, ch('Roggmondo asks if you want a tattoo.', ['Yes', 143], ['No', 270]));
def(34, end('dead', 'You look upon the Gorgon and turn to stone.'));
def(35, ch('The Orcs of the Black Scorpion surround you.', ['Surrender', 288], ['Fight', 377]));
def(36, fight(foe('Haggwort', 11, 2), {win:[ch('Where now?', ['To the town', 367], ['The tower on the pinnacle', 142], ['Out on to the moors', 69])]}));
def(37, end('dead', 'The Shadow Warriors ride you down in the open.'));
def(38, luck(74, 123));
def(39, iff('f:korin', 51, 255));
def(40, ch('A small Black Key on the Man-Orc.', ['Take it', [item('Black Key'), to(145)]], ['Leave it', 145]));
def(41, iff('f:early', 189, 364));
def(42, fight(foe('Orc Champion', 8, 7), {win:[luck(350, 119)]}));
def(43, ch('Bartolph reaches for your stake.', ['Let him take the gold', 151], ['Grab his wrist and call him a cheat', 140]));
def(44, ch('Back on the Weirtown road.', ['Follow it back west', 160], ['Cut across country due south', 247]));
def(45, iff('f:hegmar|f:journal', 17, 315));
def(46, fight(foe('City Guard', 8, 8), {rounds:5, after:199, win:[ch('You escape.', ['Out of the alley and up the street', 360], ['Down into the sewers', 375])]}));
def(47, ch('A ramshackle shelter in a rocky alcove.', ['Investigate the shelter', 178], ['Carry on towards the Main Trade Route', 399]));
def(48, ch('A cavemouth reeking of foreboding.', ['Enter the Forbidden Caves', 395], ['Be on your way to Karnstein', 80]));
def(49, ch('Urtha, Wamphyr Queen, shows her iron band.', ['Throw Metal Rot at her iron band', 83, 'has:Vial of Metal Rot'], ['Attack her', 305], ['Ask her to prove her power', 251]));
def(50, st(-2, 'Smegg\u2019s spider-jaw blade'), fight(foe('Smegg', 8, 3), {win:71}));
def(51, flag('mandrakes'), iff('f:hegmar', 17, 255));
def(52, SK([to(301)], [st(-1, 'bouncing off the gate'), to(20)], 'Test your Skill: jump the gate'));
def(53, to(186));
def(54, K('bet54'));
def(55, fight(foe('Mandrake', 8, 7), {rounds:4, after:31, win:300}));
def(56, prov(2), lk(1, 'a chance find'), ch('Back into the hall.', ['North', 374], ['South', 68], ['East', 89]));
def(57, ch('A greed-crazed crush; the guards wade in.', ['Call to the guards and give yourself up', 199], ['Take your chances in the crush', [stDieS('the crush'), ch('You slip out of the square.', ['Over the temple grounds', 164], ['Down a narrow lane', 118])]]));
def(58, K('well58'), ch('Onward.', ['North', 349], ['Back south', 44]));
def(59, gold(10), to(255));
def(60, ch('An unattended rubbish cart near the East Gate.', ['Hide aboard the cart', 126], ['Approach the gate on foot', 301]));
def(61, st(-2, 'the toxic Slod-Kedbolm'), to(49));
def(62, ch('Guignol\u2019s camp.', ['Search the site', 271], ['Try to destroy the skeleton', 294], ['Leave the camp', 282]));
def(63, ch('A Mahogadon has you in its boughs.', ['Use the Sleeping Draught', 200, 'has:Vial of Sleeping Draught'], ['Fight', 357]));
def(64, ch('A locked metal casket.', ['Open it with the Black Key', 354, 'has:Black Key'], ['Open it with Metal Rot', [drop('Vial of Metal Rot'), to(354)], 'has:Vial of Metal Rot'], ['Leave it', 248]));
def(65, st(2, 'the stew'), ch('Uggamonggo wants your secrets.', ['Talk', 198], ['Keep quiet', 269]));
def(66, K('shopW'), iff('f:mktAfter', [ch('Leave the city.', ['The east side of the market', 82, '!seen:82'], ['By the South Gate', 272], ['By the nearer East Gate', 60])], [iff('seen:82', 321, 188)]));
def(67, ch('The clown wants 3 Gold Pieces for a ride.', ['Pay her', [gold(-3), to(77)], 'afford:3'], ['Refuse', 9]));
def(68, fight([foe('First Dark Elf', 7, 5), foe('Second Dark Elf', 8, 6)], {mode:'all', win:[ch('The library.', ['Search the library', 192], ['The north door', 374], ['The east door', 89], ['The west door', 56])]}));
def(69, luck(182, 234));
def(70, K('dropWeapon'), st(-2, 'the Slygore\u2019s acid'), ch('The Slygore rears to crush you.', ['Flee', 356], ['Rummage in your pack', 230]));
def(71, ch('A crossroads beneath the stairs.', ['North, back the way you came', 106], ['South', 114], ['East', 122], ['West', 144]));
def(72, ch('The four other Warriors are after you.', ['Hide in a rut in the path', 346], ['Put on your Chameleon Cloak and hug the rock-face', 324, 'has:Chameleon Cloak'], ['Leap the ravine', 2]));
def(73, K('final73'));
def(74, ch('You lock the jailer in and leave the jail.', ['By the South Gate', 272], ['By the nearer East Gate', 60]));
def(75, st(2, 'a few hours\u2019 sleep'), ch('A sunny dawn.', ['West to the road to Shattuck', 334], ['The southbound road to the Witchtooth Line', 386]));
def(76, flag('hermitLore'), lk(1, 'the hermit\u2019s knowledge'), to(44));
def(77, flag('circus'), ch('You ride with the clown.', ['Ask about the madness at Gornt', 116, '!seen:116'], ['Ask about the Circus of Dreams', 165, '!seen:165'], ['Ask about Karnstein', 130, '!seen:130'], ['Sit the ride out in silence', 39]));
def(78, ch('A metal ball rolls to your feet.', ['Pick up the sphere', 211], ['Down the manhole into the sewers', 375], ['Keep running up the street', 22]));
def(79, flag('legends'), iff('has:Chameleon Cloak', 127, 150));
def(80, ch('Guignol offers a hundred Gold Pieces to help him dig.', ['Accept', 385], ['Be on your way', 210]));
def(81, iff('has:Vial of Sleeping Draught', 244, 65));
def(82, K('shopE'), iff('f:mktAfter', [ch('Leave the city.', ['The west side of the market', 66, '!seen:66'], ['By the South Gate', 272], ['By the nearer East Gate', 60])], [iff('seen:66', 321, 188)]));
def(83, drop('Vial of Metal Rot'), SK(331, 305, 'Test your Skill: does the vial hit the iron band?'));
def(84, ch('Mandrakes everywhere in Gornt.', ['Keep on towards the South Gate', 184], ['Veer off to the nearest stretch of wall', 207]));
def(85, K('replica'));
def(86, K('bet86'));
def(87, ch('Grab one thing as you flee the burning lab.', ['A sword', [K('newWpn', {n:'Sword'})]], ['A pack holding 2 Provisions', [prov(2)]], ['A ceramic mongoose paperweight', [item('Mongoose paperweight')]], ['A lantern and one skin of oil', [item('Lantern'), item('Skin of oil')]]), st(2, 'a few hours\u2019 sleep'), ch('A sunny dawn.', ['West to the road to Shattuck', 334], ['South to the Witchtooth Line', 386]));
def(88, ch('A huge mound blocks the way.', ['Approach the screaming face', 378], ['Make for the copse to the right', 63], ['Retreat north-west to the road', 160]));
def(89, ch('An old man in cultist robes steps out.', ['Strike him', 156], ['Wait to see what he does', 15]));
def(90, K('spearGet'), st(6, 'the Horned God\u2019s gift'), iff('f:hust90', [unflag('hust90'), to(12)], 399));
def(91, end('dead', 'The Mandrakes give your place in the world to a pod.'));
def(92, luck([], [st(-3, 'the crossbow bolt')]), fight(foe('Highwayman', 7, 6), {win:274}));
def(93, ch('Uggamonggo wants your secrets.', ['Talk', 198], ['Keep quiet', 269]));
def(94, K('bet94'));
def(95, ch('Smegg offers his secret route.', ['Ask Smegg to take you south', 224], ['Go alone', 50]));
def(96, K('swRoll', {back:11}));
def(97, K('plate'), luck(323, 241));
def(98, K('sphere98'), ch('The Man-Orc.', ['Attack the Man-Orc', 132], ['Expose him for what he is', 310], ['Ignore him and go to the bar', 3]));
def(99, ch('The lady watches you eye the food.', ['Apologize and eat', 235], ['Talk to her instead', 173], ['Leave the tower for the streets', 23]));
def(100, SK(238, 203, 'Test your Skill: step over the edge'));
def(101, flag('blindTip'), to(159));
def(102, lk(2, 'surviving the ambush', {init:0}), ch('The southern exit of the Magyaar Pass.', ['South to Karnstein', 11], ['East in search of the hermit', 113]));
def(103, lk(1, 'a narrow escape'), to(39));
def(104, K('rapids104'), ch('A large cavemouth.', ['Enter the cave', 395], ['Pass it by and go on east', 80]));
def(105, ch('Hegmar\u2019s Sanctum.', ['The magician\u2019s desk', 147], ['Hide in the sarcophagus', 193], ['The crystal sphere', 312], ['Leave the sanctum', 216]));
def(106, ch('A crossroads.', ['North', 169], ['South', 114], ['East', 122], ['West', 144]));
def(107, iff('has:Fire-cracker', 347, 31));
def(108, iff('has:Rope and grapple', 168, [SK([SK(168, 117, 'Test your Skill again')], 117, 'Test your Skill: climb out of the quicksand (twice)')]));
def(109, fight(foe('Guignol', 7, 12), {win:185}));
def(110, prov(2), SK(78, 199, 'Test your Skill: the spilt mangoes'));
def(111, K('swRoll', {back:399}));
def(112, flag('numerology'), to(80));
def(113, flag('hermit'), ch('The Wizard\u2019s Well.', ['Drink from it', 194], ['Go on', 349]));
def(114, ch('A crossroads.', ['North', 106], ['South', 187], ['East', 232], ['West', 144]));
def(115, luck(222, 140));
def(116, ch('Would you join the Circus of Dreams?', ['Yes', 148], ['No', 103]));
def(117, end('dead', 'The quicksand closes over you.'));
def(118, ch('Ranters\u2019 Corner.', ['The earnest young lady', 289], ['The ragged old man', 219], ['The man in black', 137]));
def(119, st(-2, 'a stray arrow'), ch('The Orcs of the Big Boulder attack.', ['Offer them your services', 377], ['Slip away south', 282]));
def(120, flag('narburyPeace'), iff('has:Green Leaf Brooch', [], [item('Green Leaf Brooch')]), ch('Onward.', ['East to the Main Trade Route', 267], ['Across country to rejoin it further south', 47]));
def(121, flag('khorn'), to(19));
def(122, ch('A crossroads.', ['North', 169], ['South', 114], ['East', 232], ['West', 253]));
def(123, ch('The jailer laughs at your act.', ['Pour Metal Rot on the lock', 7, 'has:Vial of Metal Rot'], ['Insult the jailer', 26], ['Give up and wait for the dungeon-wagon', 208]));
def(124, ch('A junction.', ['Left', 296, '!f:no296'], ['Right', 217], ['Straight on', 139], ['Back out of the caves', 80]));
def(125, drop('Fire-cracker'), fight(foe('Kauderwelsch Monster', 8, 14), {win:87}));
def(126, iff('prov>=1', prov(-2)), flag('cart'), to(301));
def(127, ch('The secret door is closing.', ['Hurry through it', [flag('no68'), to(295)]], ['The north door', [flag('no68'), to(374)]], ['The east door', [flag('no68'), to(89)]], ['The west door', [flag('no68'), to(56)]]));
def(128, ch('The highwayman stands mindless.', ['Drink at the Wizard\u2019s Well', 58], ['North in search of the hermit', 349], ['Back south', 44]));
def(129, ch('The woman begs you to stay your hand.', ['Do as she asks', 158], ['Press the attack', [fight(foe('Assailant', 6, 8), {win:31})]]));
def(130, ch('Join the circus for good?', ['Yes', 148], ['No', 103]));
def(131, end('dead', 'You fall into the crevice.'));
def(132, st(-2, 'the landlord\u2019s cosh'), K('looted'), ch('Miles back east on the road.', ['East to the Main Trade Route', 267], ['Across country to rejoin it further south', 47]));
def(133, end('dead', 'Voivod cuts you down.'));
def(134, luck(277, 166));
def(135, iff('has:Green Leaf Brooch', 19, [ch('Jack-in-the-Green offers you a task.', ['Accept his task', 121], ['Refuse', 19])]));
def(136, st(-3, 'the stretch rack'), ch('They do not believe you.', ['Tell them the truth', 256], ['Claim to be a military spy', 363]));
def(137, ch('The man in black calls for war.', ['Argue with him', 205], ['Silence him with your fists', 149]));
def(138, to(77));
def(139, iff('seen:308', [ch('Back at the junction.', ['Left', 217], ['Right', 296, '!f:no296'], ['Straight on, out of the caves', 80])], 308));
def(140, st(-1, 'being thrown out'), K('betLost'), to(30));
def(141, ch('Dr Kauderwelsch\u2019s tower is locked.', ['Ring the bell', 281], ['Head into town', 212]));
def(142, K('dropWeapon'), ch('The Haggwort set a plate of sludge before you.', ['Eat it', 61], ['Refuse', 359]));
def(143, to(199));
def(144, st(-1, 'a strange fire'), ch('A crossroads.', ['North', 106], ['South', 187], ['East', 122], ['West', 253]));
def(145, ch('Five Shadow Warriors ride down on you in the Magyaar Pass.', ['Stand and fight', 190], ['Flee', 28]));
def(146, st(-3, 'the stretch rack'), ch('Uggamonggo loses patience.', ['Talk', 198], ['Keep quiet', 269]));
def(147, flag('hegmar'), ch('Hegmar\u2019s Warning.', ['Examine the sarcophagus', 193, '!seen:193'], ['The crystal sphere', 312, '!seen:312'], ['Leave the building', 216]));
def(148, st(-2, 'a twisted ankle'), ch('The circus folk come after you.', ['Throw down the Calthrops', [drop('Calthrops'), to(9)], 'has:Calthrops'], ['Run for it', 91]));
def(149, ch('A brawl breaks out.', ['Help the guards', 181], ['Slip away to the East Gate', 301]));
def(150, flag('no68'), ch('Back in the hall.', ['North', 374], ['East', 89], ['West', 56]));
def(151, K('betLost'), K('offer151'));
def(152, K('behemoth'));
def(153, K('bricks'), ch('Wulf frees you from the rubble.', ['Go with Wulf', 25], ['Settle the score with the witch', 142]));
def(154, st(-3, 'the Slygore\u2019s pus'), SK(250, 365, 'Test your Skill: leap aside'));
def(155, ch('A Copper Key.', ['Take it', [item('Copper Key')]], ['Leave it', []]), flag('no296'), ch('Back at the junction.', ['Left', 139], ['Right, out of the caves', 80], ['Straight ahead', 217]));
def(156, ch('The old man vanishes.', ['The south door', 68, '!f:no68'], ['The north door', 374], ['The west door', 56]));
def(157, ch('The pod is beyond your blows.', ['Touch the mesh of veins', 371], ['Go back and choose again', 255]));
def(158, flag('korin'), iff('has:Mirror', 362, 174));
def(159, K('swRoll', {back:[ch('Leave Shattuck before the others come.', ['East over the bridge', 334], ['The little-used path south-west through the mountains', 48])]}));
def(160, ch('A fork in the road.', ['Keep going west', 96], ['The branch south-east', 135]));
def(161, ch('Urtha is beyond undeath.', ['Attack her', 305], ['Throw Metal Rot at her iron band', 83, 'has:Vial of Metal Rot'], ['Try to escape', 221]));
def(162, K('betLost'), ch('One last game: a 2 or higher wins.', ['Accept', 13], ['Leave', 30]));
def(163, luck(176, 35));
def(164, ch('A gate with two handles, the sun and the moon.', ['Turn the handle in the sun', 254], ['Turn the handle in the moon', 264]));
def(165, ch('Join the circus for good?', ['Yes', 148], ['No', 103]));
def(166, st(-1, 'the chamber pot'), lk(-1, 'the mishap'), ch('The old lady screams for the guards.', ['Through the door to the back', 328], ['Up the rickety stairs', 292]));
def(167, K('kal167'));
def(168, ch('Free of the mire.', ['Make for Hustings', 367], ['The strange tower', 142], ['On across the moors', 69]));
def(169, st(-1, 'a strange fire'), ch('A crossroads.', ['North', 106], ['South', 266], ['East', 122], ['West', 144]));
def(170, drop('Skin of oil'), st(-3, 'the Slygore\u2019s pus'), to(180));
def(171, K('voivodSpear'));
def(172, fight(foe('Nightmare Master', 9, 9), {onWound:'nmLuck', win:361, note:'Each Attack Round you lose costs you 1 Luck'}));
def(173, fight(foe('Kauderwelsch Monster', 8, 14), {win:87}));
def(174, ch('Ennian calls for help.', ['Attack the Burgomeister', 252], ['Run after the woman', 84], ['Go with Ennian', 31]));
def(175, K('betLost'), to(30));
def(176, ch('A mine shaft lit at the bottom.', ['Climb down with your rope and grapple', 383, 'has:Rope and grapple'], ['Go on over the mountains', 282]));
def(177, ch('Something to give the highwayman?', ['Give him the Chameleon Cloak', 220, 'has:Chameleon Cloak'], ['Give him the Orb of Mind-snaring', 128, 'has:Orb of Mind-snaring'], ['Offer gold', 373], ['Attack him', 92]));
def(178, luck(64, 342));
def(179, iff('has:Mirror', 268, 255));
def(180, ch('A ladder up to the street; the Slygore rears behind you.', ['Climb out of the sewer', 18], ['Turn and fight the creature', 365]));
def(181, fight(foe('Agitator', 8, 7), {win:370}));
def(182, ch('You leave the moors.', ['To the town', 367], ['The mysterious tower', 142]));
def(183, K('sw183'));
def(184, ch('A Mandrake guards the South Gate.', ['Bind him with your manacles', 319, 'has:Manacles'], ['Fight him', 55]));
def(185, iff('has:Rope and grapple', [SK(329, 152, 'Test your Skill: snare the Behemoth')], 152));
def(186, ch('Kauderwelsch raises her scalpel; you free one arm.', ['Reach for your weapon', 242, 'armed'], ['A mirror', 318, 'has:Mirror'], ['A Fire-cracker', 125, 'has:Fire-cracker'], ['You have none of these', [end('dead', 'Your brain goes to Doktor Kauderwelsch\u2019s monster.')], ['!armed', '!has:Mirror', '!has:Fire-cracker']]));
def(187, st(-2, 'a strange fire'), ch('A crossroads.', ['North', 106], ['South', 114], ['East', 232], ['West', 253]));
def(188, iff('seen:86', 321, [ch('On through the market.', ['Heading east', 82, '!seen:82'], ['Heading west', 66, '!seen:66'])]));
def(189, ch('Voivod raises his hammer to the Iron Bell.', ['Throw Metal Rot at the bell', 263, 'has:Vial of Metal Rot'], ['Leap to knock him from the bell', 348, '!has:Vial of Metal Rot'], ['Neither', 364]));
def(190, st(-4, 'the riders\u2019 blades'), ch('On the ground before the riders.', ['Play dead', 306], ['Rise and fight again', 346], ['Get up and flee', 28]));
def(191, st(-1, 'the fall'), iff('has:Rope and grapple', 124, 336));
def(192, ch('Two books the cultists were reading.', ['The Numeris Astrakkaans', 366], ['The Ur-Mythalia', 79]));
def(193, st(-1, 'the sarcophagus blades'), sk(-1, 'the sarcophagus blades'), ch('Where now?', ['The crystal orb', 312, '!seen:312'], ['Hegmar\u2019s desk', 147, '!seen:147'], ['Leave', 216]));
def(194, ch('A highwayman with a crossbow.', ['Attack him', 92], ['Offer gold', 373], ['Look in your pack for something else', 177]));
def(195, drop('Vial of Sleeping Draught'), to(120));
def(196, ch('A high locked door blocks the path.', ['Try to jump it', 52], ['Go back and face the guards', 20]));
def(197, item('Ring of Destiny'), flag('destiny'), st(2, 'a night\u2019s rest'), ch('Shattuck: find the man of numbers.', ['The stores', 391], ['The taverns', 209], ['The town square', 27]));
def(198, ch('What will you tell Uggamonggo?', ['The truth: a mercenary bound for Karnstein', 256], ['A spy for the king of Gallantaria', 363], ['Just a simple adventurer', 136]));
def(199, K('dropWeapon'), ch('In a cage in the jail.', ['Pour Metal Rot on the lock', 7, 'has:Vial of Metal Rot'], ['Insult the jailer', 26], ['Trick the jailer', 38], ['Wait for the dungeon-wagon', 208]));
def(200, drop('Vial of Sleeping Draught'), ch('Out of the copse.', ['South across open country to Hustings', 135], ['Back to the road', 160]));
def(201, ch('Urtha shows the old wound of the stake.', ['Throw Metal Rot at her iron band', 83, 'has:Vial of Metal Rot'], ['Attack her', 305], ['Flee', 221]));
def(202, ch('No way across the chasm here.', ['Enter the dark passage to the left', 283], ['Go back towards the cultists', 297]));
def(203, stDieS('the fall'), ch('An old man offers to hide you for a Gold Piece.', ['Accept his sanctuary', 344], ['Head for the busy square', 225]));
def(204, lk(1, 'a narrow escape'), to(255));
def(205, fight([foe('First Agitator', 7, 4), foe('Second Agitator', 8, 7), foe('Third Agitator', 6, 6), foe('Fourth Agitator', 5, 5)], {win:370}));
def(206, fight(foe('Mountain Ogre', 9, 11), {win:[ch('A pitch-black tunnel into the mountains.', ['Enter with your lantern', [drop('Skin of oil'), to(240)], ['has:Lantern', 'has:Skin of oil']], ['Enter without a light', 369], ['Go back out to the Orcs', 35])]}));
def(207, iff('has:Rope and grapple', 300, 184));
def(208, end('fail', 'Chained in the city dungeon, you will never reach Karnstein.'));
def(209, ch('Provisions for sale at 2 Gold Pieces a meal.', ['Buy a meal', [gold(-2), prov(1), to(209)], 'afford:2'], ['Ask in the stores', 391], ['Ask in the square', 27]));
def(210, K('stam4', {y:29, n:385}));
def(211, luck([], [K('sphere98')]), ch('Where now?', ['Down the manhole', 375], ['Along the street', 22]));
def(212, ch('A Shadow Warrior springs at you.', ['Stand and fight', 311], ['Run back to the tower', 141]));
def(213, ch('The Haggwort close on Wulf.', ['Flee', 25], ['Go after the witch', 142], ['Try to save Wulf', 285]));
def(214, SK(77, 67, 'Test your Skill: keep the juggling balls up'));
def(215, K('hunt215'));
def(216, ch('A cul-de-sac by the temple grounds.', ['Into the temple grounds', 164], ['The alley towards the East Gate', 196]));
def(217, ch('A dungeon door; hissing behind it.', ['Open the door', 368], ['Back to the junction: left, out of the caves', 80], ['Right', 139], ['Straight on', 296, '!f:no296']));
def(218, K('keep5'), luck(350, 119));
def(219, ch('Zekareh the beggar-prophet.', ['The young woman', 289, '!seen:289'], ['The man in black', 137, '!seen:137']));
def(220, drop('Chameleon Cloak'), ch('You leave the Wizard\u2019s Well.', ['North in search of the hermit', 349], ['Back south', 44]));
def(221, ch('Leap from the window?', ['Risk combat instead', 305], ['Leap', [luck([SK([st(-2, 'the fall'), to(25)], [end('dead', 'You fall to your death.')], 'Test your Skill too')], [end('dead', 'You fall to your death.')])]]));
def(222, K('cheat222'), to(30));
def(223, K('banish'));
def(224, ch('Smegg will lower you down his pit.', ['Go Smegg\u2019s way', 313], ['Think again', 50]));
def(225, K('throwGold'));
def(226, ch('Cumbleside is a maze of traps.', ['Head south', 75], ['Back to the tower', 141]));
def(227, st(2, 'some sleep'), flag('balrog'), ch('The Burning Balrog Inn: veterans and a Man-Orc.', ['Go to the bar', 3], ['Ask the veterans about the Man-Orc', 287], ['Attack the assassin', 265]));
def(228, to(255));
def(229, end('fail', 'Voivod has raised his army: all is lost.'));
def(230, ch('Something against the Slygore?', ['A Fire-cracker', [drop('Fire-cracker'), to(317)], 'has:Fire-cracker'], ['A skin of oil', 170, 'has:Skin of oil'], ['Flee', 356, ['!has:Fire-cracker', '!has:Skin of oil']]));
def(231, ch('A hand pulls you into an alley.', ['Do as the woman says', 158], ['Strike out at her', 129]));
def(232, st(-3, 'a strange fire'), ch('A crossroads.', ['North', 169], ['South', 187], ['East', 122], ['West', 144]));
def(233, K('stripped'), to(145));
def(234, st(-2, 'the Darklight'), K('lose2'), ch('Off the moors.', ['To the town', 367], ['The strange tower', 142]));
def(235, to(186));
def(236, fight(foe('Bransell', 6, 9), {win:[gold(4), to(118)]}));
def(237, iff('has:Mirror', 322, [luck(21, 34)]));
def(238, st(-1, 'landing on the horse'), to(145));
def(239, ch('Fire is the Mandrakes\u2019 weakness.', ['Attack them', 17], ['Flee in the confusion', 104]));
def(240, ch('Smegg, Guardian of the Gate.', ['Stay where you are', 95], ['Attack him', 50]));
def(241, st(-3, 'the machete'), ch('Wulf kills the Haggwort who threw it.', ['Rush to the barricade', 298], ['Confront the witch', 142], ['Flee from Hustings', 25]));
def(242, fight(foe('Kauderwelsch Monster', 8, 14), {youPhase:{rounds:5, mod:-1}, win:87, note:'For the first five rounds you are still unbuckling the straps: \u22121 to your Attack Strength'}));
def(243, gold(1), SK([ch('You dodge the net.', ['Run up the street', 360], ['Further down the alley', 262])], 199, 'Test your Skill: dodge the guards\u2019 net'));
def(244, drop('Vial of Sleeping Draught'), lk(1, 'clever planning'), ch('The sleeping Orcs\u2019 things.', ['Take the sword', [K('newWpn', {n:'Sword'})]], ['Leave it', []]), prov(2), luck(350, 119));
def(245, K('sw245'));
def(246, K('ropes246'));
def(247, SK(88, 378, 'Test your Skill: keep your footing'));
def(248, ch('The Shadow Warriors ride across the fields.', ['Stay inside', 111], ['Make a run for it', 37]));
def(249, fight(foe('Voivod', 10, 10), {onWound:'voivodFeed', win:303, note:'Every point of Stamina you lose is added to Voivod\u2019s', noSpear:true}));
def(250, luck(180, 365));
def(251, ch('Urtha bids you name your challenge.', ['Put her to the stake', 201], ['Tell her to free the Haggwort', 331], ['Decapitation', 161]));
def(252, fight(foe('Ennian', 9, 7), {rounds:5, after:107, win:84}));
def(253, ch('A crossroads.', ['North', 266], ['South', 291], ['East', 232], ['West', 144]));
def(254, st(-2, 'a mystic force'), ch('The Arch-druid\u2019s riddle: the equinox or the solstice?', ['The equinox', 380], ['The solstice', 332]));
def(255, ch('Investigate the circus while they meet.', ['The clown\u2019s wagon', 333, '!seen:333'], ['The big top', 179, '!seen:179'], ['The Hall of Dreams wagon', 387, '!seen:387'], ['Listen at the campfire', 302, '!seen:302'], ['Rush all nine in a surprise attack', 45]));
def(256, gold(5), ch('The Big Boulder Orcs attack.', ['Slip away in the confusion', 218], ['Stand with Uggamonggo', 42]));
def(257, end('dead', 'Your mind is lost in the Orb for ever.'));
def(258, ch('A voice behind the door: find the Copper Key.', ['Straight on', 296, '!f:no296'], ['Right', 139], ['Left, out of the caves', 80]));
def(259, K('sw259'));
def(260, ch('Past the Haggwort on the road.', ['To the town', 367], ['Towards the strange tower', 142]));
def(261, ch('More cultists on your side of the chasm.', ['Left', 32], ['Right', 278]));
def(262, ch('A dead end; a city guard comes.', ['Down the manhole into the sewers', 375], ['Face the guard', 46]));
def(263, drop('Vial of Metal Rot'), to(73));
def(264, ch('A narrow street behind the temple.', ['Left', 301], ['Right', 118]));
def(265, ch('The veterans stand in your way.', ['Press the attack', 132], ['Back down and ask about the Man-Orc', 287], ['Buy yourself a drink', 3]));
def(266, end('dead', 'You never wake from the Nightmare Master\u2019s dream.'));
def(267, iff('has:Green Leaf Brooch', 90, 399));
def(268, ch('Mind-control messages cover the tent.', ['Set the tent ablaze', 239], ['Go back and choose again', 255]));
def(269, st(-2, 'the stretch rack'), ch('Uggamonggo waits.', ['Talk', 198], ['Keep quiet', 146]));
def(270, ch('What are you doing here?', ['Hiding from Woad\u2019s men', 396], ['A city hygiene inspector', 236]));
def(271, ch('A sword in one of the tents.', ['Take it', [K('newWpn', {n:'Sword'})]], ['Leave it', []]), K('stam4', {y:[ch('You keep your head.', ['Leave the dig', 282], ['Destroy the skeleton', 294])], n:385}));
def(272, fight(foe('Man-Orc Assassin', 8, 8), {win:[K('ifHurt', {y:4, n:40})]}));
def(273, iff('has:Rope and grapple', 355, 202));
def(274, gold(2), prov(1), ch('Onward.', ['Drink from the Wizard\u2019s Well', 58], ['North in search of the hermit', 349], ['Back south', 44]));
def(275, drop('Orb of Mind-snaring'), ch('The Haggwort device.', ['Attack the Haggwort', 379], ['Wait to see what it does', 153], ['Find the witch', 142], ['Leave the town', 25]));
def(276, iff('has:Mirror', 322, [luck(21, 34)]));
def(277, ch('The old granny screams for the guards.', ['Through the door to the back', 328], ['Up the narrow stairs', 292]));
def(278, fight(foe('Dark Elf Cultist', 7, 10), {win:316}));
def(279, st(-2, 'a blade in your leg'), to(102));
def(280, st(-4, 'cutting off your hand'), sk(-1, 'the lost hand', {init:1}), fight(foe('Possessed Hand', 5, 2), {win:255}));
def(281, ch('A young woman lays out wine and roast meats.', ['Tuck into the meal', 235], ['Learn more about your host first', 99]));
def(282, K('karn282'));
def(283, K('cult283'));
def(284, fight(foe('Smiling Woman', 7, 9), {win:376}));
def(285, lk(1, 'your bravery'), ch('The Haggwort device shakes the town apart.', ['Attack the six Haggwort', 379], ['Wait and see', 153], ['Roll the Orb of Mind-snaring among them', 275, 'has:Orb of Mind-snaring'], ['Deal with the witch', 142], ['Flee Hustings', 25]));
def(286, fight([foe('Bartolph', 6, 7), foe('First Thug', 7, 6), foe('Second Thug', 5, 7)], {mode:'all', win:[ch('The fight is over.', ['Search the bodies', 243], ['Run up the street', 360], ['Rush on down the alley', 262])]}));
def(287, ch('The Man-Orc tosses you a black sphere.', ['Catch it', 98], ['Let it fall', 326]));
def(288, K('stripArms'), flag('orcCaptive'), ch('A chore at the Orcs\u2019 camp.', ['Clean their boots', 93], ['Help make the evening meal', 81]));
def(289, ch('A fireball arcs down at the woman.', ['Shield her with your body', 341], ['Stand well back', 6]));
def(290, K('crom290'));
def(291, ch('A crossroads.', ['North', 169], ['South', 114], ['East', 304], ['West', 266]));
def(292, ch('A guard follows you on to the roof.', ['Fight him', 392], ['Jump down on to the horse', 100]));
def(293, ch('Two things in the wagon.', ['The safe', 59], ['The book on the clown\u2019s desk', 325]));
def(294, K('stam4', {y:329, n:385}));
def(295, ch('A sleeping Kalundai guards the stair; a ring lies on the floor.', ['Manacle two of its arms together', 167, 'has:Manacles'], ['Manacle its ankles together', 337, 'has:Manacles'], ['You have no manacles', 307, '!has:Manacles']));
def(296, ch('A dozen snakes hiss round the corner.', ['Go on round the corner', 352], ['Back to the junction: left', 139], ['Right, out of the caves', 80], ['Straight ahead', 217]));
def(297, end('dead', 'The cultists drag you to their altar.'));
def(298, fight(foe('Haggwort', 9, 5), {win:213}));
def(299, ch('Woad\u2019s terms: all your gold and gear but your weapon.', ['Accept', 233], ['Surrender to the law', 199], ['Turn and flee', 338]));
def(300, flag('leaflet'), ch('A fork in the road at sunrise.', ['Stay on the Main Trade Route', 267], ['Head south-west', 227]));
def(301, K('eastGate'));
def(302, luck(228, 315));
def(303, end('fail', 'Death cannot be killed: the Undead close in.'));
def(304, ch('A crossroads.', ['North', 172], ['South', 187], ['East', 266], ['West', 144]));
def(305, end('dead', 'Urtha makes you her vampiric servant.'));
def(306, luck(279, 346));
def(307, K('kal307'));
def(308, ch('Seven statues; antidote enough for one.', ['Give it to the old man', 237], ['Give it to the young man', 276]));
def(309, fight(foe('Dark Elf Cultist', 7, 8), {win:[ch('Back to the ropes?', ['Cut the ropes again', 261], ['Leave them and flee', 327])]}));
def(310, iff('has:Vial of Sleeping Draught', 195, [SK(120, 132, 'Test your Skill: snatch the amulet')]));
def(311, K('swRoll', {back:[ch('Out of Cumbleside.', ['Back to the tower', 141], ['Search further in the town', 340], ['The southbound road', 75])]}));
def(312, luck(10, 257));
def(313, end('dead', 'Smegg cuts the rope.'));
def(314, lk(-1, 'tragedy'), to(44));
def(315, iff('has:Calthrops', [drop('Calthrops'), to(104)], 91));
def(316, to(282));
def(317, flag('mktAfter'), ch('Out of the sewers; Woad\u2019s men have gone.', ['The east side of the market', 82, '!seen:82'], ['The west side of the market', 66, '!seen:66'], ['Leave by the South Gate', 272], ['Leave by the nearer East Gate', 60]));
def(318, lk(1, 'quick thinking'), to(87));
def(319, drop('Manacles'), to(300));
def(320, item('Ring of Rabbam'), K('dropManacles'), ch('A fork in the dark corridor.', ['Left', 283], ['Right', 273]));
def(321, ch('Quinsberry Woad serves you a Bill of Taxes.', ['Plead poverty and be arrested', 199], ['Try to bribe Woad', 299], ['Run for it', 338]));
def(322, ch('The Gorgon is stone.', ['Back to the junction: left', 217], ['Right', 296, '!f:no296'], ['Straight on, out of the caves', 80]));
def(323, ch('The machete flies over your head.', ['Rush to the barricade', 298], ['Search for the witch', 142], ['Leave the town', 25]));
def(324, to(102));
def(325, flag('journal'), to(255));
def(326, ch('The sphere springs open on the floor.', ['Attack the Man-Orc', 132], ['Expose him for what he is', 310], ['Go to the bar', 3]));
def(327, K('arrows327'), ch('More cultists come.', ['Left', 32], ['Right', 278]));
def(328, to(22));
def(329, lk(1, 'your great achievement'), to(282));
def(330, fight(foe('Hammicus', 5, 7), {rounds:1, after:[ch('After one round of combat.', ['Let him open the door', 314], ['Still stop him', 76])], win:76}));
def(331, item('Iron Band'), flag('urthaDone'), to(25));
def(332, item('Green Leaf Brooch'), ch('A narrow street behind the temple.', ['Left', 301], ['Right', 118]));
def(333, luck(293, 345));
def(334, ch('Orcs close in on your hollow.', ['Hide in the dark cave', 206], ['Try to outrun them', 35], ['Sneak through their ranks in the Chameleon Cloak', 163, 'has:Chameleon Cloak']));
def(335, K('swDone'));
def(336, end('dead', 'The Gorgon finds you in the pit.'));
def(337, to(320));
def(338, ch('A junction.', ['Left', 351], ['Right', 384], ['Straight ahead', 134]));
def(339, ch('Wulf, your old comrade.', ['Go over to Villgran', 97], ['To the barricade with Wulf', 298], ['Cut off the evil at the witch\u2019s tower', 142]));
def(340, ch('A fair maiden urges you to the tower.', ['Follow her', 372], ['Search further', 23]));
def(341, end('dead', 'You are turned into a frog.'));
def(342, st(-3, 'the door'), ch('A locked metal casket.', ['Open it with the Black Key', 354, 'has:Black Key'], ['Open it with Metal Rot', [drop('Vial of Metal Rot'), to(354)], 'has:Vial of Metal Rot'], ['Leave it', 248]));
def(343, ch('The ropes of the bridge.', ['Cut them', 246], ['Keep running', 327]));
def(344, to(199));
def(345, st(-1, 'the boxing glove'), ch('Two things in the wagon.', ['The safe', 59], ['The book on the desk', 325]));
def(346, end('dead', 'The Shadow Warriors cut you down.'));
def(347, drop('Fire-cracker'), to(84));
def(348, SK(263, 133, 'Test your Skill: kick Voivod away from the bell'));
def(349, st(2, 'a hot meal'), flag('hermit'), ch('Hammicus\u2019s dead son is at the door.', ['Stop the hermit', 330], ['Let him unbar the door', 314]));
def(350, ch('The Orcs of the Big Boulder attack your captors.', ['Offer them your services', 377], ['Flee south', 282]));
def(351, iff('has:Loaded Die', 286, 360));
def(352, ch('A room full of strewn belongings; the hissing grows.', ['Search through it', 155], ['Back to the junction: left', 139], ['Right, out of the caves', 80], ['Straight ahead', 217]));
def(353, ch('The earth-shaker cannot be stopped.', ['Flee with Wulf', 25], ['Go after the witch', 142]));
def(354, item('Murder Sphere'), ch('The Shadow Warriors are coming.', ['Hide in the cave', 111], ['Make a run for it', 37]));
def(355, drop('Rope and grapple'), ch('Across the chasm.', ['Left', 32], ['Right', 278]));
def(356, luck(180, 154));
def(357, K('maho357'));
def(358, ch('The clown: you must earn your passage.', ['Show her Bartolph\u2019s die', 138, 'has:Loaded Die'], ['Ask for a chance to prove your worth', 214], ['Go on alone, on foot', 9]));
def(359, to(49));
def(360, ch('A magician\u2019s shop round the corner.', ['Enter it', 105], ['Pass it by', 216]));
def(361, st(3, 'waking'), ch('A hallway with four doors in the cultists\u2019 temple.', ['The north door', 374], ['The south door, after the two cultists', 68, '!f:no68'], ['The east door', 89], ['The west door', 56]));
def(362, flag('korin'), ch('The Burgomeister is a Mandrake.', ['Follow Korin', 84], ['Attack the Burgomeister', 252]));
def(363, end('dead', 'The Orcs kill you as a spy.'));
def(364, K('undead364'), to(73));
def(365, end('dead', 'The Slygore drops on you.'));
def(366, flag('numerology'), iff('has:Chameleon Cloak', 127, 150));
def(367, ch('Hustings readies for war.', ['Flee south in the confusion', 25], ['Offer your services to the warrior', 339], ['Slip away to the tower on the pinnacle', 142]));
def(368, ch('The door is locked.', ['Use the Copper Key', 112, 'has:Copper Key'], ['Pour Metal Rot into the lock', [drop('Vial of Metal Rot'), to(112)], 'has:Vial of Metal Rot'], ['You have neither', 258, ['!has:Copper Key', '!has:Vial of Metal Rot']]));
def(369, end('dead', 'Lost in the dark tunnels without a light.'));
def(370, lk(1, 'the marshal\u2019s reward'), item('Scroll of Civic Pardon'), ch('Leave the city.', ['By the South Gate', 272], ['By the nearer East Gate', 60]));
def(371, ch('The veins crawl up your hand.', ['Cut off your hand', 280, 'armed'], ['Wait and see', 85]));
def(372, to(186));
def(373, K('pay373'));
def(374, ch('The gong sounds; the chamber goes dark.', ['Slip down the staircase', 295], ['Stay where you are', 297]));
def(375, ch('A Slygore rises from the sewage.', ['Attack it', 70], ['Look in your pack for something', 230], ['Flee', 356]));
def(376, to(231));
def(377, end('dead', 'Orc arrows rain down on you.'));
def(378, st(-2, 'the fall'), ch('Four Crombane come for you.', ['Stand and fight', 290], ['Flee', 14]));
def(379, K('hag379'));
def(380, end('dead', 'The Geomancers\u2019 blades close.'));
def(381, ch('A junction.', ['Left', 296, '!f:no296'], ['Right', 217], ['Straight ahead', 139], ['Back out of the caves', 80]));
def(382, flag('kwordN'), to(398));
def(383, drop('Rope and grapple'), ch('A crossroads of glowing passages.', ['North', 106], ['South', 114], ['East', 122], ['West', 144]));
def(384, ch('A courtyard of market stalls.', ['Tip over the stalls', 110], ['Keep running', 78], ['Give yourself up', 199]));
def(385, ch('The skeleton\u2019s hands move.', ['Bind its hands with manacles', [drop('Manacles'), flag('manacled'), iff('seen:109|seen:29', 185, 109)], 'has:Manacles'], ['Go on', [iff('seen:29|seen:109', 185, 109)]]));
def(386, ch('A pitch-black cavemouth into the Line.', ['Enter with your lantern', [drop('Skin of oil'), to(240)], ['has:Lantern', 'has:Skin of oil']], ['Enter without a light', 369], ['Back to the Shattuck road', 334]));
def(387, iff('f:hegmar', 204, [ch('A pod in a stone chamber reaches for you.', ['Touch the mesh of veins', 371], ['Attack the creature', 157], ['Leave', 255])]));
def(388, K('hunt388'));
def(389, ch('The square goes mad for your coins.', ['Over the temple grounds', 164], ['Down a narrow lane', 118]));
def(390, fight(foe('Haggwort', 10, 4), {win:5}));
def(391, K('shop391'), ch('No news of the man of numbers.', ['The taverns', 209, '!seen:209'], ['The town square', 27]));
def(392, K('guard392'));
def(393, ch('Cumbleside: a lone tower with a lit window.', ['Stop at the tower', 141], ['Press on into town', 212]));
def(394, K('sw394'));
def(395, luck(381, 191));
def(396, flag('mktAfter'), ch('Woad\u2019s men are nowhere to be seen.', ['The east side of the market', 82, '!seen:82'], ['The west side of the market', 66, '!seen:66'], ['Leave by the South Gate', 272], ['Leave by the nearer East Gate', 60]));
def(397, flag('hust90'), to(90));
def(398, ch('Gornt: a woman drags her husband back inside.', ['Stop their fight', 284], ['Leave them and make for the town centre', 231]));
def(399, ch('The Circus of Dreams is about to move on.', ['Ask for a lift', 358], ['Keep your distance and walk', 9]));
def(400, end('win', 'Voivod is human once more; the Shadow Warriors are scattered.'));
const PG0 = 26, PGN = 255;
const PG = [0, 28, 28, 30, 30, 30, 32, 32, 32, 32, 34, 34, 36, 36, 36, 36, 38, 40, 40, 40, 42, 42, 42, 42, 44, 44, 44, 44, 46, 46, 46, 48, 48, 48, 48, 50, 50, 50, 50, 52, 52, 52, 54, 54, 54, 54, 54, 54, 56, 56, 58, 58, 58, 58, 58, 58, 60, 60, 60, 60, 60, 62, 62, 64, 64, 66, 66, 68, 68, 68, 68, 68, 70, 70, 70, 70, 70, 72, 72, 74, 76, 78, 78, 78, 78, 80, 80, 82, 82, 82, 84, 86, 86, 86, 86, 86, 88, 88, 88, 88, 88, 88, 90, 90, 90, 92, 92, 92, 94, 94, 94, 94, 94, 96, 96, 96, 96, 96, 98, 98, 100, 100, 100, 100, 100, 102, 102, 102, 102, 104, 104, 104, 104, 106, 106, 106, 106, 106, 108, 108, 108, 110, 110, 110, 110, 112, 114, 114, 114, 114, 116, 116, 116, 118, 118, 118, 118, 118, 120, 120, 122, 122, 122, 122, 122, 124, 124, 124, 126, 126, 126, 126, 128, 128, 130, 130, 130, 130, 132, 132, 132, 132, 132, 134, 134, 134, 136, 136, 138, 138, 138, 138, 138, 138, 140, 140, 140, 140, 142, 142, 142, 144, 144, 144, 146, 146, 146, 146, 148, 148, 148, 148, 148, 150, 150, 152, 152, 152, 152, 152, 154, 154, 154, 154, 156, 156, 156, 158, 158, 160, 160, 160, 160, 162, 162, 162, 164, 164, 164, 164, 166, 166, 168, 168, 168, 168, 170, 170, 170, 170, 172, 172, 172, 172, 174, 176, 176, 176, 176, 176, 178, 178, 178, 178, 178, 178, 178, 180, 180, 180, 182, 182, 182, 182, 184, 184, 184, 184, 186, 186, 186, 186, 186, 188, 190, 190, 190, 192, 192, 192, 194, 194, 194, 194, 194, 196, 196, 198, 198, 198, 198, 200, 200, 200, 200, 200, 200, 202, 202, 204, 204, 204, 206, 206, 206, 206, 206, 208, 208, 208, 208, 210, 210, 212, 212, 212, 214, 214, 214, 214, 214, 214, 216, 216, 216, 218, 218, 218, 220, 220, 220, 220, 222, 222, 222, 222, 222, 222, 222, 224, 226, 226, 226, 226, 228, 228, 228, 228, 230, 230, 230, 230, 232, 232, 234, 234, 234, 234, 234, 234, 236, 236, 236, 236, 236, 238, 240, 240, 240, 240, 242, 242, 242, 242, 242, 242, 242, 244, 246, 246, 246, 246, 248, 248, 248, 250, 250, 250, 252, 252, 254];
const PE = [0, 28, 30, 30, 30, 32, 32, 32, 32, 34, 34, 36, 36, 36, 36, 38, 38, 40, 40, 42, 42, 42, 42, 44, 44, 44, 44, 44, 46, 46, 46, 48, 48, 48, 50, 50, 50, 50, 52, 52, 52, 54, 54, 54, 54, 54, 54, 56, 56, 58, 58, 58, 58, 58, 58, 58, 60, 60, 60, 60, 62, 62, 64, 64, 64, 66, 68, 68, 68, 68, 68, 68, 70, 70, 70, 70, 72, 72, 74, 76, 76, 78, 78, 78, 80, 80, 82, 82, 82, 84, 84, 86, 86, 86, 86, 86, 88, 88, 88, 88, 88, 90, 90, 90, 92, 92, 92, 94, 94, 94, 94, 94, 96, 96, 96, 96, 96, 98, 98, 100, 100, 100, 100, 100, 102, 102, 102, 102, 104, 104, 104, 104, 104, 106, 106, 106, 106, 108, 108, 108, 108, 110, 110, 110, 112, 112, 114, 114, 114, 116, 116, 116, 116, 118, 118, 118, 118, 120, 120, 122, 122, 122, 122, 122, 124, 124, 124, 124, 126, 126, 126, 128, 128, 130, 130, 130, 130, 132, 132, 132, 132, 132, 134, 134, 134, 136, 136, 136, 138, 138, 138, 138, 138, 140, 140, 140, 140, 142, 142, 142, 144, 144, 144, 146, 146, 146, 146, 148, 148, 148, 148, 148, 150, 150, 152, 152, 152, 152, 152, 154, 154, 154, 154, 156, 156, 156, 158, 158, 160, 160, 160, 160, 162, 162, 162, 162, 164, 164, 164, 166, 166, 166, 168, 168, 168, 168, 170, 170, 170, 170, 172, 172, 172, 174, 174, 176, 176, 176, 176, 176, 178, 178, 178, 178, 178, 178, 180, 180, 180, 180, 182, 182, 182, 182, 184, 184, 184, 184, 186, 186, 186, 186, 188, 190, 190, 190, 190, 192, 192, 192, 194, 194, 194, 194, 196, 196, 198, 198, 198, 198, 198, 200, 200, 200, 200, 200, 202, 202, 202, 204, 204, 204, 206, 206, 206, 206, 206, 208, 208, 208, 210, 210, 212, 212, 212, 212, 214, 214, 214, 214, 214, 216, 216, 216, 218, 218, 218, 218, 220, 220, 220, 220, 222, 222, 222, 222, 222, 222, 224, 226, 226, 226, 226, 228, 228, 228, 228, 230, 230, 230, 230, 232, 232, 232, 234, 234, 234, 234, 234, 236, 236, 236, 236, 236, 238, 240, 240, 240, 240, 240, 242, 242, 242, 242, 242, 242, 244, 246, 246, 246, 246, 248, 248, 248, 248, 250, 250, 252, 252, 254, 254];
const RULINGS = [
  ['Armor', 'Armor takes the blows of battle only, and only where the book says so outside battle. Each time it saves you it takes one hit (two from the Crombane\u2019s acid); when its hits are used up it is gone. While you wear it, the guide adds its penalty to every Test of Skill.'],
  ['Luck with the battle-axe, the mace and armor', 'Where an item gives its own numbers for a Lucky or an Unlucky Test of Luck, the guide uses those numbers in place of the usual ones.'],
  ['The Ring of Destiny', 'Once you have it, a Lucky Test of Luck costs no Luck point, in battle or out of it.'],
  ['The Spear of Doom', 'Before any fight you may use the Spear instead: the foe is defeated and the Spear loses one point of Life-force. Against Voivod the book\u2019s own rules for the Spear apply.'],
  ['The Shadow Warriors', 'When the book has you roll for a Warrior, the guide rolls again on a 6 and on any Warrior you have banished. After the fight it takes you on to the paragraph the book had you note.'],
  ['Finding Voivod', 'At 215 and 388 you type the number you have worked out from the dead man\u2019s map. The guide tells you only whether the paragraph makes sense, as the book does.'],
  ['The page of numbers (16)', 'Once you have the page you may read it at any time from the choices; the guide then brings you back where you were.'],
  ['Items used at any time', 'Provisions, the Amulet of Luck and taking off armor are offered with every choice outside battle; the Ring of Agility is offered before each Test of Skill.'],
  ['The Murder Sphere', 'The book lets you use it in the first Attack Round of any one fight against one foe. The guide offers it as each fight begins, before the first round: you pick the foe, roll one die for the hits and one die for each hit, and the sphere is gone.'],
  ['Two at a time and four arms', 'Where a creature strikes with several arms or blows, each is a separate attacker; you may wound only the one the book names, and blows against the others only parry.']
];
const ARM = {'Chainmail armor':{max:10, d:1, dL:0, dU:2, pen:1}, 'Plate Armor':{max:5, d:0, dL:0, dU:0, pen:2}, 'Leather armor':{max:5, d:1, dL:0, dU:4, pen:1}};
const armOf = c => { const a = F0(c).arm; return a && ARM[a.n] ? a : null; };
const armPen = c => { const a = armOf(c); return a ? ARM[a.n].pen : 0; };
const setArm = (c, n, h) => { const F = F0(c); if(F.arm) h.say(c, `You discard your ${F.arm.n}.`); F.arm = {n, hits:0}; h.say(c, `You wear the ${n}: it can take ${ARM[n].max} hits.`); };
const armHit = (c, n, h) => { const a = armOf(c); if(!a) return; a.hits += n; if(a.hits >= ARM[a.n].max){ h.say(c, `Your ${a.n} is ruined.`); delete F0(c).arm; } };
const SW = {1:8, 2:394, 3:259, 4:183, 5:245};
const swLeft = c => [1,2,3,4,5].filter(i => !(F0(c).swBan || []).includes(i));
const rabbam = c => hasI(c, 'Ring of Rabbam');
const swWin = c => [to(F0(c).hermitLore ? 223 : 335)];
const swFight = (c, foes, o) => fight(foes, Object.assign({win:swWin(c)}, o||{}));
const sum = a => a.reduce((x, y) => x + y, 0);
const fnx = {
  setup44(c, s, h){ return []; },
  /* Tests of Luck and Skill, with the Ring of Destiny, the Ring of Agility and the weight of armor */
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky');
    if(!(ok && hasI(c, 'Ring of Destiny'))) c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}.${ok && hasI(c, 'Ring of Destiny') ? ' The Ring of Destiny keeps your Luck.' : ''} Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ const F = F0(c);
    if(hasI(c, 'Ring of Agility') && num(F.agility) > 0) return [ch(s.q || 'Test your Skill', ['Draw on the Ring of Agility (\u22122 to the roll)', [fn('skR', Object.assign({}, s, {ring:1}))]], ['Roll without it', [fn('skR', s)]])];
    return [fn('skR', s)]; },
  skR(c, s, h){ const F = F0(c); let mod = num(s.mod) + armPen(c); if(num(s.ring)){ F.agility = num(F.agility) - 1; mod -= 2; h.say(c, `The Ring of Agility: ${F.agility} use${F.agility === 1 ? '' : 's'} left.`); if(!F.agility) h.dropItem(c, 'Ring of Agility'); }
    const r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t}${mod ? ` (${mod > 0 ? '+' : ''}${mod}${armPen(c) ? ', armor' : ''})` : ''} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  /* the Shadow Warriors */
  swRoll(c, s, h){ const F = F0(c); F.swBack = A(s.back); const left = swLeft(c); if(!left.length){ h.say(c, 'Every Shadow Warrior you could meet here is banished: you face nothing.'); return fnx.swDone(c, s, h); } return [fn('swPick')]; },
  swPick(c, s, h){ const F = F0(c), left = swLeft(c), r = h.roll(1); h.rec('Roll one die for the Shadow Warrior', r, 6, 0, String(r[0])); if(left.includes(r[0])){ F.swCur = r[0]; return [to(SW[r[0]])]; } h.say(c, `${r[0]}: ${r[0] === 6 ? 'a 6' : 'that Warrior is banished'}: roll again.`); return [fn('swPick')]; },
  swDone(c, s, h){ const F = F0(c), b = F.swBack || []; delete F.swBack; delete F.swCur; return b.length ? b : [note('Continue your adventure.')]; },
  banish(c, s, h){ const F = F0(c); if(F.swCur){ F.swBan = (F.swBan || []).concat([F.swCur]); h.say(c, `The ${['','First','Second','Third','Fourth','Fifth'][F.swCur]} Shadow Warrior is banished for a hundred years.`); } return fnx.swDone(c, s, h); },
  swStart(c, n){ const F = F0(c); F.swCur = n; if((F.swBan || []).includes(n)){ return [note('This Warrior is banished: you face nothing.')].concat(fnx.swDone(c, {}, H0)); } return null; },
  sw8(c, s, h){ const b = fnx.swStart(c, 1); if(b) return b; if(rabbam(c)) return [swFight(c, foe('First Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [swFight(c, [foe('First Shadow Warrior (one hand)', 9, 9), foe('First Shadow Warrior (other hand)', 9, 9)], {mode:'all', note:'It strikes twice each Attack Round: fight it as two opponents at once'})]; },
  sw394(c, s, h){ const b = fnx.swStart(c, 2); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Second Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [R6([[1, 4, [note('The first dagger misses.')]], [5, 6, [st(-2, 'a thrown dagger')]]], 'Roll one die: the first dagger'), swFight(c, foe('Second Shadow Warrior', 9, 9), {postRound:'dagger', note:'Each round it throws a dagger: 5 or 6 hits you for 2 (no armor or Luck)'})]; },
  dagger(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return; if(!r) return {label:'Roll one die: the next dagger', n:1}; if(r[0] >= 5){ c.st = num(c.st) - 2; h.say(c, `${r[0]}: the dagger hits: \u22122, Stamina ${c.st}.`); } else h.say(c, `${r[0]}: the dagger misses.`); },
  sw259(c, s, h){ const b = fnx.swStart(c, 3); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Third Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [swFight(c, foe('Third Shadow Warrior', 9, 9, {dmg:4, noArm:1}), {onWound:'noLuckW', note:'Its two broadswords cost you 4 a wound; armor and Luck cannot lessen it'})]; },
  noLuckW(c, st, f, r, h){ if(f.last) f.last.luck = true; },
  sw183(c, s, h){ const b = fnx.swStart(c, 4); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Fourth Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [luck([], [fn('maceSmash')], 'Test your Luck: the spiked mace'), swFight(c, foe('Fourth Shadow Warrior', 9, 9))]; },
  maceSmash(c, s, h){ if(c.sorW){ h.say(c, `The mace smashes your ${c.sorW.n}.`); c.sorW = null; return []; } return [st(-6, 'the spiked mace'), sk(-1, 'the spiked mace')]; },
  sw245(c, s, h){ const b = fnx.swStart(c, 5); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Fifth Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [SK([], [end('dead', 'The Cruel-metal star kills you.')], 'Test your Skill: dodge the throwing star'), swFight(c, foe('Fifth Shadow Warrior', 9, 9))]; },
  final73(c, s, h){ const F = F0(c); if(F.q73 == null) F.q73 = swLeft(c); if(F.q73.length){ const n = F.q73.shift(); F.swBack = [fn('final73')]; return [to(SW[n])]; }
    delete F.q73; return [to(num(F.spear) > 0 || hasI(c, 'Spear of Doom') ? 171 : 249)]; },
  voivodFeed(c, st, f, r, h){ const x = f.foes[0], p = f.pend || {}; if(x && p.d > 0){ x.st += p.d; h.say(c, `Voivod thrives on your death: +${p.d}, Stamina ${x.st}.`); } },
  voivodSpear(c, s, h){ return [fight0(foe('Voivod', 10, 10), {noDmg:true, onWound:'voivodFeed', postRound:'spearLife', key:'v171', win:303, note:'You fight only in defence: after each round, roll two dice against the Spear\u2019s Life-force'})]; },
  spearLife(c, st, f, r, h){ const F = F0(c); if(num(F.spear) <= 0){ st.noDmg = false; return; } if(!r) return {label:`Roll two dice against the Spear\u2019s Life-force (${num(F.spear)})`, n:2};
    const t = r[0] + r[1]; if(t <= num(F.spear)){ h.say(c, `${t}: the Spear gives Voivod life!`); f.foes[0].st = 0; st.win = [to(400)]; return; }
    F.spear = num(F.spear) - 1; h.say(c, `${t}: not enough. The Spear\u2019s Life-force falls to ${F.spear}.`); if(F.spear <= 0){ st.noDmg = false; h.say(c, 'The Spear is spent: now your blows can wound him.'); } },
  spearGet(c, s, h){ return [item('Spear of Doom'), dz('spear', '1d6+5', 'Roll one die and add 5: the Spear\u2019s Life-force'), note('The Spear of Doom: use it instead of any fight to defeat your foe.')]; },
  sphA(c, s, h){ h.dropItem(c, 'Murder Sphere'); const fs = s.fx.foes; const go = i => [dz('msN', '1d6', `Roll one die: how many of the sphere\u2019s spikes hit ${fs[i].n}`), fn('sphB', {fx:s.fx, i})];
    return fs.length > 1 ? [ch('Throw the Murder Sphere at which foe?', ...fs.map((x, i) => [x.n, go(i)]))] : go(0); },
  sphB(c, s, h){ const F = F0(c), n = num(F.msN); F.msTot = 0; const o = []; for(let k = 1; k <= n; k++) o.push(dz('msD', '1d6', `Roll one die for spike ${k} of ${n}`), fn('sphAdd')); return o.concat([fn('sphC', {fx:s.fx, i:s.i})]); },
  sphAdd(c, s, h){ const F = F0(c); F.msTot = num(F.msTot) + num(F.msD); return []; },
  sphC(c, s, h){ const F = F0(c), d = num(F.msTot), f = JSON.parse(JSON.stringify(s.fx)), x = f.foes[s.i]; x.st = num(x.st) - d; h.say(c, `The Murder Sphere tears ${x.n} for ${d} Stamina.`);
    if(x.st <= 0){ h.say(c, `${x.n} is dead.`); f.foes.splice(s.i, 1); if(!f.foes.length) return [].concat(f.win || []); } return [f]; },
  spearUse(c, s, h){ const F = F0(c); F.spear = num(F.spear) - 1; h.say(c, `The Spear of Doom defeats your foe. Life-force ${F.spear}.`); if(F.spear <= 0) h.dropItem(c, 'Spear of Doom'); return []; },
  /* Bartolph\u2019s dice */
  bet86(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you stake?', min:1, max:Math.max(1, num(c.gold)), k:'stake', simAns:1}, R6([[1, 3, [to(43)]], [4, 6, [to(54)]]], 'Roll one die: 4 or more wins')]; },
  bet94(c, s, h){ const F = F0(c), need = num(F.lostTot); return [{t:'num', q:`Your stake must cover your losses: at least ${need} Gold Pieces.`, min:Math.max(1, need), max:Math.max(1, num(c.gold)), k:'stake', simAns:Math.max(1, need)}, R6([[1, 2, [to(162)]], [3, 6, [to(54)]]], 'Roll one die: 3 or more wins')]; },
  bet13(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you stake?', min:1, max:Math.max(1, num(c.gold)), k:'stake', simAns:1}, R6([[1, 1, [to(175)]], [2, 6, [to(54)]]], 'Roll one die: 2 or more wins')]; },
  bet54(c, s, h){ return [ch('Bartolph\u2019s die is loaded.', ['Grab his wrist and accuse him of cheating', [to(115)]], ['Let him have the money', [fn('betLost'), to(30)]])]; },
  betLost(c, s, h){ const F = F0(c), k = Math.min(num(c.gold), num(F.stake)); c.gold = num(c.gold) - k; F.lostTot = num(F.lostTot) + k; F.stake = 0; h.say(c, `Bartolph pockets ${k} Gold Piece${k === 1 ? '' : 's'}. Gold ${c.gold}.`); return []; },
  cheat222(c, s, h){ const F = F0(c), g = num(F.lostTot) + 6; c.gold = num(c.gold) + g; F.lostTot = 0; F.stake = 0; h.say(c, `You take back what he won and 6 of his own: +${g} Gold Pieces. Gold ${c.gold}.`); return [item('Loaded Die')]; },
  /* four dice against your Stamina */
  stam4(c, s, h){ return [dz('s4', '4d6', 'Roll four dice against your current Stamina'), fn('stam4b', s)]; },
  stam4b(c, s, h){ const ok = num(F0(c).s4) <= num(c.st); h.say(c, `${F0(c).s4} against your Stamina of ${num(c.st)}: ${ok ? 'you resist' : 'you are overcome'}.`); return A(ok ? s.y : s.n); },
  ifHurt(c, s, h){ const L = c.g.lastFight || {}; return [to(num(L.lost) > 0 ? s.y : s.n)]; },
  /* the circus fire */
  mand17(c, s, h){ return [dz('m17', '1d6+2', 'Roll one die and add 2: Mandrakes thrown on the fire'), fn('mand17b')]; },
  mand17b(c, s, h){ const n = cnt(c, 'Skin of oil'); if(!n) return [fn('mand17c', {oil:0})]; const o = []; for(let i = 0; i <= n; i++) o.push([i ? `Throw ${i} blazing skin${i > 1 ? 's' : ''} of oil (${2 * i} more)` : 'Throw no oil', [fn('mand17c', {oil:i})]]); return [ch('Skins of oil to throw?', ...o)]; },
  mand17c(c, s, h){ const F = F0(c), oil = num(s.oil); for(let i = 0; i < oil; i++) h.dropItem(c, 'Skin of oil');
    const L = [foe('Clown', 9, 10), foe('First Mandrake', 7, 7), foe('Second Mandrake', 5, 6), foe('Third Mandrake', 7, 8), foe('Fourth Mandrake', 8, 5), foe('Fifth Mandrake', 6, 3), foe('Sixth Mandrake', 9, 5), foe('Seventh Mandrake', 7, 6), foe('Eighth Mandrake', 7, 7)];
    const k = Math.min(9, num(F.m17) + 2 * oil), left = L.slice(0, 9 - k); h.say(c, `${k} of the nine burn.`);
    return left.length ? [fight(left, {mode:'all', win:197})] : [to(197)]; },
  /* disarming the guards: blows do not injure, but an Attack Strength 3 or more above disarms */
  guards20(c, s, h){ return [fight0([foe('First City Guard', 7, 99), foe('Second City Guard', 6, 99)], {mode:'all', noDmg:true, postRound:'disarm', rounds:6, after:199, win:164, note:'Win a round by 3 or more against the guard you strike and you disarm him'})]; },
  guard392(c, s, h){ return [fight0(foe('City Guard', 8, 99), {noDmg:true, postRound:'disarm', rounds:4, after:199, win:100, note:'Win a round by 3 or more and you disarm him'})]; },
  disarm(c, st, f, r, h){ const a = f.as; if(!a || !f.last || f.last.t !== 'hit') return; const x = f.foes.find(y => y.id === f.last.id); if(x && a.you - num(a.them[x.id]) >= 3){ x.st = 0; h.say(c, `${x.n} is disarmed.`); } },
  /* buying in Royal Lendle and Shattuck */
  shopE(c, s, h){ const o = [], b = (n, cost, steps) => o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost)].concat(steps, [fn('shopE')]), 'afford:' + cost]);
    if(!F0(c).boughtAxe) b('Battle-axe', 3, [flag('boughtAxe'), {t:'wpn', w:{n:'Battle-axe', dmg:4, atk:-1, axe:1}}]);
    b('A set of Calthrops', 1, [item('Calthrops')]);
    if(!F0(c).boughtChain) b('Chainmail armor', 3, [flag('boughtChain'), fn('wear', {n:'Chainmail armor'})]);
    if(!F0(c).bLantern) b('Lantern and one skin of oil', 1, [flag('bLantern'), item('Lantern'), item('Skin of oil')]); else b('A skin of oil', 1, [item('Skin of oil')]);
    if(!F0(c).bManacles) b('Manacles', 2, [flag('bManacles'), item('Manacles')]);
    b('A vial of Metal Rot', 4, [item('Vial of Metal Rot')]);
    if(!F0(c).bRope) b('Rope and grapple', 4, [flag('bRope'), item('Rope and grapple')]);
    o.push(['That is all', []]); return [ch(`The eastern market. Gold ${num(c.gold)}.`, ...o)]; },
  bought(c, s, h){ const F = F0(c); F.bought = Object.assign({}, F.bought, {[s.k]: 1}); return []; },
  shopW(c, s, h){ const F = F0(c), o = [], b = (n, cost, steps, once) => o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost)].concat(once ? [fn('bought', {k:n})] : [], steps, [fn('shopW')]), 'afford:' + cost]);
    if(!(F.bought || {})['Amulet of Luck']) b('Amulet of Luck', 4, [item('Amulet of Luck')], 1);
    if(!(F.bought || {})['Chameleon Cloak']) b('Chameleon Cloak', 3, [item('Chameleon Cloak')], 1);
    b('A Fire-cracker', 2, [item('Fire-cracker')]);
    if(!(F.bought || {})['Mirror']) b('Mirror', 1, [item('Mirror')], 1);
    b('A meal of Provisions', 1, [prov(1)]);
    if(!(F.bought || {})['Ring of Agility']) b('Ring of Agility', 4, [item('Ring of Agility'), fn('agil')], 1);
    b('A vial of Sleeping Draught', 3, [item('Vial of Sleeping Draught')]);
    o.push(['That is all', []]); return [ch(`The western market. Gold ${num(c.gold)}.`, ...o)]; },
  agil(c, s, h){ F0(c).agility = 3; return []; },
  shop391(c, s, h){ const o = [], b = (n, cost, steps) => o.push([`${n} (${cost} Gold Pieces)`, [gold(-cost)].concat(steps, [fn('shop391')]), 'afford:' + cost]);
    if(!F0(c).bSword391) b('A sword', 2, [flag('bSword391'), {t:'wpn', w:{n:'Sword'}}]);
    if(!F0(c).bMace) b('A mace', 4, [flag('bMace'), {t:'wpn', w:{n:'Mace', dmg:3, mace:1}}]);
    if(!F0(c).boughtLeather) b('Leather armor', 5, [flag('boughtLeather'), fn('wear', {n:'Leather armor'})]);
    o.push(['That is all', []]); return [ch(`The stores of Shattuck. Gold ${num(c.gold)}.`, ...o)]; },
  wear(c, s, h){ setArm(c, s.n, h); return []; },
  plate(c, s, h){ return [ch('Villgran\u2019s armory.', ['Take a sword', [{t:'wpn', w:{n:'Sword'}}]], ['Keep your weapon', []]), ch('A suit of Plate Armor?', ['Wear the Plate Armor', [fn('wear', {n:'Plate Armor'})]], ['Leave it', []])]; },
  newWpn(c, s, h){ c.sorW = {n:s.n}; h.say(c, `You now fight with: ${s.n}.`); return []; },
  dropWeapon(c, s, h){ if(c.sorW) h.say(c, `Your ${c.sorW.n} is gone.`); c.sorW = null; return []; },
  stripArms(c, s, h){ c.sorW = null; delete F0(c).arm; h.say(c, 'The Orcs take your weapon and armor.'); return []; },
  looted(c, s, h){ c.gold = 0; c.sorW = null; delete F0(c).arm; h.say(c, 'The veterans have taken your gold, weapon and armor.'); return []; },
  stripped(c, s, h){ const w = c.sorW; c.inv = []; c.gold = 0; c.prov = 0; delete F0(c).arm; c.sorW = w; h.say(c, 'Woad\u2019s men take everything but your weapon.'); return []; },
  dropManacles(c, s, h){ while(hasI(c, 'Manacles')) h.dropItem(c, 'Manacles'); return []; },
  /* losing things */
  keep5(c, s, h){ return [fn('loseSome', {keep:5, q:'The shaman scatters your pack: keep any five things (all Provisions count as one, all gold as one).'})]; },
  lose2(c, s, h){ return [fn('loseSome', {lose:2, q:'The Darklight takes two of your things (all Provisions count as one, all gold as one).'})]; },
  loseSome(c, s, h){ const things = [...new Set(inv(c))].map(n => ['i', n]); if(num(c.prov)) things.push(['p', 'Provisions']); if(num(c.gold)) things.push(['g', 'Gold Pieces']);
    const total = things.length, want = s.keep != null ? Math.max(0, total - num(s.keep)) : Math.min(total, num(s.lose)); const done = num(s.done);
    if(done >= want) return [note('That is settled.')];
    return [ch(s.q + ` Choose one to lose (${want - done} more).`, ...things.map(([k, n]) => [n, [fn('loseOne', {k, n}), fn('loseSome', Object.assign({}, s, {done:done + 1}))]]))]; },
  loseOne(c, s, h){ if(s.k === 'p'){ c.prov = 0; h.say(c, 'Your Provisions are gone.'); } else if(s.k === 'g'){ c.gold = 0; h.say(c, 'Your gold is gone.'); } else { while(hasI(c, s.n)) h.dropItem(c, s.n); } return []; },
  /* fights with their own rules */
  kal167(c, s, h){ return [fight([foe('Kalundai', 8, 20, {main:1}), foe('Kalundai\u2019s second arm', 8, 999, {parry:1}), foe('Kalundai\u2019s third arm', 8, 999, {parry:1}), foe('Kalundai\u2019s fourth arm', 8, 999, {parry:1})], {mode:'all', onRound:'kalEnd', win:320, note:'All four free arms attack; only blows against the Kalundai itself wound it'})]; },
  kal307(c, s, h){ return [fight([foe('Kalundai', 8, 20, {main:1})].concat(['second','third','fourth','fifth','sixth'].map(w => foe(`Kalundai\u2019s ${w} arm`, 8, 999, {parry:1}))), {mode:'all', onRound:'kalEnd', win:320, note:'All six arms attack; only blows against the Kalundai itself wound it'})]; },
  kalEnd(c, st, f, h){ const m = f.foes.find(x => x.main); if(m && m.st <= 0) return [to(320)]; },
  crom290(c, s, h){ return [fight([foe('First Crombane', 6, 6), foe('Second Crombane', 7, 6), foe('Third Crombane', 6, 5), foe('Fourth Crombane', 5, 7)], {mode:'all', acid:1, note:'Their acid costs armor two hits for each hit', win:[ch('The Crombane are dead.', ['Head for the copse', 63], ['South towards Hustings', 135], ['Back north-west to the road', 160])]})]; },
  cult283(c, s, h){ if(!hasI(c, 'Calthrops')) return [fn('cult283b', {lost:0})]; return [ch('Throw down a set of Calthrops?', ['Yes', [drop('Calthrops'), dz('c283', '1d6', 'Roll one die: cultists you shake off'), fn('cult283b', {lost:-1})]], ['No', [fn('cult283b', {lost:0})]])]; },
  cult283b(c, s, h){ const L = [foe('First Cultist', 7, 7), foe('Second Cultist', 8, 5), foe('Third Cultist', 6, 6), foe('Fourth Cultist', 9, 7)], k = num(s.lost) < 0 ? Math.min(4, num(F0(c).c283)) : 0, left = L.slice(0, 4 - k);
    if(k) h.say(c, `You shake off ${k}.`); return left.length ? [fight(left, {win:343})] : [to(343)]; },
  maho357(c, s, h){ if(!hasI(c, 'Skin of oil')) return [fight(foe('Mahogadon', 10, 12), {win:[fn('mahoOut')]})];
    return [ch('Burn the Mahogadon?', ['Throw a skin of oil and Test your Skill', [drop('Skin of oil'), SK([fight(foe('Mahogadon', 8, 8), {win:[fn('mahoOut')]})], [fight(foe('Mahogadon', 10, 12), {win:[fn('mahoOut')]})], 'Test your Skill: set it alight')]], ['Fight it as it is', [fight(foe('Mahogadon', 10, 12), {win:[fn('mahoOut')]})]])]; },
  mahoOut(c, s, h){ return [ch('Out of the copse.', ['South across open country to Hustings', 135], ['Back to the road', 160])]; },
  hag379(c, s, h){ return [fight([foe('First Haggwort', 10, 1), foe('Second Haggwort', 9, 3), foe('Third Haggwort', 11, 2), foe('Fourth Haggwort', 8, 1), foe('Fifth Haggwort', 10, 4), foe('Sixth Haggwort', 9, 2)], {mode:'all', rounds:2, after:353, win:353, postRound:'hagAll', note:'In your battle-rage, every one you beat in a round is wounded; after two rounds the fight ends'})]; },
  behemoth(c, s, h){ const F = F0(c); return [fight0(foe('Pan-Terric Behemoth', F.manacled ? 9 : 11, 999), {noDmg:true, postRound:'skull', note:'Your blows cannot harm it: after each round roll a die, and a 6 smashes its skull'})]; },
  skull(c, st, f, r, h){ if(!r) return {label:'Roll one die: a 6 smashes the skull', n:1}; if(r[0] === 6){ h.say(c, '6: you smash its skull!'); f.foes[0].st = 0; st.win = [to(329)]; } else h.say(c, `${r[0]}: you miss the skull.`); },
  replica(c, s, h){ return [fight(foe('Mandrake replica', num(c.sk), num(c.st)), {win:[luck(255, 315)]})]; },
  nmLuck(c, st, f, r, h){ c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `The Nightmare Master blights your fate: Luck ${c.lk}.`); },
  /* outside battle */
  well58(c, s, h){ return [R6([[1, 1, [note('Nothing happens.')]], [2, 2, [st(2, 'the well')]], [3, 3, [lk(1, 'the well'), st(2, 'the well')]], [4, 4, [lk(1, 'the well'), st(4, 'the well')]], [5, 5, [lk(2, 'the well'), st(4, 'the well')]], [6, 6, [sk(1, 'the well'), lk(2, 'the well'), st(4, 'the well')]]], 'Roll one die: the Wizard\u2019s Well')]; },
  sphere98(c, s, h){ return [dz('sp', '1d6', 'Roll one die: how many blades cut you'), fn('sphereCuts')]; },
  sphereCuts(c, s, h){ const n = num(F0(c).sp); return Array.from({length:n}, (_, i) => stDieS(`blade ${i + 1} of ${n}`)); },
  bricks(c, s, h){ return [dz('br', '1d6', 'Roll one die: bricks that hit you'), fn('hitsN', {k:'br', d:2})]; },
  undead364(c, s, h){ return [dz('ud', '2d6', 'Roll two dice: the Undead that strike you'), fn('hitsN', {k:'ud', d:2, luck:1})]; },
  hagAll(c, st, f, r, h){ const a = f.as; if(!a || a.rnd !== f.rnd) return; const tg = f.last && f.last.t === 'hit' ? f.last.id : null;
    for(const x of f.foes) if(x.st > 0 && x.id !== tg && a.you > num(a.them[x.id])){ x.st -= 2; h.say(c, `In your rage you wound ${x.n} too: Stamina ${Math.max(0, x.st)}.`); } },
  offer151(c, s, h){ const need = num(F0(c).lostTot); return [ch('Bartolph offers a second game: 3 or more wins, if your stake covers your losses.', ['Play again', [to(94)], 'afford:' + Math.max(1, need)], ['Leave', [to(30)]])]; },
  hitsN(c, s, h){ const n = num(F0(c)[s.k]), out = []; for(let i = 0; i < n; i++) out.push(fn('hitOne', {d:s.d, luck:s.luck, i:i + 1, n})); return out; },
  hitOne(c, s, h){ const a = armOf(c); let d = num(s.d); if(a){ d = ARM[a.n].d; armHit(c, 1, h); } if(d <= 0){ h.say(c, `Hit ${s.i} of ${s.n}: your armor takes it.`); return []; }
    c.st = num(c.st) - d; h.say(c, `Hit ${s.i} of ${s.n}: \u2212${d}, Stamina ${c.st}.`); return []; },
  rapids104(c, s, h){ delete F0(c).arm; const out = []; for(let i = 1; i <= 6; i++) out.push(SK([], [st(-3, 'a rock')], `Test your Skill: rock ${i} of 6`)); return out; },
  ropes246(c, s, h){ return [dz('tries', '1d6', 'Roll one die: tries before the Dark Elves reach you'), fn('ropeTry', {i:1})]; },
  ropeTry(c, s, h){ const n = num(F0(c).tries); if(num(s.i) > n) return [to(309)]; return [fn('ropeCut', s)]; },
  ropeCut(c, s, h){ const r = h.roll(2), m = c.sorW ? 0 : -1, t = r[0] + r[1] + m; h.rec(`Cut the ropes: try ${s.i}`, r, 6, m, t >= 9 ? 'Cut' : 'Not yet'); if(t >= 9) return [to(261)]; return [fn('ropeTry', {i:num(s.i) + 1})]; },
  arrows327(c, s, h){ return [dz('ar', '1d6-1', 'Roll one die and take 1: arrows that hit you'), fn('arrowHits')]; },
  arrowHits(c, s, h){ const n = Math.max(0, num(F0(c).ar)); if(!n) return [note('No arrow hits you.')]; return [st(-2 * n, `${n} arrow${n > 1 ? 's' : ''}`)]; },
  throwGold(c, s, h){ if(!num(c.gold)) return [to(199)]; return [{t:'num', q:'How many Gold Pieces will you throw? (0 to surrender to the guards)', min:0, max:num(c.gold), k:'thrown', simAns:6}, fn('thrown')]; },
  thrown(c, s, h){ const n = num(F0(c).thrown); if(!n) return [to(199)]; c.gold = num(c.gold) - n; h.say(c, `You throw ${n} Gold Piece${n > 1 ? 's' : ''}. Gold ${c.gold}.`); const T = [[1, Math.min(6, n), [to(57)]]]; if(n < 6) T.push([n + 1, 6, [to(389)]]); return [R6(T, 'Roll one die: higher than the coins you threw?')]; },
  pay373(c, s, h){ if(!num(c.gold)) return [to(92)]; return [{t:'num', q:'How many Gold Pieces will you offer the highwayman?', min:1, max:num(c.gold), k:'offer', simAns:6}, fn('paid373')]; },
  paid373(c, s, h){ const n = num(F0(c).offer); return [R6([[1, Math.min(6, n), [gold(-n), ch('He lets you go.', ['North in search of the hermit', 349], ['Back south', 44])]], [n + 1, 6, [to(92)]]], 'Roll one die: no higher than your offer?')]; },
  eastGate(c, s, h){ const F = F0(c); if(hasI(c, 'Scroll of Civic Pardon') || F.cart){ delete F.cart; return [to(145)]; }
    const n = cnt(c, 'Fire-cracker'); if(!n) return [luck(145, 208)];
    const o = []; for(let i = 0; i <= n; i++) o.push([i ? `Throw ${i} Fire-cracker${i > 1 ? 's' : ''} (\u2212${i} to the roll)` : 'Throw none', [fn('gateRush', {n:i})]]); return [ch('Rush the gate: throw Fire-crackers to distract the guards?', ...o)]; },
  gateRush(c, s, h){ for(let i = 0; i < num(s.n); i++) h.dropItem(c, 'Fire-cracker'); const r = h.roll(2), t = r[0] + r[1] - num(s.n), ok = t <= num(c.lk);
    h.rec('Test your Luck', r, 6, -num(s.n), ok ? 'Lucky' : 'Unlucky'); if(!(ok && hasI(c, 'Ring of Destiny'))) c.lk = Math.max(0, num(c.lk) - 1); return [to(ok ? 145 : 208)]; },

  /* the end: finding Voivod */
  karn282(c, s, h){ const sn = n => !!(c.maps && c.maps[c.g.book] && c.maps[c.g.book].n[n]), F = F0(c);
    const bal = !!F.balrog, her = !!F.hermit, slow = !!F.circus || !!F.orcCaptive;
    if(bal && her && !slow) return [to(229)];
    if((bal || her) && !slow) return [to(388)];
    return [to(215)]; },
  hunt215(c, s, h){ return [ch('Work out where Voivod is from the map, and the number of its name.', ['Type the number you have found', [{t:'num', q:'Which paragraph? (first try)', min:1, max:400, k:'hunt1', simAns:41}, fn('hunt', {tries:2})]], ['You do not know how to find him', [to(229)]])]; },
  hunt388(c, s, h){ return [ch('One try only: work out where Voivod is and the number of its name.', ['Type the number you have found', [{t:'num', q:'Which paragraph?', min:1, max:400, k:'hunt1', simAns:41}, fn('hunt', {tries:1})]], ['You do not know how to find him', [to(229)]])]; },
  hunt(c, s, h){ const F = F0(c), v = num(F.hunt1), first = !F.huntTried; F.huntTried = 1;
    if(v === 41){ if(first && num(s.tries) === 2) F.early = 1; return [to(41)]; }
    h.say(c, `Paragraph ${v} makes no sense here: you have chosen wrongly.`);
    if(num(s.tries) > 1) return [{t:'num', q:'Which paragraph? (second try)', min:1, max:400, k:'hunt1', simAns:41}, fn('hunt', {tries:num(s.tries) - 1})];
    return [to(229)]; },
  read16(c, s, h){ return [note('The page of numbers: each letter A to I counts 1 to 9, J to R counts 1 to 9 again, and S to Z counts 1 to 8; add them up for the mystical number of a name. Royal Lendle comes to 51.')]; }
};
const H0 = {say:() => {}};
const book0 = {id:'ff:44', sys:'ff', title:'Legend of the Shadow Warriors', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:0, potion:false, kit:['Sword', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], swPick:() => ['Roll one die for the Shadow Warrior', 1, ''], ropeCut:(c, st) => [`Roll two dice to cut the ropes (try ${st.i}): 9 or more`, 2, ''], gateRush:() => ['Test your Luck to rush the gate', 2, '']},
  kitText:'A sword, a backpack and a pouch of gold (two dice plus 12). No Provisions and no armor.',
  startLine:'The Shadow Warriors of the nursery-rhyme are real, and they are seeking their master.',
  noWeapon:c => -1,
  begin(c){ },
  fightStart(c, st, f, h){ if(!st._wrap){ st._wrap = 1; st._or = st.onRound; st.onRound = 'orx'; } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foeDmg' && !(x && x.noArm)){ const a = armOf(c); if(a){ armHit(c, st.acid ? 2 : 1, H); return ARM[a.n].d; } }
    if(kind === 'dmg' && x && x.parry) return 0;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [], F = F0(c);
    if(hasI(c, 'Amulet of Luck') && num(c.lk) < num(c.lkI)) o.push(['Use the Amulet of Luck', [drop('Amulet of Luck'), fn('amulet')]]);
    if(F.arm) o.push([`Take off your ${F.arm.n}`, [fn('unwear')]]);
    if(F.numerology && c.g.sec !== '16') o.push(['Read the page of numbers (16)', [callTo(16)]]);
    return o; },
  test(c, t){ const F = F0(c); if(t === 'khorn') return !!(hasI(c, 'Iron Band') && (F.khorn || F.kwordN)); },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const a = armOf(c); if(a) r.push([a.n, `${ARM[a.n].max - a.hits} hits left`]);
    if(num(F.spear) > 0) r.push(['Spear of Doom', `Life-force ${F.spear}`]); if(hasI(c, 'Ring of Agility')) r.push(['Ring of Agility', `${num(F.agility)} uses`]);
    if((F.swBan || []).length) r.push(['Banished', F.swBan.map(n => ['','First','Second','Third','Fourth','Fifth'][n]).join(', ')]); return r; }
};
fnx.amulet = (c, s, h) => { c.lk = num(c.lkI); h.say(c, `The Amulet of Luck: Luck ${c.lk}.`); return []; };
fnx.unwear = (c, s, h) => { const F = F0(c); h.say(c, `You take off your ${F.arm.n}; it is gone.`); delete F.arm; return []; };
/* after each round and each Test of Luck in battle: the Ring of Destiny, and items with their own Luck numbers */
fnx.orx = (c, st, f, h) => { const L = f.last, msg = (c.g.log || [])[0] || '';
  if(L && L.luck && !L.fx && /^(Lucky|Unlucky) \(/.test(msg)){ L.fx = 1; const ok = msg.startsWith('Lucky');
    if(ok && hasI(c, 'Ring of Destiny')){ c.lk = num(c.lk) + 1; h.say(c, `The Ring of Destiny keeps your Luck: ${c.lk}.`); }
    const w = c.sorW, x = f.foes.find(y => y.id === L.id);
    if(L.t === 'hit' && x && w && (w.axe || w.mace)){ const base = num(w.dmg), want = w.axe ? (ok ? 6 : 2) : (ok ? 4 : 0), got = ok ? base + 2 : base - 1, d = want - got; if(d){ x.st -= d; h.say(c, `${w.n}: ${want} in all. ${x.n} Stamina ${Math.max(0, x.st)}.`); } }
    if(L.t === 'wound' && armOf(c)){ const a = ARM[armOf(c).n], base = a.d, want = ok ? a.dL : a.dU, got = ok ? base - 1 : base + 1, d = got - want; if(d){ c.st = num(c.st) + d; h.say(c, `Your armor: you lose ${want} in all. Stamina ${c.st}.`); } } }
  if(st._or && fnx[st._or]) return fnx[st._or](c, st, f, h); };
const H = {say:(c, t) => { c.g.log.unshift(t); }};
window.BOOKS.ff44 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), gold('2d6+12', 'Roll two dice and add 12: your Gold Pieces'), to(1));
})();
