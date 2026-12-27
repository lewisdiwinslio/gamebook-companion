
/* the Poetic Fiend and the corridors of 75 */
def(75, ch('An empty corridor south: two branch corridors west with a door between them, and a door east.', ['The door east, at 85', 85], ['The northern corridor west, to 100', 100], ['The southern corridor west, to 117', 117], ['The door between them, at 150', 150]));
def(100, ch('A short east-west corridor: a T-junction east, turning south to the west.', ['The north-south corridor, to 75', 75], ['The southern corridor west, to 88', 88]));
def(117, ch('An east-west corridor: west it turns north, east it joins a north-south corridor.', ['West, to 88', 88], ['The north-south corridor east, to 75', 75]));
def(88, ch('A north-south corridor turning east at both ends.', ['North, then east, to 100', 100], ['South, then east, to 117', 117]));
def(93, note('The secret passage west to a door.'), to(23));
def(150, note('Bats, thousands of them, and vampire bats among them.'), roll('How many vampire bats: two dice', 2, [], {k:'batN', luck:false}), fn('bats'));
def(85, note('A marble crypt, a coffin on a bier, and a pale fanged figure in an opera cloak: \u2018Is it a ghoul? ... It\u2019s the handsome and witty renowned Poetic Fiend.\u2019'), ch('If the rhyme hasn\u2019t killed you.', ['Converse with the Fiend, at 137', 137]));
def(137, note('Flattery works. The Fiend\u2019s ode: Grott became a Lych, alive and yet dead. Unless you can recite a four-line Death Ode when you meet him, none of your magic will work against him and you fight at -3 on any damage you score.'), ch('A Death Ode.', ['Compose it yourself, at 126', 126], ['Ask the Fiend to do it for you, at 132', 132]));
def(126, note('A Death Ode: a new poem, the first two lines rhyming together and the second two together. Write it down and keep it.'), {t:'poem', q:'Write your Death Ode', ode:true}, ...ODE('own'), to(75));
def(132, note('\u2018How much were you thinking of paying me?\u2019'), fn('fiendPay'));
def(128, die('The Fiend\u2019s fangs: \u2018I wouldn\u2019t offer that to the present Poet Laureate!\u2019'));
def(139, gold(-100, 'the Fiend\u2019s fee'), note('For 100 gold pieces, the first two lines: \u2018One should not coddle / Grott the Hoddle\u2019. Finish it yourself.'), {t:'poem', q:'Finish the Death Ode', ode:true}, ...ODE('half'), to(75));
def(155, gold(-500, 'the Fiend\u2019s fee'), note('For 500 gold pieces, the finest Death Ode the world has ever heard. Write it down and keep it.'), ...ODE('fiend'), to(75));
def(166, fn('fiendAll'), note('\u2018Poverty is no crime.\u2019 A Death Ode with the Fiend\u2019s compliments. Write it down and keep it.'), ...ODE('free'), to(75));

/* the secret way to the Statue Chamber */
def(122, note('A west-east passage glowing dim green and descending west. The east end is a door that leads, by a nasty trap, back towards 48; the west end, narrow steps down.'), ch('The green passage.', ['The door east, to 48', 48], ['Down the steps, to 90', 90]));
def(90, note('A granite chamber in eerie green light, and a life-size granite statue: GROTT THE HODDLE, with a keyhole beneath. Its recorded voice: insert the golden key and turn the statue north, south or west. Those who set foot within my tomb may never return the way they came.'),
  iff('has:golden key', [ch('The golden key.', ['Turn the statue north, to 95', 95], ['Turn the statue south, to 102', 102], ['Turn the statue west, to 113', 113], ['Back up the steps, by the passage and the pit, to 48', 48], ['Move the statue without the key, at 97', 97])],
    [ch('No golden key.', ['Back by the secret passage and the pit to 48, to search for it', 48], ['Move the statue without the key, at 97', 97])]));
def(97, die('The statue moves easily, and the ceiling caves in.'));
def(95, note('The northern wall slides back, then shut behind you.'), roll('Two dice', 2, [[2, 6, [to(115)]], [7, 12, [to(105)]]]));
def(105, iff('f:immuneF', [note('A giant fireball, 75 points: but you are immune to magical fireballs.'), to(115)], [lp(-75, 'the giant fireball'), to(115)]));
def(115, note('A fireball that splutters and fizzles out.'), FORK115);
def(102, note('The southern wall slides back, then shut behind you.'), roll('Two dice', 2, [[2, 6, [to(119)]], [7, 12, [to(109)]]]));
def(109, roll('How many Firefinger bolts: two dice (above 10 counts as one)', 2, [], {k:'bolts', luck:false}), fn('bolts109'), to(119));
def(119, note('A lightning bolt fizzles and drops with a limp plop.'), FORK119);
def(113, lp(-10, 'a P.A.D. dart on the end of your nose'), to(121));
def(121, note('No sign of whoever threw the dart.'), FORK121);

