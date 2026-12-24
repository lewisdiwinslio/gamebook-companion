const cast = (k, q, y, n, no, noq) => ({t:'cast', k, q, y:A(y), n:A(n), no:no == null ? undefined : A(no), noq});
const sp = (n, why) => ({t:'fn', f:'silver', n, why});
const VIL = to('village');
const BACKMAP = ['Return to the village map', 'village'];
const ROUTE = to('route');
const MX = to('mx');   /* the three ways out of the Minotaur's cave */

def('start', note('Merlin calls you into his crystal cave.'), iff('f:carried', [note('You have adventured through The Castle of Darkness.'), to(1)], [to(2)]));
def(1, item('Excalibur Junior', 'Dragonskin jacket'), note('Excalibur Junior: 4 or more to hit, +5 damage. The dragonskin jacket takes 4 off any damage done to you.'), to(3));
def(2, item('Excalibur Junior'), note('Excalibur Junior: 4 or more to hit, +5 damage.'), to(4));
def(3, iff('has:globule wand', [roll('How many globules are in the wand for this adventure?', 1, [], {k:'globs', luck:false}), fn('globs')]),
  note('What you brought from the Castle of Darkness is already in your Quest Journal.'), to(4));
def(4, roll('Merlin\u2019s magic dice: every point is a Gold Piece', 2, [], {k:'gp', luck:false}), fn('gp'),
  {t:'shop', q:'Merlin\u2019s two lists: buy your equipment, weapons and armour', done:'Take the spell book and the map'},
  note('Pip\u2019s First Spell Book: each spell may be thrown three times (Invisibility once), costs 3 LIFE POINTS a throw (Invisibility 15), and works on 7 or more. Throw them from the fight, or from your Quest Journal.'),
  ROUTE);
def('route', ch('Merlin\u2019s Route Map to Dragon Cavern: pick a route from the X where Wandering Wanda stands.', ['The route to Section 21', 21], ['The route to Section 65', 65], ['The route to Section 58', 58], ['The route to Section 155', 155]));

/* the wood */
def(5, roll('Is there any way out of here?', 2, [[2, 6, 31], [7, 12, 17]]));
def(6, iff('f:rabbitBack', [unflag('rabbitBack')], [fn('freshRabbit')]),
  iff('f:rabbitDead', [unflag('rabbitDead'), note('The White Rabbit is dead.'), RABBITWIN()],
  [fight([{n:'White Rabbit', lp:25, hit:5, dmg:3, keep:'rabbit'}], {you:{add:-2}, note:'Your gammy leg takes 2 off every roll you make. If it strikes you three times in a row, its fangs poison you.',
    row:{n:3, to:26, why:'Its fangs are poisoned!'}, flee:['Run', [to(5)]], win:[RABBITWIN()]})]));
def(7, ch('The chasm: how will you cross it?', ['Cut down a tree with your axe for a bridge', 35, 'has:Axe|has:Battleaxe'], ['Climb down the cliff with rope or spikes', 27, 'has:Rope|has:Climbing spikes'], ['You have neither: back to the chasm', 21, ['!has:Axe', '!has:Battleaxe', '!has:Rope', '!has:Climbing spikes']]));
def(8, to(42));
def(9, ch('A tiny man in brown and green would like a morsel of your grub.', ['Share your rations with him', 36], ['Keep the food for yourself, politely', 22]));
def(10, note('The village has no way out.'), VIL);
def(11, ch('A clearing with an oak, a hillock and a white Rabbit.', ['Chat up the Rabbit', 6], ['Sit under the tree for a little think', 46]));
def(12, flag('stoneMagic'), to(23));
def(13, ch('A shimmering doorway, two metres high.', ['Enter the shimmering doorway', 10], ['Walk carefully round it', 33]));
def(14, fn('dead14'));
def(15, note('Your weapons are no good against the Stone Man. You lose the incentive: he strikes first.'), flag('stoneLate'), to(19));
def(16, roll('Lost in the fog: which way?', 2, [[2, 4, 5], [5, 7, 8], [8, 12, 64]]));
def(17, roll('Still lost', 2, [[2, 6, 73], [7, 12, 82]]));
def(18, roll('The jump across the chasm', 2, [[2, 6, 14], [7, 12, 85]]));
def(19, ch('The Stone Man swings his stone sword: kill or be killed.', ['Fight him with weapons', 15, '!f:stoneLate'], ['Use magic', 12], ['Use a magical weapon (like EJ)', 32, 'has:Excalibur Junior']));
def(20, ch('The old stables.', ['Spend a little time searching', 71], BACKMAP));
def(21, ch('A chasm cuts across the path: sixty metres down, five or six across.', ['Use your rope, climbing spikes or axe', 7, 'has:Rope|has:Climbing spikes|has:Axe|has:Battleaxe'], ['Try jumping across', 18], ['Look for a way across through the forest', 5]));
def(22, ch('The little man suggests you try 29.', ['Take his advice', 29], ['Make your own way', 19]));
def(23, iff('f:stoneMagic', [unflag('stoneMagic'), fight([{n:'Stone Man', lp:28, hit:8, dmg:4, spellOnly:true}], {first:'f:stoneLate', fr:false, note:'Only magic harms him: spells, Lightning Bolts and Fireballs.', win:37})],
  [fight([{n:'Stone Man', lp:28, hit:8, dmg:4}], {first:'f:stoneLate', fr:false, you:{only:'ej', dmg:-4}, note:'Excalibur Junior works here, but takes 4 off any damage he causes.', win:37})]));
