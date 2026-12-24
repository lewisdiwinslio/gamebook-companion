/* Steve Jackson (Paul Mason and Steve Williams), Demons of the Deep (Fighting Fantasy 19, Puffin, 1986). Sections 1 to 400.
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
const I = {pearl:'Black Pearl', glow:'Glowfish', axe:'Axefish', saw:'Sawfish', bore:'Borefish', knife:'Knifefish', ring:'Ring of Protection against Poison', claw:'Crab\u2019s Claw', crown:'Jade Crown', trident:'Trident', bottle:'Blue Bottle for Greylock', harpoon:'Harpoon', redsword:'Red-glowing Sword', necklace:'Sea Hag\u2019s Necklace', ice:'Crystal of Ice', atl:'Crown of Atlantis'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const SK = (y, n, q) => ({t:'skill', y:A(y), n:A(n), q});
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const prov = n => ({t:'prov', n});
const pay = n => ({t:'pay', n});
const has = x => 'has:' + x;
def('start', note('You start with a sword, leather armor and a bag holding Provisions for ten meals (eat one at any time except in a battle for 4 Stamina). There is no potion. Captain Bloodaxe throws you overboard with your hands tied.'), to(1));
const LK = (y, n, q) => iff('charm', ch('Use the Lucky Charm, or Test your Luck?', ['Use the Lucky Charm: you are Lucky, with no roll', [fn('charmUse')].concat(A(y))], ['Test your Luck', [luck(y, n, q)]]), luck(y, n, q));
def(1, ch('A spell on the pentagram has given you gills.', ['Pull off your heavy belt and swim back to the surface', 63], ['Explore the sunken courtyard', 173]));
def(2, ch('The path splits in two.', ['Go to the left', 359], ['Go to the right', 174]));
def(3, to(196));
def(4, ch('A princess sleeps until a hero kisses her. Will you try?', ['Agree to try', 399], ['Decline the honor', 284]));
def(5, ch('What will you offer the Sea Hag?', ['A Black Pearl', 127, has(I.pearl)], ['A Toolfish', 229, 'tool'], ['A magic sword', 81, has(I.redsword)], ['You have none of these: attack', 254]));
def(6, iff(has(I.glow), to(324), to(180)));
def(7, ch('What will you appeal to?', ['Its will', 334], ['Its friendship', 178], ['Its hatred of pirates', 287]));
def(8, ch('The small Crabs attack from all sides.', ['Stand and fight them', 169], ['Flee', 118]));
def(9, lk(2, 'riding the Sea-horse'), to(269));
def(10, to(159));
def(11, ch('The Statue asks if you will fight for your prize or flee.', ['Fight the Statue', 232], ['Flee like a coward', 39], ['Return the crown', 217]));
def(12, iff(has(I.glow), to(258), to(113)));
def(13, fight([foe('First Batfish', 6, 4), foe('Second Batfish', 6, 4), foe('Third Batfish', 6, 4), foe('Fourth Batfish', 6, 4)], {win:390}));
def(14, drop(I.bottle), restore(['st', 'lk']), to(376));
def(15, lk(2, 'showing mercy'), to(197));
def(16, ch('Three places catch your eye.', ['A huge red dome with a broken top', 223], ['A clear, smooth patch of sand', 196], ['A square stone building', 340]));
def(17, st(-2, 'the Bone Demon\u2019s spear'), to(168));
def(18, drop(I.axe), ch('You find an ordinary sword here.', ['Take the sword', [{t:'wpn', w:{n:'Sword', atk:0, dmg:2, sword:true, edge:true}, keep:true}, to(148)], '!armed'], ['Go on downstream', 148]));
def(19, iff(has(I.ring), note('Your ring protects you from the poison.'), st(-1, 'the burning tentacle')), ch('What will you do now?', ['Leave the house', 381], ['Drag the chest out with your sword', 325], ['Attack the Anemones', 94]));
def(20, ch('Red and orange fruit hang from the vines.', ['Sample a fruit', 124], ['Go on without eating', 234]));
def(21, LK(59, 110));
def(22, fn('cyrano', {pay:true}), fight(foe('Cyrano', 11, 10), {winWounds:3, win:176, loseWounds:3, lose:46, note:'The fight is over when one of you has taken three wounds.'}));
def(23, ch('A Dolphin swims towards you.', ['Flee', 259], ['Speak to it', 198], ['Attack it', 387]));
def(24, LK(348, 123));
def(25, fight([foe('Sawfish', 8, 10), foe('Merman', 10, 5)], {win:181, flee:{to:150}}));
def(26, sk(-1, 'the Ghost\u2019s chill'), ch('The Ghost hovers before you.', ['Flee', 10], ['Stay and see what the Ghost wants', 321]));
def(27, end('fail', 'You float on a plank, alive but beaten. Your adventure is over.'));
def(28, fight(foe('Sea Dragon', 10, 24), {win:86}));
def(29, st(-1, 'the sharp coral'), to(23));
def(30, LK(252, 183));
def(31, ch('Which Toolfish will you use?', ['The Axefish', 214, has(I.axe)], ['The Sawfish', 342, has(I.saw)], ['The Borefish', 179, has(I.bore)]));
def(32, ch('Which way will you go?', ['Towards a distant sunken cathedral', 269], ['Towards a gleaming coral reef', 160], ['Towards a cliff with a dark cave', 62]));
def(33, gold(2), to(269));
def(34, iff(has(I.claw), to(205), to(186)));
def(35, ch('King Seamoss is keen to hear you.', ['Tell your story and ask for help', 208], ['Offer him the jade crown', 265, has(I.crown)], ['Ask if you can do him a service', 4]));
def(36, fight(foe('Sea Dragon', 10, 24), {win:277}));
def(37, ch('A Devilfish swims at you out of the window.', ['Attack it', 294], ['Ignore it', 80], ['Flee', 117]));
def(38, ch('A Lion Fish swims at you.', ['Fight it with your sword', 73], ['Flee back down the path', 396], ['Swim to the top of a seaweed tree', 293]));
def(39, LK([lk(-2, 'the curse')], [lk(-2, 'the curse'), st(-2, 'the stone head')]), to(257));
def(40, ch('You find the ship\u2019s charts in the captain\u2019s cabin.', ['Visit the treasure-hold', 192, '!f:hold'], ['Leave', 222]));
def(41, to(251));
def(42, st(-1, 'the coral'), to(197));
def(43, ch('A Sea Dragon lies curled on its treasure.', ['Flee', 231], ['Attack', 28], ['Tell it the story of your adventure', 7]));
def(44, lk(4, 'the Water Sprite\u2019s blessing'), ch('Which way now?', ['Swim towards a larger coral formation', 87], ['Go towards the rocks and sunken timbers', 111]));
def(45, flag('ringA'), to(314));
def(46, fn('skUp', {n:2}), to(111));
def(47, ch('How will you defeat the pirates?', ['Attack them boldly with your sword', 116], ['Use the Black Pearls you have gathered', 358, has(I.pearl)], ['Use a magic Toolfish', 188, 'tool'], ['Summon the Sea Dragon', 243, 'f:dragon']));
def(48, ch('The bottle holds an envelope marked \u2018Greylock\u2019.', ['Open the bottle and read the letter', 139], ['Throw the bottle away', 397], ['Keep the bottle unopened', 344]));
def(49, ch('The tunnel divides again.', ['Go right', 385], ['Go left', 245]));
def(50, ch('A huge Shark closes in and the Dolphin darts at it.', ['Join the Dolphin against the Shark', 218], ['Let them fight it out', 72]));
def(51, fight(foe('Captain Bloodaxe', 11, 12), {win:189}));
def(52, ch('The monster comes for you again.', ['Attack it', 383], ['Try to out-swim it', 129]));
def(53, ch('The cliff face is pocked with caverns.', ['Examine the cliff face', 320], ['Swim up to the top of the cliff', 260], ['Swim out over the city', 64]));
def(54, item(I.pearl, I.pearl), ch('A sword in the room glows red.', ['Take the sword', 330], ['Leave it', 255]));
def(55, drop(I.bore), ch('The Troll sinks.', ['Untie a ship\u2019s boat and float up in it', 238], ['Head for the treasure-hold', 369]));
def(56, item(I.pearl, I.pearl, I.pearl), ch('A necklace hangs on the dead Sea Hag; a chest lies across a fissure.', ['Take the necklace and look at the chest', [item(I.necklace), to(388)]], ['Look at the chest', 388], ['Take the necklace and leave', [item(I.necklace), to(162)]], ['Leave', 162]));
def(57, ch('The Merman will sell you some Toolfish.', ['Offer gold', 132, 'gold>=1'], ['Offer a Black Pearl', 373, has(I.pearl)], ['Offer the harpoon', 76, has(I.harpoon)], ['Thank him and leave', 150], ['Attack him', 329]));
def(58, st(-2, 'the coral'), ch('You are back below the trapdoor.', ['Go downstream', 221], ['Try to get through the trapdoor', 365]));
def(59, to(6));
def(60, item(I.ring), to(347));
def(61, ch('You have no such artefact.', ['You know the name of a helpful Dolphin', 288, 'f:dolphin'], ['You do not', 145]));
def(62, ch('A Sea Dragon lies curled on its treasure.', ['Flee', 231], ['Attack', 28], ['Tell it the story of your adventure', 7]));
def(63, end('dead', 'The pirates row after you. You are dead.'));
def(64, ch('What will you look at?', ['The palace with striped domes', 103], ['A large sunken galleon on its side', 282], ['An underwater garden', 2]));
def(65, ch('Squirming creatures cover the broken stone.', ['Swim down to look', 311], ['Swim harder to get past', 272]));
def(66, fn('batfeed'));
def(67, ch('\u2018Have you any Silver Pearls?\u2019', ['Yes', 241, has('Silver Pearl')], ['No', 393]));
def(68, to(292));
def(69, fight(foe('Merman', 9, 10), {win:326, flee:{to:152}}));
def(70, st(2, 'the fishy doctor'), to(296));
def(71, lk(2, 'the Elemental\u2019s blessing'), to(220));
def(72, st(-1, 'fleeing'), lk(-1, 'cowardice'), to(104));
def(73, fight(foe('Lion Fish', 9, 12), {win:102}));
def(74, flag('dull'), note('Your sword is dulled: \u22121 to your Attack Strength with it from now on.'), ch('The trapdoor will not open.', ['Use the Axefish', 134, has(I.axe)], ['Use the Sawfish', 323, has(I.saw)], ['Go upstream', 384, '!f:up'], ['Go downstream', 221]));
def(75, fight([foe('First Skeleton', 8, 5), foe('Second Skeleton', 7, 6)], {win:328, flee:{to:295}}));
def(76, ch('He does not need that.', ['Make a different choice', 57], ['Leave', 150]));
def(77, ch('The Sea Ogre leaves. How will you escape?', ['Use the Sawfish', 362, has(I.saw)], ['Use the Axefish', 18, has(I.axe)], ['Use the ice crystal', 394, has(I.ice)], ['Call the Dolphin by name', 337, 'f:dolphin'], ['None of these', 91]));
def(78, to(244));
def(79, fn('giveSword'), fight(foe('Swordfish', 11, 10), {win:158}));
def(80, st(-2, 'the barbed tail'), to(294));
def(81, drop(I.redsword), fn('hagGift'), to(162));
def(82, iff(has(I.ring), to(250), to(336)));
def(83, fn('stUp', {n:2, full:true}), ch('A dagger lies in the chest.', ['Take the dagger', 263], ['Leave it', 381]));
def(84, item('Healing Potion'), to(159));
def(85, to(210));
def(86, item(I.pearl, I.pearl, 'Fine Sapphire'), gold(12), to(202));
def(87, ch('The Kraken reaches up for you.', ['Swim down and fight the Kraken', 253], ['Hide in a niche in the coral wall', 99], ['Turn and make for open water', 309]));
def(88, to(150));
def(89, to(103));
def(90, {t:'dice', d:'3d6', k:'trap', q:'Roll three dice against your current Stamina'}, iff('trap3', [], st(-1, 'the strain')), to(271));
def(91, LK(200, 392));
def(92, ch('Both Giant Crabs are dead.', ['Sample the crab meat yourself', 400], ['Look at the brick building', 341], ['Leave the area', 389]));
def(93, st(-2, 'the Grouper\u2019s bite'), to(119));
def(94, iff(has(I.ring), to(45), to(314)));
def(95, end('dead', 'You have been turned into a fish. Your adventure is over.'));
def(96, ch('A small ruined house stands near a deep abyss.', ['Look at the little house', 172], ['Swim past it down into the abyss', 6]));
def(97, item('Silver Pearl'), st(-2, 'the Sea Spider'), fight(foe('Sea Spider', 7, 10), {win:371, flee:{to:222}}));
def(98, fight(foe('Moray Eel', 7, 12), {win:131}));
def(99, ch('The Kraken tears at the coral to reach you.', ['Use the ice crystal', 193, has(I.ice)], ['Use the Potion of Vaporous Essence', 278, has('Potion of Vaporous Essence')], ['Use a Toolfish', 31, 'tool'], ['Attack with your sword', 253], ['None of the above', 147]));
def(100, fn('pearlArmy'));
def(101, lk(2, 'helping the Ghost'), gold(1), fn('halfSt'), roll('1d6', [[1, 2, to(84)], [3, 4, to(360)], [5, 6, to(48)]], 'Roll one die for the sealed bottle'));
def(102, ch('An old man in a cottage inside a bubble waves you to the front.', ['Swim back into the gardens', 322], ['Go to the front and meet him', 135]));
def(103, ch('Two guards patrol the palace entrance.', ['Swim down quickly and attack them', 333], ['Swim slowly down and hail them', 35], ['Try to enter one of the towers', 89]));
def(104, flag('_skNext', -1), {t:'prov', n:-99}, note('You are dizzy: \u22121 Skill in your next battle only. Your Provisions are gone.'), ch('A walled garden one side, a sunken ship the other.', ['Go through the gate into the garden', 2], ['Look at the ship', 282]));
def(105, end('fail', 'You are alive on the shore at Port Blacksand, but the pirates are free. Your adventure is over.'));
def(106, LK(155, 204));
def(107, to(202));
def(108, LK(9, 380));
def(109, fn('ogre109'));
def(110, end('dead', 'The cursed trident drags you on for ever. Your adventure is over.'));
def(111, ch('Little Octopuses swarm around you.', ['Flee', 142], ['Attack them', 290], ['Offer them some food', 34]));
def(112, LK(64, 98));
def(113, LK(29, 182));
def(114, to(385));
def(115, ch('You have a Black Pearl, so you can free the Water Elemental.', ['Give it a Pearl', 343], ['Ask what it will give in exchange', 242], ['Tell it you have no Pearl', 187]));
def(116, end('dead', 'The pirates\u2019 numbers overwhelm you. Your adventure is over.'));
def(117, LK(78, 294));
def(118, st(-2, 'the crawling creatures'), to(389));
def(119, fight(foe('Grouper', 8, 12), {winWounds:2, win:340, note:'Wound it twice and it flees.'}));
def(120, to(361));
def(121, ch('The Mermen will let you go if you give up everything but one weapon.', ['Accept and leave', 356], ['Attack with your sword', 281], ['Snatch up the fallen Merman\u2019s trident and attack', 21]));
def(122, fight(foe('Sea Snakes', 9, 7), {win:206, flee:{to:3}, foeDmg:3, noLuck:true, snakeLuck:true, note:'Each bite costs 3 Stamina (Luck makes it 1, or 4 if unlucky).'}));
def(123, st(-1, 'the Clam'), fight(foe('Sea Spider', 7, 10), {win:268, skMod:-2, clam:true, note:'The Clam on your leg: \u22122 to your Attack Strength while it holds you. You must free yourself before you can escape.'}));
def(124, st(2, 'the fruit'), to(234));
def(125, lk(3, 'slaying the Kraken'), item(I.pearl, I.pearl, I.pearl), to(382));
def(126, ch('\u2018Return my crown and I will let you live.\u2019', ['Return the crown', 149], ['Keep it and fight to the end', 289]));
def(127, fn('hagPearls'), to(162));
def(128, ch('What gift will you offer the Water Sprite?', ['Food', 364, 'prov>=1'], ['Gold', 213, 'gold>=1'], ['A magic item', 352]));
def(129, LK([LK(148, 256)], [lk(-1, 'the second try'), to(256)], 'Dodge the Sea Ogre: Test your Luck (you must be Lucky twice)'));
def(130, lk(-1, 'a useless fish'), ch('This fish is no use in battle.', ['Choose another fish', 188], ['Try another tactic', 47]));
def(131, gold(1), to(64));
def(132, ch('The Merman wants 2 Gold Pieces for each fish.', ['Pay his price', [flag('tsPay', 'gold'), to(316)], 'gold>=2'], ['Make a different offer', 57], ['Leave', 150]));
def(133, fight(foe('Shark', 8, 15), {win:370, note:'You have no time to eat or drink a potion first.'}));
def(134, drop(I.axe), to(23));
def(135, ch('Greylock asks you in.', ['You have something bearing the name Greylock', 14, has(I.bottle)], ['You do not', 225]));
def(136, to(347));
def(137, fn('cyrano'), fight(foe('Cyrano', 11, 10), {winWounds:3, win:176, loseWounds:3, lose:46, note:'The fight is over when one of you has taken three wounds.'}));
def(138, ch('The Mermen point the way.', ['To the Sea Dragon', 62], ['To the sunken cathedral', 202], ['To the Water Sprite', 363]));
def(139, st(-2, 'the foul liquid'), to(159));
def(140, ch('The Dragon leaves with its treasure. Night is near.', ['Untie a ship\u2019s boat and float up in it', 238], ['Head for the treasure-hold', 369]));
def(141, to(65));
def(142, fn('octopus'), ch('Which way now?', ['Swim to the huge coral formation', 87], ['Go the other way', 382]));
def(143, drop('Potion of Vaporous Essence'), to(148));
def(144, flag('_skNext', -2), note('Dizzy: \u22122 to your Attack Strength in your next battle only.'), ch('Which way now?', ['Swim towards a larger coral formation', 87], ['Go towards the rocks and sunken timbers', 111]));
def(145, ch('The sun is on the horizon.', ['Swim for the surface', 27], ['Dive towards another sunken ship below', 369]));
def(146, ch('Four hungry Batfish swim at you.', ['Fight them', 13], ['Toss them food', 66, 'prov>=1']));
def(147, ch('The Kraken can almost reach you.', ['Fight it', 253], ['Dodge past the tentacles', 309]));
def(148, ch('Two Giant Crabs live in the old brick building.', ['Attack them', 219], ['Swim away', 32], ['Throw food to them', 298, 'prov>=1']));
def(149, drop(I.atl), to(23));
def(150, to(196));
def(151, ch('The Dolphin leaves you by a galleon and a garden gate.', ['Go through the gate', 2], ['Look at the sunken ship first', 282]));
def(152, to(43));
def(153, ch('A withered Sea Hag glares at you.', ['Apologize and offer her a gift', 5], ['Flee', 368], ['Attack her', 254]));
def(154, ch('Greylock has done what he can.', ['Go to find the Sea Dragon', 114], ['Do not meet the Sea Dragon', 261]));
def(155, drop(I.necklace), to(162));
def(156, end('dead', 'The Dolphin takes you to the wrong pirates. Your adventure is over.'));
def(157, ch('How will you clink the coins?', ['Twice, then three times', 68], ['Three times, then three times again', 315], ['Three times, then twice', 292]));
def(158, ch('A silver flask is all that is left.', ['Drink from it', 203], ['Ignore it and leave', 355]));
def(159, ch('A huge Grouper swims lazily towards you.', ['Attack with your sword', 119], ['Use the harpoon', 280, has(I.harpoon)], ['Swim away', 230], ['Circle around it', 93]));
def(160, ch('A Water Sprite watches you.', ['Attack', 30], ['Tell it your story', 305], ['Offer it a gift', 128]));
def(161, ch('A blue glow shines in the labyrinth.', ['Swim towards it', 251], ['Keep to the dark areas', 346]));
def(162, ch('A brain coral splits the tunnel.', ['Go down and to the left', 49], ['Go up and to the right', 395]));
def(163, prov(2), ch('An ordinary sword and a ring of greenish brass are here.', ['Take the sword', [{t:'wpn', w:{n:'Sword', atk:0, dmg:2, sword:true, edge:true}, keep:true}, ch('The ring?', ['Take the ring', 248], ['Leave it and swim downstream', 148])], '!armed'], ['Take the ring', 248], ['Leave it and swim downstream', 148]));
def(164, fn('gamble'));
def(165, end('dead', 'The necklace drags you down into the fiery depths. Your journey is over.'));
def(166, ch('The Sea-horse eats from your hand.', ['Go on your way', 291], ['Attack it', 302], ['Jump on it and ride', 108]));
def(167, ch('Where will you ask the Elemental to carry you?', ['Fish Island', 207], ['Pirate Cove', 262], ['Bloodaxe Island', 308], ['Skull Island', 279]));
def(168, fight([foe('Sword-arm', 9, 6), foe('Spear-arm', 7, 6), foe('Axe-arm', 4, 8, {dmg:4})], {mode:'all', win:54, note:'All three arms attack each round; the Axe-arm does double damage.'}));
def(169, {t:'stD', d:'1d6', why:'the crabs'}, LK(249, 319));
def(170, to(269));
def(171, lk(-1, 'the Elemental\u2019s sorrow'), to(42));
def(172, ch('Two Sea Anemones wave their tentacles.', ['Leave the house', 381], ['Examine the Anemones', 297]));
def(173, ch('Someone watches you from the large building.', ['Go in and confront them', 211], ['Swim up and out of the courtyard', 16]));
def(174, ch('A bubbling roar comes from ahead.', ['Flee the other way', 359], ['Go forward to see what made it', 38]));
def(175, flag('pearlWord'), ch('\u2018Have you any Silver Pearls?\u2019', ['Yes', 241, has('Silver Pearl')], ['No', 154]));
def(176, fn('skUp', {n:1}), to(111));
def(177, end('fail', 'The Dolphin carries you home to Port Blacksand. You did not find the pirates, but you have your life.'));
def(178, flag('dragon'), ch('Clink two gold coins three times and three times again, and the Dragon will come.', ['You have 2 Gold Pieces to clink', 107, 'gold>=2'], ['You do not', 391]));
def(179, drop(I.bore), ch('The Kraken eats the Borefish.', ['Release another Toolfish', 31, 'tool'], ['Try something different', 99]));
def(180, to(256));
def(181, fn('toolsLeft'));
def(182, end('dead', 'Your gills vanish in the dark. Your adventure is over.'));
def(183, {t:'stD', d:'2d6', why:'the whirlpool'}, flag('_skNext', -2), note('Dizzy: \u22122 to your Attack Strength in your next battle only.'), ch('Which way now?', ['Swim towards a larger coral formation', 87], ['Go towards the rocks and sunken timbers', 111]));
def(184, LK([fn('skUp', {n:1}), fn('skFull')], [fn('stTo1')]), to(159));
def(185, to(347));
def(186, prov(-1), ch('A few Octopuses still pull at your bag.', ['Pull them off with your hands', 301], ['Attack with your sword', 290]));
def(187, ch('Will you fight the Elemental\u2019s demon jailer?', ['Agree to fight the demon', 171], ['Rather not', 71]));
def(188, ch('Which Toolfish will you use against the Troll?', ['The Axefish', 306, has(I.axe)], ['The Borefish', 55, has(I.bore)], ['The Sawfish', 264, has(I.saw)], ['The Glowfish', 130, has(I.glow)]));
def(189, end('win', 'The Troll goes to Davy Jones\u2019s locker and you sail home with your treasure. Your adventure has ended well.'));
def(190, ch('The Mermen offer hospitality.', ['Try the sauna baths', 266], ['Visit the games room', 164]));
def(191, ch('A picture shows you fleeing from huge tentacles.', ['Leave the building', 390], ['Stay and look at more pictures', 367]));
def(192, flag('hold'), gold(1), ch('The treasure-hold is empty.', ['Leave', 222], ['Check the captain\u2019s cabin', 40, '!f:cabin']));
def(193, drop(I.ice), to(303));
def(194, ch('The Water Sprite tells you about the Black Pearls.', ['You are ready to confront the pirates', 382], ['Swim to the Kraken\u2019s lair for more Pearls', 87]));
def(195, ch('The chest is too heavy to carry.', ['Open it', 83], ['Leave it and go', 381]));
def(196, ch('A voice speaks in your head from a skull in the sand.', ['Run away', 10], ['Listen to the voice', 321], ['Attack', 26]));
def(197, ch('You are below the trapdoor again.', ['Go on downstream', 221], ['Try to get through the door', 365]));
def(198, iff(has(I.crown), to(300), to(50)));
def(199, item('Healing Potion'), to(154));
def(200, fn('stTo1'), ch('You squeeze out; an ordinary sword lies here.', ['Take the sword', [{t:'wpn', w:{n:'Sword', atk:0, dmg:2, sword:true, edge:true}, keep:true}, to(148)], '!armed'], ['Swim on downstream', 148]));
def(201, lk(-1, 'breaking your word'), to(361));
def(202, ch('A Sea-horse grazes on a meadow of seaweed.', ['Go straight to the cathedral', 141], ['Attack the Sea-horse', 291], ['Pick some seaweed and approach it', 166]));
def(203, fn('cyranoSt'), to(355));
def(204, {t:'dice', d:'3d6', k:'trap', q:'Roll three dice against your current Stamina'}, iff('trap3', to(286), to(165)));
def(205, drop(I.claw), lk(2, 'the Octopuses\u2019 meal'), ch('Which way now?', ['Examine the huge coral formation', 87], ['Go the other way', 382]));
def(206, ch('The Sea Snakes are dead.', ['Swim up and out of the arena', 3], ['Go down to the arena floor', 304]));
def(207, to(47));
def(208, fight(foe('Sharkspear', 9, 12), {lowSt:2, lowTo:[to(185)], downAt:2, win:70, flee:{to:185}, note:'The bout ends when one of you is down to 2 Stamina.'}));
def(209, gold(1), iff(has(I.ring), note('Your ring protects you from the poison.'), sk(-2, 'the Scorpion-fish')), to(20));
def(210, fight(foe('Water Elemental', 9, 11), {downAt:2, win:[ch('The Elemental begs for mercy.', ['Let it live', 15], ['Finish it off', 386])], flee:{to:58}}));
def(211, item('Lucky Charm'), fn('charmGet', {n:1}), ch('Stairs lead up and a dark shaft leads down.', ['Go upward', 398], ['Go downward', 233], ['Leave the building and explore elsewhere', 16]));
def(212, to(195));
def(213, pay(1), lk(4, 'the Sprite\u2019s laughter'), ch('Which way now?', ['Swim towards a larger coral formation', 87], ['Go towards the rocks and sunken timbers', 111]));
def(214, drop(I.axe), flag('krak4'), ch('The Axefish wounds the Kraken (4 Stamina) and is eaten.', ['Release another Toolfish', 31, 'tool'], ['Try something different', 99]));
def(215, note('Swiftstinger: use it in a battle from the fight panel.'), to(381));
def(216, to(159));
def(217, drop(I.atl), lk(3, 'the Statue\u2019s blessing'), ch('What now?', ['Stay in the mausoleum and look around', 257], ['Leave', 331]));
def(218, fight(foe('Shark', 8, 15), {preRoll:'sharkPick', postRound:'dolphin', win:[item('Shark\u2019s Tooth'), to(332)], flee:{to:72}, note:'Each round, roll one die: even, the Shark attacks you; odd, the Dolphin. The Dolphin also strikes at the Shark each round.'}));
def(219, fight([foe('First Giant Crab', 7, 11), foe('Second Giant Crab', 8, 10)], {win:92, flee:{to:32}}));
def(220, ch('The Bone Demon advances.', ['Attack it', 168], ['Kneel before it', 17], ['Flee back down the tunnel', 354], ['Make for the hole in the roof', 378]));
def(221, ch('A great round door is carved with runes.', ['Leave it and go on downstream', 162], ['Knock', 247], ['Kick the door open and burst through', 307]));
def(222, to(2));
def(223, ch('A great arena lies under the dome.', ['Swim down to the arena floor', 304], ['Look at the seats', 283]));
def(224, fight([foe('First Deep One', 6, 8), foe('Second Deep One', 7, 6), foe('Third Deep One', 6, 7), foe('Fourth Deep One', 5, 8)], {win:347}));
def(225, ch('Greylock pulls out a wand.', ['Attack him before he can use it', 95], ['Wait and see what he does', 376]));
def(226, to(256));
def(227, ch('More Mermen close in with tridents.', ['Stand and fight', 281], ['Snatch up the fallen trident and fight', 21], ['Run away', 152], ['Talk your way out', 121]));
def(228, to(47));
def(229, ch('Which fish will you offer the Hag?', ['The Axefish', [drop(I.axe), to(338)], has(I.axe)], ['The Sawfish', [drop(I.saw), to(338)], has(I.saw)], ['The Borefish', [drop(I.bore), to(338)], has(I.bore)], ['The Glowfish', [drop(I.glow), to(338)], has(I.glow)]));
def(230, st(-2, 'the Grouper\u2019s bite'), to(119));
def(231, {t:'stD', d:'1d6', why:'the Dragon\u2019s talon'}, to(28));
def(232, fight(foe('Statue', 6, 16), {lowSt:2, lowTo:[to(126)], win:257, flee:{to:39}}));
def(233, ch('The tunnel meets a hallway.', ['Go right', 245], ['Go left', 270]));
def(234, ch('An old man in a cottage inside a bubble waves you to the front.', ['Swim back into the gardens', 322], ['Go round to the front and meet him', 135]));
def(235, ch('A picture shows you fleeing from huge tentacles.', ['Leave the building', 390], ['Stay and look at more pictures', 367]));
def(236, end('win', 'You sail the Troll into Port Blacksand with your Skeleton crew, rich and with a ship of your own. Your adventure has ended successfully.'));
def(237, to(381));
def(238, end('fail', 'You destroyed the pirates, but you win no treasure. Your adventure is over.'));
def(239, ch('The whirlpool fades away.', ['Swim towards a larger coral formation', 87], ['Go towards the rocks and sunken timbers', 111]));
def(240, flag('dolphin'), ch('Reeekweeet leaves you by a galleon and a garden gate.', ['Go through the gate', 2], ['Look at the sunken ship first', 282]));
def(241, drop('Silver Pearl'), ch('Which potion will you take for the Silver Pearl?', ['Healing Potion', 199], ['Potion of Fortune', 285], ['Potion of Vaporous Essence', 318]));
def(242, ch('A crystal of ice for a Black Pearl?', ['Agree', 275, has(I.pearl)], ['Keep your Pearl', 85]));
def(243, iff('gold>=2', to(157), to(47)));
def(244, ch('A man-sized fish in a plumed hat salutes you.', ['Attack him', 79], ['Ask him what is going on', 335], ['Sit down and hope the illusion vanishes', 299]));
def(245, to(53));
def(246, drop(I.harpoon), to(340));
def(247, st(-1, 'the runes'), ch('\u2018Begone!\u2019', ['Knock again', 153], ['Leave and go on downstream', 162], ['Force your way inside', 307]));
def(248, item('Brass Spiral Ring'), fn('stUp', {n:2}), to(148));
def(249, to(389));
def(250, st(-2, 'the Octopus poison'), drop(I.ring), prov(-1), fn('loseItem'), ch('Which way now?', ['Examine the huge coral formation', 87], ['Go the other way', 382]));
def(251, ch('An old Merman saws with a silvery Sawfish.', ['Dive through and attack him', 25], ['Talk to him', 57]));
def(252, LK(239, 144));
def(253, fight(foe('Kraken', 10, 30), {win:125, flee:{to:309}, kraken:true}));
def(254, fight(foe('Sea Hag', 8, 8), {win:56, flee:{to:168}, onWound:'hag', noLuck:true, hagLuck:true, note:'Each round she wins, roll one die: 1\u20132 the normal wound, 3\u20134 lose 1 Skill instead, 5\u20136 lose 2 Luck instead.'}));
def(255, ch('Nothing else lies among the bones.', ['Go back to the Elemental and give it a Pearl', 351, has(I.pearl)], ['Forget your promise and go upward', 201]));
def(256, fn('ogreFish'), ch('The Sea Ogre has caged you.', ['Use the Potion of Vaporous Essence', 143, has('Potion of Vaporous Essence')], ['Shout insults and challenge it to a fair fight', 109], ['Offer it a bribe', 226], ['Wait and hope it goes away', 77]));
def(257, ch('A huge trapdoor is set in the floor.', ['Try to open it', 90], ['Leave the mausoleum', 23]));
def(258, ch('The Glowfish lights a coral grotto with a current running through it.', ['Swim upstream', 384], ['Swim downstream', 221], ['Try to open the trapdoor and escape', 365]));
def(259, to(104));
def(260, ch('The top of the cliff is a coral reef that breaks the surface.', ['Turn back to the sunken city', 64], ['Pull yourself up on the reef', 379]));
def(261, item(I.glow), to(96));
def(262, end('fail', 'You are marooned on a desolate island at Pirate Cove. Your adventure is over.'));
def(263, item('Swiftstinger'), note('Swiftstinger is a throwing dagger: you can use it once in a battle, from the fight panel.'), to(381));
def(264, drop(I.saw), ch('The Sawfish cannot cut the hull.', ['Try another Toolfish', 188], ['Try another tactic', 47]));
def(265, drop(I.crown), item('Jeweled Arm-bracelets'), note('While you wear the arm-bracelets, your Attack Strength is +1.'), to(296));
def(266, fn('reroll'), to(138));
def(267, ch('Will you take a lesson from Cyrano?', ['Take a lesson', 22], ['Decline: there must be some mistake', 317]));
def(268, item('Silver Pearl'), ch('Where will you go?', ['The captain\u2019s cabin', 40, '!f:cabin'], ['The treasure-hold', 192, '!f:hold'], ['Away from the ship, towards the gardens', 2]));
def(269, ch('The stained-glass windows change as you watch.', ['Keep watching the windows', 37], ['Look around the cathedral', 339], ['Leave the cathedral', 390]));
def(270, ch('Two glowing Skeletons stand behind the door.', ['Fight them', 75], ['Get away from here', 295]));
def(271, to(12));
def(272, fight(foe('Bloodworms', 6, 6), {win:170}));
def(273, fight(foe('Shark', 8, 15), {win:370, note:'You have no time to eat or drink a potion first.'}));
def(274, fn('relayStart'), fight([foe('First Pirate', 7, 13), foe('Second Pirate', 9, 9)], {mode:'all', onRound:'relay', win:189, note:'Two foes face you at a time; when one falls, the next takes his place.'}));
def(275, drop(I.pearl), item(I.ice), ch('The Elemental flies up through the hole.', ['Go up and see what happened', 310], ['Go back the way you came', 42]));
def(276, ch('An old man in a cottage inside a bubble waves you to the front.', ['Swim back into the trees', 322], ['Go round to the front and meet him', 135]));
def(277, end('win', 'You have destroyed the pirates and won a little treasure. You sail home in one of the Troll\u2019s boats.'));
def(278, drop('Potion of Vaporous Essence'), to(382));
def(279, end('dead', 'You have found the wrong pirate camp. Your adventure is over.'));
def(280, SK(246, 375, 'Stab the Grouper with the harpoon: roll two dice against your Skill'));
def(281, end('dead', 'The Mermen\u2019s tridents bring you down. Your journey is over.'));
def(282, ch('Something large lives inside the sunken ship.', ['Investigate', 24], ['Go elsewhere', 222]));
def(283, ch('Sea Snakes lie under the benches.', ['Try to kill them', 122], ['Swim up and leave the dome', 3]));
def(284, lk(-2, 'your lack of chivalry'), to(347));
def(285, drop('Silver Pearl'), item('Potion of Fortune'), to(154));
def(286, drop(I.necklace), st(-2, 'the strain'), to(162));
def(287, to(28));
def(288, ch('Where will you ask the Dolphin to take you?', ['The island of the pirates', 177], ['The fish-shaped island', 228], ['The skull-shaped island', 156], ['Captain Bloodaxe\u2019s island', 377]));
def(289, to(232));
def(290, LK(353, 82));
def(291, lk(-2, 'scaring off the Sea-horse'), to(65));
def(292, lk(-2, 'a forgotten call'), to(47));
def(293, lk(2, 'escaping the Lion Fish'), to(234));
def(294, fight(foe('Devilfish', 8, 13), {win:235, flee:{to:117}}));
def(295, ch('You reach a crossing of shafts.', ['Explore the tunnel the other way', 245], ['Swim back up and out of the building', 16]));
def(296, flag('fishIsland'), note('The pirates anchor in a cove shaped like the mouth of a fish-shaped island.'), to(347));
def(297, ch('A small chest lies under the biggest Anemone.', ['Leave the house', 381], ['Reach for the chest', 19], ['Drag the chest out with your sword', 325], ['Attack the Anemones', 94]));
def(298, prov(-2), ch('The Crabs keep coming.', ['Flee', 32], ['Fight them', 219]));
def(299, lk(-1, 'the tweaked nose'), ch('The fish stamps his foot.', ['Attack him', 79], ['Demand an explanation', 335]));
def(300, ch('The Dolphin warns of a Shark.', ['Join the Dolphin against the Shark', 218], ['Let them fight it out', 72]));
def(301, fn('loseItem'), ch('Which way now?', ['Examine the huge coral formation', 87], ['Go the other way', 382]));
def(302, lk(2, 'befriending the Sea-horse'), to(65));
def(303, ch('Where shall the Elemental carry you?', ['To the pirate ship', 167], ['Home to port', 105]));
def(304, ch('A harpoon lies on the arena floor.', ['Take it and leave the way you came', [item(I.harpoon), to(3)]], ['Take it and swim to the ground-level exits', [item(I.harpoon), to(161)]], ['Take it and look at the seats', [item(I.harpoon), to(283)], '!f:seats'], ['Leave it: go back the way you came', 3], ['Leave it: the ground-level exits', 161]));
def(305, ch('The Sprite will help you.', ['Ask it for luck', 44], ['Ask for advice', 194]));
def(306, drop(I.axe), fight([foe('First Pirate', 5, 10), foe('Second Pirate', 6, 11)], {win:[ch('The pirates are dead.', ['Try another Toolfish', 188], ['Try another tactic', 47])]}));
def(307, ch('A Sea Hag raises her hand to curse you.', ['Offer her a gift', 5], ['Flee', 368], ['Attack her', 254]));
def(308, to(105));
def(309, end('dead', 'The Kraken draws you into its beak. Your journey is over.'));
def(310, item(I.pearl, I.pearl), ch('Another tunnel leads up through the ceiling.', ['Follow it upward', 361], ['Go back down through the Elemental\u2019s chamber and the grotto', 42]));
def(311, fight(foe('Bloodworms', 6, 13), {win:33, flee:{to:272}}));
def(312, to(162));
def(313, end('dead', 'One Skeleton is not enough. The pirates swarm over you. Your adventure is over.'));
def(314, fight(foe('Anemones', 7, 14), {win:195, flee:{to:237}, ringFight:true}));
def(315, ch('The Sea Dragon wrecks the Troll and calls for you.', ['Go to the Dragon', 36], ['Stay in hiding', 140]));
def(316, fn('toolShop'));
def(317, ch('\u2018Cyrano never makes a mistake!\u2019', ['Pay for a lesson', 22], ['Fight him in earnest', 79]));
def(318, drop('Silver Pearl'), item('Potion of Vaporous Essence'), to(154));
def(319, {t:'stD', d:'1d6', why:'the crabs'}, to(389));
def(320, ch('A Moray Eel snaps from a cavern.', ['Enter the cave and attack', 98], ['Flee', 112]));
def(321, ch('The Ghost asks you to gather his bones and bury them.', ['Help him', 101], ['Do not', 216]));
def(322, ch('A deep chasm bounds the forest.', ['Swim across to a small ruined house', 172], ['Explore the depths', 6]));
def(323, drop(I.saw), ch('The Sawfish cannot cut the trapdoor.', ['Try the Axefish', 134, has(I.axe)], ['Use your sword', 74], ['Go downstream', 221], ['Go upstream', 384, '!f:up']));
def(324, drop(I.glow), LK(52, 256));
def(325, LK(212, 349));
def(326, item(I.pearl), ch('The Merman\u2019s trident lies here.', ['Take it', 21], ['Leave it', 227]));
def(327, ch('The Water Elemental cannot leave without a Black Pearl.', ['You have such a Pearl', 115, has(I.pearl)], ['You do not', 187]));
def(328, item(I.pearl, I.pearl), ch('A rusty metal box lies in the corner.', ['Prise the box open', 357], ['Ignore it and leave', 374]));
def(329, fight(foe('Sawfish', 8, 10), {win:88, flee:{to:150}}));
def(330, item(I.redsword), fn('cursedSword'), to(255));
def(331, ch('A huge trapdoor lies under the sand.', ['Try to open it', 90], ['Leave the mausoleum', 23]));
def(332, iff('f:dolphinDead', to(350), iff(has(I.crown), to(240), to(151))));
def(333, fight([foe('First Deep One', 8, 10), foe('Second Deep One', 7, 12)], {win:136, flee:{to:347}}));
def(334, to(28));
def(335, iff('cyranoPay', to(267), to(137)));
def(336, st(-3, 'the Octopus bite'), prov(-1), fn('loseItem'), ch('Which way now?', ['Examine the huge coral formation', 87], ['Go the other way', 382]));
def(337, lk(-1, 'no answer'), to(77));
def(338, to(254));
def(339, ch('The cathedral is huge and beautiful.', ['Look at the towers with the gargoyles', 146], ['Explore the interior further', 191]));
def(340, ch('A statue at the far end wears a jade crown of leaping dolphins.', ['Lift the crown from its head', 11], ['Leave the crown and search the mausoleum', 331]));
def(341, st(-1, 'a crab\u2019s nip'), ch('Hordes of small crabs watch you.', ['Search further', 8], ['Leave', 389]));
def(342, drop(I.saw), flag('krak10'), ch('The Sawfish has cost the Kraken 10 Stamina and 2 Skill.', ['Release another Toolfish', 31, 'tool'], ['Try something different', 99]));
def(343, drop(I.pearl), fn('lkUp', {n:1}), item(I.ice), ch('The Elemental flies up through the hole.', ['Go up and see what happened', 310], ['Go back the way you came', 42]));
def(344, item(I.bottle), to(159));
def(345, st(-1, 'the coral'), to(372));
def(346, fight(foe('Muck Demon', 8, 8), {win:366, flee:{to:41}, skMod:-3, note:'The choking silt: \u22123 to your Attack Strength in this battle.'}));
def(347, ch('You leave the palace of the Deep Ones.', ['Look at the great sunken ship', 282], ['Go through the sunken gardens', 2]));
def(348, ch('A huge Clam snaps shut beside your foot.', ['Kill the Clam with your sword', 97], ['Look for the captain\u2019s cabin', 40, '!f:cabin'], ['Look for the treasure-hold', 192, '!f:hold']));
def(349, flag('noSword'), {t:'wpn', w:null}, note('Your sword is gone: fighting bare-handed costs \u22123 Attack Strength until you find a weapon.'), ch('The Anemones hold your sword.', ['Attack the Anemones', 94], ['Abandon your sword and leave', 381]));
def(350, to(104));
def(351, item(I.ice), ch('The Elemental flies up through the hole.', ['Follow it up', 120], ['Go back out through the coral passage', 42]));
def(352, ch('The Sprite tells you about the Black Pearls.', ['You are ready to confront the pirates', 382], ['Swim to the Kraken\u2019s lair', 87]));
def(353, st(-1, 'the bite'), prov(-1), fn('loseItem'), ch('Which way now?', ['Examine the huge coral formation', 87], ['Go the other way', 382]));
def(354, end('dead', 'You become an undead servant of the Bone Demon.'));
def(355, to(111));
def(356, fn('stripAll'), to(43));
def(357, LK([], [st(-3, 'the green fog')]), to(374));
def(358, iff('f:pearlWord', to(100), to(47)));
def(359, ch('Something glitters in a fountain of bubbles.', ['Pick it up', 209], ['Ignore it and go on', 20]));
def(360, ch('A green bottle with a lead seal.', ['Open the bottle', 184], ['Leave it and swim to the stone building', 159]));
def(361, to(23));
def(362, drop(I.saw), ch('The Sawfish cuts the bars. An ordinary sword lies here.', ['Take the sword', [{t:'wpn', w:{n:'Sword', atk:0, dmg:2, sword:true, edge:true}, keep:true}, to(148)], '!armed'], ['Swim on downstream', 148]));
def(363, to(6));
def(364, prov(-1), prov(4), ch('Which way now?', ['Swim towards a larger coral formation', 87], ['Go towards the rocks and sunken timbers', 111]));
def(365, ch('What will you use against the heavy door?', ['Your sword', 74], ['The Axefish', 134, has(I.axe)], ['The Sawfish', 323, has(I.saw)]));
def(366, item('Colorless Jewel'), lk(3, 'destroying the Muck Demon'), to(251));
def(367, to(244));
def(368, lk(-2, 'the Hag\u2019s curse'), to(162));
def(369, end('dead', 'Your gills vanish and you drown. Your adventure is over.'));
def(370, item('Shark\u2019s Tooth'), to(104));
def(371, ch('Where will you go?', ['The captain\u2019s cabin', 40, '!f:cabin'], ['The treasure-hold', 192, '!f:hold'], ['Away from the ship, towards the gardens', 2]));
def(372, ch('A Water Elemental raises its hand.', ['Try to parley', 327], ['Flee back down the coral tunnel', 58], ['Attack with your sword', 210]));
def(373, ch('One fish for each Black Pearl.', ['Trade Black Pearls', [flag('tsPay', 'pearl'), to(316)], has(I.pearl)], ['Make a different offer', 57], ['Leave', 150]));
def(374, ch('Where now?', ['Explore the tunnel the other way', 245], ['Swim back up and out of the building', 16]));
def(375, drop(I.harpoon), to(64));
def(376, ch('\u2018Have you any Black Pearls?\u2019', ['Yes', 175, has(I.pearl)], ['No', 67]));
def(377, end('fail', 'The Dolphin carries you home to Port Blacksand. You did not find the pirates, but you have your life.'));
def(378, end('dead', 'The Bone Demon catches you. Your adventure is over.'));
def(379, end('dead', 'Your gills are gone. Your adventure is over.'));
def(380, st(-2, 'the wild ride'), to(65));
def(381, to(6));
def(382, iff(has(I.ice), to(303), to(61)));
def(383, fight(foe('Sea Ogre', 7, 18), {win:163, lowSt:2, lowTo:[to(256)], onRound:'ogreRec'}));
def(384, flag('up'), st(-1, 'the coral'), ch('The tunnel narrows further.', ['Press ahead', 345], ['Turn back', 197]));
def(385, ch('A Merman swims at you with a barbed trident.', ['Draw your sword and attack him', 69], ['Talk to him', 190]));
def(386, st(-1, 'the coral'), to(197));
def(387, fight(foe('Dolphin', 10, 9), {win:[flag('dolphinDead'), to(133)], flee:{to:273}}));
def(388, iff(has(I.necklace), to(106), to(312)));
def(389, ch('Which way will you go?', ['Towards a distant sunken cathedral', 269], ['Towards a gleaming coral reef', 160], ['Towards a cliff with a dark cave', 62]));
def(390, to(160));
def(391, to(202));
def(392, end('dead', 'You drown in the Ogre\u2019s cage. Your adventure is over.'));
def(393, to(154));
def(394, drop(I.ice), ch('The Elemental frees you. An ordinary sword lies here.', ['Take the sword', [{t:'wpn', w:{n:'Sword', atk:0, dmg:2, sword:true, edge:true}, keep:true}, to(148)], '!armed'], ['Swim on downstream', 148]));
def(395, ch('The tunnel forks.', ['Take the right fork', 96], ['Go left', 276]));
def(396, st(-1, 'the Lion Fish\u2019s fin'), to(73));
def(397, to(159));
def(398, fight([foe('First Barracuda', 6, 4), foe('Second Barracuda', 6, 6), foe('Third Barracuda', 5, 6)], {win:[gold(4), ch('Where now?', ['Swim out of a lower window and explore elsewhere', 16], ['Go back down and explore the tunnel', 233])]}));
def(399, ch('The princess is exceptionally hideous to you.', ['Kiss her anyway', 60], ['Refuse', 224]));
def(400, st(4, 'the crab meat'), ch('A Crab\u2019s claw is left unbroken.', ['Take it and look at the brick building', [item(I.claw), to(341)]], ['Take it and leave', [item(I.claw), to(389)]], ['Look at the brick building', 341], ['Leave', 389]));
const PG0 = 12, PGN = 122;
const PG = [14, 14, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 24, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 32, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 37, 38, 38, 38, 38, 38, 39, 39, 39, 39, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 52, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 59, 59, 60, 60, 61, 61, 61, 61, 62, 62, 62, 62, 63, 64, 64, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 68, 68, 68, 68, 69, 69, 70, 70, 71, 71, 71, 71, 71, 71, 72, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 78, 78, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 81, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 84, 84, 85, 86, 86, 86, 86, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 104, 104, 104, 104, 105, 106, 106, 106, 106, 106, 107, 107, 107, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 113, 114, 114, 115, 115, 115, 115, 115, 116, 116, 116, 116, 116, 116, 117, 118, 118];
const PE = [14, 14, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 24, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 27, 28, 28, 28, 28, 29, 29, 30, 30, 30, 30, 30, 31, 31, 32, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 37, 38, 38, 38, 38, 38, 39, 39, 39, 39, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 52, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 59, 59, 59, 60, 61, 61, 61, 61, 61, 62, 62, 62, 63, 64, 64, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 69, 69, 70, 70, 71, 71, 71, 71, 71, 71, 72, 72, 72, 73, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 78, 78, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 81, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 84, 84, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 102, 103, 104, 104, 104, 104, 105, 106, 106, 106, 106, 106, 107, 107, 107, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 112, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 114, 114, 115, 115, 115, 115, 115, 116, 116, 116, 116, 116, 116, 117, 118, 118, 118];
const TOOLS = [I.axe, I.saw, I.bore, I.glow];
const SWORD = {n:'Sword', atk:0, dmg:2, sword:true, edge:true};
const hasI = (c, n) => inv(c).includes(n);
const nPearls = c => inv(c).filter(x => x === I.pearl).length;
const RULINGS = [];
const fnx = {
  stTo1(c, s, h){ c.st = 1; h.say(c, 'Your Stamina is down to 1.'); return []; },
  cyrano(c, s, h){ const out = [];
    if(s.pay){ const P = []; if(hasI(c, I.pearl)) P.push(['Pay 1 Black Pearl', [drop(I.pearl)]]); if(num(c.gold) >= 2) P.push(['Pay 2 Gold Pieces', [pay(2)]]); if(P.length > 1) out.push(ch('How will you pay Cyrano?', ...P)); else if(P.length) out.push(...P[0][1]); }
    out.push(fn('cyranoSt')); if(!c.sorW) out.push({t:'wpn', w:SWORD, keep:true}, note('Cyrano tosses you a sword.'));
    return out; },
  cyranoSt(c, s, h){ const before = num(c.st), v = Math.max(before + 2, 10); c.st = Math.min(Math.max(v, before), Math.max(num(c.stI), v)); h.say(c, `Cyrano\u2019s drink: Stamina ${c.st}.`); return []; },
  giveSword(c, s, h){ if(!c.sorW) return [{t:'wpn', w:SWORD, keep:true}, note('He tosses you a sword.')]; return []; },
  skUp(c, s, h){ c.skI = num(c.skI) + s.n; c.sk = num(c.sk) + s.n; h.say(c, `Skill ${c.sk}, Initial Skill ${c.skI}.`); return []; },
  skFull(c, s, h){ c.sk = num(c.skI); return []; },
  stUp(c, s, h){ c.stI = num(c.stI) + s.n; c.st = s.full ? c.stI : num(c.st) + s.n; h.say(c, `Stamina ${c.st}, Initial Stamina ${c.stI}.`); return []; },
  lkUp(c, s, h){ c.lkI = num(c.lkI) + s.n; c.lk = c.lkI; h.say(c, `Luck ${c.lk}, Initial Luck ${c.lkI}.`); return []; },
  halfSt(c, s, h){ const n = Math.floor(num(c.st) / 2); c.st = num(c.st) - n; h.say(c, `You are tired: \u2212${n} Stamina. Stamina ${c.st}.`); return []; },
  hagGift(c, s, h){ return [ch('The Hag restores one score to its Initial value.', ['Your Luck', [restore(['lk'])]], ['Your Stamina', [restore(['st'])]])]; },
  hagPearls(c, s, h){ let n = 0; while(hasI(c, I.pearl)){ h.dropItem(c, I.pearl); n++; } h.say(c, `The Hag takes all ${n} of your Pearls.`); return [restore(['lk', 'st'])]; },
  cursedSword(c, s, h){ c.lkI = num(c.lkI) - 1; c.lk = Math.min(num(c.lk), c.lkI); return [{t:'wpn', w:{n:'Cursed Red Sword', atk:1, dmg:2, sword:true, edge:true}, keep:true}, note('Your Initial Luck is 1 lower; your Attack Strength is +1 with this sword.')]; },
  loseItem(c, s, h){ const L = inv(c).filter(x => !['Leather Armor'].includes(x)); if(!L.length) return [];
    return [ch('Which item do the Octopuses steal?', ...[...new Set(L)].map(x => [x, [drop(x)]]))]; },
  octopus(c, s, h){ return [prov(-2), fn('loseItem'), fn('loseItem')]; },
  stripAll(c, s, h){ c.inv = inv(c).filter(x => x === 'Leather Armor'); c.gold = 0; c.prov = 0; c.sorWs = []; h.say(c, 'They take everything but your weapon.'); return []; },
  ogreFish(c, s, h){ return [ch('The Ogre throws you a piece of fish.', ['Eat it now (4 Stamina)', [st(4, 'the fish')]], ['Keep it as a Provision', [prov(1)]])]; },
  batfeed(c, s, h){ const m = Math.min(4, num(c.prov)); const o = [];
    for(let n = 1; n <= m; n++) o.push([`Throw ${n} Provision${n > 1 ? 's' : ''}`, [prov(-n), fn('batLeft', {n:4 - n})]]);
    return [ch('How many Provisions will you throw to the Batfish?', ...o)]; },
  batLeft(c, s, h){ if(s.n <= 0) return [to(390)]; F0(c).bats = s.n; return [fn('batfight')]; },
  batfight(c, s, h){ const n = num(F0(c).bats) || 4, L = ['First', 'Second', 'Third', 'Fourth'];
    return [fight(L.slice(0, n).map(x => foe(`${x} Batfish`, 6, 4)), {win:390})]; },
  gamble(c, s, h){ const o = [];
    if(hasI(c, I.pearl)) o.push(['Wager a Black Pearl', [LK([item(I.pearl), fn('gamble')], [drop(I.pearl), fn('gamble')], 'Wager a Black Pearl: Test your Luck')]]);
    if(num(c.gold) >= 1) o.push(['Wager a Gold Piece', [LK([gold(1), fn('gamble')], [gold(-1), fn('gamble')], 'Wager a Gold Piece: Test your Luck')]]);
    o.push(['Leave the games room', [to(138)]]);
    return [ch('Will you gamble?', ...o)]; },
  toolShop(c, s, h){ const T = F0(c).toolsBought = F0(c).toolsBought || {}, P = F0(c).tsPay, o = [];
    for(const t of TOOLS){ if(T[t]) continue;
      if(P !== 'pearl' && num(c.gold) >= 2) o.push([`${t} for 2 Gold Pieces`, [pay(2), item(t), fn('toolMark', {t}), fn('toolShop')]]);
      if(P === 'pearl' && hasI(c, I.pearl)) o.push([`${t} for a Black Pearl`, [drop(I.pearl), item(t), fn('toolMark', {t}), fn('toolShop')]]); }
    o.push(['Leave', [to(150)]]); return [ch('Which fish will you buy?', ...o)]; },
  toolMark(c, s, h){ (F0(c).toolsBought = F0(c).toolsBought || {})[s.t] = 1; return []; },
  toolsLeft(c, s, h){ const o = []; for(const t of [I.bore, I.axe, I.glow]) if(!F0(c)['tl' + t]) o.push([`Take the ${t}`, [item(t), flag('tl' + t), fn('toolsLeft')]]);
    o.push(['Go on', [to(150)]]); return [ch('Three fish remain.', ...o)]; },
  reroll(c, s, h){ return [{t:'dice', d:'1d6', k:'rsk', q:'Re-roll your Skill: one die + 6'}, {t:'dice', d:'2d6', k:'rst', q:'Re-roll your Stamina: two dice + 12'}, {t:'dice', d:'1d6', k:'rlk', q:'Re-roll your Luck: one die + 6'}, fn('rerollSet')]; },
  rerollSet(c, s, h){ const F = F0(c); c.skI = c.sk = num(F.rsk) + 6; c.stI = c.st = num(F.rst) + 12; c.lkI = c.lk = num(F.rlk) + 6; h.say(c, `Your new scores: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}.`); return []; },
  pearlArmy(c, s, h){ const n = nPearls(c) - nPearls(c) % 2;
    for(let i = 0; i < n; i++) h.dropItem(c, I.pearl);
    if(n >= 8) return [note(`You throw down ${n} Pearls.`), to(236)];
    if(n === 6) return [note('You throw down 6 Pearls.'), to(51)];
    if(n === 4) return [note('You throw down 4 Pearls.'), to(274)];
    if(n === 2) return [note('You throw down 2 Pearls.'), to(313)];
    return [note('You have no pair of Pearls to throw.'), to(47)]; },
  charmUse(c, s, h){ const F = F0(c); F.charm = num(F.charm) - 1; if(F.charm <= 0){ h.dropItem(c, 'Lucky Charm'); h.say(c, 'The Lucky Charm vanishes.'); } return []; },
  charmGet(c, s, h){ F0(c).charm = s.n; return []; },
  /* fights */
  horror(){},
  sharkPick(c, st, f, r, h){ if(!r) return {label:'Roll one die: even, the Shark attacks you; odd, it attacks the Dolphin', n:1}; f._onYou = r[0] % 2 === 0; if(f._dol == null) f._dol = 9; h.say(c, f._onYou ? 'The Shark turns on you.' : 'The Shark turns on the Dolphin.'); },
  dolphin(c, st, f, r, h){ const x = f.foes[0]; if(!x || x.st <= 0 || num(f._dol) <= 0) return;
    if(!r) return {label:`The Dolphin (Skill 10, Stamina ${f._dol}) against the Shark: roll two dice for the Dolphin, two for the Shark`, n:4};
    const da = r[0] + r[1] + 10, sa = r[2] + r[3] + num(x.sk);
    if(da > sa){ x.st -= 2; h.say(c, `The Dolphin wounds the Shark (${da} to ${sa}). Shark Stamina ${Math.max(0, x.st)}.`); }
    else if(sa > da && !f._onYou){ f._dol -= 2; h.say(c, `The Shark wounds the Dolphin (${sa} to ${da}). Dolphin Stamina ${Math.max(0, f._dol)}.`); if(f._dol <= 0){ F0(c).dolphinDead = 1; h.say(c, 'The Dolphin is dead.'); } }
    else h.say(c, `The Dolphin and the Shark trade no blows (${da} to ${sa}).`); },
  hag(c, st, f, r, h){ if(!r) return {label:'The Sea Hag\u2019s curse: roll one die (1\u20132 Stamina, 3\u20134 Skill, 5\u20136 Luck)', n:1};
    if(r[0] >= 3 && r[0] <= 4){ c.st = num(c.st) + 2; h.chg(c, 'sk', -1, {why:'the curse'}); }
    else if(r[0] >= 5){ c.st = num(c.st) + 2; h.chg(c, 'lk', -2, {why:'the curse'}); } },
  ogreRec(c, st, f, h){ const x = f.foes[0]; if(x) F0(c).ogreSt = Math.max(0, x.st); },
  ogre109(c, s, h){ const o = F0(c).ogreSt; const n = o!=null ? Math.min(18, o + 4) : 18; return [note(o!=null ? `The Ogre has recovered 4 Stamina since your last fight: it has ${n}.` : 'The Ogre is fresh.'), fight(foe('Sea Ogre', 7, n), {win:163})]; },
  relay(c, st, f, h){ const F = F0(c), live = f.foes.filter(x => x.st > 0), Q = F.relayQ || [];
    if(live.length < 2 && Q.length){ const next = Q.shift(); F.relayQ = Q; const foes = live.map(x => foe(x.n, x.sk, x.st)).concat([foe(next[0], next[1], next[2])]);
      h.say(c, `${next[0]} steps up to take his comrade\u2019s place.`);
      return [fight(foes, {mode:'all', onRound:'relay', win:st.win, note:st.note})]; } },
  relayStart(c, s, h){ F0(c).relayQ = [['Third Pirate', 8, 14], ['Fourth Pirate', 9, 12], ['Captain Bloodaxe', 11, 12]]; return []; }
};
const fnDice = {};
const book0 = {id:'ff:19', sys:'ff', title:'Demons of the Deep', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potion:false,
  kit:['Leather Armor', 'Bag'], gold0:0,
  kitText:'You start with a sword, leather armor and a bag holding Provisions for ten meals. There is no potion in this book.',
  startLine:'You are thrown overboard from the Troll.',
  noWeapon:c => -3, bareLabel:'bare hands <small>(\u22123 Attack Strength until you find a weapon)</small>',
  test(c, t){ const F = F0(c);
    if(t === 'tool') return TOOLS.some(x => hasI(c, x));
    if(t === 'trap3') return num(F.trap) <= num(c.st);
    if(t === 'cyranoPay') return hasI(c, I.pearl) || num(c.gold) >= 2;
    if(t === 'charm') return hasI(c, 'Lucky Charm') && num(F.charm) > 0; },
  use:{
    'Healing Potion':{fight:false, x:'You drink the Healing Potion', fn:(c, h) => { c.st = num(c.stI); h.dropItem(c, 'Healing Potion'); }},
    'Potion of Fortune':{fight:false, x:'You drink the Potion of Fortune', fn:(c, h) => { c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.dropItem(c, 'Potion of Fortune'); }}
  },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kraken){ const x = f.foes[0]; if(F.krak4){ x.st -= 4; delete F.krak4; } if(F.krak10){ x.st -= 10; x.sk -= 2; delete F.krak10; } } },
  fightWon(c, st, h){ const f = c.g.fight; if(st.ringFight && F0(c).ringA && f && f.lost > 1){ h.dropItem(c, I.ring); h.say(c, 'Your ring has spent its virtue and vanishes.'); } delete F0(c).ringA; },
  fightActs(c, st, f){ const A = [], x = f.foes.find(y => y.st > 0);
    if(x && hasI(c, 'Swiftstinger')) A.push({label:`Throw Swiftstinger at ${x.n} (it hits for 10 Stamina; you win this round)`, noRoll:true, run:(c, f, r, h) => { x.st -= 10; h.dropItem(c, 'Swiftstinger'); f.rnd++; h.say(c, `Swiftstinger strikes ${x.n}: \u221210, Stamina ${Math.max(0, x.st)}.`); }});
    const L = f.last;
    if(L && !L.luck && hasI(c, 'Lucky Charm') && num(F0(c).charm) > 0 && !st.noCharm) A.push({label:'Use the Lucky Charm on this blow instead of Testing your Luck', noRoll:true, run:(c, f, r, h) => { L.luck = true; const y = f.foes.find(z => z.id === L.id); if(L.t === 'hit'){ y.st -= 2; h.say(c, 'Lucky: a severe wound.'); } else { c.st = num(c.st) + (st.foeDmg === 3 ? 2 : 1); h.say(c, 'Lucky: the blow does less harm.'); } fnx.charmUse(c, {}, h); }});
    if(st.snakeLuck && L && !L.luck) A.push({label:'Test your Luck on this bite', n:2, run:(c, f, r, h) => { L.luck = true; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = num(c.lk) - 1; if(L.t === 'hit'){ const y = f.foes.find(z => z.id === L.id); if(ok){ y.st -= 2; h.say(c, `Lucky (${t}): a severe wound.`); } else { y.st += 1; h.say(c, `Unlucky (${t}): only a graze.`); } } else if(ok){ c.st = num(c.st) + 2; h.say(c, `Lucky (${t}): the bite costs you only 1.`); } else { c.st = num(c.st) - 1; h.say(c, `Unlucky (${t}): the bite costs you 4.`); } }});
    if(st.hagLuck && L && !L.luck && L.t === 'hit') A.push({label:'Test your Luck on this blow', n:2, run:(c, f, r, h) => { L.luck = true; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = num(c.lk) - 1; const y = f.foes.find(z => z.id === L.id); if(ok){ y.st -= 2; h.say(c, `Lucky (${t}): a severe wound.`); } else { y.st += 1; h.say(c, `Unlucky (${t}): only a graze.`); } }});
    if(st.clam && !f._clamFree) A.push({label:'Run your sword between the Clam\u2019s shells to free yourself (the Sea Spider hits you once: \u22122 Stamina)', noRoll:true, run:(c, f, r, h) => { f._clamFree = 1; h.say(c, 'You pry the Clam open and pull your leg free, but the Sea Spider bites you as you do.'); h.chg(c, 'st', -2, {why:'the Sea Spider'}); if((+c.st || 0) <= 0) return 'dead'; }});
    if(st.clam && f._clamFree) A.push({label:'Escape (it wounds you as you go: \u22122 Stamina)', noRoll:true, run:(c, f, r, h) => { h.chg(c, 'st', -2, {why:'escaping'}); if((+c.st || 0) <= 0) return 'dead'; return [to(222)]; }});
    return A; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(hasI(c, 'Jeweled Arm-bracelets')) v += 1; if(F.dull && c.sorW && c.sorW.n === 'Sword') v -= 1; }
    if(kind === 'sk' && st.clam && f && f._clamFree) v += 2;
    if(kind === 'foe' && st.ringFight && F.ringA) v -= 3;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Black Pearls', String(nPearls(c))]);
    if(hasI(c, 'Lucky Charm')) r.push(['Lucky Charm', `${num(F.charm)} use${num(F.charm) === 1 ? '' : 's'} left`]);
    if(F.dull) r.push(['Your sword', 'dulled: \u22121 Attack Strength']);
    return r; }
};
window.BOOKS.ff19 = book0;
})();
