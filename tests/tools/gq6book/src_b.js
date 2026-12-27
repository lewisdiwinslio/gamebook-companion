
/* Camelot: the corridors above the dungeons */
def(128, ch('A long torch-lit corridor running north and south: three openings in the west wall, one towards the north end of the east wall.', ['The first opening west, to 148', 148], ['The second opening west, to 154', 154], ['The third opening west, to 110', 110], ['The eastern opening, to 113', 113], ['North along the corridor, to 131', 131]));
def(131, ch('The corridor ends north in gloomy steps down; a blooping sound below, like a swamp.', ['Down the stairs, to 195', 195], ['Back to 128', 128]));
def(195, note('In a pit-like chamber of oozing fungus, the whole Company of the Table Round, up to their necks: King Arthur, Queen Guinevere, Lancelot and the rest. \u2018Go back!\u2019'), ch('One step more and you are in the fungus.', ['A lunatic rescue attempt, at 203', 203], ['Chicken out, at 157', 157]));
def(157, note('The King: if you attempt to rescue us now you will surely die; go back and break the Curse.'), ch('The King\u2019s advice.', ['Leap in anyway, at 203', 203], ['Go back, to 128', 128]));
def(203, die('Up to your neck in fungus, then deep under it.'));
def(113, ch('An east-west corridor: a T-junction west, gloomy stone steps down at the eastern end.', ['West, to the T at 128', 128], ['Risk the steps, at 175', 175]));
def(175, ch('A narrow corridor: steps up at the west end, a blank wall east.', ['Climb the steps, to 113', 113], ['Search the blank wall for a secret door, at 186', 186]));
def(186, roll('Searching the wall: 6 or more', 2, [[2, 5, [note('No door.'), to(175)]], [6, 12, [note('A one-way door opens.'), to(115)]]]));
def(115, note('A cupboard of a chamber, shallow steps up for ever, a trapdoor into a corridor. It slams shut behind you.'), to(75));
def(148, ch('A corridor west, turning north; a branch corridor north before that.', ['Stay on it, turning north at the end, to 171', 171], ['The branch corridor north, to 163', 163]));
def(110, ch('A corridor west, turning south; a branch south about halfway.', ['Stay on it, turning south at the end, to 171', 171], ['The branch corridor south, to 163', 163]));
def(111, ch('A short east-west corridor with T-junctions at both ends.', ['The western junction, at 171', 171], ['The other corridor, at 163', 163]));
def(171, ch('A north-south corridor turning east at both ends, and a branch east ten feet south of the northern turning.', ['The branch corridor, at 111', 111], ['The northern corridor east, at 110', 110], ['The southern corridor east, at 148', 148]));
def(154, ch('West to a T-junction with a north-south corridor; a door directly opposite.', ['A fuller picture of the north-south corridor, at 163', 163], ['Try the door, at 180', 180]));
def(163, fn('c163'));
def(119, ch('A two-headed dog, chained to a spike in the floor; beyond it, a wooden chest.', ['Step back out, to 163', 163], ['Make a move towards the chest, at 191', 191]));
def(191, note('Stanley and Charles, the two heads, are arguing.'), ch('Creep past?', ['Leave, to 163', 163], ['Creep past: 3 or more', [roll('Creeping past the squabbling heads: 3 or more', 2, [[2, 2, [to(155)]], [3, 12, [to(200)]]])]]));
def(155, fight([{n:'Head Stanley', lp:25, hit:5, dmg:3, id:'stanley'}, {n:'Head Charles', lp:25, hit:5, dmg:3, id:'charles'}], {fr:false, note:'25 LIFE POINTS a head, and you must zap both heads; it fangs on 5, +3, with two strikes for your one.', win:206}));
def(200, once('mad', item('Minor Amulet of Destruction'), count('madN', 4)), note('An animated skeleton hiding in the chest: no mirrored shield, but a Minor Amulet of Destruction (MAD): +5 to the damage of your first blow in a combat, for four fights.'), to(163));
def(206, once('mad', item('Minor Amulet of Destruction'), count('madN', 4)), note('The skeleton in the chest: no mirrored shield, but a Minor Amulet of Destruction (MAD): +5 to the damage of your first blow in a combat, for four fights.'), to(163));
def(180, note('The room on page 205: three grinning pumpkins by the door, two question-mark pillars, a skull and crossbones before them, two Manx cats, a cute bunny between the pillars, and a stone arm in the far left corner holding a purse marked with the Goldsmith\u2019s Guild.'),
  ch('The purse.', ['Through the pillars and past the bunny, onto the skull and crossbones, at 193', 193], ['Past the left-hand cat, at 165', 165], ['Past the right-hand cat, at 116', 116], ['Forget the purse: leave, to 163', 163], ['Munch a pumpkin, at 140', 140]));