def(24, fight([{n:'the Phantom of the Village Church', lp:30, hit:5, dmg:3, id:'phantom'}], {fr:false, win:87}));
def(25, ch('The volcanic wasteland: only two routes are open.', ['North', 62], ['North-east', 84]));
def(26, iff('f:pip', [unflag('pip'), note('Your P.I.P. spell makes you immune to the poison.'), flag('rabbitBack'), to(6)]), roll('Poisoned by the Rabbit\u2019s fangs', 2, [[2, 4, DEATH], [5, 8, [note('You are naturally immune.'), flag('rabbitBack'), to(6)]], [9, 9, [note('The White Rabbit dies of an allergic reaction from biting you.'), flag('rabbitDead'), flag('rabbitBack'), to(6)]],
  [10, 12, [half('the poison'), note('You fall unconscious; the Rabbit drags you into the wood.'), to(5)]]]));
def(27, ch('The sheer cliff: go ahead with the climb?', ['Climb', [roll('The climb', 2, [[2, 8, 49], [9, 12, 59]])]], ['Think again', 7]));
def(28, roll('Turning to stone in the stone garden', 2, [[2, 6, 67], [7, 10, 70], [11, 12, 75]]));
def(29, note('You are right back at the start, with Wandering Wanda staring at you.'), ROUTE);
def(30, roll('The ruined watchtower', 2, [[2, 6, 80], [7, 12, 88]]));
def(31, roll('Nope, still lost', 2, [[2, 6, 17], [7, 12, 73]]));
def(32, to(23));
def(33, to(125));
def(34, to(91));
def(35, roll('Is there a suitable tree near enough?', 2, [[2, 6, 21], [7, 12, 85]]));
def(36, ch('He asks if you are on your way to Dragon Cavern.', ['Tell him where you are headed', 56], ['Keep your business to yourself', 22]));
def(37, to(13));
def(38, ch('A deserted cottage, and a back door!', ['Go through the back door', 92], BACKMAP));
def(39, roll('The Gnome\u2019s price for Question 1 (the way to Dragon Cavern): ten Gold Pieces a point', 2, [], {k:'q1', luck:false}),
  roll('The price for Question 2 (a way out of the village)', 2, [], {k:'q2', luck:false}), fn('gnome'));
def(40, to(100));
def(41, ch('The bright green creature with purple teeth and a dagger in each hand eyes you hungrily.', ['Give it your spare food pack', [fn('dropFood'), note('It will have indigestion for a long time.'), VIL], 'food>=2'],
  ['Fight it', [fight([{n:'the creature', lp:15, id:'creature'}], {win:[item('Dagger', 'Dagger'), sp(10, 'in its pouch'), note('You may keep its two daggers.'), VIL]})]]));
