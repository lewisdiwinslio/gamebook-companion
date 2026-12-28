/* Joe Dever, The Caverns of Kalte (Lone Wolf 3, 1984; the Project Aon edition). Sections 1 to 350.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by lwg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const cs = (n, why, o) => Object.assign({t:'cs', n, why}, o||{});
const gold = (n, why) => ({t:'gold', n, why});
const pay = n => ({t:'pay', n});
const item = (...n) => ({t:'item', n});
const meals = n => ({t:'mealAdd', n});
const meal = (o) => Object.assign({t:'meal'}, o||{});
const special = (n, end) => ({t:'special', n, end});
const weapon = n => ({t:'weapon', n});
const drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
/* a pick from the Random Number Table: rows [lo, hi, steps] */
const rn = (q, ...rows) => ({t:'rn', q, tbl:rows.map(r => [r[0], r[1], A(r[2])])});
const foe = (n, cs, end, o) => Object.assign({n, cs, end}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','after','winAtTo','loseAtTo','lose','winLate']) if(f[k]!=null) f[k] = A(f[k]); if(f.evade && f.evade.to!=null) f.evade.to = A(f.evade.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, what, q) => ({t:'lose', n, what, q});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const take = (label, steps) => [label, A(steps)];
/* optional finds: take each or leave it */
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const SIX = 'disc:Sixth Sense', CAM = 'disc:Camouflage', HUNT = 'disc:Hunting', TRACK = 'disc:Tracking', HEAL = 'disc:Healing', WS = 'disc:Weaponskill', MSH = 'disc:Mindshield', MB = 'disc:Mindblast', AK = 'disc:Animal Kinship', MOM = 'disc:Mind Over Matter';
const VORDAK = {mindCS:2, note:'It attacks with its Mindforce: −2 Combat Skill unless you have Mindshield.'};
def('start', note('You land on the Ljuk ice shelf with your guides Irian, Fenor and Dyce, the Kanu-dog teams and the sledges.'), to(1));
/* undead foes: the Sommerswerd doubles their losses */
const und = (n, cs, end, o) => foe(n, cs, end, Object.assign({undead:true, mbImmune:true}, o||{}));
/* a pick whose result sets an amount: f(n) gives the steps for each number 0-9 */
const rnEach = (q, f) => ({t:'rn', q, tbl:[0,1,2,3,4,5,6,7,8,9].map(n => [n, n, A(f(n))])});
const LAUM = 'has:Laumspur|has:Laumspur Potion';
/* choose n of a list of finds, one at a time */
const pickN = (q, n, items) => n <= 0 || !items.length ? [] : [ch(`${q} (${n} to choose)`, ...items.map((it, i) => [it[0], [...A(it[1]), ...pickN(q, n - 1, items.filter((_, j) => j !== i))]]), ['Take no more', []])];
const SOMM = 'has:Sommerswerd', OIL = 'f:oil', ROPE = 'has:Rope|has:Long Rope';
/* the Kai ranks the book asks about: Aspirant has six Disciplines, Guardian seven */
const ASP = 'f:aspirant', GUARD = 'f:guardian';
/* a pick that adds or takes away: rnm(q, mods, ...rows), mods [[n, condition], ...] */
const rnm = (q, mods, hint, ...rows) => ({t:'rn', q, disc:mods, addHint:hint, tbl:rows.map(r => [r[0], r[1], A(r[2])])});
/* Baknar oil keeps out the cold: lose n unless you have it */
const cold = (n, why) => iff('!' + OIL, [ep(-n, why || 'the cold (no Baknar oil)')]);
const ib = (cs, end, o) => foe('Ice Barbarian', cs, end, o);
const kalk = (n, cs, end) => foe(n, cs, end);
def(1, note('Consult the map of Kalte before you decide.'), ch('Two routes to Ikaya.', ['The shorter, harder Viad Glacier route', 160], ['The longer, easier Hrod Basin and Storm Giant Pass route', 273]));
def(2, ch('A stone door hidden in the carving, and a lever.', ['Pull the lever', 290], ['Climb on up the stairs', 76]));
def(3, ch('An Ornate Silver Key in the Frostwyrm\'s remains.', ['Take the Key', 280], ['Leave it and look for a way to open the door', 344]));
def(4, opt('A Bone Sword (a Special Item here).', ['Take the Bone Sword', special('Bone Sword')]), opt('A Blue Stone Disc.', ['Take the Blue Stone Disc', special('Blue Stone Disc')]), to(332));
def(5, ch('Two old men by a fire, roasting meat.', ['Ask them for some food', 295], ['Attack them', 14], ['Ignore them and go on', 132]));
def(6, ch('Light from a portal; stairs going down.', ['Look through the portal', 224], ['Go on to the stairs', 166]));
def(7, ch('A dark exit has opened in the north wall.', ['Try the new exit', 145], ['Try to open the door you came in by', 242]));
def(8, flag('oil'), note('You have Baknar oil in your skin for the rest of this adventure. It takes no space.'), to(325));
def(9, end('dead', 'Vonotar\'s will drives you to your death.'));
def(10, iff('!pack', [ch('The pack could serve as your Backpack.', ['Take it as your Backpack', [{t:'getPack'}]], ['Leave it', []])]),
  ch('Four glass vials. You may examine each liquid only once.', ['The red liquid', 90, '!f:v_r'], ['The orange liquid', 171, '!f:v_o'], ['The green liquid', 289, '!f:v_g'], ['The black liquid', 225, '!f:v_b'], ['Leave the chamber and go on north', 126]));
def(11, ch('Ask him about Ragadorn.', ['Who rules Ragadorn now?', 141], ['What is the river that divides the city?', 159], ['What is the tavern in Barnacle Street called?', 234]));
def(12, meals(3), item('Sleeping Furs'), item('Rope'), note('Sleeping Furs and the Rope each fill two places in your Backpack. The dogs and sledges are left behind.'),
  meal({noHunt:true, q:'Your evening Meal (deduct it)'}), ch('A roar outside the tent.', ['Draw your weapon and investigate', 180], ['Hold your breath and keep still', 259]));
def(13, ch('A man kneels in a chalked pentacle.', ['Pull the lever and open the door', 128], ['Leave him and explore the main corridor', 254]));
def(14, fight(ib(15, 14), {win:309, note:'You kill one before the other fights back.'}));
def(15, ch('The keyhole of the chest.', ['Use Mind Over Matter', 185, MOM], ['Try a Dagger or the Bone Sword', 86, 'w:Dagger|w:Bone Sword|has:Bone Sword'], ['Leave the chamber and take the stairs', 323, ['!' + MOM, '!w:Dagger', '!w:Bone Sword', '!has:Bone Sword']]));
def(16, iff('pack', [lose(2, 'pack', 'The door crushes two things in your Backpack: choose which')]), to(63));
def(17, ch('The first signs of snow-blindness.', ['Blindfold your eyes until camp', 62], ['Risk the snow-blindness', 251]));
def(18, ep(-3, 'the cyclone\'s cold'), lose(1, 'wield', 'Your weapon is lost in the cyclone: choose the one you struck with'), ch('The cyclone drives you back.', ['Try to escape to the dark archway', 211], ['Keep retreating into the corner', 95]));
def(19, ch('Ice Barbarians watch from a ridge.', ['Press on and try to outrun them', 327], ['Attack them before they warn others', 307]));
def(20, to(254));
def(21, ep(-2, 'the fall'), note('The Kanu-dogs and your sledge with its provisions are lost.'), ep(-1, 'half rations'), to(325));
def(22, to(323));
def(23, to(235));
def(24, drop('Diamond'), to(332));
def(25, opt('A Blue Stone Triangle on a chain.', ['Take the Blue Stone Triangle', special('Blue Stone Triangle')]), to(284));
def(26, opt('A Bone Sword.', ['Take a Bone Sword', weapon('Bone Sword')]), opt('A Dagger of bone.', ['Take the Dagger', weapon('Dagger')]), opt('A Mace of bone.', ['Take the Mace', weapon('Mace')]),
  ch('Gold Bracelets on their wrists.', ['Use Sixth Sense', 231, SIX], ['Put on a Bracelet', [special('Gold Bracelet'), to(187)]], ['Leave the Bracelets and go on', 63]));
def(27, cold(2), ch('No shelter from the wind.', ['Push on and search for shelter', 314], ['Dig a hole in the snow and shelter here', 205]));
def(28, ch('A junction in the distance.', ['Drag the body into the light and search it', 210], ['Close the cell and press on to the junction', 215]));
def(29, iff(SOMM, [to(43)], [iff('disc:Mind Over Matter', [to(121)], [rn('Pick a number: your trapped foot', [1, 4, 226], [5, 9, 266], [0, 0, 312])])]));
def(30, ch('A secret door to a lit corridor.', ['Examine the closed door to your right', 203], ['Head left to the junction', 276]));
def(31, ch('The statue rises from the altar.', ['Attack the statue', 150], ['Dodge past it to the archway', 306]));
def(32, iff('f:kalk2', [fight([kalk('Kalkoth 1', 11, 35), kalk('Kalkoth 2', 10, 32)], {loseAt:1, loseAtTo:66, win:25, note:'You killed one of these three before: only two are left. Lose any Endurance at all and the venom takes you.'})],
  [fight([kalk('Kalkoth 1', 11, 35), kalk('Kalkoth 2', 10, 32), kalk('Kalkoth 3', 8, 30)], {loseAt:1, loseAtTo:66, win:25, note:'One at a time. Lose any Endurance at all and the venom takes you.'})]));
def(33, ep(-1, 'an arrow grazes your shoulder'), ch('A blizzard is coming: find shelter.', ['Use Tracking or Sixth Sense', 348, TRACK + '|' + SIX], ['Search to the north', 27], ['Search to the south', 314]));
def(34, to(350));
def(35, to(291));
def(36, ch('Mist hides the archway.', ['Use Sixth Sense (you are a Guardian, with 7 Disciplines)', 341, [SIX, GUARD]], ['Use Sixth Sense', 124, [SIX, '!' + GUARD]], ['Prepare for attack and pass through', 264, '!' + SIX]));
def(37, end('dead', 'You fall into a fissure in the dark.'));
def(38, iff('!pack', [ch('An old fur Backpack.', ['Take it as your Backpack', [{t:'getPack'}]], ['Leave it', []])]), opt('A long coil of Rope (two places in your Backpack).', ['Take the Rope', item('Rope')]), to(237));
def(39, to(173));
def(40, ch('The tunnel splits in two.', ['Use Tracking', 255, TRACK], ['Take the left tunnel', 125], ['Take the right tunnel', 184]));
def(41, note('You may keep the Blue Stone Triangle.'), to(221));
def(42, ch('The Sommerswerd will cut through, in time.', ['Keep cutting at the door', 294], ['Give up and take the northern passage', 145]));
def(43, ep(-1, 'half rations'), note('The dogs, the sledge and its provisions are lost.'), to(325));
def(44, ch('Two Ice Barbarians by a cauldron of gruel.', ['Pour in the Potion of Black Graveweed', 79, 'has:Potion of Black Graveweed'], ['Pour in the Potion of Green Gallowbrush', 157, 'has:Potion of Green Gallowbrush'], ['Open the secret door and attack', 270, ['!has:Potion of Black Graveweed', '!has:Potion of Green Gallowbrush']]));
def(45, ch('A chest with a keyhole in a carved face.', ['Use the Ornate Silver Key', 303, 'has:Ornate Silver Key'], ['You have no such Key', 15, '!has:Ornate Silver Key']));
def(46, to(269));
def(47, to(323));
def(48, ch('He has not seen you.', ['Tiptoe away along the northern corridor', 215], ['Attack him from behind', 260]));
def(49, {t:'dropAll', what:'pack'}, note('Your Backpack is still in your tent: you have your Weapons, Gold Crowns and Special Items only.'),
  ch('The passage splits in two.', ['Use Tracking', 342, TRACK], ['Follow the left passage', 284], ['Follow the right passage', 199]));
def(50, ch('The west corridor.', ['You have a Glowing Crystal', 139, 'has:Glowing Crystal'], ['You do not', 189, '!has:Glowing Crystal']));
def(51, ch('The Doomwolves sleep deeply.', ['Enter the cell of Doomwolves', 285], ['Leave and go down the stairs', 261]));
def(52, ch('The crystal mound comes alive.', ['Evade it and run to the stone door', 169], ['Fight it', 265]));
def(53, end('dead', 'The closing door crushes your legs.'));
def(54, rnm('Pick a number: breaking the seal', [[3, MOM + '|' + MB]], 'Mind Over Matter or Mindblast adds 3', [0, 4, 250], [5, 12, 268]));
def(55, ep(-5, 'frostbite'), cs(-2, 'frostbite (for the rest of your life)', {init:true}), to(182));
def(56, to(192));
def(57, ch('Your vision blurs in the glare.', ['Use Healing', 17, HEAL], ['Go on', 251, '!' + HEAL]));
def(58, to(252));
def(59, opt('A Blue Stone Triangle on a neck chain.', ['Keep the Blue Stone Triangle', special('Blue Stone Triangle')]), to(235));
def(60, ch('Blue energy arcs between the staves; the statue stirs.', ['Attack it before it rises', 150], ['Keep still and prepare for combat', 31], ['Run for the dark archway', 306]));
def(61, end('fail', 'You escape on the wind sledge and reach the Cardonal ten days later: the mission has failed. This ending does not count as a completion.'));
def(62, ep(-3, 'a night of ice and slush'), to(167));
def(63, ch('Stairs up, and a closed door with a lever.', ['Climb the stairs', 323], ['Investigate the door', 246]));
def(64, ch('Danger lies along both tunnels; the north is quickest.', ['Take the north tunnel', 321], ['Take the west tunnel', 275]));
def(65, to(306));
def(66, end('dead', 'The Kalkoth\'s venom paralyses you.'));
def(67, ch('He begs you to free him.', ['Lower your Rope to him', 328, ROPE], ['Go on to the stairs', 166]));
def(68, fight(ib(18, 28), {win:186}));
def(69, ch('A patrol of six Ice Barbarians.', ['Use Camouflage', 222, CAM], ['Run down the stairs and hide', 108], ['Run back and take the north corridor', 198]));
def(70, ch('You cling to the rock-face.', ['You have Baknar oil in your skin', 209, OIL], ['You have none', 339, '!' + OIL]));
def(71, to(320));
def(72, to(227));
def(73, rn('Pick a number: the ice bridge', [0, 7, 119], [8, 9, 136]));
def(74, rn('Pick a number: has he seen you?', [0, 4, 48], [5, 9, 287]));
def(75, ch('Baknar tracks, but which tunnel?', ['Take the left tunnel', 235], ['Take the right tunnel', 114]));
def(76, ch('Three sleeping Doomwolves and a guard.', ['Use Hunting or Animal Kinship', 51, HUNT + '|' + AK], ['Open the door and attack', 137], ['Back away and go down the stairs', 261]));
def(77, ep(-1, 'the graveweed vapour'), to(10));
def(78, fight(foe('Baknar', 19, 30), {win:245}));
def(79, drop('Potion of Black Graveweed'), ep(6, 'Loi-Kymar\'s herbs'), to(301));
def(80, rn('Pick a number: your dive', [0, 1, 123], [2, 9, 59]));
def(81, ch('Mutated Ice Barbarians come for you.', ['Run north', 198], ['Run south', 69]));
def(82, ch('Animal noises ahead.', ['Use Animal Kinship', 329, AK], ['Draw your weapon and charge', 138], ['Creep closer and spy', 107]));
def(83, iff('!' + MSH, [ep(-2, 'the controller\'s Mindforce (no Mindshield)')]), fight(foe('Ice Barbarian Mutants', 18, 24, {mbImmune:true}), {win:313, note:'Fight them as one enemy. Immune to Mindblast.'}));
def(84, iff('!has:Blue Stone Triangle', [special('Blue Stone Triangle')]), to(221));
def(85, ch('Torchlight from a crack in the rocks.', ['Use Sixth Sense', 98, SIX], ['Investigate the light', 49], ['Ignore it and return to the tent', 212]));
def(86, ch('Which blade do you use?', ['The Dagger', [flag('pick86', 'Dagger')], 'w:Dagger'], ['The Bone Sword', [flag('pick86', 'Bone Sword')], 'w:Bone Sword|has:Bone Sword']),
  rnm('Pick a number: picking the lock', [[3, 'ws86']], 'Weaponskill with the blade you use adds 3', [0, 7, 47], [8, 12, 194]));
def(87, ch('Stairs, and a closed door with a lever.', ['Climb the stairs', 323], ['Investigate the room', 246]));
def(88, fight(foe('Javek', 15, 15, {mbImmune:true}), {win:269, lossPick:{where:'your padded arm', q:'Pick a number: the Javek\'s fangs (0–8 harmless, 9 deadly)', tbl:[[0, 8, []], [9, 9, [end('dead', 'The Javek\'s venom stops your heart.')]]]},
  note:'Immune to Mindblast. When you would lose Endurance, you lose none; instead pick a number: 9 means the venom has reached you.'}));
def(89, fight([foe('Doomwolf 1', 15, 24), foe('Doomwolf 2', 14, 23), foe('Doomwolf 3', 14, 20)], {win:161, note:'One at a time.'}));
def(90, flag('v_r'), ch('The red liquid.', ['Use Healing', 233, HEAL], ['Discard it and go back to the vials', 10, '!' + HEAL]));
def(91, flag('oil'), note('You have Baknar oil in your skin for the rest of this adventure. It takes no space.'), to(134));
def(92, ch('A wide fissure cuts the passage.', ['Use your Rope', 133, ROPE], ['Go back and take the other passage', 297]));
def(93, end('dead', 'Vonotar\'s will drives you onto the blade of the Sommerswerd.'));
def(94, rn('Pick a number: the icy water', [0, 6, [ep(-3, 'the icy water'), to(176)]], [7, 9, [end('dead', 'You drown in the icy river.')]]));
def(95, end('dead', 'The Ice Demon claims your body.'));
def(96, rnm('Pick a number: has your Camouflage hidden you?', [[2, OIL]], 'Baknar oil adds 2', [0, 8, 59], [9, 11, 214]));
def(97, ch('An Ice Barbarian guards the stairs.', ['Throw the Diamond to distract him', 24, 'has:Diamond'], ['Distract him with Gold Crowns', 152, 'gold>=1'], ['Attack him', 208]));
def(98, ch('Something lurks in the fissure.', ['Explore the fissure', 49], ['Return to the tent', 212]));
def(99, unflag('noPot'), fight(und('Helghast', 22, 30), {win:230, mindforce:2, noPotion:true, note:'Undead: the Sommerswerd doubles its losses. Immune to Mindblast. Without Mindshield you lose 2 Endurance each round. You cannot drink a potion first.'}));
def(100, ch('No sign of Vonotar here.', ['Go down the spiral staircase', 148], ['Climb the stairs to the arch', 61]));
def(101, to(235));
def(102, opt('A Stone Effigy of a tentacled creature.', ['Keep the Effigy', special('Effigy')]), ch('The buttons.', ['Press the buttons again', 65], ['Leave the temple', 306]));
def(103, fight(foe('Baknar', 19, 30), {win:305}));
def(104, ch('A great door with a slot in the wall beside it.', ['Use the Blue Stone Disc', 135, 'has:Blue Stone Disc'], ['Go back along the corridor and head south', 330, '!has:Blue Stone Disc']));
def(105, ch('The caverns of Kalte: tunnels north and west.', ['Use Sixth Sense', 64, SIX], ['Explore the north tunnel', 321], ['Explore the west tunnel', 275]));
def(106, fight(foe('Ice Barbarians', 19, 36, {mbImmune:true}), {win:338, evade:{after:0, to:145}, note:'Fight them as one enemy. Immune to Mindblast. You may evade at any time back through the chamber and out by the north passage.'}));
def(107, ch('Kalkoth, squabbling.', ['You have Baknar oil in your skin', 202, OIL], ['Go back to the other tunnel', 284, '!' + OIL], ['Attack them', 138, '!' + OIL]));
def(108, fight(ib(16, 24), {win:282, evade:{after:1, to:[ch('Up the stairs: which way?', ['South (right)', 330], ['North (left)', 198])]}, note:'You may evade after one round by running up the stairs.'}));
def(109, to(235));
def(110, ch('The door begins to close behind you.', ['Dive through the shrinking gap', 283], ['Stay where you are', 256]));
def(111, ch('A wide lit corridor beyond the secret door.', ['Investigate the junction', 254], ['Close the door and go on along the dark tunnel', 336]));
def(112, to(291));
def(113, to(63));
def(114, ch('A Baknar asleep on a dais of ice.', ['Use Hunting', 279, HUNT], ['Creep past it', 23], ['Attack it', 101]));
def(115, ch('A small box of carved bone among the bones.', ['Open the box', 218], ['Leave it and examine the fortress door', 52]));
def(116, drop('Glowing Crystal'), drop('Red Potion of Laumspur'), note('The Glowing Crystal was a Doomstone. The Laumspur has saved you.'), to(97));
def(117, ch('A thin ice bridge over the gorge.', ['Risk taking the sledge across', 73], ['Unload the sledge and ferry the equipment across', 162], ['Leave the sledge and go on foot', 223]));
def(118, to(56));
const SLEDGE = (q) => [ch(q + ': how much food?', ['5 Meals', meals(5)], ['4 Meals', meals(4)], ['3 Meals', meals(3)], ['2 Meals', meals(2)], ['1 Meal', meals(1)], ['No food', []]),
  opt('Sleeping Furs (two places in your Backpack).', ['Take the Sleeping Furs', item('Sleeping Furs')]), opt('A Tent (three places).', ['Take the Tent', item('Tent')])];
def(119, note('The sledge runner is broken: you must leave the sledge.'), ...SLEDGE('From the sledge'), opt('A Rope (two places).', ['Take the Rope', item('Rope')]),
  ch('Dyce hangs from the edge of the bridge.', ['Try to rescue Dyce', 19], ['It is too dangerous', 257]));
def(120, ch('The Ice Demon is gone.', ['Search the altar and alcove', 274], ['Leave by the northern archway', 306]));
def(121, ep(-1, 'half rations'), note('The dogs, the sledge and most of the food are lost.'), to(325));
def(122, to(173));
def(123, fight(foe('Kalkoth', 11, 30), {loseAt:1, loseAtTo:66, win:174, note:'Lose any Endurance at all and the venom takes you.'}));
def(124, to(264));
def(125, ch('A Kalkoth comes; the only way out is across the frozen lake.', ['Use Camouflage', 96, CAM], ['Run across the lake', 322], ['Stand and fight', 207]));
def(126, ch('A closed door, and stairs going up.', ['Investigate the door', 246], ['Go on up the stairs', 323]));
def(127, ch('The Helm is magical and not evil.', ['Take the Helm and put it on', 308], ['Leave it and take the stairs', 323]));
def(128, ch('A circle of binding: only broken from outside.', ['Wipe away the circle and free him', 170], ['Ask him about Ragadorn first (only if you have been there)', 11, 'f:ragadorn|!f:knowR'], ['Close the door and go back to the corridor', 254]));
def(129, cold(3, 'the mountain wind (no Baknar oil)'), to(155));
def(130, ch('A corridor runs north and south.', ['Go north', 198], ['Go south', 69]));
def(131, ch('The buttons are an old lock, perhaps a trap.', ['Press the buttons', 227], ['Leave the temple', 306]));
def(132, fn('hunger132'), ch('A two-headed serpent follows you.', ['Use Tracking or Animal Kinship', 229, TRACK + '|' + AK], ['Go on', 88, ['!' + TRACK, '!' + AK]]));
def(133, ch('A M\'lare bowl hangs above the fissure.', ['Tie your Rope to it and swing across', 201], ['Go back and take the other route', 297]));
def(134, rn('Pick a number: the next day', [0, 3, 57], [4, 6, 188], [7, 9, 331]));
def(135, to(100));
def(136, end('dead', 'The ice bridge gives way.'));
def(137, fight(foe('Ice Barbarian + Doomwolf', 30, 30), {win:28, mbHalf:true, note:'You kill two Doomwolves first. Fight these two as one enemy. Partly immune to Mindblast: it adds only 1.'}));
def(138, flag('kalk2'), fight([kalk('Kalkoth 1', 11, 35), kalk('Kalkoth 2', 10, 32)], {loseAt:1, loseAtTo:66, win:25, evade:{after:0, to:277}, note:'You kill one before they turn. One at a time. Lose any Endurance at all, even as you evade, and the venom takes you.'}));
def(139, ch('The Glowing Gem burns your side.', ['You have a Red Potion of Laumspur', 116, 'has:Red Potion of Laumspur'], ['You do not', 239, '!has:Red Potion of Laumspur']));
def(140, ep(-2, 'the boy\'s knife'), to(68));
def(141, ch('"Killean the Overlord."', ['Wipe away the pentagram and free him', 170], ['Close the door and go back', 254]));
def(142, rn('Pick a number: the overhanging rock', [0, 5, 284], [6, 9, 32]));
def(143, end('dead', 'You fall into the moat.'));
def(144, end('dead', 'You fall into the crevasse.'));
def(145, ch('A skeleton with a black sword at the foot of the stairs.', ['Ignore it and climb the stairs', 36], ['Attack the skeleton', 278]));
def(146, iff(SOMM, [to(43)], [iff('disc:Mind Over Matter', [to(121)], [rn('Pick a number: your trapped foot', [1, 4, 226], [5, 9, 266], [0, 0, 312])])]));
def(147, fight(foe('Kalkoth', 10, 28), {loseAt:1, loseAtTo:66, win:84, note:'Lose any Endurance at all and the venom takes you.'}));
def(148, end('dead', 'The patrol cuts you down on the stairs.'));
def(149, rnm('Pick a number: dodging the lance', [[2, TRACK + '|' + HUNT + '|' + SIX]], 'Tracking, Hunting or Sixth Sense adds 2', [0, 4, 286], [5, 11, 333]));
def(150, cold(2, 'the sudden cold (no Baknar oil)'), iff(SOMM, [to(120)], [ch('An Ice Demon.', ['Use the Firesphere', 310, 'has:Firesphere'], ['Attack the cyclone with a weapon', 18, 'armed'], ['Try to escape to the distant archway', 211])]));
def(151, ch('You cling to the rock-face.', ['You have Baknar oil in your skin', 209, OIL], ['You have none', 339, '!' + OIL]));
def(152, fn('throw152'));
def(153, end('dead', 'The horror swallows you whole.'));
def(154, ch('A dark exit has opened in the north wall.', ['Explore the new exit', 145], ['Try to open the door you came in by', 242]));
def(155, meal({noHunt:true}), rnm('Pick a number: the ice staircase', [[-2, 'end<10'], [1, 'end>20']], 'Endurance under 10 takes 2 away; over 20 adds 1', [-2, 2, 248], [3, 10, 191]));
def(156, opt('A sleeping potion of Gallowbrush.', ['Keep the Potion of Green Gallowbrush', item('Potion of Green Gallowbrush')]), to(10));
def(157, drop('Potion of Green Gallowbrush'), ep(6, 'Loi-Kymar\'s herbs'), to(301));
def(158, fight(foe('Ice Barbarian Scout', 20, 28), {rounds:1, onRound:'cmp158', note:'One round only, then his skis carry him past. Who loses more?'}));
def(159, ch('"The Ragad."', ['Wipe away the pentagram and free him', 170], ['Close the door and go back', 254]));
def(160, ch('A Baknar is after the dogs.', ['Use Hunting', 204, HUNT], ['Use Animal Kinship', 318, AK], ['Leave the tent and attack it', 78, ['!' + HUNT, '!' + AK]]));
def(161, fight(ib(17, 29, {mbImmune:true}), {win:210, note:'Immune to Mindblast.'}));
def(162, ch('Dyce clings to the ice.', ['Try to save Dyce', 19], ['There is no way to save him', 257]));
def(163, ch('The lever works the door.', ['Enter the room and investigate', 38], ['Go on along the east passage', 237]));
def(164, fight(und('Akraa\'Neonor', 23, 50, {mbImmune:false}), {win:272, winIn:5, winLate:324, note:'Undead: the Sommerswerd doubles its losses. Win in five rounds or less to save Loi-Kymar.'}));
def(165, to(68));
def(166, ch('A secret door, and a tunnel north.', ['Open the door', 111], ['Go on along the tunnel', 336]));
def(167, rn('Pick a number: on the glacier', [0, 6, 85], [7, 9, 300]));
def(168, to(60));
def(169, ch('A triangle cut in a granite block.', ['Use the Blue Stone Triangle', 41, 'has:Blue Stone Triangle'], ['You have none', 265, '!has:Blue Stone Triangle']));
def(170, flag('noPot'), ep(-6, 'the Helghast\'s fingers at your throat'), ch('It is a Helghast.', ['You have the Sommerswerd', 304, SOMM], ['You do not', 175, '!' + SOMM]));
def(171, flag('v_o'), ch('The orange liquid.', ['Use Sixth Sense or Weaponskill', 311, SIX + '|' + WS], ['Discard it and go back to the vials', 10, ['!' + SIX, '!' + WS]]));
def(172, to(134));
def(173, ch('Vonotar sends the monster from the moat.', ['You have an Effigy', 34, 'has:Effigy'], ['You have the Sommerswerd', 164, ['!has:Effigy', SOMM]], ['You have neither', 200, ['!has:Effigy', '!' + SOMM]]));
def(174, to(322));
def(175, unflag('noPot'), end('dead', 'Without the Sommerswerd, the Helghast cannot be harmed.'));
def(176, ch('The smell of cooked meat.', ['Investigate the chamber', 5], ['Ignore it and go on', 132]));
def(177, opt('A poison of distilled Graveweed.', ['Keep the Potion of Black Graveweed', item('Potion of Black Graveweed')]), to(10));
def(178, to(105));
def(179, rn('Pick a number: disguised in Ice Barbarian furs', [0, 4, 39], [5, 9, 296]));
def(180, fight(foe('Kalkoth', 11, 35), {loseAt:1, loseAtTo:129, win:70, onRound:'fenor', note:'Fenor stabs it: it loses 3 more Endurance each round. Lose any Endurance at all and turn to 129.'}));
def(181, ch('He does not move from his post.', ['Throw Gold Crowns again', 152, 'gold>=1'], ['Attack the guard', 208], ['Go back past the junction to the west corridor', 189]));
def(182, ch('Two tunnels, with strange tracks.', ['Use Tracking', 75, TRACK], ['Take the right tunnel', 114], ['Take the left tunnel', 235]));
def(183, rnm('Pick a number: your twisted ankle', [[2, HUNT]], 'Hunting adds 2', [0, 3, 89], [4, 11, 215]));
def(184, ch('Two long-dead men in furs.', ['Search the corpses', 298], ['Leave by the far tunnel', 315], ['Go back and take the other tunnel', 125]));
def(185, rnm('Pick a number: your mind against the lock', [[2, SIX]], 'Sixth Sense adds 2', [0, 4, 22], [5, 11, 326]));
def(186, to(320));
def(187, ch('A Mindforce attacks you through the Bracelet.', ['Use Mindshield', 258, MSH], ['You have no Mindshield', 93, '!' + MSH]));
def(188, ch('A crevasse eight feet wide.', ['Unload the sledges and use them as a bridge', 232], ['Jump across with the dogs, then pull the sledges', 346]));
def(189, ch('A huge stone door that hums and rumbles.', ['Pull the lever and enter', 292], ['Go back to the junction and take the east passage', 97]));
def(190, ch('A blizzard is coming: find shelter.', ['Use Tracking or Sixth Sense', 348, TRACK + '|' + SIX], ['Search to the north', 27, ['!' + TRACK, '!' + SIX]], ['Search to the south', 314, ['!' + TRACK, '!' + SIX]]));
def(191, to(40));
def(192, ch('Loi-Kymar leads the way.', ['You have a Glowing Crystal', 267, 'has:Glowing Crystal'], ['You do not', 44, '!has:Glowing Crystal']));
def(193, ep(-2, 'falls in the dark'), to(235));
def(194, ch('A magnificent Silver Helm.', ['Use Sixth Sense', 127, SIX], ['Wear the Helm', 308], ['Leave it and take the stairs', 323]));
def(195, to(21));
def(196, fn('noWeapons'), ep(-2, 'ice and stone'), to(306));
def(197, ch('Two sleeping creatures; a passage north beyond them.', ['Creep past them to the tunnel', 125], ['Go back and take the other tunnel', 235], ['Attack the sleeping creatures', 109]));
def(198, end('dead', 'The mob of mutants overwhelms you.'));
def(199, ch('A grotto with a cave beneath the waterfall.', ['Enter the cave', 82], ['Go back and take the other tunnel', 284]));
def(200, fight(und('Akraa\'Neonor', 22, 50, {mbImmune:false}), {win:272, winIn:7, winLate:324, note:'Win in seven rounds or less to save Loi-Kymar.'}));
def(201, ch('Carvings of skeletons; a raised lever.', ['Pull the lever and open the door', 110], ['Go on along the passage', 63]));
def(202, ch('The Kalkoth smell the Baknar oil.', ['Stand and fight', 263], ['Turn and run', 277]));
def(203, ch('The old man in blue robes.', ['Pull the lever and open the door', 56], ['Ignore him and go on to the junction', 276]));
def(204, to(134));
def(205, end('dead', 'The blizzard buries your shelter.'));
def(206, ep(-1, 'the drop into the corridor'), ch('An Ice Barbarian; a corridor north.', ['Use Camouflage', 74, CAM], ['Run for the north corridor', 183], ['Attack him before he raises the alarm', 161]));
def(207, ch('The Kalkoth charges from the tunnel.', ['Dive aside as it leaps', 80], ['Stand and fight', 253]));
def(208, fight(ib(17, 30), {win:4, winIn:4, winLate:81, note:'Win within four rounds and you can hide the body before others come.'}));
def(209, ep(-2, 'a night on the rock-face'), to(155));
def(210, opt('A Bone Sword.', ['Take the Bone Sword', weapon('Bone Sword')]), ch('A Gold Bracelet on his wrist.', ['Use Sixth Sense', 316, SIX], ['Put on the Gold Bracelet', [special('Gold Bracelet'), to(236)]], ['Leave it and go on to the junction', 215]));
def(211, rnm('Pick a number: clawing along the wall', [[-3, 'end<10']], 'Endurance under 10 takes 3 away', [-3, 3, 95], [4, 9, 196]));
def(212, to(238));
def(213, to(252));
def(214, ep(-2, 'the Kalkoth\'s claws'), ch('Only the lake offers escape.', ['Run across the lake', 322], ['Fight it', 123]));
def(215, ch('A short passage to a closed door.', ['Investigate the door', 13], ['Go on north along the corridor', 254]));
def(216, ch('A scout charges you with a lance.', ['Fight him', 158], ['Try to escape', 149]));
def(217, ep(-10, 'the exploding monolith'), to(154));
def(218, opt('A beautiful Diamond.', ['Keep the Diamond', special('Diamond')]), to(52));
def(219, to(349));
def(220, ch('Your sledge balances on the edge.', ['Crawl with Fenor to the rear of the sledge', 146], ['Leap clear onto the cracked ice', 29]));
def(221, ch('A junk-filled room and a lever.', ['Enter and investigate', 38], ['Pull the lever', 163], ['Explore east along the passage', 237]));
def(222, to(330));
def(223, note('Dyce takes the sledge and dogs back to the Cardonal.'), ...SLEDGE('From the sledge'), opt('A Long Rope (two places).', ['Take the Long Rope', item('Long Rope')]),
  ch('Ice Barbarians watch from a ridge.', ['Press on to Ikaya', 327], ['Attack them before they warn others', 307]));
def(224, ch('A man kneels in a pentagram below.', ['Call to him', 67], ['Stay silent and go on to the stairs', 166]));
def(225, flag('v_b'), ch('The black vial is sealed with wax.', ['Break the seal', 54], ['Leave it and go back to the vials', 10]));
def(226, ep(-1, 'half rations'), note('The dogs, the sledge and most of the food are lost.'), to(325));
def(227, iff(MOM, [flag('mom227'), note('With Mind Over Matter you press the buttons without touching them.')]), ch('In what order?', ['Left, then right', 102], ['Right, then left', 334], ['Both together', 299]));
def(228, to(173));
def(229, ch('A Javek, a deadly two-headed snake.', ['Use the Firesphere', 46, 'has:Firesphere'], ['Prepare to fight', 88]));
def(230, to(166));
def(231, ch('These Bracelets are worn by force.', ['Put on a Bracelet', [special('Gold Bracelet'), to(187)]], ['Leave them and go on', 63]));
def(232, rn('Pick a number: on the glacier', [0, 6, 85], [7, 9, 300]));
def(233, opt('Distilled Laumspur: restores 5 Endurance.', ['Keep the Red Potion of Laumspur', item('Red Potion of Laumspur')]), to(10));
def(234, ch('"The Rusty Anchor Inn."', ['Wipe away the pentagram and free him', 170], ['Close the door and go back', 254]));
def(235, ch('Ikaya, the ice fortress.', ['Cross the hall and examine the stone door', 52], ['Search the bone-littered floor', 115]));
def(236, ch('A Mindforce attacks you through the Bracelet.', ['Use Mindshield', 345, MSH], ['You have no Mindshield', 9, '!' + MSH]));
def(237, meal({noHunt:true}), ch('The passage branches east and west.', ['Take the east passage', 92], ['Take the west passage', 297]));
def(238, to(117));
def(239, end('dead', 'The Doomstone kills you.'));
def(240, to(284));
def(241, fight(ib(18, 28), {win:186, safe:2, note:'He is on his knees: you lose no Endurance in the first two rounds.'}));
def(242, ch('The door is smooth inside.', ['Use the Sommerswerd', 42, SOMM], ['Leave by the passage in the north wall', 145, '!' + SOMM]));
def(243, to(235));
def(244, ch('Something is trapped in the statue.', ['Strike the statue with a weapon', 150, 'armed'], ['Leave by the northern archway', 306]));
def(245, ch('Irian offers you Baknar oil.', ['Accept it', 91], ['Refuse it', 172]));
def(246, ch('A granite chest in an empty chamber.', ['Examine the chest', 45], ['Ignore it and go up the stairs', 323]));
def(247, ch('He is a Sommlending from Toran.', ['Lower your Rope and rescue him', 118, ROPE], ['Go on along the passage', 30]));
def(248, end('dead', 'You fall from the ice staircase.'));
def(249, to(104));
def(250, ch('The black liquid spills.', ['You have visited the Graveyard of the Ancients (in Flight from the Dark)', 77, 'f:graveyard|!f:knowG'], ['Discard the broken glass and go back to the vials', 10, '!f:graveyard']));
def(251, ep(-2, 'snow-blindness'), to(62));
def(252, to(350));
def(253, end('dead', 'The Kalkoth knocks you onto the thin ice.'));
def(254, ch('An old man in a cell, in filthy blue robes.', ['Open the cell door', 56], ['Ignore him and go on', 276]));
def(255, ch('Left goes north, right goes east; Ikaya is fifty miles north.', ['Take the left tunnel', 125], ['Take the right tunnel', 184]));
def(256, ch('The monolith is cracking.', ['Prepare for combat', 217], ['Press into a corner under your cloak', 7]));
def(257, ch('Ice Barbarians watch from a ridge.', ['Press on and try to outrun them', 327], ['Attack them before they raise the alarm', 307]));
def(258, drop('Gold Bracelet'), {t:'rn', q:'Pick a number: the Bracelet\'s pain (0 counts as 10)', zero10:true, k:'b258', disc:[[-2, HUNT + '|' + SIX]], addHint:'Hunting or Sixth Sense takes 2 away', tbl:[[-2, 10, [fn('lose258')]]]}, to(63));
def(259, fight(foe('Kalkoth', 11, 35), {loseAt:1, loseAtTo:129, win:151, note:'Lose any Endurance at all and turn to 129.'}));
def(260, fight(ib(17, 29, {mbImmune:true}), {win:210, safe:2, note:'You strike twice before he can react: you lose no Endurance in the first two rounds. Immune to Mindblast.'}));
def(261, to(290));
def(262, iff(SIX, [to(71)], [rn('Pick a number: holding the child', [0, 6, 320], [7, 9, 140])]));
def(263, fight([kalk('Kalkoth 1', 11, 35), kalk('Kalkoth 2', 10, 32), kalk('Kalkoth 3', 8, 30)], {loseAt:1, loseAtTo:66, win:25, evade:{after:0, to:277}, note:'One at a time. Lose any Endurance at all, even as you evade, and the venom takes you. You may evade at any time.'}));
def(264, ch('A temple floor of quartz and granite.', ['Cross to the staircase', 60], ['Step only on the quartz', 168], ['Step only on the granite', 244]));
def(265, fight(foe('Crystal Frostwyrm', 15, 30, {mbImmune:true}), {win:3, note:'Immune to Mindblast.'}));
def(266, to(21));
def(267, drop('Glowing Crystal'), to(44));
def(268, ch('The vapour is sharp and pungent.', ['You have visited the Graveyard of the Ancients (in Flight from the Dark)', 177, 'f:graveyard|!f:knowG'], ['Stopper the vial, leave it and go back to the vials', 10, '!f:graveyard']));
def(269, ch('A huge hall; the wind blows through fissures far above.', ['Climb towards the fissures', 335], ['Press on to find an exit across the hall', 182]));
def(270, fight(ib(14, 25), {win:340, note:'You kill one before the other reacts.'}));
def(271, ch('The scout is down; his child lies in the snow.', ['Attack the scout before he recovers', 241], ['Grab the child as a hostage and escape', 262]));
def(272, iff(SOMM, [to(213)], [rn('Pick a number: Vonotar\'s cone of frost', [0, 3, 143], [4, 9, 58])]));
def(273, ch('Camp for the night.', ['Use Sixth Sense', 35, SIX], ['Go to sleep', 112, '!' + SIX]));
def(274, ch('Two stone buttons rise from the altar.', ['Use Sixth Sense', 131, SIX], ['Press the buttons', 227], ['Leave the temple', 306]));
def(275, ch('Two large furry creatures asleep.', ['Use Hunting, Tracking or Animal Kinship', 293, HUNT + '|' + TRACK + '|' + AK], ['Go on', 197, ['!' + HUNT, '!' + TRACK, '!' + AK]]));
def(276, ch('A junction: east or west.', ['Use Hunting or Tracking', 219, HUNT + '|' + TRACK], ['Head east', 349], ['Go west', 50]));
def(277, ch('A slab of silvery mineral over the cave mouth.', ['Strike the outcrop to block the cave', 142, 'armed'], ['Stand and fight as they come out', 32, '!armed']));
def(278, to(36));
def(279, to(235));
def(280, ep(-1, 'the acid on the Key'), opt('The Ornate Silver Key, wiped in the snow.', ['Keep the Key', special('Ornate Silver Key')]), to(344));
def(281, to(325));
def(282, opt('A Spear.', ['Take the Spear', weapon('Spear')]), opt('A Blue Stone Disc.', ['Keep the Blue Stone Disc', special('Blue Stone Disc')]), ch('At the top of the stairs.', ['Go left (north)', 104], ['Go right (south)', 330]));
def(283, rnm('Pick a number: the closing gap', [[3, HUNT]], 'Hunting adds 3', [0, 4, 53], [5, 7, 16], [8, 12, 113]));
def(284, rnm('Pick a number: jumping the ice-floes', [[2, HUNT], [-2, 'end<8']], 'Hunting adds 2; Endurance under 8 takes 2 away', [-2, 3, 94], [4, 11, 176]));
def(285, ch('The Ice Barbarian stares at you; the Doomwolves wake.', ['Run back down the stairs', 261], ['Stand and fight', 343]));
def(286, to(68));
def(287, to(161));
def(288, to(167));
def(289, flag('v_g'), ch('The green liquid.', ['Use Animal Kinship, or you are an Aspirant (6 Disciplines) or higher', 156, AK + '|' + ASP], ['Put it down and go back to the vials', 10, ['!' + AK, '!' + ASP]]));
def(290, ch('The temperature drops sharply.', ['Use Sixth Sense (you are a Guardian, with 7 Disciplines)', 341, [SIX, GUARD]], ['Use Sixth Sense', 124, [SIX, '!' + GUARD]], ['Prepare to fight and pass through the misty arch', 264, '!' + SIX]));
def(291, rn('Pick a number: the next day', [0, 4, 103], [5, 9, 220]));
def(292, ch('Four Ice Barbarian mutants come for you.', ['Fight them', 83], ['Flee from this place', 130]));
def(293, ch('Kalkoth, asleep; a passage north beyond them.', ['Creep past them', 125], ['Go back and take the other tunnel north', 235], ['Attack the sleeping creatures', 109]));
def(294, ch('Six hours of labour: you need two Meals.', ['Eat two Meals', [fn('eat2')], 'meals>=2'], ['Go without: lose 6 Endurance', [ep(-6, 'fatigue')]]), to(106));
def(295, flag('ate'), opt('A Firesphere: fire still burns inside.', ['Keep the Firesphere', special('Firesphere')]), to(132));
def(296, fight(foe('Ice Barbarians', 17, 30), {win:173, rounds:3, after:173, note:'The herbs weaken them: after 3 rounds they collapse unconscious, if you are still alive.'}));
def(297, ch('A closed stone door with a lever.', ['Pull the lever and open the door', 317], ['Go on north', 126]));
def(298, opt('A Blue Stone Triangle in a dead hand.', ['Keep the Blue Stone Triangle', special('Blue Stone Triangle')]), ch('The cavern.', ['Leave by the far tunnel', 315], ['Go back and take the other tunnel', 125]));
def(299, iff('!f:mom227', [ep(-2, 'bolts of blue energy')]), ch('The buttons.', ['Try the buttons again', 65], ['Leave the temple', 306]));
def(300, ch('The Myjavik Mountains bar the way.', ['Abandon the dogs and sledges and cross on foot', 12], ['Lose two days and go back to the Viad Glacier', 238]));
def(301, ch('Smoking herbs to silence the guards.', ['Use Camouflage', 122, CAM], ['Use Mind Over Matter', 228, MOM], ['Use Hunting', 347, HUNT], ['You have none of these', 179, ['!' + CAM, '!' + MOM, '!' + HUNT]]));
def(302, rnm('Pick a number: the crevasse floor in the dark', [[2, SIX]], 'Sixth Sense adds 2', [0, 1, 37], [2, 7, 193], [8, 11, 243]));
def(303, drop('Ornate Silver Key'), ch('A magnificent Silver Helm.', ['Use Sixth Sense', 127, SIX], ['Put on the Helm', 308], ['Leave it and take the stairs', 323]));
def(304, unflag('noPot'), fight(und('Helghast', 22, 30), {win:20, mindforce:2, noPotion:true, note:'Undead: the Sommerswerd doubles its losses. Immune to Mindblast. Without Mindshield you lose 2 Endurance each round. You cannot drink a potion first.'}));
def(305, ch('Fenor offers you Baknar oil.', ['Accept it', 8], ['Refuse it', 281]));
def(306, ch('A portal low in the wall above a corridor.', ['Squeeze through and drop into the corridor', 206], ['Go on along the passage', 6]));
def(307, ch('Convoy scouts flee west.', ['Press on to Ikaya', 327], ['Follow the scouts west', 178]));
def(308, special('Silver Helm'), note('The Silver Helm adds 2 to your Combat Skill in combat.'), to(323));
def(309, opt('A Blue Stone Triangle on a chain.', ['Keep the Blue Stone Triangle', special('Blue Stone Triangle')]), flag('ate'), opt('A Firesphere: fire still burns inside.', ['Keep the Firesphere', special('Firesphere')]), to(132));
def(310, ch('The cyclone will not come near the Firesphere.', ['Leave the temple', 306], ['Search the altar and alcove', 72]));
def(311, opt('Alether: +4 Combat Skill for one fight, drunk just before it.', ['Keep the Potion of Alether', item('Potion of Alether')]), to(10));
def(312, end('dead', 'You fall into the crevasse with the sledge.'));
def(313, to(130));
def(314, to(240));
def(315, ch('A crevasse sixty feet wide, with steps cut into its side.', ['Go down the steps', 302], ['Go back to the other tunnel', 125]));
def(316, ch('This Bracelet was worn by force.', ['Put on the Gold Bracelet', [special('Gold Bracelet'), to(236)]], ['Leave it and go on to the junction', 215]));
def(317, ch('Shelves of bottles, and a pack of potions on the table.', ['Examine the potions', 10], ['Leave and go on north', 126]));
def(318, to(134));
def(319, to(332));
def(320, ch('You cannot outrun them on a loaded sledge.', ['Cut the load free, let the boy go, and escape', 190], ['Cut the load free but keep the boy as a hostage', 33]));
def(321, opt('A Blue Stone Triangle in the stream.', ['Keep the Blue Stone Triangle', special('Blue Stone Triangle')]), to(235));
def(322, rn('Pick a number: running across the lake', [0, 2, 153], [3, 9, 59]));
def(323, rnm('Pick a number: the landing', [[3, SIX + '|' + TRACK + '|' + HUNT]], 'Sixth Sense, Tracking or Hunting adds 3', [0, 4, 76], [5, 12, 2]));
def(324, to(61));
def(325, to(216));
def(326, ep(-1, 'the strain'), ch('A magnificent Silver Helm.', ['Use Sixth Sense', 127, SIX], ['Put on the Helm', 308], ['Leave it and take the stairs', 323]));
def(327, rn('Pick a number: the hidden crevasse', [0, 8, 105], [9, 9, 144]));
def(328, flag('noPot'), ep(-6, 'the Helghast\'s hands at your throat'), ch('It is a Helghast.', ['You have the Sommerswerd', 99, SOMM], ['You do not', 175, '!' + SOMM]));
def(329, ch('Three Kalkoth.', ['You have Baknar oil in your skin', 202, OIL], ['Go back to the other tunnel', 284, '!' + OIL], ['Attack them', 138, '!' + OIL]));
def(330, ch('Vonotar on the balcony below.', ['Climb down your Rope to capture him', 100, ROPE], ['Go down the spiral staircase', 148, '!' + ROPE], ['Try the door at the end of the balcony', 61]));
def(331, iff('!' + HEAL, [ep(-4, 'frostbite')]), rn('Pick a number: the night', [0, 4, 62], [5, 9, 288]));
def(332, ch('A corridor runs north and south.', ['Use Sixth Sense or Hunting', 249, SIX + '|' + HUNT], ['Go north', 104], ['Go south', 69]));
def(333, to(68));
def(334, opt('A Glowing Crystal, warm to the touch.', ['Keep the Glowing Crystal', special('Glowing Crystal')]), ch('The buttons.', ['Press the buttons again', 65], ['Leave the temple', 306]));
def(335, ch('Climbing without mittens means frostbite.', ['Risk it and climb on', 55], ['Give up and go back down', 182]));
def(336, ch('An old man in a cell twenty feet below.', ['Call to him', 247], ['Go on along the passage', 30]));
def(337, to(68));
def(338, ch('A strange creature scurries away.', ['Pursue it', 87], ['Search the dead Ice Barbarians', 26]));
def(339, end('dead', 'The wind and the cold take you from the rock-face.'));
def(340, ep(6, 'Loi-Kymar\'s herbs'), to(301));
def(341, to(264));
def(342, ch('Right goes east, left goes north; you are under Cloudmaker Mountain.', ['Take the east tunnel', 199], ['Take the north tunnel', 284]));
def(343, fight([foe('Doomwolf 1', 15, 24), foe('Doomwolf 2', 14, 23), foe('Doomwolf 3', 14, 20), ib(17, 29, {mbImmune:true})], {win:28, note:'One at a time, in this order. The Ice Barbarian is immune to Mindblast.'}));
def(344, ch('A triangle cut into a granite block.', ['Use the Blue Stone Triangle', 41, 'has:Blue Stone Triangle'], ['You have none', 147, '!has:Blue Stone Triangle']));
def(345, drop('Gold Bracelet'), to(215));
def(346, rnm('Pick a number: your jump', [[2, HUNT]], 'Hunting adds 2', [0, 3, 195], [4, 11, 232]));
def(347, to(173));
def(348, to(314));
def(349, ch('Have you kept a Glowing Crystal?', ['You have a Glowing Crystal', 139, 'has:Glowing Crystal'], ['You do not', 97, '!has:Glowing Crystal']));
def(350, end('win', 'Vonotar is taken back to Sommerlund and cast into the Daziarn. You have survived the Caverns of Kalte.'));
const ARMOURY = {pick:2, title:'Equipment at Anskaven', hint:'Take any two, as well as what you already carry (you may carry only two weapons: hand one in to take another).', hintNew:'Take any two.', items:[
  ['Sword', 'weapon'], ['Short Sword', 'weapon'], ['Padded Leather Waistcoat', 'special', 2, '+2 Endurance'], ['Spear', 'weapon'], ['Mace', 'weapon'], ['Warhammer', 'weapon'], ['Axe', 'weapon'],
  ['Potion of Laumspur', 'pack', 0, 'restores 4 Endurance after a fight'], ['Quarterstaff', 'weapon'], ['Special Rations', 'meals', 1, 'one Meal'], ['Broadsword', 'weapon']]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const rul = (c, h, k) => ((h.F(c).rul || {})[k]) || 'a';
const fnx = {
  /* 132: hungry unless you have just eaten (309, 295); the Mongoose edition lets you eat a Meal instead (ruling r132) */
  hunger132(c, s, h){ const F = h.F(c); if(F.ate){ delete F.ate; h.say(c, 'You have just eaten: no loss from hunger.'); return []; }
    if(rul(c, h, 'r132') === 'b' && +c.meals > 0) return [ch('You are hungry.', ['Eat a Meal now', [fn('eat1')]], ['Go hungry: lose 3 Endurance', [ep(-3, 'hunger')]])];
    return [ep(-3, 'hunger')]; },
  eat1(c, s, h){ c.meals = Math.max(0, +c.meals - 1); h.say(c, `You eat a Meal (${c.meals} left).`); return []; },
  eat2(c, s, h){ c.meals = Math.max(0, +c.meals - 2); h.say(c, `You eat two Meals (${c.meals} left).`); return []; },
  /* 152: write down how many Gold Crowns you throw, then pick a number (0 counts as 10): up to that number, the trick works */
  throw152(c, s, h){ const g = +c.gold || 0; if(g < 1) return [to(208)];
    return [{t:'num', q:'How many Gold Crowns do you throw?', hint:`You have ${g}.`, k:'t152', min:1, max:g, btn:'Throw them'}, fn('pick152')]; },
  pick152(c, s, h){ const F = h.F(c), n = Math.min(+F.t152 || 1, +c.gold || 0); F.t152 = n;
    return [{t:'rn', q:`Pick a number: you throw ${n} Gold Crown${n === 1 ? '' : 's'} (0 counts as 10)`, zero10:true, k:'p152', tbl:[[0, 10, [fn('res152')]]]}]; },
  res152(c, s, h){ const F = h.F(c), n = +F.t152, ok = +F.p152 <= n, gone = ok || rul(c, h, 'r152') === 'a';
    if(gone){ c.gold = Math.max(0, +c.gold - n); h.say(c, `${n} Gold Crown${n === 1 ? '' : 's'} gone (${c.gold} left).`); }
    return [to(ok ? 319 : 181)]; },
  /* 158: one round only; whoever loses more */
  cmp158(c, st, f, h){ const v = x => typeof x === 'number' ? x : 99, e = v(f.last.eL), y = v(f.last.yL);
    return [to(y > e ? 165 : e > y ? 271 : 337)]; },
  /* 180: Fenor stabs the Kalkoth from behind: 3 more each round */
  fenor(c, st, f, h){ const x = f.foes[f.cur] || f.foes.find(q => q.end > 0); if(!x || x.end <= 0) return; x.end = Math.max(0, x.end - 3); h.say(c, `Fenor strikes: ${x.n} −3 (${x.end}).`); if(x.end <= 0){ f.won++; h.say(c, `${x.n} is dead.`); } },
  /* 196: every weapon is torn from your grasp, weapon-like Special Items too */
  noWeapons(c, s, h){ const lost = (c.wpns || []).concat((c.special || []).filter(x => WLIKE.includes(x))); c.wpns = []; c.special = (c.special || []).filter(x => !WLIKE.includes(x)); if(lost.length) h.say(c, `Lost: ${lost.join(', ')}.`); return []; },
  /* 258: the number picked (0 = 10), less 2 with Hunting or Sixth Sense, is the Endurance you lose */
  lose258(c, s, h){ const n = Math.max(0, +h.F(c).b258 || 0); return n ? [ep(-n, 'the cursed Bracelet')] : [note('You lose no Endurance.')]; }
};
const WLIKE = ['Sommerswerd', 'Magic Spear', 'Bone Sword'];
const book0 = {id:'lw:3', sys:'lw', aon:'03tcok', title:'The Caverns of Kalte', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Map of Kalte'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). At Anskaven you are given winter clothes, a Map of Kalte and a pouch of gold.'},
  /* one of each is enough to carry */
  oneOf:['Blue Stone Triangle', 'Blue Stone Disc', 'Firesphere', 'Diamond', 'Glowing Crystal', 'Gold Bracelet', 'Silver Helm', 'Effigy', 'Ornate Silver Key'],
  /* deaths and harms that strike wherever you are (the Kalkoth's venom 66, the Helghast 175, the Doomstone 139 and 239): the map shows them where you were */
  stay:['66', '175', '139', '239'],
  itemSize:{'sleeping furs':2, 'rope':2, 'long rope':2, 'tent':3},
  alether:{item:'Potion of Alether', cs:4},
  rulings:[
    {k:'r132', q:'Section 132: you are hungry and have not just eaten. May you eat a Meal to avoid losing 3 Endurance?', why:'The Project Aon text says to lose 3 unless you have just eaten; the Mongoose edition lets you eat a Meal instead.', a:'No: lose 3 Endurance (Project Aon text)', b:'Yes: you may eat a Meal (Mongoose edition)'},
    {k:'r152', q:'Section 152: the Gold Crowns you throw do not distract the guard. Are they lost?', why:'Section 319 tells you to adjust your Gold Crowns when the trick works; section 181 says the gold lies on the floor near the guard but does not tell you to erase it.', a:'Yes: thrown Crowns are gone either way', b:'No: you lose them only when the trick works'},
    {k:'r4', q:'Section 4: does the Bone Sword found there add 1 to your Combat Skill?', why:'The Project Aon text makes it a Special Item with no bonus; the Mongoose edition says it is a Kalkoth rib blade that adds 1 when used in Kalte.', a:'No (Project Aon text)', b:'Yes: +1 Combat Skill when you fight with it (Mongoose edition)'}],
  startLine:'Vonotar the Traitor has fled to Ikaya, the ice fortress of Kalte. Bring him back to Sommerlund within thirty days.',
  next:'lw4',
  /* the vials (10) may be looked at one by one; going back to 10 between them is the book's own design */
  test(c, t){ if(t === 'ws86'){ const F = c.sf || {}; return (c.disc || []).includes('Weaponskill') && c.wsW && c.wsW === F.pick86; } },
  begin(c){ const F = (c.sf = c.sf || {}), D = (c.disc || []).length, M = c.maps || {}, seen = (k, L) => { const n = (M[k] || {}).n || {}; return L.some(s => n[s]); };
    if(D >= 7) F.guardian = 1; if(D >= 6) F.aspirant = 1;
    if(M.lw2 || (c.done || {}).lw2){ F.knowR = 1; if(seen('lw2', RAG)) F.ragadorn = 1; }
    if(M.lw1 || (c.done || {}).lw1){ F.knowG = 1; if(seen('lw1', GRAVE)) F.graveyard = 1; } },
  extraWeapons(c){ return WLIKE.filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if(w === 'Sommerswerd' && SWORDS.includes(c.wsW)) return c.wsW; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; return null; },
  fightAdj(c, st, f, x, w){ const out = [], S = c.special || [];
    if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]);
    if(w === 'Bone Sword' && S.includes('Bone Sword') && !(c.wpns || []).includes('Bone Sword') && ((c.sf || {}).rul || {}).r4 === 'b') out.push(['Kalkoth rib blade', 1]);
    if(S.includes('Silver Helm')) out.push(['Silver Helm', 2]);
    if(S.includes('Shield') && w) out.push(['Shield', 2]);
    return out; },
  foeMul(c, st, x, w){ return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Potion of Laumspur':{label:'Drink the Potion of Laumspur (+4 Endurance)', fight:false, ep:4}, 'Red Potion of Laumspur':{label:'Drink the Red Potion of Laumspur (+5 Endurance)', fight:false, ep:5}},
  statusLines(c){ const L = []; if((c.sf || {}).oil) L.push(['Baknar oil', 'in your skin: it keeps out the cold']); if((c.special || []).includes('Sommerswerd')) L.push(['Sommerswerd', '+8 Combat Skill when you fight with it; doubles undead foes\' losses']); return L; }
};
/* sections of the earlier books that the book asks about: Ragadorn (Fire on the Water) and the Graveyard of the Ancients (Flight from the Dark) */
const RAG = '37 148 122 96 46 112 214 230 93 137 259 335 61 161 181 257 323 131 298 301 20 121 194 86 215 4 104 342 72 226 56 177 276 14 305 192 127 217 199 83 227 297 303 173 91 6 283 18 245 266 310 129 231 24 182 65 253 319 271 151 157 110 262 331 143 289 165 32 186 136 10 169 238'.split(' ');
const GRAVE = '284 71 65 242 166 9 236 292 104 26 249 169 107 137 100 257 133 266 161 209 23 326 151 87 337 219 317'.split(' ');
window.BOOKS.lw3 = book0;
})();