def(140, lp(-7, 'the pumpkin bites back'), to(180));
def(165, ch('Left Hand Felix Terribilis hands you a card: trained in karate.', ['Tackle it, at 135', 135], ['Try something else, at 180', 180]));
def(116, ch('Right Hand Felix Terribilis hands you a card: trained in karate.', ['Tackle it, at 135', 135], ['Try something else, at 180', 180]));
def(135, lp(-5, 'the Karate Kat\u2019s drop-kick'), fight([{n:'Karate Kat', lp:50, hit:4, dmg:3, id:'karatekat'}], {fr:false, first:'you', note:'It took first strike with a drop-kick (5). It has 50 LIFE POINTS, hits on 4, +3.', win:169}));
def(193, note('Nothing happens on the skull, nor between the pillars. You pat the friendly little bunny: a Vorpal Bunny!'),
  fight([{n:'Vorpal Bunny', lp:55, hit:5, dmg:2, id:'vbunny', vorpal:true}], {fr:false, first:'foe', note:'55 LIFE POINTS, hits on 5, +2; any throw of 6 or 12 by it rips your brain out.', win:169}));
def(169, once('purse', gold(1000, 'the purse'), item('white pill')), note('The stone hand drops the purse: 1,000 gold pieces and a small white pill. Swallow it now, or later (from your Quest Journal), at 183.'),
  ch('The pill.', ['Swallow it now, at 183', 183], ['Back to 163, to go on exploring', 163]));
def(183, drop('white pill'), note('Your head explodes.'), to(118));

/* the Castle Plan (page 204) */
def(118, flag('planOn'), note('The Throne Room: dust and chicken bones, the tapestries torn, all four doors ajar. The plan on page 204 shows the parts you know; you must go from room to room in order.'), fn('plan', {at:'118'}));
def(164, note('The waiting room: the chairs all smashed, spots of fungus.'), fn('plan', {at:'164'}));
def(172, note('The guardroom: twelve King\u2019s Guards, all dead. The double doors south lead into the outer courtyard; the other two doors you do not know.'), fn('plan', {at:'172'}));
def(176, note('King Arthur\u2019s robing room: a slashed ermine cape, and the semi-secret door to his private quarters, jammed.'), fn('plan', {at:'176'}));
def(179, note('The outer courtyard: weeds and broken carts. The arch leads into the tunnel and out of the castle.'), fn('plan', {at:'179'}));
def(185, note('The stables, full of rotting straw: in the floor, a secret trapdoor.'), to(216));
def(190, note('The stables: nothing.'), fn('plan', {at:'190'}));
def(208, note('A corridor you have never seen, blocked by a caved-in ceiling.'), to(118));
def(212, note('The castle kitchens: seventeen cooks dead over poisoned soup, and the rats too.'), to(118));
def(217, roll('A pit trap beyond the door: two dice of LIFE POINTS', 2, [], {k:'pit', luck:false}), fn('pitHurt'), to(172));
def(221, roll('A pit trap beyond the door: two dice of LIFE POINTS', 2, [], {k:'pit', luck:false}), fn('pitHurt'), to(172));
def(216, fn('shield216'));
def(199, note('The exit passage, under the murder holes: you lower the drawbridge and let yourself out.'), ch('Out of the castle.', ['To the Tor, at 13', 13], ['Visit Glastonbury, at 34', 34]));