def(42, note('You have come full circle, back to where you started.'), ROUTE);
def(43, ch('This cottage has a back door!', ['Go through the back door', 92], BACKMAP));
def(44, roll('The spikes in the pit: 2 to 6 and one skewers you', 2, [[2, 6, [roll('The damage', 2, [], {hurt:true, why:'the spikes'}), iff('f:pip', [note('Your P.I.P. spell protects you from the poison.'), unflag('pip')], [roll('Are you immune to the poison? 2 to 6 and it does no more harm', 2, [[7, 12, DEATH]])]), PITOUT()]], [7, 12, [PITOUT()]]]));
def(45, VIL);
def(46, ch('The Druid Oak points a branch north-east.', ['Trust the tree', 77], ['Go back to the clearing', 11]));
def(47, ch('THE CRYPT OF THE FIEND (Please Knock).', ['Enter the Crypt of the Fiend', 107], BACKMAP));
def(48, DEATH);
def(49, DEATH);
def(50, fight([{n:'Wolf', lp:31, dmg:3, arm:1, id:'wolf50'}], {first:'foe', win:[gold(100, 'a casket in the cottage'), VIL]}));
def(51, ch('A funny little secret passage.', ['Explore the secret passage', 90], BACKMAP));
def(52, roll('The creepers: can you get your sword arm free?', 2, [[2, 6, DEATH], [7, 12, [note('You hack the creepers to pieces.'), VIL]]]));
def(53, roll('Roll again, and do it right this time', 2, [[2, 6, 73], [7, 12, 17]]));
def(54, ch('A musty grain store.', ['Explore the store thoroughly', 104], BACKMAP));
def(55, ch('\u2018Halt, Varlet!\u2019 A figure in jet-black armour.', ['You have travelled through the Wizard Ansalom\u2019s Dark Castle', 96, 'f:carried'], ['Speak politely, and retreat to your map', 'village'], ['Challenge the Black Knight to battle', 118]));
def(56, to(13));
def(57, ch('Six black-clad Monks: \u2018Come with us, little adventurer, and stay with us forever.\u2019', ['Stay with them forever', 110], ['Run, back to your map', 'village'],
  ['Fight the four Martial Monks', [fight([1, 2, 3, 4].map(i => ({n:`Martial Monk ${i}`, lp:25, hit:4, dmg:3, id:'monk' + i})), {first:'foe', fr:false, note:'All four strike before you can strike back.', win:94})]]));
def(58, roll('The village never comes nearer: is there some way in?', 2, [[2, 4, 9], [5, 8, 13], [9, 12, 19]]));
def(59, roll('Swim the raging torrent', 2, [[2, 6, 68], [7, 12, [flag('swim'), to(78)]]]));
def(60, ch('A Water Weird in the well: only P.A.D. or P.O.W. can harm it.', ['Throw P.A.D.', [cast('pad', 'Throw P.A.D. at the Water Weird', [note('The Water Weird dies.'), VIL], DEATH)], 'spl:pad'],
  ['Throw P.O.W.', [cast('pow', 'Throw P.O.W. at the Water Weird', [note('The Water Weird dies.'), VIL], DEATH)], 'spl:pow'], ['You have no such spell left', DEATH, ['!spl:pad', '!spl:pow']]));
def(61, full('the cottage that feels nice'), fn('cure61'), note('You may come back here after any Section to be restored again, while you are in the village.'), VIL);
def(62, DEATH);
def(63, full('the Old Residenter\u2019s stew'), fn('cureStew'), iff('has:Cooking utensils', [item('bowl of Residenter stew'), note('You carry a bowl of stew away in your cooking utensils: eat it later to be restored to full (see your Quest Journal).')]), VIL);
def(64, to(58));
def(65, ch('The edge of a dark, brooding wood.', ['Enter the wood', 5], ['Trudge back and pick a new route from the X', 'route']));
def(66, to(41));
def(67, fight([{n:'Stone Monster', lp:18, hit:7, id:'stonemon'}], {first:'you', fr:false, you:{hit:8, dmg:-1}, note:'Half turned to stone, you need 8 to hit, and the stone takes 1 off your damage.', win:[note('You stagger out of the stone garden and the paralysis leaves you.'), VIL]}));
def(68, DEATH);
def(69, to(41));
def(70, note('At the edge of the garden the monster freezes and you stop turning to stone.'), VIL);
def(71, item('horseshoe'), VIL);
def(72, VIL);
def(73, fn('troll73'), to(11));
def(74, to(41));
def(75, DEATH);
def(76, DEATH);
def(77, to(21));
def(78, roll('The climb up the far cliff', 2, [[2, 9, 85], [10, 12, 76]]));
def(79, to(41));
def(80, ch('Steep stone steps lead down to an underground corridor.', ['Follow the corridor', [fn('leaveVillage'), to(25)]], BACKMAP));
def(81, full('the magical refuge'), fn('back81'));
def(82, fight([{n:'the whistling Wolf', lp:15, id:'wolf82'}], {note:'His teeth are blunt: no more damage than the dice show.', win:11}));
def(83, to(41));
def(84, to(95));
def(85, to(16));
def(86, pflag('ejDragon'), note('From now on Excalibur Junior scores +10 damage against dragons.'), VIL);
def(87, item('Tinglering'), note('The Phantom\u2019s ring: a tinglering, stuck on your finger.'), VIL);
def(88, DEATH);
def(89, to(41));
def(90, ch('EJ: \u2018Don\u2019t go in there or it\u2019s Section 14 for sure.\u2019', ['Back to the village map, as EJ urges', 'village'], ['Ignore EJ and step through', 86]));
def(91, note('Long John Cedric mutters one word: \u2018Dragons...\u2019'), VIL);
def(92, fn('leaveVillage'), to(8));
def(93, note('The Gnome: the trap door in the ruined tower at 30 leads to the path to Dragon Cavern.'), iff('f:gnome2', [unflag('gnome2'), to(113)]), VIL);
def(94, roll('Search the Abbey', 2, [[2, 4, 115], [5, 8, 119], [9, 12, 106]]));
def(95, to(108));
def(96, item('Ethelbert\u2019s scroll about the Cavern'), to(101));
def(97, note('You are immune to this poison.'), VIL);
def(98, ch('A party of Rock Trolls marches through the cavern.', ['Throw Invisibility and creep past to the northern passage', [cast('invis', 'Throw Invisibility (once in this adventure)', 99, 98)], 'spl:invis'],
  ['Introduce yourself', 103], ['Hack them to bits', [fight([1, 2, 3, 4, 5, 6].map(i => ({n:`Rock Troll ${i}`, lp:10, dmg:2, arm:1, id:'troll' + i})), {first:'you', note:'They have not seen you: you strike first, then each strikes back in turn.', win:99})]]));
