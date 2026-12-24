const cast = (k, q, y, n, no, noq) => ({t:'cast', k, q, y:A(y), n:A(n), no:no == null ? undefined : A(no), noq});
const OUT = (...d) => fn('walk', {d});           /* out into a corridor from one of these doors */
const BACK = fn('walkBack');                     /* back out of the door you came in by */
const POT1 = n => ({t:'fn', f:'pot1', n});       /* doses that restore one die */
const TELE = (to_, why) => fn('tele', {to:String(to_), why});
const gem = (n, why) => ({t:'fn', f:'gem', n, why});
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);

/* the crossroads and Merlin's oak */
def('start', ch('Under the stone you kicked is a snake, and you have no weapon: Excalibur Junior is toasting his pommel at home.',
  ['Try to reason with the snake', 8], ['Run like blazes', 20], ['Strangle it with your bare hands', 30]));
def(8, ch('The snake is crawling up your leg.', ['Run after all', 20], ['Strangle it after all', 30], ['Go on reasoning with it', 40]));
def(20, ch('\u2018Stop!\u2019 roars the snake.', ['Stop', 50], ['Keep running', 60]));
def(30, note('The snake is Merlin.'), to(55));
def(40, note('The snake is Merlin, and off he strides.'), to(55));
def(50, note('Merlin! Follow him before he disappears.'), to(55));
def(60, note('The snake is Merlin, by bilocation.'), to(55));
def(55, note('Down the spiral stair inside the oak to Merlin\u2019s crystal ball.'), to(1));
def(1, note('The Table Round in uproar, and a hero needed.'), to(21));
def(21, ch('Merlin: \u2018Now we must get you prepared.\u2019',
  ['You have been on a GrailQuest adventure before: skip to 41', 41],
  ['This is your first quest: read the rules and roll your starting money', [roll('Your starting money: two dice times ten Gold Pieces', 2, [], {k:'gp', luck:false}), fn('gp10'), to(41)]]));
def(41, note('Every item you carry takes one off your SPEED (cooking utensils and food rations four, the tent five). Below half your SPEED you strike only every other turn.'),
  roll('Your basic SPEED: two dice, doubled', 2, [], {k:'spd', luck:false}), fn('speed'),
  {t:'shop', q:'Merlin\u2019s inventory: take what you like (it is free)', done:'Turn to 2 for Merlin\u2019s surprises'}, to(2));
def(2, note('Pip\u2019s Second Spell Book: P.L.O.P. (picks a lock on 6 or more), P.I.D. (shrinks you to six inches), P.A.L.S. (a vegetable turns friendly), P.I.L. (levitation, three times; indoors you bang your head) and P.O.P.S. (doubles Excalibur Junior\u2019s next damage, halves the one after). Each costs 3 LIFE POINTS and may be thrown three times.'),
  to(9));
def(9, fn('ej'), to(3));
def(3, roll('Where does Merlin\u2019s spell drop you? 2 to 6, or 7 to 12', 2, [[2, 6, 25], [7, 12, 45]]));

/* the village and the green */
const VILL = (...o) => ch('Where now?', ...o);
def(25, VILL(['North into the village', 4], ['The road westward', 10], ['The wood to the east', 42], ['Play pogolfit', 58]));
def(4, VILL(['The provisions store', 12], ['The smithy', 17], ['The church', 22], ['The apothecary\u2019s shop', 27]));
const MIS = (pr, ok) => fn('misprint', {pr:String(pr), ok:String(ok)});
def(12, note('The store is closed: gone to pogolfit.'), VILL(['The church', [MIS(21, 22)]], ['The smithy', 17], ['The apothecary', 27], ['The road west', 10], ['The wood to the east', 42], ['Join the pogolfit game', 58]));
def(17, roll('The Smith and his carthorse have fainted: revive them on 10, 11 or 12', 2, [[2, 9, [VILL(['Creep away: the road west', 10], ['The provisions store', 12], ['The church', 22], ['The apothecary', 27], ['The wood to the east', 42], ['Take the Smith\u2019s innings at pogolfit', 58])]], [10, 12, 29]]));
def(29, VILL(['Take his advice: pogolfit', 58], ['The road west', 10], ['The provisions store', 12], ['The church', 22], ['The apothecary', 27], ['The wood to the east', 42]));
def(27, roll('Apothecary Davydd, Merlin\u2019s brother, has fainted: revive him on 10, 11 or 12', 2, [[2, 9, [VILL(['Creep away: the road west', 10], ['The provisions store', [MIS(11, 12)]], ['The church', [MIS(11, 22)]], ['The smithy', 17], ['The wood to the east', [MIS(41, 42)]], ['An innings at pogolfit', 58])]], [10, 12, 18]]));
def(18, note('Davydd: try the crypt under the Village Church.'), to(22));
def(22, note('The Vicar of the Church Militant drags you in, and leads you to the crypt.'), to(6));
def(6, once('torch', item('tar torch')), note('The Clanking Vicar hands you his tar torch and leaves you to your studies.'),
  ch('The crypt.', ['Ahead, the gloomy corridor', 28], ['To your right, the archway', 13], ['To your left, the oak door with the tattered notice', 46]));
