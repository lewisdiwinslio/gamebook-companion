
/* Shipwreck Isle, with Jason */
def(137, ch('A ships\u2019 graveyard of reefs; on a hill, a golden sheep.', ['Try to reach Shipwreck Isle', 49], ['Try another destination', 37]));
def(37, die('\u2018Not land?\u2019 A trusty belaying pin cracks your skull.'));
def(49, note('The Golden Fleece, with the sheep inside: Jason comes with you in the rowboat.'), to(39));
def(39, fn('isle39'));
def(51, ch('An imposing, drunkenly designed mansion by the shore. No guards, no sound.', ['Enter', 96], ['Back to 39', 39]));
def(96, ch('The floor feels rough; the door falls in; the wall shakes.', ['Investigate further', 78], ['Back to 39', 39]));
def(78, die('The whole jerry-built place caves in.'));
def(61, iff('f:no61', [note('You may never visit the ruined castle again.'), to(39)], [ch('A grim castle; invisible arrows hiss past.', ['Go on', 126], ['Turn back to 39', 39])]));
def(126, iff('f:archer', [to(173)], [ch('A haunted ruin, and the Phantom Archer approaches.', ['Stay and deal with the spook', 84], ['Back to 39', 39])]));
def(84, fight([{n:'Phantom Archer', lp:35, hit:8, halfLP:true, id:'archer'}], {fr:false, note:'His touch takes half your current LIFE POINTS whatever the dice show: he can knock you out, never kill you.', noDie:true,
  win:[flag('archer'), to(173)], ko:[flag('no61'), note('You come to at 39, forever debarred from the ruined castle.'), to(39)]}));
def(173, once('balloon', item('hot air balloon'), note('A hot air balloon: it will fly you to any of the other places on this island.')), ch('Fly the balloon to:', ['The mansion', 51], ['The farm', 112], ['The village', 65], ['The cottage', 120], ['The well', 97], ['The lake', 88]));
def(112, ch('A farm, a rosy-cheeked woman, and chickens eyeing you hungrily.', ['Accept her invitation', 132], ['Refuse it', 140]));
def(132, note('Scones and strong purple wine: you sink into darkness.'), to(114));
def(114, roll('How hard is the lock? Two dice', 2, [], {k:'lock114', luck:false}), fn('cell114'));
def(159, note('Free!'), to(39));
const FERRET = i => ({n:`Ferret ${i}`, lp:4, hit:6, dmg:1});
def(140, iff('f:farm', [to(123)], [note('Twelve giant Ferrets masquerading as Chickens: you and Jason fight six each.'),
  fight([1,2,3,4,5,6].map(FERRET), {fr:false, win:[fn('asJason', {go:1}), fight([7,8,9,10,11,12].map(FERRET), {fr:false, you:{hit:5, noWeapons:true, noArmour:true, noMagic:true}, note:'Jason fights his six (25 LIFE POINTS, hits on 5, dice damage).', win:[fn('asJason', {go:0}), fight([{n:'the farm woman', lp:20, hit:6, evil:12, id:'witch140'}], {fr:false, note:'On a 12 she slays you with the Evil Eye; otherwise her fists do the dice damage.', win:[flag('farm'), to(123)]})]})]})]));
