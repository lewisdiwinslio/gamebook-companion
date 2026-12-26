/* J. H. Lartigue, Deathmoor (Fighting Fantasy 55, Puffin, 1994). Sections 1 to 400.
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
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.winBy) f.winBy.late = A(f.winBy.late); return f; };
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
def(1, ch('A seedy dockland dive in Arion.', ['Travel west out of Arion', 200], ['Stay in Arion', 64]));
def(2, fight([foe('Giant Rat', 5, 4), foe('Giant Rat', 5, 4)], {mode:'all', note:'You fight one at a time; the other attacks you freely: if it wins a round it hurts you, but you cannot wound it.', win:ch('The rats came out of a hole.', ['Put your hand into the hole', 40], ['Continue down the tunnel', 275])}));
def(3, st(-1, 'a rat bite'), to(80));
def(4, ch('Lost in the marsh mists.', ['Sit and wait a little longer', 212], ['Get up and move', 236]));
def(5, ch('Fang-zen turns his back on you.', ['Strike him while his back is turned', 390], ['Leave the bar', 87]));
def(6, st(-1, 'a black-feathered arrow'), ch('It puts you off searching the village.', ['Continue to the north', 207], ['Turn west', 34]));
def(7, to(397));
def(8, luck(295, 81, 'A terrible weariness: Test your Luck'));
def(9, ch('One more side tunnel.', ['Float past it', 67], ['Enter it', 33]));
def(10, ch('The hag wants 1 Gold Piece for her heather.', ['Pay her price', [gold(-1), to(83)], 'gold>=1'], ['Do not', 388]));
def(11, ch('An elder dashes back into the smoke-filled hut.', ['Follow him', 120], ['Escape while the village is in chaos', 302]));
def(12, flag('otus50'), note('Remember: when you find yourself in a stand of oaks, add 50 to the number of the section you are at.'), to(278));
def(13, K('lkInit', {n:2}), K('lkFull'), ch('A sheer cliff rises beyond the ruins.', ['Cross the river on the bobbing platforms', 269], ['Continue southwards past them', 220]));
def(14, K('knife', {foe:'Granochin'}), fight(foe('Granochin', 8, 10), {win:to(159)}));
def(15, to(382));
def(16, ch('Crows wheel to the east over a wounded man by a lightning-blasted tree. This could be a trap.', ['Look for his attackers', 193], ['Go straight down to help him', 344]));
def(17, to(388));
def(18, ch('The tunnel narrows; your backpack will not fit on your back.', ['Loop it round your belt and trail it behind', 377], ['Push it ahead of you with your sword', 175]));
def(19, end('dead', 'A crossbow bolt pierces your heart.'));
def(20, R6([[1, 5, 142], [6, 6, 261]], 'Roll one die'));
def(21, SK(186, 118, 'Roll two dice against your Skill'));
def(22, end('dead', 'Overcome by the fumes, you fall into the molten lava.'));
def(23, ch('The landlord demands 1 Gold Piece for the knife-marks on his table.', ['Pay', [gold(-1), to(48)], 'gold>=1'], ['Point out the rest of his furniture', 145]));
def(24, drop('Compass'), note('Your compass is irretrievably lost in this fight.'), fight(foe('Hargon', 7, 10), {win:311}));
def(25, ch('Something white glints in a fissure.', ['Stop to investigate', 121], ['Carry on', 146]));
def(26, to(199));
def(27, ch('The man is dead. Night is falling.', ['Head north', 289], ['Head south', 57], ['Head east', 246]));
def(28, ch('The Wheel of Fortune: 1 Gold Piece a spin.', ['Pay her a Gold Piece', [gold(-1), dz('wh', '1d6', 'Roll one die: the Gold Pieces you win'), K('wheel28')], 'gold>=1'], ['Do not play', 388]));
def(29, K('six', {fail:226, done:207, dir:1, what:'tussock'}));
def(30, lk(1, 'surviving a difficult fight'), gold(4), prov(3), item('Lamp'), ch('Evening: where will you rest?', ['In Outpost', 52], ['In the forest', 165], ['In the open', 278]));
def(31, ch('Which hut?', ['The elders’ hut', 360], ['One of the other huts', 198]));
def(32, gold(1), ch('The Ogre’s axe is too heavy to wield.', ['Scramble through the open window', 77], ['Push through the hatch', 237]));
def(33, ch('Bars clang down behind you: a dead end!', ['You have sallow-seed oil', 123, 'has:Sallow-seed oil'], ['You do not', 258, '!has:Sallow-seed oil']));
def(34, ch('The tussocks grow sparser.', ['Carry on into this region', 221], ['Go north', 207]));
def(35, ch('Poor fishermen who have never heard of Fang-zen.', ['Go to the market-place', 150], ['Head west out of Arion', 200]));
def(36, lk(1, 'the dead recognize a servant of Good'), to(355));
def(37, dz('r1', '1d6', 'Cut the ropes: roll one die'), dz('r2', '1d6', 'Roll one die again'), K('ropes37'));
def(38, R6([[1, 1, [st(-4, 'the Baron’s poison'), to(242)]], [2, 2, end('dead', 'The poison kills you.')], [3, 3, [st(-4, 'the Baron’s poison'), to(242)]], [4, 4, end('dead', 'The poison kills you.')], [5, 5, [st(-4, 'the Baron’s poison'), to(242)]], [6, 6, end('dead', 'The poison kills you.')]], 'The poison: roll one die (even kills you)'));
def(39, lk(-1, 'the stench of Arachnos’ evil'), to(253));
def(40, st(-2, 'the baby Giant Rats'), to(275));
def(41, fight(foe('Rottwild', 6, 6), {win:ch('You are surrounded by Flintskins.', ['Fight your way free', 166], ['Surrender', 352])}));
def(42, fight(foe('Pterolin', 6, 7), {win:ch('Its nest is on the cliff-face.', ['Let yourself down to the nest on your rope', 285, 'has:Rope'], ['Continue westwards', 368])}));
def(43, ch('Under a stilted house; a ladder leads up to a hole in the floor.', ['Climb the ladder', 149], ['Smash through one of the stilts', 334], ['Return to the fight', 361]));
def(44, ch('Your invisible opponent pulls you down. Roll aside!', ['Roll to the left', 314], ['Roll to the right', 240]));
def(45, end('dead', 'Your corpse joins the fish in the putrid river.'));
def(46, to(16));
def(47, fight(foe('Mere-folk', 6, 99), {winWounds:7, winRow:3, noDmg:1, note:'You cannot wound them: seven winning rounds in all, or three in a row, scare them off.', win:253}));
def(48, gold(-1), to(384));
def(49, item('Potion of Invisibility'), lk(1, 'the find'), ch('How will you get down?', ['Jump down to the ground floor', 115], ['Jump through the hole into the flooded basement', 157], ['Let yourself down on your rope (and leave it behind)', [drop('Rope'), to(219)], 'has:Rope']));
def(50, ch('The Baron’s house: the western side runs close to the wall; the garden lies south.', ['Climb the western wall', 185], ['Climb the southern wall', 60]));
def(51, fight(foe('Wraith', 7, 8), {win:196, noLossTo:108, note:'Win without taking any hits to make a dash for safety.'}));
def(52, ch('Outpost locks up early and is deeply suspicious of strangers.', ['Persist in staying the night', 102], ['Spend the night in the open', 278]));
def(53, end('dead', 'The Ghoul’s touch paralyzes you.'));
def(54, flag('milli'), to(275));
def(55, fight(foe('Slime Monster', 9, 12), {flee:{to:[st(-3, 'escaping the Slime Monster'), ch('Which way do you run?', ['Turn to 154', 154], ['Turn to 214', 214])], free:1}, note:'You may escape at any time, losing 3 Stamina.', win:[R6([[1, 1, st(-2, 'acidic flesh')], [2, 2, []], [3, 3, st(-2, 'acidic flesh')], [4, 4, []], [5, 5, st(-2, 'acidic flesh')], [6, 6, []]], 'It explodes: roll one die (odd, you are hit by acid)'), ch('Which way now?', ['Turn to 154', 154], ['Turn to 214', 214])]}));
def(56, ch('“Choose one of three rewards.”', ['The Truthstone', 95], ['25 Gold Pieces', [gold(25), to(357)]], ['The shield', 381]));
def(57, end('dead', 'Eerie shapes lure you over a cliff in the mist.'));
def(58, note('The shattered milestone reads “P … OUS” and “WELL”.'), to(14));
def(59, ch('A T-junction: dusty and unused to the right, torchlit to the left.', ['Turn right', 131], ['Turn left', 272]));
def(60, ch('Atop the wall of the Baron’s arboretum.', ['Creep round to your left', 308], ['Creep round to your right', 350]));
def(61, end('dead', 'The bog swallows you.'));
def(62, ch('A pathetic whimper from the shape in the corner.', ['Strike at the shape', 179], ['Persist more gently', 12]));
def(63, luck(101, 160, 'Do the guards believe you? Test your Luck'));
def(64, ch('A deafening bar.', ['Find a place to sit', 75], ['Look for another tavern', 222]));
def(65, luck([flag('half65'), note('The collapsing hut halves your opponents’ remaining Stamina (rounding odd numbers up).')], [], 'The collapsing hut: Test your Luck'), to(361));
def(66, ch('Three enormous half-giants demand to know your business.', ['You know a secret about two of them', K('pz', {key:'half66', q:'The section where you learned that secret, added to 66', fail:70, need:'secret312'})], ['Otherwise', 70]));
def(67, ch('“You have to be lucky every time, while I have to be lucky only once.”', ['You have a Potion of Invisibility', 320, 'has:Potion of Invisibility'], ['You do not', 374, '!has:Potion of Invisibility']));
def(68, ch('A grey-green cloud streaked with green flame lies ahead; bobbing platforms cross the river.', ['Make for the grey-green cloud', 169], ['Cross on the bobbing platforms', 269], ['Retrace your steps downstream', 220]));
def(69, ch('About twenty Flintskin hunters ambush you.', ['Fight', 166], ['Do not fight', 389]));
def(70, fight([foe('Ophis', 8, 12), foe('Oman', 8, 10), foe('Otus', 9, 12)], {mode:'all', note:'All three at once: each round choose which one you fight; the other two can wound you if their Attack Strength beats yours.', win:ch('Otus lies dying.', ['Use the Truthstone on him', 298, 'has:Truthstone'], ['Go on', 284, '!has:Truthstone'])}));
def(71, ch('Side tunnels lead off the glowing hole as you float down.', ['Take the side tunnel you are approaching', 372], ['Wait', 98]));
def(72, fight(foe('Baron den Snau', 7, 12), {loseWounds:2, lose:end('dead', 'The Baron’s poisoned sword nicks you twice: the poison kills you.'), onWound:'baronW', note:'His sword is poisoned: two wounds kill you; one wound leaves your Provisions restoring only 3 Stamina for the rest of the adventure.', win:[K('baron72'), to(119)]}));
def(73, st(-2, 'the exhausting bog'), to(24));
def(74, end('dead', 'The mace blow is fatal.'));
def(75, ch('Fang-zen himself sits among his cronies!', ['Challenge him to a fight', 5], ['Try to join his table', 268]));
def(76, ch('You feel impelled to turn in one particular direction.', ['Give in to the feeling', 365], ['Resist it', 195]));
def(77, ch('The Baron’s ballroom; two sets of double doors lead to the entrance-hall.', ['Go through to the hall', 197], ['Climb back outside and down the hatch', 237]));
def(78, drop('Truthstone'), ch('The skeleton warns you away from the ruined farmhouse.', ['Go northwards', 263], ['Head south', 355]));
def(79, st(-2, 'the Cradoc’s breath'), note('A Cradoc regenerates unless one of its heads is chopped off. But which?'), fight(foe('Cradoc', 7, 8), {win:ch('Your final stroke: which head?', ['The Dragon head', 168], ['The Ogre head', 147])}));
def(80, ch('The door swings shut behind you.', ['You have a tinderbox', 109, 'has:Tinderbox'], ['You do not', 20, '!has:Tinderbox']));
def(81, st(-4, 'the fall into the ravine'), to(379));
def(82, to(131));
def(83, gold(-1), to(388));
def(84, end('win', 'Your bolt pierces Arachnos’ black heart. Telessa rushes into your arms. The land is safe … for now.'));
def(85, ch('The ruin: stone stairs lead to a landing.', ['Climb the stairs', 138], ['Leave the building', 219]));
def(86, st(-4, 'the blast to your head and shoulders'), to(199));
def(87, st(-2, 'Fang-zen’s first blow'), fight(foe('Fang-zen', 0, 10), {rel:-3, fightStart:'relSk', note:'He is drunk: his Skill is 3 less than yours.', win:ch('A friend took the letter away and hid it.', ['Head west out of Arion', 200], ['Wander elsewhere in the city', 222])}));
def(88, ch('Otus reads King Jonthane’s letter: “My brothers and my master, Arachnos, will be pleased.”', ['You have heard the name Arachnos before', 137, 'arach'], ['You have not', 231, '!arach']));
def(89, item('Compass'), ch('A crude compass: the far side of the marsh lies west or north.', ['Go west', 34], ['Go north', 361]));
def(90, flag('room56'), note('Room 56 at the guard station: take a note of the number.'), ch('Where now?', ['Go to the Elfbane Bar across the road', 189], ['Call it a day', 388]));
def(91, st(-1, 'barging the door'), to(278));
def(92, ch('The Marsh Orc regains consciousness.', ['Use your Truthstone on it', 205, 'has:Truthstone'], ['Leave it: turn to 55', 55], ['Leave it: turn to 154', 154], ['Leave it: turn to 365', 365]));
def(93, st(-2, 'the gash in your hand'), gold(-6), ch('You lose your wager.', ['Play again', 132, 'gold>=6'], ['Head west out of Arion', 200], ['Go elsewhere in the city', 222]));
def(94, to(2));
def(95, item('Truthstone'), note('The Truthstone can be used once only: it forces any intelligent creature to tell the truth.'), to(357));
def(96, fight(foe('Cradoc', 8, 10), {win:79}));
def(97, fight(foe('Fang-zen', 0, 12), {rel:-2, fightStart:'relSk', note:'His Skill is 2 less than yours.', win:30}));
def(98, ch('Another side tunnel.', ['Take it', 172], ['Continue on down', 210]));
def(99, ch('A brown, slippery humanoid kneels on a tussock scooping up water.', ['Attack it with your sword', 118], ['Jump on it and pin it down', 21], ['Avoid it: turn to 154', 154], ['Avoid it: turn to 365', 365]));
def(101, ch('The guards untie you to take you to the elders’ hut.', ['Try to escape now', 112], ['Let them take you', 352]));
def(102, ch('No tavern in Outpost.', ['Spend the night in the burned-out cottage', 224], ['Knock at the cottage next to the fire-damaged one', 190]));
def(103, end('dead', 'A crossbow bolt pierces your heart.'));
def(104, K('boots104'), ch('You flee the green flame.', ['Cross on the bobbing platforms', 269], ['Continue southwards past them', 220]));
def(105, ch('Do you carry a moon or a sun symbol?', ['You have a moon symbol, a sun symbol or both', 180, 'symbol'], ['You have neither', 46, '!symbol']));
def(106, st(2, 'a refreshing sleep'), item('Sharpened flint'), ch('A steep ravine lies north.', ['Head east', 399], ['Head west', 4]));
def(107, ch('An Ogre peers along the path: “Who’s there?”', ['“It’s only me”', 7], ['Mew like a Scytheran Desert Cat', 213], ['Bark like a Kalagarian hound', 327]));
def(108, end('dead', 'The Wraiths treat you to a gruesome death.'));
def(109, ch('The storeroom files: it is late in the second week of the ninth month, Forests Golden.', ['Search this month’s file', 174], ['Search last month’s file', 312]));
def(110, st(2, 'the Orc’s stew'), gold(3), ch('A medallion inscribed with the letter A.', ['Wear it next to your skin', [item('Medallion'), flag('medSkin')]], ['Wear it under your clothing', [item('Medallion'), flag('medUnder')]], ['Stow it among your possessions', [item('Medallion'), flag('medPack')]], ['Leave it', []]), ch('Where now?', ['Look in another hut', 6], ['Leave north', 207], ['Leave west', 34]));
def(111, fight(foe('Ogre Smith', 8, 12), {win:ch('Molten metal floods the forge.', ['Snatch the helmet marked A', [item('Helmet (A)')]], ['Leave it', []])}), ch('In the passage outside:', ['Turn left', 176], ['Turn right', 82]));
def(112, flag('esc'), dz('r3', '3d6', 'Roll three dice against your Stamina'), K('r3st', {y:191, n:129}));
def(113, ch('A small fireball hurtles at you!', ['Protect yourself with your backpack', 282], ['Do not', 86]));
def(114, SK(340, 107, 'Roll two dice against your Skill'));
def(115, {t:'if', c:'st<12', y:[sk(-1, 'a sprained ankle')], n:[]}, to(219));
def(116, fight(foe('Male Pterolin', 7, 8), {flee:{to:[st(-2, 'a talon rakes your back'), to(208)], free:1}, note:'You may escape down the tunnel at any time, losing 2 Stamina.', win:ch('The Pterolin is dead.', ['Go down the tunnel', 208], ['Climb back up the rope and go west along the cliff', 368])}));
def(117, ch('Nothing better to do?', ['You have an appointment you were told the number of', K('pz', {key:'room117', q:'The number of the room you were told to come to', fail:117}), 'room56'], ['Go to the market-place', 150], ['Hang around the docks', 171]));
def(118, fight(foe('Marsh Orc', 7, 6), {win:ch('Search the body?', ['Search it', 265], ['Do not: turn to 154', 154], ['Do not: turn to 365', 365])}));
def(119, ch('The Baron lies dying.', ['Leave the house', 100], ['Question the Baron', 244]));
def(120, ch('You grab what the Flintskin went back for.', ['Barge through the mud wall', 194], ['Leave by the entrance', 376]));
def(121, ch('The white object is the skeleton of a hedgehog.', ['Leave it and hurry on', 146], ['Poke around in the fissure', 241]));
def(122, ch('“Visit Baron den Snau.”', ['Visit the Baron', 273], ['Visit the market-place', 150], ['Leave Arion after the kidnappers', 200]));
def(123, st(-1, 'squeezing through the bars'), drop('Sallow-seed oil'), to(67));
def(124, ch('Offer the horde something to pacify them:', ['Money', 362, 'gold>=1'], ['A medallion', 338, 'has:Medallion'], ['Pearls', 255, 'has:Scarlet pearl|has:Silver pearls'], ['Your sword', 36, 'armed'], ['Food', 301, 'prov>=1']));
def(125, ch('“Have you an appointment?”', ['Say yes', 297], ['Say no', 323]));
def(126, ch('Toadstools on the fringes of the marsh.', ['Green-spotted', 245], ['Blue-spotted', 136], ['Red-spotted', 330], ['Resist and press on', 69]));
def(127, fight(foe('Spit Viper', 4, 4), {skMod:-5, note:'Blinded by its acid: your Attack Strength is 5 less for this fight.', win:ch('A ford in the river.', ['Wade across', 14], ['Continue south', 58])}));
def(128, end('dead', 'The Dark Elf gardener’s scythe: all is darkness.'));
def(129, st(-2, 'the guards pound your head'), to(352));
def(130, ch('The main gates are locked!', ['You bribed the porter to get in', 280, 'bribed'], ['You did not', 251, '!bribed']));
def(131, ch('A lever in the wall beside a door of smooth rock.', ['Move it up', 326], ['Move it down', 228]));
def(132, SK(317, 93, 'The knife game: roll two dice against your Skill'));
def(133, dz('r4', '4d6', 'Roll four dice against your Stamina'), K('r4st', {y:146, n:[st(-6, 'the boulder catches you'), to(146)]}));
def(134, drop('Needle'), flag('lostNeedle'), to(290));
def(135, to(388));
def(136, R6([[1, 1, []], [2, 2, flag('para136')], [3, 3, []], [4, 4, flag('para136')], [5, 5, []], [6, 6, flag('para136')]], 'Paralysis: roll one die (even weakens your fighting arm)'), fight(foe('Hoatzin', 6, 6), {fightStart:'para136', win:ch('The Hoatzin is dead.', ['Taste the green-spotted toadstools', 245], ['Taste the red-spotted ones', 330], ['Push on', 69])}));
def(137, ch('“Wait here. I return with the princess in two days.”', ['Do as he says', 394], ['Do not', 306]));
def(138, ch('The stairway is collapsing!', ['Jump for the next step up', 358], ['Jump down', 293]));
def(139, fight(foe('Ghoul', 8, 7), {loseWounds:4, lose:53, note:'If the Ghoul wounds you four times before the fight is over, turn to 53.', win:[drop('Lamp'), note('Your lamp was broken in the fight.'), to(106)]}));
def(140, note('Deflect the flame: roll less than your Skill with two dice three times.'), SK2(SK2(SK2(13, 299, 'Third roll: less than your Skill'), 299, 'Second roll: less than your Skill'), 299, 'First roll: less than your Skill'));
def(141, item('Compass'), ch('The far side of the marsh may lie west or north.', ['Go west', 34], ['Go north', 361]));
def(142, to(319));
def(143, to(70));
def(144, ch('No shelter on the bleak moorland.', ['Push on east through the night', 246], ['Push on west', 4], ['Investigate the hilltop', 139]));
def(145, to(384));
def(146, fight([foe('First Caveman', 6, 8), foe('Second Caveman', 7, 7), foe('Third Caveman', 7, 6)], {mode:'all', front:2, note:'Two of them attack at once: choose which one you fight each round; the other may wound you but you cannot wound him.', win:to(382)}));
def(147, to(69));
def(148, K('cut148'), to(319));
def(149, st(-2, 'scalding slops'), to(361));
def(150, K('shop150'), ch('Finished shopping?', ['Leave Arion to begin your quest', 200], ['Go down to the docks', 171]));
def(151, st(-4, 'the fireball'), to(215));
def(152, luck(182, 44, 'How far up will you get? Test your Luck'));
def(153, fight(foe('Giant Millipede', 9, 12), {flee:{to:[st(-2, 'the Millipede nips your back'), to(54)], free:1}, note:'You can escape at any time, losing 2 Stamina.', win:275}));
def(154, K('been', {s:154, y:226, n:214}));
def(155, to(197));
def(156, ch('The farmhouse.', ['Search it', 391, '!searched391'], ['Carry on south', 355]));
def(157, iff('well', [st(-6, 'the cursed well water'), iff('st<=0', end('dead', 'The poison from the well kills you.'), [])], []), ch('Which wall will you climb?', ['In front of you', 108], ['Behind you', 167], ['To your left', 51], ['To your right', 274]));
def(158, st(-2, 'the glass on the ledge and the fall'), ch('Where now?', ['South towards the Baron’s garden', 366], ['North towards the front door', 114]));
def(159, ch('Another valley below.', ['Camp until morning', 277], ['Press on through the night', 246]));
def(160, to(352));
def(161, luck(132, 87, 'Will Fang-zen play pinfinger? Test your Luck'));
def(162, to(281));
def(163, end('dead', 'You fall into the path of the boulder.'));
def(164, to(237));
def(165, st(-2, 'the hostile forest'), to(278));
def(166, end('dead', 'You succumb to the Flintskins’ hail of blows.'));
def(167, to(71));
def(168, end('dead', 'The severed Dragon head fixes its jaws round your leg.'));
def(169, ch('The miasma attacks with flame!', ['Deflect it with your shield', 140, 'has:Shield'], ['Escape', 104], ['Resist the miasma', 299]));
def(170, SK(89, 134, 'Magnetize the needle: roll two dice against your Skill'));
def(171, ch('Gnarled fishermen on the quays. Ask them about:', ['Princess Telessa’s kidnap', 122], ['Where to find scarlet pearls', 364], ['Whether Fang-zen has left Arion', 35], ['The gold-mining business', 343]));
def(172, ch('A dead Orc wears a helmet engraved with Arachnos’ “A”.', ['Put it on', [item('Helmet (A)'), to(210)]], ['Leave it', 210]));
def(173, ch('“Shall I take you to my master, or away from here?”', ['To his master', 247], ['Away from here', 367], ['Swim back to the tussock', 29]));
def(174, flag('fire'), R6([[1, 5, 192], [6, 6, 261]], 'The fire: roll one die'));
def(175, ch('A tight tunnel.', ['You have a shield', 26, 'has:Shield'], ['You do not', 113, '!has:Shield']));
def(176, fight(foe('Orc', 7, 6), {win:[gold(2), note('Beyond lies the cavern of Arachnos’ army: there is no way through.'), to(131)]}));
def(177, ch('The wall round the Baron’s house is unbroken.', ['Return to the main gate', 125, '!gateFail'], ['Climb the wall', 50]));
def(178, ch('Do you have the A-medallion?', ['Yes', 262, 'has:Medallion'], ['No', 39, '!has:Medallion']));
def(179, to(278));
def(180, ch('The elders murmur among themselves.', ['You were brought here after trying to escape', 46, 'esc'], ['You stayed tied to the post', 322, '!esc']));
def(181, to(289));
def(182, flag('inv182'), note('You may reduce your invisible opponent’s Stamina by 1.'), to(339));
def(183, luck(340, 107, 'Test your Luck'));
def(184, end('dead', 'Farigiss freezes the mist into a block of ice around you.'));
def(185, luck([], st(-1, 'a twisted ankle'), 'Climbing the wall: Test your Luck'), ch('Between the wall and the house.', ['Jump for an upper window-ledge', 158], ['Go south to the Baron’s garden', 366], ['Head north to the front door', 114]));
def(186, luck(265, 92, 'Test your Luck'));
def(187, st(-2, 'the spear in your thigh'), fight(foe('Fang-zen', 0, 12), {rel:-2, fightStart:'relSk', note:'His Skill is 2 less than yours.', win:30}));
def(188, ch('Off the hull, on spongy ground.', ['Go east', 207], ['Go north', 346]));
def(189, ch('An old crone offers lucky heather.', ['Follow her into the street', 10], ['Try the gambling wheel', 28]));
def(190, ch('A surly young man will put you up for 1 Gold Piece and 4 meals of Provisions.', ['Pay his price (1 Gold Piece and 4 meals)', 313, ['gold>=1', 'prov>=4']], ['Go to the burned-out cottage', 224], ['Camp in the open', 278]));
def(191, fight(foe('Flintskin Guard', 7, 8), {rounds:4, after:166, note:'If the fight is still going after four Attack Rounds, more Flintskins emerge (turn to 166).', win:238}));
def(192, K('fire192'), ch('The house is ablaze: you have seven sections to get out.', ['Examine this room', 148], ['Leave by the only door', 319]));
def(193, ch('A Troll-Orc peers at the wounded stranger: the crows were meant to lure you.', ['You have a throwing-knife', 363, 'has:Throwing-knife'], ['Creep up behind the Troll-Orc', 336, '!has:Throwing-knife']));
def(194, iff('st<12', end('dead', 'You succumb to the smoke and flames.'), [item('Ebony branch (158)'), note('The ebony branch is inscribed with the number 158: make a note of it.'), to(302)]));
def(195, fight(foe('Flesh-Eater', 10, 16), {win:ch('The Flesh-Eater is dead.', ['Turn to 311', 311], ['Turn to 154', 154])}));
def(196, to(69));
def(197, ch('Baron den Snau on the staircase: “What do you want, stranger?”', ['Rush at him up the stairs', 395], ['Stand your ground', 225]));
def(198, ch('A hut doorway covered by embroidered cloth.', ['Whisk the cloth aside and enter', 250], ['Leave the village', 302]));
def(199, dz('l1', '1d6', 'The lava cavern: first roll of one die'), dz('l2', '1d6', 'Second roll'), dz('l3', '1d6', 'Third roll'), K('lava199'));
def(200, K('arion200'), iff('has:King Jonthane’s letter', K('pz', {key:'seal200', q:'The number the royal seal shows you', fail:end('dead', 'You cannot find the kidnappers. The princess dies.')}), end('dead', 'Without King Jonthane’s letter you have failed: the princess dies.')));
def(201, lk(1, 'defeating the Pool Crawler'), ch('Another lever in the wall by a door.', ['Push it up', 335], ['Pull it down', 305]));
def(202, gold(-4), flag('bribed', 4), ch('The porter lets you in.', ['Sneak along the pathway on the west side', 183], ['Go boldly up to the front door', 155]));
def(203, sk(-1, 'a pulled tendon'), to(276));
def(204, ch('A faint movement from a rounded shape in the corner.', ['Whirl and strike at it', 179], ['Draw your sword and wait', 62]));
def(205, drop('Truthstone'), note('You learn a recipe for cooking red-spotted toadstools.'), flag('recipe'), ch('Continue on your way.', ['Turn to 55', 55], ['Turn to 154', 154], ['Turn to 365', 365]));
def(206, fight(foe('Gardener', 8, 7), {rounds:4, after:291, onRound:'dbl206', note:'A double on your Attack Strength roll cuts through his scythe and you finish him (turn to 366). If the fight lasts longer than four rounds, turn to 291.', win:[flag('gardener'), to(366)]}));
def(207, fight(foe('Semerle', 6, 14), {postRound:'semerle', note:'Each round you win (unless it kills the beast), roll one die: 5 or 6, its tail strikes you for 2 Stamina.', win:24}));
def(208, fight(foe('Giant Spider', 7, 8), {win:[drop('Rope'), note('The tunnel-mouth is blocked behind you.'), to(18)]}));
def(209, end('dead', 'You fall, blood oozing from scores of wounds.'));
def(210, ch('Faint rumblings from the next side tunnel.', ['Enter it', 111], ['Continue descending', 234]));
def(211, ch('The Bushel: entry is 2 Gold Pieces.', ['Pay and go in', [gold(-2), to(233)], 'gold>=2'], ['Go to the bar across the road', 189], ['Call it a day', 388]));
def(212, dz('r3', '3d6', 'Summon your resolve: roll three dice against your Stamina'), K('r3st', {y:236, n:288}));
def(213, to(197));
def(214, ch('A half-rotten willow shell.', ['Climb inside the hollow trunk', 398], ['Do not', 99]));
def(215, K('third215'));
def(216, ch('You stop to rest in a stand of oaks.', ['You were told something about a stand of oaks', K('pz', {key:'oak216', q:'Add the number you were told to this section’s number (216)', fail:[]}), 'otus50'], ['Carry on', []]), ch('The edge of Deathmoor: a fast, scummy river.', ['Follow it upstream to the north', 68], ['Follow it downstream to the south', 220]));
def(217, end('dead', 'Trapped between two huge brutes.'));
def(218, to(192));
def(219, ch('A crowd of Wraiths comes down the street.', ['Go back and jump into the flooded basement', 157], ['Sprint down a side street and out of town', 69]));
def(220, fight([foe('First Blackheart', 7, 10), foe('Second Blackheart', 6, 8)], {onWound:'bh220', note:'One at a time. Every time you lose an Attack Round, roll one extra die: 1, turn to 45; 6, turn to 259.', win:271}));
def(221, K('six', {fail:387, done:318, what:'tussock'}));
def(222, ch('Creel-makers’ Alley: two more taverns.', ['You have no royal letter: give up the quest as hopeless', end('fail', 'Without the royal letter your task is hopeless. Perhaps another adventure …'), '!has:King Jonthane’s letter'], ['The Bushel on the right', 211], ['The Elfbane Bar on the left', 189]));
def(223, fight(foe('Troll-Orc', 7, 8), {win:27}));
def(224, ch('Blood on the warm doorpost of the burned cottage.', ['Cross the threshold', 204], ['Retreat to the other place', 190]));
def(225, to(72));
def(226, end('dead', 'The monster under the water ends your adventure with one chomp.'));
def(227, to(319));
def(228, K('iron228'), to(326));
def(229, ch('A lamp flares in a downstairs window.', ['Run down the side passage', 114], ['Stay where you are', 315]));
def(230, fight(foe('Flintskin Guard', 7, 8), {rounds:4, after:166, note:'If the fight is still going after four Attack Rounds, more Flintskins emerge (turn to 166).', win:238}));
def(231, flag('arach'), note('Arachnos the Life-Stealer means to build an Empire of Evil, starting with Arion.'), to(137));
def(232, item('Sun cylinder (55)'), note('The cylinder is engraved with a sun and the number 55: note this down.'), ch('What now?', ['Try on the crown', 307], ['Leave the ship', 188]));
def(233, gold(-2), st(4, 'food at the Bushel'), ch('“We are just honest plumbers – eh, Igiul?” “Right, Oiram.”', ['Stay to be questioned by the guards', 283], ['Leave for the bar across the road', 189], ['Leave and call it a day', 388]));
def(234, ch('The floor looms below; more side tunnels to come.', ['Take the next side tunnel', 356], ['Carry on down', 9]));
def(235, fight(foe('Timber Wolf', 6, 8), {win:[K('wolf235'), to(216)]}));
def(236, ch('“Where there’s life, there’s hope.”', ['You have a lodestone, a needle and some thread', 170, 'kit236'], ['You do not', 290, '!kit236']));
def(237, ch('A dusty cellar; the only exit is a door to the east.', ['Search the room', 3], ['Go through the door', 80]));
def(238, ch('Nothing stirs.', ['Leave the village as quickly as possible', 302], ['Prowl around', 31]));
def(239, st(-2, 'the pitchfork pins your arm'), dz('r3', '3d6', 'Pull free: roll three dice against your Stamina'), K('r3st', {y:fight(foe('Gardener', 8, 7), {rounds:4, after:291, onRound:'dbl206', note:'A double on your Attack Strength roll cuts through his scythe and you finish him (turn to 366). If the fight lasts longer than four rounds, turn to 291.', win:[flag('gardener'), to(366)]}), n:end('dead', 'The Dark Elf’s scythe sweeps towards your throat.')}));
def(240, flag('groggy240'), to(339));
def(241, ch('The Cave People roll a huge boulder down at you!', ['Try to outrun it', 133], ['Look for a fissure or cavern to hide in', 345], ['Scale the rock-face', 163], ['Leap over it', 249]));
def(242, ch('Do you have sallow-seed oil?', ['Yes', 164, 'has:Sallow-seed oil'], ['No', 229, '!has:Sallow-seed oil']));
def(243, ch('The guard is unconscious.', ['Escape from the village', 302], ['Toss a flaming brand on the elders’ roof', 11]));
def(244, ch('Do you have a Truthstone?', ['Use it', 264, 'has:Truthstone'], ['Otherwise', 303]));
def(245, st(-2, 'agonizing stomach cramps'), ch('What next?', ['Try the blue-spotted toadstools', 136], ['Try the red-spotted ones', 330], ['Hurry on', 69]));
def(246, end('dead', 'The ghosts of Deathmoor lure you over a cliff.'));
def(247, ch('An ancient royal longship: a skeleton, a jewelled crown and a metal cylinder.', ['Clamber ashore', 188], ['Try on the crown', 307], ['Take the cylinder', 232]));
def(248, fight(foe('Otus', 9, 12), {win:ch('Otus lies dying.', ['Use the Truthstone on him', 298, 'has:Truthstone'], ['Watch him die', 284, '!has:Truthstone'])}));
def(249, SK(146, end('dead', 'You break your leg beneath the clubs of the cavemen.'), 'Leap the boulder: roll two dice against your Skill'));
def(250, K('six', {fail:41, done:302, what:'hut'}));
def(251, fight(foe('Porter', 6, 6), {win:to(359)}));
def(252, K('second252'));
def(253, ch('Lost in the marsh: to whom will you pray?', ['Arachnos', 178], ['Glantanka', 332], ['Farigiss', 184]));
def(254, luck(206, 239, 'The gardener’s pitchfork: Test your Luck'));
def(255, ch('“You are a fool, but you are not evil. You may go.”', ['Search the ruined farmhouse', 391, '!searched391'], ['Continue northwards past it', 263], ['Turn around and go south', 355], ['Try your Truthstone on the leader', 78, 'has:Truthstone']));
def(256, ch('You saw through the ropes unnoticed.', ['Sneak away', 300], ['Get the guards to approach you', 230], ['Wait', 243]));
def(257, flag('baron257'), note('You have winded the Baron: his Stamina is 1 less in the fight.'), to(72));
def(258, end('dead', 'Trapped: a prize exhibit for Arachnos’ zoo-keeper.'));
def(259, st(-1, 'the gorse bushes'), to(220));
def(260, to(181));
def(261, item('Code note'), note('A useful note: the key to a code (you may come back to this section to look at it at any time).'), ch('What now?', ['You have started a fire', 192, 'fire'], ['You have not', 319, '!fire']));
def(262, end('dead', 'Arachnos sucks your spirit from you: you are his slave for the rest of your days.'));
def(263, ch('A steep slope of loose stones.', ['Give up and go back down', 156], ['Carry on', 287]));
def(264, drop('Truthstone'), to(303));
def(265, gold(1), item('Needle'), ch('Where now?', ['You recently lost a needle', 141, 'lostNeedle'], ['Turn to 55', 55, '!lostNeedle'], ['Turn to 154', 154, '!lostNeedle'], ['Turn to 365', 365, '!lostNeedle']));
def(266, item('Moon branding-iron (112)'), lk(1, 'an important find'), note('The object is inscribed with a crescent moon and the number 112.'), ch('The edge of Deathmoor: a fast, scummy river.', ['Follow it upstream to the north', 68], ['Follow it downstream to the south', 220]));
def(267, item('Silver whistle (333)'), note('The whistle reads “Follow me” and bears the number 333.'), ch('The Pterolin’s mate attacks!', ['Escape down the tunnel', 208], ['Stand and fight', 116]));
def(268, ch('“Late as usual. The quest’s mine, punk.”', ['Respond with insults of your own', 161], ['Get up and walk away', 87]));
def(269, K('plat269'));
def(270, st(2, 'a night in the bracken'), prov(-2), note('Grinches spoil 2 meals of your Provisions.'), ch('The ruins of an ancient town.', ['Bypass it to the east', 69], ['Walk along its main street', 393]));
def(271, ch('One Blackheart wears a medallion with an ornate “A”.', ['Wear it round your neck', [item('Medallion'), flag('medSkin')]], ['Wear it beneath your clothing', [item('Medallion'), flag('medUnder')]], ['Stow it among your possessions', [item('Medallion'), flag('medPack')]], ['Leave it', []]), note('The other carries a map marking the Blackhearts’ encampment.'), ch('Where now?', ['Risk a visit to the camp', 386], ['Continue south', 373], ['Head north instead', 68]));
def(272, ch('A stout wooden door on your left; a rumbling behind it.', ['Open it', 348], ['Press on', 176]));
def(273, fight(foe('Gutterlags', 7, 16), {postRound:'even273', note:'You fight the pack as one enemy; every even-numbered Attack Round you lose 1 Stamina whatever else happens.', win:310}));
def(274, end('dead', 'The Wraiths treat you to a gruesome death.'));
def(275, iff('milli', to(217), fight(foe('Pool Crawler', 9, 14), {win:201})));
def(276, fight([foe('First Flintskin', 7, 8), foe('Second Flintskin', 6, 7)], {win:to(16)}));
def(277, ch('A chilly night under a low bank.', ['Go north', 379], ['Go south', 355], ['Go west', 8]));
def(278, R6([[1, 3, 235], [4, 6, 371]], 'Drowsy by the campfire: roll one die'));
def(279, fight(foe('Alligator', 8, 10), {win:ch('The ancient skiff has a slot for money.', ['Swim back to the tussock', 29], ['Put in 1 Gold Piece', [gold(-1), to(247)], 'gold>=1'], ['Put in 2 Gold Pieces', [gold(-2), to(173)], 'gold>=2'])}));
def(280, to(359));
def(281, lk(2, 'surviving the mists and the marsh'), drop('Tinderbox'), st(3, 'your rest'), stDieS('the leeches'), ch('Three ways forward.', ['North-west', 96], ['North', 270], ['North-east', 126]));
def(282, K('burn282'), to(199));
def(283, ch('A murder: a rival trampled by a horse. A name pops into your mind:', ['Anfold', 369], ['Twygarl', 17], ['Marinus', 392], ['Pengarl', 90], ['Elfbane', 135], ['Penfold', 294]));
def(284, note('Four hundred mirrors show Arachnos holding a dagger to Telessa’s neck. You have Ophis’ crossbow and one shot.'), K('pz', {key:'mirror284', need:'age298', q:'Which image will you shoot at? Enter the number you have worked out', fail:end('dead', 'You do not know which image is real: Arachnos kills Telessa, and you have failed.')}));
def(285, ch('The Pterolin nest on a ledge; a tunnel runs into the cliff.', ['Rummage through the nest', 267], ['Investigate the tunnel first', 208]));
def(286, end('dead', 'The second stair: you drop onto the spikes below.'));
def(287, st(-1, 'cuts and bruises'), K('meal287'), note('Ridges like bow-waves stretch north.'), dz('h1', '1d6', 'The Hopeless Hills, first day: roll one die'), K('hill288', {k:'h1'}), dz('h2', '1d6', 'Second day: roll one die'), K('hill288', {k:'h2'}), to(69));
def(288, end('dead', 'Life seems hopeless: you lie down and die here and now.'));
def(289, ch('Three depressions in Arachnos’ door.', ['You have the three keys: work out where to turn', K('pz', {key:'door289', q:'Work out from the three keys where to turn next', fail:246}), ['has:Sun cylinder (55)', 'has:Moon branding-iron (112)', 'has:Ebony branch (158)']], ['Look for another way in', 246]));
def(290, note('Lost without a compass: you have no choice of direction.'), ch('Where do you blunder?', ['Turn to 55', 55], ['Turn to 154', 154]));
def(291, end('dead', 'A sleek feline body leaps at your back.'));
def(292, fight(foe('Giant Nandibear', 9, 14), {rounds:4, after:382, note:'If you survive four Attack Rounds, cavemen drive the beast off (turn to 382).', win:382}));
def(293, R6([[1, 1, st(-3, 'the fall')], [2, 2, st(-2, 'the fall')], [3, 3, st(-3, 'the fall')], [4, 4, st(-2, 'the fall')], [5, 5, st(-3, 'the fall')], [6, 6, st(-2, 'the fall')]], 'The fall: roll one die (even 2, odd 3 Stamina)'), to(219));
def(294, to(388));
def(295, st(-2, 'exhaustion'), to(379));
def(296, ch('The stilted hut.', ['Search it (if it still stands)', 385, '!half65'], ['Search another hut', 6], ['Leave north', 207], ['Leave west', 34]));
def(297, flag('gateFail'), ch('No entry under your name.', ['Bribe him with 4 Gold Pieces', 202, 'gold>=4'], ['Look for another way in', 177]));
def(298, drop('Truthstone'), flag('age298'), note('Otus’ riddle: his parents died after a sixth of his life; he wandered a twelfth more; laboured a seventh part in the mines; five years later had a child, who died eight years ago when half his age. Work out his age.'), to(284));
def(299, R6([[1, 3, [st(-6, 'the rotting flames'), to(104)]], [4, 6, end('dead', 'Your flesh drops off your bones.')]], 'The rotting flames: roll one die'));
def(300, st(-3, 'a beating'), to(352));
def(301, ch('“You are a fool, but you are not evil. You may go.”', ['Search the ruined farmhouse', 391, '!searched391'], ['Continue northwards past it', 263], ['Turn around and go south', 355], ['Try your Truthstone on the leader', 78, 'has:Truthstone']));
def(302, luck(276, 203, 'Test your Luck'));
def(303, note('“Arachnos has her beneath Deathmoor. No one gets out of Deathmoor alive.” The Baron whistles up his vampire bats.'), ch('A dozen huge vampire bats!', ['Stand and fight', 209], ['Do not', 130]));
def(304, st(2, 'a good night’s sleep'), to(216));
def(305, end('dead', 'A tiny Gering Snake sinks its fangs into your finger.'));
def(306, luck(97, 187, 'A dark shape hurtles at you: Test your Luck'));
def(307, K('crown307'), ch('Your Luck and Skill are restored to their Initial levels.', ['Take the cylinder from the skeleton’s hand', 232], ['Leave the ship', 188]));
def(308, fight(foe('Desert Cat', 8, 10), {win:ch('A narrow passage runs along the side of the house.', ['Take it towards the front', 114], ['Stay at the back of the house', 366])}));
def(309, end('dead', 'A poisoned dart from the dying Troll-Orc’s blowpipe.'));
def(310, ch('The Baron’s house behind its high wall.', ['Pose as a businessman at the front gate', 125], ['Look for another way in', 177]));
def(311, ch('“Follow me,” the Mere-folk whisper.', ['You have a whistle that lets you talk to them', K('pz', {key:'whistle311', q:'The number that tells you where to turn', fail:253}), 'has:Silver whistle (333)'], ['Follow them', 47], ['Do not', 253]));
def(312, flag('secret312'), note('A letter signed “A”: Otus is to be trusted; Ophis and Oman loathe each other. Note their hostility and the number of this section (312).'), lk(1, 'the right trail'), flag('fire'), R6([[1, 5, 218], [6, 6, 261]], 'The fire: roll one die'));
def(313, gold(-1), prov(-4), ch('“Shut up and sleep on that bed.”', ['Investigate next door', 91], ['Stay where you are', 304]));
def(314, st(-2, 'the mace on your shoulder'), to(339));
def(315, fight(foe('Ogre', 7, 8), {win:ch('The Ogre is dead.', ['Search the body', 331], ['Scramble through the open window', 77], ['Go through the hatch', 237])}));
def(316, ch('Something to cut the ropes?', ['You have a throwing-knife or sharpened flint', 37, 'has:Throwing-knife|has:Sharpened flint'], ['You do not', 63, ['!has:Throwing-knife', '!has:Sharpened flint']]));
def(317, item('King Jonthane’s letter'), note('The royal seal’s intertwined snakes look like the number 88.'), luck(337, 353, 'Leaving the tavern: Test your Luck'));
def(318, ch('A small unanchored skiff lies to your right.', ['Swim to the skiff', 279], ['Go back over the tussocks', 29]));
def(319, ch('A grim torture-chamber. “Help me, please!” whimpers a voice from the room behind.', ['Return to the previous room', 227], ['Climb the stairs to a sound-proofed door', 197]));
def(320, drop('Potion of Invisibility'), fight(foe('Renegade Dwarf', 7, 7), {win:[gold(4), to(59)]}));
def(321, ch('The skeletons on the slopes are moving!', ['Run for the ruined farmhouse', 351], ['Stand and face the horde', 124]));
def(322, item('Ebony branch (158)'), note('The ebony branch with a silver hexagram is inscribed 158: make a note of this.'), lk(1, 'the Flintskins’ trust'), to(16));
def(323, gold(-2), flag('bribed', 2), ch('The porter lets you in.', ['Sneak along the west-side path', 183], ['Go boldly up to the front door', 155]));
def(324, luck([], end('dead', 'You fall into the pool of molten lava.'), 'Giddy with fumes: Test your Luck'), st(-2, 'the fumes'), to(15));
def(325, K('lit'), note('Two goat-like statues: each bears a sign of dots and an arrow.'), ch('Which passage?', ['The left passage', 383], ['The right passage', 71]));
def(326, K('dark326'), ch('Pitch-black: a turning to the left gives off a rank smell.', ['Take the turning', 153], ['Continue straight on', 94]));
def(327, to(397));
def(328, drop('Sallow-seed oil'), to(181));
def(329, prov(-2), gold(-8), to(388));
def(330, K('stInit'), ch('All the rare toadstools here are eaten.', ['Try the green-spotted', 245], ['Try the blue-spotted', 136], ['Continue on your way', 69]));
def(331, ch('Have you already dealt with the gardener?', ['Yes', 32, 'gardener'], ['No', 128, '!gardener']));
def(332, ch('Your prayer to Glantanka.', ['Your Luck is 6 or above', 162, 'lk>=6'], ['It is less', 253, 'lk<6']));
def(333, to(281));
def(334, ch('Which method?', ['Barge a stilt down: roll three dice under your Stamina', [dz('r3', '3d6', 'Roll three dice: less than your Stamina'), K('r3lt', {y:65, n:361})]], ['Hack through a stilt: roll two dice under your Skill', SK2(65, 361, 'Roll two dice: less than your Skill')]));
def(335, K('lit'), note('Three doors marked Ophis, Otus and Oman behind a steel net; the half-giants come at the bells.'), ch('Are you wearing an “A”-helmet?', ['Yes', 396, 'has:Helmet (A)'], ['No', 19, '!has:Helmet (A)']));
def(336, fight(foe('Troll-Orc', 7, 4), {rounds:2, after:309, note:'If the fight is not over by the end of the second Attack Round, turn to 309.', win:27}));
def(337, lk(1, 'your fame'), ch('The barman beckons you over.', ['See what he wants', 23], ['Do not', 384]));
def(338, end('dead', 'The skeletons go berserk at Arachnos’ insignia and tear you to pieces.'));
def(339, fight(foe('Invisible Warrior', 7, 7), {skMod:-2, fightStart:'inv339', note:'You cannot see him: your Attack Strength is 2 less for this fight, on top of any other penalties.', win:59}));
def(340, to(197));
def(341, flag('well'), note('Write WELL on your Adventure Sheet.'), to(42));
def(342, iff('has:Shield', fight([foe('First Marsh Ghost', 7, 8), foe('Second Marsh Ghost', 7, 8)], {win:214}), fight([foe('First Marsh Ghost', 7, 8), foe('Second Marsh Ghost', 7, 8)], {mode:'all', note:'Without a shield: the other ghost gets a free strike each round; you cannot wound it.', win:214})));
def(343, ch('Mining pays better than fishing.', ['Go to the market-place', 150], ['Head west after the kidnappers', 200]));
def(344, ch('A Troll-Orc races at you with a spear.', ['You have sallow-seed oil', 328, 'has:Sallow-seed oil'], ['You do not', 223, '!has:Sallow-seed oil']));
def(345, st(-6, 'the boulder catches you'), to(146));
def(346, ch('You are veering west.', ['Allow it', 281], ['Correct your course', 73]));
def(347, fight(foe('Spit Viper', 4, 4), {skMod:-2, note:'Acid in your eyes: your Attack Strength is 2 less for this fight.', win:ch('A ford in the river.', ['Wade across', 14], ['Continue south', 58])}));
def(348, fight(foe('Ogre Smith', 8, 12), {win:ch('Molten metal floods the forge.', ['Snatch the helmet marked A', [item('Helmet (A)')]], ['Leave it', []])}), ch('In the passage outside:', ['Turn left', 176], ['Turn right', 82]));
def(349, st(-4, 'the fireball'), to(199));
def(350, ch('Someone whistles tunelessly by the bonfire.', ['Press forward with extra caution', 254], ['Go round the other side of the garden', 308]));
def(351, K('roll351'), fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 6, 4), foe('Third Skeleton', 6, 4), foe('Fourth Skeleton', 6, 5)], {note:'You hold the doorway: they come at you one by one.', win:ch('The rest of the skeletons crumple into piles of bones.', ['Search the ruined farmhouse', 391, '!searched391'], ['Head north up the slope', 263], ['Go back southwards', 355])}));
def(352, ch('The guards search your belongings in the elders’ hut.', ['They find an A-medallion among your possessions', 400, 'medFound'], ['They do not', 105, '!medFound']));
def(353, fight([foe('Thug', 6, 8), foe('Yob', 7, 9)], {mode:'all', note:'Both at once: choose which one you fight each round; the other wounds you if his Attack Strength is higher.', win:337}));
def(354, to(221));
def(355, ch('A well with a bucket on a chain.', ['Drink from the well', 341], ['Do not', 42]));
def(356, end('dead', 'Thousands of grey maggots fill your mouth: you cannot breathe.'));
def(357, ch('What now?', ['Go to the market-place', 150], ['Hang around the docks', 171]));
def(358, luck(375, 293, 'The collapsing stairs: Test your Luck'));
def(359, flag('arach'), note('Arachnos the Life-Stealer means to build an Empire of Evil, starting with Arion.'), to(200));
def(360, ch('About ten Flintskins argue inside.', ['Leap through the doorway and attack', 166], ['Go to one of the other huts', 198], ['Throw a flaming branch on the elders’ roof', 11], ['Sneak out of the village', 302]));
def(361, fight([foe('First Marsh Orc', 7, 8), foe('Second Marsh Orc', 7, 7)], {mode:'all', fightStart:'mo361', onWound:'loss361', note:'Both at once: you can wound only the one you choose. As soon as you lose 4 or more Stamina in this fight, turn to 43.', win:296}));
def(362, ch('“You are a fool, but you are not evil. You may go.”', ['Search the ruined farmhouse', 391, '!searched391'], ['Continue northwards past it', 263], ['Turn around and go south', 355], ['Try your Truthstone on the leader', 78, 'has:Truthstone']));
def(363, SK(260, 336, 'Throw your knife: roll two dice against your Skill'));
def(364, ch('“Everyone knows the Isles of Dawn are the place for them.”', ['Go to the market-place', 150], ['Head west after the kidnappers', 200]));
def(365, K('visit365'));
def(366, ch('The rear of the house; bird corpses litter the path.', ['Climb the ivy to an upper window', 38], ['Lift the cellar hatch', 242]));
def(367, end('dead', 'The helmsman takes you away into the mist, never to be seen again.'));
def(368, ch('A fork by the cliff.', ['Continue west along the gulley', 25], ['Turn north past it', 292]));
def(369, to(388));
def(370, end('dead', 'Otus signals Ophis: a crossbow bolt pierces your heart.'));
def(371, fight(foe('Timber Wolf', 6, 8), {win:216}));
def(372, st(-3, 'the hornets'), to(210));
def(373, luck(347, 127, 'The Spit Viper spits acid: Test your Luck'));
def(374, ch('Your invisible opponent is somewhere ahead.', ['Charge down the passage', 380], ['Swing your sword at him', 74], ['Climb back up the magical tunnel', 152]));
def(375, iff('st>=14', to(49), to(293)));
def(376, fight([foe('First Flintskin', 6, 6), foe('Second Flintskin', 6, 5)], {skMod:-1, note:'Your eyes are still smarting: your Attack Strength is 1 less in these fights.', win:302}));
def(377, ch('Do you have a shield?', ['Yes', 26, 'has:Shield'], ['No', 349, '!has:Shield']));
def(378, K('money378'));
def(379, ch('A bleak valley between hills.', ['Carry on', 321], ['Turn around', 355]));
def(380, to(339));
def(381, item('Shield'), note('While you have the shield, you lose Stamina only for every second Attack Round you lose in any fight. It may hamper you in some activities.'), to(357));
def(382, lk(1, 'surviving Deathmoor so far'), ch('Something on top of a small hillock.', ['Investigate it', 139], ['Ignore it', 144]));
def(383, end('dead', 'Spikes impale you from all sides.'));
def(384, ch('Where now?', ['Head west to begin your quest', 200], ['Stay in Arion a while', 222]));
def(385, st(-2, 'scalding slops'), ch('Where now?', ['Continue up the ladder', 110], ['Try another hut', 6], ['Leave north', 207], ['Leave west', 34]));
def(386, item('Broken stone (S)'), note('A piece of broken stone with an “S” on it.'), ch('Back at the river-side.', ['Continue south', 373], ['Head north', 68]));
def(387, luck(354, 61, 'Something slimy pulls you under: Test your Luck'));
def(388, note('Pelagines come aboard to recover the scarlet pearl: their scales are armor. You inflict only 1 Stamina per round you win (unless you use Luck too). They come at you one at a time.'), fight([foe('Pelagine', 7, 8), foe('Pelaginette', 6, 5)], {dmg:1, win:ch('Morning.', ['Leave Arion after the kidnappers', 200], ['Remain in the city a while longer', 117])}));
def(389, ch('Tied to a pole in the Flintskin village.', ['Try to escape now', 316], ['Wait', 160]));
def(390, sk(-1, 'your hand is stamped on'), st(-2, 'a club to the head'), ch('Fang-zen is gone.', ['Head west out of Arion', 200], ['Go to another tavern', 222]));
def(391, flag('searched391'), fight(foe('Tantaflex', 10, 12), {win:ch('You are free of the farmhouse.', ['Head north up the slope', 263], ['Go back southwards', 355])}));
def(392, to(388));
def(393, ch('A once-grand semi-ruin, perhaps the town hall.', ['Explore it', 85], ['Carry on down the street', 219]));
def(394, end('fail', 'Never trust creatures of Evil: Otus returns the princess in tiny pieces. You have failed.'));
def(395, R6([[1, 1, 257], [2, 2, 286], [3, 3, 257], [4, 4, 286], [5, 5, 257], [6, 6, 286]], 'Rush the Baron: roll one die (even 286, odd 257)'));
def(396, ch('Otus demands your pass.', ['Present a moon symbol', 370, 'has:Moon branding-iron (112)'], ['Present an A-medallion', 66, 'has:Medallion'], ['Present an arrow', 103, 'has:Antique gilded arrow'], ['You have none of these', end('dead', 'Your deception is exposed: the giants refuse to let you through.'), ['!has:Moon branding-iron (112)', '!has:Medallion', '!has:Antique gilded arrow']]));
def(397, fight(foe('Ogre', 7, 10), {win:[gold(1), to(197)]}));
def(398, lk(1, 'a dream of the inland sea'), st(2, 'rest in the trunk'), ch('When you wake:', ['Turn to 154', 154], ['Turn to 99', 99]));
def(399, fight(foe('Mist Demon', 7, 6), {win:379}));
def(400, end('dead', 'The dagger at your throat cuts deep.'));
def(100, note('The main gates are locked: you must fight the Orc porter.'), fight(foe('Porter', 6, 6), {win:[K('rebribe'), to(200)]}));
const PG0 = 5, PGN = 107;
const PG = [0,  13,  13,  14,  14,  14,  14,  14,  14,  14,  14,  15,  15,  15,  16,  16,  16,  17,  17,  17,  17,  17,  17,  18,  18,  18,  18,  18,  19,  19,  19,  20,  20,  20,  20,  20,  20,  20,  21,  21,  21,  21,  22,  22,  22,  23,  23,  23,  23,  23,  24,  24,  24,  24,  24,  25,  25,  25,  26,  26,  26,  27,  27,  27,  27,  27,  28,  28,  28,  29,  29,  29,  30,  30,  30,  30,  30,  30,  31,  31,  31,  31,  31,  32,  32,  32,  32,  33,  33,  33,  33,  34,  34,  34,  34,  34,  34,  35,  35,  35,  35,  36,  36,  36,  36,  36,  37,  37,  37,  37,  37,  38,  38,  38,  38,  39,  39,  39,  39,  39,  39,  40,  40,  40,  40,  41,  41,  41,  42,  42,  42,  42,  42,  43,  43,  43,  43,  43,  43,  44,  44,  44,  45,  45,  45,  45,  45,  45,  46,  46,  46,  46,  46,  47,  47,  47,  47,  48,  48,  48,  48,  48,  49,  49,  49,  49,  49,  50,  50,  50,  51,  51,  51,  51,  52,  52,  52,  52,  52,  52,  52,  53,  53,  53,  53,  53,  54,  54,  54,  54,  55,  55,  55,  55,  55,  56,  56,  56,  56,  57,  57,  57,  58,  58,  58,  58,  59,  59,  60,  60,  60,  60,  60,  60,  61,  61,  61,  61,  61,  61,  62,  62,  63,  63,  63,  63,  63,  63,  63,  63,  64,  64,  64,  65,  65,  66,  66,  66,  66,  66,  66,  67,  67,  67,  67,  67,  67,  68,  68,  69,  69,  69,  69,  69,  69,  70,  70,  70,  70,  70,  70,  71,  71,  71,  71,  72,  72,  72,  72,  74,  74,  74,  75,  75,  75,  76,  76,  77,  77,  77,  77,  77,  78,  78,  78,  79,  79,  79,  79,  80,  80,  80,  80,  81,  81,  81,  81,  81,  82,  82,  82,  82,  82,  83,  83,  83,  84,  84,  84,  85,  85,  85,  86,  86,  86,  86,  87,  87,  87,  87,  87,  88,  88,  88,  89,  89,  89,  90,  90,  90,  90,  90,  90,  90,  90,  91,  92,  92,  92,  92,  92,  92,  93,  93,  93,  93,  93,  94,  94,  94,  95,  95,  95,  95,  95,  96,  96,  96,  96,  96,  96,  97,  97,  98,  98,  98,  98,  98,  98,  98,  99,  99,  99,  99,  99,  99,  100,  100,  100,  100,  101,  101,  101,  101,  101,  101,  101,  101,  102,  102,  103,  103,  103,  103,  104,  104,  104,  104,  104,  105,  105];
const PE = [0,  13,  14,  14,  14,  14,  14,  14,  14,  14,  15,  15,  15,  16,  16,  16,  17,  17,  17,  17,  17,  17,  18,  18,  18,  18,  18,  19,  19,  19,  20,  20,  20,  20,  20,  20,  20,  21,  21,  21,  21,  22,  22,  22,  23,  23,  23,  23,  23,  24,  24,  24,  24,  24,  25,  25,  25,  26,  26,  26,  27,  27,  27,  27,  27,  28,  28,  28,  29,  29,  29,  30,  30,  30,  30,  30,  30,  31,  31,  31,  31,  31,  32,  32,  32,  32,  33,  33,  33,  33,  34,  34,  34,  34,  34,  34,  35,  35,  35,  35,  36,  36,  36,  36,  36,  37,  37,  37,  37,  37,  38,  38,  38,  38,  39,  39,  39,  39,  39,  39,  40,  40,  40,  40,  41,  41,  41,  42,  42,  42,  42,  42,  43,  43,  43,  43,  43,  43,  44,  44,  44,  45,  45,  45,  45,  45,  45,  46,  46,  46,  46,  46,  47,  47,  47,  47,  48,  48,  48,  48,  48,  49,  49,  49,  49,  49,  50,  50,  50,  51,  51,  51,  51,  52,  52,  52,  52,  52,  52,  52,  53,  53,  53,  53,  53,  54,  54,  54,  54,  55,  55,  55,  55,  55,  56,  56,  56,  56,  57,  57,  57,  58,  58,  58,  58,  59,  59,  60,  60,  60,  60,  60,  60,  61,  61,  61,  61,  61,  61,  62,  62,  63,  63,  63,  63,  63,  63,  63,  63,  64,  64,  64,  65,  65,  66,  66,  66,  66,  66,  66,  67,  67,  67,  67,  67,  67,  68,  68,  69,  69,  69,  69,  69,  69,  70,  70,  70,  70,  70,  70,  71,  71,  71,  71,  72,  72,  72,  72,  74,  74,  74,  75,  75,  75,  76,  76,  77,  77,  77,  77,  77,  78,  78,  78,  79,  79,  79,  79,  80,  80,  80,  80,  81,  81,  81,  81,  81,  82,  82,  82,  82,  82,  83,  83,  83,  84,  84,  84,  85,  85,  85,  86,  86,  86,  86,  87,  87,  87,  87,  87,  88,  88,  88,  89,  89,  89,  90,  90,  90,  90,  90,  90,  90,  90,  91,  92,  92,  92,  92,  92,  92,  93,  93,  93,  93,  93,  94,  94,  94,  95,  95,  95,  95,  95,  96,  96,  96,  96,  96,  96,  97,  97,  98,  98,  98,  98,  98,  98,  98,  99,  99,  99,  99,  99,  99,  100,  100,  100,  100,  101,  101,  101,  101,  101,  101,  101,  101,  102,  102,  103,  103,  103,  103,  104,  104,  104,  104,  104,  105,  105,  105];
const RULINGS = [
  ['Eating', 'You may eat a meal of Provisions at any time out of a fight: the guide offers it among your choices. A meal restores 4 Stamina (only 3 after a single wound from the Baron’s poisoned sword).'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the guard’s room, the royal seal, the stand of oaks, the half-giants’ secret, the whistle, the three keys, Otus’ age), the guide asks you for it and turns there. A wrong number takes you where the book says not knowing leads.'],
  ['Things you carry', 'The guide keeps every item the book gives you and checks it where the book asks. A medallion or helmet marked “A” is noted as you take it; the guards in the Flintskin village find a medallion only if you stowed it among your possessions.'],
  ['The shield', 'While you carry the shield from the guardsman, every second Attack Round you lose in a fight costs you Stamina and the others do not. A blow the shield stops is not counted as a wound.'],
  ['Darkness', 'In the dark tunnel (326) the guide takes 1 from your Skill unless you have a lamp, or a tinderbox and some sallow-seed oil, and gives it back when the book next tells you that you are in a well-lit place (the torchlit tunnel, the forge or the cave of statues).'],
  ['The fire in the Baron’s house', 'After 192 the guide counts each section you enter in the house. Reaching the front door or courtyard (100 or 130) within seven sections gets you out; an eighth section in the house and you are roasted alive.'],
  ['Fights with extra rules', 'The guide rolls the extra dice the book asks for: the Semerle’s tail, the Blackhearts’ lost rounds, the Gutterlags’ pack, the gardener’s scythe (a double on your roll) and the paralysis of the blue toadstools. Where the book returns you to a fight (the stilted hut, the gorse bushes), your enemies keep the Stamina they had.']
];
const PZA = {room117:56, seal200:88, oak216:266, half66:378, whistle311:333, door289:325, mirror284:84};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const rulOf2 = (c, k) => ((c.sf || {}).rul || {})[k] || 'a';
const SHOP = [['A large phial of sallow-seed oil', ['Sallow-seed oil']], ['A needle and some thread', ['Needle', 'Thread']], ['2 meals of Provisions', []], ['A tinderbox and flint', ['Tinderbox']], ['A pair of old boots', ['Pair of old boots']], ['An antique gilded arrow', ['Antique gilded arrow']], ['A lodestone', ['Lodestone']], ['Two silver pearls', ['Silver pearls']], ['Some rope', ['Rope']], ['A throwing-knife', ['Throwing-knife']], ['A fishing-net', ['Fishing-net']], ['A copper pendant', ['Copper pendant']]];
const HILLS = [['Gark', 7, 11], ['Wild Boar', 6, 5], ['Bristle Beast', 5, 7], ['Hill Giant', 9, 11], ['Harrun', 6, 7], ['Goblin', 6, 6]];
const OUT192 = ['100', '130'];
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Roll two dice against your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'you succeed' : 'you fail'}.`); return ok ? s.y : s.n; },
  skLt(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t < num(c.sk); h.rec(s.q || 'Roll two dice: less than your Skill', r, 6, 0, ok ? 'Success' : 'Failure');
    h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'less, you succeed' : 'not less, you fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:999, btn:'Turn to it', simAns:(s.need && !F0(c)[s.need]) ? 1 : (a || 1)}, fT('pz2', s, [String(a)].concat(typeof s.fail === 'number' ? [String(s.fail)] : []))]; },
  pz2(c, s, h){ const F = F0(c), v = num(F.pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `${v} is not the right number.`); return A(s.fail); },
  /* scores */
  lkInit(c, s, h){ c.lkI = num(c.lkI) + num(s.n); h.say(c, `Initial Luck +${s.n}: ${c.lkI}.`); return []; },
  lkFull(c, s, h){ c.lk = num(c.lkI); h.say(c, `Luck restored to ${c.lk}.`); return []; },
  stInit(c, s, h){ c.st = Math.max(num(c.st), num(c.stI)); h.say(c, `Stamina restored to ${c.st}.`); return []; },
  crown307(c, s, h){ c.lk = Math.max(num(c.lk), num(c.lkI)); c.sk = Math.max(num(c.sk), num(c.skI)); h.say(c, `Luck ${c.lk}, Skill ${c.sk}: back to their Initial levels.`); return []; },
  boots104(c, s, h){ if(hasI(c, 'Pair of old boots')){ H2.drop(c, 'Pair of old boots'); h.say(c, 'Your shoes rot away; you put on the old boots.'); return []; } c.skI = num(c.skI) - 1; c.sk = num(c.sk) - 1; h.say(c, `Your shoes rot away: Skill −1 for the rest of the adventure (${c.sk}).`); return []; },
  cut148(c, s, h){ const F = F0(c); if(!F.arionCut){ F.arionCut = 1; c.sk = num(c.sk) - 1; h.say(c, `A cut hand: Skill −1 until you leave Arion (${c.sk}).`); } return []; },
  arion200(c, s, h){ const F = F0(c); if(F.arionCut){ delete F.arionCut; c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Out of Arion: your hand has healed (Skill ${c.sk}).`); } return []; },
  dark326(c, s, h){ const F = F0(c); if(hasI(c, 'Lamp') || (hasI(c, 'Tinderbox') && hasI(c, 'Sallow-seed oil'))){ h.say(c, 'You have light.'); return []; } if(!F.dark){ F.dark = 1; c.sk = num(c.sk) - 1; h.say(c, `In pitch-blackness: Skill −1 until you are in a well-lit place (${c.sk}).`); } return []; },
  lit(c, s, h){ const F = F0(c); if(F.dark){ delete F.dark; c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `A well-lit place: Skill ${c.sk}.`); } return []; },
  /* the throwing-knife at the ford */
  knife(c, s, h){ if(!hasI(c, 'Throwing-knife')) return []; return [ch('Use your throwing-knife before the fight? (You will not get it back.)', ['Throw it: −4 to the Granochin’s Stamina', [drop('Throwing-knife'), flag('knife', 'st')]], ['Throw it: −1 to the Granochin’s Skill', [drop('Throwing-knife'), flag('knife', 'sk')]], ['Keep it', []])]; },
  /* rolls against Stamina */
  r3st(c, s, h){ const t = num(F0(c).r3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  r3lt(c, s, h){ const t = num(F0(c).r3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t < num(c.st) ? s.y : s.n); },
  r4st(c, s, h){ const t = num(F0(c).r4); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  roll351(c, s, h){ const three = rulOf2(c, 'r351') === 'a'; return [dz('r351', three ? '3d6' : '2d6', `Run for the farmhouse: roll ${three ? 'three' : 'two'} dice against your Stamina`), fT('roll351b', {}, [])]; },
  roll351b(c, s, h){ const t = num(F0(c).r351); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return t <= num(c.st) ? [] : [end('dead', 'The skeletons catch you in the open and tear you to pieces.')]; },
  ropes37(c, s, h){ const F = F0(c), a = num(F.r1), b = num(F.r2); return [to([a, b].some(x => x === 1 || x === 6) ? 101 : 256)]; },
  wheel28(c, s, h){ const n = num(F0(c).wh); c.gold = num(c.gold) + n; h.say(c, `You win ${n} Gold Pieces: ${c.gold}.`); return [to(n >= 5 ? 329 : 388)]; },
  wolf235(c, s, h){ const e = Math.floor(num(c.prov) / 2); c.prov = num(c.prov) - e; h.say(c, `The wolf has eaten ${e} meal${e === 1 ? '' : 's'}: Provisions ${c.prov}.`); return []; },
  meal287(c, s, h){ if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; h.say(c, `You eat a meal (no Stamina): Provisions ${c.prov}.`); } else h.say(c, 'You have no Provisions to eat.'); return []; },
  burn282(c, s, h){ const L = ['Antique gilded arrow', 'Thread', 'Tinderbox', 'Sallow-seed oil'].filter(x => hasI(c, x)); L.forEach(x => H2.drop(c, x)); if(num(c.prov) > 0) c.prov = num(c.prov) - 1; h.say(c, `The fireball destroys ${L.length ? L.join(', ') + ' and ' : ''}a meal of Provisions.`); return []; },
  iron228(c, s, h){ if(hasI(c, 'Helmet (A)')){ H2.drop(c, 'Helmet (A)'); h.say(c, hasI(c, 'Helmet (A)') ? 'The Iron-eater consumes your helmet; you put on your spare.' : 'The Iron-eater consumes your helmet.'); } return []; },
  rebribe(c, s, h){ const n = num(F0(c).bribed); if(n){ c.gold = num(c.gold) + n + 1; h.say(c, `You take back the ${n} Gold Pieces you paid him, plus 1: ${c.gold}.`); } return []; },
  money378(c, s, h){ const n = num(c.gold); c.gold = 0; h.say(c, `You empty out ${n} Gold Pieces.`); return [to(n > 10 ? 248 : 143)]; },
  baron72(c, s, h){ if(num(F0(c).bw) === 1){ F0(c).prov3 = 1; h.say(c, 'The poison weakens you: from now on a meal restores only 3 Stamina.'); } return []; },
  /* counting visits */
  been(c, s, h){ const F = F0(c), k = 'n' + s.s, n = num(F[k]); F[k] = n + 1; return [to(n >= 1 ? s.y : s.n)]; },
  visit365(c, s, h){ const F = F0(c), n = num(F.n365); F.n365 = n + 1; if(n >= 2) return [to(288)]; return [ch('Are you walking in circles?', ['Turn to 55', [to(55)]], ['Turn to 342', [to(342)]], ['Turn to 76', [to(76)]])]; },
  /* six jumps */
  six(c, s, h){ if(s.dir && !s.d) return [ch('Count your jumps from 1 up to 6, or down from 6 to 1?', ['From 1 up to 6', [fn('six', Object.assign({}, s, {d:'up'}))]], ['From 6 down to 1', [fn('six', Object.assign({}, s, {d:'down'}))]])]; F0(c).sixI = 0; return [fn('six2', Object.assign({}, s, {d:s.d || 'up'}))]; },
  six2(c, s, h){ const F = F0(c), i = num(F.sixI) + 1; if(i > 6) return [to(s.done)]; F.sixI = i; const want = s.d === 'down' ? 7 - i : i; return [dz('sx', '1d6', `${s.what === 'hut' ? 'Hut' : 'Tussock'} ${i} of 6: roll one die (a ${want} and you are ${s.what === 'hut' ? 'discovered' : 'in the water'})`), fT('six3', Object.assign({}, s, {want}), [String(s.fail), String(s.done)])]; },
  six3(c, s, h){ const r = num(F0(c).sx); if(r === s.want){ h.say(c, `A ${r}!`); return [to(s.fail)]; } return [fn('six2', s)]; },
  plat269(c, s, h){ F0(c).plI = 0; return [fn('plat2')]; },
  plat2(c, s, h){ const F = F0(c), i = num(F.plI) + 1; if(i > 4) return [to(159)]; F.plI = i; const need = [5, 4, 3, 2][i - 1]; return [dz('pl', '1d6', `Platform ${i} of 4: roll one die (1–${need} to make the jump)`), fT('plat3', {need, i}, ['159', '220', '169'])]; },
  plat3(c, s, h){ const r = num(F0(c).pl); if(r <= s.need) return [fn('plat2')];
    const loss = [2, 4, 4, 2][s.i - 1], west = s.i >= 3; h.say(c, `You fall off platform ${s.i}.`); const o = [st(-loss, 'the poisonous water'), iff('st<=0', end('dead', 'The poisonous river kills you.'), [])];
    if(west) return o.concat([to(159)]); return o.concat([ch('Back on the eastern bank.', ['Try again', [fn('plat269')]], ['Give up and head south', [to(220)]], ['Investigate the grey-green cloud', [to(169)]])]); },
  /* the lava cavern */
  lava199(c, s, h){ const F = F0(c), t = num(F.l1) + num(F.l2) + num(F.l3); h.say(c, `Your rolls: ${F.l1}, ${F.l2}, ${F.l3} (total ${t}).`); return [to(t <= 9 ? 22 : 252)]; },
  second252(c, s, h){ const v = num(F0(c).l2); h.say(c, `Your second die was ${v}.`); return [to(v <= 5 ? 215 : 151)]; },
  third215(c, s, h){ const v = num(F0(c).l3); h.say(c, `Your third die was ${v}.`); return [to(v <= 4 ? 15 : 324)]; },
  /* the fire in the Baron’s house */
  fire192(c, s, h){ F0(c).fireN = 0; return []; },
  secIn(c, s, h){ const F = F0(c), k = String(s.n); if(F.fireN != null && k !== '192'){ if(OUT192.includes(k)){ delete F.fireN; return []; } F.fireN = num(F.fireN) + 1; if(F.fireN > 7){ delete F.fireN; return [end('dead', 'You are still in the blazing house: you are roasted alive.')]; } h.say(c, `The fire: section ${F.fireN} of 7.`); } return []; },
  /* the Hopeless Hills */
  hill288(c, s, h){ const r = num(F0(c)[s.k]) || 1, x = HILLS[r - 1]; h.say(c, `${r}: a ${x[0]}.`); return [fight0(foe(x[0], x[1], x[2]), {win:[]})]; },
  /* the market */
  shop150(c, s, h){ const F = F0(c), o = []; F.bought = F.bought || {};
    for(const [n, its] of SHOP) if(num(c.gold) >= 2 && !F.bought[n]) o.push([`${n} (2 Gold Pieces)`, [gold(-2), ...(its.length ? [item(...its)] : [prov(2)]), fn('shopMark', {n}), fn('shop150')]]);
    o.push(['Finish shopping', []]); return [ch(`The market stalls: each article costs 2 Gold Pieces. Gold ${num(c.gold)}.`, ...o)]; },
  shopMark(c, s, h){ F0(c).bought[s.n] = 1; return []; },
  /* fight hooks */
  dbl206(c, st, f, h){ if(f.yd && f.yd.length === 2 && f.yd[0] === f.yd[1] && f.as && f.as.rnd === f.rnd){ h.say(c, 'A double: you cut through the scythe’s handle.'); return [flag('gardener'), to(366)]; } return null; },
  semerle(c, st, f, r, h){ const x = f.foes[0]; if(!r){ if(f.last && f.last.t === 'hit' && x.st > 0) return {label:'The Semerle’s tail: roll one die (5–6 strikes you)', n:1}; return null; } if(r[0] >= 5){ h.chg(c, 'st', -2, {why:'the Semerle’s tail'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  even273(c, st, f, r, h){ if(f.rnd % 2 === 0 && f.foes.some(x => x.st > 0)){ h.chg(c, 'st', -1, {why:'the pack (an even-numbered round)'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  bh220(c, st, f, r, h){ if(!r) return {label:'You lost the round: roll one extra die (1, turn to 45; 6, turn to 259)', n:1}; if(r[0] === 1) return {end:[to(45)]}; if(r[0] === 6){ h.say(c, 'You stumble into the gorse bushes (259).'); h.chg(c, 'st', -1, {why:'the gorse bushes'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  baronW(c, st, f, r, h){ F0(c).bw = num(F0(c).bw) + 1; return null; },
  loss361(c, st, f, r, h){ const F = F0(c); F.l361 = num(F.l361) + num(f.pend && f.pend.d); if(F.l361 >= 4 && !F.l361done){ F.l361done = 1; F.k361 = f.foes.map(x => x.st); return {end:[to(43)]}; } return null; }
};
const book0 = {id:'ff:55', sys:'ff', title:'Deathmoor', series:'Fighting Fantasy', start:'start', S, fn:fnx,
  rulings:[{k:'r351', q:'Section 351 begins “If the total rolled is less than, or equal to, your current Stamina” without saying how many dice to roll.', why:'The book’s other races against Stamina use three or four dice.', a:'Roll three dice', b:'Roll two dice'}],
  kit:['Sword', 'Leather Armor', 'Backpack', 'Scarlet pearl'], potDoses:1,
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Roll two dice against your Skill', 2, ''], skLt:(c, st) => [st.q || 'Roll two dice: less than your Skill', 2, '']},
  kitText:'A sword and leather armor, a pouch and backpack, Provisions for 10 meals, 20 Gold Pieces and 1 scarlet pearl, and one magic potion of your choice.',
  startLine:'Arion, in Khul: the princess has been kidnapped.',
  onRoll(c){ c.gold = 20; c.prov = 10; F0(c); },
  test(c, t){ const F = F0(c);
    if(t === 'medFound') return hasI(c, 'Medallion') && !!F.medPack;
    if(t === 'kit236') return ['Lodestone', 'Needle', 'Thread'].every(x => hasI(c, x));
    if(t === 'symbol') return hasI(c, 'Moon branding-iron (112)') || hasI(c, 'Sun cylinder (55)');
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec);
    if(st._init) return; st._init = 1; st._m = 0;
    if(st.fightStart === 'relSk') for(const x of f.foes) x.sk = num(c.sk) + num(st.rel);
    if(st.fightStart === 'para136' && F.para136){ delete F.para136; st._m -= 2; h.say(c, 'Paralysis in your fighting arm: −2 to your Attack Strength in this fight.'); }
    if(st.fightStart === 'inv339'){ if(F.groggy240){ delete F.groggy240; st._m -= 1; h.say(c, 'Still groggy: −1 more to your Attack Strength.'); } if(F.inv182){ delete F.inv182; f.foes[0].st -= 1; h.say(c, 'You landed on him: his Stamina is 1 less.'); } }
    if(st.fightStart === 'mo361' && F.k361){ f.foes.forEach((x, i) => { x.st = F.k361[i]; }); h.say(c, 'The Marsh Orcs have the Stamina they had before.'); }
    if(sec === '72' && F.baron257){ delete F.baron257; f.foes[0].st -= 1; h.say(c, 'The winded Baron: Stamina 1 less.'); }
    if(sec === '14' && F.knife){ const x = f.foes[0]; if(F.knife === 'st') x.st -= 4; else x.sk -= 1; delete F.knife; h.say(c, 'Your throwing-knife strikes the Granochin.'); }
    if(sec === '65' || sec === '361'){ if(F.half65 && F.k361 && !F.h65done){ F.h65done = 1; f.foes.forEach(x => { if(x.st > 0) x.st = Math.ceil(x.st / 2); }); h.say(c, 'The collapsing hut halved their Stamina.'); } }
    f._shL = 0; },
  fightWon(c, st, h){ const F = F0(c); if(String(c.g.sec) === '361'){ delete F.k361; } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk') return v + num(st._m);
    if(kind === 'foeDmg'){ if(hasI(c, 'Shield') && f){ f._shL = num(f._shL) + 1; if(f._shL % 2 === 1){ return 0; } } return v; }
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(c.prov) > 0 && num(c.st) < num(c.stI)){ const n = F.prov3 ? 3 : 4; o.push([`Eat a meal of Provisions (+${n} Stamina; ${num(c.prov)} left)`, [prov(-1), st(n, 'a meal of Provisions')]]); }
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; if(F.well) r.push(['Notes', 'WELL']); if(F.fireN != null) r.push(['The fire', `${F.fireN} of 7 sections`]); if(F.dark) r.push(['Darkness', 'Skill −1']); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(fn('secIn', {n:k}), flag('v' + k));
const T2M = {plat269:['159', '220', '169'], lava199:['22', '252'], second252:['215', '151'], third215:['15', '324'], wheel28:['329', '388'], ropes37:['101', '256'], money378:['248', '143'], visit365:['288', '55', '342', '76'], been:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'fail', 'done']){ const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(x.f === 'pz' && PZA[x.key]) o.push(String(PZA[x.key])); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff55 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