def(13, fight([{n:'Ghoul 1', lp:15, id:'g13a'}, {n:'Ghoul 2', lp:15, id:'g13b'}, {n:'Ghoul 3', lp:15, id:'g13c'}], {fr:false, note:'They attack one after the other. No Ghoul has ever given a Friendly Reaction.', win:7}));
def(7, once('ruby7', gem(500, 'a ruby')), ch('Three Ghouls to your credit, and a ruby worth 500 Gold Pieces.', ['The corridor', 28], ['The door in the other chamber', 46]));
def(46, ch('CRYPT OF THE FIEND (Please Knock).', ['Knock politely and go in', 37], ['The archway after all', 13], ['The gloomy corridor', 28]));
def(37, secret('The plaque on the casket is a formula. Work it out and it gives the Section to turn to.', 44, [die('You cannot solve it, and starve in the marble crypt.')]));
def(44, note('Use the blank page in your book to design the Fiend\u2019s poster.'), ch('Have you drawn the poster?', ['Show it to the Fiend', 53]));
def(53, once('g53', gold(100, 'the Fiend\u2019s purse')), ch('Find the magic gold piece: which GrailQuest adventure is this for you?', ['My first', 48], ['My second', 49], ['My third', 61]));
def(48, roll('Find the magic coin: 11 or 12', 2, [[2, 10, 62], [11, 12, 54]]));
def(49, roll('Find the magic coin: 9 or more', 2, [[2, 8, 62], [9, 12, 54]]));
def(61, roll('Find the magic coin: 7 or more', 2, [[2, 6, 62], [7, 12, 54]]));
def(54, once('coin', item('magic coin')), note('Throw the coin in combat: +5 damage every time you hit with sword or spell. It comes back after every fight.'), to(6));
def(62, note('No magic coin, but 100 Gold Pieces.'), to(6));
def(28, note('Up the long corridor to a door barred on the inside.'), to(24));

def(10, ch('The road forks.', ['South, the potholed road', 15], ['North-west, into the mountains', 32]));
def(15, roll('The lion\u2019s two dice', 2, [], {k:'lion', luck:false}), roll('Your two dice: higher than the lion and you escape', 2, [], {k:'mine'}), fn('lionRun'));
def(38, note('The lion misses. There is no turning back.'), to(35));
def(35, roll('Merlin\u2019s transportation spell: 1 to 3, or 4 to 6', 1, [[1, 3, 4], [4, 6, 45]]));
def(52, note('You have outrun the lion, and find yourself back in the village.'), to(4));
def(32, fight([{n:'Brown Bear', lp:50, dmg:2, id:'bear'}], {hug:true, note:'Its claws do +2; every third round it hugs you for +4.', win:43}));
def(43, iff('!has:Tinglering', [item('Tinglering')]), note('A tinglering, and it will never come off.'), to(4));

def(42, ch('A gloomy, brooding wood, full of slithering and cackling.', ['Take the path into the wood', 19], ['Back to the village: pogolfit', 58], ['The church', [MIS(11, 22)]], ['The apothecary', 27], ['The smith', 17], ['The provisions store', 12]));
def(19, ch('A stockade: EXPERIMENTAL AREA: KEEP OUT, with an insignia.', ['You have adventured through The Castle of Darkness: look at the insignia', 23], ['Enter the stockade', 33], ['Press on into the wood', 39], ['Back to the village', 4]));
def(23, ch('Ansalom\u2019s crest.', ['Enter the stockade', 33], ['Deeper into the woods', 39], ['Back to the village', 4], ['A game of pogolfit', 58]));
def(33, roll('Savage Chickens! Only a 12 saves you', 2, [[2, 11, 14], [12, 12, 19]]));
def(39, note('You hack your way through, back to the green.'), to(25));
def(58, note('The Scots visitors\u2019 caber drives you into the turf.'), to(34));
def(34, note('Through the tunnels to the light.'), to(24));