def(123, once('farm', {t:'count', k:'pot', n:3}, {t:'count', k:'anti', n:1}, item('caul'), note('A healing potion (three doses), an anti-poison potion that cures one poisoning, and a caul: it will save you from drowning.')), to(39));
def(65, iff('f:boar', [ch('The pigsty.', ['Search it', 76], ['Back to 39', 39])], [fight([{n:'Boar', lp:35, hit:5, dmg:3, id:'boar'}], {note:'The village is a pigsty, and the Boar attacks you, not Jason.', win:[flag('boar'), ch('The Boar is dead.', ['Back to 39', 39], ['Search the sty', 76])]})]));
def(76, key('76'), note('A little golden key in the sty.'), to(39));
def(120, ch('A cottage with a moat, and a narrow wooden walkway to the door.', ['Cross the walkway', 87], ['Back to 39', 39]));
def(87, iff('f:harpies', [to(160)], [fight([1, 2, 3].map(i => ({n:`Harpy ${i}`, lp:25, hit:5, dmg:3, id:'harpy' + i})), {bribe:3, bribeEach:true, you:{hit:8}, note:'Swooping in three dimensions: you need 8 or more to hit them.', win:[flag('harpies'), to(160)]})]));
def(160, iff('!f:in160', [flag('in160'), note('Bigger inside than outside: a marble hall, and a framed plan of the place (Plan 2). Go from room to room through the doors.')], []), P2(160));
def(80, fn('amazons'));
def(98, iff('f:king', [note('The King\u2019s Bedchamber is open.'), to(197)], [roll('Pick the lock of the King\u2019s Bedchamber: 5 or 6', 1, [[1, 4, [flag('no98'), note('You must go back down: the Amazons have been replaced, and this door will never open for you now.'), unflag('amazons'), to(80)]], [5, 6, [flag('king'), to(197)]]])]));
def(197, once('illusion', item('Illusion Spell scroll'), note('The Illusion Spell: 11 or 12 on two dice raises a flamestorm that destroys every enemy who believes it (one die each: above 3 believes). No cost, as often as you like, but a foe who disbelieves is never fooled again.')),
  unflag('amazons'), note('Back down to 80, where new Amazon Guards stand at the foot of the stairs.'), to(80));
def(110, ch('A corridor of glass cases full of silver and jade ornaments.', ['Snaffle the ornaments', 198], ['Leave them', [P2(110)]]));
def(198, ch('Breaking the glass brings hundreds of guards.', ['Fight them', 180], ['Surrender', 190]));
def(180, roll('Six 6s in a row with one die? First throw', 1, [[1, 5, [fn('guards180')]], [6, 6, [fn('six180', {n:1})]]]));
def(190, note('They carry you off to a cell.'), to(114));
def(89, ch('A blue temple: two crystal pillars, blue light between them, and a crystal chalice on the altar.', ['Leave the way you came', [P2(89)]], ['Drink, walking through the blue light', 176], ['Drink, going round the pillars', 130]));
def(176, flag('tonic'), note('The next time you fight, your opponent scores only half the damage the dice show.'), P2(89));
def(130, flag('weak'), iff('!f:got_weak', [flag('got_weak'), item('weakening liquid')], []), note('Foul: in your next fight you score only half the damage you hit. Thrown at a monster (6 or more), the rest of it does the same to the monster for that fight.'), P2(89));
def(136, iff('f:teeth', [note('The old man has gone back to his inventories.'), P2(136)], [ch('A frail old man in the study: \u2018You\u2019d better shove off.\u2019 (15 LIFE POINTS at most, needs 8 to hit, misses every second blow, unarmed.)', ['Try for a Friendly Reaction', [fr([to(158)], [note('Not friendly.'), ch('The old man.', ['Fight him', 195], ['Shove off', [P2(136)]])])]], ['Fight him and get it over with', 195], ['Shove off', [P2(136)]])]));
def(158, flag('teeth'), {t:'count', k:'teeth', n:3}, note('Three Dragon\u2019s Teeth. In a fight, use your strike to sow one or more; after your foe strikes, 6 or more on two dice and a warrior (30 LIFE POINTS, +3 sword, armor 3) grows from each, to fight for you to the death. They turn into buttercups after one fight.'), P2(136));
def(195, note('\u2018Scransion Azumopath Nectanebo Dumkoff!\u2019 A whirlwind carries you back aboard the Argo.'), CHART);
def(149, ch('A dining room laid for a banquet.', ['Sample the goodies', 174], ['Leave', [P2(149)]]));
def(174, note('A huge contingent of guards surprises you.'), to(114));
def(138, note('An opulent living room, and a guard with a club.'), to(114));
def(106, fn('dice106'));
def(146, note('A cloakroom.'), P2(146));
def(152, note('A loo, and it is empty.'), P2(152));
def(104, iff('f:axe', [], [ch('A fuel store, and a very sharp axe, too unwieldy to fight with.', ['Take the axe', [flag('axe'), item('axe')]], ['Leave it', [flag('axe')]])]), ch('The fuel store.', ['Search further', 94], ['Back to 160', [P2(104)]]));
def(94, key('94'), note('A little golden key.'), P2(104));
def(97, ch('The well is across a marsh, and quicksand.', ['Try to reach the well: 8 or more', [roll('Reach the well', 2, [[2, 7, [note('Into the quicksand!'), roll('Jason pulls you out: 5 or 6', 1, [[1, 4, [die('The quicksand sucks you down.')]], [5, 6, [note('Rescued.'), to(97)]]])]], [8, 12, [to(41)]]])]], ['Back to 39', 39]));
def(41, ch('Scummy water, oozing slow bubbles.', ['Drink it', 56], ['Back to 39', 39]));
def(56, roll('A healing draught: two dice of LIFE POINTS', 2, [], {heal:true, why:'the well', luck:false}), note('Its power fades if you carry it away, but you can come back via 39.'), to(39));
def(88, ch('Sheep grazing on a still, dark lake, and a glint of gold.', ['Dive in and swim', [fn('swim88')]], ['Walk across', 59], ['Look for a boat', 69]));
def(46, die('Splud... crunch: a broken neck.'));
def(69, roll('The boat\u2019s weight: one die', 1, [], {k:'boatW', luck:false}), roll('You and Jason lift: one die each', 2, [], {k:'lift', luck:false}), fn('lift69'));
def(43, note('The boat will not move an inch, for you or for Jason.'), to(88));
def(59, iff('f:sheep', [note('The lake is only an illusion of a lake.'), to(39)], [note('The lake is an illusion; a giant Ram thunders at you.'),
  fight([{n:'giant Ram', lp:30, hit:5, dmg:4, id:'ram'}], {jason:true, note:'Jason fights beside you (25 LIFE POINTS, hits on 5): your roll, his roll and the Ram\u2019s make one round.', win:[fn('ramRounds'), to(42)]})]));
