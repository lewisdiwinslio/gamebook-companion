/* Steve Jackson, The Citadel of Chaos (Fighting Fantasy 2, Puffin, 1983). Sections 1 to 400.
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
const SPELLS = [['Creature Copy', 'Conjures a copy of the creature you fight, under your control.'], ['E.S.P.', 'Reads a creature\'s mind or tells what lies behind a door; may mislead.'], ['Fire', 'Conjures fire: an explosion or a wall of flame.'], ['Fool\'s Gold', 'Turns rock into what looks like gold, for a short time.'], ['Illusion', 'A convincing illusion; best against intelligent creatures.'], ['Levitation', 'Frees you, an object or a foe from gravity.'], ['Luck', 'Restores Luck by half its Initial score. Any time except in a battle.'], ['Shielding', 'An invisible shield against physical things, not magic.'], ['Skill', 'Restores Skill by half its Initial score. Any time except in a battle.'], ['Stamina', 'Restores Stamina by half its Initial score. Any time except in a battle.'], ['Strength', 'Great strength, but hard to control.'], ['Weakness', 'Turns strong creatures into weaklings; does not work on all.']];
const SN = s => s + ' Spell';
/* an option that casts a spell: shown only when you have that spell (and can speak) */
const sp = (s, label, n) => [label, [fn('cast', {s}), to(n)], 'spell:' + s];
const nosp = (...ss) => 'nosp:' + ss.join(',');
const nohave = (...it) => it.map(x => '!has:' + x);
const I = {mirror:'Silver Mirror', fleece:'Golden Fleece', myriad:'Pocket Myriad', ointment:'Jar of Ointment', copper:'Copper Key', silver:'Silver Key', green:'Green Key', spider:'Spider-Man in a Jar', berries:'Small Berries', amulet:'Charmed Amulet', hogweed:'Vial of Hogweed Essence', brush:'Hairbrush', fireWine:'Sample of Fire Wine', potion:'Potion of Magic', scroll:'Scroll of Parchment', ring:'Ring of Swordsmanship', dagger:'Enchanted Throwing Dagger', wine:'Bottle of Wine', plate:'Enchanted Breastplate',
  sun:'Sun-Sword', battle:'Magic Battlesword'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
def('start', note('You start with a sword, leather armor, a lantern and a backpack, no Provisions and no potion. Your spells are listed under Items; Luck, Skill and Stamina Spells can be cast at any time except in a battle.'), to(1));
def(1, ch('The Ape-Dog and the Dog-Ape guard the gate. Which story will you tell?', ['Pose as a herbalist', 261], ['Claim to be a tradesman', 230], ['Ask for shelter for the night', 20]));
def(2, ch('A door with strange scrawlings on the right.', ['Open the door', 142], ['Continue up the passage', 343]));
def(3, ch('What will you offer them?', ['A Pocket Myriad', 327, 'has:' + I.myriad], ['A Spider in a Jar', 59, 'has:' + I.spider], ['A handful of Small Berries', 236, 'has:' + I.berries], ['Draw your sword', 286, nohave(I.myriad, I.spider, I.berries)], ['Head for the far door', 366, nohave(I.myriad, I.spider, I.berries)]));
def(4, ch('The fireball bounces off.', sp('Creature Copy', 'Cast a quick Creature Copy Spell', 190), ['Draw your sword', 303]));
def(5, ch('"Please Ring for Butler".', ['Ring as instructed', 40], ['Try the door handle', 361]));
def(6, to(367));
def(7, ch('The door is locked.', ['Charge it with your shoulder', 268], sp('Strength', 'Cast a Strength Spell and wrench it off its hinges', 116)));
def(8, to(218));
def(9, to(31));
def(10, to(249));
def(11, ch('Which spell will you use?', sp('Fool\'s Gold', 'A Fool\'s Gold Spell', 36), sp('Creature Copy', 'A Creature Copy Spell', 262), sp('E.S.P.', 'An E.S.P. Spell', 128), sp('Weakness', 'A Weakness Spell', 152), ['You have none of these: draw your sword and fight', 16, nosp('Fool\'s Gold', 'Creature Copy', 'E.S.P.', 'Weakness')]));
def(12, ch('He is breathing heavily after his spell.', ['Nip over to the armory cupboard', 274], ['Spring under the table', 335], ['Rush to the window', 78]));
def(13, ch('Three old women in the kitchen take you for the new servant, or the next meal.', ['Let them believe you are the new servant', 302], ['Investigate the room further', 215]));
def(14, luck([to(79)], [to(100)], 'Test your Luck: a loose stone slips at the edge of a pit'));
def(15, item(I.dagger), note('An enchanted throwing dagger: once, in a fight, you may throw it for 2 Stamina damage without rolling.'), to(245));
def(16, fight(foe('Gark', 7, 11), {win:180, flee:{to:99, after:4}, note:'After four Attack Rounds you may escape through one of the doors at the far end (turn to 99).'}));
def(17, item(I.hogweed), to(93));
def(18, ch('Balthus Dire is strong only by night; sunlight is poison to him.', ['Look for another useful book', 84], ['Leave by the door behind the librarian', 31]));
def(19, ch('The stairs flatten into a slope and you fall.', sp('Levitation', 'Use a Levitation Spell to fly up to the balcony', 363), ['Fall', 254]));
def(20, ch('No one is allowed in after dark.', ['Resign yourself to a fight', 288], sp('Fool\'s Gold', 'Cast a Fool\'s Gold Spell on a stone and offer it as a bribe', 96)));
def(21, lk(2, 'what she tells you'), note('You will never meet the master without finding the Fleece first.'), to(6));
def(22, to(188));
def(23, to(169));
def(24, ch('Bottles fly at you from the racks.', sp('Shielding', 'Cast a Shielding Spell', 372), ['You cannot cast it', 219, nosp('Shielding')]));
def(25, ch('A chest on an island in a deep trench.', ['Ignore the box and walk round to the other door', 206], sp('Strength', 'Cast a Strength Spell and leap across the trench', 133), ['Pick up the rope and make a plan', 239]));
def(26, ch('Which spell will you cast at the Gargoyle?', sp('Fire', 'A Fire Spell', 87), sp('Weakness', 'A Weakness Spell', 345), sp('Creature Copy', 'A Creature Copy Spell', 101), ['You have none of these: go back to 304 and choose again', 304, nosp('Fire', 'Weakness', 'Creature Copy')]));
def(27, fn('allGold'), lk(1, 'the Miks\' good wishes'), to(206));
def(28, ch('The Wheelies scatter.', ['Take the left-hand passageway', 243], ['Take the right-hand passageway', 2]));
def(29, ch('"I\'m O\'Seamus, the Leprechaun!" He holds out his hand.', ['Shake his hand and try to befriend him', 271], ['Draw your sword', 131]));
def(30, fight(foe('Clawbeast', 9, 14), {winWounds:4, win:241, onRound:'keep', keepK:'claw', note:'When you have hit it a fourth time, turn to 241.'}));
def(31, to(169));
def(32, to(251));
def(33, to(213));
def(34, item(I.green), ch('Inside is a key of glowing green metal.', ['Try it on the third box', 89], ['Leave with the two keys', 237]));
def(35, ch('What will your illusion be?', ['Convince him he is being attacked by an enemy', 364], ['Make yourself disappear', 246]));
def(36, to(234));
def(37, drop(I.fleece), to(229));
def(38, ch('"Do not knock; just enter!"', ['Enter the room', 132], ['Take the passage to the left', 306]));
def(39, drop(I.spider), fight(foe('Spider-Man', 7, 5), {loseWounds:1, lose:[to(208)], win:248, note:'As soon as it wounds you once, turn to 208.'}));
def(40, ch('The butler points to a left fork.', ['Believe him and take the left fork', 243], ['Distrust him and take the right fork', 2]));
def(41, to(257));
def(42, ch('What gift will you offer her?', ['A Silver Mirror', 138, 'has:' + I.mirror], ['A Hairbrush', 91, 'has:' + I.brush], ['A Jar containing a Spider-Man', 223, 'has:' + I.spider], ['None of these: make an excuse and take the middle door', 64, nohave(I.mirror, I.brush, I.spider)], ['None of these: make an excuse and take the far door', 304, nohave(I.mirror, I.brush, I.spider)]));
def(43, st(-1, 'your wounded arm'), to(14));
def(44, ch('The room stops shaking.', ['Choose a weapon from the cupboard', 353], ['Take an artefact from your backpack', 277]));
def(45, ch('If your stomach will bear it, what will you try?', ['Some of the meat hanging up', 166], ['A piece of fruit', 313], ['A slice of cheese', 253], ['A loaf of bread', 97]));
def(46, ch('He throws flaming rubble at you.', ['Duck', 195], ['Jump out of the way', 74]));
def(47, ch('Which spell will you use on her?', sp('Creature Copy', 'A Creature Copy Spell', 8), sp('Illusion', 'An Illusion Spell', 173), sp('Levitation', 'A Levitation Spell', 259), ['None of these: retreat to the monument and hide', 209, nosp('Creature Copy', 'Illusion', 'Levitation')]));
def(48, ch('He has become a snake-haired horror.', ['Retreat', 232], ['Leap forward with your Trident', 199]));
def(49, to(255));
def(50, to(164));
def(51, ch('You cannot hit the unseen creature.', sp('Strength', 'Cast a Strength Spell', 301), sp('Weakness', 'Cast a Weakness Spell', 159), ['Cast neither', 280]));
def(52, ch('They take you for their missing guest, Glaz-DuzFut.', ['Play along and join them', 385], ['Tell them they are mistaken and head for the far door', 227]));
def(53, to(194));
def(54, ch('What will you pull out of your backpack?', ['A Jar of Ointment', 287, 'has:' + I.ointment], ['A Pocket Myriad', 160, 'has:' + I.myriad], ['Gold Pieces', 27, 'gold>=1'], ['None of these: go back to 104 and choose again', 104, [nohave(I.ointment, I.myriad), 'gold<1']]));
def(55, ch('A dead end.', ['Go back to the fork and take the other passage', 249], ['Look for secret passages', 10]));
def(56, ch('The Black Elf offers you a sample of the Demi-Sorcerer\'s wines.', ['The Red Wine', 120], ['The White Wine', 163], ['The Rosé Wine', 334], ['Decline and make your way onwards', 95]));
def(57, luck([to(150)], [to(233)], 'Test your Luck: the Trident'));
def(58, ch('Three chalices on the altar. Will you drink?', ['The clear liquid', 298], ['The red liquid', 267], ['The milky liquid', 92], ['Leave and head for the Citadel', 156]));
def(59, drop(I.spider), to(140));
def(60, ch('They draw weapons.', sp('Levitation', 'A Levitation Spell', 33), sp('Illusion', 'An Illusion Spell', 295), ['Draw your sword and fight', 213]));
def(61, end('dead', 'The Devlin scorches you beyond recovery.'));
def(62, luck([gold(10, 'the pouch in the pedestal')], [note('Unlucky: you cannot open the box.')], 'Test your Luck: opening the box'), to(140));
def(63, ch('The page has been ripped out.', ['Look up the Calacorms', 263], ['Look up the Miks', 135]));
def(64, ch('Three small green-skinned creatures look up at you.', ['Draw your sword and prepare to fight', 286], ['Look in your pack for something to offer them', 3], ['Walk confidently across to the far door', 366]));
def(65, end('dead', 'You kneel before Balthus Dire: he is your master now.'));
def(66, restore(['sk', 'st']), lk(1, 'their food'), to(270));
def(67, st(-4, 'the Hydra\'s bite'), ch('Your sword is of little use.', sp('Creature Copy', 'Use a Creature Copy Spell', 143), ['Use something from your backpack', 226]));
def(68, ch('"I would not take the one two doors to the left of the copper-handled one, nor the door to the right of the bronze-handled one." Which will you choose?', ['The brass-handled door', 207], ['The copper-handled door', 22], ['The bronze-handled door', 354]));
def(69, to(193));
def(70, ch('The spell wears off and you face him again.', sp('Weakness', 'Use a Weakness Spell', 307), sp('Strength', 'Use a Strength Spell', 264), ['Draw your sword', 325]));
def(71, fight(foe('Tentacle', 15, 2), {foeFixed:15, noHurt:1, rounds:3, after:[end('dead', 'The tentacle drags you into its lair.')], win:218, note:'The tentacle has an Attack Strength of 15 every round and does you no harm; beat it within three Attack Rounds or it drags you into its lair.'}));
def(72, end('dead', 'The Gorgon\'s stare turns you to stone.'));
def(73, ch('The Sewer Snake coils round you.', ['Fight it', [fight(foe('Sewer Snake', 6, 7), {win:112})]], ['Cast a Strength Spell and fight it (+3 to your Attack Strength)', [fn('cast', {s:'Strength'}), fight(foe('Sewer Snake', 6, 7), {win:112, skMod:3})], 'spell:Strength'], sp('Fire', 'Cast a Fire Spell', 282)));
def(74, st(-4, 'the fireball'), to(377));
def(75, to(40));
def(76, to(191));
def(77, ch('"You think yourself stronger than the rest, eh?" Cast a spell at him?', sp('E.S.P.', 'An E.S.P. Spell', 187), sp('Fire', 'A Fire Spell', 46), sp('Creature Copy', 'A Creature Copy Spell', 349), ['None, or you would rather not', 355]));
def(78, ch('His eyes turn shining silver.', ['Hide behind one of the drapes', 324], ['Pull a drape down over his head', 124], ['Look through your backpack', 277]));
def(79, ch('A twisted bush with small berries.', ['Take some berries', [item(I.berries), to(218)], '!has:' + I.berries], ['Creep on to the main entrance', 218]));
def(80, ch('He has become a snake-haired horror.', ['Continue your attack', 199], ['Retreat', 232]));
def(81, to(251));
def(82, DEAD);
def(83, to(245));
def(84, to(234));
def(85, st(-2, 'the blow to your head'), ch('The Ganjees laugh.', sp('Illusion', 'Try an Illusion Spell', 395), ['Take something from your backpack', 322], ['Draw your sword', 248]));
def(86, to(251));
def(87, st(-2, 'the Gargoyle\'s blow'), to(64));
def(88, ch('The door cracks a little under your charge.', ['Keep charging it (roll one die each time: a six breaks it; each failure costs 1 Stamina)', [fn('charge88')]], sp('Strength', 'Use a Strength Spell', 170), ['Try the middle door', 64], ['Try the door at the far end of the balcony', 304]));
def(89, item(I.spider), to(237));
def(90, ch('A woman washing clothes by the river.', ['Draw your sword and advance', 176], ['Hail her and talk', 21], sp('E.S.P.', 'Use an E.S.P. Spell', 329)));
def(91, drop(I.brush), fn('fleece91'));
def(92, st(2, 'the milky liquid'), to(156));
def(93, to(169));
def(94, st(-1, 'your bruise'), to(118));
def(95, to(367));
def(96, to(251));
def(97, fn('thirst'), ch('Leave the room.', ['The door in the left-hand wall', 13], ['The door opposite the one you came in by', 281]));
def(98, ch('The boxes are locked and the Golem is closing.', ['Draw your sword and fight', 303], sp('Fire', 'Cast a Fire Spell', 4), sp('Creature Copy', 'Cast a Creature Copy Spell', 190), ['Forget the boxes and race for the door', 237]));
def(99, ch('Two doors.', ['The left-hand door', 52], ['The right-hand door', 38]));
def(100, ch('You are in the pit. Do you have a Levitation Spell?', sp('Levitation', 'Float out of the pit', 79), ['No', 276, nosp('Levitation')]));
def(101, fight(foe('Gargoyle', 9, 10), {champs:[foe('Your Gargoyle', 9, 10)], champLose:[note('Your Gargoyle is beaten: you leave the room.'), to(64)], win:62}));
def(102, item(I.amulet), ch('Will you give him something in return?', ['Give him some Gold Pieces', [fn('giveGold'), to(183)], 'gold>=1'], ['Give him an artefact', [fn('giveItem'), to(396)], ['gold<1', 'items']], ['Give nothing', 270]));
def(103, end('dead', 'Your spell fails: you fall from the tower.'));
def(104, ch('"What business have you here?"', ['Try to talk with him', 266], ['Use one of your spells', 310], ['Search your backpack for a weapon or a gift', 54], ['Leave quickly and try the other door', 25]));
def(105, item(I.fireWine), note('A sample of the fire wine: once, you may use it in place of a Fire Spell when a Fire Spell is offered.'), to(95));
def(106, to(218));
def(107, to(184));
def(108, to(73));
def(109, to(30));
def(110, luck([to(251)], [to(288)], 'Test your Luck: another name'));
def(111, ch('You back into the corner, shielding your eyes.', ['Hold up the Polished Silver Mirror', 347, 'has:' + I.mirror], ['You have no mirror', 153, '!has:' + I.mirror]));
def(112, ch('A junction.', ['Fork left', 212], ['Go straight on', 367]));
def(113, ch('He is in some terrible inner turmoil.', ['Wait and see what happens', 388], ['Draw your sword and advance', 145]));
def(114, to(218));
def(115, to(373));
def(116, to(210));
def(117, to(337));
def(118, ch('The horned guard demands the password. Do you know it?', ['Yes: give the password', 273, 'f:password'], ['No: bluff your way in', 198]));
def(119, end('dead', 'Balthus Dire\'s dagger sinks into your back.'));
def(120, st(2, 'the excellent wine'), lk(3, 'the excellent wine'), to(95));
def(121, st(-1, 'your grazed knee'), to(257));
def(122, to(47));
def(123, ch('The Calacorm thinks of little but simple pleasures.', sp('Fool\'s Gold', 'Try a Fool\'s Gold Spell', 211), sp('Illusion', 'Try an Illusion Spell', 35), ['You have neither', 283, nosp('Fool\'s Gold', 'Illusion')]));
def(124, to(400));
def(125, luck([note('Lucky: the arrows all miss.')], [st(-5, 'an arrow in your shoulder')], 'Test your Luck: three arrows'), to(209));
def(126, to(316));
def(127, ch('The washing has come to life and is strangling you.', ['Offer her some Small Berries', 53, 'has:' + I.berries], ['Offer her a Silver Mirror', 387, 'has:' + I.mirror], sp('Fire', 'Use a Fire Spell', 240), ['None of these', 194, [nohave(I.berries, I.mirror), nosp('Fire')]]));
def(128, ch('It reveres a carved Hairbrush somewhere in the room. Defend yourself with:', ['Your sword', 336], sp('Fool\'s Gold', 'A Fool\'s Gold Spell', 36), sp('Creature Copy', 'A Creature Copy Spell', 262), sp('Weakness', 'A Weakness Spell', 152)));
def(129, sk(-1, 'your blunted sword'), ch('The box will not open.', ['Try the first box', 260], ['Try the third box', 370], ['Leave the boxes and press on', 237]));
def(130, to(333));
def(131, to(348));
def(132, ch('"Which book are you looking for?"', ['Biographies of Balthus Dire', 18], ['Secrets of the Black Tower', 238], ['Creatures of the Kingdom of Craggen Rock', 375]));
def(133, luck([to(206)], [to(82)], 'Test your Luck: leaping back as the spell wears off'));
def(134, flag('password', 1), note('The password is "Scimitar".'), ch('They are bewildered by your manner.', ['Press them about the vial', 60], ['Leave them for the two men you saw earlier', 269], ['Press on towards the Black Tower', 245]));
def(135, to(326));
def(136, ch('What will you investigate?', ['The cupboards', 17], ['The broth in the kettle', 167], ['The roasting spit', 389]));
def(137, ch('He asks for help.', sp('Stamina', 'Use a Stamina Spell to heal him', 383), ['Leave him and go on along the wall', 14]));
def(138, ch('Her eyes turn red again.', sp('Shielding', 'Cast a Shielding Spell', 376), ['Leave and head for the middle room', 64]));
def(139, ch('The knives miss. The Wheelies are almost on you.', ['Fight them', 346], sp('Illusion', 'Cast an Illusion Spell', 244), sp('Fire', 'Cast a Fire Spell', 28)));
def(140, ch('A landing with two doors.', ['The left-hand door', 25], ['The right-hand door', 104]));
def(141, to(156));
def(142, to(234));
def(143, ch('Only a Hydra\'s torso appears.', sp('Creature Copy', 'Cast another Creature Copy Spell', 360), ['Look in your backpack', 226], ['Neither', 184]));
def(144, ch('An old figure limps towards you in the Wine Cellar.', ['Draw your sword', 154], ['See what he has to say', 56]));
def(145, to(80));
def(146, ch('What favor will you ask?', ['How to defeat Balthus Dire', 247], ['Where the doors ahead lead', 201], ['How to avoid the Ganjees', 102], ['Whether they can help you, as you are weary', 66]));
def(147, ch('Which box will you try to open?', ['The first box', 260], ['The second box', 129], ['The third box', 370]));
def(148, end('dead', 'Balthus Dire drives a dagger into your chest.'));
def(149, ch('They are not interested in your company.', ['Carry on towards the Tower', 245], ['Investigate the monument', 209], ['Sit down at the fire anyway', 380]));
def(150, st(-2, 'the Trident grazes your forehead'), to(374));
def(151, st(-2, 'the armored hand'), ch('Continue upstairs.', ['The left-hand staircase', 19], ['The right-hand staircase', 197]));
def(152, fight(foe('Gark', 7, 5), {win:180}));
def(153, end('dead', 'Balthus Dire\'s guards march you out to be executed.'));
def(154, ch('The device becomes a stiletto sword.', ['Advance and fight', 275], ['Lower your sword and talk', 56]));
def(155, to(65));
def(156, ch('A tentacle bursts from the ground and seizes your leg.', ['Draw your sword', 71], sp('Levitation', 'Cast a Levitation Spell', 284), sp('Fire', 'Cast a Fire Spell', 114)));
def(157, ch('He has become a snake-haired hag.', ['Press an attack', 199], ['Retreat quickly', 232]));
def(158, to(77));
def(159, to(323));
def(160, drop(I.myriad), to(206));
def(161, ch('She knocks you off your feet.', ['Make your anger obvious', 106], ['Talk to her to pacify her', 390]));
def(162, ch('Your sword flies from your hand.', ['Fight them bare-handed', [fight([foe('Ape-Dog', 7, 4), foe('Dog-Ape', 6, 6)], {win:32, note:'You fight unarmed but with super-strength: use your scores as normal.'})]], ['Use your strength to run away down the hillside', [end('fail', 'You run off down the hillside to try again tomorrow night.')]]));
def(163, sk(-1, 'the awful wine'), st(-2, 'your nausea'), to(95));
def(164, ch('No amount of charging will budge the metal door.', ['Levitate away out of the Citadel', [fn('cast', {s:'Levitation'}), end('fail', 'You float away out of the Citadel, to try again tomorrow night.')], 'spell:Levitation'], ['Give up', [end('fail', 'Your mission has failed; next time, look for the combination on the way.')]]));
def(165, ch('Halfway up your strength ebbs.', sp('Strength', 'Cast another Strength Spell', 398), ['Shout for help', 202]));
def(166, fn('meat166'));
def(167, luck([to(224)], [to(331)], 'Test your Luck: the Snapperfish'));
def(168, to(328));
def(169, ch('A great dining hall with staircases to a balcony.', ['The left-hand staircase', 19], ['The right-hand staircase', 197], ['Investigate the paintings', 317], ['Investigate the suits of armor', 151]));
def(170, fn('charge170'));
def(171, fn('sixPick'));
def(172, ch('Your sword cannot harm its stone body.', ['Cast a spell', 26], ['Use something from your backpack', 289]));
def(173, to(218));
def(174, ch('A locked door.', ['Try to break it down', 268], sp('Strength', 'Cast a Strength Spell to smash it', 116)));
def(175, ch('They have never heard of Pincus.', ['Quickly choose another name', 110], ['Prepare to fight', 288]));
def(176, ch('"Put down your weapon, young stranger."', ['Ignore her and keep advancing', 127], ['Put away your sword and talk', 21], sp('E.S.P.', 'Stop and use an E.S.P. Spell', 329)));
def(177, ch('A narrow hallway with steps leading down.', ['Go on to the door', 5], ['Creep down the steps', 344]));
def(178, ch('The Devlin is gone.', ['Check the cupboards', 17], ['Leave by the far door', 265]));
def(179, ch('Arrows from nowhere: "Halt!"', ['Press on very cautiously', 378], ['Dash for the monument', 125], sp('Shielding', 'Cast a Shielding Spell and advance', 341)));
def(180, ch('6 Gold Pieces and an ornate Hairbrush on the Gark.', ['Take them', [gold(6), item(I.brush), to(99)]], ['Leave them', 99]));
def(181, st(-2, 'the Dog Head\'s bite'), luck([st(-2, 'the snake\'s fangs graze you'), ch('Will you:', ['Offer them a gift from your backpack', 54], ['Leave quickly by the other door', 25])], [end('dead', 'The snake\'s bite is deadly.')], 'Test your Luck: the snake strikes'));
def(182, sk(-1, 'your fear'), st(-2, 'your fear'), lk(-1, 'your fear'), ch('What can you do?', sp('Fire', 'Create a Fire Spell', 85), sp('Illusion', 'Try an Illusion Spell', 395), ['Feel in your backpack for an artefact', 322], ['Draw your sword', 248]));
def(183, to(270));
def(184, end('dead', 'The Hydra\'s heads bite deep.'));
def(185, to(13));
def(186, ch('The price is fixed at 8 Gold Pieces.', ['Offer the tall man 8 Gold Pieces in Fool\'s Gold', [fn('cast', {s:'Fool\'s Gold'}), to(15)], 'spell:Fool\'s Gold'], ['Stay and talk to the tall man', 83], ['Continue on your way', 245]));
def(187, ch('The room shakes violently; you cannot rise.', sp('Levitation', 'A Levitation Spell', 279), sp('Illusion', 'An Illusion Spell', 314), ['You have neither', 115, nosp('Levitation', 'Illusion')]));
def(188, ch('Blinded, something bites your leg.', sp('Strength', 'Cast a Strength Spell', 301), sp('Weakness', 'Cast a Weakness Spell', 159), ['Draw your sword and slash out', 51]));
def(189, ch('Which spell?', sp('Illusion', 'An Illusion Spell', 319), sp('Shielding', 'A Shielding Spell', 130), sp('Weakness', 'A Weakness Spell', 43), ['You have none of these: use your sword', 333, nosp('Illusion', 'Shielding', 'Weakness')]));
def(190, fight(foe('Golem', 8, 10), {champs:[foe('Your Golem', 8, 10)], win:147, note:'If your Golem loses, finish the fight yourself.'}));
def(191, fn('twin'));
def(192, to(29));
def(193, ch('Choose a spell.', sp('Fool\'s Gold', 'Fool\'s Gold', 211), sp('E.S.P.', 'E.S.P.', 123), sp('Illusion', 'Illusion', 35), ['You have none of these', 283, nosp('Fool\'s Gold', 'E.S.P.', 'Illusion')]));
def(194, end('dead', 'The ghosts strangle you.'));
def(195, to(377));
def(196, ch('A food store.', ['Try some of the food', 45], ['The door in the left-hand wall', 13], ['The door in the right-hand wall', 281]));
def(197, to(363));
def(198, luck([to(177)], [to(290)], 'Test your Luck: will he believe you?'));
def(199, end('dead', 'The Gorgon turns you to stone.'));
def(200, ch('The rock giant moves.', ['Run for the far door', 237], ['Make for the boxes', 98]));
def(201, to(270));
def(202, end('dead', 'They pour a cauldron of boiling oil into the pit.'));
def(203, ch('The Gark throws you against the wall under the mirror.', ['Draw your sword', 16], ['Prepare to use a spell', 11]));
def(204, to(73));
def(205, fn('dealers'));
def(206, to(182));
def(207, to(188));
def(208, end('dead', 'The Spider-Man\'s poison numbs you.'));
def(209, ch('A temple with a door.', ['Press on towards the Citadel', 156], ['Investigate', 362]));
def(210, ch('A catapult fires at you.', sp('Shielding', 'Cast a Shielding Spell', 192), ['Do not cast it (or you cannot)', 359]));
def(211, ch('He has no use for gold.', sp('E.S.P.', 'Try an E.S.P. Spell', 123), sp('Illusion', 'Try an Illusion Spell', 35), ['You have neither', 283, nosp('E.S.P.', 'Illusion')]));
def(212, to(90));
def(213, fight([foe('Dwarf', 5, 6), foe('Goblin', 6, 4), foe('Orc', 5, 7)], {win:235, flee:{to:209, say:'You make off for the monument.'}}));
def(214, drop(I.hogweed), to(62));
def(215, ch('What story will you tell?', ['The Captain of the Guard has ordered an inspection', 136], ['You took a wrong turn and are looking for the way on', 41]));
def(216, ch('Your approach?', ['Tell the creature you are a guest', 294], ['Bribe it with 3 Gold Pieces', [{t:'pay', n:3}, to(391)], 'gold>=3'], ['Bribe it with Fool\'s Gold', [fn('cast', {s:'Fool\'s Gold'}), to(36)], 'spell:Fool\'s Gold']));
def(217, ch('A Trident flies at your throat!', sp('Shielding', 'Cast a Shielding Spell at once', 293), ['Try to side-step it', 57]));
def(218, ch('The main door is locked.', ['Knock three times for the guard', 118], sp('Strength', 'Use a Strength Spell to open it', 94)));
def(219, to(95));
def(220, fight([foe('First Wheelie', 7, 6), foe('Second Wheelie', 6, 5)], {win:[ch('Which passage?', ['The left-hand passage', 243], ['The right-hand passage', 2])]}));
def(221, to(127));
def(222, ch('A man moans on the ground.', ['See what you can do', 137], ['Ignore him and continue along the wall', 14]));
def(223, drop(I.spider), to(138));
def(224, st(-2, 'your head cracks on the handle'), to(265));
def(225, ch('The tall man offers you the dagger for 9 Gold Pieces.', ['Buy it with Fool\'s Gold', [fn('cast', {s:'Fool\'s Gold'}), to(15)], 'spell:Fool\'s Gold'], ['Apologize and press on', 245]));
def(226, ch('What will you pull from your backpack?', ['A Silver Mirror', 312, 'has:' + I.mirror], ['A Golden Fleece', 37, 'has:' + I.fleece], ['A Pocket Myriad', 384, 'has:' + I.myriad], ['None of these', 184, nohave(I.mirror, I.fleece, I.myriad)]));
def(227, to(234));
def(228, ch('A solid oak door with a copper lock.', ['Try to smash it down', 88], sp('Strength', 'Cast a Strength Spell', 170), ['Use a Copper Key', 296, 'has:' + I.copper]));
def(229, ch('A metal door with a combination lock. Do you know the combination?', ['Yes: turn to the section with that number', 217, 'f:combo'], ['Try to break the door down', 50], sp('Strength', 'Use a Strength Spell', 164)));
def(230, ch('"Share some of your profits with us!"', sp('Fool\'s Gold', 'Cast a Fool\'s Gold Spell on a rock and offer them the nugget', 96), ['Prepare for battle', 288]));
def(231, fn('barge231'));
def(232, luck([to(111)], [to(72)], 'Test your Luck: the Gorgon\'s gaze'));
def(233, st(-5, 'the Trident\'s prong'), to(374));
def(234, ch('You wake in a prison cell; a Calacorm brings bread and broth.', ['Eat and drink', 397], ['Call out to the Calacorm', 69]));
def(235, fn('loot235'));
def(236, drop(I.berries), to(140));
def(237, to(169));
def(238, flag('combo', 1), note('The combination of the lock on the sorcerer\'s door is 217.'), ch('What next?', ['Ask for the section on Balthus Dire', 18], ['Ask for the section on the Creatures of Craggen Rock', 375], ['Leave by the door at the far end', 31]));
def(239, ch('The chest drags you over the edge.', sp('Levitation', 'Use a Levitation Spell', 379), ['You have none', 82, nosp('Levitation')]));
def(240, st(-2, 'your burns'), to(6));
def(241, fn('claw241'));
def(242, ch('Wine of every kind; two bottles on a sampling table.', ['Sample the Red Wine', 24], ['Sample the White Wine', 105], ['Try neither and press on, taking a bottle of wine for the journey', [item(I.wine), to(95)]], ['Try neither and press on without a bottle', 95]));
def(243, ch('Something large sleeps in the room.', ['Tiptoe in', 352], ['Go back to the fork and take the right-hand passage', 2]));
def(244, ch('You turn invisible.', ['The right-hand passageway', 2], ['The left-hand passageway', 243]));
def(245, ch('A living Whirlwind with a ghostly female face blocks your way.', ['Ignore her and continue', 161], ['Talk to her', 390], ['Use your magic to see her off', 47]));
def(246, ch('The Calacorm grabs you: you must fight it.', ['Fight it', [fight(foe('Calacorm', 9, 8), {win:174})]], ['Cast a Weakness Spell on it first (its Skill falls to 5)', [fn('cast', {s:'Weakness'}), fight(foe('Calacorm', 5, 8), {win:174})], 'spell:Weakness']));
def(247, to(234));
def(248, ch('You tumble over the edge of the balcony.', sp('Levitation', 'Cast a Levitation Spell', 103), ['You have none', [end('dead', 'You fall to the foot of the tower.')], nosp('Levitation')]));
def(249, ch('A locked pantry door.', ['Use a Copper Key', 392, 'has:' + I.copper], ['Charge the door down', 231], ['Go back to the fork and take the other passage', 55]));
def(250, end('dead', 'The Miks\' snake bite is poisonous.'));
def(251, ch('The courtyard of the Citadel.', ['Creep round the wall towards the tower', 222], ['Stride boldly across the courtyard', 179], ['Tiptoe through the shadows towards one of the groups', 321]));
def(252, drop(I.myriad), to(229));
def(253, sk(1, 'the cheese'), st(3, 'the cheese'), lk(1, 'the cheese'), ch('Leave the room.', ['The door in the left-hand wall', 13], ['The door opposite the one you came in by', 281]));
def(254, sk(-1, 'your twisted elbow'), st(-2, 'your fall'), to(197));
def(255, luck([to(198)], [to(290)], 'Test your Luck: a quick bluff'));
def(256, ch('He drains your will.', ['Bow down and salute him as your master', 65], ['Grab your sword and run him through', 155]));
def(257, ch('A rock giant stands by a door; three chests on a boulder.', ['Run for the other door', 237], ['Try to speak with it', 357], ['Move slowly towards the boxes', 200]));
def(258, ch('They are more interested in you than your gifts.', sp('Illusion', 'Impress them with an Illusion Spell: a rainbow', 140), ['Use another spell to impress them', [fn('loseSpell'), to(140)], [nosp('Illusion'), 'anyspell']], ['You have no spells: approach them', 366, '!anyspell']));
def(259, to(218));
def(260, item(I.silver), ch('Inside is a silver key.', ['Try it on the second box', 34], ['Try it on the third box', 299], ['Take it and make for the exit door', 237]));
def(261, ch('"What is the name of the guard you have come to treat?"', ['Kylltrog', 81], ['Pincus', 175], ['Blag', 394]));
def(262, fight(foe('Gark', 7, 11), {champs:[foe('Your Gark', 7, 11)], win:180, note:'If your Gark loses, finish the fight yourself.'}));
def(263, to(326));
def(264, fight(foe('Rhino-Man', 8, 9), {youDice:3, win:177, note:'Your super-strength: roll three dice for your Attack Strength.'}));
def(265, to(169));
def(266, ch('He turns into a Snake; the Dog Head flies at you.', ['Use a spell against them', 310], ['Search your backpack', 54]));
def(267, lk(-1, 'muddy water'), to(156));
def(268, to(210));
def(269, ch('"What would you say the dagger is worth?"', ['5 Gold Pieces', 205], ['8 Gold Pieces', 186], ['10 Gold Pieces', 225]));
def(270, ch('Two doors.', ['The door on the left', 185], ['The door on the right', 23]));
def(271, sk(-1, 'your numb arm'), ch('"Now, what can I do for you?"', ['Ask him the way onwards', 348], ['Draw your sword', 131]));
def(272, gold(8, 'the Black Elf\'s pockets'), ch('The Pocket Myriad is damaged.', ['Take it', [item(I.myriad)]], ['Leave it']), ch('What now?', ['Investigate the Wine Cellar', 242], ['Press on to the far door', 95]));
def(273, ch('What is the password?', ['Scimitar', 371], ['Ganjees', 255], ['Kraken', 49]));
def(274, ch('The armory cupboard is locked.', ['Smash the lock and choose a weapon', 353], ['Rummage in your backpack for an artefact', 277]));
def(275, ch('The Black Elf has a Pocket Myriad.', ['Fight him with your sword', [fight(foe('Black Elf', 8, 4), {win:272})]], ['Cast a Weakness Spell and fight him (his Skill falls to 5)', [fn('cast', {s:'Weakness'}), fight(foe('Black Elf', 5, 4), {win:272})], 'spell:Weakness'], ['Cast a Creature Copy Spell', [fn('cast', {s:'Creature Copy'}), fight(foe('Black Elf', 8, 4), {champs:[foe('Your Black Elf', 8, 4)], win:272})], 'spell:Creature Copy'], sp('Illusion', 'Cast an Illusion Spell', 399)));
def(276, ch('You are at the bottom of a deep pit.', sp('Strength', 'Cast a Strength Spell to dig footholes', 165), ['Shout for help', 202]));
def(277, ch('Which artefact will you use?', ['A Spider in a Jar', 330, 'has:' + I.spider], ['A Pocket Myriad', 315, 'has:' + I.myriad], ['Small Berries', 76, 'has:' + I.berries], ['None of these', 119, nohave(I.spider, I.myriad, I.berries)]));
def(278, fn('runestones'));
def(279, ch('You float freely. Where to?', ['The armory cupboard', 44], ['Behind the sorcerer', 318], ['The window', 78], ['Under the table', 335]));
def(280, to(323));
def(281, ch('Four small creatures spring to their feet.', ['Draw your sword', 382], ['Tell them you are just passing through', 285], ['Try to make conversation', 356]));
def(282, st(-2, 'the two halves crush your chest'), to(112));
def(283, end('dead', 'Without magic you are a prisoner for the rest of your days.'));
def(284, ch('The tentacle will not let go.', ['Fight it with your sword', 71], sp('Fire', 'Cast a Fire Spell', 114)));
def(285, ch('Two doors opposite.', ['The door on the left', 185], ['The door on the right', 23]));
def(286, to(140));
def(287, drop(I.ointment), ch('"Naught but an alchemist\'s healing balm!"', ['Offer a Pocket Myriad', 160, 'has:' + I.myriad], ['Offer some Gold Pieces', 27, 'gold>=1'], ['Beat a hasty exit and try the other door', 25]));
def(288, ch('The Ape-Dog attacks first, then the Dog-Ape.', sp('Strength', 'Cast a Strength Spell', 162), sp('Levitation', 'Cast a Levitation Spell', 86), ['Fight them', [fight([foe('Ape-Dog', 7, 4), foe('Dog-Ape', 6, 6)], {win:32})]]));
def(289, ch('What will you take from your backpack?', ['A Silver Mirror', 340, 'has:' + I.mirror], ['A Vial of Hogweed Essence', 214, 'has:' + I.hogweed], ['A Jar of Ointment', 305, 'has:' + I.ointment], ['None of these: go back to 304 and choose again', 304, nohave(I.mirror, I.hogweed, I.ointment)]));
def(290, ch('The Rhino-Man jabs with its pike.', ['Draw your sword', 325], sp('Weakness', 'A Weakness Spell', 307), sp('Levitation', 'A Levitation Spell', 70), sp('Strength', 'A Strength Spell', 264)));
def(291, drop(I.ointment), to(328));
def(292, ch('A sorceress in a four-poster bed shoots fire from her eyes.', sp('Shielding', 'Create a Shielding Spell', 376), ['Leave quickly and try the next door', 64], ['Tell her you have a special gift for her', 42]));
def(293, to(374));
def(294, to(99));
def(295, to(213));
def(296, to(292));
def(297, ch('Footsteps run towards you; the corridor forks.', ['The right fork', 2], ['The left fork', 316], ['Go back and ring for the butler', 75]));
def(298, ch('The chalice fizzes and spits. Are you sure?', ['Go back to 58 and choose again', 58], ['Drink it', 141]));
def(299, to(237));
def(300, fn('knives300'));
def(301, to(323));
def(302, to(169));
def(303, fight(foe('Golem', 8, 10), {skMod:-1, win:147, note:'Your sword clangs on rock: −1 to your Skill in this fight.'}));
def(304, ch('A stone Gargoyle hops down from its pedestal.', ['Draw your sword and advance', 172], ['Prepare to cast a spell', 26], ['Look through your bag', 289], ['Nip out and try the middle door', 64]));
def(305, drop(I.ointment), st(-2, 'the Gargoyle\'s blow'), to(64));
def(306, ch('A waist-high door: "Players Only".', ['Push it open', 52], ['Go back and enter the room with the fancy door', 132]));
def(307, st(-2, 'the pike clips your arm'), fight(foe('Rhino-Man', 4, 7), {win:177}));
def(308, to(257));
def(309, fn('dagger309'));
def(310, ch('Which spell will you use?', sp('Creature Copy', 'A Creature Copy Spell', 181), sp('Illusion', 'An Illusion Spell', 250), sp('E.S.P.', 'An E.S.P. Spell', 393), ['None of these: go back to 104 and choose again', 104, nosp('Creature Copy', 'Illusion', 'E.S.P.')]));
def(311, fn('loseSpell'), ch('The Devlin is almost on you.', ['Dive for cover', 178], ['Draw your sword', 61]));
def(312, drop(I.mirror), to(184));
def(313, st(2, 'the fruit'), flag('mute', 1), note('You cannot speak: you will not be able to use magic the next time spells are offered.'), ch('Leave the room.', ['The door in the left-hand wall', 13], ['The door opposite the one you came in by', 281]));
def(314, to(373));
def(315, drop(I.myriad), fn('arm', {w:I.sun}), to(191));
def(316, ch('Three Wheelies fling knives at you.', sp('Shielding', 'Use a Shielding Spell', 220), ['Test your Luck', [luck([to(139)], [to(300)], 'Test your Luck: the knives')]]));
def(317, lk(1, 'the warning of his appearance'), st(-1, 'the fear he instils'), ch('Continue upstairs.', ['The left-hand staircase', 19], ['The right-hand staircase', 197]));
def(318, ch('He wears a gold ring set with a large ruby.', ['Try to grab the ring', 381], ['Draw your sword quickly', 117], ['Search your backpack for an artefact', 277]));
def(319, st(-2, 'his teeth'), to(333));
def(320, ch('He blocks your E.S.P.', sp('Illusion', 'Continue with an Illusion Spell', 332), sp('Weakness', 'A Weakness Spell', 113), ['Draw your sword and attack', 351]));
def(321, ch('Two groups in the courtyard.', ['The two by the torch', 269], ['The group round the fire', 339]));
def(322, ch('What will you pull from your backpack?', ['A Spider in a Jar', 39, 'has:' + I.spider], ['A Charmed Amulet', 168, 'has:' + I.amulet], ['A Jar of Ointment', 291, 'has:' + I.ointment], ['None of these: draw your sword', 248, nohave(I.spider, I.amulet, I.ointment)]));
def(323, ch('A magic battlesword and a Silver Mirror appear. Take them? (You must leave your old sword.)', ['Take them', [fn('arm', {w:I.battle}), item(I.mirror)]], ['Leave them']), ch('Which door?', ['The brass-handled door', 386], ['The copper-handled door', 144], ['The bronze-handled door', 338]));
def(324, to(369));
def(325, fight(foe('Rhino-Man', 8, 9), {win:177}));
def(326, ch('Replace the book.', ['Continue browsing', 84], ['Leave by the far door behind the librarian', 31]));
def(327, drop(I.myriad), to(366));
def(328, ch('A six-headed Hydra!', ['Draw your sword and fight', 67], sp('Creature Copy', 'Use a Creature Copy Spell', 143), ['Use something from your backpack', 226]));
def(329, ch('She is a ghost, cursed by Balthus Dire.', ['Talk to her', 21], ['Move quickly past her along the path', 221]));
def(330, drop(I.spider), fight(foe('Spider-Man', 7, 5), {loseWounds:1, lose:[to(208)], win:119, note:'As soon as it wounds you once, turn to 208.'}));
def(331, sk(-1, 'the Snapperfish'), st(-3, 'the Snapperfish'), to(265));
def(332, ch('You are a Fire Demon with his Trident.', ['Spring across the table at him', 80], ['Command him to surrender', 48]));
def(333, st(-2, 'his teeth'), to(14));
def(334, to(275));
def(335, item(I.scroll), to(342));
def(336, fight(foe('Gark', 7, 11), {win:180, flee:{to:99, after:4}, note:'After four Attack Rounds you may escape through one of the far doors (turn to 99).'}));
def(337, fn('balthus', {why:'337'}));
def(338, to(90));
def(339, ch('An Orc, a Dwarf, a Goblin and his mistress round the fire, with a vial in an open box.', ['Sit down with them', 134], ['Ask whether you may join them', 149]));
def(340, drop(I.mirror), to(64));
def(341, to(209));
def(342, end('dead', 'Trapped by invisible walls under the table, you are his prisoner.'));
def(343, ch('Another fork.', ['Left', 55], ['Right', 249]));
def(344, ch('A door at the foot of the stairs.', ['Try the door', 7], ['Go back up to the ground-floor door', 5]));
def(345, to(140));
def(346, fight([foe('First Wheelie', 7, 6), foe('Second Wheelie', 6, 5)], {win:[ch('Which passage?', ['The left-hand passage', 243], ['The right-hand passage', 2])]}));
def(347, to(12));
def(348, ch('Three doors: brass, copper and bronze handles.', ['The brass-handled door', 207], ['The copper-handled door', 22], ['The bronze-handled door', 354], ['Ask his advice', 68]));
def(349, to(157));
def(350, to(218));
def(351, fight(foe('Balthus Dire', 12, 19), {win:400}));
def(352, ch('A Gark wakes and unsheathes its axe.', ['Dash for the doors', 203], ['Draw your sword', 16], ['Apologize for disturbing it', 216], ['Prepare to use a spell', 11]));
def(353, fn('balthus', {why:'353'}));
def(354, to(188));
def(355, to(351));
def(356, st(2, 'the rest'), lk(1, 'what they tell you'), ch('The Scouts offer to do you a good deed.', ['Take them up on it', 146], ['Leave by the door on the left', 185], ['Leave by the door on the right', 23]));
def(357, to(200));
def(358, ch('He tightens his hold.', ['Keep refusing', 148], ['Agree to come under his command', 256]));
def(359, to(29));
def(360, fn('hydra360'));
def(361, luck([to(297)], [to(126)], 'Test your Luck: the alarm bell'));
def(362, ch('Three gremlins round an altar with three chalices.', ['Enter the chamber', 58], ['Close the door and press on towards the Citadel', 156]));
def(363, ch('Three doors along the balcony.', ['The door to the left', 228], ['The door in the center', 64], ['The door to the right', 304]));
def(364, to(174));
def(365, fn('knifey'));
def(366, to(140));
def(367, ch('A large wooden door.', ['Open it slowly and quietly', 308], ['Charge the door down', 121]));
def(368, gold(28, 'their pockets'), to(15));
def(369, end('dead', 'The drape smothers you.'));
def(370, st(-2, 'the box falls on your shin'), ch('Your sword will not break the lock.', ['Try the first box', 260], ['Try the second box', 129], ['Forget the boxes and press on', 237]));
def(371, to(177));
def(372, to(95));
def(373, ch('"Join with me, or die. What say you?"', ['"Never. I will not turn against my countryfolk!"', 148], ['"I accept your offer." (You plan to outwit him.)', 256], ['"I am not defeated yet!" (You plan another spell.)', 358]));
def(374, ch('Balthus Dire sets a Clawbeast on you.', ['Draw your sword', 30], sp('Shielding', 'Cast a Shielding Spell', 109), sp('Weakness', 'Cast a Weakness Spell', 158)));
def(375, ch('An alphabetical listing of creatures. Which section?', ['Calacorms', 263], ['Miks', 135], ['Ganjees', 63]));
def(376, end('dead', 'The jets of fire sear through your shield.'));
def(377, ch('What will your next attack be?', sp('Illusion', 'An Illusion Spell', 332), sp('Weakness', 'A Weakness Spell', 113), sp('E.S.P.', 'An E.S.P. Spell', 320), ['None of these', 355]));
def(378, st(-4, 'an arrow in your calf'), to(209));
def(379, to(206));
def(380, to(213));
def(381, luck([item(I.ring), note('Lucky: you hold his ring.')], [note('Unlucky: the ring sticks.')], 'Test your Luck: grabbing the ring'), to(337));
def(382, ch('They panic. You put away your sword.', ['Press on', 285], ['Talk to them', 356]));
def(383, st(-2, 'his teeth'), ch('He bites your arm.', ['Beat him off with your sword', 333], ['Use a spell to free yourself', 189]));
def(384, fn('myriad384'));
def(385, st(2, 'the grog'), ch('Which game will you play?', ['Knifey-Knifey', 365], ['Runestones', 278], ['Six Pick', 171]));
def(386, ch('An open sewer and a rope.', ['Wade across', 204], ['Swing across on the rope', 108]));
def(387, drop(I.mirror), to(6));
def(388, to(157));
def(389, ch('A DEVLIN made of fire!', ['Draw your sword', 61], ['Look for cover', 178], ['Prepare a spell', 311]));
def(390, luck([to(350)], [to(122)], 'Test your Luck: she torments you'));
def(391, to(99));
def(392, to(196));
def(393, ch('They are Miks, and greedy for gold.', ['Offer them Gold Pieces', 27, 'gold>=1'], ['You have no gold: leave and try the other door', 25, 'gold<1']));
def(394, to(251));
def(395, st(-2, 'the blow in your back'), ch('"We are magical creatures ourselves."', ['Fumble in your backpack', 322], ['Draw your sword', 248], ['Try a Fire Spell on them (you have not tried one yet)', [fn('cast', {s:'Fire'}), to(85)], ['spell:Fire', '!seen:85']]));
def(396, to(183));
def(397, st(2, 'the bread and broth'), ch('What now?', ['Call out to the Calacorm', 69], ['Choose a spell to get out', 193]));
def(398, to(79));
def(399, fight(foe('Black Elf', 4, 4), {win:272}));
def(400, end('win', 'Balthus Dire is dead and his battle plan burns.'));
const PG0 = 16, PGN = 109;
const PG = [16, 17, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 32, 32, 32, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 35, 36, 36, 36, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 40, 40, 40, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 48, 48, 49, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 57, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 80, 81, 81, 81, 82, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 84, 85, 85, 85, 85, 85, 85, 85, 85, 86, 86, 87, 87, 87, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 96, 97, 97, 97, 97, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 102, 102, 102, 103, 103, 103, 103, 103, 103, 104, 105, 105, 105, 105, 105, 106, 106, 106, 106, 106, 106, 106, 107, 107, 107, 108, 108, 108, 108, 108, 108, 108, 108, 109, 109, 109];
const PE = [16, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 32, 32, 32, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 35, 36, 36, 36, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 40, 40, 40, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 48, 48, 49, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 57, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 80, 81, 81, 81, 82, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 84, 85, 85, 85, 85, 85, 85, 85, 85, 86, 86, 87, 87, 87, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 96, 97, 97, 97, 97, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 102, 102, 102, 103, 103, 103, 103, 103, 103, 104, 105, 105, 105, 105, 105, 106, 106, 106, 106, 106, 106, 106, 107, 107, 107, 108, 108, 108, 108, 108, 108, 108, 108, 109, 109, 109, 109];
const SPELL = s => s + ' Spell';
const DRINK = new Set(['24', '92', '105', '267', '385', '397']);
const canCast = (c, s) => { const F = F0(c); if(F.mute && F.muteHere === (c.g && c.g.sec)) return false; return inv(c).includes(SPELL(s)) || (s === 'Fire' && inv(c).includes(I.fireWine)); };
const spellsHeld = c => inv(c).filter(x => / Spell$/.test(x));
const hasSpellOpt = id => { const sec = S[String(id)]; return !!sec && JSON.stringify(sec.s).includes('spell:'); };
const sellBack = (c, h) => [];
const fnx = {
  /* casting a spell crosses it off; the Fire Wine can stand in for a Fire Spell; the Potion of Magic lets you keep the spell */
  cast(c, s, h){ const F = F0(c);
    if(inv(c).includes(SPELL(s.s))){ h.dropItem(c, SPELL(s.s)); }
    else if(s.s === 'Fire' && inv(c).includes(I.fireWine)){ h.dropItem(c, I.fireWine); h.say(c, 'You use the Fire Wine in place of a Fire Spell.'); return []; }
    else { h.say(c, `You have no ${SPELL(s.s)} to cast.`); return []; }
    if(+F.potDoses > 0) return [ch(`You may drink a dose of the Potion of Magic so that you need not cross off the ${SPELL(s.s)} (${F.potDoses} dose${+F.potDoses === 1 ? '' : 's'} left).`, ['Drink a dose and keep the spell', [fn('potKeep', {s:s.s})]], ['Do not drink it now', []])];
    return []; },
  potKeep(c, s, h){ const F = F0(c); F.potDoses = +F.potDoses - 1; h.addItem(c, SPELL(s.s)); h.say(c, `You drink a dose of the Potion of Magic and keep your ${SPELL(s.s)}.`);
    if(F.potDoses <= 0){ h.dropItem(c, I.potion); delete F.potDoses; } return []; },
  loseSpell(c, s, h){ const L = spellsHeld(c); if(!L.length){ h.say(c, 'You have no spells left to cross off.'); return []; }
    return [ch('Cross one spell (of your choice) off your list:', ...[...new Set(L)].map(x => [x, [drop(x)]]))]; },
  allGold(c, s, h){ return [{t:'goldAll'}]; },
  thirst(c, s, h){ const F = F0(c); if(F.thirst) return []; F.thirst = 1; return [sk(-1, 'your raging thirst, until you drink something')]; },
  quench(c, s, h){ const F = F0(c); if(!F.thirst) return []; delete F.thirst; h.say(c, 'You quench your thirst.'); return [sk(1, 'your thirst is quenched')]; },
  charge88(c, s, h){ const r = h.roll(1)[0]; h.rec('Charge the door: a six breaks it', [r], 6, 0, r === 6 ? 'it breaks' : 'it holds');
    if(r === 6) return [to(292)];
    return [st(-1, 'charging the door'), ch('The door holds.', ['Charge it again', [fn('charge88')]], sp('Strength', 'Use a Strength Spell', 170), ['Try the middle door', 64], ['Try the door at the far end of the balcony', 304])]; },
  charge170(c, s, h){ const r = h.roll(1)[0]; h.rec('Charge with your Strength Spell: 4, 5 or 6 breaks it', [r], 6, 0, r >= 4 ? 'it breaks' : 'it holds');
    if(r >= 4) return [to(292)];
    return [st(-2, 'charging the door'), ch('The door holds.', ['Charge it again', [fn('charge170')]], ['Try the middle door', 64], ['Try the far door', 304])]; },
  fleece91(c, s, h){ return [luck([item(I.fleece), to(140)], [ch('The Fleece will not come.', ['Test your Luck again', [fn('fleece91')]], ['Leave it and go through the door', 140])], 'Test your Luck: snatching the Golden Fleece')]; },
  giveGold(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you give him?', hint:`You have ${+c.gold || 0}.`, min:1, max:+c.gold || 1, k:'give', btn:'Give them'}, fn('give2')]; },
  give2(c, s, h){ const n = Math.min(+F0(c).give || 0, +c.gold || 0); delete F0(c).give; return [{t:'pay', n}]; },
  giveItem(c, s, h){ const L = inv(c).filter(x => !/ Spell$/.test(x) && !/^(Leather Armor|Lantern|Backpack)$/.test(x));
    if(!L.length){ h.say(c, 'You have no artefact to give.'); return [ch('Give nothing, then', ['Leave the room', 270])]; }
    return [ch('Which artefact will you give him?', ...L.map(x => [x, [drop(x)]]))]; },
  meat(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], hit = t > +c.sk; F.meatN = (+F.meatN || 0) + 1; if(hit) F.meatHit = (+F.meatHit || 0) + 1;
    h.rec(`The meat attacks your stomach (${F.meatN} of 3)`, r, 6, 0, hit ? 'over your Skill' : 'not over your Skill');
    const out = []; if(hit) out.push(st(-2, 'the meat fights its way out'));
    if(F.meatN < 3){ out.push(fn('meat')); return out; }
    const all = +F.meatHit === 3; delete F.meatN; delete F.meatHit;
    if(all) return [end('dead', 'All three attacks beat your Skill: the meat does fatal damage.')];
    out.push(ch('You survive. Leave the room.', ['The door in the left-hand wall', 13], ['The door opposite the one you came in by', 281])); return out; },
  meat166(c, s, h){ return [fn('meat')]; },
  /* Six Pick: stake gold on any numbers from 1 to 6, then roll one die */
  sixPick(c, s, h){ const F = F0(c), B = F.bets = F.bets || {}, staked = Object.values(B).reduce((a, b) => a + b, 0), free = (+c.gold || 0) - staked;
    const played = F.played171, can = (+c.gold || 0) > 0 || canCast(c, 'Fool\'s Gold');
    const o = [];
    if((+c.gold || 0) <= 0 && canCast(c, 'Fool\'s Gold')) o.push(['Cast a Fool\'s Gold Spell: the Games Master gives you 10 Gold Pieces for it', [fn('cast', {s:'Fool\'s Gold'}), gold(10, 'the Fool\'s Gold'), fn('sixPick')]]);
    if(free > 0) for(let k = 1; k <= 6; k++) o.push([`Stake on ${k}${B[k] ? ' (now ' + B[k] + ')' : ''}`, [{t:'num', q:`How many Gold Pieces on ${k}? (${free} free)`, min:1, max:free, k:'stake', btn:'Stake them'}, fn('stake', {k})]]);
    if(staked > 0) o.push(['Roll the die', [fn('sixRoll')]]);
    if(played || !can){ o.push(['Play Knifey-Knifey', 365], ['Play Runestones', 278], ['Stop playing and leave', 31]); }
    const bt = Object.keys(B).map(k => `${B[k]} on ${k}`).join(', ');
    return [ch(bt ? `Your stakes: ${bt}.` : (can ? 'Place your stakes.' : 'You have no gold and no Fool\'s Gold Spell: you cannot play.'), ...o)]; },
  stake(c, s, h){ const F = F0(c); F.bets = F.bets || {}; F.bets[s.k] = (F.bets[s.k] || 0) + (+F.stake || 0); delete F.stake; return [fn('sixPick')]; },
  sixRoll(c, s, h){ const F = F0(c), B = F.bets || {}, r = h.roll(1)[0], staked = Object.values(B).reduce((a, b) => a + b, 0), w = B[r] || 0;
    h.rec('Six Pick', [r], 6, 0, w ? 'you win' : 'no win'); F.played171 = 1; delete F.bets;
    const rul = (F.rul || {}).six || 'a', back = w ? (rul === 'a' ? w * 6 : w * 5) : 0, net = back - staked;
    h.say(c, `You roll ${r}. ${w ? `You staked ${w} on it and win five times the stake.` : 'Nothing was staked on it.'}`);
    return [gold(net, 'Six Pick'), fn('sixPick')]; },
  /* Knifey-Knifey: your opponent picks first; whoever rolls a 6 has the real dagger */
  knifey(c, s, h){ const F = F0(c), o = [['Play a game (tap to roll for him, then for yourself)', [fn('knife')]]];
    if(!F.played365 && canCast(c, 'Illusion')) o.push(['Cast an Illusion Spell to get out of playing', [fn('cast', {s:'Illusion'}), to(9)]]);
    if(F.played365) o.push(['Play Six Pick', 171], ['Play Runestones', 278], ['Bid your "friends" farewell and leave', 31]);
    return [ch(F.played365 ? 'Play again?' : 'You must play at least one game.', ...o)]; },
  knife(c, s, h){ for(let i = 0; i < 60; i++){ const a = h.roll(1)[0]; h.rec('Your opponent picks a dagger', [a], 6, 0, a === 6 ? 'the real one' : 'a dummy');
      if(a === 6){ F0(c).played365 = 1; h.say(c, 'Your opponent picks the real dagger. You survive and claim a prize.');
        return [ch('Choose your prize:', ['Two extra spells', [fn('extraSpell'), fn('extraSpell'), fn('knifey')]], ['50 Gold Pieces', [gold(50, 'the prize'), fn('knifey')]], ['An Enchanted Breastplate (2 off a creature\'s roll for its Attack Strength)', [item(I.plate), fn('knifey')]])]; }
      const b = h.roll(1)[0]; h.rec('You pick a dagger', [b], 6, 0, b === 6 ? 'the real one' : 'a dummy');
      if(b === 6) return [end('dead', 'You pick the real dagger and stab yourself through the heart.')]; }
    return [fn('knifey')]; },
  extraSpell(c, s, h){ return [ch('Choose a spell from the list:', ...SPELLS.map(([k]) => [k, [item(SPELL(k))]]))]; },
  /* Runestones: the app plays the other players' throws; each game is one tap */
  runestones(c, s, h){ const F = F0(c), o = [['Play a game', [fn('rune')]]];
    if(F.played278) o.push(['Play Six Pick', 171], ['Play Knifey-Knifey', 365], ['Leave the gaming room', 31]);
    return [ch(F.played278 ? 'Play again?' : 'You must play at least once.', ...o)]; },
  rune(c, s, h){ const F = F0(c); F.played278 = 1; const n = h.roll(1)[0]; let pl = ['you'].concat([...Array(n)].map((_, i) => 'player ' + 'BCDEFG'[i]));
    h.rec('How many other players join you', [n], 6, 0, n + ' other' + (n === 1 ? '' : 's'));
    let start = 0, best = 0; for(let i = 0; i < pl.length; i++){ const d = 1 + Math.floor(Math.random() * 6); if(d > best){ best = d; start = i; } }
    let at = start, guard = 0;
    while(pl.length > 1 && guard++ < 500){ let target = 12;
      while(guard++ < 500){ const r = h.roll(2), t = r[0] + r[1];
        if(pl[at] === 'you') h.rec(`You throw: under ${target} to pass it on`, r, 6, 0, t < target ? 'safe' : t === target ? 'it explodes in mid air' : 'it explodes');
        if(t === target){ target = 12; continue; }
        if(t > target){ const out = pl[at]; pl.splice(at, 1); h.say(c, out === 'you' ? 'The Runestone explodes in your hands.' : `The Runestone explodes on ${out}.`);
          if(out === 'you') return [sk(-2, 'your burned hands'), st(-4, 'your burned hands'), fn('runestones')];
          if(at >= pl.length) at = 0; break; }
        at = (at + 1) % pl.length; target--; } }
    h.say(c, 'You are the last player left.'); return [gold(36, 'the prize'), fn('runestones')]; },
  /* 205: you and the short man against the tall man; a die before each round says whom he attacks */
  dealers(c, s, h){ const F = F0(c); if(F.tall == null){ F.tall = 8; F.short = 6; }
    if(F.tall <= 0){ const sh = F.short > 0; delete F.tall; delete F.short; return [to(sh ? 309 : 368)]; }
    if(F.short <= 0) return [fight(foe('Tall man', 8, F.tall), {win:[fn('dealWon')], onRound:'keepTall'})];
    return [fn('dealDie')]; },
  dealDie(c, s, h){ const r = h.roll(1)[0], odd = r % 2 === 1; h.rec('Whom does the tall man attack?', [r], 6, 0, odd ? 'odd: the short man' : 'even: you');
    if(!odd) return [fight(foe('Tall man', 8, F0(c).tall), {rounds:1, after:[fn('dealers')], win:[fn('dealWon')], onRound:'keepTall', note:'One Attack Round against the tall man, then roll the die again.'})];
    return [fn('shortRound')]; },
  shortRound(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1] + 7, e = h.roll(2), u = e[0] + e[1] + 8;
    h.rec('You roll for the short man (Skill 7)', r, 6, 7, `${t} against the tall man's ${u}`);
    if(t > u){ F.tall -= 2; h.say(c, `The short man wounds the tall man (tall man Stamina ${Math.max(0, F.tall)}).`); }
    else if(u > t){ F.short -= 2; h.say(c, `The tall man wounds the short man (short man Stamina ${Math.max(0, F.short)}).`); }
    else h.say(c, 'They parry each other\'s blows.');
    if(F.short <= 0) h.say(c, 'The short man is dead: the tall man turns on you.');
    return [fn('dealers')]; },
  keepTall(c, st, f){ const x = f.foes[0]; if(x) F0(c).tall = Math.max(0, x.st); },
  dealWon(c, s, h){ F0(c).tall = 0; return [fn('dealers')]; },
  barge231(c, s, h){ return [luck([to(196)], [st(-1, 'your bruised shoulder'), ch('The door holds.', ['Test your Luck again', [fn('barge231')]], ['Go back to the first fork and take the other passage', 243])], 'Test your Luck: barging the door')]; },
  /* 235: take any two of the three finds; the Potion of Magic as well */
  loot235(c, s, h){ const F = F0(c), got = F.l235 = F.l235 || [];
    const all = [['8 Gold Pieces', gold(8, 'their pockets')], [I.copper, item(I.copper)], [I.ointment, item(I.ointment)]].filter(([n]) => !got.includes(n));
    if(got.length >= 2 || F.l235done){ delete F.l235; delete F.l235done; return [ch('Take the Potion of Magic (two doses)?', ['Take it', [item(I.potion), fn('potGot')]], ['Leave it', []]), ch('Where now?', ['Towards the Citadel', 245], ['Over to the two men talking by torchlight', 269])]; }
    return [ch(`You may take any two of these${got.length ? ' (taken: ' + got.join(', ') + ')' : ''}:`, ...all.map(([n, step]) => [n, [step, fn('pick235', {n}), fn('loot235')]]), ['That is all', [fn('done235'), fn('loot235')]])]; },
  pick235(c, s, h){ (F0(c).l235 = F0(c).l235 || []).push(s.n); return []; },
  done235(c, s, h){ F0(c).l235done = 1; return []; },
  potGot(c, s, h){ F0(c).potDoses = 2; return []; },
  /* 241: the Clawbeast knocks your sword away */
  claw241(c, s, h){ const F = F0(c), v = F.fs_claw == null ? 6 : +F.fs_claw; delete F.fs_claw;
    if(v <= 0) return [note('Your blow has taken the last of the Clawbeast\'s Stamina: it is dead.'), to(77)];
    F.clawSword = c.sorW; c.sorW = null;
    const win = [fn('clawWin')];
    return [ch('You are defenseless.', ['Fight on with your bare hands (−3 Skill for the rest of the fight)', [fight(foe('Clawbeast', 9, v), {win})]], ['Cast a Strength Spell and fight on at your normal Skill', [fn('cast', {s:'Strength'}), flag('strong', 1), fight(foe('Clawbeast', 9, v), {win})], 'spell:Strength'])]; },
  clawWin(c, s, h){ const F = F0(c); if(F.clawSword){ c.sorW = F.clawSword; h.say(c, `You pick up your ${c.sorW.n}.`); } delete F.clawSword; delete F.strong; delete F.fs_claw; return [to(77)]; },
  keep(c, st, f){ const x = f.foes[0]; if(x) F0(c)['fs_' + st.keepK] = Math.max(0, x.st); },
  knives300(c, s, h){ const r = h.roll(1)[0], n = r <= 3 ? r : 0; h.rec('How many knives hit you', [r], 6, 0, n ? n + ' hit' + (n === 1 ? 's' : '') : 'they miss');
    const out = n ? [st(-2 * n, n + ' knife wound' + (n === 1 ? '' : 's'))] : [];
    return out.concat([ch('Counter-attack.', sp('Illusion', 'With an Illusion Spell', 244), ['Draw your sword', 346])]); },
  dagger309(c, s, h){ const r = h.roll(1)[0], heads = r <= 3; h.rec('Toss for the dagger (1–3 heads, 4–6 tails)', [r], 6, 0, heads ? 'heads: you get it' : 'tails: he does');
    return [gold(10, 'your half of the 20 Gold Pieces'), to(heads ? 15 : 245)]; },
  balthus(c, s, h){ const o = {win:400};
    if(s.why === '337' && inv(c).includes(I.ring)){ o.foeSkMod = -2; o.note = 'You wear his Ring of Swordsmanship: his Skill is 2 lower.'; }
    const out = [];
    if(s.why === '353'){ out.push({t:'wpn', w:{n:'Enchanted Sword', atk:2}, keep:true}); o.note = 'Your enchanted sword adds 2 to your dice roll for your Attack Strength.'; }
    out.push(fight(foe('Balthus Dire', 12, 19), o)); return out; },
  hydra360(c, s, h){ if(!canCast(c, 'Creature Copy')) return [note('You do not have a third Creature Copy Spell.'), to(184)];
    return [ch('Cast the third Creature Copy Spell?', ['Cast it and let the Hydras fight to the death', [fn('cast', {s:'Creature Copy'}), fight(foe('Hydra', 10, 17), {champs:[foe('Your Hydra', 10, 17)], champLose:[to(184)], win:229})]], ['Do not', 184])]; },
  myriad384(c, s, h){ const r = h.roll(1)[0]; h.rec('Cast the line at the heads', [r], 6, 0, r >= 5 ? 'snared' : 'missed'); return [to(r >= 5 ? 252 : 107)]; },
  arm(c, s, h){ const b = {[I.sun]:4, [I.battle]:1}[s.w] || 0; return [{t:'wpn', w:{n:s.w, atk:b}, keep:s.w === I.sun}]; },
  /* 191: your twin has your scores as they are now */
  twin(c, s, h){ const w = c.sorW, k = (+c.sk || 0) + (w ? +w.atk || 0 : 0);
    return [fight(foe('Your twin', k, +c.st || 1), {win:119, note:'Your twin has your Skill, Stamina and Luck, armed as you are; it does not use its Luck.'})]; }
};
const fnDice = {
  charge88:() => ['Charge the door: roll one die (a six breaks it)', 1, 'Each failure costs 1 Stamina'],
  charge170:() => ['Charge the door: roll one die (4, 5 or 6 breaks it)', 1, 'Each failure costs 2 Stamina'],
  meat:(c) => [`The meat attacks (${(+F0(c).meatN || 0) + 1} of 3): roll two dice`, 2, `Over your Skill of ${+c.sk} costs 2 Stamina`],
  sixRoll:() => ['Roll the die for Six Pick', 1, ''],
  knife:() => ['Play Knifey-Knifey: roll for him, then for you, until someone rolls a 6', 1, 'A 6 is the real dagger'],
  rune:() => ['Play a game of Runestones', 2, 'One die for the number of players; then two dice for each throw: over the target, the stone explodes'],
  dealDie:() => ['Roll one die: odd, he attacks the short man; even, he attacks you', 1, ''],
  shortRound:() => ['Roll two dice for the short man', 2, 'The app rolls the tall man\'s'],
  knives300:() => ['Roll one die for the knives', 1, '1, 2 or 3: that many knives hit (2 Stamina each)'],
  dagger309:() => ['Toss a coin for the dagger (one die: 1–3 heads)', 1, 'Heads you get it'],
  myriad384:() => ['Throw one die', 1, '5 or 6 snares the heads']
};
const RULINGS = [
  {k:'six', q:'What a win at Six Pick pays', a:'Your winning stake comes back, and you win five times it on top', b:'You are paid five times your winning stake in all (the stake is part of it)', why:'Section 171 says you "win five times the stake" without saying whether the stake itself is returned.'}
];
const book0 = {id:'ff:2', sys:'ff', title:'The Citadel of Chaos', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  prov0:0, gold0:0, kit:['Leather Armor', 'Lantern', 'Backpack'], potion:false,
  noWeapon:c => F0(c).strong ? 0 : -3, bareLabel:'your bare hands',
  kitText:'You start with a sword, leather armor, a lantern and a backpack. You have no Provisions and no potion: your magic must see you through.',
  setupText:'Roll your Skill, Stamina and Luck as the book\'s rules say: Skill is one die + 6, Stamina two dice + 12, Luck one die + 6. You also roll two dice + 6 for your MAGIC: that is how many spells you may take.',
  startLine:'You set off up Craggen Rock towards the Citadel of Balthus Dire.',
  spellPick:{list:SPELLS, count:c => +F0(c).magic || 0, note:'Choose your spells from the list; you may take the same spell more than once. Each spell can be cast once.'},
  onRoll(c){ const F = F0(c); F.magic = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 6; c.ffSpells = {}; },
  begin(c){ const F = F0(c); if(!F.magic) F.magic = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 6;
    if(!F.spellsGiven){ F.spellsGiven = 1; for(const [k, n] of Object.entries(c.ffSpells || {})) for(let i = 0; i < +n; i++) inv(c).push(SPELL(k)); } },
  setupRows(c){ const F = F0(c); return F.magic ? [['Magic', F.magic + ' (the number of spells you may take)']] : []; },
  test(c, t){ let m;
    if((m = t.match(/^spell:(.+)$/))) return canCast(c, m[1]);
    if((m = t.match(/^nosp:(.+)$/))) return !m[1].split(',').some(s => canCast(c, s));
    if(t === 'anyspell') return SPELLS.some(([k]) => canCast(c, k)); },
  onEnter(c, id){ const F = F0(c), out = [];
    if(F.muteHere && F.muteHere !== id){ delete F.mute; delete F.muteHere; }
    if(F.mute && !F.muteHere && id !== '313' && hasSpellOpt(id)){ F.muteHere = id; out.push(note('You still cannot speak: you cannot cast a spell here.')); }
    if(F.thirst && DRINK.has(id)) out.push(fn('quench'));
    return out; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start' || !F0(c).thirst) return [];
    return [['Drink something described in this section (it ends your thirst)', [fn('quench')]]]; },
  use:{
    'Luck Spell':{fight:false, x:'You cast a Luck Spell', fn:(c, H) => H.chg(c, 'lk', Math.floor(+c.lkI / 2), {why:'the Luck Spell'})},
    'Skill Spell':{fight:false, x:'You cast a Skill Spell', fn:(c, H) => H.chg(c, 'sk', Math.floor(+c.skI / 2), {why:'the Skill Spell'})},
    'Stamina Spell':{fight:false, x:'You cast a Stamina Spell', fn:(c, H) => H.chg(c, 'st', Math.floor(+c.stI / 2), {why:'the Stamina Spell'})},
    'Bottle of Wine':{x:'You drink the wine', fn:(c, H) => { if(F0(c).thirst){ delete F0(c).thirst; H.chg(c, 'sk', 1, {why:'your thirst is quenched'}); } }}
  },
  fightActs(c, st, f){ if(!inv(c).includes(I.dagger) || f.champs && f.champs.length) return [];
    return [{label:'Throw the enchanted dagger (2 Stamina damage, no roll; once only)', noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => y.st > 0); if(!x) return; x.st = Math.max(0, x.st - 2); h.dropItem(c, I.dagger); h.say(c, `The dagger strikes ${x.n}: Stamina ${x.st}.`); }}]; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'foe' && inv(c).includes(I.plate)) return v - 2;
    return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    const L = spellsHeld(c), cnt = {}; for(const x of L) cnt[x] = (cnt[x] || 0) + 1;
    r.push(['Spells left', L.length ? Object.entries(cnt).map(([k, n]) => n > 1 ? `${k.replace(/ Spell$/, '')} ×${n}` : k.replace(/ Spell$/, '')).join(', ') : 'none']);
    if(+F.potDoses > 0) r.push(['Potion of Magic', `${F.potDoses} dose${+F.potDoses === 1 ? '' : 's'}: drink one after casting to keep the spell`]);
    if(F.thirst) r.push(['Thirst', '−1 Skill until you drink something']);
    if(F.mute) r.push(['Mute', 'you cannot speak: the next time spells are offered, you cannot cast one']);
    const m = []; if(F.combo) m.push('the sorcerer\'s door combination is 217'); if(F.password) m.push('the password is Scimitar');
    if(m.length) r.push(['You know', m.join('; ')]);
    return r; }
};
window.BOOKS.ff2 = book0;
})();