/* north: the coffins, the garlic store, the shaft */
def(123, note('Three coffins before three doors, and a rude voice: Find the Lady Vampire. Draculina lies in the coffin numbered with the first digit of her age, half that of her brother Dracula, who is twenty-five times double the age of their cousin Babyfang, who was one last birthday.'), ch('Choose wisely, Birdbrain!', ['The door behind coffin 1, at 140', 140], ['The door behind coffin 2, at 148', 148], ['The door behind coffin 3, at 154', 154]));
def(140, note('An empty coffin.'), to(129));
def(154, note('An empty coffin.'), to(129));
def(129, note('A brief, blinding flash.'), to(23));
def(148, note('\u2018Kissie-kissie!\u2019 Draculina.'), fight([{n:'Draculina', lp:40, hit:4, id:'draculina', drain3:true, hum:true, sex:'f'}], {note:'40 LIFE POINTS, hits on 4 (dice damage). Once she has hit you, you lose 3 more LIFE POINTS every round, whoever strikes.', win:141}));
def(141, note('A garlic store, strings of garlic like a bead curtain. No vampires: but a werewolf.'), fight([{n:'werewolf', lp:25, hit:6, dmg:3, id:'werewolf', silver2:true, noHit:true}], {note:'25 LIFE POINTS, fangs +3 (no hit number printed: 6); it takes 2 off any damage you score unless you fight with a silver sword.', win:151}));
def(151, note('The wolf becomes a squat, hairy thug of a man.'), fight([{n:'werewolf (as a man)', lp:25, hit:6, dmg:3, id:'wereman', silver2:true, noHit:true, hum:true, sex:'m'}], {note:'25 LIFE POINTS, fangs +3; takes 2 off your damage unless you fight with a silver sword.', win:163}));
def(163, once('garlic', item('Golden Garlic')), note('Among the fallen garlic: a golden replica of a garlic clove. And an exit door north.'), ch('Onward.', ['The north door, to 173', 173], ['Back to the fork: north-west, to 123', 123], ['North-east, to 131', 131]));
def(173, note('A metal-lined room, a lever: PULL. The floor is solid, the ceiling sound.'), ch('The lever.', ['Pull it, at 208', 208], ['Back to the fork: north-west, to 123', 123], ['North-east, to 131', 131]));
def(208, note('A flash of light; still a metal-lined room. Or is it?'), to(23));
def(131, note('North-east to an open circular shaft, up and down into darkness, sighing, with a whiff of ozone.'), ch('The shaft.', ['Leap in gaily, at 142', 142], ['Climb down your rope, at 149', 149, 'has:Rope'], ['Backtrack to 115', 115]));
def(142, roll('Leaping into the shaft: 7 or more', 2, [[2, 6, [die('You drop like a stone.')]], [7, 12, [to(152)]]]));
def(152, note('Levitating up the shaft, to the top.'), lp(-10, 'your noddle on the top of the shaft'), to(164));
def(149, note('The rope doesn\u2019t reach the bottom.'), ch('Hanging in the shaft.', ['Let go and jump, at 162', 162], ['Climb back up and backtrack to 115', 115]));
def(162, die('No water at the bottom: your bones crunch.'));
def(164, note('Blinding sunlight, beside a winding road.'), ch('Out of the shaft.', ['Take the road, to 36', 36], ['Leap back into the shaft and throw P.I.L.', [{t:'cast', k:'pil', q:'Throw P.I.L. as you leap', y:[to(174)], n:[to(180)], no:[to(164)]}], 'spl:pil'], ['Leap in without a spell, at 180', 180]));
def(180, die('You fall, screaming, all the way down.'));
def(174, note('Light as a feather to the bottom: only bones. Up again on the rest of the spell.'), ch('Levitating.', ['On to the top, and the road to 36', 36], ['Step out at your level: north-west, to 123', 123], ['North-east, to 131', 131]));