def(42, roll('The sheep\u2019s speed: two dice', 2, [], {k:'sheepV', luck:false}), roll('You and Jason chase: two dice', 2, [], {k:'chase', luck:false}), fn('chase42'));
def(75, flag('sheep'), note('The Golden Sheep is Princess Media in a yellow sweater; Jason gets the sweater, and his heart is stolen.'), to(39));

/* Maiden Call */
def(118, ch('A deep-water harbor, but the crew refuse to go ashore: \u2018It be the women.\u2019', ['Visit the island alone', 111], ['Pick another destination', [CHART]]));
def(111, roll('Compelled to roll: 5 or 6 and the singing takes you', 1, [[1, 4, [to(127)]], [5, 6, [to(116)]]]));
def(116, die('Rooted to the spot by the singing, smiling, until you starve.'));
const SIREN = n => fn('siren', {to:String(n)});
def(127, ch('You landed on the south coast. Each new section of this island makes you roll: a 6 and the singing takes you (116).', ['North', [SIREN(81)]], ['West', [SIREN(93)]], ['East', [SIREN(170)]], ['Back to the ship', [CHART]]));
def(81, ch('Two well-educated little birds: how many eyes has the Cyclops?', ['One', 99], ['Two', 157], ['Three', 181]));
def(99, key('99'), note('Clarence drops a small gold key into your hand.'), to(127));
const HARPY = (n) => fight([{n:'Harpy, their big sister', lp:30, hit:5, dmg:3, id:'harpy' + n}], {you:{add:-2}, note:'Airborne: every roll you make to hit is 2 less.', win:111});
def(157, HARPY(157));
def(181, HARPY(181));
def(93, ch('A black boat with no sail and no oars on the western coast.', ['Get in', 166], ['Trudge back to 127', [SIREN(127)]]));
def(166, ch('Beached on a tiny rock with a folded parchment of boat-building diagrams (Appendix IV).', ['I have made the paper boat', [item('folding boat'), note('The folding boat: from an island you have finished with, sail it to the next nearest island without the navigation roll.'), CHART]], ['I cannot make it', [die('You rot on the rock.')]]));
def(170, ch('A great stone head with three levers and a riddle: only one may be pulled safely.', ['Pull Lever 1', 202], ['Pull Lever 2', 178], ['Pull Lever 3', 186], ['Leave them: back to 127', [SIREN(127)]], ['Leave them: back to the ship', [CHART]]));
def(178, once('lever', gold(3500, 'the statue\u2019s mouth'), item('talisman')), note('The talisman takes one off an opponent\u2019s first dice roll in a fight.'), ch('The statue.', ['Back to 127', [SIREN(127)]], ['Back to the ship', [CHART]]));
const TOPPLE = roll('The statue topples: 10 or more and you escape', 2, [[2, 9, [die('Squashed by the statue.')]], [10, 12, [note('You escape, but your nerves send you straight back to your ship.'), CHART]]]);
def(186, TOPPLE);
def(202, TOPPLE);