def(99, ch('The cavern of dragon droppings.', ['West', 98], ['North', 105], ['Try to shift the boulder to the east', [flag('boulder99'), roll('Shift the boulder? 7 or more', 2, [[2, 6, [note('It won\u2019t shift.'), to(99)]], [7, 12, 102]])], '!f:boulder99'],
  ['Hurl a Fireball at the boulder', [fn('fireball', {y:[note('The boulder crumbles to dust.'), to(102)], n:[to(99)]})], 'fb>0'], ['Search the heap of dragon dung', 111, '!seen:111']));
def(100, iff('f:pip', [unflag('pip'), note('Your P.I.P. spell makes you immune.'), to(97)], [roll('The food is poisoned!', 2, [[2, 6, 97], [7, 12, 109]])]));
def(101, note('Ethelbert\u2019s description of Dragon Cavern.'), VIL);
def(102, lp(-10, 'the Wraith\u2019s touch'), fight([{n:'Wraith', lp:25, dmg:3, spellOnly:true, id:'wraith'}], {fr:false, note:'Weapons do it no harm: only spells, Lightning Bolts and Fireballs.', win:[WAYS102()]}));
def(103, roll('Will the Trolls let you past?', 2, [[2, 9, [note('They are beyond all reasoning.'), to(98)]], [10, 12, 99]]));
def(104, fight([{n:'the Irish Wolfrat', lp:25, hit:5, dmg:2, id:'rat'}], {disease:'disease', note:'Its bite carries disease: if it strikes you even once, you must be healed before you leave the village.', win:[VIL]}));
def(105, ch('A branch passage on your right.', ['Enter the cavern', 114], ['Take the corridor to your right', 120]));
def(106, item('part of a map of Dragon Cavern'), note('This copy of the book does not include the map printed opposite. Your own map in this app grows as you go.'), VIL);
def(107, ch('WHAT\u2019S THE DIFFERENCE BETWEEN A DUCK? Speak your answer aloud.', ['\u2018That\u2019s a stupid riddle\u2019', 116], ['\u2018I don\u2019t know\u2019', 121], ['\u2018One of its legs are both the same\u2019', [exp(1, 'the riddle solved'), to(122)]]));
def(108, ch('The cavern of bones: three exits on the northern wall. There is no turning back.', ['Left-hand exit', 98], ['Right-hand exit', 99], ['Centre exit', 102]));
def(109, DEATH);
def(110, DEATH);
def(111, item('Tinglering'), note('A second tinglering, stuck on your left hand.'), to(99));
def(112, ch('A vast underground lake and a leaky rowboat.', ['Swim the lake', 123, 'f:swim'], ['Risk the rowboat', 117]));
def(113, note('The Gnome: cottages 38 and 43 have back doors that lead beyond the stockade.'), VIL);
def(114, DEATH);
def(115, item('Ethelbert\u2019s scroll of the route'), note('Ethelbert\u2019s route: the ruined tower at 30, the trap door in the rubble, the steps down, and on to the lava wasteland.'), VIL);
def(116, ch('The Fiend demands that you draw his portrait.', ['Draw it on a sheet of paper, then hand it over', 127]));
def(117, roll('Across the lake in the leaky rowboat', 2, [[2, 4, 124], [5, 12, 132]]));
def(118, note('It is King Pellinore. You back out, apologising profusely.'), VIL);
def(119, note('Nothing at all.'), VIL);
def(120, fight([{n:'the Minotaur', lp:10, koAt:-1}], {first:'roll', fr:false, noKO:true, lossTo:10, you:{noWeapons:true, noArmour:true}, note:'A token fist fight, no weapons: both of you need 6 to hit, and the first to knock off 10 LIFE POINTS wins.', win:126, ko:133}));
def(121, note('The Fiend slams down his coffin lid.'), VIL);
def(122, item('snuffbox of healing snuff'), note('Two dice twice of LIFE POINTS back, once in any Section; a second pinch in the same Section sends you to 14 (see your Quest Journal).'), VIL);
def(123, fight([{n:'a very large Fish', lp:10, id:'fish'}], {fr:false, you:{noWeapons:true, noArmour:true}, rounds:{n:3, then:DEATH, why:'Three rounds under water: you drown.'}, note:'Bare hands, under water: stun or kill it within three rounds or you drown.', win:124}));
def(124, to(130));
def(125, to(10));
def(126, ch('Three chests and a casket: you may look in any two.', ['Chests 1 and 3', 135], ['Chests 1 and 2', 140], ['Chests 2 and 3', 146], ['Chest 1 and the casket', 143], ['Chest 2 and the casket', 150], ['Chest 3 and the casket', 129]));
def(127, item('magic lollipop'), fn('lolly'), note('Three licks: in a fight, each restores the LIFE POINTS you have lost and takes as many from your foe.'), VIL);
def(128, roll('The pit trap: two dice of damage', 2, [], {hurt:true, why:'the fall'}), iff(['has:Rope', 'has:Climbing spikes'], [ch('You climb out.', ['Towards 120', 120], ['Towards 130', 130])], [die('No rope and spikes: you starve in the pit.')]));
def(129, item('large key'), note('The chest holds a scroll in code.'), MX);
def(130, ch('The Dragon\u2019s Treasure, and the Medusa.', ['Fight the Medusa for the treasure', 136], ['Throw Invisibility and get out unseen', [cast('invis', 'Throw Invisibility (once in this adventure)', [WAYS130()], [to(130)])], 'spl:invis'],
  ['Creep out ever so quietly', [roll('Creep out: 2 to 6 and you are not spotted', 2, [[2, 6, [WAYS130()]], [7, 12, DEATH]])]]));