/* south: the slab, the troll, the cube; the vampires and the red door */
def(138, note('A slab of red sandstone set across the corridor floor.'), ch('The slab.', ['Jump across it, at 147', 147], ['Walk on it, at 159', 159]));
def(147, lp(-15, 'the tilting flagstone beyond the slab'), to(161));
def(159, lp(-10, 'the pit under the pivoting slab'), ch('In the pit.', ['The trapdoor in the bottom of the pit, at 170', 170], ['Climb out and go on, to 161', 161]));
def(170, roll('Your STRENGTH: one die', 1, [], {k:'str1', luck:false}), roll('How tightly the trapdoor is jammed: one die', 1, [], {k:'str2', luck:false}), fn('higher', {a:'str2', b:'str1', y:'179', n:'161', tie:'n'}));
def(179, note('The trapdoor ripped off its hinges: a second pit ten feet below, a casket with a glowing pearl, and rats.'), ch('The pearl.', ['Drop in, at 191', 191], ['Lasso the casket with your rope, at 201', 201, 'has:Rope']));
def(201, roll('Lassoing: 5 or 6', 1, [[1, 4, [to(191)]], [5, 6, [to(203)]]]));
def(191, note('The rats flee.'), roll('Your leap: two dice, under 6 unharmed', 2, [[2, 5, [note('Unharmed.')]], [6, 12, [fn('lossDouble')]]], {k:'leap', luck:false}), to(203));
def(203, once('pearl', item('glowing pearl'), count('pearl', 2), fn('fullLP')), note('The pearl restores all your missing LIFE POINTS, and will do it twice more (from your Quest Journal).'), to(161));
def(161, note('A low chamber, a Troll on a metal-bound chest, cleaning its nails with a crystal dagger.'), ch('The Troll.', ['Fight it, at 172', 172], ['Backtrack to the fork', [FORK119]]));
def(172, fight([{n:'Troll', lp:12, hit:6, id:'troll', crystal:true}], {note:'12 LIFE POINTS and no damage bonus; but one successful strike with the crystal dagger kills you outright.', win:183}));
def(183, once('trollgems', gold(2347, 'the Troll\u2019s gems'), item('crystal knife')), note('2,347 gold pieces in small gems, and the crystal knife: use it instead of EJ and you need 6 to strike, but one strike kills; it shatters on impact.'), to(195));
def(195, note('A large chamber, no exits, a huge crystalline cube inscribed 90 on its southern face, and a swarm of crystal bees that spell HALT!'), ch('The crystal cube.', ['Go closer, past the bees, at 223', 223], ['Retrace your steps to the fork', [FORK119]]));
def(211, once('beekit', item('Crystal Bee Training System')), note('A cupboard-like chamber: a tiny chair, a tiny whip, and the instructions of the Crystal Bee Training System.'), to(195));
def(223, iff('has:Crystal Bee Training System', [note('Out come the tiny chair and whip: the bees leave you alone.'), to(212)], [roll('How many bees attack: two dice, doubled', 2, [], {k:'bees', luck:false}), fn('bees'), to(212)]));
def(212, note('You tap the cube. Zap!'), note('The Statue Chamber.'), STATUE);
def(144, roll('Wandering vampires! How many: one die', 1, [], {k:'vampN', luck:false}), fn('vamps144'));
def(160, note('Vampire corpses everywhere, twitching. One staggers to its feet.'), ch('The undead Undead.', ['Run like mad, back to 90', 90], ['Face it, at 171', 171]));
def(171, once('ring', item('Vampire\u2019s Ring')), note('It crumbles to dust: a massive signet ring. Rubbed three times (one combat round) it turns you into a bat: foes need 7 to hit you for the rest of the fight, and you bite on 4 for +4 instead of using EJ.'), to(181));
def(181, note('South-east, the walls turning red, to a bright red door: GROTT\u2019S PRIVATE QUARTERS, KEEP OUT (IF YOU VALUE YOUR LIFE), and a line in code: QPNA RCTV QH VJKU PQVKEG KU VTWG.'), ch('The red door.', ['Try the door, at 192', 192], ['Backtrack to the fork', [FORK119]]));
def(192, note('No room at all: a red corridor, its highly polished floor tilting.'), roll('Scramble back to the door: 5 or 6', 1, [[1, 4, [to(220)]], [5, 6, [note('Back at the red door.'), FORK119]]]));
def(220, note('Down into the whirling pit, gripping a piece of red-painted stone; through the ceiling of a metal-lined chamber.'), item('piece of red-painted stone'), to(23));