/* the Great Marsh and Glastonbury Tor */
def(32, fn('wyrm32'));
def(55, note('The Wyrm sees itself in the Mirrored Shield and flees into the marsh, EJ dropping from its mouth. You set down the shield: \u2018Gotcha!\u2019 It has your ankle.'), to(76));
def(76, lp(-5, 'jerking your ankle free'), fight([{n:'Guardian Wyrm', lp:40, hit:6, dmg:2, id:'wyrm'}], {fr:false, note:'Weakened by its reflection: 40 LIFE POINTS left, it needs 6 to bite, and bites at +2.', win:92}));
def(92, flag('wyrmDead'), once('pouch', count('pot', 12), {t:'fn', f:'gems'}), note('The Wyrm rots. Three pouches: two vials of Healing Potion (six doses each, two dice a dose), and twenty gemstones worth 1,000 gold pieces each. The third pouch?'),
  ch('The third pouch.', ['Open it, at 79', 79], ['Leave it, and go on to the Tor, at 99', 99]));
def(79, note('A pulsating horrorgem!'), roll('Will it explode? 5 or 6 and it settles', 1, [[1, 4, [to(87)]], [5, 6, [to(94)]]]));
def(87, die('Boom!'));
def(94, ch('The horrorgem has settled. As a weapon: one die, under 5 it blows up in your face; 5 or 6 and it zaps anything you face.', ['Take it with you', [item('horrorgem'), to(99)]], ['Leave it here', 99]));
def(99, ch('The winding path up the Tor, through a ruined stone maze, to a ring of standing stones round a small wooden building.', ['The standing stones, at 121', 121], ['The wooden building, at 150', 150]));
def(121, ch('A circle of standing stones, a faint blue luminous mist within.', ['Enter the mist, at 107', 107], ['The wooden building, at 150', 150]));
def(150, flag('churchMan'), note('A little church, and an old man arranging flowers: Kran is only a conjurer; the real trouble is the Seventh Sister. He hopes you have your Spook Basher.'), to(99));
def(107, note('The stones revolve into a blur, the mist thickens, and you fall asleep.'), to(141));
def(141, note('You float above your own sleeping body: an astral projection. EJ\u2019s blade has turned golden. A door in the rolling mist.'), ch('The door.', ['Go through it, at 162', 162], ['Let the situation take its course, at 188', 188]));
def(188, note('A gigantic hand comes out of the door and drags you through.'), to(162));

