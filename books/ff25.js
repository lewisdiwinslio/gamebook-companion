/* Peter Darvill-Evans, Beneath Nightmare Castle (Fighting Fantasy 25, Puffin, 1987). Sections 1 to 400.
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
def(1, ch('An urgent whisper offers to cut your bonds.', ['Trust the voice and shuffle nearer', 331], ['Reject the offer', 130]));
def(2, ch('The gate of Neuburg Keep opens.', ['Stride in confidently', 324], ['Draw your sword and creep in', 193]));
def(3, fn('dwarfMeal'));
def(4, fn('wpTest', {y:'4b', n:'4c'}));
def('4b', end('dead', 'You stay sane, but you will never return to Kul.'));
def('4c', end('dead', 'Lost in an alien world.'));
def(5, fight([foe('Snuff Hound', 5, 4), foe('Southern Swordsman', 6, 5)], {win:108}));
def(6, ch('A bloated creature and two serving-maidens.', ['Attack the creature', 76], ['Question the women', 38]));
def(7, ch('A voice in the dark: name my master.', ['Say nothing and tiptoe on', 379], ['Reply with a name', 77]));
def(8, ch('Take a tentacle as a memento?', ['Slice off a tentacle', [item('Suckered Tentacle'), to(245)]], ['Leave it', 245]));
def(9, to(40));
def(10, fight(foe('Vitriol Essence', 8, 6), {skMod:-2, onRound:'vitriol', vitTo:351, note:'Reduce your Skill by 2 on the ledge. If he wounds you, turn to 351; when he is down to 2 Stamina, turn to 112.'}));
def(11, ch('The overgrown garden.', ['Leave by the staircase', 212], ['Look at the tower', 44]));
def(12, ch('Senyakhaz escapes through the mirror.', ['Follow her through the mirror', 363], ['Leave the room', 169]));
def(13, ch('Which end of the brass tube?', ['The end with the symbol', 234], ['The other end', 176]));
def(14, item('Blue Spear-head'), to(237));
def(15, end('dead', 'The slimy thing digests you.'));
def(16, ch('A blue metal rod in the sarcophagus.', ['Snatch it from the coffin', 52], ['Dismember the skeleton first', 337]));
def(17, prov(-2), to(139));
def(18, SK(134, 313, 'Roll two dice: your Skill or less (no special weapon bonus)'));
def(19, iff('n:wp<=5', end('dead', 'Your sanity breaks; the Vitriol Essence finishes you.'), to(230)));
def(20, end('dead', 'Drawn into the pool.'));
def(21, end('dead', 'Shredded by Blood-Lurchers.'));
def(22, to(100));
def(23, end('dead', 'A blade in the dark between the towers.'));
def(24, ch('The dead Orc hidden.', ['Re-open the door to the kitchen', 172], ['Set off along the corridor', 267], ['Look at the tray the Gnome abandoned', 384]));
def(25, ch('A wedged door to a side-tunnel.', ['Remove the wedges', 388], ['Press on along the main passage', 248]));
def(26, end('dead', 'You fall into the acid pool.'));
def(27, iff('has:Trident of Skarlos', to(378), to(241)));
def(28, ch('A small dusty room.', ['Remove the bar and go through the low door', 262], ['Go through the door opposite the window', 102]));
def(29, item('Talisman of Loth'), ch('Cernic gives you the Talisman of Loth.', ['Let him go and follow him out', 376], ['Restrain him and demand more', 150]));
def(30, end('dead', 'Your sanity is gone.'));
def(31, ch('Two doors in the tower.', ['The first-floor door towards the Keep', 360], ['The ground-floor door to the outer bailey', 157]));
def(32, luck(390, 171));
def(33, st(-2, 'loss of blood'), to(67));
def(34, to(379));
def(35, item('Key'), to(374));
def(36, to(44));
def(37, prov(-2), to(132));
def(38, fn('wpTest', {y:198, n:246}));
def(39, to(87));
def(40, ch('Two muzzled captives.', ['Release the man first', 276], ['Release the woman first', 118]));
def(41, fight([foe('First Swordsman', 5, 5), foe('Second Swordsman', 6, 4), foe('Third Swordsman', 4, 6), foe('Fourth Swordsman', 5, 5), foe('Fifth Swordsman', 4, 3), foe('Sixth Swordsman', 4, 8)], {lowSt:2, lowTo:266, win:315, note:'One at a time. If your Stamina falls to 2 or less, they beat you senseless (266).'}));
def(42, to(110));
def(43, item('Three Keys'), item('Iron Key'), to(273));
def(44, ch('A dark doorway in the corner tower.', ['Enter the tower', 394], ['Walk to the staircase and leave the garden', 212]));
def(45, to(87));
def(46, fn('wpTest', {y:194, n:269}));
def(47, ch('Huw, last priest of Ciden.', ['Follow him', 398], ['Return to the centre of town', 5]));
def(48, to(155));
def(49, to(127));
def(50, fn('wpTest', {y:321, n:223}));
def(51, ch('The battered door at the top of the stairs.', ['Shoulder-charge it', 173], ['Inspect it closely', 325], ['Yell that you have killed the Ogre', 235]));
def(52, iff('has:Blue Spear-head', to(251), to(309)));
def(53, ch('Back in Senyakhaz\u2019s chamber.', ['Move the rod and try the mirror again', 288], ['Smash the box open', 381]));
def(54, fn('climb'));
def(55, ch('The door will not open.', ['Pick the lock with a prong of the spear-head', 147, 'has:Blue Spear-head'], ['Try the huge metal door', 243], ['Try the small wooden door', 373]));
def(56, to(228));
def(57, ch('Nothing happens.', ['Reach into the liquid for your coin', 168], ['Drink the liquid', 380], ['Investigate the path beyond the statue', 232], ['Return to the perimeter path', 11]));
def(58, ch('Which dancing-girl?', ['The one on the left', 328], ['The one on the right', 208]));
def(59, to(266));
def(60, end('dead', 'Ghouls come to eat you.'));
def(61, end('dead', 'Lost in the Wastes of Chaos.'));
def(62, iff('has:Suckered Tentacle', to(277), to(139)));
def(63, lk(-2, 'Tholdur\u2019s daughter'), ch('You wander from the room.', ['Unlock the opposite door', 96, '!seen:96'], ['Leave the dungeon area', 376]));
def(64, ch('A dungeon cell.', ['Take out the green glass globe', 117, 'has:Green Globe'], ['Take out the trident head', 362, 'has:Blue Spear-head'], ['Sit and wait', 206]));
def(65, SK(316, 124, 'Roll two dice: less than your Skill', 1));
def(66, luck(297, 162));
def(67, prov(-2), to(136));
def(68, to(253));
def(69, ch('The dying Orc lets go of the rope.', ['Grab the rope', 189], ['Search the Orc\u2019s body', 138]));
def(70, ch('Baron Tholdur restored.', ['Make a run for it', 39], ['Stay with the Margrave', 217]));
def(71, fight([foe('First Southern Guard', 9, 10), foe('Second Southern Guard', 8, 12)], {talisman:true, win:391}));
def(72, end('dead', 'Overwhelmed in the doorway.'));
def(73, st(-2, 'loss of blood'), to(17));
def(74, end('dead', 'The Dwarf\u2019s knife in your back.'));
def(75, ch('The grocer charges out.', ['Run away', 364], ['Stay and fight', 186]));
def(76, iff('has:Runic Axe', fight(foe('Vlodblad', 3, 10), {onRound:'vlod', win:260, note:'Each round you do not wound it, its Skill rises by 2. With the Runic Axe you cannot Escape.'}), fight(foe('Vlodblad', 3, 10), {onRound:'vlod', flee:{to:323, after:1}, win:260, note:'Each round you do not wound it, its Skill rises by 2.'})));
def(77, fn('shoutName'));
def(78, fight([foe('First Swordsman', 6, 8), foe('Second Swordsman', 5, 6), foe('Third Swordsman', 5, 9), foe('Fourth Swordsman', 8, 7)], {win:[ch('The jetty.', ['Investigate the last crate', 259], ['Return to the centre of town', 377])]}));
def(79, luck(56, 163));
def(80, ch('A hole under the fourth flagstone.', ['Descend into the darkness', 264], ['Replace the flags and wait', 206]));
def(81, ch('A tent-like room with a laden table.', ['Inspect the food', 218], ['Go back to the wall of flame', 145]));
def(82, to(11));
def(83, st(-3, 'the explosion'), flag('nakhazHurt'), to(167));
def(84, st(2, 'the fortified wine'), flag('drunk'), note('Your Skill is 2 lower until you next eat a portion of food.'), to(286));
def(85, to(29));
def(86, end('dead', 'Huw leaves you to the roots of the Great Tree.'));
def(87, ch('A tearful Gnome page with a tray.', ['Attack him', 361], ['Ask why he is so miserable', 326], ['Ignore him and set off along the corridor', 267]));
def(88, luck(161, 370));
def(89, ch('Senyakhaz pulls a knife.', ['Reveal the Talisman of Loth', 357, 'has:Talisman of Loth'], ['Try to talk to her', 233], ['Attack her', 160]));
def(90, ch('A cart of robed warriors.', ['Hide and spy on them', 336], ['Go up Castle Hill to the Keep', 289], ['Go into the Temple Quarter', 195], ['Go to the Merchants\u2019 Quarter', 32]));
def(91, iff('has:Trident of Skarlos', to(378), to(241)));
def(92, ch('Holes gape beside the path.', ['Explore down one of the holes', 244], ['Go through the door in the wall', 157]));
def(93, st(-2, 'loss of blood'), to(37));
def(94, ch('Senyakhaz walks into the mirror.', ['Follow her through the mirror', 363], ['Leave the room', 169]));
def(95, ch('The kitchen garden.', ['Turn right', 175], ['Turn left', 275]));
def(96, iff('has:Runic Axe', fight(foe('Griltig', 8, 12), {talisman:true, win:[ch('Griltig is dead.', ['Search his room', 203], ['Unlock the other door', 165, '!seen:165'], ['Leave the dungeon area', 376])]}), fight(foe('Griltig', 8, 12), {talisman:true, flee:{to:376, after:1}, win:[ch('Griltig is dead.', ['Search his room', 203], ['Unlock the other door', 165, '!seen:165'], ['Leave the dungeon area', 376])]})));
def(97, to(49));
def(98, flag('noFood'), note('For the rest of this adventure you cannot eat Provisions.'), to(40));
def(99, end('dead', 'Cut down by the robed swordsmen.'));
def(100, ch('Huw offers the Ordeal of Oiden.', ['Undertake the Ordeal', 54], ['Get on with your quest', 368]));
def(101, end('dead', 'Executed as a common criminal.'));
def(102, to(87));
def(103, luck(327, 202));
def(104, ch('The green globe burns bright.', ['Return it to your backpack', 382], ['Put it down and stand over it', 329], ['Place it by the large wooden door', 221], ['Place it by the small wooden door', 158], ['Place it by the massive metal door', 123]));
def(105, end('dead', 'You fall into the deep hole.'));
def(106, ch('Baying in the night.', ['Turn back and explore the town', 68], ['Press on towards the castle', 21]));
def(107, fn('wpTest', {y:279, n:257}));
def(108, ch('The market-square.', ['The Merchants\u2019 Quarter', 32], ['The riverside area', 90], ['Neuburg Keep', 289]));
def(109, lk(1, 'evading the trap'), to(16));
def(110, ch('A shuttered room in a foreign city.', ['Step back into the mirror', 307], ['Leave the room and explore the city', 220]));
def(111, ch('The green liquid in the basin.', ['Drink it', 380], ['Throw a Gold Piece in', [pay(1), to(57)], 'gold>=1'], ['Put your hand in the liquid', 168], ['Continue along the overgrown path', 232], ['Return to the perimeter path', 11]));
def(112, ch('The Vitriol Essence sinks.', ['Sidle round the pool and collect the keys', 345], ['Return to your cell', 206]));
def(113, fight(foe('Orc Guard', 9, 13), {win:69}));
def(114, ch('The crate is left on the jetty.', ['Look at the crate', 259], ['Slink back to the centre of town', 377]));
def(115, ch('A spider as large as a horse.', ['Walk into the web', 89], ['Cut a way through', 12]));
def(116, fight(foe('Dwarf', 8, 4), {win:[ch('The gardener\u2019s chamber and a rune-inscribed axe.', ['Explore the room', 268], ['Take the axe', 341])]}));
def(117, ch('Ill-fitting flagstones.', ['Prise some up', 80], ['Wait in the cell', 206]));
def(118, fn('wpTest', {y:321, n:223}));
def(119, st(4, 'a solitary meal'), ch('Ask the innkeeper about Neuburg.', ['Reveal your past with Baron Tholdur', 164], ['Keep it to yourself', 301]));
def(120, ch('The silver-spiked mace.', ['Discard your weapon and keep the mace', 333], ['Make a different choice', 190]));
def(121, fn('wpTest', {y:58, n:246}));
def(122, to(317));
def(123, to(190));
def(124, end('dead', 'Into the vat of Protoplasmic Slime.'));
def(125, iff('n:wp>=6', to(303), to(270)));
def(126, fight(foe('Southern Swordsman', 11, 6), {talisman:true, win:[ch('Disguised in his robes, you reach the double doors.', ['Knock on the doors', 391], ['Sneak through them', 213])]}));
def(127, ch('Baron Tholdur on his throne.', ['Remain silent', 392], ['Identify yourself and appeal to his memories', 261]));
def(128, fight(foe('Mutated Woman', 4, 7), {win:79}));
def(129, ch('A rusty headless garden fork for 3 Gold Pieces.', ['Pay him', [pay(3), to(14)], 'gold>=3'], ['Leave the hut', 237]));
def(130, to(266));
def(131, ch('A rod on the box between two letters.', ['Push it one way', 42], ['Push it the other way', 288]));
def(132, fn('eatQ'), ch('Baron Tholdur\u2019s iron door.', ['Hammer on the door', 311], ['Look for a way to break in', 28]));
def(133, end('dead', 'Host to a Brain Defiler.'));
def(134, to(271));
def(135, to(377));
def(136, fn('eatQ'), ch('The gardener\u2019s room.', ['Search it thoroughly', 103], ['Leave through the far door', 282]));
def(137, ch('The tattered map of Neuburg.', ['North to the Merchants\u2019 Quarter', 32], ['East to the Temple Quarter', 195], ['West to the riverside', 90]));
def(138, end('dead', 'Trapped between the portcullises.'));
def(139, fn('eatQ'), ch('Rows of scrabbling boxes.', ['Try to open a box', 306], ['Continue to the end wall', 92]));
def(140, end('dead', 'Senyakhaz has escaped: Neuburg\u2019s reckoning is only postponed.'));
def(141, fn('wpLose', {n:1}), iff('n:wp>=6', to(339), to(20)));
def(142, to(16));
def(143, fight(foe('Southern Swordsman', 9, 18), {onRound:'gap6', flee:{to:87, after:1}, win:369, note:'If at any time you have 6 or more Stamina less than the soldier, turn to 74.'}));
def(144, fight([foe('Snuff Hound', 5, 4), foe('Southern Swordsman', 6, 5)], {win:263}));
def(145, ch('The wall of fire.', ['Take a long run and jump through', 231], ['Approach the inferno slowly', 352]));
def(146, ch('The passage branches.', ['The main passage', 9], ['The side-tunnel', 296]));
def(147, to(7));
def(148, end('dead', 'Transported across Khul: this adventure ends here.'));
def(149, ch('Buy food in the Merchants\u2019 Quarter?', ['Buy three meals', 383], ['Steal one', 229], ['Go down to the river', 90], ['Walk to the Temple Quarter', 195], ['Go up Castle Hill to the Keep', 289]));
def(150, to(376));
def(151, fn('wpGain', {n:2}), to(396));
def(152, end('dead', 'Caged on the roof and executed as a spy.'));
def(153, ch('The green globe grows hotter.', ['Walk away from it', 330], ['Put it into your backpack', 36], ['Stay close to see what happens', 178]));
def(154, end('dead', 'The acid pool.'));
def(155, ch('Two guardsmen at the doors.', ['Charge them', 71], ['Order them to leave their post', 346], ['Slip back and wait', 293], ['Explore the left-hand passage', 252]));
def(156, fight([foe('Fourth Murderous Urchin', 5, 4), foe('Fifth Murderous Urchin', 4, 4), foe('Sixth Murderous Urchin', 5, 6)], {win:[gold(3), to(149)]}));
def(157, end('dead', 'Crushed under a boulder.'));
def(158, to(255));
def(159, fn('eight', {a:'sk', b:'st', y:308, n:72}));
def(160, fight(foe('Senyakhaz', 9, 8), {win:[item('Black Box'), ch('Senyakhaz\u2019s black box.', ['Smash it open', 381], ['Inspect its surfaces', 131])]}));
def(161, fight(foe('Southern Swordsman', 6, 4), {winBy:{rounds:2, late:[to(278)]}, win:370, note:'If you are still fighting after two Attack Rounds, turn to 278.'}));
def(162, to(183));
def(163, end('dead', 'Infected by Xakhaz\u2019s sorcerous disease.'));
def(164, ch('Prove you know Baron Tholdur?', ['Show the innkeeper the jeweled ring', 343], ['Drop the subject', 301]));
def(165, iff('has:Ear-plugs', to(318), to(187)));
def(166, st(2, 'the golden liquid'), to(286));
def(167, fight(foe('Xakhaz', 14, 32), {nakhaz:true, talisman1:true, win:271, note:'The Talisman of Loth lowers his Skill by only 1. The Trident of Skarlos costs him 5 more Stamina each time you wound him with it.'}));
def(168, {t:'sk', n:-1, both:true, why:'the magical fertilizer (for good)'}, ch('Green fingers.', ['Investigate the overgrown path', 232], ['Return to the perimeter path', 11]));
def(169, end('dead', 'The portal is destroyed, but Senyakhaz lives: you have failed.'));
def(170, ch('Three doors.', ['Use the green globe', 104, 'has:Green Globe'], ['Use the blue spear-head', 207, 'has:Blue Spear-head'], ['Try the large barred door', 200], ['Try the small wooden door', 373], ['Try the massive metal door', 243]));
def(171, fn('noGold'), to(149));
def(172, end('dead', 'Roast human for supper.'));
def(173, st(-1, 'shoulder-charging the door'), to(116));
def(174, end('dead', 'Engulfed by a Vlodblad.'));
def(175, ch('A gap into a battlement tower.', ['Enter the tower', 284], ['Continue to the next corner', 44]));
def(176, fn('weapon', {w:'ice'}), st(-1, 'the Ice Sword'), to(359));
def(177, luck(316, 124));
def(178, end('dead', 'The globe explodes.'));
def(179, ch('The silent night outside the inn.', ['Drop to the street and explore', 68], ['Go up the hill to the Keep', 106], ['Go back to bed', 372]));
def(180, ch('A shrill voice welcomes you.', ['Go through the doorway', 279], ['Inspect the motionless warrior', 107]));
def(181, fn('wpTest', {y:37, n:250}));
def(182, drop('Blue Spear-head'), fn('weapon', {w:'trident'}), fn('wpGain', {n:2}), lk(1, 'an effective weapon'), to(240));
def(183, fight(foe('Mottled Kraken', 8, 10), {skMod:-3, win:[ch('Out of the water.', ['Follow the perimeter path', 11], ['Cut your way to the clearing', 319])], note:'Reduce your Skill by 3 in the water.'}));
def(184, ch('The slime retreats.', ['Follow it', 65], ['Crawl back and go through the door', 157]));
def(185, fn('wpTest', {y:67, n:290}));
def(186, fight(foe('Angry Grocer', 7, 7), {rounds:2, after:[iff('f:foeDead', to(364), to(101))], note:'Two Attack Rounds only.'}));
def(187, iff('has:Runic Axe', fight(foe('Spiked Maiden', 10, 8), {win:63}), fight(foe('Spiked Maiden', 10, 8), {flee:{to:'187b', after:1}, win:63})));
def('187b', ch('Out of the door.', ['Unlock the door across the hall', 96, '!seen:96'], ['Leave the dungeon area', 376]));
def(188, fn('wpTest', {y:17, n:210}));
def(189, luck(236, 138));
def(190, ch('Three weapons on stone slabs.', ['Keep your own weapon', 359], ['The richly decorated scimitar', 247], ['The black mace with silver-tipped spikes', 120], ['The thin brass tube', 13]));
def(191, fn('initDown'), to(108));
def(192, to(328));
def(193, fight(foe('Southern Swordsman', 8, 6), {rounds:2, win:[ch('Feet charge down the stairs.', ['Escape', 347], ['Stay and fight all comers', 99])], after:[ch('Feet charge down the stairs.', ['Escape', 347], ['Stay and fight all comers', 99])]}));
def(194, ch('Three decaying Chrabats.', ['Stay and fight', 367], ['Retreat up the stairway', 240]));
def(195, ch('The oldest temple, derelict.', ['Visit the last temple', 322], ['Go back to the centre of town', 108]));
def(196, end('dead', 'Your sanity is gone.'));
def(197, st(-2, 'the bitter poison'), ch('Next?', ['Look inside the barrel', 366], ['Taste a different barrel', '197b']));
def('197b', R6([[1, 3, 166], [4, 6, 84]], 'Taste another barrel: roll one die'));
def(198, ch('Which girl will you strike?', ['The one on the left', 328], ['The one in the middle', 121], ['The one on the right', 283]));
def(199, fn('wpLose', {n:1}), fn('wpTest', {y:135, n:314}));
def(200, ch('A locked door.', ['Pick it with a point of the trident head', 147, 'has:Blue Spear-head'], ['Try the small wooden door', 373], ['Try the enormous metal door', 243]));
def(201, ch('Xakhaz comes for you.', ['Use the Talisman and the green globe', 18, ['has:Talisman of Loth', 'has:Green Globe']], ['Fight him', 167]));
def(202, item('Orcsbane'), to(282));
def(203, gold(3), ch('A wholesome stew bubbles over the fire.', ['Eat some (+4 Stamina)', [st(4, 'the stew'), to('203b')]], ['Leave it', '203b']));
def('203b', ch('Ear-plugs on a string.', ['Take the ear-plugs and unlock the other door', [item('Ear-plugs'), to(165)], '!seen:165'], ['Unlock the other door without them', 165, '!seen:165'], ['Take the ear-plugs and leave the dungeon area', [item('Ear-plugs'), to(376)]], ['Leave the dungeon area', 376]));
def(204, fight(foe('Giant Spiders', 6, 8), {win:153}));
def(205, ch('The Dwarf beckons you into the waiting-room.', ['Enter the waiting-room', 249], ['Attack the sentry', 143]));
def(206, ch('A figure with a shortsword in the doorway.', ['Attack', 226], ['Say you are one of Tholdur\u2019s men', 340], ['Say you are on a mission to cleanse Neuburg', 85]));
def(207, ch('The trident head glows.', ['Try the large wooden door', 200], ['Try the metal door', 243], ['Try the small wooden door', 373]));
def(208, fn('wpTest', {y:192, n:174}));
def(209, fn('wpTest', {y:51, n:133}));
def(210, iff('n:wp>=6', to(73), to(348)));
def(211, drop('Green Globe'), to(167));
def(212, iff('has:Suckered Tentacle', to(355), to(132)));
def(213, ch('A small antechamber.', ['The left door', 387], ['The right door', 6]));
def(214, iff('n:wp>=6', luck(320, 26), to(154)));
def(215, fn('eight', {a:'sk', b:'st', y:399, n:41}));
def(216, iff('f:orcsbane', to(35), to(304)));
def(217, end('dead', 'Senyakhaz\u2019s escort.'));
def(218, end('dead', 'The illusion is shattered, and so is your life.'));
def(219, st(-1, 'the Ordeal'), fn('wpLose', {n:1}), ch('The Ordeal cost you Stamina and Willpower.', ['Climb the tree again', 54], ['Leave', 368]));
def(220, end('dead', 'Imprisoned in Zagoula.'));
def(221, to(7));
def(222, fn('globeToEmerald'), iff('prov>=1', to(3), to(396)));
def(223, fn('robbed'), iff('n:wp<=5', to(196), to(79)));
def(224, item('Three Keys'), item('Iron Key'), fight(foe('Vitriol Essence', 8, 4), {foeDmg:2, win:273}));
def(225, to(396));
def(226, iff('has:Runic Axe', fight(foe('Young Man', 4, 8), {yman:true, win:281, note:'After the first round his light dazzles you: Skill -2 for the rest of the fight.'}), fight(foe('Young Man', 4, 8), {yman:true, flee:{to:29, after:2}, win:281, note:'After the first round his light dazzles you: Skill -2 for the rest of the fight. After one more round you may Escape (2 Stamina) and call a truce.'})));
def(227, lk(1, 'cooperating'), to(64));
def(228, to(300));
def(229, fn('steal'));
def(230, st(-4, 'the acid claws'), fn('wpTest', {y:'230b', n:19}));
def('230b', ch('You summon up the fortitude.', ['Continue the battle', 287], ['Run back to your cell', 206]));
def(231, luck(48, 105));
def(232, fn('wpTest', {y:82, n:125}));
def(233, st(-2, 'her knife'), flag('weak4'), to(160));
def(234, st(-2, 'the cold crystal'), to(176));
def(235, ch('The old Dwarf lets you pass.', ['Thank him and leave by the far door', 282], ['Tell him about your quest', 312]));
def(236, item('Key'), to(374));
def(237, ch('Where next?', ['Down to the riverside wharves', 90], ['Up Castle Hill to the Keep', 289], ['Into the Temple Quarter', 195]));
def(238, fn('wpTest', {y:265, n:'238b'}));
def('238b', drop('Trident of Skarlos'), to(174));
def(239, end('dead', 'Cut down in the cellar.'));
def(240, ch('Doors.', ['Open the metal door with the three keys', 190, ['has:Three Keys', '!seen:190']], ['Open the small wooden door', 373, '!seen:373'], ['Return to your cell', 206]));
def(241, fight(foe('Luminous Warrior', 11, 14), {skarlos:true, onRound:'drain1', win:[ch('The warrior falls.', ['Go to the doorway', 279], ['Inspect the body', 107])], note:'The Talisman does not lower his Skill but costs him 1 Stamina each round; the Trident of Skarlos costs him 4 more each wound.'}));
def(242, to(62));
def(243, ch('The vast metal door cannot be opened.', ['Try the small wooden door', 373], ['Try the larger wooden door', 55], ['Return to your cell', 206]));
def(244, ch('Down the hole.', ['Feet first', 349], ['Head first', 184]));
def(245, st(4, 'a hearty breakfast'), fn('setGold', {n:5}), ch('The market-square.', ['Go straight to Neuburg Keep', 289], ['Walk about the town', 137]));
def(246, to(174));
def(247, fn('wpTest', {y:190, n:386}));
def(248, R6([[1, 2, 166], [3, 4, 84], [5, 6, 197]], 'Taste a barrel: roll one die'));
def(249, ch('Walk into which tapestry?', ['The rooftops of Neuburg', 152], ['An empty cellar', 177], ['The temple under a burning sun', 393]));
def(250, iff('n:wp>=6', to(93), to(348)));
def(251, to(182));
def(252, ch('A wall of fire behind you.', ['Continue to the open doors', 81], ['Turn back to find a way through the flames', 145]));
def(253, fight([foe('First Blood-Lurcher', 10, 7), foe('Second Blood-Lurcher', 8, 9)], {win:8}));
def(254, drop('Talisman of Loth'), to(128));
def(255, ch('Keys across the pool.', ['Stay and await developments', 287], ['Edge along the side of the pool', 10], ['Agitate the liquid with your hand', 305]));
def(256, st(-2, 'the spiders\u2019 venom'), to(204));
def(257, end('dead', 'Used in Xakhaz\u2019s experiments.'));
def(258, ch('Glowing crystals in the rock.', ['Prise one out', 34], ['Continue down the steps', 109]));
def(259, ch('A crate with something moving inside.', ['Look inside', 199], ['Push it into the water', 294], ['Leave it and explore elsewhere', 377]));
def(260, ch('Two doors side by side.', ['The left-hand door', 140], ['The right-hand door', 371]));
def(261, ch('Proof that you know Baron Tholdur?', ['Show him the jeweled ring', 70, 'has:Jeweled Ring'], ['You have no proof', 392]));
def(262, to(332));
def(263, item('Potion of Skill (one fight)'), ch('Huw invites you into the temple.', ['Accept', 398], ['Explore another part of town', 108]));
def(264, to(170));
def(265, ch('Smoke fills the room.', ['The left door', 94], ['The right door', 115]));
def(266, end('dead', 'Killed slowly in the dungeon.'));
def(267, iff('has:Tray and Pot', to(285), to(113)));
def(268, iff('has:Suckered Tentacle', iff('prov>=1', to(185), to(295)), to(136)));
def(269, iff('n:wp<=5', end('dead', 'You starve in your cell.'), to(206)));
def(270, to(380));
def(271, item('Tiny Metal Box'), to(400));
def(272, fight(foe('Bakk-Ruman', 7, 9), {skMod:-2, win:146}));
def(273, ch('Two doors you may unlock with these keys.', ['The metal door', 190, '!seen:190'], ['The wooden door at the other end', 7, '!seen:7'], ['Return to your cell', 206]));
def(274, to(160));
def(275, ch('A tower and a statue.', ['Follow the perimeter path', 11], ['Enter the tower through the broken wall', 350], ['Cut your way to the central clearing', 319]));
def(276, ch('The young man begs you to free his sister.', ['Leave now', 354], ['Unshackle the young woman', 50]));
def(277, iff('prov>=1', to(188), to(292)));
def(278, fn('initDown', {sk:2}), note('Your weapon is gone: your Initial Skill is 2 lower until you find another weapon.'), to(64));
def(279, to(389));
def(280, ch('An antique curio for sale.', ['Buy the old junk', 129, 'gold>=1'], ['Continue to the market-square', 237]));
def(281, item('Keys'), ch('The Talisman of Loth on the dead youth.', ['Keep the Talisman under your tunic', [item('Talisman of Loth')]], ['Leave it with the body', []]), ch('Three doors off the hallway.', ['The open door', 376], ['The locked door to your right', 165], ['The locked door to your left', 96]));
def(282, to(31));
def(283, fn('wpTest', {y:58, n:246}));
def(284, ch('The compost store.', ['Investigate the compost heaps', 122], ['Leave and continue to the next corner', 44]));
def(285, ch('The hungry Orc.', ['Throw the tray and attack', 342], ['Hand him the tray and watch him eat', 216]));
def(286, ch('Eight swords surround you.', ['Fight', 239], ['Surrender', 49], ['Try to bribe them', '286b']));
def('286b', fn('bribe'));
def(287, fight(foe('Vitriol Essence', 8, 6), {onRound:'vitriol', vitTo:230, note:'If he wounds you, turn to 230; when he is down to 2 Stamina, turn to 112.'}));
def(288, to(335));
def(289, ch('Up Castle Hill.', ['Stay on the main path', 2], ['Take the right-hand trail', 95]));
def(290, iff('n:wp>=6', to(33), to(348)));
def(291, st(-2, 'the acid burns'), ch('Back in the courtyard.', ['Go down another hole, head first', 184], ['Go through the door in the wall', 157]));
def(292, drop('Suckered Tentacle'), to(139));
def(293, fight(foe('Southern Swordsman', 8, 8), {talisman:true, win:126}));
def(294, lk(1, 'destroying the nest'), to(377));
def(295, drop('Suckered Tentacle'), to(136));
def(296, to(332));
def(297, fn('wpTest', {y:385, n:141}));
def(298, fn('ordealReward'), to(368));
def(299, drop('Suckered Tentacle'), to(132));
def(300, ch('Two passages.', ['The left passage', 252], ['The right passage', 155]));
def(301, to(179));
def(302, iff('has:Blue Spear-head', to(182), [note('Without the spear-head the shaft is only a lantern, and it fades within the hour.'), to(240)]));
def(303, to(11));
def(304, fight(foe('Orc Guard', 9, 13), {win:69}));
def(305, end('dead', 'Your hand in the acid; the Vitriol Essence drags you in.'));
def(306, fight(foe('Blood-Lurcher', 8, 9), {win:92}));
def(307, R6([[1, 1, 274], [2, 2, 4], [3, 3, 53], [4, 4, 61], [5, 5, 335], [6, 6, 148]], 'Into the mirror: roll one die'));
def(308, to(212));
def(309, fight(foe('Skeleton', 4, 10), {zombie:true, win:46, note:'Each wound you inflict takes only half the usual Stamina.'}));
def(310, iff('n:wp<=5', to(338), to(365)));
def(311, ch('A sentry and a grey-bearded Dwarf.', ['Say you would like to see Baron Tholdur', 205], ['Say you are an old friend come to help', 45]));
def(312, lk(1, 'a haven and an ally'), iff('prov>=1', iff('has:Suckered Tentacle', to(222), to(3)), to(396)));
def(313, luck(83, 211));
def(314, fight(foe('Crate of Limbs', 6, 18), {flee:{to:377, after:2}, win:377}));
def(315, to(119));
def(316, to(9));
def(317, item('Green Globe'), fn('wpTest', {y:204, n:353}));
def(318, iff('has:Talisman of Loth', ch('Reveal the Talisman of Loth? Her talons rake you for 2 Stamina as you do, and it lowers her Skill by only 1.', ['Reveal it', [st(-2, 'her talons'), iff('has:Runic Axe', fight(foe('Spiked Maiden', 10, 8), {talisman1:true, win:63}), fight(foe('Spiked Maiden', 10, 8), {talisman1:true, flee:{to:376, after:1}, win:63}))]], ['Do not', [iff('has:Runic Axe', fight(foe('Spiked Maiden', 10, 8), {win:63}), fight(foe('Spiked Maiden', 10, 8), {flee:{to:376, after:1}, win:63}))]]), iff('has:Runic Axe', fight(foe('Spiked Maiden', 10, 8), {win:63}), fight(foe('Spiked Maiden', 10, 8), {flee:{to:376, after:1}, win:63}))));
def(319, ch('The statue with an urn.', ['Try to move the statue\u2019s right arm', 111], ['Investigate the path beyond the statue', 232], ['Return to the perimeter path', 11]));
def(320, to(351));
def(321, ch('The woman with a forest of tongues.', ['Reveal the Talisman of Loth', 254, 'has:Talisman of Loth'], ['Fight her', 128]));
def(322, ch('A wizened old man at the temple door.', ['Approach him', 47], ['Hide and watch the entrance', 144]));
def(323, ch('Two doors side by side.', ['The left-hand door', 94], ['The right-hand door', 115]));
def(324, luck(193, 23));
def(325, to(116));
def(326, ch('The Gnome\u2019s plea.', ['Ignore him and set off along the corridor', 267], ['Take the tray and inspect it', 384]));
def(327, lk(1, 'a secret entrance'), ch('A secret staircase.', ['Take the secret staircase', 25], ['Leave by the nearby door', 282]));
def(328, ch('Smoke fills the room.', ['The left-hand door', 94], ['The right-hand door', 115]));
def(329, end('dead', 'The globe explodes in your face.'));
def(330, st(-2, 'the explosion'), to(44));
def(331, ch('Free in a cellar.', ['Search the cellar', 59], ['Escape up the staircase', 215]));
def(332, ch('A landing lit by a cresset.', ['Go down the stairs', 300], ['Continue along the corridor', 40]));
def(333, fn('weapon', {w:'mace'}), to(359));
def(334, ch('Ask the Dwarf for something.', ['A preparation to bolster your Willpower', 151], ['Information about allies in the Keep', 225], ['His opinion of the spear-head', 375, 'has:Blue Spear-head']));
def(335, ch('I am Skarlos. Be gone or die.', ['Reveal the Talisman of Loth', 27, 'has:Talisman of Loth'], ['Do not', 91]));
def(336, ch('The crates are loaded onto the barge.', ['Keep watching', 114], ['Attack the robed bullies', 78]));
def(337, to(46));
def(338, end('dead', 'Xakhaz toys with your broken body.'));
def(339, to(183));
def(340, end('dead', 'You starve in the cell.'));
def(341, ch('The Runic Axe.', ['Keep it and leave your sword', [fn('weapon', {w:'axe'}), to(268)]], ['Leave it', 268]));
def(342, fight(foe('Orc Guard', 9, 13), {win:[item('Key'), to(374)]}));
def(343, to(179));
def(344, st(4, 'a square meal'), ch('Take food for three meals?', ['Take it', [prov(3), to(22)]], ['Leave it', 22]));
def(345, fn('five', {y:43, n:224}));
def(346, to(391));
def(347, st(-2, 'the escape'), ch('Which way do you run?', ['The double doors ahead', 159], ['The closed gate to your right', 397], ['The open gate to your left', 242]));
def(348, end('dead', 'Drained by the Kiss of Death Protoplasm.'));
def(349, fn('kick'));
def(350, ch('A steep slope down to a muddy pool.', ['Slide down to the pool', 66], ['Follow the perimeter path', 11], ['Cut a way to the central clearing', 319]));
def(351, st(-4, 'the acid talons'), fn('wpTest', {y:10, n:214}));
def(352, to(105));
def(353, iff('n:wp>=6', to(256), to(395)));
def(354, to(79));
def(355, iff('prov>=1', to(181), to(299)));
def(356, lk(-1, 'sacrilege'), fn('wpLose', {n:1}), st(-3, 'the curse'), to(379));
def(357, end('dead', 'The Talisman\u2019s light in the mirror burns you.'));
def(358, fight([foe('First Murderous Urchin', 3, 3), foe('Second Murderous Urchin', 4, 2), foe('Third Murderous Urchin', 4, 4)], {mode:'all', win:[ch('The first group is dead.', ['Escape', 149], ['Fight the second group', 156])]}));
def(359, ch('The passage of doors.', ['Open the small wooden door', 373, '!seen:373'], ['Open the larger wooden door with your key', 7, ['has:Iron Key', '!seen:7']], ['Return to your cell', 206]));
def(360, ch('Baron Tholdur\u2019s front door.', ['Hammer and demand entrance', 311], ['Look for a way to break in', 28]));
def(361, fight(foe('Page-boy Gnome', 4, 4), {rounds:1, win:[note('The noise brings the Orc Cook.'), fight(foe('Orc Cook', 8, 10), {win:24})], after:[note('The Gnome runs away as the Orc Cook bursts in.'), fight(foe('Orc Cook', 8, 10), {win:24})], note:'One Attack Round only.'}));
def(362, ch('The trident head points to the floor.', ['Prise up the flagstones', 80], ['Sit and wait', 206]));
def(363, end('dead', 'The mirror destroys itself, and you with it.'));
def(364, ch('Away from the Merchants\u2019 Quarter.', ['Climb Castle Hill to the Keep', 289], ['Go down to the river', 90], ['Wander into the Temple Quarter', 195]));
def(365, st(-3, 'thrown against a wall'), to(167));
def(366, fn('wpLose', {n:1}), iff('n:wp<=5', to(30), to(286)));
def(367, fight([foe('First Zombie Chrabat', 5, 7), foe('Second Zombie Chrabat', 4, 6), foe('Third Zombie Chrabat', 6, 7)], {win:302, zombie:true, note:'If a Chrabat wounds you, roll two dice: over your Skill and its tongue entangles you (Skill -2) until you next wound it.'}));
def(368, to(108));
def(369, ch('The sentry lies dead.', ['Step into the waiting-room', 249], ['Scurry along the narrow corridor', 87]));
def(370, end('dead', 'Digested by a subterranean jelly.'));
def(371, ch('Senyakhaz escapes into the mirror.', ['Follow her through the mirror', 363], ['Leave the room', 169]));
def(372, to(245));
def(373, to(255));
def(374, ch('A barrel marked Potion.', ['Take a swig', 98], ['Go straight down the stairs', 40]));
def(375, to(396));
def(376, ch('A landing.', ['Go down the stairs', 300], ['Continue along the corridor', 40]));
def(377, ch('Explore elsewhere.', ['The Temple Quarter', 195], ['The Merchants\u2019 Quarter', 32], ['Neuburg Keep', 289]));
def(378, ch('The Trident pulses.', ['Evade him and taunt him', 180], ['Fight', 241]));
def(379, luck(142, 60));
def(380, end('dead', 'You become a young tree.'));
def(381, end('dead', 'The box is destroyed: Xakhaz is safe, and the reckoning is postponed.'));
def(382, ch('The globe cools.', ['The massive metal door', 243], ['The small wooden door', 373], ['The larger wooden door', 55]));
def(383, pay(1), prov(3), to(280));
def(384, fn('stewTray'));
def(385, fn('wpLose', {n:1}), ch('Out of the tower.', ['Follow the perimeter path', 11], ['Cut a path to the central clearing', 319]));
def(386, end('dead', 'You are Vlax the Slayer now.'));
def(387, st(4, 'good food'), ch('The storeroom.', ['Try the other door', 115], ['Go back and try the right-hand door', 6]));
def(388, ch('Squeaking from the depths.', ['Turn back to the main passage', 248], ['Continue down', 272]));
def(389, fn('wpTest', {y:201, n:310, bonus:'talisman'}));
def(390, st(-1, 'the girl\u2019s knife'), fight(foe('Gamine Thief', 4, 3), {rounds:1, win:[ch('She escapes into the crowd.', ['Follow her', 358], ['Continue your quest for food', 149])], after:[ch('She escapes into the crowd.', ['Follow her', 358], ['Continue your quest for food', 149])]}));
def(391, iff('has:Trident of Skarlos', to(238), to(174)));
def(392, ch('A slim chance to escape.', ['Sprint into the dark', 88], ['Follow your captors', 227]));
def(393, end('dead', 'Far from Neuburg amid a hostile crowd.'));
def(394, fight(foe('Unknown Assailant', 5, 8), {win:[ch('The dead Ogre wears a huge white bonnet.', ['Try it on', 133], ['Inspect it first', 209], ['Climb the stairs', 51])]}));
def(395, end('dead', 'The spiders\u2019 venom.'));
def(396, ch('The Dwarf\u2019s advice.', ['The secret passage to the cellars', 25], ['The battlements', 282]));
def(397, end('dead', 'A last stand at the gate.'));
def(398, ch('Huw asks for a treasure.', ['Offer him Baron Tholdur\u2019s ring', [drop('Jeweled Ring'), to(344)], 'has:Jeweled Ring'], ['Say you have no such treasure', 191], ['Attack him', 86]));
def(399, to(119));
def(400, end('win', 'You have saved Neuburg.'));
const PG0 = 12, PGN = 131;
const PG = [0, 13, 13, 13, 13, 14, 14, 15, 15, 15, 16, 16, 16, 16, 17, 17, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 25, 25, 26, 26, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 39, 39, 39, 40, 40, 41, 41, 41, 43, 43, 43, 43, 43, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 60, 60, 60, 61, 61, 61, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 67, 67, 68, 68, 68, 68, 69, 69, 70, 70, 70, 70, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 80, 80, 81, 81, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 84, 84, 84, 84, 84, 85, 85, 85, 85, 86, 86, 86, 86, 87, 87, 87, 88, 88, 89, 89, 89, 89, 90, 90, 90, 91, 91, 92, 92, 93, 93, 93, 94, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 97, 98, 98, 99, 99, 99, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 113, 113, 113, 114, 114, 114, 114, 114, 115, 115, 115, 116, 116, 116, 116, 117, 117, 117, 117, 117, 117, 117, 118, 119, 119, 119, 120, 120, 120, 120, 121, 121, 122, 122, 122, 122, 123, 123, 123, 123, 124, 124, 124, 124, 124, 125, 125, 125, 125, 125, 126, 126, 126, 127, 128, 128, 128, 129, 129, 129, 129, 130, 130, 130, 131];
const PE = [0, 13, 13, 13, 14, 14, 15, 15, 15, 15, 16, 16, 16, 17, 17, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 25, 25, 25, 26, 26, 27, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 41, 41, 41, 42, 43, 43, 43, 43, 43, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 59, 59, 60, 60, 60, 60, 61, 61, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 67, 67, 67, 68, 68, 68, 69, 69, 70, 70, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 79, 79, 80, 80, 80, 81, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 83, 84, 84, 84, 84, 84, 85, 85, 85, 85, 86, 86, 86, 86, 87, 87, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 91, 92, 92, 92, 93, 93, 94, 94, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 103, 103, 103, 103, 104, 104, 104, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 113, 113, 113, 114, 114, 114, 114, 115, 115, 115, 115, 116, 116, 116, 116, 117, 117, 117, 117, 117, 117, 118, 118, 119, 119, 119, 120, 120, 120, 121, 121, 122, 122, 122, 122, 122, 123, 123, 123, 124, 124, 124, 124, 124, 124, 125, 125, 125, 125, 125, 126, 126, 127, 127, 128, 128, 128, 129, 129, 129, 130, 130, 130, 130, 131];
const hasI = (c, n) => inv(c).includes(n);
const WPN = {trident:{n:'Trident of Skarlos', sk:2}, mace:{n:'Silver-spiked Mace', sk:-1, dmg:4}, ice:{n:'Ice Sword', sk:2}, axe:{n:'Runic Axe', sk:2}};
const HUMAN = /Swordsman|Guard|Cernic|Senyakhaz|Urchin|Grocer|Thief|Girl|Woman|Maiden/;
const RULINGS = [
  ['Willpower', 'Rolled at the start: one die plus 6. A test is two dice against your Willpower, which then drops by 1, like Luck. If your Willpower is below 6 and you fail a test, you lose your sanity: the adventure ends.'],
  ['The Talisman of Loth', 'Where the book lets you reveal it in a fight, the guide reveals it at once and lowers the foe\u2019s Skill as the section says.'],
  ['Special weapons', 'You fight with the last special weapon you took (it replaces your sword): Trident +2 Skill and 2 extra Stamina damage to humans, 4 to anything else; mace -1 Skill and 4 damage; Ice Sword +2 Skill and 1 Stamina each fight; Runic Axe +2 Skill, and you may never escape (do not take the Escape button).'],
  ['The Vitriol Essence (224)', 'His Stamina is half lost in the binding of this copy; it looks like a 4 (he is weaker than at first), and the guide uses 4.'],
  ['The Giant Spiders (204)', 'Their Stamina is half lost in the binding of this copy; it looks like an 8, and the guide uses 8.'],
  ['The Angry Grocer (186)', 'His Stamina is lost in the binding of this copy: the guide uses 7.'],
  ['The Luminous Warrior (241)', 'His Stamina is lost in the binding of this copy (a 1 and one more figure): the guide uses 14.'],
  ['Wine (84)', 'Your Skill is 2 lower until you next eat a portion of food.']
];
const F_ = c => F0(c);
const wpNow = c => num(F0(c).wp);
const fnx = {
  wpRoll(c, s, h){ return [{t:'dice', d:'1d6', k:'wpr', q:'Roll one die for your Willpower (add 6)'}, fn('wpSet')]; },
  wpSet(c, s, h){ const F = F0(c); F.wp = F.wpI = 6 + num(F.wpr); h.say(c, `Willpower ${F.wp}.`); return []; },
  wpTest(c, s, h){ return [{t:'dice', d:'2d6', k:'wr', q:`Test your Willpower: ${wpNow(c) + (s.bonus && hasI(c, 'Talisman of Loth') ? 2 : 0)} or less succeeds`}, fn('wp2', {y:s.y, n:s.n, bonus:s.bonus})]; },
  wp2(c, s, h){ const F = F0(c), before = wpNow(c), lim = before + (s.bonus && hasI(c, 'Talisman of Loth') ? 2 : 0), ok = num(F.wr) <= lim; F.wp = Math.max(0, before - 1);
    h.say(c, `${ok ? 'Successful' : 'Unsuccessful'}. Willpower now ${F.wp}.`);
    if(!ok && before < 6) return [end('dead', 'Your Willpower was below 6: you lose your grip on sanity.')];
    return [to(ok ? s.y : s.n)]; },
  wpLose(c, s, h){ const F = F0(c); F.wp = Math.max(0, wpNow(c) - s.n); h.say(c, `Willpower ${F.wp}.`); return []; },
  wpGain(c, s, h){ const F = F0(c); F.wp = Math.min(num(F.wpI), wpNow(c) + s.n); h.say(c, `Willpower ${F.wp}.`); return []; },
  ordealReward(c, s, h){ const F = F0(c); c.stI = num(c.stI) + 1; F.wpI = num(F.wpI) + 1; c.st = Math.min(c.stI, num(c.st) + 2); F.wp = Math.min(F.wpI, wpNow(c) + 2); h.say(c, `Initial Stamina ${c.stI}, Initial Willpower ${F.wpI}; Stamina ${c.st}, Willpower ${F.wp}.`); return []; },
  initDown(c, s, h){ const k = s && s.sk ? s.sk : 1; c.skI = num(c.skI) - k; c.sk = Math.min(num(c.sk), c.skI); if(!(s && s.sk)){ c.stI = num(c.stI) - 1; c.st = Math.min(num(c.st), c.stI); } h.say(c, 'Your Initial scores are lowered.'); return []; },
  eight(c, s, h){ return [{t:'dice', d:'8d6', k:'e8', q:'Roll one die eight times'}, fn('eight2', s)]; },
  eight2(c, s, h){ const v = x => x === 'wp' ? wpNow(c) : num(c[x]); const tot = v(s.a) + v(s.b), r = num(F0(c).e8); h.say(c, `You rolled ${r} against ${tot}.`); return [to(r < tot ? s.y : s.n)]; },
  climb(c, s, h){ return [fn('eight', {a:'wp', b:'st', y:298, n:219})]; },
  five(c, s, h){ return [{t:'dice', d:'5d6', k:'e5', q:'Roll five dice'}, fn('five2', s)]; },
  five2(c, s, h){ const tot = num(c.sk) + num(c.lk), r = num(F0(c).e5); h.say(c, `You rolled ${r} against ${tot}.`); return [to(r < tot ? s.y : s.n)]; },
  kick(c, s, h){ F0(c).kk = 0; F0(c).kn = 0; return [fn('kick1')]; },
  kick1(c, s, h){ const F = F0(c); if(num(F.kn) >= 3) return [to(num(F.kk) >= 2 ? 291 : 15)]; return [{t:'dice', d:'2d6', k:'kr', q:`Kick ${num(F.kn) + 1} of 3: roll two dice (less than your Skill counts)`}, fn('kick2')]; },
  kick2(c, s, h){ const F = F0(c); F.kn = num(F.kn) + 1; if(num(F.kr) < num(c.sk)) F.kk = num(F.kk) + 1; return [fn('kick1')]; },
  dwarfMeal(c, s, h){ const p = num(c.prov); const o = [['Do not eat or give food', [to(396)]]];
    if(p >= 1) o.push(['Eat a meal yourself only', [prov(-1), st(4, 'a meal'), to(396)]], ['Give food to the Dwarf only', [prov(-1), to(334)]]);
    if(p >= 2) o.push(['Eat and give the Dwarf a meal', [prov(-2), st(4, 'a meal'), to(334)]]);
    if(p === 1) o.push(['Share your one portion with him', [prov(-1), st(2, 'half a meal'), to(334)]]);
    return [ch('Eat, and feed the Dwarf?', ...o)]; },
  shoutName(c, s, h){ return [ch('Which name did you call out?', ['Oiden', [to(356)]], ['Xakhaz', [to(258)]], ['Tholdur, or another name', [to(379)]])]; },
  eatQ(c, s, h){ if(F0(c).noFood || num(c.prov) < 1) return []; return [ch('Eat a meal of Provisions now?', ['Eat (+4 Stamina)', [prov(-1), st(4, 'a meal')]], ['Not now', []])]; },
  noGold(c, s, h){ c.gold = 0; return []; },
  setGold(c, s, h){ c.gold = s.n; h.say(c, `You have ${s.n} Gold Pieces.`); return []; },
  weapon(c, s, h){ const F = F0(c), w = WPN[s.w]; F.wpn = s.w; if(!hasI(c, w.n)) c.inv = inv(c).concat([w.n]); h.say(c, `You fight with the ${w.n} now.`); return []; },
  globeToEmerald(c, s, h){ const out = [prov(-2)]; if(hasI(c, 'Green Globe')) out.push(drop('Green Globe'), item('Emerald')); return out; },
  robbed(c, s, h){ c.prov = 0; c.gold = 0; c.inv = inv(c).filter(x => !['Green Globe', 'Talisman of Loth', 'Emerald'].includes(x)); h.say(c, 'She takes your food, your gold, and any globe, Talisman and emerald.'); return []; },
  steal(c, s, h){ return [luck([prov(1), to(280)], [to(75)])]; },
  bribe(c, s, h){ const o = []; if(hasI(c, 'Jeweled Ring')) o.push(['The jeweled ring', [drop('Jeweled Ring'), to(97)]]); if(hasI(c, 'Emerald')) o.push(['The emerald', [drop('Emerald'), to(97)]]); if(num(c.gold)) o.push(['Your Gold Pieces', [fn('noGold'), to(97)]]);
    o.push(['Fight instead', [to(239)]], ['Surrender', [to(49)]]); return [ch('What will you offer?', ...o)]; },
  stewTray(c, s, h){ const o = [['Leave the stew and the tray', [to(267)]], ['Eat the stew', [st(4, 'the stew'), to(267)]], ['Carry the tray and pot', [item('Tray and Pot'), to(267)]]];
    if(hasI(c, 'Orcsbane')) o.push(['Season it with Orcsbane and carry it', [drop('Orcsbane'), item('Tray and Pot'), flag('orcsbane'), to(267)]]); return [ch('The stew.', ...o)]; },
  /* fight hooks */
  vitriol(c, st, f, h){ const x = f.foes[0], F = F0(c); if(x.st <= 2){ return [to(112)]; } if(f.last && f.last.t === 'wound'){ F.k_vit = x.st; return [to(st.vitTo || 230)]; } },
  vlod(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && !(f.last && f.last.t === 'hit')){ x.sk += 2; h.say(c, `The Vlodblad grows limbs: Skill ${x.sk}.`); } },
  drain1(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && hasI(c, 'Talisman of Loth')){ x.st -= 1; h.say(c, `The Talisman saps the warrior: Stamina ${x.st}.`); } },
  gap6(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st - num(c.st) >= 6) return [to(74)]; }
};
const fnDice = {};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your armor, your sword and your backpack, no food and very little money; a jeweled gold ring from Baron Tholdur is hidden in your belt.'), fn('wpRoll'), to(1));
const book0 = {id:'ff:25', sys:'ff', title:'Beneath Nightmare Castle', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:[], eatAny:4, potion:false,
  prov0:0, gold0:0, kit:['Jeweled Ring'],
  kitText:'Armor, sword and backpack; no food, no potion. A jeweled ring from Baron Tholdur is hidden in your belt. Roll for Willpower when you begin.',
  startLine:'You come down from the hills to Neuburg, where your old friend Baron Tholdur is Margrave.',
  use:{'Potion of Skill (one fight)':{fight:false, x:'You drink Huw\u2019s potion: +4 Skill for your next fight', fn:(c) => { F0(c).pot4 = 1; }}},
  onEnter(c, id){ const F = F0(c); if(F.drunk && F.provD != null && num(c.prov) < F.provD){ delete F.drunk; delete F.provD; } if(F.drunk && F.provD == null) F.provD = num(c.prov); return []; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; }
    if(st.nakhaz && F.nakhazHurt){ f.foes[0].st = 10; f.foes[0].sk = 9; }
    if(st.onRound === 'vitriol' && F.k_vit != null){ f.foes[0].st = F.k_vit; delete F.k_vit; }
    if(F.wpn === 'ice'){ c.st = num(c.st) - 1; h.say(c, 'The Ice Sword\u2019s blade costs you 1 Stamina.'); }
    if(F.pot4){ f._pot4 = 1; delete F.pot4; }
    if(hasI(c, 'Talisman of Loth') && (st.talisman || st.talisman1 || st.nakhaz)){ const d = st.talisman ? 2 : 1; f.foes.forEach(x => { x.sk -= d; }); h.say(c, `You reveal the Talisman of Loth: Skill -${d}.`); } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), w = WPN[F.wpn];
    if(kind === 'sk'){ if(w) v += w.sk; if(F.drunk) v -= 2; if(F.weak4 && /Senyakhaz/.test(x && x.n || '')) v -= 4; if(f && f._pot4) v += 4; if(st && st.yman && f && num(f.rnd) >= 1) v -= 2; }
    if(kind === 'dmg' && w){ if(F.wpn === 'mace') v = 4; if(F.wpn === 'trident'){ const fo = f && f.foes.find(y => y.st > 0); v += fo && HUMAN.test(fo.n) && !/Skarlos/.test(fo.n) ? 2 : 4; if(st.nakhaz) v += 1; } }
    if(kind === 'dmg' && st && st.zombie) v = Math.max(1, Math.floor(v / 2));
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Willpower', `${wpNow(c)} / ${num(F.wpI)}`]);
    if(F.wpn) r.push(['Weapon', WPN[F.wpn].n]);
    if(F.drunk) r.push(['Wine', 'Skill -2 until you eat']);
    if(F.noFood) r.push(['Potion of appetite', 'you cannot eat']);
    return r; }
};
window.BOOKS.ff25 = book0;
})();