def(45, ch('A tiny island in a glassy lake, a tree, and a gorilla lumbering towards you.', ['Climb the tree', 5], ['Dive in and swim for shore', 11], ['Try for a Friendly Reaction', [fr(26, [fn('gorillaNoFR')])]], ['Fight the beast', 51]));
def(5, ch('A second Gorilla in its nest, and the first climbing after you.', ['Fight both Gorillas', 51], ['Try for a Friendly Reaction', [fr(26, [fn('gorillaNoFR')])]], ['Throw yourself on their mercy', 56]));
def(26, ch('The dice say friendly. Do you trust them?', ['Fight the Gorilla anyway', 51], ['Stay friendly', 56]));
def(51, die('You lose a fight with a Gorilla.'));
def(56, note('You throw down your sword, and are kissed by a gorilla.'), to(64));
def(64, ch('\u2018Uungh!\u2019', ['Try sign language', 31], ['Give up, dive in and swim for shore', 11]));
def(31, secret('The Gorilla draws a picture in the sand. Work out where it tells you to go.', 16, [to(64)]));
def(16, ch('The nest, and a spinning top with a whip.', ['Spin the top', 36], ['Dive into the lake from the treetop', 11]));
def(36, note('You spin and spin.'), to(25));
def(11, die('The lake is solid glass, harder than your head.'));

/* the Gateway */
def(24, ch('The Gateway to the Ghastly Kingdom of the Dead, and a Thing in it.', ['Saunter up and close the Gate', 47], ['Attack the Thing first', 57], ['Ask Excalibur Junior', 63]));
def(63, note('EJ thinks you should go home to Camelot.'), to(24));
def(47, note('The Thing pulls you inside.'), to(59));
def(57, note('The Thing runs, and you chase it.'), to(59));
def(59, flag('kingdom'), note('A 40-foot chamber with no door, and a scrap of parchment in the south-western corner.'), to(65));