def(131, roll('How many Dwarves can you strike first? (12: every one)', 2, [], {k:'dwarfFree', luck:false}),
  fight(Array.from({length:12}, (_, i) => ({n:`Dwarf ${i + 1}`, lp:10, hit:8, dmg:3, id:'dwarf' + i})), {first:'you', free:'dwarfFree', winLeft:2, fr:false, note:'Kill ten and the other two run off.', win:134}));
def(132, fn('sink'));
def(133, pflag('minoCasket'), item('the Minotaur\u2019s casket'), note('The casket will not open until you have died and seen Merlin.'), MX);
def(134, ch('Three levers and a slot: PLACE KEY IN SLOT BEFORE ACTIVATING LEVERS.', ['Put the key in the slot and push all three levers up', 139, 'has:large key'], ['Key in: all three down', 141, 'has:large key'], ['Key in: one up, two down', 144, 'has:large key'], ['Key in: two up, one down', 147, 'has:large key'],
  ['No key: all three up', 142], ['No key: all three down', 145], ['No key: one up, two down', 148], ['No key: two up, one down', 149]));
def(135, note('Chest 3 holds a scroll in code. Chest 1 holds a snake!'), SNAKE(2, 4, [MX]));
def(136, fight([{n:'the Medusa', lp:100, hit:8, id:'medusa'}], {fr:false, row:{n:2, invis:3, why:'You are turned to stone.'}, invis:{why:'You are invisible: she can still turn you to stone, but only with three hits in a row.'},
  note:'Two hits in a row and you are stone.', win:[gold(200000, 'the Dragon\u2019s Treasure'), WAYS130()]}));