/* west: the Punk Nerd and Fido; the Lounge Lizard */
def(156, note('An iron cage-door, Fido (a hairy octopus with poison fangs and spectacles), a box of seventeen levers, and an elderly Punk Nerd: \u2018Got your toll money ready?\u2019 A Hellfire Halfpenny in the slot raises the bars.'),
  ch('The toll.', ['Insert the Hellfire Halfpenny, at 169', 169, 'has:Hellfire Halfpenny'], ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194], ['Attack the Nerd, at 176', 176]));
def(184, lp(-10, 'a Firefinger bolt from a lever'), ch('\u2018Don\u2019t pull any more levers.\u2019', ['Pull more levers, at 196', 196], ['Test the bars, at 194', 194], ['Attack the Nerd, at 176', 176]));
def(196, lp(-200, 'a giant fireball from the machine'), die('Your crisped remains.'));
def(194, lp(-15, 'the electrified bars'), ch('Zzzzzzst!', ['Insert the Hellfire Halfpenny, at 169', 169, 'has:Hellfire Halfpenny'], ['Pull a few levers, at 184', 184], ['Attack the Nerd, at 176', 176]));
def(176, note('\u2018I surrender! Take all my money.\u2019'), ch('The Punk Nerd.', ['Take his money, at 187', 187], ['Insert the Hellfire Halfpenny, at 169', 169, 'has:Hellfire Halfpenny'], ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194]));
def(187, once('nerd', gold(5, 'the Nerd\u2019s old money'), item('silver threepenny bit')), note('Old money worth about 5 gold pieces, and a magic silver threepenny bit: under no circumstances bite it.'), ch('The bars and the slot machine.', ['Insert Nerd money in the slot, at 198', 198], ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194], ['Bite the threepenny bit, at 205', 205, 'has:silver threepenny bit']));
def(198, note('It won\u2019t fit.'), ch('No luck.', ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194], ['Bite the threepenny bit, at 205', 205, 'has:silver threepenny bit']));
def(205, drop('silver threepenny bit'), note('A silent flash, and swirling smoke.'), to(23));
def(169, drop('Hellfire Halfpenny'), note('The bars slide up; the Nerd makes himself scarce.'), fight([{n:'Fido', lp:30, hit:4, dmg:1, id:'fido', twice:true}], {note:'30 LIFE POINTS, strikes on 4, +1, and with all those arms two attacks for every one of yours.', win:178}));
def(178, note('North-west to a mirror-lined gallery. Grott\u2019s whisper. A stone block seals the entrance. In thirty seconds one of three mirrors will spew poison gas; only a P.I.N. on the right mirror, the most sinister of the three, will stop it.'),
  {t:'cast', k:'pin', q:'Throw P.I.N. at once', y:[ch('Which mirror?', ['The left-hand mirror, at 188', 188], ['The middle mirror, at 200', 200], ['The right-hand mirror, at 210', 210])], n:[die('The spell fails, and the gas comes.')], no:[note('You have no P.I.N. left to throw.'), die('The gas comes.')]});
def(200, die('Ssssssssssss!'));
def(210, die('Ssssssssssss!'));
def(188, note('The P.I.N. haloes the left-hand mirror; the other two shatter with a hiss of harmless gas. Doors behind both.'), ch('Two doors.', ['Behind the middle mirror, at 199', 199], ['Behind the right-hand mirror, at 207', 207]));
def(199, note('The very edge of a bottomless pit.'), roll('Catch your balance: 6 or more', 2, [[2, 5, [die('Over the edge.')]], [6, 12, [to(207)]]]));
def(207, once('medallion', item('pewter medallion')), note('An empty spear trap, a secret door behind it, a metal-lined room, a lever with a pewter medallion (six-pointed star) hanging from it. You take the medallion and pull the lever: the room glows.'), to(23));
def(165, note('South-west, then west: a Lounge Lizard in morning suit and bowler hat. \u2018Halt! None pass without surrendering the Vampire\u2019s Ring.\u2019'), ch('The Lounge Lizard.', ['Hand over the Vampire\u2019s Ring, at 182', 182, 'has:Vampire\u2019s Ring'], ['Back to 90', 90], ['Back to the fork and north-west, to 156', 156], ['Splatter him, at 189', 189]));
def(182, drop('Vampire\u2019s Ring'), note('He crunches the ring to powder: two silver pillars with arcing lightning round the corner react with Vampire Ring magic.'), ch('The pillars.', ['Walk between them, at 193', 193], ['Back to 90', 90], ['Back to the fork and north-west, to 156', 156]));
def(189, fight([{n:'Lounge Lizard', lp:40, hit:4, dmg:3, id:'loungelizard'}], {note:'40 LIFE POINTS, bites on 4, +3.', win:202}));
def(202, note('Twin pillars, arcs of lightning blocking the passage.'), ch('The pillars.', ['Step between them, at 216', 216], ['Back to 90', 90]));
def(216, die('The pillars zap you.'));
def(193, fn('fullLP'), note('The pillars restore every missing LIFE POINT. A heavy metal door, no lock or handle, an indentation with a six-pointed star.'), ch('The metal door.', ['Place the pewter medallion, at 213', 213, 'has:pewter medallion'], ['Back to the Statue Chamber', [STATUE]]));
def(213, note('A terribly familiar metal-lined chamber.'), ch('Step in?', ['Step in, at 217', 217], ['Back to the Statue Chamber', [STATUE]]));
def(217, note('Not 23: a far wider, colder corridor north, dead-ended behind you; steps down to a platform with a tiny wooden door, and a golden-skinned vampire seven feet tall rising from an ebony coffin.'),
  ch('The Golden Vampire.', ['The Golden Garlic, at 214', 214, 'has:Golden Garlic'], ['Face him, at 218', 218, '!has:Golden Garlic'], ['Die of a sudden heart attack', [die('A sudden heart attack.')]]));