/* the Astral Plane (page 203) */
def(162, flag('astral'), fn('pwZero'), note('A flat plain of paths and glittering spheres, the door gone behind you. Look at the picture on page 203: roll two dice on the Key.'), KEYR);
def(120, fight([{n:'Crawman', lp:40, arm:4, hit:6}], {seq:'zombie', note:'Slow: two strikes for you to its one. 40 LIFE POINTS, and body armor that takes 4 off every blow you land.', win:[AST('South-west', 125, 'South-east', 133)]}));
def(178, fight([{n:'Namwarc', lp:40, arm:4, hit:6}], {seq:'zombie', note:'Slow: two strikes for you to its one. 40 LIFE POINTS, and body armor that takes 4 off every blow you land.', win:[fn('ast178')]}));
def(122, ch('A purple-robed stick insect on a granite throne: the Pondifilous Maximus, immune to earthly weapons. To leave, solve a puzzle; failure means instant death.', ['Try the puzzle, at 173', 173], ['Start a fight, at 201', 201]));
def(173, note('The puzzle: where can one get a Prehistoric Creep Machine these days?'), iff('has:Prehistoric Creep Machine', [ch('You have one with you.', ['Show it, at 158', 158])], [ch('Which Fungoid Zombie had the plans?', ['The first, at 147', 147], ['The second, at 161', 161], ['The third, at 182', 182], ['Kick his teeth in, at 201', 201])]));
def(147, die('A bolt of silver lightning: wrong!'));
def(161, die('A bolt of silver lightning: wrong!'));
def(158, note('\u2018Go with my blessing!\u2019'), AST('East', 133, 'South-east', 138));
def(182, note('\u2018Go with my blessing!\u2019'), AST('East', 133, 'South-east', 138));
def(201, fight([{n:'Pondifilous Maximus', lp:12, hit:5, dmg:4, pm:true}], {fr:false, note:'Immune to weapons: every hit you score ADDS its damage to his LIFE POINTS. Drive him up to 30 or more and he calls it off like a good sport. He hits on 5, +4.', win:158}));
def(124, note('A crystal dome of wild ferns: a long-tailed Kootbraker embraces you fondly, and its embrace grows stronger.'), roll('Your strength: two dice', 2, [], {k:'kootMe'}), roll('The Kootbraker\u2019s strength: two dice', 2, [], {k:'kootIt', luck:false}), fn('koot'));
def(125, note('The surface of an asteroid floating in space: a winding path over the near horizon, a dark tunnel into it, and Pathwalker paths north-east and south-east.'), fn('ast125'));
def(144, note('A miniature Gothic castle in a crater, deep in undisturbed dust.'), ch('This weird dwelling.', ['Investigate it, at 196', 196], ['Back to 125 (the path did not use up any Pathwalking)', 125]));
def(196, note('THIS HOUSE BE PROTECTED BY MERLIN SECURITIES LTD: one of Merlin\u2019s houses, and his spells may have worn out by now.'), ch('Risk it?', ['Knock, at 149', 149], ['Back to 125 (no Pathwalking used)', 125]));
def(149, fn('vamp149'));
def(204, note('One of Merlin\u2019s storerooms: take your pick of any six more items from the list in 2.'), {t:'shop', g:0, max:6, perVisit:true, q:'Choose six more items', done:'I have my six'}, to(125));
def(152, ch('A long chamber: the Helm of Morgref on a peg, and a headless brass figure: ONLY I CAN TELL YOU HOW TO WEAR THE HELM OF MORGREF SAFELY.', ['Set a brass head on its shoulders, at 189', 189, 'has:Talking Head (brass)'], ['Ask its advice anyway, at 207', 207], ['Grab the helm, at 213', 213], ['Back to 125', 125]));
def(207, note('The headless figure mumbles backwards.'), to(152));
def(189, once('helm', item('Helm of Morgref')), flag('helmOn'), note('\u2018The only known protection against the Phantom Grunweazel, but lethal unless you say \u201cBonkers\u201d as you put it on.\u2019 You don the Helm, muttering \u2018bonkers\u2019, and keep the Brass Head.'), to(125));
def(213, note('You jam the Helm on your head, and disappear.'), to(143));
def(127, fight([{n:'Squand', lp:80, hit:6, flat:2, swallow:true}], {seq:'zombie', note:'Slow: two strikes for you to its one. 80 LIFE POINTS; it needs 6 and does 2 whatever the dice show, but a throw of 12 swallows you whole.', win:[AST('North-west', 146, 'South-east', 181)]}));
def(129, fight([{n:'Hoopberk', lp:35, hit:5, dmg:3, hoop:true}], {note:'35 LIFE POINTS, hits on 5, +3. Miss three strikes in a row and it lays an egg: a second Hoopberk hatches at once.', win:[AST('West', 151, 'East', 181)]}));
def(132, fight([{n:'Ratchbacked Mervillion', lp:40, hit:5, dmg:3}], {merv:true, note:'40 LIFE POINTS, hits on 5, +3; and its breath takes 10 of your LIFE POINTS every third round whether it strikes or not.', win:[AST('North-west', 151, 'South', 178)]}));
def(133, note('A gothic gateway ajar, a brass-bound chest, and three Guardian Spooks.'), fight([1, 2, 3].map(i => ({n:`Guardian Spook ${i}`, lp:30, hit:4, dmg:3, spook:true})), {spooks:true,
  note:'30 LIFE POINTS each, hit on 4, +3; a 12 from a Spook paralyses you for a round. With a Spook Basher, three quick cracks and 6 or more demolishes all three.', win:168}));