def(137, ch('A metal cavern of machinery, and twelve hunchbacked Dwarves.', ['Throw Invisibility and go back the way you came', [cast('invis', 'Throw Invisibility (once in this adventure)', [MX], [to(137)])], 'spl:invis'],
  ['Creep away quietly', [roll('Creep away: 2 to 8 and they don\u2019t notice', 2, [[2, 8, [MX]], [9, 12, 131]])]], ['Hurl yourself upon the Dwarves', 131]));
def(138, ch('The rocky shore of the underground lake.', ['Swim the lake', 123, 'f:swim'], ['Risk the rowboat, and a corridor to 102', 102]));
def(139, ch('A three-quarter crossroads of worked stone.', ['North', 151], ['South', 154], ['West', 141]));
def(140, note('Chest 1 held a snake; Chest 2 the antidote, which you drink at once.'), MX);
def(141, fight([{n:'the Darkness Monster', lp:80, hit:5, dmg:2, id:'dark'}], {first:'foe', fr:false, win:152}));
def(142, DEATH);
def(143, item('large key'), SNAKE(2, 5, [MX]));
def(144, to(108));
def(145, DEATH);
def(146, item('Snake Venom Antidote'), note('Chest 3 holds a scroll in code.'), MX);
def(147, to(108));
def(148, DEATH);
def(149, DEATH);
def(150, item('large key', 'Snake Venom Antidote'), MX);
def(151, fn('boulder151'));
def(152, item('ebony wand'), to(151));
def(153, roll('The Slither\u2019s tongue: 2 to 8 and you avoid it', 2, [[2, 8, [fight([{n:'the Slither', lp:20, hit:8, id:'slither'}], {fr:false, oneHit:'Its tongue traps you and you are digested.', note:'A single hit and you are trapped and digested.', win:154})]], [9, 12, DEATH]]));
def(154, ch('A chest and a newish-looking scroll.', ['Read the scroll first', 170], ['Open the chest', 156]));
def(155, note('A dead end! You trudge all the way back.'), ROUTE);
def(156, ch('How will you open the chest?', ['Flip back the hasp and try the lid', 171], ['Press the gem on the lid', 164], ['Smash it open', 169]));
def(157, fn('shapes', {n:6}));
def(158, to(165));
def(159, to(165));
def(160, roll('Run the gauntlet of the lesser dragons: will the Orb protect you?', 2, [[2, 9, 163], [10, 12, 166]]));
def(161, DEATH);
def(162, item('the Orb of the Dragonmaster'), to(160));
def(163, to(172));
def(164, lp(-30, 'the curse of the gemstone'), to(169));
def(165, ch('Six small black Shapes flit from the chest.', ['Attack the Shapes', 157], ['Wait to see if they are friendly', 168]));
def(166, half('the dragons'), drop('the Orb of the Dragonmaster'), to(108));
def(167, fn('loseWeapon'), to(156));
def(168, lp(-15, 'the first Shape blends into your arm'), fn('shapes', {n:5}));
def(169, ch('The chest is full of webs. How will you tackle them?', ['Brush them away with your hand', 161], ['Cut them with EJ', 158, 'has:Excalibur Junior'],
  ['Risk one of your other weapons', [fn('webs', {w:true})]], ['Burn them away with a Fireball or a Lightning Bolt', [fn('webs', {w:false})], 'ff>0|fb>0']));
def(170, note('Ethelbert\u2019s warning: a poisoned needle in the hasp; a cursed gem; webs only a magic blade or magic fire can cut; six Shapes; and the Orb beneath.'), to(156));
def(171, iff('f:pip', [unflag('pip'), note('Your P.I.P. spell protects you.'), to(156)], [roll('The poisoned needle: 2 to 4 and you are naturally immune', 2, [[2, 4, 156], [5, 12, DEATH]])]));
def(172, fight([{n:'the Brass Dragon', lp:150, hit:5, dmg:5, breath:10, dragon:true, id:'brass'}], {fr:false, invis:{hit:8, why:'You are invisible: the Dragon senses you, but needs 8 to hit you.'},
  note:'Every third hit it breathes blue-gold fire for 10 more. All your attack spells work on it.', win:173}));
def(173, end('win', 'The Brass Dragon is dead, Ethelbert is free, and the menace to Avalon is over. Pip triumphant!'));

/* the village map */
def('village', fn('village'));
def('mx', ch('The passages out of the Minotaur\u2019s cave.', ['To 114', 114], ['To 128', 128], ['To 137', 137]));