def(214, flag('gvamp'), fn('gvampJoin'), note('Hypnotised: \u2018Your wish is my command, Oh Mighty One!\u2019 The Golden Vampire (50 LIFE POINTS, fangs on 4, +3, a 12 rips out the jugular of anything that moves) will fight for you.'), to(219));
def(218, fight([{n:'Golden Vampire', lp:50, hit:4, dmg:3, id:'gvampire', jugular:true}], {first:'you', note:'50 LIFE/DEATH POINTS, fangs on 4, +3; a 12 rips out your jugular. You take the first strike.', win:219}));
def(219, note('An antechamber with a skull in the corner; the little door jams behind you. The skull rises into the air.'), fight([{n:'ghastly skull', lp:18, hit:2, flat:10, id:'skull'}], {fr:false, note:'18 LIFE POINTS; a Firefinger bolt from an eye socket every time it strikes: Firefingers always hit, for 10.', win:221}));
def(221, note('The skull was animated by a magical scroll; on its back, a cryptic message in code (the picture in section 221), and: The wise adventurer will decode brackets first. The jammed door now opens easily.'),
  secret('If you have decoded the scroll, turn to the section it gives', 204, [note('Back to the Statue Chamber.'), STATUE]));

/* Grott the Hoddle */
def(204, note('The whole west wall slides back: a vast treasure room, and a jewelled golden casket. And Grott the Hoddle, a thousand years undead, with two pet Flying Wyrms.'), fn('odeCheck'),
  fight([1, 2].map(i => ({n:`Flying Wyrm ${i}`, lp:15, hit:6, dmg:2, id:'fwyrm' + i})), {fr:false, you:{hit:7}, note:'15 LIFE POINTS each, strike on 6, +2; you need 7 or more to hit them, even with EJ.', win:[fight([{n:'Grott the Hoddle', lp:25, hit:5, dmg:3, id:'grott1', grott:true, hum:true, sex:'m'}], {fr:false, grott:true, note:'25 LIFE POINTS, hits on 5, +3 with his dirty fingernails, and every spell of the first and second Spell Books (see the ruling).', win:222})]}));
def(222, note('Grott resurrects himself as you step towards the hoard.'), fight([{n:'Grott the Hoddle', lp:25, hit:5, dmg:3, id:'grott2', grott:true, hum:true, sex:'m'}], {fr:false, grott:true, note:'Another 25 LIFE POINTS, with his fighting and spells as before.', win:209}));
def(209, note('He\u2019s getting up again! His spell power seems to have run out.'), fight([{n:'Grott the Hoddle', lp:25, hit:5, dmg:3, id:'grott3', grott:true, noSpells:true, hum:true, sex:'m'}], {fr:false, grott:true, note:'Another 25 LIFE POINTS; no spells now.', win:224}));
def(224, note('This time Grott stays knackered. A tunnel north marked SECRET EXIT, platinum wheelbarrows, and in the jewel chest a gold and diamond heart.'), note('PIP TRIUMPHANT: read it in your book.'), fn('score'), end('win', 'The Heart of Avalon is safe.'));