/* Level I */
def(65, fn('k65'), ch('Room 65: four secret doors on the map.', ['The secret door north-east, into 125', 125], ['The secret door south-east, into 85', 85], ['The secret door north-west, into the corridor', [OUT('65nw')]], ['The secret door south-west, into the corridor', [OUT('65sw')]]));
def(125, once('g125', gold(10, 'in the straw')), note('A dead adventurer\u2019s bones.'), to(65));
def(85, roll('Are you stuck in the web? 1 to 4 and you are not', 1, [[1, 4, [fight([{n:'Great Danish Spider', lp:15, hit:5, dmg:2, id:'spider85'}], {fr:false, ejDmg:-1, note:'No Surprise on either side. EJ is afraid of Spiders: one less damage.', win:65})]], [5, 6, [die('Stuck fast in the web.')]]]));
def(75, ch('Room 75 is full of smoke, and the map shows no other door.', ['Risk searching for a secret door', 67], ['Back to the corridor', [OUT('75')]]));
def(67, fn('tenth'), ch('A brazier of laburnum leaves, and the smoke is getting thicker.', ['Go on searching', 139], ['Back to the corridor', [OUT('75')]]));
def(139, die('You are a glutton for punishment.'));
def(70, ch('A glittering emerald as large as a duck egg on the throne.', ['Snaffle the emerald', 128], ['Back to the corridor', [OUT('70')]]));
def(128, iff('!has:cursed emerald', [item('cursed emerald')]), note('It is cursed: from now on take 4 off every damage you score.'), OUT('70'));
def(90, fn('ants'));
def(110, fn('wm', {lv:1}), ch('Room 110 has three doors.', ['North, into 90', [fn('door', {d:'90i'}), to(90)]], ['East, into the corridor', [OUT('110')]], ['South, into 95', 95]));
def(95, roll('The floor drops away: two dice of damage', 2, [], {hurt:true, why:'the fall into the pit'}), fn('pit95'));
def(105, fn('cross105'));
def(82, note('An empty room, and no Wandering Monster.'), ch('Room 82 has two doors.', ['West, into the corridor', [OUT('82')]], ['South, into 97', 97]));
def(97, ch('Room 97: a cricket frying a fish supper.', ['Talk to the cricket with your clickstick', 68, 'has:Clickstick'], ['North, into 82', 82], ['East, into 115', 115], ['South, into 100', 100], ['West, into 120', 120]));
def(68, once('cricket', {t:'count', k:'pot', n:6}), note('The cricket makes you a six-dose healing potion (two dice a dose), and suggests you look in 80.'), to(97));
def(115, ch('An oak chest, banded in brass.', ['Open it: 2 to 6, or 7 to 12', [roll('Open the chest', 2, [[2, 6, 73], [7, 12, 134]])]], ['Leave by the door you came in', 97]));
def(73, flag('poison1'), once('c73', gold(50, 'in the chest'), item('hunk of cheese', 'old boot (left foot)')), note('A poison needle: you lose 1 LIFE POINT for every 10 feet you travel until you are cured. Sleeping and healing do not cure it.'), to(115));
def(134, once('c134', gold(50, 'in the chest')), fn('lightSpell'), note('A scroll of the superior Light Spell: one LIFE POINT, light for the rest of the adventure, even after death.'), to(97));
const SHARK = fight([{n:'Shark', lp:20, hit:5, dmg:4, id:'shark'}], {fr:false, win:[once('teeth', item('powdered shark teeth')), note('Powdered, the teeth cure poison.'), to(97)]});
const COLD120 = roll('The cold: 1 or 2 and you freeze', 1, [[1, 2, [die('You freeze.')]], [3, 6, [SHARK]]]);
def(120, roll('You fall into the pool: 1, 2 or 3 and you drown', 1, [[1, 3, [die('You drown.')]], [4, 6, [COLD120]]]));
def(100, fight([{n:'the Little Old Lady Monster', lp:50, hit:3, dmg:3, id:'oldlady', hitAfter:6}], {fr:false, note:'A lethal rolling pin (+3). She hits on 3 in the first round, then needs 6.', win:136}));
def(136, once('key', item('Key to the Gateway')), note('The Key to the Gateway of the Ghastly Kingdom of the Dead!'), ch('Room 100 has two doors.', ['North, into 97', 97], ['East, into the corridor', [OUT('100')]]));
def(80, fn('k80'), ch('Room 80: broken furniture, and a second map.', ['The door east, into the corridor', [OUT('80e')]], ['The secret door west, into the corridor', [OUT('80w')]], ['The secret door east', 72]));
def(72, ch('A greenhouse of pot plants, and a scruffy old fool with a pitchfork.', ['Leap on him: an automatic surprise attack', 103], ['Take a chance that he is harmless', 132]));
def(103, fight([{n:'scruffy old man', lp:7, hit:8, id:'oldman'}], {first:'you', fr:false, note:'He is short-sighted and his pitchfork is blunt: dice damage only.', win:111}));
def(111, fight([{n:'Pot Plant 1 (poisonous)', lp:12, hit:5, veg:true, id:'pp1', kill3:true}, {n:'Pot Plant 2', lp:12, hit:5, veg:true, id:'pp2'}, {n:'Pot Plant 3', lp:12, hit:5, veg:true, id:'pp3'}, {n:'Pot Plant 4', lp:12, hit:5, veg:true, id:'pp4'}],
  {fr:false, note:'Dice damage only. Three hits from the poisonous one kill you outright.', win:[note('Through the secret door: the only way out.'), to(80)]}));
def(132, once('weed', item('patent weed-killer'), {t:'count', k:'weed', n:3}), note('Weed-killer: double damage the first time you hit a vegetable monster; three applications. The way is guarded by the Black Knight himself.'), to(80));
def(133, ch('Two armored guards at the door marked TREASURE ROOM.', ['Get past them to 66', [fight([{n:'Guard 1', lp:15, arm:3, dmg:3, id:'guard1'}, {n:'Guard 2', lp:15, arm:3, dmg:3, id:'guard2'}], {bribe:3, fr:false, note:'Swords (+3); their fine armor takes 3 off your damage.', win:66})]], ['Leave them alone: back to the corridor', [OUT('133')]]));
def(66, iff('f:bribe66', [], [ch('The Nerd wants treasure from you, or he rings his bell.', ['Bribe him 100 Gold Pieces', [{t:'bribe', cost:100, y:[note('You may leave the room safely.'), to(133)], n:[flag('bribe66'), to(66)]}], 'gold>=100'], ['Let him ring the bell', 101], ['Hack him into Nerd cubes', 124])]),
  ch('The bribe was refused.', ['Let him ring the bell', 101], ['Hack him into Nerd cubes', 124]));
