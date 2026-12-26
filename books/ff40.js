/* Jim Bambra and Stephen Hand, Dead of Night (Fighting Fantasy 40, Puffin, 1989). Sections 1 to 400.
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
const LK = (y, n, q) => ({t:'luck', q, y:A(y), n:A(n)});
const SKT = (y, n, q) => ({t:'skill', q, y:A(y), n:A(n)});
const ev = (n, why) => fn('evil', {n, why});
const hwUse = n => fn('hw', {n:-(n || 1)});
const T = {banish:'tBanish', veil:'tVeil', heal:'tHeal', circle:'tCircle', med:'tMed', sense:'tSense', speak:'tSpeak'};
const TN = {tBanish:'BANISH UNDEAD', tVeil:'DARK VEIL', tHeal:'HEAL', tCircle:'HOLY CIRCLE', tMed:'MEDITATION', tSense:'SENSE DEMON', tSpeak:'SPEAK DEMON'};
const has = k => 'f:' + T[k];
const evT = (d, add, y, n, q) => fn('evT', {d, add:add || 0, y, n, q});
const stI = (n, why) => fn('stDice', {d:n, why});
def(1, ch('Crowford lies in the misty vale; a gibbet stands by the road ahead.', ['Take the short cut through the fields, hoping to meet your parents', 327], ['Follow the road, riding under the hanging skeleton', 107]));
def(2, note('After one round the Orc outside hears the struggle and drives away; you fight on.'), fight(foe('Kremper', 6, 5), {downAt:2, win:388}));
def(3, to(277));
def(4, ch('The mourners from Oakhill ask you to help bury Calbert beneath the crossroads.', ['Stay and perform the burial rites', 134], ['Decline and take the road to Weddonbridge', 249], ['Decline and take the road to Colton-on-the-Marsh', 72], ['Decline and take the road to Astonbury', 136]));
def(5, st(-4, 'the searing beams'), ch('The flying skull hovers in the cave.', ['Flee back to the road leading north', 58], ['Stay and try to destroy the evil device', 208]));
def(6, ch('Your power fails to harm the Horned Skeleton.', ['Use the DARK VEIL Talent', 188, has('veil')], ['Attack the Skeleton', 329]));
def(7, evT(2, 0, 137, 386, 'The Sorcerer looks into you: roll two dice against your EVIL'));
def(8, ch('The old man in the caravan beckons you in for tea.', ['Use the SENSE DEMON Talent', 217, has('sense')], ['Accept his offer', 42], ['Attack him with your sword', 174]));
def(9, K('lose9'), LK(19, 162, 'Roll off the back of the cart: Test your Luck'));
def(10, {t:'stD', d:'2d6', q:'Roll two dice for the Stamina the ceiling costs you', why:'the falling ceiling'}, to(142));
def(11, ch('A fork in the road by an old, broken shrine.', ['Use the MEDITATION Talent here', 32, has('med')], ['Take the road to Axmoor', 21], ['Take the road to Stanford', 391]));
def(12, {t:'stD', d:'1d6', q:'Roll one die for the Moon Demons’ slashes', why:'Moon Demon claws'}, to(312));
def(13, end('dead', 'The frightened villagers execute you.'));
def(14, ch('You drift as a ghost over the funeral of your brother, long ago.', ['Speak to your parents', 135], ['Speak to Branner the priest', 218], ['Speak to your younger self', 343]));
def(15, ch('Banging downstairs and hushed voices under your window wake you.', ['Get up and investigate', 180], ['Go back to sleep', 9]));
def(16, ev(1, 'Wraith-Blood in your veins'), to(51));
def(17, ev(2, 'not diving in to save Palinn'), to(381));
def(18, ch('The strange building stands before you on the barren plain.', ['Follow the forest track', 245], ['Enter the building again', 288]));
def(19, to(153));
def(20, to(388));
def(21, ch('The land grows blasted towards Axmoor; night falls.', ['Use the SENSE DEMON Talent', 206, has('sense')], ['Go on without it', 221]));
def(22, end('dead', 'The dagger strikes before your sword can turn it.'));
def(23, end('dead', 'You fall from the window to the ground below.'));
def(24, ch('A farmer in Stanford’s closed market calls you over.', ['Go over to him', 143], ['Ignore him and take the road leading north', 362]));
def(25, item('Holy Amulet'), note('You find the Holy Amulet in a secret compartment of the monument.'), to(105));
def(26, ch('Before more guards come:', ['Escape into the open and leave Axmoor', 374], ['Stay and open the closed door you saw before the fight', 323]));
def(27, lk(1, 'sealing the worm’s mouth'), flag('mouth'), drop('Cross'), note('You have sealed the worm-mouth; the Cross is gone.'), to(191));
def(28, ch('Magrand and Myurr speak in the Demon tongue in the chamber below.', ['Use the SPEAK DEMON Talent', 235, has('speak')], ['Listen without it', 48]));
def(29, {t:'restore', a:['lk']}, to(184));
def(30, end('dead', 'The horror from the wall is far too quick for you.'));
def(31, to(277));
def(32, st(2, 'meditation'), ch('The sign to Stanford drips with blood: ‘Death-on-the-marsh’.', ['Go to Axmoor', 21], ['Go to Stanford', 391]));
def(33, to(142));
def(34, ch('The woman has gone; you stand on the outskirts of Dunningham.', ['Walk down the street', 302], ['Go towards the laughter', 183]));
def(35, ch('Kremper comes to ‘see to’ you.', ['Draw your sword and go to face him', 2], ['Prepare to ambush him in your room', 20]));
def(36, st(-6, 'the icy wind'), ch('The bleak room.', ['Go through the south door', 300], ['Go through the west door', 177]));
def(37, ch('You stand outside the strange building once more.', ['Follow the track through the forest', 245], ['Re-enter the building', 288]));
def(38, st(-2, 'fangs and tongue'), to(338));
def(39, st(-1, 'the fall'), to(173));
def(40, to(130));
def(41, end('dead', 'The writing was a trap: you age and die in moments.'));
def(42, st(2, 'sleep in the caravan'), flag('samatz'), note('Remember the name Samatz.'), to(265));
def(43, end('dead', 'You and Godsfire perish in the force-wall.'));
def(44, to(339));
def(45, ev(1, 'turning your back on Crowford'), to(148));
def(46, K('belong46'), st(-2, 'the monster’s claws'), ch('The monster has teleported ahead of you; there is no escape in flight.', ['Fight it', 331], ['Use the SENSE DEMON Talent', 222, has('sense')], ['Protect yourself with the HOLY CIRCLE Talent', 96, has('circle')]));
def(47, ch('An orange room with three doors.', ['The north door', 379], ['The east door', 68], ['The west door', 300]));
def(48, fight(foe('Magrand', 6, 6), {win:293}));
def(49, ev(1, 'using the DARK VEIL'), ev(1, 'letting the Abomination live'), to(24));
def(50, K('hw50'));
def(51, ch('Your parents’ house is empty.', ['Go to the tavern to look for them', 166], ['Visit the priest', 353]));
def(52, end('dead', 'Your protections fail at the sixth word.'));
def(53, note('Its armor is thick: each wound you give does only 1 point (2 if you use Luck and are Lucky, none if Unlucky).'), fight(foe('Armored Ogre', 9, 10), {dmg:1, noLuck:1, ogre:1, win:ch('The Ogre is dead.', ['Tip the scales to the left', 29], ['Tip the scales to the right', 397])}));
def(54, end('dead', 'The Abomination’s jaws close over your head.'));
def(55, st(-3, 'a bad landing'), to(130));
def(56, ch('A Horned Skeleton blocks the stair.', ['Use the DARK VEIL Talent to sneak past', 188, has('veil')], ['Use the BANISH UNDEAD Talent', 6, has('banish')], ['Attack it', 329]));
def(57, to(153));
def(58, ch('A small roadside cross.', ['Dismount and pray to your gods', 306], ['Ride on in search of shelter', 105]));
def(59, K('words59'));
def(60, ch('The mob drags you to the village square to hang you.', ['Try to break free by force', 13], ['Talk to the villagers', 361], ['Use the HEAL Talent: offer to cure any who are sick', 97, has('heal')]));
def(61, ch('Sharleena is about to summon the spirits.', ['Ask to be present at the summoning', 214], ['Wait here', 345]));
def(62, fight(foe('Tentacles', 9, 8), {win:40}));
def(63, fight([foe('First Wolf', 8, 6), foe('Second Wolf', 7, 5), foe('Third Wolf', 6, 9)], {mode:'all', win:265}));
def(64, to(348));
def(65, fight(foe('Abomination', 6, 13), {rounds:2, after:[fn('abSave'), to(248)], win:[fn('abSave'), to(248)]}));
def(66, ch('The Courthouse is a shell; dusty steps lead down.', ['Brush away the cobwebs and go down', 358], ['Go to the pond', 344], ['Go to the Temple', 380]));
def(67, ch('Harak will not serve you.', ['Go and talk to Darrow', 244], ['Leave and visit the priest', 353]));
def(68, ch('A red room: a Door of Teleportation. Four doors.', ['The north door', 300], ['The south door', 199], ['The east door', 316], ['The west door', 47]));
def(69, ch('Only the Seven Words of Akkarra can shatter a Death-Stone.', ['Dare the Seven Words', 59], ['Flee the building', 374]));
def(70, end('dead', 'The Moon Demons swarm over you.'));
def(71, ch('Three Zombies are feeding on your dead horse.', ['Use the BANISH UNDEAD Talent', 204, has('banish')], ['Draw your sword', 328]));
def(72, {t:'pay', n:3, upTo:1}, st(4, 'a bowl of broth'), ch('The bar of the Hanged Man.', ['Sit alone', 94], ['Sit with the ragged old man', 115], ['Sit with the quiet, hooded young man', 314], ['Sit with the scar-faced woman in leather armor', 145]));
def(73, ch('A semi-organic tube leads down into the gas.', ['Climb down the tube', 186], ['Go back to the iron door', 141]));
def(74, ch('The woman has gone; you stand on the outskirts of Dunningham.', ['Walk down the street', 302], ['Go towards the laughter', 183]));
def(75, to(105));
def(76, ch('A wall of black light blocks the pass.', ['Race through the barrier on horseback', 112], ['Dismount and climb past it', 215]));
def(77, st(-2, 'Myurr’s talons'), flag('d77'), to(398));
def(78, item('Potion of Heroism'), note('Potion of Heroism: drink it at the start of any one battle for 2 Stamina and 2 Skill for that battle.'), ch('The bodies by the coach.', ['Search the coach', 257], ['Press on to Dunningham', 240]));
def(79, to(245));
def(80, to(263));
def(81, to(142));
def(82, drop('Lantern'), flag('eyeFire'), to(224));
def(83, to(339));
def(84, K('bribe84'));
def(85, ch('Two Blight Demons claw out of the grave.', ['Use the BANISH UNDEAD Talent', 31, has('banish')], ['Face them without it', 232]));
def(86, ev(1, 'leaving Tom to his fate'), to(362));
def(87, to(196));
def(88, ch('She laughs at your Cross.', ['Attack her', 189], ['Talk to her', 347], ['Ignore her and walk into the village', 283]));
def(89, end('dead', 'You are wholly in Myurr’s power.'));
def(90, to(312));
def(91, end('dead', 'A volley of arrows cuts you down.'));
def(92, SKT(261, 17, 'Throw the rope to the boy: two dice against your Skill'));
def(93, ch('The runes mean nothing to you.', ['Turn the Red Dial', 213], ['Turn the Blue Dial', 239], ['Turn the Green Dial', 315], ['Touch none of them and leave the way you came', 272]));
def(94, LK(373, 251));
def(95, LK(324, 155, 'The wagon swerves at you: Test your Luck'));
def(96, to(98));
def(97, to(321));
def(98, ch('The black tower’s door bears a mystic sigil.', ['Open the door and enter', 336], ['Rub out the sigil, then enter', 266]));
def(99, end('dead', 'The sludge creature dissolves you.'));
def(100, ch('Dropped into quicksand near Colton.', ['Go deeper into the marsh', 395], ['Head for the causeway to the old mill', 335]));
def(101, ch('Grating bone sounds and heat pour from an open doorway.', ['Enter the chamber', 254], ['Go back down the narrow passageway', 272]));
def(102, lk(1, 'defending the farm'), prov(3), note('Gertrude gives you Provisions for 3 meals.'), to(187));
def(103, lk(1, 'quick thinking'), to(303));
def(104, fight(foe('Moon Demon Mage', 6, 9), {rounds:2, after:268, win:268}));
def(105, ch('Godsfire bolts into the woods outside Weddonbridge.', ['Go towards the lit stone building', 312], ['Enter the wooden house beside you', 394]));
def(106, K('drop106'), st(-2, 'the Ogre’s blow'), LK(290, LK(290, 138, 'Unlucky: Test your Luck again'), 'Work at your bonds: Test your Luck'));
def(107, ch('The skeleton in the gibbet mocks you by name.', ['Strike at it with your sword', 219], ['Ignore it and race on', 126]));
def(108, ev(1, 'using the DARK VEIL'), to(280));
def(109, end('dead', 'Dozens of knives slide into you.'));
def(110, to(230));
def(111, st(-4, 'Myurr’s claws'), flag('d111'), to(398));
def(112, LK(275, 43, 'Charge the force-wall: Test your Luck'));
def(113, prov(1), note('A leather package holds Provisions for one meal.'), ch('A Ghost drifts towards the ruined tower.', ['Use the BANISH UNDEAD Talent', 165, has('banish')], ['Flee', 282], ['Wait, crouched on the floor', 44]));
def(114, ch('‘Who is you?’', ['‘Shut your face and get out of my way!’', 170], ['‘I’ve been sent to check on what is happening here’', 367]));
def(115, ch('‘Buy an old man a drink, and I’ll tell you stories.’', ['Buy him a drink', 202, 'gold>=1'], ['Don’t', 234]));
def(116, note('If you ever wound the same Servant in two Attack Rounds in a row, it is destroyed.'), fight([foe('First Demonic Servant', 6, 6), foe('Second Demonic Servant', 7, 8), foe('Third Demonic Servant', 8, 10)], {onRound:'twoRow', win:26}));
def(117, K('sk117'));
def(118, LK(81, 10, 'The ceiling cracks: Test your Luck'));
def(119, K('eye', {max:6, hit:369, miss:344}));
def(120, LK(199, end('dead', 'You can do nothing but play the Pandemonium until you die.'), 'Tear yourself away from the instrument: Test your Luck'));
def(121, ch('The beams shoot overhead.', ['Flee to the road leading north', 58], ['Hold your ground against the device', 208]));
def(122, LK(311, [st(-1, 'falling flat'), to(357)], 'Jump for the cart: Test your Luck'));
def(123, fight(foe('Moon Demons', 11, 24), {rounds:3, after:230, win:230}));
def(124, ch('A green room with four doors.', ['The north door', 363], ['The south door', 152], ['The east door', 47], ['The west door', 379]));
def(125, to(130));
def(126, to(51));
def(127, ch('You have caught the plague.', ['Use the HEAL Talent on yourself', 228, has('heal')], ['You cannot', 366]));
def(128, ch('Orcish clothing: a cloak and a helmet with a skull-like visor.', ['Put them on as a disguise', [flag('orc'), note('You are disguised as an Orc.')]], ['Leave them', []]), ch('The storeroom.', ['Search the barrels', 203], ['Climb the ladder', 157]));
def(129, ch('You have won, but at what cost?', ['Use the HEAL Talent', 318, has('heal')], ['Go on', 102]));
def(130, ch('The organic Land-Blight stands in the clearing.', ['The massive iron doorway', 141], ['The circular hole in the ground', 73]));
def(131, ch('The path behind you sinks into the fen.', ['Press on deeper into the marsh', 395], ['Head for the causeway to the old mill', 335]));
def(132, end('dead', 'The Skeleton riders ride you down.'));
def(133, st(1, 'the trance'), lk(1, 'the trance'), note('Visions: a glowing cross, and a black heart you must find and destroy.'), ch('The tendrils still hold you.', ['Use the DARK VEIL Talent', 149, has('veil')], ['Bite one of the tendrils', 332], ['Press your Cross against the wall', 80, 'has:Cross']));
def(134, ch('Calbert the Vampire claws out of the grave.', ['Stand and fight', 337], ['Fall back and flee', 200], ['Think of another way to defeat it', 103]));
def(135, {t:'stD', d:'2d6', q:'Roll two dice for Branner’s BANISH UNDEAD', why:'Branner’s banishing'}, to(199));
def(136, ch('A lit caravan stands by the road with no draft animals.', ['Investigate', 8], ['Ride on', 63]));
def(137, ev(1, 'deceiving the Sorcerer'), to(98));
def(138, end('dead', 'The Baleful Eye’s tendrils crush you.'));
def(139, LK(12, 192, 'A swishing sound above your head: Test your Luck'));
def(140, ch('The winged creature carries you east.', ['Attack it', 175], ['Hang on', 100]));
def(141, ch('Four Demonic Servants guard the archway.', ['Try to sneak past them', 158], ['Slip back outside to the hole in the ground', 73]));
def(142, ch('Peasants are burying something at a crossroads.', ['Stop and see what they are doing', 4], ['Gallop on to Weddonbridge', 249], ['Gallop on to Colton-on-the-Marsh', 72], ['Gallop on to Astonbury', 136]));
def(143, ch('Tom Hickson begs you to defend his farm from the Skeleton riders.', ['Go with him', 156], ['Continue on your way', 86]));
def(144, lk(1, 'defeating the Mage'), to(24));
def(145, fight(foe('Chaos Mercenary', 8, 10), {win:15}));
def(146, ch('The Temple has been ransacked.', ['Go to the pond', 344], ['Go to the Courthouse', 66]));
def(147, to(240));
def(148, ch('A wagon approaches from the north at dusk.', ['Ride forward to meet it', 368], ['Leave the road for the Horned Hills', 61]));
def(149, ev(1, 'using the DARK VEIL'), ch('The guards see your outline in the tendrils.', ['Use the MEDITATION Talent', 133, has('med')], ['Bite one of the tendrils', 332], ['Press your Cross against the wall', 80, 'has:Cross']));
def(150, ch('A cave mouth glows red.', ['Use the DARK VEIL Talent', 271, has('veil')], ['Go in without it', 281]));
def(151, st(-1, 'the fall'), ch('Mocking laughter echoes round the building.', ['Follow the track through the forest', 245], ['Enter through the open door', 288]));
def(152, ch('A pink room with two doors.', ['The north door', 68], ['The west door', 316]));
def(153, ch('Colton-on-the-Marsh. A farmhand bids you good day.', ['Ask him where to find Magrand', 382], ['Explore the eerie mill alone', 335], ['Explore the marsh paths alone', 131]));
def(154, iff('f:tSpeak', [note('You have the SPEAK DEMON Talent.'), to(41)], [note('You do not have the SPEAK DEMON Talent.'), to(292)]));
def(155, {t:'stD', d:'2d6', q:'Roll two dice for the wagon’s blow', why:'the wagon'}, to(240));
def(156, st(4, 'Gertrude’s stew'), K('farm156'));
def(157, iff('f:orc', [note('You are disguised as an Orc.'), to(170)], [note('You are in your own clothes.'), to(334)]));
def(158, LK(168, 220, 'Tiptoe across to the archway: Test your Luck'));
def(159, to(338));
def(160, gold(2), note('Grumont gives you back your 2 Gold Pieces.'), to(317));
def(161, ch('The Spirit Demon turns on you.', ['Draw a HOLY CIRCLE round yourself', 190, has('circle')], ['Fight it', fight(foe('Spirit Demon', 8, 8), {win:310})]));
def(162, st(-2, 'a bruised shoulder'), to(153));
def(163, K('blast163'));
def(164, hwUse(1), {t:'roll', d:'1d6', q:'The Holy Water: an even number seals the mouth', tbl:[[2, 2, [flag('mouth'), note('The mouth is sealed for ever.'), to(191)]], [4, 4, [flag('mouth'), note('The mouth is sealed for ever.'), to(191)]], [6, 6, [flag('mouth'), note('The mouth is sealed for ever.'), to(191)]], [1, 1, [K('fail164')]], [3, 3, [K('fail164')]], [5, 5, [K('fail164')]]]});
def(165, to(339));
def(166, ch('Loud voices argue inside the tavern.', ['Go in at once', 378], ['Stand and listen outside', 289]));
def(167, K('door', {at:167}));
def(168, ch('Servants herd captives through a door; a hatch is in the floor.', ['Follow them through the door', 323], ['Climb down through the hatch', 385]));
def(169, K('knives', {to:199}));
def(170, item('Lantern'), note('The Orc hands you a lantern.'), to(253));
def(171, st(-2, 'the surprise attack'), fight(foe('Demonic Shape-shifter', 9, 10), {win:ch('The Shape-shifter is dead.', ['Search the bodies', 78], ['Look inside the coach', 257])}));
def(172, LK(276, 296, 'Sneak past the Orcs: Test your Luck'));
def(173, st(-2, 'the biting door'), ch('Magrand prepares to cast a spell at you.', ['Use the DARK VEIL Talent', 243, has('veil')], ['Test your Luck', LK(372, 304)]));
def(174, K('loseTal'), ev(2, 'your vicious attack'), to(63));
def(175, LK(57, 264, 'You fall to earth: Test your Luck'));
def(176, end('dead', 'The foul gas kills you at once.'));
def(177, ch('A blue room with three doors.', ['The south door', 316], ['The east door', 36], ['The west door', 247]));
def(178, to(187));
def(179, fight([foe('First Orc', 6, 6), foe('Second Orc', 5, 5), foe('Third Orc', 4, 7)], {mode:'all', win:[ch('A lantern stands by the Orcs’ table.', ['Take it', [item('Lantern')]], ['Leave it', []]), to(253)]}));
def(180, ch('‘The drug usually kills ’em.’', ['Go to your window and listen', 35], ['Sneak downstairs to surprise them', 399]));
def(181, ch('A Demonic presence comes from your parents’ grave.', ['Go back to the church for a spade', 85], ['Leave Crowford to look elsewhere', 45]));
def(182, ch('A hunchbacked Orc drives the cart away.', ['Let him escape', 357], ['Give chase', 122]));
def(183, ch('Ten drunken Orcs pass wineskins round.', ['Sneak past', 172], ['Throw a handful of coins among them', 194, 'gold>=1'], ['Fight them', 231]));
def(184, ch('A building appears on the barren plain: ‘Enter at your peril.’', ['Enter the hall', 288], ['Climb the outside of the building', 151], ['Follow the track into the forest', 245]));
def(185, ch('An overturned coach lies across the road.', ['Use the SENSE DEMON Talent', 270, has('sense')], ['Investigate without it', 342]));
def(186, LK(197, 246, 'A blast of hot gas: Test your Luck'));
def(187, ch('A bargeman offers to take you to Axmoor for 2 Gold Pieces.', ['Accept and pay him', [{t:'pay', n:2}, to(389)], 'gold>=2'], ['Take the northerly road towards Dunningham', 185]));
def(188, ev(1, 'using the DARK VEIL'), st(-4, 'the fall down the stairs'), ch('The Skeleton saw you.', ['Use the BANISH UNDEAD Talent', 6, has('banish')], ['Attack the Horned Skeleton', 329]));
def(189, ch('Her cloak lies empty on the ground.', ['Take the cloak', [item('Woman’s Cloak')]], ['Leave it', []]), to(283));
def(190, ch('Beams crash down and the braziers fall.', ['Stay inside the HOLY CIRCLE', 118], ['Flee the burning cottage', 81]));
def(191, evT(1, 1, 252, 69, 'The Death-Stone’s black aura: one die plus 1 against your EVIL'));
def(192, end('dead', 'The pendulum blade falls.'));
def(193, ch('The Skeletons that got in rush at you.', ['Use the BANISH UNDEAD Talent', 117, has('banish')], ['Fight them', 211]));
def(194, {t:'num', q:'How many Gold Pieces will you throw?', k:'coins', min:1, max:99, btn:'Throw them', simAns:3}, K('coins194'));
def(195, ch('Glowing red lettering forms on the floor.', ['Read the writing', 154], ['Step carefully over it', 292]));
def(196, ch('The old mill: one small wooden door.', ['Go through it', 173], ['Look for another entrance', 349]));
def(197, ch('A valve below and a small opening in the tube’s side.', ['Wait for the valve to open and drop through', 176], ['Crawl into the small opening', 227]));
def(198, ch('A Moon Demon Mage performs the Rite of Reanimation over Magrand.', ['Use the SPEAK DEMON Talent', 387, has('speak')], ['Do without it', 104]));
def(199, ch('The circular room.', ['The room with the weird clattering', 392], ['The room with the swishing sounds', 308], ['The silent room', 68]));
def(200, ev(1, 'leaving the peasants to Calbert'), ch('Where now?', ['Weddonbridge', 249], ['Colton-on-the-Marsh', 72], ['Astonbury', 136]));
def(201, K('door', {at:201}));
def(202, {t:'pay', n:1}, note('The old beggar tells wild tales of the hanged man’s ghost.'), ch('He falls asleep where he sits.', ['Go up to your room', 15], ['Talk with the quiet youth', 314], ['Talk with the woman fighter', 145]));
def(203, ch('A Goblin sleeps in the third barrel; you leave him be.', ['Search the clothing', 128], ['Climb the ladder', 157]));
def(204, K('z204'));
def(205, to(51));
def(206, to(339));
def(207, ch('Two Demonic Servants guard the caged prisoners.', ['Use the DARK VEIL Talent', 108, has('veil')], ['Fight them', 263]));
def(208, K('skull208'));
def(209, ch('A filthy storeroom.', ['Look in the barrels', 203], ['Search the clothing', 128], ['Climb the ladder', 157]));
def(210, st(-4, 'Myurr’s talons'), flag('d210'), to(398));
def(211, K('sk211'));
def(212, ch('Moon Demons burst in through every door and window.', ['Use the HOLY CIRCLE Talent', 110, has('circle')], ['Use the MEDITATION Talent', 325, has('med')], ['Fight the Moon Demons', 123]));
def(213, flag('red'), note('You have turned the Red Dial.'), ch('Something horrible comes out of the wall.', ['Wait to see what it is', 30], ['Run back the way you came', 272]));
def(214, ch('The Demon in the circle answers Sharleena.', ['Use the SPEAK DEMON Talent', 241, has('speak')], ['Do without it', 383]));
def(215, flag('noHorse'), to(153));
def(216, ev(1, 'the curse in the Temple'), sk(-1, 'the curse in the Temple'), ch('The Temple has been ransacked.', ['Go to the pond', 344], ['Go to the Courthouse', 66]));
def(217, to(42));
def(218, item('Branner’s Ring'), note('Branner gives you the ring from his finger.'), to(199));
def(219, st(-2, 'the falling cage'), ch('Back on your horse.', ['Carry on along the road', 51], ['Double back and take the short cut over the fields', 327]));
def(220, to(346));
def(221, fight(foe('Moon Demon', 7, 10), {skMod:-1, win:339}));
def(222, end('dead', 'The Demon’s maw closes on you.'));
def(223, to(24));
def(224, iff('f:eyeFire', [note('The tower is on fire.'), ch('Into the ruins of Dunningham.', ['Go to the pond', 344], ['Go to the Temple', 380], ['Go to the Courthouse', 66])], [note('The tower is not on fire.'), end('dead', 'Hundreds of Orcs set upon you.')]));
def(225, ev(2, 'abandoning Colton'), to(21));
def(226, ch('Your brother’s ghost points at the window.', ['Go through the window', 23], ['Go through the mirror', 398], ['Snuff out the candles', 238]));
def(227, ch('A corridor inside the building.', ['Go left (narrow and damp)', 207], ['Go right (warm and wide)', 101]));
def(228, to(24));
def(229, ch('A wagon is coming.', ['Climb a tree and hide', 274], ['Stay where you are', 95]));
def(230, lk(1, 'surviving the night'), to(351));
def(231, fight([foe('First Orc', 6, 5), foe('Second Orc', 5, 5), foe('Third Orc', 3, 7), foe('Fourth Orc', 7, 6), foe('Fifth Orc', 6, 6), foe('Sixth Orc', 4, 5)], {win:313}));
def(232, LK(3, fight([foe('First Blight Demon', 9, 4), foe('Second Blight Demon', 8, 6)], {win:277}), 'Test your Luck'));
def(233, ch('The guards wait for orders.', ['Try to destroy the worm-furnace', 356], ['Face the Death-Stone', 191]));
def(234, ch('The old wretch curses you.', ['Talk with the quiet youth', 314], ['Talk with the woman fighter', 145], ['Go up to your room', 15]));
def(235, fight(foe('Magrand', 6, 6), {win:293}));
def(236, st(2, 'a bowl of broth'), note('Venghul: look for the Pyramid of Bone.'), to(381));
def(237, ch('The Sorcerer waits.', ['The name ‘Samatz’ means something to you', 64, 'f:samatz'], ['Argue with him', 386], ['Use the MEDITATION Talent', 297, has('med')]));
def(238, {t:'roll', d:'1d6', q:'You fall through an opening in the dark: roll one die', tbl:[[1, 3, [to(398)]], [4, 6, [to(23)]]]});
def(239, flag('blue'), note('You have turned the Blue Dial.'), ch('Something with black, wet skin comes out of the wall.', ['Wait to see what it is', 30], ['Run back the way you came', 272]));
def(240, ch('A woman with a black and white face beckons by the stone cross.', ['Attack her', 189], ['Talk to her', 347], ['Hold out your Cross to drive her away', 88, 'has:Cross'], ['Ignore her', 283]));
def(241, to(161));
def(242, ch('The password?', ['Crakanat', 209], ['Kragaz', 326], ['Shagrat', 260]));
def(243, ev(1, 'using the DARK VEIL'), fight(foe('Magrand', 5, 6), {win:293}));
def(244, ch('Villagers follow you out of the tavern, then leave you.', ['Visit the village priest', 353], ['Meet Darrow at the blasted oak', 262]));
def(245, ch('A monstrous Demon rises from the earth by your fire.', ['Flee for your life', 46], ['Attack it', 331], ['Use the SENSE DEMON Talent', 222, has('sense')], ['Use the HOLY CIRCLE Talent to protect yourself', 96, has('circle')]));
def(246, to(346));
def(247, ch('An indigo room with two doors.', ['The south door', 300], ['The east door', 316]));
def(248, K('ab248'));
def(249, ch('Hills rise to your right in the pouring rain.', ['Look for the cave on the Parchment', 150, 'f:parch'], ['Go on along the road', 58]));
def(250, note('If in any Attack Round your Attack Strength is 5 or more higher than the Orc’s, you knock him from the cart.'), fight(foe('Orc Driver', 7, 7), {onRound:'knock250', win:294}));
def(251, ch('You finish your drink.', ['Go to your room', 15], ['The ragged old man', 115], ['The quiet youth', 314], ['The woman fighter', 145]));
def(252, end('dead', 'The Death-Stone claims you: you become a servant of the Demons.'));
def(253, ch('The Baleful Eye turns towards you at the top of the tower.', ['Attack it with your sword', 307], ['Set it on fire with the oil from your lantern', 82, 'has:Lantern'], ['Escape down the rope', 224]));
def(254, note('If you wound it in two Attack Rounds in a row, it is destroyed.'), fight(foe('Demonic Servant', 7, 6), {onRound:'twoRow', win:309}));
def(255, ch('The Sorcerer is not sure of you.', ['Show him the woman’s cloak from Dunningham', 137, 'has:Woman’s Cloak'], ['Otherwise', 7]));
def(256, K('knives', {go:256}));
def(257, ch('A leather purse holds 12 Gold Pieces.', ['Take them', [gold(12)]], ['Leave them', []]), note('Diary pages: evil stalks Dunningham, and an army comes from the north.'), ch('The coach.', ['Search the bodies by the coach', 78], ['Head towards Dunningham', 240]));
def(258, end('dead', 'Moon Demons fall on you in the mud.'));
def(259, ch('The path behind you sinks into the mire.', ['Push on deeper into the marsh', 395], ['Head for the causeway to the mill', 335]));
def(260, ch('Wrong password.', ['Try to bribe him', 320, 'gold>=1'], ['Attack him', 106]));
def(261, gold(2), note('Grumont gives you back your 2 Gold Pieces.'), lk(1, 'saving Palinn'), to(317));
def(262, ch('The blacksmith hands you your horse’s reins: leave while you can.', ['Leave', 148], ['Stand and fight them', 390]));
def(263, note('If you ever wound the same Servant in two Attack Rounds in a row, it is destroyed.'), fight([foe('First Demonic Servant', 8, 7), foe('Second Demonic Servant', 7, 7)], {mode:'all', onRound:'twoRow', win:280}));
def(264, st(-6, 'the fall'), to(153));
def(265, ch('A fork by a river; a barge is moored.', ['Pay 2 Gold Pieces and board the barge (Godsfire goes home)', [{t:'pay', n:2}, flag('noHorse'), to(389)], 'gold>=2'], ['Ride over the bridge', 295], ['Take the left-hand road', 71]));
def(266, to(195));
def(267, st(4, 'the floating banquet'), ch('‘Where do you stand in all of this, Demon-Stalker?’', ['Tell him you aid the forces of Evil', 255], ['Tell him you seek to destroy Myurr', 386], ['Try to persuade him he is wrong', 237]));
def(268, st(-2, 'the Abomination’s blow'), ch('The Abomination comes for you.', ['Repel it with your Cross', 375, 'has:Cross'], ['Attack it with your sword', 65], ['Use the DARK VEIL Talent and flee while invisible', 49, has('veil')]));
def(269, to(253));
def(270, ch('The Shape-shifter is dead.', ['Search the other bodies', 78], ['Look into the coach', 257]));
def(271, ev(1, 'using the DARK VEIL'), ch('A floating stone skull searches the cave.', ['Destroy the skull while invisible', 371], ['Slip away to the road leading north', 58]));
def(272, ch('Steps lead up to a wooden hatch; the corridor narrows ahead.', ['Climb up', 364], ['Go on down the narrow corridor', 207, '!seen:207']));
def(273, evT(2, 0, 89, 163, 'Myurr’s gaze: roll two dice against your EVIL'));
def(274, ch('A caged wagon of captives passes below.', ['Jump down and attack the Orc driver', 250], ['Jump on to the back and try to free the captives', 354], ['Stay hidden and go on to Dunningham', 240]));
def(275, flag('noHorse'), {t:'stD', d:'1d6', q:'Roll one die for the force-wall', why:'the force-wall'}, to(153));
def(276, to(313));
def(277, item('Parchment'), flag('parch'), note('The Parchment marks a cave east of the road to Weddonbridge: the guide offers it on that road.'), to(148));
def(278, end('dead', 'Myurr sees through the veil and draws you to him.'));
def(279, K('door', {at:279}));
def(280, ch('The captives cannot leave until the building is destroyed.', ['Climb the steps', 364], ['Go on along the wide corridor', 101, '!seen:101']));
def(281, LK(121, 5, 'The crimson beams blaze: Test your Luck'));
def(282, ch('The Ghost calls your name.', ['Stop and wait', 44], ['Run away', 83]));
def(283, ch('Gerard warns you of the Baleful Eye and points west to the pool.', ['Seek the pool', 119], ['Deal with the Eye first: head down the street', 302], ['Deal with the Eye first: clamber over the ruins', 183]));
def(284, st(-5, 'Myurr’s kick'), flag('d284'), to(398));
def(285, lk(2, 'great heroism'), sk(1, 'great heroism'), to(24));
def(286, K('trap286'));
def(287, K('words287'));
def(288, ch('Your room at the Citadel; three doors.', ['The door with the sword', 267], ['The door with the clock', 18], ['The door with the tower', 37]));
def(289, ch('Hannan tells you to visit the priest.', ['Visit the priest now', 353], ['Go into the tavern first', 378]));
def(290, ch('A storeroom.', ['Look in the barrels', 203], ['Search the clothing', 128], ['Climb the ladder', 157]));
def(291, to(130));
def(292, ch('Three closed doors.', ['The door with the clattering behind it', 392], ['The door with swishing sounds', 308], ['The silent door', 68]));
def(293, K('mill293'), to(11));
def(294, to(240));
def(295, ch('A plague barricade blocks the road to Astonbury.', ['Head back south', 333], ['Refuse and ride through the barrier', 91], ['Pretend to leave, then sneak round through the woods', 127]));
def(296, to(231));
def(297, to(348));
def(298, fight(foe('Spirit Demon', 8, 8), {win:310}));
def(299, ch('You rebound on to the wharf.', ['Attack the tentacles', 62], ['Run away', 291]));
def(300, ch('A white room with two doors.', ['The north door', 247], ['The east door', 47]));
def(301, lk(1, 'sparing Kremper'), to(76));
def(302, K('eye', {max:3, hit:369, miss:313}));
def(303, ch('Calbert is destroyed. Where now?', ['Weddonbridge', 249], ['Colton-on-the-Marsh', 72], ['Astonbury', 136]));
def(304, K('sludge304'));
def(305, {t:'stD', d:'1d6', q:'Roll one die for the worm’s bites', why:'the worm’s teeth'}, ch('Your sword does nothing to the mouth.', ['Throw your Cross into it', 27, 'has:Cross'], ['Throw a vial of Holy Water into it', 164, 'n:hw>=1'], ['Leave it and face the Death-Stone', 191]));
def(306, ch('The roadside cross.', ['Use the MEDITATION Talent', 25, has('med')], ['Pray without it', 75]));
def(307, note('At the end of each Attack Round, roll one die: on a 6 the tentacles pull you into the Eye’s gaze and you die.'), fight(foe('Tentacles', 7, 10), {postRound:'eye307', win:[flag('eyeFire'), note('The Eye bursts into flames and the tower burns.'), to(224)]}));
def(308, ch('Knives float round a suit of glowing armor.', ['Enter the room', 256], ['Explore further', 199]));
def(309, ch('Three dials lettered in Demonic script.', ['Use the SPEAK DEMON Talent', 377, has('speak')], ['Do without it', 93]));
def(310, to(142));
def(311, ch('The Orc whips out a long knife.', ['Roll backwards off the cart', 357], ['Draw your sword to deflect the blow', 22]));
def(312, LK(159, 38, 'A Moon Demon clings to your back: Test your Luck'));
def(313, ch('‘Hey, Yooman. What’s the password?’', ['Give him a password', 242], ['Try to bribe him', 320, 'gold>=1'], ['Fight him', 106]));
def(314, ch('The youth searches for his lost brother.', ['Go up to your room', 15], ['Talk with the old beggar', 115], ['Sit with the woman fighter', 145]));
def(315, flag('green'), note('You have turned the Green Dial.'), ch('A nightmarish thing oozes from the wall.', ['Wait to see what it does', 30], ['Run back the way you came', 272]));
def(316, ch('A violet room with three doors.', ['The north door', 177], ['The east door', 152], ['The west door', 68]));
def(317, ch('Venghul offers to read your future in her Cards of Divination.', ['Accept', 236], ['Decline and go to bed', 381]));
def(318, st(4, 'healing your companions'), to(102));
def(319, st(-3, 'flying splinters'), to(298));
def(320, {t:'num', q:'How many Gold Pieces will you offer him?', k:'offer', min:1, max:99, btn:'Offer them', simAns:5}, K('offer320'));
def(321, st(4, 'a sumptuous meal'), ch('Will you help the people of Colton against Magrand?', ['Volunteer: you are given a sword if you need one and taken to the causeway', [K('newSword'), to(335)]], ['Take the northerly road out of the village', 225]));
def(322, to(171));
def(323, ch('A Death-Stone powers the building; captives walk into a worm-furnace.', ['Destroy the worm-furnace', 352], ['Ignore the prisoners and deal with the Death-Stone', 191]));
def(324, to(240));
def(325, end('dead', 'The Moon Demons tear you apart in your trance.'));
def(326, ch('The Orc tries to remember the night password.', ['Try to bribe him', 320, 'gold>=1'], ['Attack him', 106]));
def(327, LK(205, 16, 'The scarecrow Black Jack: Test your Luck'));
def(328, K('z328'));
def(329, fight(foe('Horned Skeleton', 8, 14), {win:226}));
def(330, LK(113, 140, 'Hide in the ditch: Test your Luck'));
def(331, fight(foe('Great Demon', 11, 18), {win:98}));
def(332, st(-2, 'the steaming liquid'), to(263));
def(333, to(71));
def(334, ch('‘Who is you?’', ['Talk to him', 114], ['Attack him', 179], ['Kick over the table', 269]));
def(335, ch('Two Zombies stumble into your path on the causeway.', ['Use the BANISH UNDEAD Talent', 87, has('banish')], ['Throw a vial of Holy Water over the first, and fight the second', [hwUse(1), note('The Holy Water destroys the First Zombie.'), fight(foe('Second Zombie', 6, 7), {win:196})], 'n:hw>=1'], ['Fight both at once', fight([foe('First Zombie', 7, 8), foe('Second Zombie', 6, 7)], {mode:'all', win:196})]));
def(336, K('strip336'), to(195));
def(337, fight(foe('Calbert', 8, 10), {win:303}));
def(338, ch('Romond asks you to help them survive the night.', ['Stay and help the villagers', 286], ['Leave by the back door to search for your parents', 258]));
def(339, LK(125, 55, 'The bridge collapses: Test your Luck'));
def(340, K('roll340'));
def(341, ev(2, 'fighting your childhood friends'), to(148));
def(342, ch('The overturned coach.', ['Look inside the coach', 376], ['Inspect the bodies', 322]));
def(343, end('dead', 'You are caught for ever in a replay of your brother’s death.'));
def(344, ch('A brown pond with sludge floating on it.', ['Wade into the pond', 99], ['Go to the Temple', 380], ['Go to the Courthouse', 66]));
def(345, ch('A scream from the next room.', ['Wait for Sharleena to return', 319], ['Rush in', 298]));
def(346, ch('Pinned to a living wall in the dungeon; one hand is free.', ['Use the DARK VEIL Talent', 149, has('veil')], ['Use the MEDITATION Talent', 133, has('med')], ['Bite one of the tendrils', 332], ['Press your Cross against the wall', 80, 'has:Cross']));
def(347, note('She serves the Trickster: her advice holds both truth and lies.'), {t:'roll', d:'1d6', q:'Roll one die to see what she tells you', tbl:[[1, 3, [to(74)]], [4, 6, [to(34)]]]});
def(348, item('Demon-Slaying Sword'), note('The sword of Demon-Slaying: in any fight against Demons it adds 4 to your Skill, even above 12.'), ch('The Sorcerer offers to teleport you to Myurr’s tower.', ['Accept', 98], ['Find your own way', 245]));
def(349, ch('A hole high in the rear wall, above a heap of bricks.', ['Go back and use the wooden door', 173], ['Climb the heap of broken stones', LK(28, 39, 'Climb the bricks: Test your Luck')]));
def(350, ev(1, 'slaying Kremper'), to(76));
def(351, ch('You are very hungry.', ['Eat a meal', [prov(-1), st(4, 'a meal')], 'prov>=1'], ['Go without', [st(-2, 'hunger')]]), ch('A sound like giant wings beyond the ridge.', ['Stand and wait for it, sword drawn', 140], ['Get off the road and hide', 330]));
def(352, note('If you wound it in two Attack Rounds in a row, it is destroyed.'), fight(foe('Demonic Servant', 6, 7), {onRound:'twoRow', win:233}));
def(353, ch('Anson the priest: your parents’ grave holds Demons.', ['Open your parents’ grave', 85], ['Use the SENSE DEMON Talent', 181, has('sense')], ['Leave the village to search elsewhere', 45]));
def(354, LK(147, 250, 'The wagon jolts: Test your Luck'));
def(355, st(-3, 'the burning dagger'), sk(-1, 'the pain'), flag('d355'), to(398));
def(356, ch('The worm-furnace.', ['Attack it with your sword', 305], ['Throw your Cross into it', 27, 'has:Cross'], ['Throw a vial of Holy Water into it', 164, 'n:hw>=1']));
def(357, to(153));
def(358, ch('A pool and a black-and-white statue holding balanced scales; footsteps approach.', ['Wade into the pool', 53], ['Tip the scales to the left', 29], ['Tip the scales to the right', 397]));
def(359, fight(foe('Moon Demon', 7, 6), {win:212}));
def(360, end('dead', 'The tentacles drag you under the water.'));
def(361, evT(1, 0, 13, 321, 'The spiritual debate: roll one die against your EVIL'));
def(362, LK(178, 132, 'The Skeleton riders search for your trail: Test your Luck'));
def(363, ch('A spiral staircase leads up.', ['Climb the stairs', 56], ['Go back through the door', 68]));
def(364, ch('Three Demonic Servants guard the sunlit exit.', ['Open the closed door on your right', 323], ['Attack the guards', 116]));
def(365, K('door', {at:365}));
def(366, end('dead', 'The Demon-Plague kills you.'));
def(367, to(179));
def(368, ch('Peasants with a wounded woman in their wagon.', ['Use the HEAL Talent', 33, has('heal')], ['Ride on north', 142]));
def(369, K('seize369'), st(-2, 'the Orc’s blow'), LK(290, LK(290, 138, 'Unlucky: Test your Luck again'), 'Work at your bonds: Test your Luck'));
def(370, LK(299, 360, 'Jump for the barge: Test your Luck'));
def(371, K('talGain'), to(58));
def(372, fight(foe('Magrand', 6, 6), {win:293}));
def(373, ch('A hunchbacked Orc slips into the back room with Kremper.', ['Follow them', 393], ['Stay and finish your drink', 251]));
def(374, ev(2, 'fleeing the Land-Blight'), ch('An abandoned raft on a stream.', ['Take the raft downriver to Stanford', 223], ['Keep on the north road', 229]));
def(375, drop('Cross'), ch('The Abomination crushes your Cross.', ['Use the DARK VEIL Talent and flee', 49, has('veil')], ['Stand and fight', 65]));
def(376, to(171));
def(377, ch('Red: FEED. Blue: DRAIN. Green: ADDITIVE.', ['Turn the Red Dial', 213], ['Turn the Blue Dial', 239], ['Turn the Green Dial', 315], ['Touch none of them and leave the way you came', 272]));
def(378, ch('The tavern falls silent; Darrow looks at you.', ['Talk to Darrow', 244], ['Buy a drink and ask Harak', 67], ['Leave and visit the priest', 353]));
def(379, ch('A bright yellow room with three doors.', ['The south door', 47], ['The east door', 124], ['The west door', 152]));
def(380, ch('Demonic script over the Temple doorway.', ['Use the SPEAK DEMON Talent', 146, has('speak')], ['Enter the Temple', 216], ['Go to the pond', 344], ['Go to the Courthouse', 66]));
def(381, ch('Tentacles rise between you and the barge at Axmoor’s wharf.', ['Race towards the centre of the village', 291], ['Stand and fight the tentacles', 62], ['Jump between them back on to the barge', 370]));
def(382, ch('Angry villagers surround you.', ['Wait and try to clear up the misunderstanding', 60], ['Retreat across a marsh trail', 259]));
def(383, to(161));
def(384, end('dead', 'You die of your wounds, but Myurr is banished and your parents are free.'));
def(385, ch('A corridor below the hatch.', ['Go left (wide and well-lit)', 101], ['Go right (dark and cramped)', 207]));
def(386, K('maze386'));
def(387, ev(1, 'speaking the Demonic words'), fight(foe('Moon Demon Mage', 6, 9), {win:144}));
def(388, ch('Kremper begs for his life and tells you of Magrand.', ['Spare him', 301], ['Put an end to him', 350]));
def(389, ch('Palinn falls overboard into the river.', ['Watch from the barge', 17], ['Throw him the mooring rope', 92], ['Dive in and haul him out', 160]));
def(390, fight([foe('First Angry Villager', 5, 5), foe('Second Angry Villager', 6, 5)], {mode:'all', rounds:1, after:341, win:341}));
def(391, ch('Torchlight and chanting in a clearing.', ['Stop and investigate', 198], ['Camp elsewhere and go on to Stanford', 24]));
def(392, ch('A Demonic Pandemonium plays a funeral march.', ['Stay and listen', 14], ['Inspect the instrument', 120], ['Leave the room', 199]));
def(393, ch('The Orc has vanished from the back room.', ['Go up to your room', 15], ['The ragged old man', 115], ['The quiet youth', 314], ['The woman fighter', 145]));
def(394, ch('Something rustles inside the house.', ['Use the SENSE DEMON Talent', 90, has('sense')], ['Go in without it', 139]));
def(395, end('dead', 'The marsh sucks you down.'));
def(396, K('door', {at:396}));
def(397, {t:'restore', a:['st']}, to(245));
def(398, K('my398'));
def(399, to(9));
def(400, end('win', 'Myurr is banished, and your parents are free.'));
const PG0 = 17, PGN = 126;
const PG = [0, 17, 17, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 34, 35, 36, 36, 36, 37, 37, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 40, 40, 40, 40, 40, 40, 40, 41, 41, 41, 42, 42, 43, 43, 43, 44, 44, 44, 44, 45, 45, 45, 45, 45, 45, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 48, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 56, 56, 57, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 65, 65, 65, 65, 65, 66, 66, 66, 66, 66, 66, 66, 67, 68, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 74, 74, 74, 74, 74, 75, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 78, 79, 79, 80, 80, 80, 80, 81, 81, 81, 81, 81, 82, 82, 82, 83, 83, 84, 84, 84, 84, 85, 85, 85, 86, 86, 86, 86, 87, 88, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 92, 92, 93, 93, 93, 94, 94, 94, 95, 95, 95, 96, 96, 97, 97, 97, 97, 97, 98, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 101, 101, 101, 102, 102, 102, 102, 102, 102, 102, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 105, 105, 106, 107, 107, 107, 108, 108, 108, 108, 108, 108, 109, 109, 109, 110, 111, 111, 111, 111, 112, 112, 112, 112, 112, 113, 113, 113, 113, 114, 114, 114, 115, 115, 115, 115, 115, 116, 116, 116, 116, 116, 117, 117, 117, 118, 118, 118, 118, 119, 119, 119, 119, 120, 121, 121, 121, 122, 122, 122, 123, 123, 123, 123, 123, 124, 125, 126];
const PE = {};
const RULINGS = [
  ['Talents', 'Before you set out, choose three of the seven Talents. Where the book asks whether you have a Talent, the guide offers it only if you do; you may always choose not to use one.'],
  ['EVIL', 'You start with 0 EVIL. The guide keeps your score and rolls against it where the book tells you to.'],
  ['Your equipment', 'Nightbane, your sword; no armor; 10 Gold Pieces; Provisions for 5 meals; a silver Cross; three vials of Holy Water.'],
  ['Eating and potions', 'Out of a fight you may eat a meal (up to 4 Stamina) or drink the Potion of Destiny whenever you like: they are offered among your choices. The Potion of Heroism is offered at the start of a fight.'],
  ['Numbers the book hides', 'Where the book tells you to turn to a paragraph you noted (the cave on the Parchment), the guide offers it in the place it applies once you have what it needs.']
];
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const TL = Object.keys(TN);
const TD = {tBanish:'repel or destroy some Undead', tVeil:'become unseen for a short while (each use adds EVIL)', tHeal:'heal wounds and illness in others', tCircle:'draw a circle most Demons cannot enter', tMed:'commune with your gods in a calm place', tSense:'feel when certain Demons are near', tSpeak:'understand the Demon tongue'};
const DEMON = /Demon|Myurr|Servant|Shape-shifter/;
const SWORD = n => ({n:n || 'Sword', atk:0, dmg:2, sword:true, edge:true});
const MAZE = {386:[['Circle', 365], ['Heptagon', 166], ['Hexagon', 341], ['Pentagon', 118], ['Square', 58], ['Triangle', 312]],
  365:[['Circle', 50], ['Heptagon', 15], ['Hexagon', 196], ['Pentagon', 39], ['Square', 11], ['Triangle', 167]],
  167:[['Circle', 389], ['Heptagon', 333], ['Hexagon', 26], ['Pentagon', 330], ['Square', 201], ['Triangle', 158]],
  201:[['Circle', 116], ['Heptagon', 385], ['Hexagon', 223], ['Pentagon', 396], ['Square', 179], ['Triangle', 187]],
  396:[['Circle', 193], ['Heptagon', 211], ['Hexagon', 279], ['Pentagon', 342], ['Square', 229], ['Triangle', 302]],
  279:[['Circle', 242], ['Heptagon', 79], ['Hexagon', 18], ['Pentagon', 37], ['Square', 56], ['Triangle', 327]]};
const RIGHT = new Set([365, 167, 201, 396, 279, 79]);
const OBJ = [['the candles', 111, 'd111'], ['the chalice', 284, 'd284'], ['the crystal ball', 77, 'd77'], ['the dagger', 355, 'd355'], ['the book', 210, 'd210'], ['the pyramid of bones', 273, '']];
const FARM = ['You', 'Your Cross', 'Tom', 'Gertrude', 'Kate'];
const ZOMB = [['First Zombie', 6, 6], ['Second Zombie', 7, 5], ['Third Zombie', 5, 7]];
const fnx = {
  evil(c, s, h){ const F = F0(c); F.evil = num(F.evil) + num(s.n); h.say(c, `EVIL +${s.n}${s.why ? ' (' + s.why + ')' : ''}: now ${F.evil}.`); return []; },
  hw(c, s, h){ const F = F0(c), b = num(F.hw); F.hw = Math.max(0, b + num(s.n)); if(F.hw < b) h.say(c, `You use ${b - F.hw} vial${b - F.hw === 1 ? '' : 's'} of Holy Water (${F.hw} left).`); return []; },
  evT(c, s, h){ const F = F0(c), r = h.roll(s.d), t = r.reduce((a, b) => a + b, 0) + num(s.add), e = num(F.evil), ok = t <= e; h.rec(s.q || 'Roll against your EVIL', r, 6, num(s.add), ok ? 'not over your EVIL' : 'over your EVIL'); h.say(c, `You roll ${t} against your EVIL of ${e}.`); return [to(ok ? s.y : s.n)]; },
  talPick(c){ const F = F0(c), have = TL.filter(k => F[k]); if(have.length >= 3) return [note('Your Talents: ' + have.map(k => TN[k]).join(', ') + '.')];
    return [ch(`Choose your Talents (${have.length + 1} of 3)`, ...TL.filter(k => !F[k]).map(k => [`${TN[k]}: ${TD[k]}`, [flag(k), fn('talPick')]]))]; },
  talGain(c){ const F = F0(c), L = TL.filter(k => !F[k]); if(!L.length) return [note('You already have every Talent.')]; return [ch('You gain one extra Talent of your choice.', ...L.map(k => [TN[k], [flag(k), note(`You now have the ${TN[k]} Talent.`)]]))]; },
  loseTal(c){ const F = F0(c), L = TL.filter(k => F[k]); if(!L.length) return []; return [ch('Cross one Talent of your choice off your Adventure Sheet.', ...L.map(k => [TN[k], [unflag(k), note(`You can no longer use ${TN[k]}.`)]]))]; },
  lose9(c, s, h){ const F = F0(c); if(c.sorW){ c.sorW = null; F.sk9 = 1; h.chg(c, 'sk', -1, {why:'no sword'}); } c.gold = 0; h.say(c, 'Your sword and all your gold are gone: Skill −1 until you find another weapon.'); return []; },
  newSword(c, s, h){ const F = F0(c); if(!c.sorW){ c.sorW = SWORD('Sword'); h.say(c, 'You are given a new sword.'); if(F.sk9){ delete F.sk9; h.chg(c, 'sk', 1, {why:'a sword again'}); } } return []; },
  mill293(c, s, h){ h.addItem(c, 'Potion of Destiny'); h.say(c, 'Potion of Destiny: drink it at any time except in a battle to restore 4 Luck.'); fnx.newSword(c, s, h); c.gold = num(c.gold) + 5; h.say(c, `+5 Gold Pieces. Gold ${c.gold}.`); return []; },
  drop106(c, s, h){ if(h.rul(c, 'r106') !== 'b' || !c.sorW) return []; c.sorW = null; h.say(c, 'Your sword is lost: −1 in battle until you find another weapon.'); return []; },
  belong46(c, s, h){ if(h.rul(c, 'r46') !== 'b') return []; const F = F0(c); c.inv = []; c.prov = 0; F.hw = 0; h.say(c, 'You leave your backpack and all it holds by the fire.'); return []; },
  seize369(c, s, h){ const F = F0(c); const b = h.rul(c, 'r369') === 'b'; c.inv = []; c.sorW = null; if(!b){ c.gold = 0; c.prov = 0; F.hw = 0; } h.say(c, b ? 'The Orc takes your sword and every item you carry.' : 'The Orc takes all your equipment: sword, gold, Provisions, Holy Water and every item.'); h.say(c, 'In any battle, −1 to your Skill until you find a new weapon.'); return []; },
  strip336(c, s, h){ const F = F0(c); h.dropItem(c, 'Cross'); h.dropItem(c, 'Demon-Slaying Sword'); if(num(F.hw)) h.say(c, 'Your Holy Water is torn away.'); F.hw = 0; if(num(c.prov)) h.say(c, 'Your Provisions are snatched away.'); c.prov = 0; return []; },
  hw50(c){ const F = F0(c); if(num(F.hw) > 0) return [hwUse(1), SKT(359, 50, 'Throw another vial: two dice against your Skill')]; return [note('You have no Holy Water left.'), to(70)]; },
  trap286(c){ const F = F0(c), o = [];
    if(hasI(c, 'Holy Amulet')) o.push(['Place the Holy Amulet here', [drop('Holy Amulet'), to(359)]]);
    if(num(F.hw) > 0) o.push(['Throw a vial of Holy Water in front of the trapdoor', [hwUse(1), SKT(359, 50, 'The vial: two dice against your Skill')]]);
    if(!o.length) o.push(['You have neither the Amulet nor any Holy Water', [to(70)]]);
    return [ch('You must seal the trapdoor with a magical barrier.', ...o)]; },
  fail164(c){ const F = F0(c); return [ch('The Holy Water has no effect.', ['Throw in another vial', 164, 'n:hw>=1'], ['Attack the mouth with your sword', 305], ['Throw your Cross into it', 27, 'has:Cross'], ['Leave it and face the Death-Stone', 191])]; },
  words59(c){ const F = F0(c), n = num(F.hw); return n > 0 ? [{t:'num', q:`How many of your ${n} vials of Holy Water will you use? (1 point each)`, k:'v59', min:0, max:n, btn:'Use them', simAns:n}, fn('w59b')] : [fn('w59b')]; },
  w59b(c, s, h){ const F = F0(c), v = Math.min(num(F.v59), num(F.hw)); delete F.v59; F.hw = num(F.hw) - v; const P = [];
    if(hasI(c, 'Cross')) P.push(['a Cross', 1]); if(v) P.push([`${v} vial${v === 1 ? '' : 's'} of Holy Water`, v]); if(F.tSpeak) P.push(['SPEAK DEMON', 1]); if(F.tCircle) P.push(['HOLY CIRCLE', 2]);
    if(F.mouth) P.push(['sealing the worm-mouth', 2]); if(F.red) P.push(['the Red Dial', 4]); if(F.blue) P.push(['the Blue Dial', 2]); if(F.green) P.push(['the Green Dial', 1]);
    F.pts59 = P.reduce((a, x) => a + x[1], 0); h.say(c, `Your points: ${P.length ? P.map(x => `${x[0]} ${x[1]}`).join(', ') : 'none'}. Total ${F.pts59}.`); return [fn('w59r')]; },
  w59r(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], ok = t <= num(F.pts59); h.rec('The Seven Words: two dice against your points', r, 6, 0, ok ? 'not over your points' : 'over your points'); h.say(c, `You roll ${t} against ${num(F.pts59)} points.`); return [to(ok ? 287 : 52)]; },
  words287(c){ const F = F0(c); return [sk(1, 'the Seven Words', {init:true}), lk(2, 'the Seven Words', {init:true})].concat(F.tCircle ? [note('Your HOLY CIRCLE Talent spares you the taint.')] : [ev(1, 'touching the ancient dark gods')]).concat([ch('A raft floats on a stream two miles north.', ['Take the raft downriver towards Stanford', 223], ['Follow the road north', 229])]); },
  blast163(c){ if(hasI(c, 'Demon-Slaying Sword') || hasI(c, 'Branner’s Ring')) return [note(hasI(c, 'Demon-Slaying Sword') ? 'The Demon-Slaying sword protects you.' : 'Branner’s Ring protects you.'), to(400)]; return [fn('blast163r')]; },
  blast163r(c, s, h){ const r = h.roll(2), t = r[0] + r[1]; h.rec('The blast: two dice from your Stamina', r, 6, 0); c.st = num(c.st) - t; h.say(c, `The blast costs you ${t} Stamina.`); if(num(c.st) <= 0){ c.st = 0; return [to(384)]; } h.say(c, `Stamina ${c.st}.`); return [to(400)]; },
  sludge304(c){ return [st(-2, 'the black sludge'), sk(-1, 'the black sludge'), LK(372, [fn('sludge304')], 'Test your Luck')]; },
  skull208(c){ return [LK(371, [st(-3, 'the eye beams'), ch('The skull blasts you.', ['Test your Luck again', [fn('skull208')]], ['Run from the cave to the northerly road', 58])], 'Fight the flying skull: Test your Luck')]; },
  knives(c, s){ const F = F0(c); F.kDest = s.go || s.to; return [{t:'roll', d:'1d6', k:'kN', q:'Roll one die: how many knives attack you', tbl:[[1, 6, [fn('knife')]]]}]; },
  knife(c, s, h){ const F = F0(c); if(num(F.kN) <= 0){ const d = F.kDest; delete F.kDest; return num(d) === 256 ? [ch('The knives are spent.', ['Rush over to the armor', 109], ['Leave the room', 169])] : [to(d)]; } return [fn('knifeR')]; },
  knifeR(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec(`A knife: two dice against your Skill (${F.kN} left)`, r, 6, 0, ok ? 'deflected' : 'hit'); F.kN = num(F.kN) - 1; if(!ok){ if(h.hurt(c, 2, 'a knife')) return 'stop'; } else h.say(c, `You deflect the knife (${t}).`); return [fn('knife')]; },
  eye(c, s){ const F = F0(c); F.eyeMax = s.max; F.eyeHit = s.hit; F.eyeMiss = s.miss; F.eyeK = 0; return [ch(`The Baleful Eye’s gaze sweeps towards you. Choose a number from 1 to 6; you then roll one die up to ${s.max} times.`, ...[1, 2, 3, 4, 5, 6].map(n => [String(n), [flag('eyeN', n), fn('eyeR')]]))]; },
  eyeR(c, s, h){ const F = F0(c), r = h.roll(1), n = num(F.eyeN); F.eyeK = num(F.eyeK) + 1; h.rec(`The Eye: roll ${F.eyeK} of ${F.eyeMax} (you chose ${n})`, r, 6, 0, r[0] === n ? 'the Eye sees you' : 'missed'); if(r[0] === n) return [to(F.eyeHit)]; if(F.eyeK >= num(F.eyeMax)){ h.say(c, 'The Eye’s gaze passes you by.'); return [to(F.eyeMiss)]; } return [fn('eyeR')]; },
  coins194(c, s, h){ const F = F0(c), n = Math.min(num(F.coins), num(c.gold)); c.gold = num(c.gold) - n; F.thrown = n; delete F.coins; h.say(c, `You throw ${n} Gold Piece${n === 1 ? '' : 's'}. Gold ${c.gold}.`); return [to(340)]; },
  roll340(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], ok = t <= num(F.thrown); h.rec('Two dice against the coins you threw', r, 6, 0, ok ? 'they scramble for the gold' : 'not enough'); return [to(ok ? 276 : 296)]; },
  offer320(c, s, h){ const F = F0(c); F.offer = Math.min(num(F.offer), num(c.gold)); h.say(c, `You offer ${F.offer} Gold Piece${F.offer === 1 ? '' : 's'}.`); return [to(84)]; },
  bribe84(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], n = num(F.offer), ok = t <= n; h.rec('Two dice against the Gold Pieces you offered', r, 6, 0, ok ? 'he takes the bribe' : 'he refuses'); if(ok){ c.gold = Math.max(0, num(c.gold) - n); h.say(c, `He takes your ${n} Gold Pieces. Gold ${c.gold}.`); } return [to(ok ? 209 : 106)]; },
  farm156(c){ const F = F0(c); F.fp = {}; return [fn('farmPos', {i:0})]; },
  farmPos(c, s){ const F = F0(c), used = Object.values(F.fp || {}), i = num(s.i); if(i >= FARM.length) return [note(`Entrances: ${FARM.map((w, j) => `${w} ${F.fp[j]}`).join(', ')}; entrance ${[1, 2, 3, 4, 5, 6].find(n => !used.includes(n))} is unguarded.`), fn('farmRoll')];
    return [ch(`Which entrance will ${i === 0 ? 'you guard' : i === 1 ? 'your Cross hang over' : FARM[i] + ' guard'}?`, ...[1, 2, 3, 4, 5, 6].filter(n => !used.includes(n)).map(n => [`Entrance ${n}`, [fn('farmSet', {i, n})]]))]; },
  farmSet(c, s){ const F = F0(c); F.fp[s.i] = s.n; return [fn('farmPos', {i:num(s.i) + 1})]; },
  farmRoll(c, s, h){ const F = F0(c), r = h.roll(8), at = n => r.filter(x => x === n).length; h.rec('Eight Skeletons: one die each for the entrance it attacks', r, 6, 0);
    const p = F.fp, you = at(p[0]), inn = Math.max(0, at(p[2]) - 1) + Math.max(0, at(p[3]) - 2) + Math.max(0, at(p[4]) - 1) + at([1, 2, 3, 4, 5, 6].find(n => !Object.values(p).includes(n)));
    F.ent156 = inn; h.say(c, `${at(p[1])} pass under your Cross and are destroyed. ${you} come at you. ${inn} get into the farmhouse.`);
    const next = inn > 0 ? 193 : 129;
    if(!you) return [to(next)];
    return [fight(Array.from({length:you}, (_, k) => foe(`Skeleton ${k + 1}`, 7, 6)), {skMod:1, win:next})]; },
  sk117(c){ return [{t:'roll', d:'1d6', k:'ban117', q:'BANISH UNDEAD: one die for the Skeletons you destroy', tbl:[[1, 6, [fn('sk117b')]]]}]; },
  sk117b(c, s, h){ const F = F0(c), n = Math.max(0, num(F.ent156) - num(F.ban117)); h.say(c, n ? `${n} Skeleton${n === 1 ? '' : 's'} remain.` : 'You destroy them all.'); return n ? [fight(Array.from({length:n}, (_, k) => foe(`Skeleton ${k + 1}`, 7, 6)), {mode:'all', win:129})] : [to(129)]; },
  sk211(c){ const F = F0(c), n = Math.max(1, num(F.ent156)); return [fight(Array.from({length:n}, (_, k) => foe(`Skeleton ${k + 1}`, 7, 6)), {mode:'all', win:129})]; },
  z204(c){ return [{t:'roll', d:'1d6', k:'z204', q:'BANISH UNDEAD: one die for the Zombies that succumb', tbl:[[1, 2, [fn('z204b')]], [3, 6, [note('All three Zombies are banished.'), to(182)]]]}]; },
  z204b(c, s, h){ const F = F0(c); F.zDone = num(F.z204); h.say(c, `${F.zDone} Zombie${F.zDone === 1 ? '' : 's'} succumb.`); return [to(328)]; },
  z328(c){ const F = F0(c), d = num(F.zDone); delete F.zDone; F.zL = d === 1 ? [2, 1] : d === 2 ? [2] : [0, 1, 2]; F.zDmg = [0, 0, 0];
    const n = num(F.hw); return n > 0 ? [{t:'num', q:`Throw vials of Holy Water first: how many of your ${n}?`, k:'v328', min:0, max:n, btn:'Throw them', simAns:Math.min(n, 2)}, fn('z328b')] : [fn('z328f')]; },
  z328b(c, s, h){ const F = F0(c), v = Math.min(num(F.v328), num(F.hw)); delete F.v328; if(!v) return [fn('z328f')]; F.hw = num(F.hw) - v; F.zV = v; h.say(c, `You throw ${v} vial${v === 1 ? '' : 's'} (${F.hw} left).`); return [fn('z328r')]; },
  z328r(c, s, h){ const F = F0(c), r = h.roll(F.zV), t = r.reduce((a, b) => a + b, 0); h.rec('The Holy Water: one die per vial', r, 6, 0); F.zLeft = t; h.say(c, `${t} Stamina to divide among the Zombies as you like.`); return [fn('zA', {i:0})]; },
  zA(c, s){ const F = F0(c), i = num(s.i), L = F.zL; if(i >= L.length || num(F.zLeft) <= 0) return [fn('z328f')]; const z = ZOMB[L[i]];
    if(i === L.length - 1){ F.zDmg[L[i]] += num(F.zLeft); F.zLeft = 0; return [fn('z328f')]; }
    return [{t:'num', q:`How much of the ${F.zLeft} goes to the ${z[0]} (Stamina ${z[2]})?`, k:'zv', min:0, max:F.zLeft, btn:'Give it', simAns:Math.min(z[2], num(F.zLeft))}, fn('zB', {i})]; },
  zB(c, s){ const F = F0(c), i = num(s.i), v = Math.min(num(F.zv), num(F.zLeft)); delete F.zv; F.zDmg[F.zL[i]] += v; F.zLeft = num(F.zLeft) - v; return [fn('zA', {i:i + 1})]; },
  z328f(c, s, h){ const F = F0(c), L = F.zL.filter(k => ZOMB[k][2] - F.zDmg[k] > 0), dead = F.zL.filter(k => ZOMB[k][2] - F.zDmg[k] <= 0);
    if(dead.length) h.say(c, `${dead.map(k => ZOMB[k][0]).join(' and ')} ${dead.length === 1 ? 'is' : 'are'} destroyed by the Holy Water.`);
    const foes = L.map(k => foe(ZOMB[k][0], ZOMB[k][1], ZOMB[k][2] - F.zDmg[k])); delete F.zL; delete F.zDmg; delete F.zLeft; delete F.zV;
    return foes.length ? [fight(foes, {win:182})] : [to(182)]; },
  abSave(c){ const F = F0(c); F.abSt = Math.max(1, num(F._foeSt) || 13); return []; },
  ab248(c){ const F = F0(c), n = num(F.abSt) || 13; return [note(`The Abomination keeps its Stamina of ${n}. If its Attack Strength is ever 5 or more higher than yours, it drags you to its jaws.`), fight(foe('Abomination', 10, n), {onRound:'ab54', win:285})]; },
  ab54(c, st, f){ const a = f.as; if(!a || a.rnd !== f.rnd || f._t54 === f.rnd) return; f._t54 = f.rnd; const t = Object.values(a.them)[0]; if(num(t) - num(a.you) >= 5) return [to(54)]; },
  knock250(c, st, f, H){ const a = f.as; if(!a || a.rnd !== f.rnd || f._t250 === f.rnd) return; f._t250 = f.rnd; const t = Object.values(a.them)[0]; if(num(a.you) - num(t) >= 5){ H.say(c, 'You knock the Orc from the cart.'); return [to(294)]; } },
  twoRow(c, st, f, H){ if(f._tr === f.rnd) return; f._tr = f.rnd; const L = f.last, id = L && L.t === 'hit' ? L.id : null;
    if(id != null && f._ph === id && f._phr === f.rnd - 1){ const x = f.foes.find(y => y.id === id); if(x && x.st > 0){ x.st = 0; H.say(c, `Two wounds in a row: ${x.n} is destroyed.`); } f._ph = null; }
    else { f._ph = id; f._phr = f.rnd; } },
  eye307(c, st, f, r, H){ if(!f.foes.some(x => x.st > 0)) return null; if(!r) return {label:'Roll one die: on a 6 the tentacles drag you into the Eye’s gaze', n:1}; if(r[0] === 6) return {end:[end('dead', 'The tentacles pull you into the Eye’s gaze.')]}; H.say(c, 'The tentacles do not get a grip on you.'); return null; },
  maze386(c, s, h){ const F = F0(c); F.m386 = num(F.m386) + 1; const lim = h.rul(c, 'r386') === 'b' ? 4 : 3; if(F.m386 >= lim) return [end('dead', 'You are trapped in the Sorcerer’s prison for all eternity.')];
    if(F.m386 > 1) h.say(c, `Back in the Sorcerer’s prison: attempt ${F.m386} of ${lim - 1}.`); return [fn('door', {at:386})]; },
  door(c, s){ const at = num(s.at), O = MAZE[at]; return [ch(at === 386 ? 'Six portals float round the Key to Space.' : 'You have passed through the correct door. Choose the next.', ...O.map(([nm, t]) => [`The ${nm}`, RIGHT.has(t) ? [to(t)] : [note(`The ${nm} leads to a paragraph from elsewhere in the adventure (${t}). As the book says, you do not follow it: you are back in the Sorcerer’s prison.`), to(386)]]))]; },
  my398(c){ const F = F0(c), m = F._mid && F._mid.my398; return [note(m ? 'The fight with Myurr goes on.' : 'Only a magical weapon harms Myurr: win a round with an ordinary one and nothing happens. His four arms attack twice a round; only your first attack can wound him. Each round you may instead throw a vial of Holy Water or try to destroy one of the objects.'), fight([foe('Myurr', 14, 25), foe('Myurr (his second pair of arms)', 14, 25)], {mode:'all', shared:1, key:'my398', my:1, win:400})]; },
  mySave(c){ const F = F0(c); F._mid = F._mid || {}; F._mid.my398 = {foes:(F._foeSts || []).slice(), champs:[], allies:[], rnd:num(F._fRounds)}; return []; },
  newKit(c){ return []; }
};
const fnDice = {evT:(c, s) => [s.q || 'Roll against your EVIL', s.d, `EVIL ${num(F0(c).evil)}`], w59r:(c) => ['The Seven Words: two dice against your points', 2, `${num(F0(c).pts59)} points`], blast163r:() => ['The blast: two dice from your Stamina', 2, ''],
  knifeR:(c) => [`A knife: two dice against your Skill (${num(F0(c).kN)} left)`, 2, `Skill ${num(c.sk)}`], eyeR:(c) => [`The Eye: roll ${num(F0(c).eyeK) + 1} of ${num(F0(c).eyeMax)} (you chose ${num(F0(c).eyeN)})`, 1, ''],
  roll340:() => ['Two dice against the coins you threw', 2, ''], bribe84:() => ['Two dice against the Gold Pieces you offered', 2, ''], farmRoll:() => ['Eight Skeletons: one die each for the entrance it attacks', 8, ''], z328r:(c) => ['The Holy Water: one die per vial', num(F0(c).zV), '']};
const book0 = {id:'ff:40', sys:'ff', title:'Dead of Night', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, potion:false, gold0:10, prov0:5,
  rulings:[
    {k:'r386', q:'Paragraph 386: you are allowed two attempts to escape the Sorcerer’s prison, and fail “if you return to this paragraph for a third time”.', why:'Two attempts suggests you fail on your second return (your third visit); the words “return for a third time” suggest a third return.', a:'Two attempts: you are trapped on your third visit', b:'You are trapped on your third return (fourth visit)'},
    {k:'r46', q:'Paragraph 46: you flee the monster “leaving all your belongings behind”.', why:'The book does not say whether this means your camp things or your backpack and all it holds.', a:'Your camp things only: you keep your sword and pack', b:'Your backpack and all it holds (you keep your sword)'},
    {k:'r369', q:'Paragraph 369: the Orc “takes all your equipment, leaving only your clothes behind”.', why:'The book does not say whether this includes your gold, Provisions and Holy Water.', a:'Everything: sword, items, gold, Provisions and Holy Water', b:'Your sword and items only'},
    {k:'r106', q:'Paragraph 106: knowing it is useless to resist, you throw down your sword before the Orcs tie you up.', why:'The book does not tell you to cross the sword off, as it does at 369.', a:'You keep your sword: the book does not tell you to cross it off', b:'The sword is lost: −1 in battle until you find another weapon'},
    {k:'r84', q:'Paragraphs 320 and 84: you offer the Orc a bribe.', why:'The book does not say whether he keeps the gold if he refuses.', a:'He takes the gold only if he accepts', b:'He takes the gold only if he accepts'},
    {k:'r286', q:'Paragraph 286: you must seal the trapdoor with the Holy Amulet or a vial of Holy Water.', why:'The book does not say what happens if you have neither.', a:'With neither, the trapdoor cannot be sealed: turn to 70', b:'With neither, the trapdoor cannot be sealed: turn to 70'}],
  kit:['Cross'], weapon:'Nightbane',
  kitText:'Nightbane, your sword; no armor; 10 Gold Pieces; a backpack with Provisions for 5 meals, a silver Cross and three vials of Holy Water. EVIL starts at 0. You choose three Talents before you set out.',
  startLine:'Riding home to Crowford on Godsfire.',
  onRoll(c){ const F = F0(c); F.evil = 0; F.hw = 3; c.gold = 10; c.prov = 5; c.inv = ['Cross']; c.sorW = SWORD('Nightbane'); },
  setupRows(c){ const F = F0(c); return [['Holy Water', `${num(F.hw)} vials`], ['EVIL', String(num(F.evil))]]; },
  noWeapon(c){ return F0(c).sk9 ? 0 : -1; },
  test(c, t){ const F = F0(c); if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk'){ if(hasI(c, 'Demon-Slaying Sword') && x && DEMON.test(x.n)) return v + 4; return v; }
    if(kind === 'dmg'){ if(st.my && !hasI(c, 'Demon-Slaying Sword')) return 0; return v; }
    return v; },
  fightActs(c, st, f){ const A2 = [], L = f.last, F = F0(c);
    if(f.rnd === 0 && hasI(c, 'Potion of Heroism') && !st._hero) A2.push({label:'Drink the Potion of Heroism (2 Stamina, and Skill +2 for this battle)', noRoll:1, run:(c, f, r, h) => { st._hero = 1; h.dropItem(c, 'Potion of Heroism'); h.chg(c, 'st', 2, {why:'the Potion of Heroism'}); f.skB = num(f.skB) + 2; h.say(c, 'Skill +2 for this battle.'); return null; }});
    if(st.ogre && L && !L.luck && f.foes[0].st > 0 && num(c.lk) > 0){
      if(L.t === 'hit') A2.push({label:'Test your Luck on that wound: Lucky, it does 2; Unlucky, none', n:2, run:(c, f, r, h) => { L.luck = 1; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); const x = f.foes[0]; if(ok){ x.st -= 1; h.say(c, `Lucky (${t}): 2 points in all. Ogre Stamina ${Math.max(0, x.st)}. Luck ${c.lk}.`); } else { x.st += 1; h.say(c, `Unlucky (${t}): the blow does nothing. Ogre Stamina ${x.st}. Luck ${c.lk}.`); } if(x.st <= 0) return [ch('The Ogre is dead.', ['Tip the scales to the left', 29], ['Tip the scales to the right', 397])]; return null; }});
      if(L.t === 'wound') A2.push({label:'Test your Luck on that wound: Lucky, 1 less; Unlucky, 1 more', n:2, run:(c, f, r, h) => { L.luck = 1; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ c.st = num(c.st) + 1; h.say(c, `Lucky (${t}): you take 1 less. Stamina ${c.st}. Luck ${c.lk}.`); } else { h.chg(c, 'st', -1, {quiet:true}); h.say(c, `Unlucky (${t}): 1 more. Stamina ${c.st}. Luck ${c.lk}.`); if(num(c.st) <= 0) return 'dead'; } return null; }}); }
    if(st.my){
      if(num(F.hw) > 0) A2.push({label:`Throw a vial of Holy Water at Myurr this round instead (${F.hw} left): two dice against your Skill; a hit takes one die from his Stamina, and he cannot attack you this round`, n:3, hint:'The first two dice are the throw, the third the damage.', run:(c, f, r, h) => { F.hw = num(F.hw) - 1; f.rnd++; const t = r[0] + r[1]; if(t <= num(c.sk)){ for(const x of f.foes) x.st -= r[2]; h.say(c, `Round ${f.rnd}: a direct hit (${t}): Myurr −${r[2]}, Stamina ${Math.max(0, f.foes[0].st)}. He is held at bay.`); if(f.foes[0].st <= 0) return [to(400)]; } else h.say(c, `Round ${f.rnd}: the vial misses (${t}). Myurr is held at bay.`); return null; }});
      for(const [nm, to_, k] of OBJ) if(!k || !F[k]) A2.push({label:`Dodge him and destroy ${nm}`, noRoll:1, run:() => [fn('mySave'), to(to_)]});
      if(F.tVeil) A2.push({label:'Use the DARK VEIL Talent to attack Myurr unseen', noRoll:1, run:() => [to(278)]}); }
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(hasI(c, 'Potion of Destiny') && num(c.lk) < num(c.lkI)) o.push(['Drink the Potion of Destiny (4 Luck)', [drop('Potion of Destiny'), lk(4, 'the Potion of Destiny')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['EVIL', String(num(F.evil))], ['Holy Water', `${num(F.hw)} vial${num(F.hw) === 1 ? '' : 's'}`]];
    const t = TL.filter(k => F[k]).map(k => TN[k]); r.push(['Talents', t.length ? t.join(', ') : 'none yet']);
    const n = []; if(F.samatz) n.push('the name Samatz'); if(F.parch) n.push('the cave on the Parchment (150)'); if(F.orc) n.push('disguised as an Orc'); if(F.mouth) n.push('worm-mouth sealed'); if(F.red) n.push('Red Dial turned'); if(F.blue) n.push('Blue Dial turned'); if(F.green) n.push('Green Dial turned'); if(F.eyeFire) n.push('the watchtower burns');
    if(n.length) r.push(['Notes', n.join('; ')]); if(F.sk9) r.push(['No sword', 'Skill −1 until you find one']); else if(!c.sorW) r.push(['No weapon', '−1 in battle']); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {lose9:[], talPick:['1'], hw50:['359', '50', '70'], trap286:['359', '50', '70'], fail164:['164', '305', '27', '191'], words59:['287', '52'], w59b:['287', '52'], w59r:['287', '52'], words287:['223', '229'], blast163:['400', '384'], blast163r:['400', '384'],
  sludge304:['372'], skull208:['371', '58'], coins194:['340'], roll340:['276', '296'], offer320:['84'], bribe84:['209', '106'], farm156:['193', '129'], farmPos:['193', '129'], farmSet:['193', '129'], farmRoll:['193', '129'],
  sk117:['129'], sk117b:['129'], sk211:['129'], z204:['182', '328'], z204b:['328'], z328:['182'], z328b:['182'], z328r:['182'], zA:['182'], zB:['182'], z328f:['182'], ab248:['54', '285'], maze386:['365', '386'], my398:['400', '111', '284', '77', '355', '210', '273', '278']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to', 'hit', 'miss', 'go']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); } if(x.f === 'knives'){ x.to2 = x.go ? ['109', '169'] : [String(x.to)]; return; } if(x.f === 'door'){ for(const [, t] of MAZE[x.at]) if(RIGHT.has(t)) o.push(String(t)); o.push('386'); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff40 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('talPick'), to(1));
})();