/* the Dreamtime (pages 188 to 190): only when you decide to SLEEP */
def('d2', lp(-1, 'undue excitement'), gold(100, 'the Lost Treasure of Llandudno'), note('The Lost Treasure of Llandudno.'), WAKE);
def('d3', note('Sinking to the molten centre of the earth.'), roll('One die: under 4 and you come out in China', 1, [[1, 3, [note('You wake in China, no worse for wear.')]], [4, 6, [die('Stuck in the centre of the earth.')]]], {luck:false}), WAKE);
def('d4', note('Unknown fruit in a lush jungle.'), roll('How many fruit: one die', 1, [], {k:'fruit', luck:false}), fn('fruit'), WAKE);
def('d5', note('An enraged Rubik Cube in an octagon.'), fight([{n:'Rubik Cube', lp:25, hit:5, dmg:2}], {fr:false, you:{hit:6, noWeapons:true}, note:'25 LIFE POINTS, hits on 5, +2. Without EJ you hit on 6, dice damage only.', win:WAKE}));
def('d6', note('Feet on backwards, running into a manticore\u2019s mouth.'), ...HURT('Two dice, doubled', 2, 'the manticore', 2), WAKE);
def('d7', note('The Mystery of the Mystic Banana: your money falls out.'), fn('halfGold'), WAKE);
def('d8', note('A faulty wand\u2019s counter resonance.'), roll('Two dice: above 6 adds, 6 or less takes away', 2, [], {k:'wand8', luck:false}), fn('wand8'), WAKE);
def('d9', flag('ropeSick'), note('Fifty feet of rope, eaten for a bet: 1 LIFE POINT a new section until you take a Healing Potion.'), WAKE);
def('d10', flag('holo'), note('A holographic image of you: in your next combat your opponent misses every second strike.'), WAKE);
def('d11', note('A glittering gem in a maze.'), fn('maze11'));
def('d12', note('You dream you are dreaming.'), roll('The Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false}));

/* death: Section 14 */
def(14, fn('dead14'));

/* the secret passages from the lizard den */
def(127, note('Due south to a blank wall, and three buttons in the west wall: red, green and amber. IT IS DANGEROUS TO PRESS THE WRONG BUTTON. That which traditionally denotes peril denotes peril. That which traditionally denotes safety denotes peril.'), ch('The buttons.', ['Press the red button, at 136', 136], ['Push the amber button, at 145', 145], ['Push the green button, at 157', 157], ['Zip back along the secret passage, to 78', 78]));
def(136, die('Zizzst!'));
def(157, die('Boom!'));
def(145, note('A section of the wall slides back: a one-way door.'), to(23));
def(143, ch('An east-west corridor: a secret door at the western end, a natural cave entrance east.', ['West through the secret door, to 78', 78], ['East, to the cave, at 153', 153]));
def(153, note('A vast natural cavern, a ruddy glow from a pit at the eastern end, and a notice in a crevice: Go back (one), Bold Adventurer!'), ch('The cavern.', ['Continue towards the pit, at 168', 168], ['Backtrack, to 78', 78]));
def(168, note('Something crawling out of the pit: a Demon.'), fight([{n:'Demon', lp:30, hit:5, dmg:3, arm:2, id:'demon168'}], {note:'30 LIFE POINTS, strikes on 5, +3; its leathery skin takes 2 off your damage.', win:[ch('The pit.', ['Peer down the pit, at 177', 177], ['Ignore it and backtrack, to 78', 78])]}));
def(177, note('More demons, bathing in a lava flow and gambling with Hellfire Halfpennies.'), roll('How many demons are down the pit: two dice', 2, [], {k:'demN', luck:false}), ch('Think a bit.', ['Jump across the pit, at 185', 185], ['Back off and retrace your steps, to 78', 78], ['Chuck the corpse down, at 190', 190]));
def(190, once('halfpenny', item('Hellfire Halfpenny')), note('A Hellfire Halfpenny flipped up at your nose: you grab it.'), ch('Next.', ['Jump across the pit, at 185', 185], ['Back off and retrace your steps, to 78', 78]));
def(185, note('You step back, limber up, and run.'), roll('The jump: two dice, 6 or more', 2, [[2, 5, [to(197)]], [6, 12, [to(206)]]], {luck:false}));
def(197, die('Splat! Splash! Fizzle!'));
def(206, note('A superb jump! A narrow fissure in the rock beyond.'), to(215));
def(215, note('Through the fissure, rocks blocking it behind you, into bright sunlight, and back to the cliff face with the four entrances.'), ENT('Grott\u2019s Tomb.', [], false));