def(168, note('Sawdust, and a false bottom: the Amulet of Sarabanda, an emerald on a silver chain; its instructions have faded. Wear it, carry it, or leave it.'),
  ch('The Amulet of Sarabanda.', ['Wear it', [once('amulet', item('Amulet of Sarabanda')), flag('amuletOn'), fn('ast168')]], ['Carry it', [once('amulet', item('Amulet of Sarabanda')), unflag('amuletOn'), fn('ast168')]], ['Leave it here', [fn('ast168')]]));
def(137, note('A dark, dank wood of trees. You touch one: a Ghast slides out. EJ is useless against Ghasts.'),
  fight([{n:'Ghast', lp:33, hit:5, dmg:5}], {you:{hit:6, noWeapons:true}, note:'Bare hands only: you hit on 6, dice damage only. 33 LIFE POINTS, hits on 5, drains +5.', win:[AST('South-east', 198, 'South', 215, 'North north-east', 159)]}));
def(138, note('Empty.'), AST('North-west', 122, 'South-east', 170, 'West', 124));
def(192, note('Empty.'), AST('East', 146, 'South-east', 202, 'South-west', 159));
def(143, note('A gigantic cage, and a Giant Squackdiddle in it with you.'), fight([{n:'Giant Squackdiddle', lp:55, hit:8, dmg:10}], {note:'55 LIFE POINTS, needs 8 to hit, but +10.', win:[AST('North-east', 170, 'South-east', 184)]}));
def(146, note('Sheer pleasure: you could starve here with a silly grin.'), roll('Break the spell: 6 or more', 2, [[2, 5, [die('The most pleasant way to reach 14.')]], [6, 12, [AST('East', 124, 'West', 192, 'North-west', 125, 'South-east', 127)]]]));
def(184, note('A barren infinity: thoughts of 14, and EJ tries to stab himself in the pommel.'), roll('Resist despair: 6 or more', 2, [[2, 5, [die('You sink down in despair.')]], [6, 12, [AST('North-east', 143, 'South-east', 205)]]]));
def(198, note('A barren infinity: thoughts of 14, and EJ tries to stab himself in the pommel.'), roll('Resist despair: 6 or more', 2, [[2, 5, [die('You sink down in despair.')]], [6, 12, [AST('North-west', 137, 'South-west', 215)]]]));
def(151, note('A freezing crystal dome, and the WEATHER MACHINE: three levers; only the correct lever will link the words DEAD ( ) FORWARD.'), ch('Make your mind up.', ['The left lever, at 166', 166], ['The centre lever, at 187', 187], ['The right lever, at 194', 194]));
def(181, note('A freezing crystal dome, and the WEATHER MACHINE: three levers; only the correct lever will link the words NONE ( ) OUT.'), ch('Make your mind up.', ['The left lever, at 209', 209], ['The centre lever, at 220', 220], ['The right lever, at 214', 214]));
for(const n of [166, 194, 214, 220]) def(n, die('A million degrees below zero: your blood freezes.'));
def(187, note('It\u2019s getting warmer!'), AST('North-west', 159, 'North north-west', 202, 'East', 129, 'South-east', 132));
def(209, note('It\u2019s getting warmer!'), AST('North-west', 127, 'West', 129));
def(156, note('A tiny plateau over sheer drops, and a little old lady with a slide trombone: \u2018Get off!\u2019'), fight([{n:'little old lady', lp:30, hit:6, dmg:7, hum:true, sex:'f'}], {fr:false, edge:true, note:'The trombone does +7 if she blows it, on 6 or more; 30 LIFE POINTS. Any roll of 5 or 7 by you and you lose your footing over the edge.', win:[AST('North-west', 133, 'South-west', 170)]}));
def(159, note('A tiny plateau over sheer drops, and a little old man with bagpipes: \u2018Get off!\u2019'), fight([{n:'little old man', lp:30, hit:6, dmg:7, hum:true, sex:'m'}], {fr:false, edge:true, note:'The bagpipes do +7 if he blows them, on 6 or more; 30 LIFE POINTS. Any roll of 5 or 7 by you and you lose your footing over the edge.', win:[AST('North-east', 192, 'South-east', 151, 'South south-east', 137)]}));
def(170, note('A sphere of bubbles, and a Fire-Eating Nomart juggling nineteen clubs: TH 9 S I 19 NT 1 US 5 FU 12 CL U 5. \u2018Go in peace.\u2019'), AST('North-east', 156, 'North-west', 138, 'South', 143));
def(202, fn('force202'));
def(205, note('Rain, and Merlin in a sou\u2019wester with a crystal ball: you have taken a wrong turning.'), AST('North-west', 184, 'More or less west', 178));
def(215, note('Rain, and Merlin in a sou\u2019wester with a crystal ball: you have taken a wrong turning.'), AST('North', 137, 'North-east', 198, 'East', 178));