def(124, roll('Can you strike before he rings? 4 to 6', 1, [[1, 3, 101], [4, 6, [fight([{n:'the Nerd', lp:20, id:'nerd'}], {first:'you', fr:false, stiletto:true, note:'His stiletto paralyzes: each time he hits you, you miss one strike back.', win:[once('g124', gold(100, 'in his boot')), to(133)]})]]]));
def(101, iff('has:Tinglering', [to(127)], [fight([{n:'the Nerd', lp:20, hit:8, dmg:5, id:'nerd'}, {n:'the Djinn', lp:100, hit:5, dmg:3, id:'djinn101', djinn:true}], {fr:false, note:'Neither will take a bribe now.', win:133})]));
def(127, flag('djinnSlave'), item('the Djinn of the Tinglering'), note('Rub the Tinglering in a fight and the Djinn fights for you: 100 LIFE POINTS, hits on 5, +3. Only three fights in an adventure.'), to(133));
def(69, ch('A cold room of glittering crystals, colder than ice, and a purple curtain.', ['Race for the curtain: more than 3', [roll('Race for the curtain', 2, [[2, 3, [die('You freeze into a block of pink and green ice.')]], [4, 12, 138]])]], ['Back out into the corridor', [OUT('69')]]));
def(138, iff('has:Key to the Gateway', [ch('A locked door, and stairs going down.', ['Unlock it and take the stairs down', 71], ['Back the way you came', [OUT('69')]])], [note('Only the Key to the Gateway unlocks this door.'), OUT('69')]));
def(77, ch('An unguarded chest.', ['Risk opening it', 104], ['The north-western door, to 92', 92], ['The southern door, into the corridor', [OUT('77')]]));
def(104, ch('No trap: a vial of light blue liquid that smells of old socks.', ['Taste it', 141], ['The north-eastern door, to 92', 92], ['The southern door, into the corridor', [OUT('77')]]));
def(141, fn('antidote'), ch('It is an antidote.', ['The north-eastern door, to 92', 92], ['The southern door, into the corridor', [OUT('77')]]));
def(92, roll('The magic mirrors: have you the willpower to look away? 7 or more', 2, [[2, 6, 109], [7, 12, 130]]));
def(109, die('Your gaze is locked on the mirror.'));
def(130, fn('twisted'));
def(123, ch('A man eating a screaming carrot, and three notices.', ['Rescue the carrot', 112], ['Ignore it all and find a saner room', 143], ['Play your xylophone', 149, 'has:Xylophone']));
def(112, ch('EJ: \u2018It looks like a vampire carrot to me.\u2019', ['Rescue the carrot anyway', 145], ['Back to 123', 123]));
def(145, ch('A Wand of Incredible Destruction.', ['Face it for the carrot', 158], ['Back to 123', 123]));
def(158, note('The wand has run out; the carrot fangs you, and your LIFE POINTS drain away.'), cast('pals', 'Your one chance: throw P.A.L.S.', [fn('carrot')], [die('The Vampire Carrot\u2019s last bite.')], [die('The Vampire Carrot\u2019s last bite.')], 'You cannot throw it'));
def(143, ch('This is none of your business.', ['The door to 92', 92], ['The door into the corridor', [OUT('123')]]));
def(149, ch('\u2018You\u2019ll attract an ampitherian.\u2019', ['Keep playing', 114], ['Stop: back to 123', 123]));
def(114, fight([{n:'Ampitherian', lp:50, dmg:3, id:'amp'}], {fr:false, note:'It hates xylophone players.', win:[ch('The man and the carrot have fled.', ['The door to 92', 92], ['The other door, into the corridor', [OUT('123')]])]}));