/* Lost Island and the end */
def(122, fn('lost122'));
def(153, note('The tenth key turns, the door opens, and green arrows light the way.'), ch('The corridor branches; the arrows go right.', ['Follow the arrows', 196], ['Turn left', 119]));
def(119, ch('A steep, glistening slope.', ['Go on, cautiously', 192], ['Go back and follow the arrows', 196]));
def(192, note('Down a chute into magical darkness, and a Voice thinking of a number.'), secret('The Voice\u2019s number: work it out and turn to that section', 187, [die('Lost in the magical darkness for ever.')]));
def(187, note('A word in your ear: the Voice can tell you where to find Excalibur.'), to(196));
def(196, note('Merlin, with a bandage round his head: the magic you need is in the pyramid. Watch out for the Mummy.'), to(203));
def(203, fight([{n:'Mummy', lp:33, hit:4, mummy:true, id:'mummy'}], {fr:false, you:{add:-5}, mummy:true, note:'Every roll you make to hit is 5 less. His touch is poison: after his first hit you lose 5 more every round.', dead:[fn('mummyDead')], win:[item('ebony staff'), end('win', 'With the ebony staff you rout the Saxons without a drop of blood shed. Pip has done it again!')]}));

/* Dragon Island */
def(128, note('A volcanic husk, honeycombed with caves; you go in alone.'), to(199));
def(199, ch('A cavern strewn with mining tools and dwarven skeletons.', ['East', 162], ['North-west', 169], ['Back to the ship', [CHART]]));
def(162, ch('A heap of luminous green monster manure.', ['North', 183], ['North-east', 177], ['Search the manure', 154], ['Back to 199', 199]));
def(154, note('More manure, and you are luminous green.'), to(162));
def(183, iff('f:nug', [note('You have collected the nuggets.')], [flag('nug'), roll('How many nuggets: two dice, doubled', 2, [], {k:'nugN', luck:false}), roll('The value of each: two dice times 50', 2, [], {k:'nugV', luck:false}), fn('nuggets')]), to(162));
def(177, note('A dead end, and a rhyme on the wall about the rainbow.'), to(162));
def(169, iff('f:thern', [ch('The cavern of the Rock Thern.', ['North', 191], ['East', 199])], [fight([{n:'Rock Thern', lp:15, hit:5, dmg:5, arm:6, slow:true, id:'thern'}], {roof:true, note:'Scales take 6 off every blow; it is slow, so you strike twice for each of its strikes. Every blow risks the roof: two dice, 2 or 3 and the cave-in kills you both.', win:[flag('thern'), ch('The Thern is dead.', ['North', 191], ['East', 199])]})]));
def(191, ch('An empty cavern whispering \u2018Go back\u2019.', ['To 169', 169], ['To 101', 101]));
def(101, fn('rex'));
def(115, ch('A cavern of apple-mint moss.', ['Nibble the moss', 156], ['To 101', 101], ['To 83', 83]));
def(156, iff('f:moss', [note('The moss works only once.')], [flag('moss'), full('the moss')]), ch('The moss cavern.', ['To 101', 101], ['To 83', 83]));
def(83, iff('f:egg', [note('The box is open and empty.'), to(115)], [ch('A blue-green egg in a box with red, green and blue squares on the lid.', ['Red, green, blue', 164], ['Green, red, blue', 175], ['Blue, red, green', 188], ['Red, blue, green', 121], ['Green, blue, red', 134], ['Blue, green, red', 108])]));
const BABY = fight([{n:'Babysaurus Rex', lp:50, hit:5, dmg:4, arm:2, id:'baby'}], {fr:false, note:'Never friendly, too innocent for bribes; 2 off every damage you score.', win:[flag('egg'), key('egg'), note('A tiny golden key in the eggshell.'), to(115)]});
for(const n of [108, 121, 134, 175, 188]) def(n, BABY);
def(164, flag('egg'), key('egg'), note('The baby licks your hand and bounds off; a tiny golden key in the eggshell.'), to(115));