/* the Curse Factory */
def(210, note('A cathedral of crystalline silver: WELCOME TO THE CURSE FACTORY. Seven little girls with bows in their hair, and horns: the Seven Sisters.'),
  fight([1, 2, 3, 4, 5, 6].map(i => ({n:`Sister ${i}`, lp:10, hit:5, dmg:3, hum:true, sex:'f'})).concat([{n:'the Seventh Sister', lp:20, hit:4, dmg:5, hum:true, sex:'f', kill12:true}]), {fr:false,
    note:'Six Sisters with 10 LIFE POINTS each, hitting on 5, +3; the seventh has 20, hits on 4, +5, and kills you outright on a 12.', win:211}));
def(211, note('Behind the curtain: the alchemical equipment of the Curse Factory, and books of curses.'), iff('has:Helm of Morgref', [iff('f:helmOn', [to(218)], [to(219)])], [to(219)]));
def(218, note('By a scale map of Avalon on an easel, a tusked porcine figure in a black cape, sticking in a pin: the Phantom Grunweazel (Dum da dum dum!).'),
  fight([{n:'Phantom Grunweazel', lp:55, arm:3, hit:6, flat:6, gw:true}], {fr:false, note:'It never uses its tusks: it hurls Fireballs on 6 or more, 12 damage whatever the dice show; the Bonkers Helm absorbs half. 55 LIFE POINTS, and skin that acts as armor 3.', win:'win'}));
def(219, note('By a scale map of Avalon, the barest hint of a near-transparent robed figure: the Phantom Grunweazel (Dum da dum dum!).'),
  fight([{n:'Phantom Grunweazel', lp:55, arm:3, hit:6, flat:12, gw:true}], {fr:false, you:{hit:6}, note:'Fireballs on 6 or more: 12 damage whatever the dice show. 55 LIFE POINTS, armor 3, and nearly invisible: you need 6 or more to hit it, even with EJ.', win:'win'}));
def('win', note('You pull the pins out of the map, and the Curse is laid.'), note('PIP TRIUMPHANT: read it in your book.'), end('win', 'The Curse on Camelot is lifted.'));

/* death: Section 14 */
def(14, fn('dead14'));