/* Level II */
def(71, fight([{n:'Giant Spider', lp:13, id:'spider71'}], {first:'foe', bribe:3, fr:false, row:{n:3, why:'You are lethally poisoned.'}, rowYou:true, note:'Three bites in a row without you hitting back poison you lethally.', win:74}));
def(74, flag('lv2'), note('Here Wandering Monster rolls come every 50 feet.'), ch('Room 74: bones, and a sketch map pinned to the wall.', ['Try the door in the south wall', [OUT('74')]], ['Back up the stairs to 138 and Level I', 138]));
def(129, fn('maze', {r:'129'}));
const MZ = r => def(r, fn('maze', {r:String(r)}));
for(const r of [78, 79, 83, 84, 86, 88, 89, 91, 93, 98, 106, 118, 121]) MZ(r);
def(144, fn('k144'));
def(140, fn('zapper'));
def(96, fn('pit96'));
def(108, ch('Two Golls and an infernal machine: DETONATION IMMINENT.', ['Switch off the machine first, and take their free hits', [fn('gollHits')]], ['Fight the Golls first', 116]));
def(116, die('BOOM!'));
def(137, once('p137', {t:'fn', f:'pot1', n:6, why:'the machine\u2019s six-dose potion'}), fight([{n:'Goll 1', lp:10, dmg:1, id:'goll1'}, {n:'Goll 2', lp:10, dmg:1, id:'goll2'}], {fr:false, win:[ch('Either door out.', ['The east door, into the corridor', [OUT('108e')]], ['The south door, into the corridor', [OUT('108s')]])]}));
def(76, ch('A den of Manticores!', ['Throw your blue powder and run back to the corridor', [drop('Blue powder'), OUT('76')], 'has:Blue powder'], ['Run: 7 or more and you get back to 129', [roll('Run from the Manticores', 2, [[2, 6, [die('The Manticores rip you to pieces.')]], [7, 12, 129]])]],
  ['Fight the Manticores', [fight([{n:'Mum Manticore', lp:30, dmg:3, id:'mmum'}, {n:'Dad Manticore', lp:25, dmg:3, id:'mdad'}, {n:'Little Baby Manticore', lp:15, dmg:3, id:'mbaby', baby:true}], {bribe:2, bribeEach:true, fr:false, note:'Little Baby hurls a Fireball like yours as soon as either parent is killed.', win:107})]]));
def(107, once('c107', gold(150, 'in the chest'), item('collapsible shield')), note('A magic collapsible shield: it stops every third blow that would hit you, and weighs nothing.'), OUT('76'));
def(87, ch('Room 87: stairs down, and three doors.', ['Take the stairs down', 150], ['South, into the corridor', [OUT('87')]], ['North, into 113', 113], ['East, into 102', 102]));
def(113, fn('wizard'));
def(142, once('res', item('Resurrection Spell')), note('Resurrection: the one spell you can cast when you are dead. 10 or more on two dice and you rise with all your LIFE POINTS; then no other spells for three sections or until you Sleep.'), ch('Two southern doors.', ['To 102', 102], ['To 87', 87]));
def(102, fn('minches'));
def(126, fn('botas'));
def(146, once('s146', item('key to 126', 'healing scroll', 'Minch charm')), note('The scroll: a healing spell (two dice), a charm that keeps Minches away, and: GO TO 87.'), to(87));
def(135, ch('A Spif rooted in the floor.', ['Risk cutting off its head for the seeds', 165], ['Back into the corridor', [OUT('135')]], ['On to 81', 81]));
def(165, roll('Cut off the Spif\u2019s head: 10, 11 or 12', 2, [[2, 9, [die('The Spif vibrates: you flow away as brackish water.')]], [10, 12, [roll('How many seeds?', 1, [], {k:'seeds', luck:false}), fn('seeds'), ch('Out of here.', ['The door north, into the corridor', [OUT('135')]], ['The door south, into 81', 81])]]]));
def(81, ch('A long thin room inside the chamber, its doors guarded by Winzings.', ['Enter 117 past a Winzing', [fight([{n:'Winzing', lp:15, hit:7, dmg:1, id:'winzing'}], {fr:false, win:117})]], ['Back to 135', 135]));
def(117, fn('pitDie', {n:1, to:'94'}));
def(94, fn('pitDie', {n:1, to:'122'}));
def(122, fn('pitDie', {n:1, to:'131'}));
def(131, fn('pitDie', {n:2, to:'99'}));
def(99, fn('pitDie', {n:2, to:'119'}));
def(119, TELE(87, 'You are teleported to 87.'));
def(150, flag('lv3'), note('A plan of Level III on a blackboard. Here Wandering Monster rolls come every 40 feet.'), ch('The foot of the stairs.', ['Up the stairs to 87', 87], ['Along the spiral corridor', [OUT('150')]]));