/* Skull Island */
def(109, note('Alone on the island of creeping shadows; a shadow clutches your ankle.'), roll('How many Shadows: one die', 1, [], {k:'shadN', luck:false}), fn('shadows'));
def(117, ch('Twisted rocks everywhere, and the cave near the centre.', ['Explore the cave', 124], ['Leave it', 172]));
def(172, roll('Find your way back to the rowboat: 8 or more', 2, [[2, 7, [note('In a circle, back to the cave.'), to(117)]], [8, 12, [CHART]]]));
def(124, ch('A cave that smells of old socks; two tunnels, and \u2018Help\u2019 by the right-hand one.', ['The right-hand tunnel', 167], ['The left-hand tunnel', 189], ['Back to the ship', [CHART]]));
def(167, ch('A large sleepy snake: \u2018One step further and I\u2019ll fang you.\u2019', ['One step further', 193], ['Back, and the other tunnel', 189]));
def(193, ch('Gopi Krishna the mongoose karate-kicks the snake, and offers his services: 10 Gold Pieces for every new section you visit together. He avoids other fights but puts paid to any snake or serpent.', ['Hire Gopi', [flag('gopi')]], ['Leave him here', [unflag('gopi')]]),
  ch('Gopi.', ['Back to 124, and the left-hand tunnel', 189], ['Back to the ship', [CHART]]));
def(189, iff('f:cyclops', [to(184)], [fight([{n:'Cyclops', lp:50, hit:5, dmg:8, id:'cyclops'}], {fr:false, note:'Never bribed, never friendly.', win:[flag('cyclops'), to(184)]})]));
def(184, key('184'), note('A tiny golden key in the cooking pot.'), ch('The Cyclops\u2019s cave.', ['Back to 124, and the right-hand tunnel', 167], ['Back to the ship', [CHART]]));