/* Level III */
def(153, TELE(150, 'A whirlwind teleports you back to 150.'));
def(160, TELE(147, 'A whirlwind teleports you to 147.'));
def(167, TELE(74, 'A whirlwind teleports you back to 74.'));
def(176, TELE(80, 'A whirlwind teleports you back to 80.'));
def(181, TELE(164, 'A whirlwind teleports you to 164.'));
def(184, TELE(87, 'A whirlwind teleports you to 87.'));
def(193, TELE(200, 'A whirlwind teleports you to 200.'));
def(196, TELE(198, 'A whirlwind teleports you to 198.'));
def(147, fight([{n:'Gerofla', lp:40, id:'gerofla', twice:true}], {fr:false, note:'Two heads: it strikes twice for each of your strikes; dice damage only.', win:152}));
def(152, ch('A battered brass lamp in the junk.', ['Rub it', 177], ['Open it up', 186], ['Light it', 199]));
def(177, note('Your name is Pip, not Aladdin.'), to(152));
def(186, ch('Perfumed oil in it.', ['Keep it and leave by the southern door', [iff('!has:brass lamp', [item('brass lamp')]), once('lamp', fn('lamp')), OUT('147')]], ['Chuck it away and leave by the southern door', [OUT('147')]], ['The eastern door, into 167', 167], ['Light the lamp', 199]));
def(199, iff('!has:brass lamp', [item('brass lamp')]), once('lamp', fn('lamp')), note('Lit before an encounter, its smoke takes 3 off every damage against you; oil for six uses.'), ch('Out of here.', ['The southern door, into the corridor', [OUT('147')]], ['The eastern door, into 167', 167]));
def(148, roll('Poison gas! 9 or more and you get out', 2, [[2, 8, [die('The poison gas.')]], [9, 12, [lp(-1, 'the poison gas'), OUT('148')]]]));
def(170, ch('A chessboard floor, and a dying adventurer\u2019s riddle.', ['Step on the black squares', 163], ['Step on the white squares', 195]));
def(163, die('The black squares are a teleport to 14.'));
def(195, once('p195', POT1(1)), note('A healing potion worth a die of LIFE POINTS on a safe square.'), ch('Out of here.', ['The western door', [OUT('170w')]], ['The southern door', [OUT('170s')]]));
def(173, ch('Three giant Ghouls of Ghoul Mensa: Yvan is a sailor, Truoc a lawyer. What is Ymra?', ['A Doctor', 166], ['A Soldier', 192], ['A Merchant', 178], ['A Dentist', 188]));
const GHOULS = () => fight([{n:'Ghoul Yvan', lp:30, hit:5, dmg:4, id:'gy'}, {n:'Ghoul Truoc', lp:30, hit:5, dmg:4, id:'gt'}, {n:'Ghoul Ymra', lp:30, hit:5, dmg:4, id:'gm'}], {fr:false, win:[ch('Out of here.', ['The western door, into the corridor', [OUT('173')]], ['The eastern door', [fn('east173')]])]});
def(166, GHOULS()); def(178, GHOULS()); def(188, GHOULS());
def(192, iff('!has:Ghoul Mensa locket', [item('Ghoul Mensa locket')]), ch('Honorary Member of Ghoul Mensa. Free legal advice: don\u2019t go into 176.', ['Go into 176 through the eastern door', 176], ['The western door, into the corridor', [OUT('173')]]));
def(179, ch('Seven military Dwarves and a marching problem.', ['13 miles', 168], ['12 miles', 171], ['16 miles', 174], ['24 miles', 191], ['20 miles', 183]));
const DWARVES = () => fight([1, 2, 3, 4, 5, 6, 7].map(i => ({n:i === 1 ? 'the Sergeant Major Dwarf' : `Dwarf ${i}`, lp:20, hit:5, dmg:3, id:'dw' + i})), {first:'foe', fr:false, note:'Each Dwarf gets a Surprise attack in its fury.', win:[flag('dwarves'), ch('Out of here.', ['The western door, to 176', 176], ['The eastern door, into the corridor', [OUT('179')]])]});
def(168, DWARVES()); def(171, DWARVES()); def(174, DWARVES()); def(183, DWARVES());
def(191, flag('dwarves'), once('polish', item('Spit\u2019n\u2019Polish'), {t:'count', k:'polish', n:6}), note('Spit\u2019n\u2019Polish: +2 damage in a fight, enough for six fights.'), ch('The Dwarves march off to the Black Knight.', ['Follow them by their secret route to 200', 200], ['The western door, to 176', 176], ['The eastern door, into the corridor', [OUT('179')]]));
def(162, ch('A great many sealed urns.', ['Open them: roll one die', [roll('How many urns do you open?', 1, [], {k:'urns', luck:false}), to(154)]], ['Leave by the double doors south', [OUT('162')]]));
def(154, iff('has:Tinglering', [note('You wave the Tinglering at the Djinns and leave.'), flag('djinns'), OUT('162')], [fn('urnDjinns')]));
def(164, ch('A zone of darkness that no light dispels, 50 feet in.', ['Fumble your way in', 155], ['Back out the door you came in', [BACK]]));
def(155, fight([{n:'the Thing in the dark', lp:40, hit:7, dmg:3, id:'darkthing'}], {first:'foe', fr:false, you:{hit:7}, dark:true, note:'You both need 7 to hit in the darkness.', win:159}));
def(159, once('g159', gold(300, 'in a leather bag')), note('No door into 200 along the wall.'), ch('Either northern door.', ['The western one', [OUT('164w')]], ['The eastern one', [OUT('164e')]]));
def(156, fn('vampires'));
def(151, ch('A statue of Superfrog wearing an amulet, and a note from the Poetic Fiend.', ['Take the amulet', 157], ['The northern door, into the corridor', [OUT('151n')]], ['The eastern door, into the corridor', [OUT('151e')]], ['The other northern door, to 156', 156]));
def(157, once('amulet', item('teleport amulet'), {t:'count', k:'amT', n:3}, {t:'count', k:'amB', n:6}), note('The amulet: up to three teleports to any section you have visited, and six times it can stop a teleport.'),
  ch('Out of here.', ['The northern door, into the corridor', [OUT('151n')]], ['The eastern door, into the corridor', [OUT('151e')]], ['The door to 156', 156], ['Teleport now to a section you have visited', [fn('amuletGo', {back:true})]]));
def(169, ch('Caged. Gnome Crippen\u2019s invitations: how few?', ['Four', 161], ['Two or three', 185], ['One', 197]));
def(161, die('You rot in the cage.')); def(185, die('You rot in the cage.'));
def(197, ch('Crippen tosses you the key.', ['The northern door, into the corridor', [OUT('169n')]], ['The western door, into the corridor', [OUT('169w')]]));
def(187, ch('A pair of gold-rimmed spectacles.', ['Wear them', 172], ['Leave them: back to the corridor', [OUT('187')]]));
def(172, iff('!has:gold-rimmed spectacles', [item('gold-rimmed spectacles')]), note('With these you can see invisible things.'), OUT('187'));
def(190, ch('An empty octagonal room.', ['Inspect it with your special spectacles', 175, 'has:gold-rimmed spectacles'], ['Search it thoroughly', 180], ['Back to the corridor', [OUT('190')]]));
def(175, fight([1, 2, 3].map(i => ({n:`Ghost ${i}`, lp:10, dmg:1, id:'gh' + i})), {fr:false, win:182}));
def(180, lp(-4, 'something bashes you'), lp(-1, 'something else'), fight([1, 2, 3].map(i => ({n:`invisible Ghost ${i}`, lp:10, dmg:1, id:'gh' + i})), {fr:false, you:{hit:8}, miss3:true, note:'They are invisible: you need 8, and miss every third strike.', win:[OUT('190')]}));
def(182, once('wand', roll('A fireball wand: how many fireballs?', 1, [], {k:'wand', luck:false}), fn('wand')), OUT('190'));
def(198, ch('The lair of the deadly Maths Teacher: a cat kills a rat in a minute; how long for 100,000 rats?', ['100,000 minutes', 194], ['Not that', 189]));
def(194, note('He suffers a heart attack; you take the key.'), OUT('198'));
def(189, iff('!has:free pass to 200', [item('free pass to 200')]), ch('A free pass to the Black Knight\u2019s lair.', ['Use it: go to 200', 200], ['Leave by the northern door', [OUT('198')]]));
def(200, fn('final'));
def(201, end('win', 'The Black Knight is down, the Gateway is locked, and Camelot will knight you: Sir Pip!'));
def(14, fn('dead14'));