/* the Five Fingers */
def(85, ch('Nothing on this island but a well shaft in the north-west.', ['Examine the old well', 129], ['Back to the ship', [CHART]]));
def(129, iff(['has:Rope (50ft coil)', 'has:Grappling hook'], [note('Rope and grappling hook: you climb down safely.'), to(201)], [ch('A deep, narrow shaft: rope and grappling hook would make it safe.', ['Risk it: above 6', [roll('Climb down without them', 2, [[2, 6, [die('You fall all the way down.')]], [7, 12, [to(201)]]])]], ['Go back to the ship for them', [CHART]])]));
def(201, key('201'), note('A bubble at the bottom of the well, a note in code, and a tiny golden key.'), CHART);
def(102, ch('Nothing on this island, until you see a tiny golden key, and a multicoloured beetle beside it.', ['Take the key', 161], ['Take the beetle', 194], ['Leave them both', [CHART]]));
def(161, lp(-1, 'the beetle'), key('161'), flag('beetle'), note('The beetle bite: in your next fight, and for the rest of the adventure, you have only 25 LIFE POINTS and hit on 7, but opponents strike only every second round.'), CHART);
def(194, item('multicoloured beetle'), CHART);
def(79, ch('Pinkie Island: a trilithon with a blue light, and a ring fort with a green light to the north.', ['The ring fort', 179], ['The trilithon', 91], ['Back to the ship', [CHART]]));
def(179, iff('f:hydra', [to(168)], [iff('f:gopi', [note('A seven-headed snake: Gopi puts paid to it at once.'), flag('hydra'), to(168)],
  [ch('A seven-headed Hydra guards a small casket.', ['Go for the casket', [fight([1,2,3,4,5,6,7].map(i => ({n:`Hydra head ${i}`, lp:10, hit:6, dmg:1})), {fr:false, headsFirst:true, note:'All seven heads strike, one after another, before each of your turns.', win:[flag('hydra'), to(168)]})]], ['The trilithon instead', 91], ['Back to the ship', [CHART]])])]));
def(168, key('168'), note('A very tiny golden key in the casket.'), ch('The ring fort.', ['The trilithon', 91], ['Back to the ship', [CHART]]));
def(91, ch('A sheet of blue light between the stones.', ['Enter the blue light', 185], ['Back to 79', 79]));
def(185, note('Teleported back aboard the Argo.'), CHART);
def(142, ch('Long John Silver, marooned through a Time Warp, with a chest of gold doubloons.', ['Fight him for the gold', 133], ['Carry his bribe to Merlin', 163]));
def(133, iff('f:silver', [note('Silver is dead.'), CHART], [fight([{n:'Long John Silver', lp:35, hit:5, dmg:3, pistol:true, id:'silver'}, {n:'Pollyrotten parrot', lp:50, hit:4, dmg:4, id:'polly'}], {fr:false, alt:true, note:'His flintlock fires once (6 or more: 25 damage), then his crutch hits on 5 for +3. He and the Pollyrotten strike at you in turn.', win:[flag('silver'), gold(5000, 'the chest'), key('142'), CHART]})]));
def(163, iff('!f:got_163', [flag('got_163'), gold(100, 'Silver\u2019s bribe for Merlin'), item('bottle of grog'), key('142')], []), note('A bottle of grog and a tiny golden key, stolen from Blind Pew.'), CHART);
def(147, ch('A bald, ugly giant of a warrior tied to a stake: a princess wants to marry him.', ['Believe him and release him', 165], ['Do not believe him', 182]));
def(165, ch('A beautiful young woman: \u2018That is my future husband!\u2019', ['Slip away to your ship', [CHART]], ['Free him anyway', 155]));
def(182, note('A wave of purple magic carries you to a cell on another island.'), to(114));
def(155, roll('Dodge her purple light: one die, then another; the second must be higher', 2, [], {luck:false}), fn('dodge155'));
def(200, fight([{n:'Princess Hecate', lp:25, hit:4, dmg:2, id:'hecate'}], {fr:false, win:[key('200'), item('Pig Spell scroll'), note('The Pig Spell (once only): 4 or more on two dice turns one opponent into a pig (15 LIFE POINTS, hits on 6, dice damage).'), CHART]}));
def(171, flag('pig'), fn('becomePig'), fight([{n:'Hecate', lp:25, hit:4, dmg:2, id:'hecate'}], {fr:false, note:'You are a pig: 15 LIFE POINTS, you hit on 6, dice damage only.', win:[note('You stay a pig until the adventure ends or you are killed.'), CHART]}));

/* death */
def(14, fn('dead14'));
